/* ==========================================================================
   music.js — the "▷ Song Title  Artist" button under your job title

   HOW TO ADD A SONG
   1. Put the audio file (mp3 recommended) in the assets/music/ folder.
   2. Add a line to PLAYLIST below:
        file   = path to the file
        title  = song name shown in bold
        artist = name shown beside it (use "" to show nothing)
   With several songs, the next one plays when a song ends (then loops back
   to the first). With one song, it repeats.
   If a file is missing, it is skipped; if none work, the button is hidden.
   ========================================================================== */

const PLAYLIST = [
  { file: "assets/music/young-dumb-and-broke.mp3", title: "Young Dumb & Broke", artist: "Khalid" },
  // { file: "assets/music/another-song.mp3", title: "Another Song", artist: "Artist Name" },
];

document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("musicPlayer");
  const icon = document.getElementById("musicIcon");
  const titleEl = document.getElementById("musicTitle");
  const artistEl = document.getElementById("musicArtist");
  if (!button || PLAYLIST.length === 0) return;

  const audio = new Audio();
  audio.preload = "metadata"; // checks the file exists without downloading it all
  let current = 0;
  let failed = 0; // how many files in a row could not be loaded

  function loadTrack(index) {
    const track = PLAYLIST[index];
    current = index;
    audio.src = track.file;
    audio.loop = PLAYLIST.length === 1;
    titleEl.textContent = track.title;
    artistEl.textContent = track.artist || "";
    button.title = track.artist ? `${track.title} — ${track.artist}` : track.title;
  }

  function setPlaying(isPlaying) {
    button.classList.toggle("is-playing", isPlaying);
    icon.className = `bi ${isPlaying ? "bi-pause" : "bi-play"} music-icon`;
    button.setAttribute("aria-label", `${isPlaying ? "Pause" : "Play"} ${titleEl.textContent}`);
  }

  function nextTrack(autoplay) {
    loadTrack((current + 1) % PLAYLIST.length);
    if (autoplay) audio.play().catch(() => setPlaying(false));
  }

  button.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  });

  audio.addEventListener("play", () => setPlaying(true));
  audio.addEventListener("pause", () => setPlaying(false));
  audio.addEventListener("ended", () => nextTrack(true));
  audio.addEventListener("loadedmetadata", () => {
    failed = 0;
    button.hidden = false;
  });

  // Missing or unsupported file: try the next one, hide the button if none work
  audio.addEventListener("error", () => {
    failed += 1;
    if (failed >= PLAYLIST.length) {
      button.hidden = true;
      audio.removeAttribute("src");
      return;
    }
    nextTrack(!audio.paused || button.classList.contains("is-playing"));
  });

  loadTrack(0);
});
