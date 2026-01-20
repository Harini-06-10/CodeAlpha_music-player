const songs = [
  { title: "Song One", artist: "Artist A", file: "songs/song1.mp3" },
  { title: "Song Two", artist: "Artist B", file: "songs/song2.mp3" },
  { title: "Song Three", artist: "Artist C", file: "songs/song3.mp3" }
];

let index = 0;
const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const current = document.getElementById("current");
const duration = document.getElementById("duration");
const volume = document.getElementById("volume");
const playlist = document.getElementById("playlist");

function loadSong(i) {
  audio.src = songs[i].file;
  title.innerText = songs[i].title;
  artist.innerText = songs[i].artist;
}

function togglePlay() {
  if (audio.paused) audio.play();
  else audio.pause();
}

function nextSong() {
  index = (index + 1) % songs.length;
  loadSong(index);
  audio.play();
}

function prevSong() {
  index = (index - 1 + songs.length) % songs.length;
  loadSong(index);
  audio.play();
}

audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100 || 0;
  current.innerText = formatTime(audio.currentTime);
  duration.innerText = formatTime(audio.duration);
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

audio.addEventListener("ended", nextSong); // autoplay

function formatTime(sec) {
  if (!sec) return "0:00";
  let m = Math.floor(sec / 60);
  let s = Math.floor(sec % 60);
  return m + ":" + (s < 10 ? "0" + s : s);
}

// Playlist
songs.forEach((song, i) => {
  const li = document.createElement("li");
  li.innerText = song.title + " - " + song.artist;
  li.onclick = () => {
    index = i;
    loadSong(index);
    audio.play();
  };
  playlist.appendChild(li);
});

loadSong(index);
