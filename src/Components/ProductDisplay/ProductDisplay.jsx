import styles from "./ProductDisplay.module.css";

function ProductDisplay({ products = [], grid, buttons = [] }) {
  return (
    <div className={styles[grid ? "grid" : "list"]}>
      {products.map((product) => (
        <ProductCard product={product} key={product.id}>
          {buttons.map((Button, index) => (
            <Button
              className={styles.action}
              productID={product.id}
              key={index}
            />
          ))}
        </ProductCard>
      ))}
    </div>
  );
}

function ProductCard({ product: { title, price, image, rating }, children }) {
  return (
    <article>
      <h3>{title.length > 40 ? title.slice(0, 40) + "..." : title}</h3>
      <span>Rated - {rating.rate}/10</span>
      <img src={image} alt="" />
      <span className={styles.price}>${price}</span>
      <div className={styles.divider}></div>
      {children}
    </article>
  );
}

export default ProductDisplay;
