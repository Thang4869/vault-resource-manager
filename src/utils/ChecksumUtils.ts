export class ChecksumUtils {
  /**
   * Deterministic FNV-1a 32-bit hash encoded in hex for offline backup integrity verification.
   */
  public static compute(payload: unknown): string {
    const serialized = JSON.stringify(payload);
    let hash = 0x811c9dc5;
    for (let i = 0; i < serialized.length; i += 1) {
      hash ^= serialized.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    return (hash >>> 0).toString(16).padStart(8, '0');
  }

  public static verify(payload: unknown, expectedChecksum: string): boolean {
    if (!expectedChecksum || typeof expectedChecksum !== 'string') {
      return false;
    }
    return this.compute(payload) === expectedChecksum.trim().toLowerCase();
  }
}
