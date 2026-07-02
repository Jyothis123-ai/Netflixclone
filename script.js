/* ==========================================================================
   Netflix Browse Clone Logic - TMDB Live API & Local Mock Dual-Mode
   ========================================================================== */

// 1. Curated Fallback Database (Using real TMDB backdrop and poster image paths)
const localMoviesData = [
  {
    id: 1,
    title: "Stranger Things",
    overview: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.",
    year: 2022,
    rating: "TV-14",
    duration: "4 Seasons",
    match: "99% Match",
    genres: ["Sci-Fi", "Horror", "Drama"],
    tags: ["Chilling", "Nostalgic", "Supernatural"],
    cast: ["Millie Bobby Brown", "Winona Ryder", "David Harbour"],
    creators: ["The Duffer Brothers"],
    poster: "https://image.tmdb.org/t/p/w780/2MaumbgBlW1NoPo3ZJO38A6v7OS.jpg",
    verticalPoster: "https://image.tmdb.org/t/p/w500/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg",
    backdrop: "https://image.tmdb.org/t/p/w780/2MaumbgBlW1NoPo3ZJO38A6v7OS.jpg",
    progress: 65,
    badgeType: "new-season",
    isTop10Badge: true
  },
  {
    id: 2,
    title: "Wednesday",
    overview: "Smart, sarcastic and a little dead inside, Wednesday Addams investigates a murder spree while making new friends — and foes — at Nevermore Academy.",
    year: 2022,
    rating: "TV-14",
    duration: "1 Season",
    match: "98% Match",
    genres: ["Mystery", "Comedy", "Fantasy"],
    tags: ["Dark", "Quirky", "Gothic"],
    cast: ["Jenna Ortega", "Gwendoline Christie", "Riki Lindhome"],
    creators: ["Tim Burton", "Alfred Gough", "Miles Millar"],
    poster: "https://image.tmdb.org/t/p/w780/hTExot1sfn7dHZjGrk0Aiwpntxt.jpg",
    verticalPoster: "https://image.tmdb.org/t/p/w500/36xXlhEpQqVVPuiZhfoQuaY4OlA.jpg",
    backdrop: "https://image.tmdb.org/t/p/w780/hTExot1sfn7dHZjGrk0Aiwpntxt.jpg",
    progress: 12,
    badgeType: "recently-added",
    isTop10Badge: true
  },
  {
    id: 3,
    title: "Squid Game",
    overview: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games. Inside, a tempting prize awaits — with deadly high stakes.",
    year: 2021,
    rating: "TV-MA",
    duration: "1 Season",
    match: "97% Match",
    genres: ["Thriller", "Drama", "Action"],
    tags: ["Exciting", "Drama", "Action"],
    cast: ["Lee Jung-jae", "Park Hae-soo", "Wi Ha-jun"],
    creators: ["Hwang Dong-hyuk"],
    poster: "https://image.tmdb.org/t/p/w780/or0E36KfzJYZwqXeiCfm1JgepKF.jpg",
    verticalPoster: "https://image.tmdb.org/t/p/w500/2meX1nMdScFOoV4370rqHWKmXhY.jpg",
    backdrop: "https://image.tmdb.org/t/p/w780/or0E36KfzJYZwqXeiCfm1JgepKF.jpg",
    progress: 45,
    badgeType: "recently-added",
    isTop10Badge: true
  },
  {
    id: 4,
    title: "Money Heist",
    overview: "Eight thieves take hostages and lock themselves in the Royal Mint of Spain as a criminal mastermind manipulates the police to carry out his plan.",
    year: 2021,
    rating: "TV-MA",
    duration: "5 Parts",
    match: "95% Match",
    genres: ["Action", "Thriller", "Drama"],
    tags: ["Suspenseful", "Heists", "Strategy"],
    cast: ["Úrsula Corberó", "Álvaro Morte", "Itziar Ituño"],
    creators: ["Álex Pina"],
    poster: "https://image.tmdb.org/t/p/w780/2OMB0ynKlyIenMJWI2Dy9IWT4c.jpg",
    verticalPoster: "https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
    backdrop: "https://image.tmdb.org/t/p/w780/2OMB0ynKlyIenMJWI2Dy9IWT4c.jpg",
    progress: 0,
    badgeType: "recently-added",
    isTop10Badge: true
  },
  {
    id: 5,
    title: "The Flash",
    overview: "After a particle accelerator causes a freak storm, CSI Investigator Barry Allen is struck by lightning and awakens from a coma with power of super speed.",
    year: 2023,
    rating: "TV-14",
    duration: "9 Seasons",
    match: "92% Match",
    genres: ["Sci-Fi", "Action", "Drama"],
    tags: ["Exciting", "Super Heroes", "Time Travel"],
    cast: ["Grant Gustin", "Candice Patton", "Danielle Panabaker"],
    creators: ["Greg Berlanti"],
    poster: "https://image.tmdb.org/t/p/w780/lOr9NKxh4vMweufMOUDJjJhCRHW.jpg",
    verticalPoster: "https://image.tmdb.org/t/p/w500/lOr9NKxh4vMweufMOUDJjJhCRHW.jpg",
    backdrop: "https://image.tmdb.org/t/p/w780/lOr9NKxh4vMweufMOUDJjJhCRHW.jpg",
    progress: 88,
    badgeType: "recently-added",
    isTop10Badge: true
  },
  {
    id: 6,
    title: "The Witcher",
    overview: "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts.",
    year: 2023,
    rating: "TV-MA",
    duration: "3 Seasons",
    match: "94% Match",
    genres: ["Fantasy", "Action", "Drama"],
    tags: ["Exciting", "Fantasy", "Monsters"],
    cast: ["Henry Cavill", "Anya Chalotra", "Freya Allan"],
    creators: ["Lauren Schmidt Hissrich"],
    poster: "https://image.tmdb.org/t/p/w780/9fwJ5ZOF14XjxDsIPDvEvnIo9r0.jpg",
    verticalPoster: "https://image.tmdb.org/t/p/w500/9fwJ5ZOF14XjxDsIPDvEvnIo9r0.jpg",
    backdrop: "https://image.tmdb.org/t/p/w780/9fwJ5ZOF14XjxDsIPDvEvnIo9r0.jpg",
    progress: 0
  },
  {
    id: 7,
    title: "Avatar: The Last Airbender",
    overview: "A young boy known as the Avatar must master the four elemental powers to save a world at war — and fight a ruthless enemy bent on stopping him.",
    year: 2024,
    rating: "TV-14",
    duration: "1 Season",
    match: "99% Match",
    genres: ["Fantasy", "Action", "Adventure"],
    tags: ["Exciting", "Fantasy", "Epic Battle"],
    cast: ["Gordon Cormier", "Kiawentiio", "Ian Ousley"],
    creators: ["Albert Kim"],
    poster: "https://image.tmdb.org/t/p/w780/7BzmK4MWc0cj4hCxwWURt6TS6UR.jpg",
    verticalPoster: "https://image.tmdb.org/t/p/w500/7BzmK4MWc0cj4hCxwWURt6TS6UR.jpg",
    backdrop: "https://image.tmdb.org/t/p/w780/7BzmK4MWc0cj4hCxwWURt6TS6UR.jpg",
    progress: 0,
    badgeType: "new-season",
    isTop10Badge: true
  },
  {
    id: 8,
    title: "Breaking Bad",
    overview: "A terminally ill high school chemistry teacher teams up with a former student to manufacture and sell crystal meth to secure his family's future.",
    year: 2013,
    rating: "TV-MA",
    duration: "5 Seasons",
    match: "98% Match",
    genres: ["Drama", "Thriller"],
    tags: ["Gritty", "Violent", "Crime"],
    cast: ["Bryan Cranston", "Aaron Paul", "Anna Gunn"],
    creators: ["Vince Gilligan"],
    poster: "https://image.tmdb.org/t/p/w780/bsNm9z2TJfe0WO3RedPGWQ8mG1X.jpg",
    verticalPoster: "https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
    backdrop: "https://image.tmdb.org/t/p/w780/bsNm9z2TJfe0WO3RedPGWQ8mG1X.jpg",
    progress: 0
  },
  {
    id: 9,
    title: "Dark",
    overview: "A missing child sets four families on a frantic hunt for answers as they unearth a mind-bending mystery that spans three generations.",
    year: 2020,
    rating: "TV-MA",
    duration: "3 Seasons",
    match: "96% Match",
    genres: ["Sci-Fi", "Mystery", "Drama"],
    tags: ["Ominous", "Time Loops", "Multi-generational"],
    cast: ["Louis Hofmann", "Oliver Masucci", "Jördis Triebel"],
    creators: ["Baran bo Odar", "Jantje Friese"],
    poster: "https://image.tmdb.org/t/p/w780/lHe8iwM4Cdm6RSEiara4PN8ZcBd.jpg",
    verticalPoster: "https://image.tmdb.org/t/p/w500/lHe8iwM4Cdm6RSEiara4PN8ZcBd.jpg",
    backdrop: "https://image.tmdb.org/t/p/w780/lHe8iwM4Cdm6RSEiara4PN8ZcBd.jpg",
    progress: 0
  },
  {
    id: 10,
    title: "Peaky Blinders",
    overview: "A notorious gang in 1919 Birmingham, England, is led by the fierce Tommy Shelby, a crime boss set on moving up in the world no matter the cost.",
    year: 2022,
    rating: "TV-MA",
    duration: "6 Seasons",
    match: "95% Match",
    genres: ["Drama", "Action"],
    tags: ["Vintage", "Crime Syndicate", "Brooding"],
    cast: ["Cillian Murphy", "Helen McCrory", "Paul Anderson"],
    creators: ["Steven Knight"],
    poster: "https://image.tmdb.org/t/p/w780/7sqFEDDmK1hG5m92upolcfQxy7R.jpg",
    verticalPoster: "https://image.tmdb.org/t/p/w500/7sqFEDDmK1hG5m92upolcfQxy7R.jpg",
    backdrop: "https://image.tmdb.org/t/p/w780/7sqFEDDmK1hG5m92upolcfQxy7R.jpg",
    progress: 0
  },
  {
    id: 11,
    title: "Wednesday",
    overview: "Smart, sarcastic and a little dead inside, Wednesday Addams investigates a murder spree while making new friends — and foes — at Nevermore Academy.",
    year: 2022,
    rating: "TV-14",
    duration: "1 Season",
    match: "98% Match",
    genres: ["Mystery", "Comedy", "Fantasy"],
    tags: ["Dark", "Quirky", "Gothic"],
    cast: ["Jenna Ortega", "Gwendoline Christie", "Riki Lindhome"],
    creators: ["Tim Burton", "Alfred Gough", "Miles Millar"],
    poster: "https://image.tmdb.org/t/p/w780/hTExot1sfn7dHZjGrk0Aiwpntxt.jpg",
    verticalPoster: "https://image.tmdb.org/t/p/w500/36xXlhEpQqVVPuiZhfoQuaY4OlA.jpg",
    backdrop: "https://image.tmdb.org/t/p/w780/hTExot1sfn7dHZjGrk0Aiwpntxt.jpg",
    progress: 0
  },
  {
    id: 12,
    title: "Black Mirror",
    overview: "This sci-fi anthology series explores a twisted, high-tech near-future where humanity's greatest innovations and darkest instincts collide.",
    year: 2023,
    rating: "TV-MA",
    duration: "6 Seasons",
    match: "94% Match",
    genres: ["Sci-Fi", "Thriller", "Mystery"],
    tags: ["Glitches", "Satirical", "Distopian Future"],
    cast: ["Aaron Paul", "Josh Hartnett", "Zazie Beetz"],
    creators: ["Charlie Brooker"],
    poster: "https://image.tmdb.org/t/p/w780/2MaumbgBlW1NoPo3ZJO38A6v7OS.jpg",
    verticalPoster: "https://image.tmdb.org/t/p/w500/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg",
    backdrop: "https://image.tmdb.org/t/p/w780/2MaumbgBlW1NoPo3ZJO38A6v7OS.jpg",
    progress: 0
  }
];

