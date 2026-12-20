const RESOURCE_TYPES = new Set(['link', 'text', 'color']);
const MAX_BACKUP_ITEMS = 10000;
const MAX_FIELD_LENGTH = 100000;

export function parseBackupItems(payload) {
  if (Array.isArray(payload)) return normalizeItems(payload);

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new Error('Cấu trúc JSON không hợp lệ.');
  }

  if (payload.app && payload.app !== 'VAULT-GLASS') {
    throw new Error('File không thuộc định dạng sao lưu VAULT.');
  }

  if (payload.version !== undefined && payload.version !== 1) {
    throw new Error('Phiên bản sao lưu không được hỗ trợ.');
  }

  return normalizeItems(payload.items);
}

function normalizeItems(items) {
  if (!Array.isArray(items) || items.length > MAX_BACKUP_ITEMS) {
    throw new Error('Danh sách tài nguyên không hợp lệ hoặc vượt giới hạn.');
  }

  const seenIds = new Set();

  return items.map((item, index) => {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      throw new Error(`Tài nguyên tại vị trí ${index + 1} không hợp lệ.`);
    }

    if (!RESOURCE_TYPES.has(item.type)) {
      throw new Error(`Loại tài nguyên tại vị trí ${index + 1} không được hỗ trợ.`);
    }

    for (const field of ['title', 'value', 'note']) {
      if (item[field] !== undefined && typeof item[field] !== 'string') {
        throw new Error(`Trường ${field} tại vị trí ${index + 1} không hợp lệ.`);
      }
      if ((item[field] ?? '').length > MAX_FIELD_LENGTH) {
        throw new Error(`Trường ${field} tại vị trí ${index + 1} quá dài.`);
      }
    }

    const id = typeof item.id === 'string' && item.id.trim()
      ? item.id.trim()
      : `imp_${Date.now()}_${index}`;

    if (seenIds.has(id)) throw new Error('File JSON chứa ID tài nguyên bị trùng.');
    seenIds.add(id);

    const x = item.x === undefined ? 24 + (index % 4) * 190 : item.x;
    const y = item.y === undefined ? 24 + Math.floor(index / 4) * 100 : item.y;
    if (!Number.isFinite(x) || !Number.isFinite(y)) {
      throw new Error(`Vị trí tài nguyên tại vị trí ${index + 1} không hợp lệ.`);
    }

    return {
      id,
      type: item.type,
      title: item.title || 'Mục nhập',
      value: item.value || '',
      note: item.note || '',
      pinned: item.pinned === true,
      x,
      y,
    };
  });
}

export function mergeBackupItems(currentItems, importedItems) {
  const existingIds = new Set(currentItems.map((item) => item.id));

  const additions = importedItems.map((item, index) => {
    if (!existingIds.has(item.id)) {
      existingIds.add(item.id);
      return item;
    }

    let nextId;
    do {
      nextId = `${item.id}_import_${Date.now()}_${index}`;
    } while (existingIds.has(nextId));

    existingIds.add(nextId);
    return { ...item, id: nextId };
  });

  return [...currentItems, ...additions];
}
