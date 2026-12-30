/**
 * @file httpClient.js
 * @description 统一 HTTP 请求封装，便于后续接入真实后端 API。
 */

export class HttpError extends Error {
  constructor(message, status = 500, payload = null) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.payload = payload;
  }
}

export async function request(url, options = {}) {
  const { headers = {}, timeoutMs = 10000, ...rest } = options;
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;

  try {
    const response = await fetch(url, {
      ...rest,
      signal: controller ? controller.signal : undefined,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
    });

    const contentType = response.headers.get('content-type') || '';
    const data = contentType.includes('application/json')
      ? await response.json()
      : await response.text();

    if (!response.ok) {
      throw new HttpError(
        (data && data.message) || `请求失败 (${response.status})`,
        response.status,
        data
      );
    }

    return data;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export const httpClient = {
  get: (url, options) => request(url, { ...options, method: 'GET' }),
  post: (url, body, options) =>
    request(url, { ...options, method: 'POST', body: JSON.stringify(body) }),
  put: (url, body, options) =>
    request(url, { ...options, method: 'PUT', body: JSON.stringify(body) }),
  delete: (url, options) => request(url, { ...options, method: 'DELETE' }),
};
