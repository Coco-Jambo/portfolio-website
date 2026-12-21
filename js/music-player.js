// =====================================================================
//  MUSIC-PLAYER.JS: the easter egg
//
//  Clicking the moon 5 times reveals a small music player that plays the
//  tracks listed in content.js (music: [...]).
//  The HTML is in index.html (<div id="player">), styled by css/player.css
// =====================================================================

import { CONTENT } from './content.js';
import { $, load, save } from './utils.js';
import { setIntroHidden } from './pages/menu.js';
import * as Scene from './scene/scene.js';


const player = $('#player');
const audio = $('#audio');   // the <audio> element that actually plays the sound
const tracks = CONTENT.music;
let track = 0;               // which track is loaded


// Called once by main.js
export function setupMusicPlayer() {
  // once the secret was found, a single click brings the player back
  let moonClicks = load('moonSecret') ? 5 : 0;

  document.addEventListener('click', e => {
    // ignore clicks on buttons, links and panels that happen to be over the moon
    if (e.target.closest('a, button, .panel, .frame, .player, .entry-list, .tabs, .contact-btn')) return;
    if (!Scene.hitsMoon($('#scene'), e.clientX, e.clientY)) return;

    Scene.flashMoon();
    moonClicks++;
    if (moonClicks >= 5 && player.hidden) showPlayer();
  });

  // the buttons
  $('#prevBtn').onclick = () => skipTrack(-1);
  $('#nextBtn').onclick = () => skipTrack(1);

  $('#playBtn').onclick = () => {
    if (tracks.length === 0) return;
    if (audio.paused) audio.play();
    else audio.pause();
  };

  $('#closeBtn').onclick = () => {
    audio.pause();
    player.hidden = true;
    document.body.classList.remove('player-open');
  };

  // keep the play button and the spinning disc in sync with the audio
  audio.addEventListener('play', () => {
    player.classList.add('playing');
    $('#playBtn').textContent = '❚❚';
    $('#playBtn').setAttribute('aria-label', 'Pause');
  });

  audio.addEventListener('pause', () => {
    player.classList.remove('playing');
    $('#playBtn').textContent = '▶';
    $('#playBtn').setAttribute('aria-label', 'Play');
  });

  // at the end of a track, play the next one
  audio.addEventListener('ended', () => {
    loadTrack(track + 1);
    audio.play();
  });
}


function showPlayer() {
  const firstTime = !load('moonSecret');
  save('moonSecret', '1');
  player.hidden = false;
  document.body.classList.add('player-open');   // on phones, the CSS leaves room for it
  loadTrack(track);
  setIntroHidden(true);   // the intro box would overlap the player

  if (firstTime) {
    $('#secret').hidden = false;   // "★ SECRET FOUND! ★" for 3.5 seconds
    setTimeout(() => $('#secret').hidden = true, 3500);
  }
}


function loadTrack(k) {
  if (tracks.length === 0) {
    $('#playerCount').textContent = 'NOW PLAYING · 0/0';
    $('#playerTitle').textContent = 'No tracks yet';
    return;
  }
  track = (k + tracks.length) % tracks.length;   // wraps around
  audio.src = tracks[track].file;
  $('#playerCount').textContent = `NOW PLAYING · ${track + 1}/${tracks.length}`;
  $('#playerTitle').textContent = tracks[track].title;
}


function skipTrack(step) {
  if (tracks.length === 0) return;
  const wasPlaying = !audio.paused;
  loadTrack(track + step);
  if (wasPlaying) audio.play();
}
