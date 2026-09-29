export type FingerType =
  | 'left-pinky'
  | 'left-ring'
  | 'left-middle'
  | 'left-index'
  | 'thumb'
  | 'right-index'
  | 'right-middle'
  | 'right-ring'
  | 'right-pinky';

export interface KeyDefinition {
  primary: string;
  secondary?: string;
  code: string;
  finger: FingerType;
  width?: string; // e.g. "w-16" for Tab/Enter/Shift
  hand: 'left' | 'right' | 'both';
  isHomeKey?: boolean; // F and J bumps!
}

export const FINGER_NAMES: Record<FingerType, string> = {
  'left-pinky': 'Left Pinky',
  'left-ring': 'Left Ring Finger',
  'left-middle': 'Left Middle Finger',
  'left-index': 'Left Pointer Finger',
  'thumb': 'Space Thumb',
  'right-index': 'Right Pointer Finger',
  'right-middle': 'Right Middle Finger',
  'right-ring': 'Right Ring Finger',
  'right-pinky': 'Right Pinky',
};

export const FINGER_COLORS: Record<FingerType, {
  bg: string;
  border: string;
  text: string;
  activeBg: string;
  pillBg: string;
  hex: string;
}> = {
  'left-pinky': {
    bg: 'bg-rose-50',
    border: 'border-rose-300',
    text: 'text-rose-700',
    activeBg: 'bg-rose-500 text-white shadow-rose-200',
    pillBg: 'bg-rose-100 text-rose-800',
    hex: '#F43F5E',
  },
  'left-ring': {
    bg: 'bg-amber-50',
    border: 'border-amber-300',
    text: 'text-amber-700',
    activeBg: 'bg-amber-500 text-white shadow-amber-200',
    pillBg: 'bg-amber-100 text-amber-800',
    hex: '#F59E0B',
  },
  'left-middle': {
    bg: 'bg-emerald-50',
    border: 'border-emerald-300',
    text: 'text-emerald-700',
    activeBg: 'bg-emerald-500 text-white shadow-emerald-200',
    pillBg: 'bg-emerald-100 text-emerald-800',
    hex: '#10B981',
  },
  'left-index': {
    bg: 'bg-sky-50',
    border: 'border-sky-300',
    text: 'text-sky-700',
    activeBg: 'bg-sky-500 text-white shadow-sky-200',
    pillBg: 'bg-sky-100 text-sky-800',
    hex: '#0EA5E9',
  },
  'thumb': {
    bg: 'bg-purple-50',
    border: 'border-purple-300',
    text: 'text-purple-700',
    activeBg: 'bg-purple-500 text-white shadow-purple-200',
    pillBg: 'bg-purple-100 text-purple-800',
    hex: '#A855F7',
  },
  'right-index': {
    bg: 'bg-sky-50',
    border: 'border-sky-300',
    text: 'text-sky-700',
    activeBg: 'bg-sky-500 text-white shadow-sky-200',
    pillBg: 'bg-sky-100 text-sky-800',
    hex: '#0EA5E9',
  },
  'right-middle': {
    bg: 'bg-emerald-50',
    border: 'border-emerald-300',
    text: 'text-emerald-700',
    activeBg: 'bg-emerald-500 text-white shadow-emerald-200',
    pillBg: 'bg-emerald-100 text-emerald-800',
    hex: '#10B981',
  },
  'right-ring': {
    bg: 'bg-amber-50',
    border: 'border-amber-300',
    text: 'text-amber-700',
    activeBg: 'bg-amber-500 text-white shadow-amber-200',
    pillBg: 'bg-amber-100 text-amber-800',
    hex: '#F59E0B',
  },
  'right-pinky': {
    bg: 'bg-rose-50',
    border: 'border-rose-300',
    text: 'text-rose-700',
    activeBg: 'bg-rose-500 text-white shadow-rose-200',
    pillBg: 'bg-rose-100 text-rose-800',
    hex: '#F43F5E',
  },
};

