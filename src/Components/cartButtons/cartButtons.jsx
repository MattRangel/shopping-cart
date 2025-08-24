import styles from "./cartButtons.module.css";
import cartAddSVG from "/src/icons/cart-add.svg";
import xmarkCircleSVG from "/src/icons/xmark-circle.svg";

export default function createCartActions(cartAPI) {
  return {
    Add: ({ productID }) => (
      <button className={styles.button} onClick={() => cartAPI.add(productID)}>
        Add to cart
        <img src={cartAddSVG} alt="Add to cart" />
      </button>
    ),

    QuantityAdjust: ({ productID }) => (
      <label>
        Quantity:{" "}
        <input
          type="number"
          className={styles.quantityInput}
          value={cartAPI.quantityOf(productID)}
          min="1"
          onChange={(e) => cartAPI.setQuantity(productID, +e.target.value)}
        />
      </label>
    ),

    Remove: ({ productID }) => (
      <button
        className={styles.button + " " + styles.addButton}
        onClick={() => cartAPI.remove(productID)}
      >
        <img src={xmarkCircleSVG} alt="" />
        Remove
      </button>
    ),
  };
}
