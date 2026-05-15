export type JourneySceneId = "freeze" | "void" | "anchor" | "deploy" | "map";

type SceneAudioConfig = {
  baseFrequency: number;
  harmonyFrequency: number;
  filterFrequency: number;
  noiseFrequency: number;
  volume: number;
  pulseRate: number;
  wave: OscillatorType;
  track?: string;
};

const sceneAudioConfigs: Record<JourneySceneId, SceneAudioConfig> = {
  freeze: {
    baseFrequency: 68,
    harmonyFrequency: 136,
    filterFrequency: 580,
    noiseFrequency: 1400,
    volume: 0.2,
    pulseRate: 1.8,
    wave: "sawtooth",
    track: "/audio/scene-1-challenge.mp3",
  },
  void: {
    baseFrequency: 54,
    harmonyFrequency: 81,
    filterFrequency: 360,
    noiseFrequency: 680,
    volume: 0.18,
    pulseRate: 0.35,
    wave: "sine",
    track: "/audio/scene-other-background.mp3",
  },
  anchor: {
    baseFrequency: 174,
    harmonyFrequency: 261,
    filterFrequency: 1100,
    noiseFrequency: 2200,
    volume: 0.16,
    pulseRate: 0.7,
    wave: "triangle",
    track: "/audio/scene-other-background.mp3",
  },
  deploy: {
    baseFrequency: 110,
    harmonyFrequency: 220,
    filterFrequency: 760,
    noiseFrequency: 1700,
    volume: 0.17,
    pulseRate: 2.4,
    wave: "square",
    track: "/audio/scene-other-background.mp3",
  },
  map: {
    baseFrequency: 98,
    harmonyFrequency: 196,
    filterFrequency: 920,
    noiseFrequency: 1200,
    volume: 0.19,
    pulseRate: 0.95,
    wave: "sine",
    track: "/audio/scene-other-background.mp3",
  },
};

type AudioBundle = {
  gain: GainNode;
  sources: Array<AudioBufferSourceNode | OscillatorNode>;
  media?: HTMLAudioElement;
};

function createNoiseBuffer(context: AudioContext) {
  const bufferSize = context.sampleRate * 2;
  const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
  const data = buffer.getChannelData(0);

  for (let index = 0; index < bufferSize; index += 1) {
    data[index] = Math.random() * 2 - 1;
  }

  return buffer;
}

function rampTo(param: AudioParam, value: number, context: AudioContext, duration = 0.45) {
  param.cancelScheduledValues(context.currentTime);
  param.setTargetAtTime(value, context.currentTime, duration / 4);
}

export class SceneAudioController {
  private context: AudioContext | null = null;
  private master: GainNode | null = null;
  private bundle: AudioBundle | null = null;
  private activeScene: JourneySceneId | null = null;
  private volume = 0.72;
  private enabled = false;

  async enable(scene: JourneySceneId) {
    if (!this.context) {
      this.context = new AudioContext();
      this.master = this.context.createGain();
      this.master.gain.value = 0;
      this.master.connect(this.context.destination);
    }

    if (this.context.state === "suspended") {
      await this.context.resume();
    }

    this.enabled = true;
    rampTo(this.master!.gain, this.volume, this.context, 0.5);
    this.setScene(scene);
  }

  disable() {
    if (!this.context || !this.master) return;

    this.enabled = false;
    rampTo(this.master.gain, 0, this.context, 0.3);
  }

  setVolume(volume: number) {
    this.volume = Math.min(1, Math.max(0, volume));
    if (!this.context || !this.master || !this.enabled) return;

    rampTo(this.master.gain, this.volume, this.context, 0.18);
  }

  setScene(scene: JourneySceneId) {
    this.activeScene = scene;
    if (!this.enabled || !this.context || !this.master) return;

    this.stopCurrent();
    this.bundle = this.createSceneBundle(scene);
  }

