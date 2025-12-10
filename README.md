# 🎬 Movie Roulette

A fun, interactive website that helps you choose the perfect movie to watch! Features a spinning wheel interface that makes movie selection exciting and engaging.

## ✨ Features

- **🎯 NO API KEY NEEDED**: Works instantly with 110+ built-in popular movies!
- **📴 Fully Offline**: All movie data is built-in - no internet required
- **Mood-Based Selection**: Choose from various genres or select "I Don't Know" for random recommendations
- **Smart Movie Search**: Enter a movie name or description to find similar movies
- **10 Movie Recommendations**: Get 10 personalized movie suggestions based on your preferences
- **Netflix Availability**: See which movies are available on Netflix
- **Spin the Wheel**: Interactive spinning wheel animation to make the final decision
- **Beautiful UI**: Modern, responsive design that works on all devices

## 🚀 Setup Instructions

### Ready to Use - No Setup Required!

**Just open `index.html` in your web browser and start using it immediately!**

That's it! No API keys, no configuration, no installation. The website includes 110 popular movies across all genres built right into the code.

### Optional: Run with a Local Server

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

### Built-in Movie Database
The app includes 110 popular movies across all genres:
- 10 Action movies (The Dark Knight, John Wick, The Matrix, etc.)
- 10 Comedy movies (The Grand Budapest Hotel, Superbad, The Hangover, etc.)
- 10 Drama movies (The Shawshank Redemption, Forrest Gump, The Godfather, etc.)
- 10 Horror movies (The Shining, Get Out, The Conjuring, etc.)
- 10 Romance movies (The Notebook, La La Land, Eternal Sunshine, etc.)
- 10 Sci-Fi movies (Inception, Interstellar, Blade Runner 2049, etc.)
- 10 Thriller movies (Se7en, Gone Girl, The Silence of the Lambs, etc.)
- 10 Animation movies (Spirited Away, Inside Out, Toy Story, etc.)
- 10 Documentary movies (Planet Earth, 13th, Free Solo, etc.)
- 10 Fantasy movies (Lord of the Rings, Harry Potter, Pan's Labyrinth, etc.)
- 10 Mystery movies (Knives Out, The Usual Suspects, Chinatown, etc.)

### Similar Movies Algorithm
The app finds similar movies based on:
- Genre matching
- Shared keywords and themes
- Movie ratings
All computed locally without any API calls!

### Netflix Availability
Netflix availability is included in the movie data. The indicators show which movies are typically available on Netflix (data may vary by region).

### Spinning Wheel
- Smooth animation with easing effect
- Random number of rotations (5-8 spins)
- Fair random selection algorithm
- Visual indicator shows winning movie

## 🛠️ Customization

### Add More Movies
Edit the `MOVIES_DATABASE` array in `script.js`:
```javascript
{
  id: 111,
  title: "Your Movie",
  year: 2024,
  genre: 28, // Genre ID
  rating: 8.5,
  overview: "Description...",
  keywords: ["action", "adventure"],
  onNetflix: true
}
```

Genre IDs: Action=28, Comedy=35, Drama=18, Horror=27, Romance=10749, Sci-Fi=878, Thriller=53, Animation=16, Documentary=99, Fantasy=14, Mystery=9648

### Adjust Number of Recommendations
In `script.js`, find the `.slice(0, 10)` calls and change 10 to any number you want.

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

### Buttons not clickable
- Make sure JavaScript is enabled in your browser
- Open browser console (F12) and check for errors
- Try refreshing the page

### Search not working
- Make sure you're typing at least 2 characters
- Search looks for matches in movie titles, keywords, and descriptions
- Try different keywords if no results appear
- You can always click "Skip This Step" to use genre-based recommendations

### Wheel not spinning
- Check browser console (F12) for JavaScript errors
- Make sure your browser supports HTML5 Canvas
- Try a different modern browser (Chrome, Firefox, Edge)

## 🎨 Technologies Used

- **HTML5**: Structure
- **CSS3**: Styling and animations
- **Vanilla JavaScript**: Logic and interactivity
- **Canvas API**: Spinning wheel rendering
- **Built-in Movie Database**: 110+ curated movies with metadata
- **No External Dependencies**: Works completely offline!

## 📄 License

Free to use for personal and educational projects!

## 🤝 Contributing

Feel free to fork and improve! Some ideas:
- Add more movies to the database
- Add more streaming services (Hulu, Amazon Prime, Disney+, etc.)
- Implement local storage to save favorite movies
- Add movie trailers via YouTube embeds
- Include TV show recommendations
- Add filters (year, rating, director, etc.)
- Multiple language support
- Movie posters (could use placeholder image service or local images)

## 🎬 Enjoy Your Movie Night!

Happy watching! 🍿
