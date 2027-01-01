import CoachBanner from "@/components/CoachBanner";
import MemberLayout from "@/components/MemberLayout";
import MemberIdentity from "@/components/MemberIdentity";
import PerformanceCharts from "@/components/PerformanceCharts";
import WeeklySummary from "@/components/WeeklySummary";
import { totalDistance } from "@/data/training";
import styles from "./page.module.css";

export const metadata = { title: "Dashboard | SportSee" };

export default function Page() {
  return (
    <MemberLayout>
      <div className={styles.dashboard}>
        <CoachBanner />
        <div className={styles.member}>
          <MemberIdentity />
          <div className={styles.distance}>
            Distance totale parcourue
            <strong><span aria-hidden="true">⚡︎</span>{totalDistance} km</strong>
          </div>
        </div>
        <PerformanceCharts />
        <WeeklySummary />
      </div>
    </MemberLayout>
  );
}