// Fallback categories
const localCategories = [
  { id: 'trending', title: 'Your Next Watch', movieIds: [1, 2, 3, 5, 7, 8, 9, 10, 11, 12] },
  { id: 'top10', title: 'Top 10 Movies in India Today', movieIds: [2, 3, 1, 5, 7, 8, 9, 10, 11, 12] },
  { id: 'continue', title: 'Continue Watching for Alex', movieIds: [1, 2, 3, 5], isContinue: true },
  { id: 'popular', title: 'Only on Netflix', movieIds: [7, 8, 9, 10, 11, 12, 1, 2, 3, 5] }
];

// 2. TMDB Genre Mapping Table
const tmdbGenresMap = {
  28: "Action", 12: "Adventure", 16: "Animation", 35: "Comedy", 80: "Crime",
  99: "Documentary", 18: "Drama", 10751: "Family", 14: "Fantasy", 36: "History",
  27: "Horror", 10402: "Music", 9648: "Mystery", 10749: "Romance", 878: "Sci-Fi",
  10770: "TV Movie", 53: "Thriller", 10752: "War", 37: "Western",
  10759: "Action & Adventure", 10762: "Kids", 10763: "News", 10764: "Reality",
  10765: "Sci-Fi & Fantasy", 10766: "Soap", 10767: "Talk", 10768: "War & Politics"
};

