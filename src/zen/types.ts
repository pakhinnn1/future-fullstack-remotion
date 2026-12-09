import type { ComponentType } from "react";
import type { ZEN_VIDEO } from "./tokens";

export type BeatDurations = readonly [number, ...number[]];

export interface BeatSceneSpec<Id extends string = string> {
  readonly kind: "beats";
  readonly id: Id;
  readonly title: string;
  readonly beatDurations: BeatDurations;
  readonly holdFrames: number;
  readonly hideBrandHeader: boolean;
}

export interface TimedSceneSpec<Id extends string = string> {
  readonly kind: "timed";
  readonly id: Id;
  readonly title: string;
  readonly durationFrames: number;
  readonly hideBrandHeader: boolean;
}

export type LessonScene<Id extends string = string> = BeatSceneSpec<Id> | TimedSceneSpec<Id>;

export interface ScheduledScene<Scene extends LessonScene> {
  readonly scene: Scene;
  readonly startFrame: number;
  readonly durationFrames: number;
}

export interface LessonTimeline<Scene extends LessonScene> {
  readonly entries: readonly ScheduledScene<Scene>[];
  readonly totalFrames: number;
}

export interface LessonRegistration {
  readonly id: string;
  readonly component: ComponentType;
  readonly durationInFrames: number;
  readonly fps: typeof ZEN_VIDEO.fps;
  readonly width: typeof ZEN_VIDEO.width;
  readonly height: typeof ZEN_VIDEO.height;
}

export function getSceneDurationFrames(scene: LessonScene): number {
  switch (scene.kind) {
    case "beats": {
      let sum = scene.holdFrames;
      for (const duration of scene.beatDurations) {
        sum += duration;
      }
      return sum;
    }
    case "timed":
      return scene.durationFrames;
    default: {
      const _exhaustive: never = scene;
      return _exhaustive;
    }
  }
}

export function buildLessonTimeline<Scene extends LessonScene>(
  scenes: readonly Scene[],
): LessonTimeline<Scene> {
  const entries: ScheduledScene<Scene>[] = [];
  let cursor = 0;
  for (const scene of scenes) {
    const durationFrames = getSceneDurationFrames(scene);
    entries.push({ scene, startFrame: cursor, durationFrames });
    cursor += durationFrames;
  }
  return { entries, totalFrames: cursor };
}

export function getBeatStartFrame(beatDurations: BeatDurations, beatIndex: number): number {
  let start = 0;
  const limit = Math.min(beatIndex, beatDurations.length);
  for (let i = 0; i < limit; i += 1) {
    start += beatDurations[i] ?? 0;
  }
  return start;
}
