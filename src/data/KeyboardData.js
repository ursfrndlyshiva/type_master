/* =========================================
   FINGER COLORS
========================================= */

export const fingerColors = {
  leftPinky: "#9ac18a",
  leftRing: "#b8bd45",
  leftMiddle: "#f2bd4d",
  leftIndex: "#91aaa0",

  rightIndex: "#c8889e",
  rightMiddle: "#c8889e",
  rightRing: "#b8bd45",
  rightPinky: "#9ac18a",

  leftThumb: "#c96e5d",
  rightThumb: "#c96e5d",
  thumb: "#c96e5d",
};

/* =========================================
   KEY HELPER
========================================= */

const key = (
  id,
  value,
  label,
  finger,
  span = 2,
  extra = {}
) => ({
  id,
  value,
  label,
  finger,
  span,
  ...extra,
});

/* =========================================
   KEYBOARD ROWS
   30-COLUMN GRID
========================================= */

export const keyboardRows = [

  // ========================================
  // ROW 1 - NUMBER ROW
  // ========================================

  [
    key("Backquote", "`", ["~", "`"], "leftPinky"),
    key("Digit1", "1", ["!", "1"], "leftPinky"),
    key("Digit2", "2", ["@", "2"], "leftRing"),
    key("Digit3", "3", ["#", "3"], "leftMiddle"),
    key("Digit4", "4", ["$", "4"], "leftIndex"),
    key("Digit5", "5", ["%", "5"], "leftIndex"),
    key("Digit6", "6", ["^", "6"], "rightIndex"),
    key("Digit7", "7", ["&", "7"], "rightIndex"),
    key("Digit8", "8", ["*", "8"], "rightMiddle"),
    key("Digit9", "9", ["(", "9"], "rightRing"),
    key("Digit0", "0", [")", "0"], "rightPinky"),
    key("Minus", "-", ["_", "-"], "rightPinky"),
    key("Equal", "=", ["+", "="], "rightPinky"),
    key("Backspace", "Backspace", "Backspace", "rightPinky", 4),
  ],

  // ========================================
  // ROW 2 - TOP ROW
  // ========================================

  [
    key("Tab", "Tab", "Tab", "leftPinky", 4),
    key("KeyQ", "q", "Q", "leftPinky"),
    key("KeyW", "w", "W", "leftRing"),
    key("KeyE", "e", "E", "leftMiddle"),
    key("KeyR", "r", "R", "leftIndex"),
    key("KeyT", "t", "T", "leftIndex"),
    key("KeyY", "y", "Y", "rightIndex"),
    key("KeyU", "u", "U", "rightIndex"),
    key("KeyI", "i", "I", "rightMiddle"),
    key("KeyO", "o", "O", "rightRing"),
    key("KeyP", "p", "P", "rightPinky"),
    key("BracketLeft", "[", ["{", "["], "rightPinky"),
    key("BracketRight", "]", ["}", "]"], "rightPinky"),
    key("Backslash", "\\", ["|", "\\"], "rightPinky", 2),
  ],

  // ========================================
  // ROW 3 - HOME ROW
  // ========================================

  [
    key("CapsLock", "CapsLock", "Caps Lock", "leftPinky", 5),

    key("KeyA", "a", "A", "leftPinky", 2, {
      home: true,
    }),

    key("KeyS", "s", "S", "leftRing", 2, {
      home: true,
    }),

    key("KeyD", "d", "D", "leftMiddle", 2, {
      home: true,
    }),

    key("KeyF", "f", "F", "leftIndex", 2, {
      home: true,
    }),

    key("KeyG", "g", "G", "leftIndex"),

    key("KeyH", "h", "H", "rightIndex"),

    key("KeyJ", "j", "J", "rightIndex", 2, {
      home: true,
    }),

    key("KeyK", "k", "K", "rightMiddle", 2, {
      home: true,
    }),

    key("KeyL", "l", "L", "rightRing", 2, {
      home: true,
    }),

    key("Semicolon", ";", [":", ";"], "rightPinky"),
    key("Quote", "'", ['"', "'"], "rightPinky"),
    key("Enter", "Enter", "Enter", "rightPinky", 5),
  ],

  // ========================================
  // ROW 4 - BOTTOM ROW
  // ========================================

  [
    key("ShiftLeft", "Shift", "Shift", "leftPinky", 5),
    key("KeyZ", "z", "Z", "leftPinky"),
    key("KeyX", "x", "X", "leftRing"),
    key("KeyC", "c", "C", "leftMiddle"),
    key("KeyV", "v", "V", "leftIndex"),
    key("KeyB", "b", "B", "leftIndex"),
    key("KeyN", "n", "N", "rightIndex"),
    key("KeyM", "m", "M", "rightIndex"),
    key("Comma", ",", ["<", ","], "rightMiddle"),
    key("Period", ".", [">", "."], "rightRing"),
    key("Slash", "/", ["?", "/"], "rightPinky"),
    key("ShiftRight", "Shift", "Shift", "rightPinky", 5),
  ],

  // ========================================
  // ROW 5 - SPACE AND MODIFIERS
  // ========================================

  [
    key("ControlLeft", "Control", "Ctrl", "leftPinky", 4),
    key("AltLeft", "Alt", "Alt", "leftThumb", 3),
    key("Space", " ", "Space", "thumb", 16),
    key("AltRight", "Alt", "Alt", "rightThumb", 3),
    key("ControlRight", "Control", "Ctrl", "rightPinky", 4),
  ],
];
