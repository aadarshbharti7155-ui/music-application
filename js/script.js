const songs = [
  {
    title: "Infinity",
    artist: "Jay Man",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?fit=crop&w=500&h=300"
  },
  {
    title: "Epic Inspiration",
    artist: "AudioCoffee",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?fit=crop&w=500&h=300"
  },
  {
    title: "Acoustic Breeze",
    artist: "Bensound",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?fit=crop&w=500&h=300"
  }
];

let currentIndex = 0;
const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const progressBar = document.getElementById("progress-bar");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const volumeSlider = document.getElementById("volume");
const playlistContainer = document.getElementById("playlist-container");

function loadSong(index) {
  const song = songs[index];
  audio.src = song.src;
  title.textContent = song.title;
  artist.textContent = song.artist;
  cover.src = song.cover;
  highlightPlaylist(index);
}

function playSong() {
  audio.play();
}

function pauseSong() {
  audio.pause();
}

function togglePlay() {
  if (audio.paused) {
    playSong();
  } else {
    pauseSong();
  }
}

function nextSong() {
  currentIndex = (currentIndex + 1) % songs.length;
  loadSong(currentIndex);
  playSong();
}

function prevSong() {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  loadSong(currentIndex);
  playSong();
}

function updateProgress() {
  const { duration, currentTime } = audio;
  progressBar.style.width = `${(currentTime / duration) * 100}%`;
  currentTimeEl.textContent = formatTime(currentTime);
  durationEl.textContent = formatTime(duration);
}

function seek(e) {
  const width = e.currentTarget.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
}

function setVolume(value) {
  audio.volume = value;
}

function formatTime(time) {
  const mins = Math.floor(time / 60) || 0;
  const secs = Math.floor(time % 60) || 0;
  return `${mins}:${secs < 10 ? '0' + secs : secs}`;
}

function highlightPlaylist(index) {
  const items = document.querySelectorAll('.playlist-item');
  items.forEach((el, i) => {
    el.classList.toggle('active', i === index);
  });
}

songs.forEach((song, index) => {
  const div = document.createElement("div");
  div.textContent = `${song.title} — ${song.artist}`;
  div.classList.add("playlist-item");
  div.onclick = () => {
    currentIndex = index;
    loadSong(index);
    playSong();
  };
  playlistContainer.appendChild(div);
});

loadSong(currentIndex);
volumeSlider.value = 0.7;
audio.volume = 0.7;
