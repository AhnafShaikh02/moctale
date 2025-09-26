// modal & search open
const searchModal = new bootstrap.Modal(document.getElementById('searchModal'));
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
searchInput.addEventListener('click', () => searchModal.show());
searchBtn.addEventListener('click', () => searchModal.show());

// selects & containers
const typeSelect = document.getElementById('typeSelect');
const moodSelect = document.getElementById('moodSelect');
const weatherSelect = document.getElementById('weatherSelect');
const resultsContainer = document.getElementById('resultsContainer');
const searchApplyBtn = document.getElementById('searchApplyBtn');

// data with poster and individual page link
const data = {
  anime: {
    happy: [
      { name: 'One Piece', poster: 'assests/onepiece.jpg', link: 'anime/onepiece.html' },
      { name: 'Haikyuu!!', poster: 'assests/haikyuu.jpg', link: 'anime/haikyuu.html' },
      { name: 'Fairy Tail', poster: 'assests/fairytail.jpg', link: 'anime/fairytail.html' }
    ],
    falling: [
      { name: 'Your Lie in April', poster: 'assests/yourlie.jpg', link: 'anime/yourlie.html' },
      { name: 'Toradora', poster: 'assests/toradora.jpg', link: 'anime/toradora.html' },
      { name: 'Clannad', poster: 'assests/clannad.jpg', link: 'anime/clannad.html' }
    ],
    sad: [
      { name: 'Anohana', poster: 'assests/anohana.jpg', link: 'anime/anohana.html' },
      { name: 'Violet Evergarden', poster: 'assests/violet.jpg', link: 'anime/violet.html' },
      { name: 'Plastic Memories', poster: 'assests/plasticmemories.jpg', link: 'anime/plastic.html' }
    ],
    broken: [
      { name: 'Paranoia Agent', poster: 'assests/paranoia.jpg', link: 'anime/paranoia.html' },
      { name: 'Serial Experiments Lain', poster: 'assests/lain.jpg', link: 'anime/lain.html' },
      { name: 'Boogiepop Phantom', poster: 'assests/boogiepop.jpg', link: 'anime/boogiepop.html' }
    ],
    angry: [
      { name: 'Attack on Titan', poster: 'assests/aot.jpg', link: 'anime/aot.html' },
      { name: 'Demon Slayer', poster: 'assests/demonslayer.jpg', link: 'anime/demonslayer.html' },
      { name: 'Tokyo Ghoul', poster: 'assests/tokyoghoul.jpg', link: 'anime/tokyoghoul.html' }
    ],
    chill: [
      { name: 'Barakamon', poster: 'assests/barakamon.jpg', link: 'anime/barakamon.html' },
      { name: 'Laid-Back Camp', poster: 'assests/laidback.jpg', link: 'anime/laidback.html' },
      { name: 'Mushishi', poster: 'assests/mushishi.jpg', link: 'anime/mushishi.html' }
    ]
  },
  movies: {
    happy: [
      { name: 'The Grand Budapest Hotel', poster: 'assests/grandbudapest.jpg', link: 'movies/grandbudapest.html' },
      { name: 'Amélie', poster: 'assests/amelie.jpg', link: 'movies/amelie.html' },
      { name: 'Midnight in Paris', poster: 'assests/midnight.jpg', link: 'movies/midnight.html' }
    ],
    falling: [
      { name: 'The Notebook', poster: 'assests/notebook.jpg', link: 'movies/notebook.html' },
      { name: 'Pride & Prejudice', poster: 'assests/pride.jpg', link: 'movies/pride.html' },
      { name: 'La La Land', poster: 'assests/lalaland.jpg', link: 'movies/lalaland.html' }
    ],
    sad: [
      { name: 'Manchester by the Sea', poster: 'assests/manchester.jpg', link: 'movies/manchester.html' },
      { name: 'Requiem for a Dream', poster: 'assests/requiem.jpg', link: 'movies/requiem.html' },
      { name: 'Schindler’s List', poster: 'assests/schindler.jpg', link: 'movies/schindler.html' }
    ],
    broken: [
      { name: 'Eternal Sunshine', poster: 'assests/eternal.jpg', link: 'movies/eternal.html' },
      { name: 'Her', poster: 'assests/her.jpg', link: 'movies/her.html' },
      { name: 'Lost in Translation', poster: 'assests/lost.jpg', link: 'movies/lost.html' }
    ],
    angry: [
      { name: 'John Wick', poster: 'assests/johnwick.jpg', link: 'movies/johnwick.html' },
      { name: 'Mad Max: Fury Road', poster: 'assests/madmax.jpg', link: 'movies/madmax.html' },
      { name: 'Gladiator', poster: 'assests/gladiator.jpg', link: 'movies/gladiator.html' }
    ],
    chill: [
      { name: 'Chef', poster: 'assests/chef.jpg', link: 'movies/chef.html' },
      { name: 'About Time', poster: 'assests/abouttime.jpg', link: 'movies/abouttime.html' },
      { name: 'Midnight in Paris', poster: 'assests/midnight.jpg', link: 'movies/midnight.html' }
    ]
  },
  songs: {
    happy: [
      { name: 'Happy - Pharrell Williams', poster: 'assests/bg.mp4', link: 'songs/happy.html' },
      { name: 'Can’t Stop the Feeling - Justin Timberlake', poster: 'assests/feeling.jpg', link: 'songs/feeling.html' },
      { name: 'Uptown Funk - Bruno Mars', poster: 'assests/uptown.jpg', link: 'songs/uptown.html' }
    ],
    falling: [
      { name: 'Perfect - Ed Sheeran', poster: 'assests/perfect.jpg', link: 'songs/perfect.html' },
      { name: 'Thinking Out Loud - Ed Sheeran', poster: 'assests/thinking.jpg', link: 'songs/thinking.html' },
      { name: 'Love Story - Taylor Swift', poster: 'assests/lovestory.jpg', link: 'songs/lovestory.html' }
    ],
    sad: [
      { name: 'Someone Like You - Adele', poster: 'assests/adele.jpg', link: 'songs/adele.html' },
      { name: 'Hurt - Johnny Cash', poster: 'assests/hurt.jpg', link: 'songs/hurt.html' },
      { name: 'Tears in Heaven - Eric Clapton', poster: 'assests/tears.jpg', link: 'songs/tears.html' }
    ],
    broken: [
      { name: 'Creep - Radiohead', poster: 'assests/creep.jpg', link: 'songs/creep.html' },
      { name: 'Nothing Compares 2 U - Sinead O’Connor', poster: 'assests/nothing.jpg', link: 'songs/nothing.html' },
      { name: 'The Scientist - Coldplay', poster: 'assests/scientist.jpg', link: 'songs/scientist.html' }
    ],
    angry: [
      { name: 'Break Stuff - Limp Bizkit', poster: 'assests/breakstuff.jpg', link: 'songs/breakstuff.html' },
      { name: 'Killing in the Name - Rage Against the Machine', poster: 'assests/killing.jpg', link: 'songs/killing.html' },
      { name: 'Headstrong - Trapt', poster: 'assests/headstrong.jpg', link: 'songs/headstrong.html' }
    ],
    chill: [
      { name: 'Sunset Lover - Petit Biscuit', poster: 'assests/sunset.jpg', link: 'songs/sunset.html' },
      { name: 'Weightless - Marconi Union', poster: 'assests/weightless.jpg', link: 'songs/weightless.html' },
      { name: 'Stay Alive - José González', poster: 'assests/stayalive.jpg', link: 'songs/stayalive.html' }
    ]
  },
  // You can continue for manga, manhwa, games in the same structure
};

  // Add other types (songs, series, manhwa-manga) with same structure


