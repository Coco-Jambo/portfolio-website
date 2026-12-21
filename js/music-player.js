// =====================================================================
//  MUSIC-PLAYER.JS: the easter egg
//
//  Clicking the moon 3 times reveals a small music player that plays the
//  tracks listed in content.js (music: [...]), shuffled: every track plays
//  once in a random order, then the order is shuffled again.
//  The HTML is in index.html (<div id="player">), styled by css/player.css
// =====================================================================

import { CONTENT } from './content.js';
import { $, reducedMotion } from './utils.js';
import { setIntroHidden } from './pages/menu.js';
import * as Scene from './scene/scene.js';


// The player's elements from index.html, found once when the file loads
const player = $('#player');           // the whole player box
const audio = $('#audio');             // the <audio> element that actually plays the sound
const playButton = $('#playBtn');
const titleBox = $('#playerTitle');
const secretMessage = $('#secret');    // "★ SECRET FOUND! ★"

const tracks = CONTENT.music;          // the list of { title, file } from content.js
let order = shuffled(tracks.length);   // the play order: track numbers in a random order
let position = 0;                      // where we are in that order (0 = first)

// How many times the moon was clicked. It isn't saved, so it starts at 0
// every time the page is loaded (or refreshed): 3 clicks unlock the player.
// After that, during the same visit, a single click brings it back.
let moonClicks = 0;


// Called once by main.js
export function setupMusicPlayer() {
  document.addEventListener('click', e => {
    // Ignore clicks on buttons, links and panels that happen to be over the moon.
    // (closest(...) finds the clicked element itself, or the nearest element
    // around it, that matches one of these CSS selectors.)
    if (e.target.closest('a, button, .panel, .frame, .player, .entry-list, .tabs, .contact-btn')) return;
    // e.clientX / e.clientY = where the click was, in pixels from the top-left of the window
    if (!Scene.hitsMoon(e.clientX, e.clientY)) return;

    Scene.flashMoon();
    moonClicks++;   // add 1
    if (moonClicks >= 3 && player.hidden) showPlayer();
  });

  // the four buttons. "() => skipTrack(-1)" is a small function that calls
  // skipTrack(-1) when it runs, i.e. when the button is clicked.
  $('#prevBtn').addEventListener('click', () => skipTrack(-1));
  $('#nextBtn').addEventListener('click', () => skipTrack(1));
  playButton.addEventListener('click', playOrPause);
  $('#closeBtn').addEventListener('click', hidePlayer);

  // The <audio> element announces when it starts, pauses and finishes.
  // Keep the play button and the spinning disc in step with it.
  audio.addEventListener('play', () => showPlaying(true));
  audio.addEventListener('pause', () => showPlaying(false));

  // at the end of a track, play the next one
  audio.addEventListener('ended', () => {
    loadTrack(position + 1);
    audio.play();
  });
}


function showPlayer() {
  player.hidden = false;                        // hidden = false makes it appear
  document.body.classList.add('player-open');   // css/player.css leaves room for it
  loadTrack(position);
  setIntroHidden(true);                         // the intro box would overlap the player

  // "★ SECRET FOUND! ★" for 3.5 seconds, only when it was just unlocked
  // (the 3rd click), not when a single click brings the player back
  if (moonClicks === 3) {
    secretMessage.hidden = false;
    setTimeout(() => {
      secretMessage.hidden = true;
    }, 3500);
  }
}


function hidePlayer() {
  audio.pause();
  player.hidden = true;
  document.body.classList.remove('player-open');
}


function playOrPause() {
  if (tracks.length === 0) return;   // nothing to play
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
}


// Show the player as playing (isPlaying = true) or paused (false):
// the "playing" class makes the disc spin (css/player.css), and the button
// shows what clicking it would do next.
function showPlaying(isPlaying) {
  player.classList.toggle('playing', isPlaying);
  playButton.textContent = isPlaying ? '❚❚' : '▶';
  playButton.setAttribute('aria-label', isPlaying ? 'Pause' : 'Play');   // read by screen readers
}


// ◀ (step = -1) or ▶ (step = 1). Keeps playing if it was playing.
function skipTrack(step) {
  if (tracks.length === 0) return;
  const wasPlaying = !audio.paused;
  loadTrack(position + step);   // loading a new track stops the sound...
  if (wasPlaying) audio.play(); // ...so start it again if needed
}


// Load the track at place k of the play order
function loadTrack(k) {
  if (tracks.length === 0) {
    titleBox.textContent = 'No tracks yet';
    return;
  }

  if (k >= tracks.length) {
    // Every track has played: shuffle again, but don't start with the one
    // that just played. (order[order.length - 1] is the last item of order.)
    const last = order[order.length - 1];
    order = shuffled(tracks.length);
    if (order[0] === last && order.length > 1) {
      [order[0], order[1]] = [order[1], order[0]];   // swap the first two
    }
    k = 0;
  }
  if (k < 0) k = tracks.length - 1;   // ◀ on the first track goes to the last one

  position = k;
  const track = tracks[order[position]];   // order says which track number is at this place
  audio.src = track.file;                  // tell the <audio> element which file to play
  showTitle(track.title);
}


// Put the title in the player. If it's too long to fit, make it slide
// (the animation itself is in css/player.css, "slideTitle").
function showTitle(text) {
  // document.createElement makes a new element, not on the page yet
  const span = document.createElement('span');
  span.textContent = text;
  titleBox.replaceChildren(span);   // remove the old title, put the new one in

  // scrollWidth = the full width of the text, clientWidth = the visible part
  const hiddenWidth = titleBox.scrollWidth - titleBox.clientWidth;
  const slide = hiddenWidth > 0 && !reducedMotion;
  titleBox.classList.toggle('slide', slide);
  if (slide) {
    // set two CSS variables that the animation in css/player.css reads
    titleBox.style.setProperty('--shift', `${-hiddenWidth}px`);             // how far to slide
    titleBox.style.setProperty('--time', `${3 + hiddenWidth / 40}s`);       // ~40 pixels per second, plus pauses
  }
}


// The numbers 0, 1, 2 ... n-1 in a random order (the "Fisher-Yates shuffle"):
// go through the list from the end, and swap each number with a random one
// at or before it. Every possible order is equally likely.
function shuffled(n) {
  // Array(n).keys() counts 0, 1, 2 ... n-1, and [...] collects them into a list
  const list = [...Array(n).keys()];
  // "for (start; keep going while; after each round)": i starts at n - 1 and
  // goes down by 1 ("--") each round, as long as it's above 0
  for (let i = n - 1; i > 0; i--) {
    // Math.random() is a random number from 0 up to (not including) 1, so
    // this is a random whole number from 0 to i
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];   // swap the two
  }
  return list;
}
