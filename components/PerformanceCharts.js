"use client";

import { useState } from "react";
import {
  Bar, BarChart, CartesianGrid, ComposedChart, Line,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { activities } from "@/data/mock.json";
import { addDays, formatDate, formatNumber, weekStart } from "@/data/training";
import styles from "./PerformanceCharts.module.css";

function shortDate(date) {
  return formatDate(date, { day: "numeric", month: "short" }).replace(".", "");
}

function Period({ start, end, onChange }) {
  return (
    <div className={styles.period}>
      <button onClick={() => onChange(-1)} aria-label="Période précédente">‹</button>
      <span>{shortDate(start)} – {shortDate(end)}</span>
      <button onClick={() => onChange(1)} aria-label="Période suivante">›</button>
    </div>
  );
}

const axis = { stroke: "#707070", tickLine: false, tickMargin: 12, fontSize: 12 };

function DistanceChart() {
  const [offset, setOffset] = useState(0);
  const start = addDays(weekStart, offset * 28 - 21);
  const end = addDays(start, 27);
  const sessions = activities.filter(({ date }) => date >= start && date <= end);
  const total = sessions.reduce((sum, session) => sum + session.distance, 0);

  const weeks = Array.from({ length: 4 }, (_, index) => {
    const first = addDays(start, index * 7);
    const last = addDays(first, 6);
    const runs = sessions.filter(({ date }) => date >= first && date <= last);
    return {
      label: `S${index + 1}`,
      dates: `${shortDate(first)} – ${shortDate(last)}`,
      km: runs.length ? runs.reduce((sum, run) => sum + run.distance, 0) : null,
    };
  });

  return (
    <article className={styles.card} aria-label="Distances">
      <header>
        <h3>{sessions.length ? formatNumber(total / sessions.length) : "—"} km par course</h3>
        <Period start={start} end={end} onChange={step => setOffset(offset + step)} />
      </header>
      <p>Distance parcourue par semaine sur 4 semaines</p>
      <div className={styles.plot}>
        {sessions.length === 0 ? <p>Aucune donnée sur cette période</p> : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeks} margin={{ top: 8, right: 12 }}>
              <CartesianGrid vertical={false} strokeDasharray="2 2" stroke="#eeeeee" />
              <XAxis dataKey="label" {...axis} height={40} />
              <YAxis {...axis} fontSize={10} width={34} />
              <Tooltip
                cursor={{ fill: "#f2f3ff" }}
                labelFormatter={(_, items) => items[0]?.payload.dates}
                formatter={value => [formatNumber(value) + " km", "Distance"]}
              />
              <Bar dataKey="km" fill="#b6bdfc" barSize={14} radius={7} isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
      <div className={styles.legend}><span>Kilomètres</span></div>
    </article>
  );
}

function HeartRateChart() {
  const [offset, setOffset] = useState(0);
  const start = addDays(weekStart, offset * 7);
  const end = addDays(start, 6);
  const sessions = activities.filter(({ date }) => date >= start && date <= end);
  const total = sessions.reduce((sum, session) => sum + session.heartRate.average, 0);

  const days = Array.from({ length: 7 }, (_, index) => {
    const date = addDays(start, index);
    const session = sessions.find(run => run.date === date);
    return {
      label: formatDate(date, { weekday: "short" }).replace(".", ""),
      date: shortDate(date),
      ...session?.heartRate,
    };
  });

  return (
    <article className={styles.card} aria-label="Fréquence cardiaque">
      <header>
        <h3>{sessions.length ? Math.round(total / sessions.length) : "—"} BPM</h3>
        <Period start={start} end={end} onChange={step => setOffset(offset + step)} />
      </header>
      <p>Fréquence cardiaque moyenne</p>
      <div className={styles.plot}>
        {sessions.length === 0 ? <p>Aucune donnée sur cette période</p> : (
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={days} margin={{ top: 8, right: 4 }}>
              <CartesianGrid vertical={false} strokeDasharray="2 2" stroke="#eeeeee" />
              <XAxis dataKey="label" {...axis} height={40} />
              <YAxis {...axis} width={34} fontSize={10} domain={["dataMin - 10", "dataMax + 10"]} />
              <Tooltip
                labelFormatter={(_, items) => items[0]?.payload.date}
                cursor={{ fill: "#f2f3ff" }}
              />
              <Bar dataKey="min" name="Min" unit=" bpm" fill="#ffbdb2" barSize={14} radius={7} isAnimationActive={false} />
              <Bar dataKey="max" name="Max" unit=" bpm" fill="#f4320b" barSize={14} radius={7} isAnimationActive={false} />
              <Line dataKey="average" name="Moyenne" unit=" bpm" stroke="#b6bdfc"
                strokeWidth={3} dot={{ fill: "#0b23f4", stroke: "white", strokeWidth: 1 }} isAnimationActive={false} />
            </ComposedChart>
          </ResponsiveContainer>
        )}
      </div>
      <div className={styles.legend}>
        <span>Min</span><span>Max</span><span>Moyenne</span>
      </div>
    </article>
  );
}

export default function PerformanceCharts() {
  return (
    <section className={styles.performance}>
      <h2>Vos dernières performances</h2>
      <div className={styles.charts}>
        <DistanceChart />
        <HeartRateChart />
      </div>
    </section>
  );
}
