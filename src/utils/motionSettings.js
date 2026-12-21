export const DEFAULT_MOTION_SETTINGS = Object.freeze({
  enabled: true,
  paperLift: true,
  ambientMotion: true,
  staggerReveal: true,
  morphTransition: true,
  sharedElementMorph: true,
  toastMotion: true,
  zoomMorph: true,
  liquidDistortion: true,
  cardFlip: true,
  depthParallax: true,
  magneticSnap: true,
  cascadeTransition: true,
});

const MOTION_KEYS = Object.keys(DEFAULT_MOTION_SETTINGS);

export function normalizeMotionSettings(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return { ...DEFAULT_MOTION_SETTINGS };
  }

  return MOTION_KEYS.reduce((settings, key) => {
    settings[key] = typeof value[key] === 'boolean'
      ? value[key]
      : DEFAULT_MOTION_SETTINGS[key];
    return settings;
  }, {});
}
