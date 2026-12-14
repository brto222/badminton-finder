import styles from './Header.module.css';
export default function Header() {
  const currentPath = window.location.pathname;
  return (
    <header className={styles.header}>
      <a href="/" className={styles.wordmark}>
        BADMINTON FINDER
      </a>

      <nav aria-label="Primary">
        <ul className={styles.navList}>
          <li>
            <a href="/" className={styles.navLink}
              aria-current={currentPath === "/" ? "page" : undefined}>
              Home
            </a>
          </li>

          <li>
            <a href="/about" className={styles.navLink}
            aria-current={currentPath === "/about" ? "page" : undefined}>
                About
            </a>
          </li>

        </ul>
      </nav>
    </header>
  );
}