// Global App State Variables
let activeAPIKey = localStorage.getItem('tmdb_api_key') || "";
let moviesData = [...localMoviesData]; // Active movie database
let categories = [...localCategories]; // Active rows config
let myFavoriteList = JSON.parse(localStorage.getItem('myFavoriteList')) || [1, 2, 3];

// ==========================================================================
// 3. Application Setup & Event Routing
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  const loadingOverlay = document.getElementById('loading-overlay');
  const mainHeader = document.getElementById('main-header');
  
  // Binding settings modals
  setupTMDBSettingsModal();
  
  // Initial loading service
  initAppContent(() => {
    loadingOverlay.classList.add('fade-out');
  });

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      mainHeader.classList.add('scrolled');
    } else {
      mainHeader.classList.remove('scrolled');
    }
  });

  setupSearchBox();
  setupDropdowns();
  setupThemeToggle();
  setupModalHandlers();
  setupBackToTop();
  setupMyListNavigation();
});

// Load either live TMDB or fallback local mock data
function initAppContent(callback) {
  if (activeAPIKey) {
    fetchTMDBService()
      .then(() => {
        renderAllRows();
        initializeSliderFunctionality();
        initializeScrollObserver();
        if (callback) callback();
      })
      .catch(err => {
        console.error("TMDB Initial Fetch Failed, falling back:", err);
        showToast("TMDB Load Error. Using offline content mode.");
        loadLocalFallback();
        if (callback) callback();
      });
  } else {
    loadLocalFallback();
    if (callback) callback();
  }
}

function loadLocalFallback() {
  moviesData = [...localMoviesData];
  categories = [...localCategories];
  
  // Add invitation banner to configure TMDB
  injectTMDBInviteBanner();
  
  // Set Hero spotlight banner to top fallback item (Stranger Things)
  updateHeroSpotlight(moviesData[0]);
  
  renderAllRows();
  initializeSliderFunctionality();
  initializeScrollObserver();
}

function injectTMDBInviteBanner() {
  const wrapper = document.getElementById('rows-wrapper');
  if (document.querySelector('.tmdb-invite-banner')) return;
  
  const banner = document.createElement('div');
  banner.className = 'tmdb-invite-banner';
  banner.innerHTML = `
    <div class="tmdb-invite-banner-text">
      <strong>Live Data Mode:</strong> Fetch real movie releases, official 16:9 landscape backdrop images, and TV series dynamically from the TMDB API.
    </div>
    <button class="tmdb-invite-banner-btn" id="tmdb-invite-action">Connect TMDB API Key</button>
  `;
  
  wrapper.insertBefore(banner, wrapper.firstChild);
  
  document.getElementById('tmdb-invite-action').addEventListener('click', () => {
    openTMDBSettingsModal();
  });
}

// ==========================================================================
// 4. TMDB Fetching Service
// ==========================================================================
async function fetchTMDBService() {
  const base = "https://api.themoviedb.org/3";
  
  const rowConfigs = [
    { id: 'trending', title: 'Trending Now', url: `${base}/trending/all/week?api_key=${activeAPIKey}` },
    { id: 'popular', title: 'Popular on Netflix', url: `${base}/movie/popular?api_key=${activeAPIKey}` },
    { id: 'toprated', title: 'Top Rated', url: `${base}/movie/top_rated?api_key=${activeAPIKey}` },
    { id: 'action', title: 'Action Movies', url: `${base}/discover/movie?api_key=${activeAPIKey}&with_genres=28` },
    { id: 'comedy', title: 'Comedy Movies', url: `${base}/discover/movie?api_key=${activeAPIKey}&with_genres=35` },
    { id: 'horror', title: 'Horror Movies', url: `${base}/discover/movie?api_key=${activeAPIKey}&with_genres=27` },
    { id: 'romance', title: 'Romance Movies', url: `${base}/discover/movie?api_key=${activeAPIKey}&with_genres=10749` },
    { id: 'animation', title: 'Animation Movies', url: `${base}/discover/movie?api_key=${activeAPIKey}&with_genres=16` },
    { id: 'tvshows', title: 'TV Shows', url: `${base}/discover/tv?api_key=${activeAPIKey}` }
  ];

  moviesData = [];
  categories = [];

  // Concurrently fetch all category data
  const fetches = rowConfigs.map(row => 
    fetch(row.url)
      .then(res => {
        if (!res.ok) throw new Error(`Status ${res.status} from TMDB`);
        return res.json();
      })
      .then(data => {
        const normalized = data.results.map(item => normalizeTMDBItem(item));
        
        // Save items to global dataset
        normalized.forEach(item => {
          if (!moviesData.some(m => m.id === item.id)) {
            moviesData.push(item);
          }
        });

        // Add category row
        categories.push({
          id: row.id,
          title: row.title,
          movieIds: normalized.map(item => item.id)
        });
      })
  );

  await Promise.all(fetches);

  // Set up Top 10 specifically referencing the live Trending results
  const trendingRow = categories.find(c => c.id === 'trending');
  if (trendingRow) {
    // Generate Top 10
    const top10Ids = trendingRow.movieIds.slice(0, 10);
    // Mark as Top 10 badges
    top10Ids.forEach(id => {
      const match = moviesData.find(m => m.id === id);
      if (match) match.isTop10Badge = true;
    });

    // Insert Top 10 row second
    categories.splice(1, 0, {
      id: 'top10',
      title: 'Top 10 Movies in India Today',
      movieIds: top10Ids
    });
  }

  // Prepend Continue Watching row with a subset of popular movies
  const popularRow = categories.find(c => c.id === 'popular');
  if (popularRow) {
    categories.unshift({
      id: 'continue',
      title: 'Continue Watching for Alex',
      movieIds: popularRow.movieIds.slice(2, 6),
      isContinue: true
    });
  }

  // Dynamically set Hero Spotlight Banner to the top trending movie
  if (trendingRow && trendingRow.movieIds.length > 0) {
    const heroShow = moviesData.find(m => m.id === trendingRow.movieIds[0]);
    if (heroShow) {
      updateHeroSpotlight(heroShow);
    }
  }
}

