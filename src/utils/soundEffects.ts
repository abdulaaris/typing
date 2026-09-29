/**
 * Ultra-realistic keyboard sound engine modeled directly after physical keyboards and Typing.com.
 * Features:
 * - Real mechanical keyboard acoustic profile: transient click + chassis plate thud + organic jitter.
 * - Deep resonant spacebar stabilizer sound.
 * - Signature Typing.com dissonant error buzzer ("BZZT/DUNK").
 * - Zero lag Web Audio API synthesis.
 */

export type SoundTheme = 'typing-com' | 'typewriter' | 'laptop' | 'bubble';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private volume: number = 0.75;
  private currentTheme: SoundTheme = 'typing-com';

  constructor() {
    try {
      const savedMute = localStorage.getItem('keysprout_sound_muted');
      if (savedMute !== null) {
        this.isMuted = savedMute === 'true';
      }
      const savedTheme = localStorage.getItem('keysprout_sound_theme') as SoundTheme | null;
      if (savedTheme && ['typing-com', 'typewriter', 'laptop', 'bubble'].includes(savedTheme)) {
        this.currentTheme = savedTheme;
      }
    } catch {
      // Ignore
    }
  }

  private initContext() {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    try {
      localStorage.setItem('keysprout_sound_muted', String(this.isMuted));
    } catch {
      // Ignore
    }
    if (!this.isMuted) {
      this.playCorrectKey(0, false);
    }
    return this.isMuted;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public setTheme(theme: SoundTheme) {
    this.currentTheme = theme;
    try {
      localStorage.setItem('keysprout_sound_theme', theme);
    } catch {
      // Ignore
    }
    this.playCorrectKey(0, false);
  }

  public getTheme(): SoundTheme {
    return this.currentTheme;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
  }

  /**
   * Real keyboard typing sound.
   * Accurately reproduces physical keyboard keyclicks:
   * 1. High transient plastic stem impact / leaf click (4kHz - 6kHz bandpass burst)
   * 2. Low-mid mechanical plate bottom-out thud (220Hz - 340Hz)
   * 3. Randomized micro-pitch jitter (so fast typing sounds like real fingers on real keys)
   * 4. Deeper stabilizer rattle on Spacebar
   */
  public playCorrectKey(combo: number = 0, isSpace: boolean = false) {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      // Organic variance per key strike (+/- 6%)
      const jitter = (Math.random() - 0.5) * 0.12;

      if (this.currentTheme === 'typewriter') {
        this.playTypewriter(now, isSpace, jitter);
      } else if (this.currentTheme === 'laptop') {
        this.playLaptopKey(now, isSpace, jitter);
      } else if (this.currentTheme === 'bubble') {
        this.playBubbleKey(now, combo, isSpace);
      } else {
        // Default: Realistic Typing.com Mechanical Keyboard Click
        this.playRealKeyboardClick(now, isSpace, jitter);
      }
    } catch {
      // Ignore audio glitch
    }
  }

  /**
   * Authentic Physical Keyboard Keypress
   * Generates a realistic tactile click + plate bottom-out thud
   */
  private playRealKeyboardClick(now: number, isSpace: boolean, jitter: number) {
    if (!this.ctx) return;

    // 1. High-frequency switch click / plastic impact (3.8kHz - 5.5kHz)
    const clickDuration = isSpace ? 0.016 : 0.012;
    const clickBufferSize = Math.floor(this.ctx.sampleRate * clickDuration);
    const clickBuffer = this.ctx.createBuffer(1, clickBufferSize, this.ctx.sampleRate);
    const clickData = clickBuffer.getChannelData(0);

    for (let i = 0; i < clickBufferSize; i++) {
      // Decaying white noise burst for tactile switch pop
      const decay = Math.exp(-i / (clickBufferSize * 0.28));
      clickData[i] = (Math.random() * 2 - 1) * decay;
    }

    const clickSource = this.ctx.createBufferSource();
    clickSource.buffer = clickBuffer;

    const clickFilter = this.ctx.createBiquadFilter();
    clickFilter.type = 'bandpass';
    clickFilter.frequency.setValueAtTime(isSpace ? 2800 : (4200 * (1 + jitter)), now);
    clickFilter.Q.setValueAtTime(3.0, now);

    const clickGain = this.ctx.createGain();
    clickGain.gain.setValueAtTime(0.55 * this.volume, now);
    clickGain.gain.exponentialRampToValueAtTime(0.001, now + clickDuration);

    clickSource.connect(clickFilter);
    clickFilter.connect(clickGain);
    clickGain.connect(this.ctx.destination);
    clickSource.start(now);

    // 2. Low-frequency switch body & keyboard backplate thud ("clack")
    const thudOsc = this.ctx.createOscillator();
    const thudGain = this.ctx.createGain();
    const thudFilter = this.ctx.createBiquadFilter();

    thudOsc.type = 'triangle';
    const startFreq = isSpace ? (160 * (1 + jitter)) : (310 * (1 + jitter));
    const endFreq = isSpace ? 65 : 110;
    const thudDur = isSpace ? 0.048 : 0.032;

    thudOsc.frequency.setValueAtTime(startFreq, now);
    thudOsc.frequency.exponentialRampToValueAtTime(endFreq, now + thudDur);

    thudFilter.type = 'lowpass';
    thudFilter.frequency.setValueAtTime(isSpace ? 600 : 900, now);

    thudGain.gain.setValueAtTime((isSpace ? 0.6 : 0.45) * this.volume, now);
    thudGain.gain.exponentialRampToValueAtTime(0.001, now + thudDur);

    thudOsc.connect(thudFilter);
    thudFilter.connect(thudGain);
    thudGain.connect(this.ctx.destination);

    thudOsc.start(now);
    thudOsc.stop(now + thudDur + 0.005);

    // 3. Subtle hollow cavity resonance (gives realistic physical keyboard weight)
    const cavityOsc = this.ctx.createOscillator();
    const cavityGain = this.ctx.createGain();
    cavityOsc.type = 'sine';
    cavityOsc.frequency.setValueAtTime(isSpace ? 110 : 210, now);

    cavityGain.gain.setValueAtTime(0.25 * this.volume, now);
    cavityGain.gain.exponentialRampToValueAtTime(0.001, now + 0.022);

    cavityOsc.connect(cavityGain);
    cavityGain.connect(this.ctx.destination);
    cavityOsc.start(now);
    cavityOsc.stop(now + 0.025);
  }

  /**
   * Vintage Typewriter Clack & Strike
   */
  private playTypewriter(now: number, isSpace: boolean, jitter: number) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(isSpace ? 280 : 720 * (1 + jitter), now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.025);

    gain.gain.setValueAtTime(0.35 * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.04);
  }

  /**
   * Modern Slim Laptop Chiclet Switch Click
   */
  private playLaptopKey(now: number, isSpace: boolean, jitter: number) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(isSpace ? 190 : 340 * (1 + jitter), now);
    osc.frequency.exponentialRampToValueAtTime(80, now + 0.022);

    gain.gain.setValueAtTime(0.35 * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.03);
  }

  /**
   * Playful Bubble Pop
   */
  private playBubbleKey(now: number, combo: number, isSpace: boolean) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    const baseFreq = isSpace ? 360 : 540 + Math.min(combo * 6, 260);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.5, now + 0.04);

    gain.gain.setValueAtTime(0.3 * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.065);
  }

  /**
   * Real Typing.com Error Buzzer Sound ("BZZT / THUD")
   * Exact synthesis: punchy low dual detuned oscillators (145Hz + 195Hz)
   * filtered through a resonant lowpass filter with instant attack.
   */
  public playErrorKey() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;

      // Oscillator 1: Sawtooth base buzz (low 145Hz)
      const osc1 = this.ctx.createOscillator();
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(145, now);
      osc1.frequency.linearRampToValueAtTime(105, now + 0.16);

      // Oscillator 2: Square dissonant tone (195Hz) for sharp buzzer edge
      const osc2 = this.ctx.createOscillator();
      osc2.type = 'square';
      osc2.frequency.setValueAtTime(195, now);
      osc2.frequency.linearRampToValueAtTime(125, now + 0.16);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, now);
      filter.frequency.exponentialRampToValueAtTime(450, now + 0.16);
      filter.Q.setValueAtTime(3.8, now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.42 * this.volume, now);
      gain.gain.setValueAtTime(0.38 * this.volume, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.175);
      osc2.stop(now + 0.175);
    } catch {
      // Ignore
    }
  }

  public playStarChime() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const notes = [587.33, 739.99, 880, 1174.66];

      notes.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.07);

        gain.gain.setValueAtTime(0, now + idx * 0.07);
        gain.gain.linearRampToValueAtTime(0.24 * this.volume, now + idx * 0.07 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.28);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + idx * 0.07);
        osc.stop(now + idx * 0.07 + 0.3);
      });
    } catch {
      // Ignore
    }
  }

  public playVictoryFanfare() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const chord = [
        { f: 523.25, time: 0, dur: 0.12 },
        { f: 659.25, time: 0.12, dur: 0.12 },
        { f: 783.99, time: 0.24, dur: 0.14 },
        { f: 1046.50, time: 0.38, dur: 0.32 },
        { f: 1318.51, time: 0.52, dur: 0.45 },
      ];

      chord.forEach(({ f, time, dur }) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now + time);

        gain.gain.setValueAtTime(0.25 * this.volume, now + time);
        gain.gain.exponentialRampToValueAtTime(0.001, now + time + dur);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + time);
        osc.stop(now + time + dur);
      });
    } catch {
      // Ignore
    }
  }

  public playBubblePop() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(950, now + 0.08);

      gain.gain.setValueAtTime(0.3 * this.volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.09);
    } catch {
      // Ignore
    }
  }

  public playLaser() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(1050, now);
      osc.frequency.exponentialRampToValueAtTime(150, now + 0.12);

      gain.gain.setValueAtTime(0.14 * this.volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.12);
    } catch {
      // Ignore
    }
  }

  public playComboCheer() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      [600, 800, 1000].forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.05);

        gain.gain.setValueAtTime(0.2 * this.volume, now + idx * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 0.12);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + idx * 0.05);
        osc.stop(now + idx * 0.05 + 0.13);
      });
    } catch {
      // Ignore
    }
  }
}

export const soundFx = new SoundEngine();
