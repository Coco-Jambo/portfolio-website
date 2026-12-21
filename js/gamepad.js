// =====================================================================
//  GAMEPAD.JS: controller support (Xbox, PlayStation, Switch Pro...)
//
//    D-pad or left stick   = arrow keys
//    A  (✕ on PlayStation) = Enter   (opens the selected menu item)
//    B  (○ on PlayStation) = Esc     (back to the menu)
//    LB / RB  (L1 / R1)    = Q / E   (previous / next project)
//    Start                 = Enter
//
//  How it works: browsers don't send "events" when a controller button is
//  pressed. Instead we look at the controller about 60 times per second
//  (each animation frame), notice when a button goes from "up" to "down",
//  and pretend the matching KEY was pressed. keyboard.js then does the
//  rest, so the controls only have to be written once.
//
//  While a controller is being used, <body> gets the class "pad", and
//  css/base.css swaps the keyboard hints (Esc, Enter...) for controller
//  buttons (B, A...). Touching the keyboard swaps them back.
// =====================================================================


// Which controller button stands for which key. The numbers are the
// "standard" button layout that browsers use for every common controller.
const BUTTONS = {
  0: 'Enter',        // A / ✕
  1: 'Escape',       // B / ○
  4: 'q',            // LB / L1
  5: 'e',            // RB / R1
  9: 'Enter',        // Start / Options
  12: 'ArrowUp',     // D-pad
  13: 'ArrowDown',
  14: 'ArrowLeft',
  15: 'ArrowRight',
};

// Holding a direction repeats it, like holding an arrow key
const REPEAT_DELAY = 400;   // milliseconds before the first repeat
const REPEAT_EVERY = 140;   // milliseconds between repeats
const STICK_DEADZONE = 0.5; // how far the stick must be pushed (0 = centre, 1 = edge)

let running = false;        // is the reading loop going?

// The keys being held down right now, each with the time (in milliseconds)
// when it should repeat, e.g. { ArrowDown: 5320 }. A key that isn't in here
// is not held.
const held = {};


// Called once by main.js
export function setupGamepad() {
  // "navigator" describes the browser. A very old browser has no
  // getGamepads function: no controller support, so stop here.
  if (!navigator.getGamepads) return;

  // Start reading the controller as soon as one shows up. Browsers announce
  // it with "gamepadconnected" after its first button press, but they don't
  // always (e.g. after a reload), so we also check every 500 ms:
  // setInterval runs a function again and again, at that interval.
  window.addEventListener('gamepadconnected', start);
  setInterval(() => {
    if (firstPad()) start();
  }, 500);

  // A real key press means the visitor is back on the keyboard.
  // e.isTrusted is true for a real key press, false for the pretend ones made below.
  document.addEventListener('keydown', e => {
    if (e.isTrusted) document.body.classList.remove('pad');
  });
}


// The first connected controller, or undefined if there is none
function firstPad() {
  // getGamepads() returns a list with an empty slot (null) for every unplugged
  // controller. [...x] copies it into an ordinary list, which has find().
  // "pad && pad.connected" = the slot isn't empty AND that controller is connected.
  return [...navigator.getGamepads()].find(pad => pad && pad.connected);
}


// Starts the 60-times-per-second loop (only once)
function start() {
  if (running) return;   // already going: don't start a second loop
  running = true;
  // requestAnimationFrame(fn) asks the browser to call fn just before it next
  // redraws the screen (about 60 times per second)
  requestAnimationFrame(poll);
}


// Looks at the controller once, then asks to be called again next frame.
// now = the time in milliseconds, given by requestAnimationFrame.
function poll(now) {
  const pad = firstPad();
  if (!pad) {
    running = false;   // unplugged: the 500 ms check restarts the loop when it comes back
    return;
  }

  // 1. Which keys are "down" right now?
  // A Set is a list that ignores duplicates (the D-pad and the stick can both say ArrowUp).
  const down = new Set();
  // Object.entries(BUTTONS) turns the object into a list of [button, key] pairs,
  // and "for (... of list)" runs the code once for each pair.
  for (const [button, key] of Object.entries(BUTTONS)) {
    // "?." because some controllers have fewer buttons than the standard layout
    if (pad.buttons[button]?.pressed) down.add(key);
  }
  // The left stick: axes[0] is left / right, axes[1] is up / down, each from -1 to 1.
  // "= 0" is used when the controller has no stick.
  const [x = 0, y = 0] = pad.axes;
  if (x < -STICK_DEADZONE) down.add('ArrowLeft');
  if (x > STICK_DEADZONE) down.add('ArrowRight');
  if (y < -STICK_DEADZONE) down.add('ArrowUp');
  if (y > STICK_DEADZONE) down.add('ArrowDown');

  // 2. Press the keys that just went down, and repeat the directions held long enough
  for (const key of down) {
    if (!(key in held)) {
      // "key in held" asks whether held has an entry with that name: no = just pressed
      press(key);
      held[key] = now + REPEAT_DELAY;
    } else if (key.startsWith('Arrow') && now >= held[key]) {
      // held long enough: repeat (only directions repeat, not buttons)
      press(key);
      held[key] = now + REPEAT_EVERY;
    }
  }

  // 3. Forget the keys that were let go.
  // "for (... in object)" goes through the NAMES in an object; delete removes one.
  for (const key in held) {
    if (!down.has(key)) delete held[key];
  }

  requestAnimationFrame(poll);   // look again at the next frame
}


// Does what pressing that key on the keyboard would do
function press(key) {
  document.body.classList.add('pad');   // show the controller button names

  // A real Enter key "clicks" whatever link or button has the focus; a pretend
  // one doesn't, so we click it ourselves (e.g. the selected menu item).
  const focused = document.activeElement?.closest('a, button');
  if (key === 'Enter' && focused) {
    focused.click();
    return;
  }

  // Make a pretend key press and send it to the page: keyboard.js reacts to it
  // exactly like a real one. (bubbles: true lets it travel up to "document",
  // where keyboard.js is listening.)
  document.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
}
