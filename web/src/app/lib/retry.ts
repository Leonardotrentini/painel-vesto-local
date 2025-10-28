type RetryOptions = {
  retries?: number;
  minDelayMs?: number;
  factor?: number;
  onRetry?: (error: unknown, attempt: number) => void;
};

export async function retry<T>(fn: () => Promise<T>, opts: RetryOptions = {}) {
  const retries = opts.retries ?? 2;
  const minDelayMs = opts.minDelayMs ?? 250;
  const factor = opts.factor ?? 2;
  let attempt = 0;
  // eslint-disable-next-line no-constant-condition
  while (true) {
    try {
      return await fn();
    } catch (err) {
      if (attempt >= retries) throw err;
      opts.onRetry?.(err, attempt + 1);
      const delay = minDelayMs * Math.pow(factor, attempt);
      await new Promise((r) => setTimeout(r, delay));
      attempt++;
    }
  }
}