// Convert live TMDB object to local streaming object layout
function normalizeTMDBItem(item) {
  const posterPath = item.backdrop_path 
    ? `https://image.tmdb.org/t/p/w780${item.backdrop_path}`
    : (item.poster_path ? `https://image.tmdb.org/t/p/w780${item.poster_path}` : "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=400&h=225&q=80");
    
  const verticalPosterPath = item.poster_path
    ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
    : (item.backdrop_path ? `https://image.tmdb.org/t/p/w500${item.backdrop_path}` : "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=300&h=450&q=80");

  const year = parseInt(item.release_date || item.first_air_date) || 2024;
  const rating = item.adult ? "TV-MA" : "TV-14";
  const typeLabel = item.media_type === "tv" || item.first_air_date ? "TV Series" : "Movie";

  // Map genres
  const genres = (item.genre_ids || [])
    .map(gid => tmdbGenresMap[gid])
    .filter(Boolean);
  
  if (genres.length === 0) genres.push("Drama", "Sci-Fi");

  // Status badges
  let badgeType = undefined;
  if (item.vote_average > 8.0) badgeType = "new-season";
  else if (item.vote_average > 7.0) badgeType = "recently-added";

  return {
    id: item.id,
    isTMDB: true,
    title: item.title || item.name || item.original_title || "Featured Show",
    overview: item.overview || "No description available at this time.",
    year: year,
    rating: rating,
    duration: typeLabel,
    match: `${Math.round((item.vote_average || 7.0) * 10)}% Match`,
    genres: genres,
    tags: genres.slice(0, 3),
    cast: ["Loading Cast..."],
    creators: ["Loading Production..."],
    poster: posterPath,
    verticalPoster: verticalPosterPath,
    backdrop: posterPath,
    badgeType: badgeType,
    isTop10Badge: false
  };
}

function updateHeroSpotlight(movie) {
  const titleEl = document.querySelector('.hero-title');
  const overviewEl = document.querySelector('.hero-description');
  const bannerEl = document.querySelector('.hero-banner-image');
  
  if (titleEl) titleEl.textContent = movie.title;
  if (overviewEl) overviewEl.textContent = movie.overview;
  if (bannerEl) {
    bannerEl.src = movie.backdrop || movie.poster;
    bannerEl.alt = `${movie.title} Background`;
  }
}

// ==========================================================================
// 5. TMDB Settings Modal Controllers
// ==========================================================================
function setupTMDBSettingsModal() {
  const modal = document.getElementById('tmdb-settings-modal');
  const openBtn = document.getElementById('tmdb-settings-btn');
  const closeBtn = document.getElementById('tmdb-modal-close-btn');
  const saveBtn = document.getElementById('tmdb-save-btn');
  const clearBtn = document.getElementById('tmdb-clear-btn');
  const keyInput = document.getElementById('tmdb-api-key-input');

  openBtn.addEventListener('click', openTMDBSettingsModal);
  closeBtn.addEventListener('click', closeTMDBSettingsModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeTMDBSettingsModal();
  });

  if (activeAPIKey) {
    keyInput.value = activeAPIKey;
  }

  saveBtn.addEventListener('click', () => {
    const key = keyInput.value.trim();
    if (key.length > 0) {
      localStorage.setItem('tmdb_api_key', key);
      activeAPIKey = key;
      showToast("TMDB API Key saved successfully. Reloading...");
      closeTMDBSettingsModal();
      
      // Remove invite banner if it exists
      const banner = document.querySelector('.tmdb-invite-banner');
      if (banner) banner.remove();

      // Show loader overlay again and trigger fetch
      document.getElementById('loading-overlay').classList.remove('fade-out');
      initAppContent(() => {
        document.getElementById('loading-overlay').classList.add('fade-out');
      });
    } else {
      showToast("Please enter a valid API Key.");
    }
  });

  clearBtn.addEventListener('click', () => {
    localStorage.removeItem('tmdb_api_key');
    activeAPIKey = "";
    keyInput.value = "";
    showToast("TMDB Key cleared. Reloading standard view...");
    closeTMDBSettingsModal();
    
    document.getElementById('loading-overlay').classList.remove('fade-out');
    initAppContent(() => {
      document.getElementById('loading-overlay').classList.add('fade-out');
    });
  });
}