// Row definitions
export const KEYBOARD_ROWS: KeyDefinition[][] = [
  // Number row
  [
    { primary: '`', secondary: '~', code: 'Backquote', finger: 'left-pinky', hand: 'left' },
    { primary: '1', secondary: '!', code: 'Digit1', finger: 'left-pinky', hand: 'left' },
    { primary: '2', secondary: '@', code: 'Digit2', finger: 'left-ring', hand: 'left' },
    { primary: '3', secondary: '#', code: 'Digit3', finger: 'left-middle', hand: 'left' },
    { primary: '4', secondary: '$', code: 'Digit4', finger: 'left-index', hand: 'left' },
    { primary: '5', secondary: '%', code: 'Digit5', finger: 'left-index', hand: 'left' },
    { primary: '6', secondary: '^', code: 'Digit6', finger: 'right-index', hand: 'right' },
    { primary: '7', secondary: '&', code: 'Digit7', finger: 'right-index', hand: 'right' },
    { primary: '8', secondary: '*', code: 'Digit8', finger: 'right-middle', hand: 'right' },
    { primary: '9', secondary: '(', code: 'Digit9', finger: 'right-ring', hand: 'right' },
    { primary: '0', secondary: ')', code: 'Digit0', finger: 'right-pinky', hand: 'right' },
    { primary: '-', secondary: '_', code: 'Minus', finger: 'right-pinky', hand: 'right' },
    { primary: '=', secondary: '+', code: 'Equal', finger: 'right-pinky', hand: 'right' },
    { primary: 'Backspace', code: 'Backspace', finger: 'right-pinky', hand: 'right', width: 'flex-[1.5]' },
  ],
  // Top Row (QWERTY)
  [
    { primary: 'Tab', code: 'Tab', finger: 'left-pinky', hand: 'left', width: 'flex-[1.3]' },
    { primary: 'Q', code: 'KeyQ', finger: 'left-pinky', hand: 'left' },
    { primary: 'W', code: 'KeyW', finger: 'left-ring', hand: 'left' },
    { primary: 'E', code: 'KeyE', finger: 'left-middle', hand: 'left' },
    { primary: 'R', code: 'KeyR', finger: 'left-index', hand: 'left' },
    { primary: 'T', code: 'KeyT', finger: 'left-index', hand: 'left' },
    { primary: 'Y', code: 'KeyY', finger: 'right-index', hand: 'right' },
    { primary: 'U', code: 'KeyU', finger: 'right-index', hand: 'right' },
    { primary: 'I', code: 'KeyI', finger: 'right-middle', hand: 'right' },
    { primary: 'O', code: 'KeyO', finger: 'right-ring', hand: 'right' },
    { primary: 'P', code: 'KeyP', finger: 'right-pinky', hand: 'right' },
    { primary: '[', secondary: '{', code: 'BracketLeft', finger: 'right-pinky', hand: 'right' },
    { primary: ']', secondary: '}', code: 'BracketRight', finger: 'right-pinky', hand: 'right' },
    { primary: '\\', secondary: '|', code: 'Backslash', finger: 'right-pinky', hand: 'right', width: 'flex-[1.1]' },
  ],
  // Home Row (ASDF...)
  [
    { primary: 'Caps', code: 'CapsLock', finger: 'left-pinky', hand: 'left', width: 'flex-[1.6]' },
    { primary: 'A', code: 'KeyA', finger: 'left-pinky', hand: 'left' },
    { primary: 'S', code: 'KeyS', finger: 'left-ring', hand: 'left' },
    { primary: 'D', code: 'KeyD', finger: 'left-middle', hand: 'left' },
    { primary: 'F', code: 'KeyF', finger: 'left-index', hand: 'left', isHomeKey: true },
    { primary: 'G', code: 'KeyG', finger: 'left-index', hand: 'left' },
    { primary: 'H', code: 'KeyH', finger: 'right-index', hand: 'right' },
    { primary: 'J', code: 'KeyJ', finger: 'right-index', hand: 'right', isHomeKey: true },
    { primary: 'K', code: 'KeyK', finger: 'right-middle', hand: 'right' },
    { primary: 'L', code: 'KeyL', finger: 'right-ring', hand: 'right' },
    { primary: ';', secondary: ':', code: 'Semicolon', finger: 'right-pinky', hand: 'right' },
    { primary: "'", secondary: '"', code: 'Quote', finger: 'right-pinky', hand: 'right' },
    { primary: 'Enter', code: 'Enter', finger: 'right-pinky', hand: 'right', width: 'flex-[1.8]' },
  ],
  // Bottom Row (ZXCV...)
  [
    { primary: 'Shift', code: 'ShiftLeft', finger: 'left-pinky', hand: 'left', width: 'flex-[2.1]' },
    { primary: 'Z', code: 'KeyZ', finger: 'left-pinky', hand: 'left' },
    { primary: 'X', code: 'KeyX', finger: 'left-ring', hand: 'left' },
    { primary: 'C', code: 'KeyC', finger: 'left-middle', hand: 'left' },
    { primary: 'V', code: 'KeyV', finger: 'left-index', hand: 'left' },
    { primary: 'B', code: 'KeyB', finger: 'left-index', hand: 'left' },
    { primary: 'N', code: 'KeyN', finger: 'right-index', hand: 'right' },
    { primary: 'M', code: 'KeyM', finger: 'right-index', hand: 'right' },
    { primary: ',', secondary: '<', code: 'Comma', finger: 'right-middle', hand: 'right' },
    { primary: '.', secondary: '>', code: 'Period', finger: 'right-ring', hand: 'right' },
    { primary: '/', secondary: '?', code: 'Slash', finger: 'right-pinky', hand: 'right' },
    { primary: 'Shift', code: 'ShiftRight', finger: 'right-pinky', hand: 'right', width: 'flex-[2.1]' },
  ],
  // Space Row
  [
    { primary: 'Space', code: 'Space', finger: 'thumb', hand: 'both', width: 'flex-[7]' },
  ],
];

/**
 * Maps any typed character or key code to its corresponding finger & key
 */
export function getFingerForKey(charOrCode: string): FingerType | null {
  if (!charOrCode) return null;
  const upper = charOrCode.toUpperCase();
  if (upper === ' ' || charOrCode === 'Space') return 'thumb';

  for (const row of KEYBOARD_ROWS) {
    for (const key of row) {
      if (
        key.primary.toUpperCase() === upper ||
        key.secondary === charOrCode ||
        key.code === charOrCode
      ) {
        return key.finger;
      }
    }
  }
  return null;
}

export function getKeyDefForChar(char: string): KeyDefinition | null {
  if (!char) return null;
  if (char === ' ') {
    return KEYBOARD_ROWS[4][0];
  }
  const upper = char.toUpperCase();
  for (const row of KEYBOARD_ROWS) {
    for (const key of row) {
      if (key.primary.toUpperCase() === upper || key.secondary === char) {
        return key;
      }
    }
  }
  return null;
}
