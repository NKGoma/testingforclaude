// TMDB API Configuration
// Get your free API key from: https://www.themoviedb.org/settings/api
const TMDB_API_KEY = 'YOUR_TMDB_API_KEY_HERE'; // Replace with your API key
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';

// State Management
let state = {
    selectedGenre: null,
    selectedMovie: null,
    recommendedMovies: [],
    currentRotation: 0
};

// DOM Elements
const steps = {
    step1: document.getElementById('step1'),
    step2: document.getElementById('step2'),
    step3: document.getElementById('step3'),
    step4: document.getElementById('step4')
};

// Initialize
document.addEventListener('DOMContentLoaded', init);

function init() {
    setupEventListeners();
    checkApiKey();
}

function checkApiKey() {
    if (TMDB_API_KEY === 'YOUR_TMDB_API_KEY_HERE') {
        console.warn('⚠️ Please add your TMDB API key in script.js');
        console.warn('Get a free key at: https://www.themoviedb.org/settings/api');
    }
}

function setupEventListeners() {
    // Step 1: Mood selection
    document.querySelectorAll('.mood-btn').forEach(btn => {
        btn.addEventListener('click', handleMoodSelection);
    });

    // Step 2: Movie search
    const movieInput = document.getElementById('movieInput');
    movieInput.addEventListener('input', debounce(handleMovieSearch, 500));
    document.getElementById('searchBtn').addEventListener('click', handleSearchSubmit);
    document.getElementById('skipBtn').addEventListener('click', skipMovieSelection);

    // Step 4: Wheel controls
    document.getElementById('spinBtn').addEventListener('click', spinWheel);
    document.getElementById('spinAgainBtn').addEventListener('click', resetWheel);
    document.getElementById('startOverBtn').addEventListener('click', startOver);

    // Click outside suggestions to close
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
            document.getElementById('suggestions').classList.remove('show');
        }
    });
}

// Utility: Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Step Navigation
function showStep(stepNumber) {
    Object.values(steps).forEach(step => step.classList.remove('active'));
    steps[`step${stepNumber}`].classList.add('active');
}

// Step 1: Handle Mood Selection
async function handleMoodSelection(e) {
    const genreId = e.target.dataset.genre;
    state.selectedGenre = genreId;

    if (genreId === '0') {
        // "I Don't Know" - skip to loading and get popular movies
        state.selectedMovie = null;
        showStep(3);
        await fetchPopularMovies();
    } else {
        // Show movie input step
        showStep(2);
    }
}

// Step 2: Handle Movie Search
async function handleMovieSearch(e) {
    const query = e.target.value.trim();
    const suggestionsDiv = document.getElementById('suggestions');

    if (query.length < 2) {
        suggestionsDiv.classList.remove('show');
        return;
    }

    try {
        const response = await fetch(
            `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}&language=en-US&page=1`
        );
        const data = await response.json();

        displaySuggestions(data.results.slice(0, 5));
    } catch (error) {
        console.error('Error searching movies:', error);
    }
}

function displaySuggestions(movies) {
    const suggestionsDiv = document.getElementById('suggestions');

    if (movies.length === 0) {
        suggestionsDiv.classList.remove('show');
        return;
    }

    suggestionsDiv.innerHTML = movies.map(movie => `
        <div class="suggestion-item" data-movie-id="${movie.id}">
            <img src="${movie.poster_path ? TMDB_IMAGE_BASE + movie.poster_path : 'https://via.placeholder.com/40x60?text=No+Image'}"
                 alt="${movie.title}">
            <div class="suggestion-info">
                <div class="suggestion-title">${movie.title}</div>
                <div class="suggestion-year">${movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}</div>
            </div>
        </div>
    `).join('');

    suggestionsDiv.classList.add('show');

    // Add click handlers to suggestions
    suggestionsDiv.querySelectorAll('.suggestion-item').forEach(item => {
        item.addEventListener('click', handleSuggestionClick);
    });
}

