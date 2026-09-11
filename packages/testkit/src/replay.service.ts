import { z } from "zod";

declare const crypto: {
  randomUUID: () => string;
  randomBytes: (size: number) => { toString(encoding: string): string };
};
declare const setTimeout: (callback: (value: unknown) => void, ms: number) => number;

export const RecordingSchema = z.object({
  recordingId: z.string().uuid(),
  name: z.string().min(1).max(255),
  events: z.array(z.object({
    timestamp: z.coerce.date(),
    type: z.string(),
    data: z.record(z.string(), z.unknown()),
  })),
  metadata: z.record(z.string(), z.unknown()).optional(),
  createdAt: z.coerce.date(),
});

export type Recording = z.infer<typeof RecordingSchema>;

export class ReplayService {
  private recordings: Map<string, Recording> = new Map();

  /**
   * Record events for later replay
   */
  startRecording(name: string): string {
    const recording: Recording = {
      recordingId: crypto.randomUUID(),
      name,
      events: [],
      createdAt: new Date(),
    };

    this.recordings.set(recording.recordingId, recording);
    return recording.recordingId;
  }

  /**
   * Add an event to a recording
   */
  addEvent(recordingId: string, type: string, data: Record<string, unknown>): void {
    const recording = this.recordings.get(recordingId);
    if (recording) {
      recording.events.push({
        timestamp: new Date(),
        type,
        data,
      });
    }
  }

  /**
   * Stop a recording
   */
  stopRecording(recordingId: string): Recording | undefined {
    return this.recordings.get(recordingId);
  }

  /**
   * Replay a recording
   */
  async replayRecording(recordingId: string, options?: {
    speedMultiplier?: number;
    filterEvents?: (event: any) => boolean;
  }): Promise<void> {
    const recording = this.recordings.get(recordingId);
    if (!recording) {
      throw new Error(`Recording ${recordingId} not found`);
    }

    const speedMultiplier = options?.speedMultiplier || 1;
    const filterEvents = options?.filterEvents || (() => true);

    let lastTimestamp = recording.events[0]?.timestamp || new Date();

    for (const event of recording.events) {
      if (!filterEvents(event)) continue;

      const delay = (event.timestamp.getTime() - lastTimestamp.getTime()) / speedMultiplier;
      if (delay > 0) {
        await new Promise(resolve => setTimeout((value: unknown) => resolve(value), delay));
      }

      // Replay the event (implementation depends on use case)
      // console.log(`Replaying event: ${event.type}`, event.data);
      lastTimestamp = event.timestamp;
    }
  }

  /**
   * Get a recording by ID
   */
  getRecording(recordingId: string): Recording | undefined {
    return this.recordings.get(recordingId);
  }

  /**
   * Get all recordings
   */
  getAllRecordings(): Recording[] {
    return Array.from(this.recordings.values());
  }

  /**
   * Delete a recording
   */
  deleteRecording(recordingId: string): void {
    this.recordings.delete(recordingId);
  }

  /**
   * Clear all recordings
   */
  clearRecordings(): void {
    this.recordings.clear();
  }
}
