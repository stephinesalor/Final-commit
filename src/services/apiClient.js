const DEFAULT_TIMEOUT_MS = 8000;

export async function apiRequest(url, options = {}) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(HTTP ${response.status}: ${response.statusText});
    }

    return await response.json();
  } finally {
    clearTimeout(timeoutId);
  }
}

// Revision 3: update layout spacing and typography
