const BASE_URL = 'https://fakestoreapi.com';
const TIMEOUT_MS = 12000;

// Successful responses are kept in memory, so going back to a page is instant.
const responses = new Map();
const pending = new Map();

async function request(path) {
  const response = await fetch(`${BASE_URL}${path}`, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  // Fake Store API answers an unknown product id with 200 and an empty body.
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

function cachedRequest(path) {
  if (responses.has(path)) return Promise.resolve(responses.get(path));

  if (!pending.has(path)) {
    const promise = request(path)
      .then((data) => {
        responses.set(path, data);
        return data;
      })
      .finally(() => pending.delete(path));
    pending.set(path, promise);
  }

  return pending.get(path);
}

export const paths = {
  products: '/products',
  categories: '/products/categories',
  product: (id) => `/products/${encodeURIComponent(id)}`,
  category: (name) => `/products/category/${encodeURIComponent(name)}`,
};

export const getCached = (path) => responses.get(path);
export const getResource = cachedRequest;
