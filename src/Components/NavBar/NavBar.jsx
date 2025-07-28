import styles from "./NavBar.module.css";
import { Link } from "react-router-dom";

function NavBar() {
  return (
    <div className={styles.bar}>
      <Link to="/" className={styles.link}>
        Home
      </Link>
      <Link to="/cart" className={styles.link}>
        Cart
      </Link>
    </div>
  );
}

export default NavBar;
