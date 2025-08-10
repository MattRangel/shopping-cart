const linkRoot = "https://fakestoreapi.com/products";

function fetchJson(link) {
  return fetch(link).then((resp) => resp.json());
}

export function getCategories() {
  return fetchJson(`${linkRoot}/categories`);
}

export function getProducts(IDList) {
  return Promise.all(IDList.map((id) => getProduct(id)));
}

export function getProductsOf(category) {
  return fetchJson(`${linkRoot}/category/${category}`);
}

export function getProduct(id) {
  return fetchJson(`${linkRoot}/${id}`);
}
