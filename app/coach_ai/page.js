import Link from "next/link";
import MemberLayout from "@/components/MemberLayout";
import styles from "./page.module.css";

export const metadata = { title: "Coach AI | SportSee" };

export default function Page() {
  return (
    <MemberLayout>
      <section className={styles.coach}>
        <h1>Coach AI</h1>
        <p>La conversation avec le coach est indisponible dans cet aperçu.</p>
        <Link className="primaryButton" href="/dashboard">Retour au tableau de bord</Link>
      </section>
    </MemberLayout>
  );
}
