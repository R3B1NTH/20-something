// Zero-dependency Web Audio API celesta & warm winter chimes engine

class CelebrationSoundtrack {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private timerId: number | null = null;
  private step = 0;

  // D Major / B Minor warm winter music-box progression (frequencies in Hz)
  private readonly melodyNotes = [
    587.33, // D5
    659.25, // E5
    739.99, // F#5
    880.0,  // A5
    739.99, // F#5
    659.25, // E5
    587.33, // D5
    493.88, // B4
    587.33, // D5
    739.99, // F#5
    880.0,  // A5
    987.77, // B5
    880.0,  // A5
    739.99, // F#5
    659.25, // E5
    587.33, // D5
  ];

  private readonly bassPadNotes = [
    146.83, // D3
    146.83,
    123.47, // B2
    123.47,
    164.81, // E3
    164.81,
    110.0,  // A2
    110.0,
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(freq: number, duration: number, gainPeak: number, type: OscillatorType) {
    const ctx = this.ctx;
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  public start(): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (this.isPlaying) return true;

    this.isPlaying = true;
    const tick = () => {
      if (!this.isPlaying) return;
      const melodyFreq = this.melodyNotes[this.step % this.melodyNotes.length];
      this.playTone(melodyFreq, 1.4, 0.055, 'sine');
      // Subtle harmonic shimmer
      this.playTone(melodyFreq * 2, 0.85, 0.014, 'triangle');

      if (this.step % 2 === 0) {
        const bassIdx = Math.floor(this.step / 2) % this.bassPadNotes.length;
        this.playTone(this.bassPadNotes[bassIdx], 2.2, 0.03, 'triangle');
      }

      this.step += 1;
      this.timerId = window.setTimeout(tick, 720);
    };

    tick();
    return true;
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }

  public playDoorChime(isGrandReveal = false): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = isGrandReveal ? [587.33, 739.99, 880.0, 1174.66] : [659.25, 880.0, 1174.66];
    notes.forEach((freq, idx) => {
      window.setTimeout(() => {
        this.playTone(freq, 0.9, 0.045, 'sine');
      }, idx * 85);
    });
  }
}

export const soundtrack = new CelebrationSoundtrack();
