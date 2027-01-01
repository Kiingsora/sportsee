import MemberIdentity, { joinedOn } from "@/components/MemberIdentity";
import MemberLayout from "@/components/MemberLayout";
import { profile, statistics } from "@/data/mock.json";
import { formatDate, totalDistance, week, weekStart, weekEnd } from "@/data/training";
import styles from "./page.module.css";

export const metadata = { title: "Mon profil | SportSee" };

export default function Page() {
  const hours = Math.floor(statistics.totalDuration / 60);
  const minutes = statistics.totalDuration % 60;
  const period = `${formatDate(weekStart)} – ${formatDate(weekEnd)}`;

  return (
    <MemberLayout>
      <div className={styles.profile}>
        <div>
          <div className={styles.member}><MemberIdentity /></div>
          <section className={styles.details}>
            <h2>Votre profil</h2>
            <p>Âge : {profile.age} ans</p>
            <p>Genre : {profile.gender ?? "Non renseigné"}</p>
            <p>Taille : {Math.floor(profile.height / 100)} m {profile.height % 100}</p>
            <p>Poids : {profile.weight} kg</p>
          </section>
        </div>
        <section>
          <h2>Vos statistiques</h2>
          <p className={styles.since}>depuis le {joinedOn}</p>
          <dl className={styles.statistics}>
            <div>
              <dt>Temps total couru</dt>
              <dd>{hours}h <span>{minutes}min</span></dd>
            </div>
            <div>
              <dt>Calories brûlées <small>{period}</small></dt>
              <dd>{week.calories} <span>kcal</span></dd>
            </div>
            <div>
              <dt>Distance totale parcourue</dt>
              <dd>{totalDistance} <span>km</span></dd>
            </div>
            <div>
              <dt>Jours sans séance <small>{period}</small></dt>
              <dd>{7 - week.runningDays} <span>jours</span></dd>
            </div>
            <div>
              <dt>Nombre de sessions</dt>
              <dd>{statistics.totalSessions} <span>sessions</span></dd>
            </div>
          </dl>
        </section>
      </div>
    </MemberLayout>
  );
}
