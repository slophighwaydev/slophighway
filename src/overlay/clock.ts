import type { PlayerTransport } from "../shared/messages";

/**
 * Songsterr ticks arrive every ~50 ms (or every frame in video mode). Extrapolate between
 * them for the steady synth/`audio` clock. For original-audio/`video` (YouTube), the cursor
 * follows the media clock and drifts against wall time — do not extrapolate.
 */
export class PlaybackClock {
  private timeMs = 0;
  private playing = false;
  private speed = 1;
  private anchorPerf = 0;
  private transport: PlayerTransport = "unknown";

  set(timeMs: number, playing: boolean, speed: number, transport: PlayerTransport = "unknown"): void {
    this.timeMs = timeMs;
    this.playing = playing;
    this.speed = speed || 1;
    this.transport = transport;
    this.anchorPerf = performance.now();
  }

  nowMs(): number {
    if (!this.playing) return this.timeMs;
    if (this.transport === "video") return this.timeMs;
    const elapsed = Math.min(performance.now() - this.anchorPerf, 250);
    return this.timeMs + elapsed * this.speed;
  }

  isPlaying(): boolean {
    return this.playing;
  }

  getSpeed(): number {
    return this.speed;
  }
}

export interface HighwayView {
  setArrangement(arrangement: import("../songsterr/rocksmith").RsArrangement | null): void;
  /** Call after the stage changes size. */
  resize(): void;
  destroy(): void;
}