function handleSuggestionClick(e) {
    const movieId = e.currentTarget.dataset.movieId;
    const movieTitle = e.currentTarget.querySelector('.suggestion-title').textContent;

    state.selectedMovie = { id: movieId, title: movieTitle };
    document.getElementById('movieInput').value = movieTitle;
    document.getElementById('suggestions').classList.remove('show');
}

async function handleSearchSubmit() {
    const input = document.getElementById('movieInput').value.trim();

    if (!input) {
        alert('Please enter a movie name or description');
        return;
    }

    // If no movie selected from suggestions, search for it
    if (!state.selectedMovie) {
        try {
            const response = await fetch(
                `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(input)}&language=en-US&page=1`
            );
            const data = await response.json();

            if (data.results.length > 0) {
                state.selectedMovie = {
                    id: data.results[0].id,
                    title: data.results[0].title
                };
            }
        } catch (error) {
            console.error('Error searching movie:', error);
        }
    }

    showStep(3);
    await fetchSimilarMovies();
}

function skipMovieSelection() {
    state.selectedMovie = null;
    showStep(3);
    fetchMoviesByGenre();
}

// Fetch Movies
async function fetchSimilarMovies() {
    if (!state.selectedMovie) {
        await fetchMoviesByGenre();
        return;
    }

    try {
        const response = await fetch(
            `${TMDB_BASE_URL}/movie/${state.selectedMovie.id}/similar?api_key=${TMDB_API_KEY}&language=en-US&page=1`
        );
        const data = await response.json();

        // If similar movies found, use them; otherwise fall back to genre
        if (data.results.length >= 10) {
            state.recommendedMovies = data.results.slice(0, 10);
        } else {
            // Combine similar movies with genre-based recommendations
            const similarMovies = data.results;
            await fetchMoviesByGenre(10 - similarMovies.length);
            state.recommendedMovies = [...similarMovies, ...state.recommendedMovies].slice(0, 10);
        }

        await checkNetflixAvailability();
        showWheelStep();
    } catch (error) {
        console.error('Error fetching similar movies:', error);
        await fetchMoviesByGenre();
    }
}

async function fetchMoviesByGenre(limit = 10) {
    try {
        const genreParam = state.selectedGenre && state.selectedGenre !== '0'
            ? `&with_genres=${state.selectedGenre}`
            : '';

        const response = await fetch(
            `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&language=en-US&sort_by=popularity.desc&page=1${genreParam}&vote_count.gte=100`
        );
        const data = await response.json();

        state.recommendedMovies = data.results.slice(0, limit);
        await checkNetflixAvailability();
        showWheelStep();
    } catch (error) {
        console.error('Error fetching movies by genre:', error);
        alert('Error loading movies. Please check your API key and try again.');
    }
}

async function fetchPopularMovies() {
    try {
        const response = await fetch(
            `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=en-US&page=1`
        );
        const data = await response.json();

        state.recommendedMovies = data.results.slice(0, 10);
        await checkNetflixAvailability();
        showWheelStep();
    } catch (error) {
        console.error('Error fetching popular movies:', error);
        alert('Error loading movies. Please check your API key and try again.');
    }
}

// Netflix Availability Check
async function checkNetflixAvailability() {
    // Note: Netflix doesn't provide a public API for checking availability
    // This is a placeholder that randomly assigns Netflix availability for demo purposes
    // In production, you would integrate with a service like:
    // - uNoGS (Unofficial Netflix Online Global Search) via RapidAPI
    // - Streaming Availability API
    // - JustWatch API

    state.recommendedMovies = state.recommendedMovies.map(movie => ({
        ...movie,
        onNetflix: Math.random() > 0.6 // Random 40% chance for demo
    }));
}

// Wheel Drawing and Animation
function showWheelStep() {
    document.getElementById('movieCount').textContent = state.recommendedMovies.length;
    showStep(4);
    drawWheel();
}