// helper: pick n items (repeat if less than n)
function pickN(arr, n) {
  const result = [];
  while (result.length < n) {
    for (let i = 0; i < arr.length && result.length < n; i++) {
      result.push(arr[i]);
    }
  }
  return result;
}

// update results
function updateResults() {
  const type = typeSelect.value;
  const mood = moodSelect.value;
  const weather = weatherSelect.value;

  if (!type || !mood || !weather) {
    resultsContainer.innerHTML = `<p class="text-muted">Select all filters above to see results.</p>`;
    return;
  }

  let possibleResults = (data[type] && data[type][mood]) ? data[type][mood] : [];
  if (!possibleResults.length) {
    resultsContainer.innerHTML = `<p class="text-muted">No results found for this combination.</p>`;
    return;
  }

  // filter by weather
  if (weather === 'rainy' || weather === 'cloudy') {
    possibleResults = possibleResults.filter((_, i) => i % 2 === 0);
  } else if (weather === 'sunny' || weather === 'warm') {
    possibleResults = possibleResults.filter((_, i) => i % 2 !== 0);
  }

  const resultsToShow = pickN(possibleResults, 3);

  // show cards
  resultsContainer.innerHTML = resultsToShow.map(item => `
    <div class="col-md-4 mb-3">
      <a href="${item.link}" style="text-decoration:none; color:inherit;">
        <div class="card bg-secondary bg-opacity-10 text-white h-100">
          <img src="${item.poster}" class="card-img-top" alt="${item.name}">
          <div class="card-body">
            <h6 class="card-title">${item.name}</h6>
            <p class="card-text">
              Type: ${type.replace(/-/g, ' ')}, 
              Mood: ${mood.replace(/-/g, ' ')}, 
              Weather: ${weather}
            </p>
          </div>
        </div>
      </a>
    </div>
  `).join('');
}

// listeners
[typeSelect, moodSelect, weatherSelect].forEach(sel => sel.addEventListener('change', updateResults));

// reset modal on open
document.getElementById('searchModal').addEventListener('show.bs.modal', () => {
  typeSelect.value = '';
  moodSelect.value = '';
  weatherSelect.value = '';
  resultsContainer.innerHTML = `<p class="text-muted">Select all filters above to see results.</p>`;
});

// apply button
searchApplyBtn.addEventListener('click', () => {
  updateResults();
  searchModal.hide();
});
document.addEventListener('DOMContentLoaded', () => {
  // Elements to animate
  const elements = document.querySelectorAll('.card-item, .mini-card, .reason-card, .faq-section, .trending-card, .scroll-row .card-item');

  const directions = ['up','down','left','right'];

  // Initialize elements with random directions
  elements.forEach(el => {
    el.classList.add('scroll-animate');
    el.dataset.direction = directions[Math.floor(Math.random() * directions.length)];
  });

  // Intersection Observer for scroll-triggered animation
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('show');
      } else {
        // Remove show to allow re-animation when scrolling back
        entry.target.classList.remove('show');
      }
    });
  }, { threshold: 0.2 });

  elements.forEach(el => observer.observe(el));
});
