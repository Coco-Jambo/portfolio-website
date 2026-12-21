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


// Which controller button does what. The numbers are the "standard"
// button layout that browsers use for every common controller.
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
const REPEAT_DELAY = 400;   // ms before the first repeat
const REPEAT_EVERY = 140;   // ms between repeats
const STICK_DEADZONE = 0.5; // how far the stick must be pushed (0 = centre, 1 = edge)

let running = false;
const held = {};            // key -> time (ms) when it should fire again; missing = not held


// Called once by main.js
export function setupGamepad() {
  if (!navigator.getGamepads) return;   // very old browser: no controller support

  // Start reading the controller as soon as one shows up. Browsers announce
  // it with "gamepadconnected" after its first button press, but they don't
  // always (e.g. after a reload), so we also check twice per second.
  window.addEventListener('gamepadconnected', start);
  setInterval(() => {
    if (firstPad()) start();
  }, 500);

  // any real key press means the visitor is back on the keyboard
  document.addEventListener('keydown', e => {
    if (e.isTrusted) document.body.classList.remove('pad');
  });
}


// The first connected controller, or undefined if there is none
function firstPad() {
  return [...navigator.getGamepads()].find(p => p && p.connected);
}


// Starts the 60-times-per-second loop (once)
function start() {
  if (running) return;
  running = true;
  requestAnimationFrame(poll);
}


// Looks at the controller once, then asks to be called again next frame
function poll(now) {
  const pad = firstPad();
  if (!pad) {
    running = false;   // unplugged: the check above restarts the loop when it comes back
    return;
  }

  // which keys are "down" right now?
  const down = new Set();
  for (const [button, key] of Object.entries(BUTTONS)) {
    if (pad.buttons[button]?.pressed) down.add(key);
  }
  const [x = 0, y = 0] = pad.axes;   // left stick: -1 (left/up) to 1 (right/down)
  if (x < -STICK_DEADZONE) down.add('ArrowLeft');
  if (x > STICK_DEADZONE) down.add('ArrowRight');
  if (y < -STICK_DEADZONE) down.add('ArrowUp');
  if (y > STICK_DEADZONE) down.add('ArrowDown');

  for (const key of down) {
    if (!(key in held)) {
      // just pressed
      press(key);
      held[key] = now + REPEAT_DELAY;
    } else if (key.startsWith('Arrow') && now >= held[key]) {
      // held long enough: repeat (only directions repeat)
      press(key);
      held[key] = now + REPEAT_EVERY;
    }
  }
  for (const key in held) {
    if (!down.has(key)) delete held[key];   // released
  }

  requestAnimationFrame(poll);
}


// Does what pressing that key on the keyboard would do
function press(key) {
  document.body.classList.add('pad');

  // A real Enter key "clicks" whatever link or button has focus; a pretend
  // one doesn't, so we click it ourselves (e.g. the selected menu item)
  const focused = document.activeElement?.closest('a, button');
  if (key === 'Enter' && focused) {
    focused.click();
    return;
  }

  document.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
}
