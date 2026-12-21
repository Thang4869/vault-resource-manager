import { STORAGE_KEY } from '../../constants/board.js';

export default class LocalResourceRepository {
  constructor(storage = globalThis.localStorage) {
    this.storage = storage;
  }

  load() {
    if (!this.storage) return null;

    try {
      const raw = this.storage.getItem(STORAGE_KEY);
      if (!raw) return null;

      const parsed = JSON.parse(raw);
      return Array.isArray(parsed?.items) ? parsed : null;
    } catch {
      return null;
    }
  }

  save(state) {
    if (!this.storage) return false;

    try {
      this.storage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch {
      return false;
    }
  }
}
