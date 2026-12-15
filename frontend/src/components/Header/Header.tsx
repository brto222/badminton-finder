import styles from './Header.module.css';
import { Link, NavLink } from 'react-router';
export default function Header() {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.wordmark}>
        BADMINTON FINDER
      </Link>

      <nav aria-label="Primary">
        <ul className={styles.navList}>
          <li>
            <NavLink to="/" className={styles.navLink}>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/about" className={styles.navLink}>
                About
            </NavLink>
          </li>

        </ul>
      </nav>
    </header>
  );
}