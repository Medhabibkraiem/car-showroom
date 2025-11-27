import { Link } from "react-router-dom";

function Header() {
  return (
    <header style={styles.header}>
      <h2 style={styles.title}>My App</h2>

      <nav style={styles.nav}>
        <Link to="/" style={styles.link}>
          Login
        </Link>
        <Link to="/signin" style={styles.link}>
          Sign Up
        </Link>
      </nav>
    </header>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 25px",
    background: "#f5f5f5",
    alignItems: "center",
  },
  title: {
    margin: 0,
  },
  nav: {
    display: "flex",
    gap: "20px",
  },
  link: {
    textDecoration: "none",
    fontWeight: "bold",
    color: "#333",
  },
};

export default Header;
