const linkRoot = "https://fakestoreapi.com/products";

function fetchJson(link) {
  return fetch(link).then((resp) => resp.json());
}

export function getCategories() {
  return fetchJson(`${linkRoot}/categories`);
}

export function getProductsOf(category) {
  return fetchJson(`${linkRoot}/category/${category}`);
}

export function getProduct(id) {
  return fetchJson(`${linkRoot}/products/${id}`);
}
