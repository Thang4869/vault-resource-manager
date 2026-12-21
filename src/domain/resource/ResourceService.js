import ResourceValidator from './ResourceValidator.js';

export default class ResourceService {
  constructor(validator = new ResourceValidator()) {
    this.validator = validator;
  }

  normalizeDraft(draft) {
    return this.validator.normalizeDraft(draft);
  }

  create(draft) {
    const normalized = this.normalizeDraft(draft);
    if (typeof draft.id !== 'string' || !draft.id.trim()) {
      throw new TypeError('Resource id is required.');
    }
    if (!Number.isFinite(draft.x) || !Number.isFinite(draft.y)) {
      throw new TypeError('Resource position must contain finite coordinates.');
    }

    return { ...normalized, id: draft.id, x: draft.x, y: draft.y };
  }

  update(resources, resourceId, draft) {
    const normalized = this.normalizeDraft(draft);
    return resources.map((resource) => (
      resource.id === resourceId ? { ...resource, ...normalized } : resource
    ));
  }

  togglePin(resources, resourceId) {
    return resources.map((resource) => (
      resource.id === resourceId ? { ...resource, pinned: !resource.pinned } : resource
    ));
  }

  filter(resources, { filterType = 'all', query = '' } = {}) {
    const normalizedQuery = query.trim().toLowerCase();
    return resources
      .filter((resource) => {
        if (filterType !== 'all' && resource.type !== filterType) return false;
        if (!normalizedQuery) return true;
        return `${resource.title} ${resource.value} ${resource.note || ''}`
          .toLowerCase()
          .includes(normalizedQuery);
      })
      .sort((left, right) => Number(Boolean(right.pinned)) - Number(Boolean(left.pinned)));
  }

  countByType(resources) {
    return resources.reduce((counts, resource) => {
      counts.all += 1;
      if (Object.hasOwn(counts, resource.type)) counts[resource.type] += 1;
      return counts;
    }, { all: 0, link: 0, text: 0, color: 0 });
  }
}
