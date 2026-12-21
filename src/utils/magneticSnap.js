const DEFAULT_THRESHOLD = 14;
const DEFAULT_GAP = 12;

function nearestCandidate(value, candidates, threshold) {
  let nearest = value;
  let nearestDistance = Number.POSITIVE_INFINITY;
  for (const candidate of candidates) {
    const distance = Math.abs(candidate - value);
    if (distance <= nearestDistance) {
      nearest = candidate;
      nearestDistance = distance;
    }
  }
  const snapped = nearestDistance <= threshold;
  return { value: snapped ? nearest : value, snapped };
}

export function getMagneticSnap({
  x, y, width, height, targets = [], gridSize = 0,
  threshold = DEFAULT_THRESHOLD, gap = DEFAULT_GAP,
}) {
  const baseX = gridSize > 0 ? Math.round(x / gridSize) * gridSize : x;
  const baseY = gridSize > 0 ? Math.round(y / gridSize) * gridSize : y;
  const xCandidates = [];
  const yCandidates = [];

  for (const target of targets) {
    if (![target.left, target.top, target.width, target.height].every(Number.isFinite)) continue;
    xCandidates.push(
      target.left, target.left + target.width - width,
      target.left + target.width + gap, target.left - width - gap,
      target.left + (target.width - width) / 2,
    );
    yCandidates.push(
      target.top, target.top + target.height - height,
      target.top + target.height + gap, target.top - height - gap,
      target.top + (target.height - height) / 2,
    );
  }

  const snappedX = nearestCandidate(baseX, xCandidates, threshold);
  const snappedY = nearestCandidate(baseY, yCandidates, threshold);
  return { x: snappedX.value, y: snappedY.value, snappedX: snappedX.snapped, snappedY: snappedY.snapped };
}
