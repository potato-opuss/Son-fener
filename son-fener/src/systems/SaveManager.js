import { SAVE_KEY, SAVE_VERSION } from '../config/constants.js';

const DEFAULT_DATA = {
  version: SAVE_VERSION,
  settings: {
    music: true,
    sfx: true
  },
  meta: {
    gold: 0,
    upgrades: {},
    isFullVersion: false
  }
};

class SaveManagerClass {
  constructor() {
    [invalid URL] = this.#load();
  }

  #cloneDefaults() {
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }

  #load() {
    const defaults = this.#cloneDefaults();
    try {
      const raw = window.localStorage.getItem(SAVE_KEY);
      if (!raw) return defaults;

      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return defaults;

      return {
        version: SAVE_VERSION,
        settings: {
          ...defaults.settings,
          ...(parsed.settings || {})
        },
        meta: {
          ...defaults.meta,
          ...(parsed.meta || {})
        }
      };
    } catch {
      return defaults;
    }
  }

  #save() {
    try {
      this.data.version = SAVE_VERSION;
      window.localStorage.setItem(SAVE_KEY, JSON.stringify([invalid URL]));
    } catch {
      // Depolama alanı kısıtlıysa oyunu çökertme
    }
  }

  getSettings() {
    return { ...this.data.settings };
  }

  setSetting(key, value) {
    if (!(key in this.data.settings)) return;
    this.data.settings[key] = Boolean(value);
    this.#save();
  }

  toggleSetting(key) {
    if (!(key in this.data.settings)) return false;
    this.data.settings[key] = !this.data.settings[key];
    this.#save();
    return this.data.settings[key];
  }
}

export const SaveManager = new SaveManagerClass();