function openTMDBSettingsModal() {
  const modal = document.getElementById('tmdb-settings-modal');
  const keyInput = document.getElementById('tmdb-api-key-input');
  keyInput.value = activeAPIKey;
  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeTMDBSettingsModal() {
  const modal = document.getElementById('tmdb-settings-modal');
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// ==========================================================================
// 6. Dynamic Card & Row Render Engine
// ==========================================================================
function renderAllRows() {
  const rowsWrapper = document.getElementById('rows-wrapper');
  
  // Remove existing rows (keep the banner if present)
  const banner = document.querySelector('.tmdb-invite-banner');
  rowsWrapper.innerHTML = '';
  if (banner) rowsWrapper.appendChild(banner);
  
  categories.forEach(cat => {
    let listIds = cat.movieIds;
    if (cat.id === 'mylist-row') {
      listIds = myFavoriteList;
    }
    
    if (listIds.length === 0) return;

    const rowEl = document.createElement('section');
    rowEl.className = 'movie-row';
    rowEl.id = `row-${cat.id}`;
    rowEl.setAttribute('aria-label', cat.title);
    
    const titleEl = document.createElement('h2');
    titleEl.className = 'row-title';
    titleEl.textContent = cat.title;
    rowEl.appendChild(titleEl);
    
    const sliderWrapper = document.createElement('div');
    sliderWrapper.className = 'slider-wrapper';
    
    const leftArrow = document.createElement('button');
    leftArrow.className = 'slider-arrow left-arrow';
    leftArrow.setAttribute('aria-label', `Scroll ${cat.title} left`);
    leftArrow.innerHTML = '<i class="fa-solid fa-chevron-left"></i>';
    
    const rightArrow = document.createElement('button');
    rightArrow.className = 'slider-arrow right-arrow';
    rightArrow.setAttribute('aria-label', `Scroll ${cat.title} right`);
    rightArrow.innerHTML = '<i class="fa-solid fa-chevron-right"></i>';
    
    const track = document.createElement('div');
    track.className = 'row-posters';
    
    listIds.forEach((id, index) => {
      const movie = moviesData.find(m => m.id === id);
      if (!movie) return;
      
      const card = createMovieCard(movie, cat.isContinue, cat.id === 'top10', index + 1);
      track.appendChild(card);
    });
    
    sliderWrapper.appendChild(leftArrow);
    sliderWrapper.appendChild(track);
    sliderWrapper.appendChild(rightArrow);
    
    rowEl.appendChild(sliderWrapper);
    rowsWrapper.appendChild(rowEl);
  });
}

function createMovieCard(movie, isContinue = false, isTop10 = false, rank = 1) {
  const card = document.createElement('div');
  card.className = 'movie-card';
  if (isTop10) {
    card.classList.add('top10-card');
  }
  card.setAttribute('tabindex', '0');
  card.setAttribute('data-movie-id', movie.id);
  
  if (isTop10) {
    const rankEl = document.createElement('div');
    rankEl.className = 'rank-number';
    rankEl.textContent = rank;
    card.appendChild(rankEl);
  }
  
  const posterSrc = isTop10 ? movie.verticalPoster : movie.poster;
  
  const img = document.createElement('img');
  img.className = 'movie-card-img';
  img.src = posterSrc;
  img.alt = `${movie.title} poster`;
  img.loading = 'lazy';
  card.appendChild(img);
  
  // Gradient Title Overlay visible at all times
  const titleOverlay = document.createElement('div');
  titleOverlay.className = 'card-title-overlay';
  const titleText = document.createElement('h3');
  titleText.className = 'card-overlay-title';
  titleText.textContent = movie.title;
  titleOverlay.appendChild(titleText);
  card.appendChild(titleOverlay);
  
  // TOP 10 Corner Red Badge
  if (movie.isTop10Badge && !isTop10) {
    const badge = document.createElement('div');
    badge.className = 'card-badge-top10';
    badge.innerHTML = '<span>TOP</span><span>10</span>';
    card.appendChild(badge);
  }
  
  // Top-Left Red Status Badge
  if (movie.badgeType && !isTop10) {
    const badge = document.createElement('div');
    badge.className = 'card-badge-status';
    if (movie.badgeType === 'recently-added') badge.textContent = 'Recently added';
    else if (movie.badgeType === 'new-season') badge.textContent = 'New Season';
    else if (movie.badgeType === 'new-episode') badge.textContent = 'New Episode';
    else if (movie.badgeType === 'watch-now') badge.textContent = 'Watch Now';
    card.appendChild(badge);
  }
  
  if (isContinue && movie.progress !== undefined) {
    const progressContainer = document.createElement('div');
    progressContainer.style.position = 'absolute';
    progressContainer.style.bottom = '0';
    progressContainer.style.left = '0';
    progressContainer.style.width = '100%';
    progressContainer.style.height = '4px';
    progressContainer.style.backgroundColor = 'rgba(255,255,255,0.2)';
    
    const progressBar = document.createElement('div');
    progressBar.style.height = '100%';
    progressBar.style.backgroundColor = 'var(--accent-color)';
    progressBar.style.width = `${movie.progress}%`;
    
    progressContainer.appendChild(progressBar);
    card.appendChild(progressContainer);
  }
  
  const details = document.createElement('div');
  details.className = 'card-hover-details';
  
  const title = document.createElement('h3');
  title.className = 'card-title';
  title.textContent = movie.title;
  details.appendChild(title);
  
  const btnRow = document.createElement('div');
  btnRow.className = 'card-btn-row';
  
  const playBtn = document.createElement('button');
  playBtn.className = 'card-btn-circle accent-play';
  playBtn.setAttribute('aria-label', `Play ${movie.title}`);
  playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
  playBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    openDetailModal(movie.id);
  });
  
  const isBookmarked = myFavoriteList.includes(movie.id);
  const addBtn = document.createElement('button');
  addBtn.className = 'card-btn-circle add-list-btn';
  addBtn.setAttribute('aria-label', isBookmarked ? 'Remove from My List' : 'Add to My List');
  addBtn.innerHTML = isBookmarked ? '<i class="fa-solid fa-check"></i>' : '<i class="fa-solid fa-plus"></i>';
  addBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleFavorite(movie.id, addBtn);
  });
  
  const likeBtn = document.createElement('button');
  likeBtn.className = 'card-btn-circle';
  likeBtn.setAttribute('aria-label', 'Like content');
  likeBtn.innerHTML = '<i class="fa-regular fa-thumbs-up"></i>';
  
  const infoBtn = document.createElement('button');
  infoBtn.className = 'card-btn-circle info-trigger-btn';
  infoBtn.style.marginLeft = 'auto';
  infoBtn.setAttribute('aria-label', `More info about ${movie.title}`);
  infoBtn.innerHTML = '<i class="fa-solid fa-chevron-down"></i>';
  infoBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    openDetailModal(movie.id);
  });
  
  btnRow.appendChild(playBtn);
  btnRow.appendChild(addBtn);
  btnRow.appendChild(likeBtn);
  btnRow.appendChild(infoBtn);
  details.appendChild(btnRow);
  
  const meta = document.createElement('div');
  meta.className = 'card-meta';
  
  const match = document.createElement('span');
  match.className = 'match-badge';
  match.textContent = movie.match;
  
  const age = document.createElement('span');
  age.className = 'age-badge';
  age.textContent = movie.rating === 'R' || movie.rating === 'TV-MA' ? 'A' : 'U/A 16+';
  
  const duration = document.createElement('span');
  duration.textContent = movie.duration;
  
  const quality = document.createElement('span');
  quality.className = 'quality-badge';
  quality.textContent = 'HD';
  
  meta.appendChild(match);
  meta.appendChild(age);
  meta.appendChild(duration);
  meta.appendChild(quality);
  details.appendChild(meta);
  
  const genres = document.createElement('div');
  genres.className = 'card-genres';
  genres.textContent = movie.tags ? movie.tags.join(' • ') : movie.genres.join(' • ');
  details.appendChild(genres);
  
  card.appendChild(details);
  
  card.addEventListener('click', () => {
    openDetailModal(movie.id);
  });
  
  return card;
}

// Bookmark / Favorite toggling implementation
function toggleFavorite(movieId, buttonEl) {
  const index = myFavoriteList.indexOf(movieId);
  if (index > -1) {
    myFavoriteList.splice(index, 1);
    buttonEl.innerHTML = '<i class="fa-solid fa-plus"></i>';
    buttonEl.setAttribute('aria-label', 'Add to My List');
    showToast("Removed from My List");
  } else {
    myFavoriteList.push(movieId);
    buttonEl.innerHTML = '<i class="fa-solid fa-check"></i>';
    buttonEl.setAttribute('aria-label', 'Remove from My List');
    showToast("Added to My List");
  }
  
  localStorage.setItem('myFavoriteList', JSON.stringify(myFavoriteList));
  
  const myListQuickLink = document.getElementById('my-list-quicklink');
  if (myListQuickLink && myListQuickLink.classList.contains('active')) {
    renderFavoriteGrid();
  } else {
    updateCardIcons();
  }
}

