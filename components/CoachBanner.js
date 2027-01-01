import Link from "next/link";
import styles from "./CoachBanner.module.css";

export default function CoachBanner() {
  return (
    <aside className={styles.banner}>
      <p>Posez vos questions sur votre programme, vos performances ou vos objectifs.</p>
      <Link href="/coach_ai" className="primaryButton">Lancer une conversation</Link>
    </aside>
  );
}