  playAccent(kind: "tap" | "success" | "send" | "transition") {
    if (!this.enabled || !this.context || !this.master) return;

    const context = this.context;
    const gain = context.createGain();
    const oscillator = context.createOscillator();
    const now = context.currentTime;

    const frequency =
      kind === "success" ? 660 : kind === "send" ? 440 : kind === "transition" ? 330 : 260;
    const duration = kind === "success" ? 0.42 : kind === "transition" ? 0.28 : 0.16;

    oscillator.type = kind === "tap" ? "triangle" : "sine";
    oscillator.frequency.setValueAtTime(frequency, now);
    if (kind === "success") {
      oscillator.frequency.exponentialRampToValueAtTime(frequency * 1.5, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(kind === "tap" ? 0.08 : 0.16, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    oscillator.connect(gain);
    gain.connect(this.master);
    oscillator.start(now);
    oscillator.stop(now + duration + 0.05);
  }

  destroy() {
    this.enabled = false;
    this.stopCurrent();
    void this.context?.close();
    this.context = null;
    this.master = null;
  }

  private createSceneBundle(scene: JourneySceneId): AudioBundle {
    const context = this.context!;
    const config = sceneAudioConfigs[scene];
    const gain = context.createGain();
    const now = context.currentTime;

    gain.gain.setValueAtTime(0.0001, now);
    gain.connect(this.master!);

    if (config.track) {
      return this.createTrackBundle(config.track, gain);
    }

    const pulseGain = context.createGain();
    const toneA = context.createOscillator();
    const toneB = context.createOscillator();
    const pulse = context.createOscillator();
    const filter = context.createBiquadFilter();
    const noiseGain = context.createGain();
    const noise = context.createBufferSource();

    toneA.type = config.wave;
    toneA.frequency.value = config.baseFrequency;
    toneB.type = "sine";
    toneB.frequency.value = config.harmonyFrequency;

    pulse.type = "sine";
    pulse.frequency.value = config.pulseRate;
    pulseGain.gain.value = config.volume * 0.32;
    pulse.connect(pulseGain.gain);

    const toneGain = context.createGain();
    toneGain.gain.value = config.volume * 0.22;
    pulseGain.connect(toneGain.gain);

    filter.type = "lowpass";
    filter.frequency.value = config.filterFrequency;
    filter.Q.value = 1.2;

    noise.buffer = createNoiseBuffer(context);
    noise.loop = true;
    noiseGain.gain.value = config.volume * 0.12;

    const noiseFilter = context.createBiquadFilter();
    noiseFilter.type = "bandpass";
    noiseFilter.frequency.value = config.noiseFrequency;
    noiseFilter.Q.value = 0.7;

    toneA.connect(filter);
    toneB.connect(filter);
    filter.connect(toneGain);
    toneGain.connect(gain);
    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(gain);

    toneA.start(now);
    toneB.start(now);
    pulse.start(now);
    noise.start(now);

    rampTo(gain.gain, 1, context, 0.7);

    return {
      gain,
      sources: [toneA, toneB, pulse, noise],
    };
  }

  private createTrackBundle(track: string, gain: GainNode): AudioBundle {
    const context = this.context!;
    const audio = new Audio(track);
    const source = context.createMediaElementSource(audio);

    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 1;
    source.connect(gain);
    rampTo(gain.gain, 0.72, context, 0.7);
    void audio.play();

    return {
      gain,
      sources: [],
      media: audio,
    };
  }

  private stopCurrent() {
    if (!this.context || !this.bundle) return;

    const now = this.context.currentTime;
    this.bundle.gain.gain.cancelScheduledValues(now);
    this.bundle.gain.gain.setTargetAtTime(0.0001, now, 0.08);
    this.bundle.sources.forEach((source) => {
      try {
        source.stop(now + 0.24);
      } catch {
        // Source may already be stopped during rapid scene changes.
      }
    });
    if (this.bundle.media) {
      const media = this.bundle.media;
      window.setTimeout(() => {
        media.pause();
        media.currentTime = 0;
      }, 260);
    }
    this.bundle = null;
  }
}