function updateCardIcons() {
  document.querySelectorAll('.movie-card').forEach(card => {
    const mId = parseInt(card.getAttribute('data-movie-id'));
    const addBtn = card.querySelector('.add-list-btn');
    if (addBtn) {
      const isBookmarked = myFavoriteList.includes(mId);
      addBtn.innerHTML = isBookmarked ? '<i class="fa-solid fa-check"></i>' : '<i class="fa-solid fa-plus"></i>';
      addBtn.setAttribute('aria-label', isBookmarked ? 'Remove from My List' : 'Add to My List');
    }
  });
}

// Simple non-intrusive toast notifications
function showToast(message) {
  const existing = document.querySelector('.toast-notification');
  if (existing) existing.remove();
  
  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.style.position = 'fixed';
  toast.style.bottom = '40px';
  toast.style.left = '50%';
  toast.style.transform = 'translateX(-50%) translateY(20px)';
  toast.style.backgroundColor = 'rgba(0, 0, 0, 0.85)';
  toast.style.color = 'white';
  toast.style.padding = '12px 24px';
  toast.style.borderRadius = '30px';
  toast.style.fontSize = '0.9rem';
  toast.style.fontWeight = '600';
  toast.style.zIndex = '9999';
  toast.style.border = '1px solid var(--accent-color)';
  toast.style.boxShadow = '0 10px 25px rgba(0,0,0,0.5)';
  toast.style.opacity = '0';
  toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
  toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color:var(--accent-color);margin-right:10px;"></i> ${message}`;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  }, 50);
  
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// ==========================================================================
// 7. Slider Controller & Keyboard Bindings
// ==========================================================================
function initializeSliderFunctionality() {
  document.querySelectorAll('.movie-row').forEach(row => {
    const track = row.querySelector('.row-posters');
    const leftBtn = row.querySelector('.left-arrow');
    const rightBtn = row.querySelector('.right-arrow');
    
    if (!track || !leftBtn || !rightBtn) return;
    
    const getScrollDistance = () => track.clientWidth * 0.75;
    
    leftBtn.addEventListener('click', () => {
      track.scrollBy({ left: -getScrollDistance(), behavior: 'smooth' });
    });
    
    rightBtn.addEventListener('click', () => {
      track.scrollBy({ left: getScrollDistance(), behavior: 'smooth' });
    });
    
    track.addEventListener('wheel', (e) => {
      if (e.deltaY !== 0) {
        e.preventDefault();
        track.scrollBy({ left: e.deltaY * 2.5, behavior: 'auto' });
      }
    }, { passive: false });
    
    row.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        track.scrollBy({ left: 240, behavior: 'smooth' });
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        track.scrollBy({ left: -240, behavior: 'smooth' });
      }
    });
  });
}

function initializeScrollObserver() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  document.querySelectorAll('.movie-row').forEach(row => {
    observer.observe(row);
  });
}

// ==========================================================================
// 8. Search Engine & Live TMDB Search
// ==========================================================================
function setupSearchBox() {
  const container = document.getElementById('search-box-container');
  const btn = document.getElementById('search-btn');
  const input = document.getElementById('search-input');
  
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    container.classList.toggle('active');
    if (container.classList.contains('active')) {
      input.focus();
    }
  });
  
  document.addEventListener('click', (e) => {
    if (!container.contains(e.target) && container.classList.contains('active') && input.value === '') {
      container.classList.remove('active');
    }
  });
  
  input.addEventListener('input', async (e) => {
    const query = e.target.value.toLowerCase().trim();
    const rowsWrapper = document.getElementById('rows-wrapper');
    
    if (query.length > 0) {
      let matches = [];
      
      if (activeAPIKey) {
        // Query TMDB Live Search
        try {
          const res = await fetch(`https://api.themoviedb.org/3/search/multi?api_key=${activeAPIKey}&query=${encodeURIComponent(query)}`);
          if (res.ok) {
            const data = await res.json();
            matches = data.results
              .filter(item => item.backdrop_path || item.poster_path)
              .map(item => normalizeTMDBItem(item));
            
            // Temporary sync search results with global movies list
            matches.forEach(item => {
              if (!moviesData.some(m => m.id === item.id)) {
                moviesData.push(item);
              }
            });
          }
        } catch (err) {
          console.error("Live search request failed:", err);
        }
      } else {
        // Offline Filter search
        matches = moviesData.filter(movie => {
          return movie.title.toLowerCase().includes(query) || 
                 movie.genres.some(g => g.toLowerCase().includes(query));
        });
      }
      
      rowsWrapper.innerHTML = '';
      
      const searchRow = document.createElement('section');
      searchRow.className = 'movie-row in-view';
      
      const titleEl = document.createElement('h2');
      titleEl.className = 'row-title';
      titleEl.textContent = `Search Results for "${e.target.value}" (${matches.length} found)`;
      searchRow.appendChild(titleEl);
      
      if (matches.length > 0) {
        const gridWrapper = document.createElement('div');
        gridWrapper.style.display = 'grid';
        gridWrapper.style.gridTemplateColumns = 'repeat(auto-fill, minmax(220px, 1fr))';
        gridWrapper.style.gap = '25px';
        gridWrapper.style.padding = '20px 0';
        
        matches.forEach(movie => {
          const card = createMovieCard(movie, false);
          gridWrapper.appendChild(card);
        });
        
        searchRow.appendChild(gridWrapper);
      } else {
        const noResults = document.createElement('p');
        noResults.style.color = 'var(--text-secondary)';
        noResults.style.fontSize = '1.1rem';
        noResults.style.padding = '40px 0';
        noResults.textContent = "No matches found. Try checking for typos or searching other genres.";
        searchRow.appendChild(noResults);
      }
      
      rowsWrapper.appendChild(searchRow);
    } else {
      renderAllRows();
      initializeSliderFunctionality();
      initializeScrollObserver();
    }
  });
}

