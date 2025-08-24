import styles from "./NavBar.module.css";
import { Link } from "react-router-dom";

function NavBar({ cartSize }) {
  return (
    <div className={styles.bar}>
      <Link to="/" className={styles.link}>
        Home
      </Link>
      <Link to="/cart" className={styles.link}>
        Cart ({cartSize})
      </Link>
      <span>Super Store</span>
    </div>
  );
}

export default NavBar;
