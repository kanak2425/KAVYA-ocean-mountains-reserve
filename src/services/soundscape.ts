/**
 * Procedural Luxury Resort Ambient Soundscape Engine (Web Audio API)
 * Generates natural oceanic waves, breeze, and warm acoustic harmonics
 * without external audio dependencies.
 */

class SoundscapeEngine {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private masterGain: GainNode | null = null;
  private waveGain: GainNode | null = null;
  private breezeGain: GainNode | null = null;
  private chimeInterval: number | null = null;
  private currentVolume: number = 0.35;

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public async start(): Promise<boolean> {
    try {
      this.initContext();
      if (!this.ctx) return false;

      if (this.isPlaying) return true;

      // Master output
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.currentVolume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      // 1. Ocean Waves Generator (Pink noise + LFO filter)
      this.createOceanWaves();

      // 2. Gentle Wind Breeze
      this.createBreeze();

      // 3. Occasional subtle harmonic chimes
      this.startAmbientChimes();

      this.isPlaying = true;
      return true;
    } catch {
      return false;
    }
  }

  public stop() {
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.5);
      setTimeout(() => {
        if (this.chimeInterval) {
          window.clearInterval(this.chimeInterval);
          this.chimeInterval = null;
        }
        if (this.ctx) {
          this.ctx.close().catch(() => {});
          this.ctx = null;
        }
        this.isPlaying = false;
      }, 600);
    } else {
      this.isPlaying = false;
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public setVolume(val: number) {
    this.currentVolume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.currentVolume, this.ctx.currentTime, 0.1);
    }
  }

  private createOceanWaves() {
    if (!this.ctx || !this.masterGain) return;

    // Buffer with pink/brown noise
    const bufferSize = this.ctx.sampleRate * 4;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0.0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + (0.02 * white)) / 1.02;
      lastOut = output[i];
      output[i] *= 3.5; // boost
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    // Low pass filter
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(320, this.ctx.currentTime);
    filter.Q.setValueAtTime(3, this.ctx.currentTime);

    // LFO for wave swelling rhythm (every ~7 seconds)
    const lfo = this.ctx.createOscillator();
    lfo.frequency.setValueAtTime(0.14, this.ctx.currentTime); // ~7.1s wave cycle
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.setValueAtTime(260, this.ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    // Gain envelope
    this.waveGain = this.ctx.createGain();
    this.waveGain.gain.setValueAtTime(0.4, this.ctx.currentTime);

    whiteNoise.connect(filter);
    filter.connect(this.waveGain);
    this.waveGain.connect(this.masterGain);

    whiteNoise.start();
    lfo.start();
  }

  private createBreeze() {
    if (!this.ctx || !this.masterGain) return;

    const bufferSize = this.ctx.sampleRate * 3;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const bandpass = this.ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(500, this.ctx.currentTime);
    bandpass.Q.setValueAtTime(0.7, this.ctx.currentTime);

    this.breezeGain = this.ctx.createGain();
    this.breezeGain.gain.setValueAtTime(0.08, this.ctx.currentTime);

    noise.connect(bandpass);
    bandpass.connect(this.breezeGain);
    this.breezeGain.connect(this.masterGain);

    noise.start();
  }

  private startAmbientChimes() {
    const playChime = () => {
      if (!this.ctx || !this.isPlaying || !this.masterGain) return;
      const notes = [587.33, 659.25, 880.0, 987.77, 1174.66]; // Pentatonic D major / E
      const freq = notes[Math.floor(Math.random() * notes.length)];

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(0, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.04, this.ctx.currentTime + 0.3);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 3.5);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start();
      osc.stop(this.ctx.currentTime + 3.6);
    };

    // Play every 8-16 seconds
    this.chimeInterval = window.setInterval(() => {
      if (Math.random() > 0.3) {
        playChime();
      }
    }, 9000);
  }
}

export const soundscape = new SoundscapeEngine();
