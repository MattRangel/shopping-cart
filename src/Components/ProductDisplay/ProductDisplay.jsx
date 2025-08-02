import styles from "./ProductDisplay.module.css";

function ProductDisplay({ products = [], grid }) {
  return (
    <div className={styles[grid ? "grid" : "list"]}>
      {products.map((product) => (
        <Product product={product} key={product.id} />
      ))}
    </div>
  );
}

function Product({ product: { title, price, image, rating, id }, Actions }) {
  return (
    <article>
      <h3>{title}</h3>
      <span>Rated - {rating.rate}/10</span>
      <img src={image} alt="" />
      <span>${price}</span>
      {Actions && <Actions id={id} />}
    </article>
  );
}

export default ProductDisplay;
