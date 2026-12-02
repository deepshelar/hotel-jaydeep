// Pure Web Audio API Sound Synthesizer
// Generates realistic tavern sound effects without external audio files!

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Bottle Cap "Pshhh-Pop" sound
  playBottlePop() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;

    // Pop oscillator
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, t);
    osc.frequency.exponentialRampToValueAtTime(70, t + 0.12);
    gain.gain.setValueAtTime(0.7, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.15);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.15);

    // Fizz hiss
    const bufferSize = this.ctx.sampleRate * 0.4;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.1));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 3500;

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.4, t);
    noiseGain.gain.exponentialRampToValueAtTime(0.01, t + 0.35);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.ctx.destination);
    noise.start(t + 0.05);
  }

  // Beer Pouring Liquid Bubble & Fizz Sound
  playPourSound(durationSeconds = 3.5) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    
    // Bubble bubbling sound with FM modulation
    const modOsc = this.ctx.createOscillator();
    const modGain = this.ctx.createGain();
    const carOsc = this.ctx.createOscillator();
    const mainGain = this.ctx.createGain();

    modOsc.frequency.setValueAtTime(25, t);
    modOsc.frequency.linearRampToValueAtTime(45, t + durationSeconds);
    modGain.gain.value = 60;

    carOsc.type = 'sine';
    carOsc.frequency.setValueAtTime(180, t);
    carOsc.frequency.linearRampToValueAtTime(320, t + durationSeconds);

    modOsc.connect(modGain);
    modGain.connect(carOsc.frequency);

    mainGain.gain.setValueAtTime(0.01, t);
    mainGain.gain.linearRampToValueAtTime(0.18, t + 0.5);
    mainGain.gain.setValueAtTime(0.18, t + durationSeconds - 0.5);
    mainGain.gain.linearRampToValueAtTime(0.001, t + durationSeconds);

    carOsc.connect(mainGain);
    mainGain.connect(this.ctx.destination);

    modOsc.start(t);
    carOsc.start(t);
    modOsc.stop(t + durationSeconds);
    carOsc.stop(t + durationSeconds);

    // Continuous effervescent fizz noise
    const bufferSize = Math.floor(this.ctx.sampleRate * durationSeconds);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.15;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const bandpass = this.ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(1200, t);
    bandpass.frequency.linearRampToValueAtTime(2800, t + durationSeconds);
    bandpass.Q.value = 3;

    const fizzGain = this.ctx.createGain();
    fizzGain.gain.setValueAtTime(0.01, t);
    fizzGain.gain.linearRampToValueAtTime(0.12, t + 0.4);
    fizzGain.gain.linearRampToValueAtTime(0.001, t + durationSeconds);

    noise.connect(bandpass);
    bandpass.connect(fizzGain);
    fizzGain.connect(this.ctx.destination);
    noise.start(t);
  }

  // Crystal Glass Cheers Clink "Ting!"
  playCheers() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    [1420, 2840, 4260].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);

      const decay = idx === 0 ? 1.6 : 1.0;
      gain.gain.setValueAtTime(0.2 / (idx + 1), t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + decay);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + decay);
    });
  }

  // Bell / Cash Register "Ching" for ordering & billing
  playChing() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const freqs = [987, 1318, 1975];
    freqs.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t + i * 0.08);

      gain.gain.setValueAtTime(0.15, t + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.08 + 0.7);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t + i * 0.08);
      osc.stop(t + i * 0.08 + 0.7);
    });
  }
}

export const sound = new SoundEngine();
