# 🎬 Movie Roulette

A fun, interactive website that helps you choose the perfect movie to watch! Features a spinning wheel interface that makes movie selection exciting and engaging.

## ✨ Features

- **Mood-Based Selection**: Choose from various genres or select "I Don't Know" for random recommendations
- **Smart Movie Search**: Enter a movie name or description to find similar movies
- **10 Movie Recommendations**: Get 10 personalized movie suggestions based on your preferences
- **Netflix Availability**: See which movies are available on Netflix (demo mode)
- **Spin the Wheel**: Interactive spinning wheel animation to make the final decision
- **Beautiful UI**: Modern, responsive design that works on all devices

## 🚀 Setup Instructions

### 1. Get a TMDB API Key

The website uses The Movie Database (TMDB) API to fetch movie information.

1. Go to [https://www.themoviedb.org/](https://www.themoviedb.org/)
2. Create a free account
3. Navigate to Settings → API
4. Request an API key (choose "Developer" option)
5. Copy your API key

### 2. Configure the Website

1. Open `script.js` in a text editor
2. Find this line near the top:
   ```javascript
   const TMDB_API_KEY = 'YOUR_TMDB_API_KEY_HERE';
   ```
3. Replace `'YOUR_TMDB_API_KEY_HERE'` with your actual API key:
   ```javascript
   const TMDB_API_KEY = 'your_actual_api_key_here';
   ```
4. Save the file

### 3. Run the Website

Simply open `index.html` in your web browser. No server required!

**OR**

Use a local development server for the best experience:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then open your browser to `http://localhost:8000`

## 📖 How to Use

### Step 1: Choose Your Mood
Click on a genre that matches your current mood:
- Action, Comedy, Drama, Horror, Romance, Sci-Fi, Thriller, Animation, Documentary, Fantasy, Mystery
- Or select "I Don't Know 🤷" for popular movies

### Step 2: Enter a Reference Movie (Optional)
- Enter a movie name you like (e.g., "Inception")
- Or describe what you're looking for (e.g., "mind-bending thriller")
- The app will find similar movies based on your input
- You can also skip this step

### Step 3: Spin the Wheel!
- The app finds 10 movies that match your preferences
- Click "SPIN THE WHEEL!" to let fate decide
- The wheel will spin and land on your movie for tonight
- See movie details, ratings, and Netflix availability

### Step 4: Enjoy!
- View your selected movie with poster, rating, and description
- Spin again if you want a different choice
- Start over to begin a new search

## 🎯 Features Explained

### Movie Search
The search feature is smart and flexible:
- Type movie names to find exact matches
- Use descriptions to find movies by theme or style
- Auto-suggestions appear as you type
- Click any suggestion to select it

### Similar Movies Algorithm
The app uses TMDB's recommendation engine to find movies similar to your selection based on:
- Genre matching
- Theme and style
- Audience ratings
- Popularity

### Netflix Availability
**Important Note**: Currently in demo mode with random availability indicators.

To integrate real Netflix availability:
1. Sign up for a streaming availability API:
   - [RapidAPI - uNoGS](https://rapidapi.com/unogs/api/unogs)
   - [Streaming Availability API](https://www.movieofthenight.com/about/api)
   - [JustWatch API](https://www.justwatch.com/)
2. Update the `checkNetflixAvailability()` function in `script.js`

### Spinning Wheel
- Smooth animation with easing effect
- Random number of rotations (5-8 spins)
- Fair random selection algorithm
- Visual indicator shows winning movie

## 🛠️ Customization

### Change Genre List
Edit the mood buttons in `index.html`:
```html
<button class="mood-btn" data-genre="GENRE_ID">Genre Name</button>
```

Find genre IDs in the [TMDB API documentation](https://developers.themoviedb.org/3/genres/get-movie-list).

### Adjust Number of Recommendations
In `script.js`, change the slice value:
```javascript
state.recommendedMovies = data.results.slice(0, 10); // Change 10 to any number
```

### Customize Wheel Colors
In `script.js`, modify the colors array:
```javascript
const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', ...]; // Add more colors
```

### Modify Styling
Edit `styles.css` to change:
- Color scheme
- Fonts
- Layout
- Animations

## 🌐 Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## 📱 Mobile Responsive

Fully responsive design optimized for:
- Desktop computers
- Tablets
- Mobile phones

## ⚠️ Troubleshooting

### "Please add your TMDB API key" warning
- Check the browser console
- Ensure you've replaced the placeholder API key in `script.js`
- Verify your API key is active on TMDB

### No movies loading
- Check your internet connection
- Verify your TMDB API key is valid
- Open browser console (F12) to see error messages
- Ensure you haven't exceeded TMDB API rate limits

### Search not working
- Make sure you're typing at least 2 characters
- Check browser console for API errors
- Try clicking "Skip This Step" to use genre-based recommendations

## 🎨 Technologies Used

- **HTML5**: Structure
- **CSS3**: Styling and animations
- **Vanilla JavaScript**: Logic and interactivity
- **Canvas API**: Spinning wheel rendering
- **TMDB API**: Movie data
- **Fetch API**: HTTP requests

## 📄 License

Free to use for personal projects. If you use TMDB data, please follow their [attribution requirements](https://www.themoviedb.org/about/logos-attribution).

## 🤝 Contributing

Feel free to fork and improve! Some ideas:
- Add more streaming services (Hulu, Amazon Prime, etc.)
- Implement user accounts to save favorite movies
- Add movie trailers
- Include TV show recommendations
- Add filters (year, rating, etc.)
- Multiple language support

## 🎬 Enjoy Your Movie Night!

Happy watching! 🍿
