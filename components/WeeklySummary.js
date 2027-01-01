"use client";

import { Pie, PieChart, Tooltip } from "recharts";
import { formatDate, formatNumber, week, weekStart, weekEnd } from "@/data/training";
import styles from "./WeeklySummary.module.css";

export default function WeeklySummary() {
  const days = [
    { name: "Jours de course", value: week.runningDays, fill: "#0b23f4" },
    { name: "Jours sans séance", value: 7 - week.runningDays, fill: "#b6bdfc" },
  ];

  return (
    <section className={styles.week}>
      <h2>Cette semaine</h2>
      <p>Du {formatDate(weekStart)} au {formatDate(weekEnd)}</p>
      <div className={styles.summary}>
        <div className={styles.running}>
          <h3>{week.runningDays} <span>jours de course sur 7</span></h3>
          <p>{week.sessions} séances réalisées cette semaine</p>
          <div className={styles.donut}>
            <PieChart width={170} height={170}>
              <Pie data={days} dataKey="value" innerRadius={41} outerRadius={81}
                startAngle={0} endAngle={-360} stroke="none" cornerRadius={2} isAnimationActive={false} />
              <Tooltip />
            </PieChart>
            <span>{week.runningDays} avec séance</span>
            <span>{7 - week.runningDays} sans séance</span>
          </div>
        </div>
        <dl className={styles.metrics}>
          <div>
            <dt>Durée d’activité</dt>
            <dd>{week.duration} <span>minutes</span></dd>
          </div>
          <div>
            <dt>Distance</dt>
            <dd>{formatNumber(week.distance)} <span>kilomètres</span></dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
