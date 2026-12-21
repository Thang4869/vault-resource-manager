const RESOURCE_TYPES = new Set(['link', 'text', 'color']);

export default class ResourceValidator {
  normalizeDraft(draft) {
    if (!draft || typeof draft !== 'object' || Array.isArray(draft)) {
      throw new TypeError('Resource draft must be an object.');
    }

    if (!RESOURCE_TYPES.has(draft.type)) {
      throw new TypeError('Unsupported resource type.');
    }

    for (const field of ['title', 'value', 'note']) {
      if (typeof draft[field] !== 'string') {
        throw new TypeError(`Resource ${field} must be a string.`);
      }
    }

    if (typeof draft.pinned !== 'boolean') {
      throw new TypeError('Resource pinned state must be boolean.');
    }

    return {
      type: draft.type,
      title: draft.title,
      value: draft.value,
      note: draft.note,
      pinned: draft.pinned,
    };
  }
}