// ==========================================================================
// 9. Dropdowns & Hamburger Menus
// ==========================================================================
function setupDropdowns() {
  const notifBtn = document.getElementById('notification-btn');
  const notifDropdown = document.getElementById('notifications-dropdown');
  const profileBtn = document.getElementById('profile-btn');
  const profileDropdown = document.getElementById('profile-dropdown');
  const hamburgerBtn = document.getElementById('mobile-nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  
  notifBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    profileDropdown.classList.remove('active');
    document.querySelector('.profile-dropdown-container').classList.remove('active');
    notifDropdown.classList.toggle('active');
  });
  
  profileBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    notifDropdown.classList.remove('active');
    profileDropdown.classList.toggle('active');
    document.querySelector('.profile-dropdown-container').classList.toggle('active');
  });
  
  hamburgerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    mobileDrawer.classList.toggle('active');
    const icon = hamburgerBtn.querySelector('i');
    if (mobileDrawer.classList.contains('active')) {
      icon.className = 'fa-solid fa-xmark';
      hamburgerBtn.setAttribute('aria-expanded', 'true');
    } else {
      icon.className = 'fa-solid fa-bars';
      hamburgerBtn.setAttribute('aria-expanded', 'false');
    }
  });
  
  document.addEventListener('click', () => {
    notifDropdown.classList.remove('active');
    profileDropdown.classList.remove('active');
    document.querySelector('.profile-dropdown-container').classList.remove('active');
    
    if (mobileDrawer.classList.contains('active')) {
      mobileDrawer.classList.remove('active');
      hamburgerBtn.querySelector('i').className = 'fa-solid fa-bars';
      hamburgerBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

// ==========================================================================
// 10. Theme Switching Logic (Dark / Light)
// ==========================================================================
function setupThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('theme') || 'dark';
  if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
    document.body.classList.remove('dark-theme');
    btn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    btn.setAttribute('aria-label', 'Switch to dark mode');
  }
  
  btn.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('light-theme');
    document.body.classList.toggle('dark-theme', !isLight);
    
    if (isLight) {
      btn.innerHTML = '<i class="fa-solid fa-sun"></i>';
      btn.setAttribute('aria-label', 'Switch to dark mode');
      localStorage.setItem('theme', 'light');
    } else {
      btn.innerHTML = '<i class="fa-solid fa-moon"></i>';
      btn.setAttribute('aria-label', 'Switch to light mode');
      localStorage.setItem('theme', 'dark');
    }
    
    updateCardIcons();
  });
}