function drawWheel() {
    const canvas = document.getElementById('wheelCanvas');
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = canvas.width / 2 - 10;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const numSegments = state.recommendedMovies.length;
    const anglePerSegment = (2 * Math.PI) / numSegments;

    // Colors for segments
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8',
                    '#F7DC6F', '#BB8FCE', '#85C1E2', '#F8B739', '#52B788'];

    // Draw segments
    state.recommendedMovies.forEach((movie, index) => {
        const startAngle = index * anglePerSegment + state.currentRotation;
        const endAngle = startAngle + anglePerSegment;

        // Draw segment
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.closePath();
        ctx.fillStyle = colors[index % colors.length];
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 3;
        ctx.stroke();

        // Draw text
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(startAngle + anglePerSegment / 2);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 14px Arial';
        ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
        ctx.shadowBlur = 3;

        // Truncate long titles
        let title = movie.title;
        if (title.length > 20) {
            title = title.substring(0, 17) + '...';
        }

        ctx.fillText(title, radius - 20, 5);
        ctx.restore();
    });

    // Draw center circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, 30, 0, 2 * Math.PI);
    ctx.fillStyle = '#667eea';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.stroke();
}

function spinWheel() {
    const spinBtn = document.getElementById('spinBtn');
    spinBtn.disabled = true;
    spinBtn.textContent = 'SPINNING...';

    // Random number of spins (5-8 full rotations)
    const minSpins = 5;
    const maxSpins = 8;
    const spins = Math.random() * (maxSpins - minSpins) + minSpins;

    // Random final position
    const randomAngle = Math.random() * (2 * Math.PI);
    const totalRotation = (spins * 2 * Math.PI) + randomAngle;

    const duration = 4000; // 4 seconds
    const startTime = Date.now();
    const startRotation = state.currentRotation;

    function animate() {
        const currentTime = Date.now();
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function for smooth deceleration
        const easeOut = 1 - Math.pow(1 - progress, 3);

        state.currentRotation = startRotation + (totalRotation * easeOut);
        drawWheel();

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            // Normalize rotation
            state.currentRotation = state.currentRotation % (2 * Math.PI);

            // Calculate winning segment
            const winningIndex = calculateWinningSegment();
            displayWinningMovie(winningIndex);

            spinBtn.disabled = false;
            spinBtn.textContent = 'SPIN THE WHEEL!';
        }
    }

    animate();
}

function calculateWinningSegment() {
    // The pointer is at the top (0 degrees)
    // Calculate which segment is at the top after rotation
    const numSegments = state.recommendedMovies.length;
    const anglePerSegment = (2 * Math.PI) / numSegments;

    // Adjust for pointer position (top = 3π/2 in our coordinate system)
    const normalizedRotation = (2 * Math.PI - state.currentRotation + (Math.PI / 2)) % (2 * Math.PI);
    const segmentIndex = Math.floor(normalizedRotation / anglePerSegment);

    return segmentIndex % numSegments;
}

function displayWinningMovie(index) {
    const movie = state.recommendedMovies[index];

    document.getElementById('resultPoster').src = movie.poster_path
        ? TMDB_IMAGE_BASE + movie.poster_path
        : 'https://via.placeholder.com/200x300?text=No+Image';
    document.getElementById('resultTitle').textContent = movie.title;
    document.getElementById('resultYear').textContent = movie.release_date
        ? movie.release_date.split('-')[0]
        : 'N/A';
    document.getElementById('resultRating').textContent = movie.vote_average.toFixed(1);
    document.getElementById('resultOverview').textContent = movie.overview || 'No description available.';

    const netflixBadge = document.getElementById('netflixBadge');
    if (movie.onNetflix) {
        netflixBadge.classList.remove('hidden');
    } else {
        netflixBadge.classList.add('hidden');
    }

    document.getElementById('selectedMovie').classList.remove('hidden');

    // Scroll to result
    document.getElementById('selectedMovie').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function resetWheel() {
    document.getElementById('selectedMovie').classList.add('hidden');
}

function startOver() {
    state = {
        selectedGenre: null,
        selectedMovie: null,
        recommendedMovies: [],
        currentRotation: 0
    };

    document.getElementById('movieInput').value = '';
    document.getElementById('selectedMovie').classList.add('hidden');

    showStep(1);
}
