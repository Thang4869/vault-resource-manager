import { useEffect, useMemo, useState } from 'react';

export function useResourceCollection({
  initialItems,
  filterType,
  query,
  repository,
  service,
  preferences,
}) {
  const [items, setItems] = useState(initialItems);

  const filteredItems = useMemo(
    () => service.filter(items, { filterType, query }),
    [items, filterType, query, service]
  );
  const counts = useMemo(() => service.countByType(items), [items, service]);

  useEffect(() => {
    repository.save({ ...preferences, items });
  }, [
    items,
    preferences.dark,
    preferences.flyout,
    preferences.viewMode,
    preferences.snapGrid,
    preferences.motion,
    preferences.theme,
    repository,
  ]);

  return { items, setItems, filteredItems, counts };
}