// ==========================================================================
// 11. Detail Modal Lazy Credit Fetching
// ==========================================================================
function setupModalHandlers() {
  const modal = document.getElementById('detail-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const playHeroBtn = document.getElementById('hero-play-btn');
  const infoHeroBtn = document.getElementById('hero-info-btn');
  
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
  
  if (playHeroBtn) {
    playHeroBtn.addEventListener('click', () => {
      const topTrendingId = categories.find(c => c.id === 'trending')?.movieIds[0];
      if (topTrendingId) openDetailModal(topTrendingId);
    });
  }
  if (infoHeroBtn) {
    infoHeroBtn.addEventListener('click', () => {
      const topTrendingId = categories.find(c => c.id === 'trending')?.movieIds[0];
      if (topTrendingId) openDetailModal(topTrendingId);
    });
  }
}

async function openDetailModal(movieId) {
  const movie = moviesData.find(m => m.id === movieId);
  if (!movie) return;
  
  const modal = document.getElementById('detail-modal');
  
  document.getElementById('modal-title-text').textContent = movie.title;
  document.getElementById('modal-match-rate').textContent = movie.match;
  document.getElementById('modal-year').textContent = movie.year;
  document.getElementById('modal-rating').textContent = movie.rating;
  document.getElementById('modal-duration').textContent = movie.duration;
  document.getElementById('modal-description-text').textContent = movie.overview;
  
  document.getElementById('modal-cast-list').textContent = "Loading cast list...";
  document.getElementById('modal-creators-list').textContent = "Loading crew list...";
  document.getElementById('modal-genres-list').textContent = movie.genres.join(', ');
  
  const bannerImg = document.getElementById('modal-banner-img');
  bannerImg.src = movie.backdrop || movie.poster;
  bannerImg.alt = `${movie.title} spotlight`;
  
  const myListBtn = document.getElementById('modal-action-mylist');
  let isBookmarked = myFavoriteList.includes(movie.id);
  myListBtn.innerHTML = isBookmarked ? '<i class="fa-solid fa-check"></i>' : '<i class="fa-solid fa-plus"></i>';
  myListBtn.setAttribute('aria-label', isBookmarked ? 'Remove from My List' : 'Add to My List');
  
  const newMyListBtn = myListBtn.cloneNode(true);
  myListBtn.parentNode.replaceChild(newMyListBtn, myListBtn);
  newMyListBtn.addEventListener('click', () => {
    toggleFavorite(movie.id, newMyListBtn);
  });
  
  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  // Async lazy-fetch Cast and Creators from TMDB credits endpoint
  if (movie.isTMDB && activeAPIKey) {
    try {
      const type = movie.duration === "TV Series" ? "tv" : "movie";
      const creditsRes = await fetch(`https://api.themoviedb.org/3/${type}/${movie.id}/credits?api_key=${activeAPIKey}`);
      if (creditsRes.ok) {
        const credits = await creditsRes.json();
        
        // Map Top 4 cast
        const topCast = (credits.cast || [])
          .slice(0, 4)
          .map(actor => actor.name);
        document.getElementById('modal-cast-list').textContent = topCast.length > 0 
          ? topCast.join(', ') 
          : "N/A";
          
        // Map Directors / Executive Producers
        const directors = (credits.crew || [])
          .filter(person => person.job === "Director" || person.job === "Executive Producer")
          .slice(0, 2)
          .map(person => person.name);
        document.getElementById('modal-creators-list').textContent = directors.length > 0 
          ? directors.join(', ') 
          : "Featured Production";
      }
    } catch (err) {
      console.error("Credits retrieval error:", err);
      setDefaultCredits(movie);
    }
  } else {
    setDefaultCredits(movie);
  }
  
  populateRecommendations(movie);
}

function setDefaultCredits(movie) {
  document.getElementById('modal-cast-list').textContent = movie.cast ? movie.cast.join(', ') : "N/A";
  document.getElementById('modal-creators-list').textContent = movie.creators ? movie.creators.join(', ') : "N/A";
}

function closeModal() {
  const modal = document.getElementById('detail-modal');
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

async function populateRecommendations(targetMovie) {
  const recGrid = document.getElementById('modal-recommendations-grid');
  recGrid.innerHTML = '';
  
  let similar = [];
  
  if (targetMovie.isTMDB && activeAPIKey) {
    try {
      const type = targetMovie.duration === "TV Series" ? "tv" : "movie";
      const recRes = await fetch(`https://api.themoviedb.org/3/${type}/${targetMovie.id}/similar?api_key=${activeAPIKey}`);
      if (recRes.ok) {
        const recData = await recRes.json();
        similar = recData.results
          .filter(item => item.backdrop_path || item.poster_path)
          .map(item => normalizeTMDBItem(item));
        
        // Sync recommendation results with global movies list
        similar.forEach(item => {
          if (!moviesData.some(m => m.id === item.id)) {
            moviesData.push(item);
          }
        });
      }
    } catch (err) {
      console.error("Similar recommendations retrieval error:", err);
    }
  }

  // Fallback to genres match if TMDB request empty or inactive
  if (similar.length === 0) {
    similar = moviesData.filter(m => {
      return m.id !== targetMovie.id && 
             m.genres.some(g => targetMovie.genres.includes(g));
    });
  }
  
  if (similar.length < 3) {
    const remainder = moviesData.filter(m => m.id !== targetMovie.id && !similar.includes(m));
    similar = similar.concat(remainder);
  }
  
  similar.slice(0, 3).forEach(movie => {
    const card = document.createElement('div');
    card.className = 'rec-card';
    
    const thumb = document.createElement('div');
    thumb.className = 'rec-card-thumb';
    
    const img = document.createElement('img');
    img.className = 'rec-card-img';
    img.src = movie.poster;
    img.alt = `${movie.title} thumbnail`;
    
    const duration = document.createElement('span');
    duration.className = 'rec-card-duration';
    duration.textContent = movie.duration;
    
    thumb.appendChild(img);
    thumb.appendChild(duration);
    card.appendChild(thumb);
    
    const details = document.createElement('div');
    details.className = 'rec-card-details';
    
    const metaRow = document.createElement('div');
    metaRow.className = 'rec-card-meta';
    
    const title = document.createElement('h4');
    title.className = 'rec-card-title';
    title.textContent = movie.title;
    
    const playBtn = document.createElement('button');
    playBtn.className = 'rec-card-play-btn';
    playBtn.setAttribute('aria-label', `Play ${movie.title}`);
    playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    playBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openDetailModal(movie.id);
    });
    
    metaRow.appendChild(title);
    metaRow.appendChild(playBtn);
    details.appendChild(metaRow);
    
    const statsRow = document.createElement('div');
    statsRow.className = 'card-meta';
    statsRow.style.fontSize = '0.75rem';
    
    const match = document.createElement('span');
    match.className = 'match-badge';
    match.textContent = movie.match;
    
    const year = document.createElement('span');
    year.textContent = movie.year;
    
    const rating = document.createElement('span');
    rating.className = 'age-badge';
    rating.textContent = movie.rating === 'R' || movie.rating === 'TV-MA' ? 'A' : 'U/A 16+';
    
    statsRow.appendChild(match);
    statsRow.appendChild(year);
    statsRow.appendChild(rating);
    details.appendChild(statsRow);
    
    const overview = document.createElement('p');
    overview.className = 'rec-card-overview';
    overview.textContent = movie.overview;
    details.appendChild(overview);
    
    card.appendChild(details);
    
    card.addEventListener('click', () => {
      openDetailModal(movie.id);
      document.getElementById('detail-modal').scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    recGrid.appendChild(card);
  });
}

// ==========================================================================
// 12. Back-to-Top Button
// ==========================================================================
function setupBackToTop() {
  const btn = document.getElementById('back-to-top');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });
  
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ==========================================================================
// 13. Bookmark Filtering (My List Navigation View)
// ==========================================================================
function setupMyListNavigation() {
  const homeLink = document.getElementById('nav-home');
  const tvLink = document.getElementById('nav-tv');
  const moviesLink = document.getElementById('nav-movies');
  const popularLink = document.getElementById('nav-popular');
  const myListLink = document.getElementById('nav-mylist');
  const quickMyList = document.getElementById('my-list-quicklink');
  
  const handleMyListClick = (e) => {
    e.preventDefault();
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    myListLink.classList.add('active');
    renderFavoriteGrid();
  };
  
  if (myListLink) myListLink.addEventListener('click', handleMyListClick);
  if (quickMyList) quickMyList.addEventListener('click', handleMyListClick);
  
  const restoreMainView = (e) => {
    e.preventDefault();
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    homeLink.classList.add('active');
    
    // Refresh rows
    if (activeAPIKey) {
      document.getElementById('loading-overlay').classList.remove('fade-out');
      fetchTMDBService()
        .then(() => {
          renderAllRows();
          initializeSliderFunctionality();
          initializeScrollObserver();
          document.getElementById('loading-overlay').classList.add('fade-out');
        });
    } else {
      loadLocalFallback();
    }
  };
  
  homeLink.addEventListener('click', restoreMainView);
  document.getElementById('logo-brand').addEventListener('click', restoreMainView);
}

function renderFavoriteGrid() {
  const rowsWrapper = document.getElementById('rows-wrapper');
  
  // Keep invitation banner if present
  const banner = document.querySelector('.tmdb-invite-banner');
  rowsWrapper.innerHTML = '';
  if (banner) rowsWrapper.appendChild(banner);
  
  const myListRow = document.createElement('section');
  myListRow.className = 'movie-row in-view';
  
  const titleEl = document.createElement('h2');
  titleEl.className = 'row-title';
  titleEl.textContent = `My Favorite List (${myFavoriteList.length} items)`;
  myListRow.appendChild(titleEl);
  
  if (myFavoriteList.length > 0) {
    const gridWrapper = document.createElement('div');
    gridWrapper.style.display = 'grid';
    gridWrapper.style.gridTemplateColumns = 'repeat(auto-fill, minmax(220px, 1fr))';
    gridWrapper.style.gap = '25px';
    gridWrapper.style.padding = '20px 0';
    
    myFavoriteList.forEach(id => {
      const movie = moviesData.find(m => m.id === id);
      if (movie) {
        const card = createMovieCard(movie, false);
        gridWrapper.appendChild(card);
      }
    });
    
    myListRow.appendChild(gridWrapper);
  } else {
    const emptyList = document.createElement('p');
    emptyList.style.color = 'var(--text-secondary)';
    emptyList.style.fontSize = '1.1rem';
    emptyList.style.padding = '60px 0';
    emptyList.textContent = "Your list is empty. Add movies and series by clicking the '+' plus icon on cards!";
    myListRow.appendChild(emptyList);
  }
  
  rowsWrapper.appendChild(myListRow);
}
