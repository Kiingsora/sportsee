import Link from "next/link";
import Logo from "./Logo";
import styles from "./MemberLayout.module.css";

export default function MemberLayout({ children }) {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="/dashboard" aria-label="SportSee, tableau de bord">
          <Logo />
        </Link>
        <nav className={styles.navigation} aria-label="Navigation principale">
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/coach_ai">Coach AI</Link>
          <Link href="/profil">Mon profil</Link>
          <Link href="/" className={styles.logout}>Se déconnecter</Link>
        </nav>
      </header>

      <main className={styles.content}>{children}</main>

      <footer className={styles.footer}>
        <div>
          <span>© SportSee &nbsp; Tous droits réservés</span>
          <span>Conditions générales</span>
          <span>Contact</span>
          <Logo compact />
        </div>
      </footer>
    </div>
  );
}
