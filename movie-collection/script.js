// script.js - Handles login, movie display, and reviews

// Sample movie data
const movies = [
    { id: 1, title: "Inception", year: 2010, genre: "Sci-Fi", poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg", description: "A mind-bending thriller about dreams within dreams." },
    { id: 2, title: "The Dark Knight", year: 2008, genre: "Action", poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg", description: "Batman faces the Joker in Gotham City." },
    { id: 3, title: "Interstellar", year: 2014, genre: "Sci-Fi", poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg", description: "A journey through space and time to save humanity." },
    { id: 4, title: "Pulp Fiction", year: 1994, genre: "Crime", poster: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg", description: "Non-linear stories of crime and redemption." },
    { id: 5, title: "The Shawshank Redemption", year: 1994, genre: "Drama", poster: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg", description: "Hope and friendship in prison." },
    { id: 6, title: "Forrest Gump", year: 1994, genre: "Drama", poster: "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg", description: "A man's extraordinary life journey." },
    { id: 7, title: "Doraemon: Nobita and the Animal Planet", year: 1990, genre: "Animation", poster: "https://image.tmdb.org/t/p/w500/6HE4wdYwRnpU672pYWsLGcEa3r.jpg", description: "Doraemon and friends embark on an adventure to save animals." },
    { id: 8, title: "Doraemon: Nobita and the Kingdom of Clouds", year: 1992, genre: "Animation", poster: "https://image.tmdb.org/t/p/w500/6HE4wdYwRnpU672pYWsLGcEa3r.jpg", description: "A magical adventure in the clouds with Doraemon." },
    { id: 9, title: "Doraemon: Nobita and the Tin Labyrinth", year: 1993, genre: "Animation", poster: "https://image.tmdb.org/t/p/w500/6HE4wdYwRnpU672pYWsLGcEa3r.jpg", description: "Doraemon solves puzzles in a labyrinth world." },
    { id: 10, title: "Doraemon: Nobita's Three Visionary Swordsmen", year: 1994, genre: "Animation", poster: "https://image.tmdb.org/t/p/w500/6HE4wdYwRnpU672pYWsLGcEa3r.jpg", description: "Time travel adventure with samurai swordsmen." },
    { id: 11, title: "Doraemon: Nobita and the Animal Planet 2", year: 1995, genre: "Animation", poster: "https://image.tmdb.org/t/p/w500/6HE4wdYwRnpU672pYWsLGcEa3r.jpg", description: "Sequel to the animal planet adventure." },
    { id: 12, title: "Shinchan: The Movie", year: 1999, genre: "Animation", poster: "https://m.media-amazon.com/images/M/MV5BMTc5NzY4MzQ5NF5BMl5BanBnXkFtZTgwODU2MzQ2OTE@._V1_.jpg", description: "Crayon Shin-chan's hilarious adventures." },
    { id: 13, title: "Mothupathlu", year: 2023, genre: "Comedy", poster: "https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/mothupathlu-et00364747-1704789168.jpg", description: "A Telugu comedy film." },
    { id: 14, title: "Mothupathlu 2", year: 2024, genre: "Comedy", poster: "https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/mothupathlu-2-et00364748-1704789169.jpg", description: "Sequel to the popular Telugu comedy." },
    { id: 15, title: "Pokémon: The First Movie", year: 1999, genre: "Animation", poster: "https://image.tmdb.org/t/p/w500/3oH0v8CKe4OUDI2rBcxJfzGM8B.jpg", description: "Ash and Pikachu's first big adventure." },
    { id: 16, title: "Pokémon: The Movie 2000", year: 2000, genre: "Animation", poster: "https://image.tmdb.org/t/p/w500/3oH0v8CKe4OUDI2rBcxJfzGM8B.jpg", description: "The power of one." },
    { id: 17, title: "Pokémon: Spell of the Unown", year: 2000, genre: "Animation", poster: "https://image.tmdb.org/t/p/w500/3oH0v8CKe4OUDI2rBcxJfzGM8B.jpg", description: "Entei and the mystery of the Unown." },
    { id: 18, title: "Pokémon: Mewtwo Returns", year: 2000, genre: "Animation", poster: "https://image.tmdb.org/t/p/w500/3oH0v8CKe4OUDI2rBcxJfzGM8B.jpg", description: "Mewtwo's return." },
    { id: 19, title: "Pokémon: Celebi: Voice of the Forest", year: 2001, genre: "Animation", poster: "https://image.tmdb.org/t/p/w500/3oH0v8CKe4OUDI2rBcxJfzGM8B.jpg", description: "Time travel with Celebi." }
];

// Login functionality
function handleLogin(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        localStorage.setItem('loggedInUser', username);
        localStorage.setItem('userPhoto', user.photo);
        window.location.href = 'library.html';
    } else {
        document.getElementById('error').style.display = 'block';
    }
}

// Signup functionality
function handleSignup(event) {
    event.preventDefault();
    const username = document.getElementById('signup-username').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    const photoFile = document.getElementById('profile-photo').files[0];

    if (password !== confirmPassword) {
        alert('Passwords do not match.');
        return;
    }

    // Check if user already exists
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find(u => u.username === username)) {
        alert('Username already exists.');
        return;
    }

    // Convert photo to base64
    const reader = new FileReader();
    reader.onload = function(e) {
        const user = {
            username,
            email,
            password,
            photo: e.target.result
        };
        users.push(user);
        localStorage.setItem('users', JSON.stringify(users));
        alert('Account created successfully!');
        window.location.href = 'login.html';
    };
    if (photoFile) {
        reader.readAsDataURL(photoFile);
    } else {
        alert('Please select a profile photo.');
    }
}

// Check if user is logged in
function checkLogin() {
    const user = localStorage.getItem('loggedInUser');
    if (!user) {
        window.location.href = 'index.html';
    }
    return user;
}

// Logout functionality
function logout() {
    localStorage.removeItem('loggedInUser');
    window.location.href = 'index.html';
}

// Render movie grid
function renderMovies() {
    const movieGrid = document.getElementById('movie-grid');
    movieGrid.innerHTML = '';
    movies.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';
        movieCard.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title}">
            <div class="movie-info">
                <h3>${movie.title}</h3>
                <p>${movie.year} • ${movie.language} • ${movie.genre}</p>
                <p>${movie.description}</p>
                <button class="watch-btn" onclick="showStreaming(${movie.id})">Where to Watch</button>
            </div>
        `;
        movieGrid.appendChild(movieCard);
    });
}

// Watch movie (placeholder)
function watchMovie(id) {
    alert(`Playing ${movies.find(m => m.id === id).title}`);
}

// Show streaming services
function showStreaming(id) {
    const movie = movies.find(m => m.id === id);
    alert(`${movie.title} is available on: ${movie.streaming.join(', ')}`);
}

// Handle review submission
function handleReview(event) {
    event.preventDefault();
    const reviewText = document.getElementById('review-text').value;
    const reviewerEmail = document.getElementById('reviewer-email').value;
    const reviewerName = checkLogin();

    // Send email using EmailJS
    emailjs.init('YOUR_PUBLIC_KEY'); // Replace with actual public key

    const templateParams = {
        from_name: reviewerName,
        from_email: reviewerEmail,
        to_email: 'akashmnayak2006@gmail.com',
        message: reviewText
    };

    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
        .then(function(response) {
            alert('Review sent successfully!');
            event.target.reset();
        }, function(error) {
            alert('Failed to send review. Please try again.');
            console.error('EmailJS error:', error);
        });
}

// Initialize pages
document.addEventListener('DOMContentLoaded', function() {
    // Welcome page
    const loginBtn = document.getElementById('login-btn');
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            window.location.href = 'login.html';
        });
    }
    const signupBtn = document.getElementById('signup-btn');
    if (signupBtn) {
        signupBtn.addEventListener('click', () => {
            window.location.href = 'signup.html';
        });
    }

    // Login page
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Signup page
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }

    // Library page
    const movieGrid = document.getElementById('movie-grid');
    if (movieGrid) {
        checkLogin();
        const userPhoto = localStorage.getItem('userPhoto');
        if (userPhoto) {
            document.getElementById('user-photo').src = userPhoto;
        }
        renderMovies();
        document.getElementById('review-btn').addEventListener('click', () => {
            window.location.href = 'review.html';
        });
    }

    // Review page
    const reviewForm = document.getElementById('review-form');
    if (reviewForm) {
        checkLogin();
        reviewForm.addEventListener('submit', handleReview);
        renderReviews();
        document.getElementById('back-btn').addEventListener('click', () => {
            window.location.href = 'library.html';
        });
    }
});