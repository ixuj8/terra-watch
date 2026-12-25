"use client";

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Earthquake } from "@/components/EarthquakeMap";
import { daysAgo } from "@/components/dates";

function countByDay(earthquakes: Earthquake[], days: number) {
    const counts = [];
    for (let i = days; i >= 0; i--) {
        const day = daysAgo(i);
        const count = earthquakes.filter((earthquake) => earthquake.occurred_at.startsWith(day)).length;
        counts.push({ day: day.slice(5), count });
    }
    return counts;
}

export default function DailyChart({ earthquakes, days }: { earthquakes: Earthquake[]; days: number }) {
    return (
        <section className="mt-4 rounded-lg border border-slate-700 bg-slate-900 p-4">
            <h2 className="mb-4 text-lg font-semibold">Earthquakes per day (UTC)</h2>
            <ResponsiveContainer width="100%" height={240}>
                <BarChart data={countByDay(earthquakes, days)}>
                    <XAxis dataKey="day" stroke="#94a3b8" />
                    <YAxis allowDecimals={false} stroke="#94a3b8" />
                    <Tooltip
                        cursor={{ fill: "#1e293b" }}
                        contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #334155" }}
                    />
                    <Bar dataKey="count" name="Earthquakes" fill="#f97316" />
                </BarChart>
            </ResponsiveContainer>
        </section>
    );
}
