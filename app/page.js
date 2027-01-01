import Image from "next/image";
import LoginModal from "@/components/LoginModal";
import Logo from "@/components/Logo";
import styles from "./page.module.css";

export const metadata = { title: "Connexion | SportSee" };

export default function Page() {
  return (
    <main className={styles.login}>
      <div className={styles.panel}>
        <div className={styles.brand}><Logo /></div>
        <LoginModal />
      </div>
      <div className={styles.photo}>
        <Image src="/course.webp" alt="" fill sizes="(max-width: 740px) 1px, max(56vw, 150vh)" loading="eager" />
        <p>Analysez vos performances en un clin d’œil,<br /> suivez vos progrès et atteignez vos objectifs.</p>
      </div>
    </main>
  );
}
