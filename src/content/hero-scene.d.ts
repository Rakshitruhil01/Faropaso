export interface HeroSceneState {
  hero: number;
  morphIn: number;
  morph: number;
  cta: number;
  intro: number;
}

export interface HeroSceneController {
  S: HeroSceneState;
  intro(): void;
  destroy(): void;
  setActive(active: boolean): void;
}

export function initHeroScene(
  canvas: HTMLCanvasElement,
  options?: Record<string, unknown>,
): HeroSceneController;
