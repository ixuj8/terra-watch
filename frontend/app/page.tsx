"use client";

import { useEffect, useState } from "react";
import EarthquakeMap, { type Earthquake } from "@/components/EarthquakeMap";
import EarthquakeDetails from "@/components/EarthquakeDetails";
import { daysAgo } from "@/components/dates";
import DailyChart from "@/components/DailyChart";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export default function Home() {
  const [earthquakes, setEarthquakes] = useState<Earthquake[]>([]);
  const [status, setStatus] = useState<"loading" | "error" | "ready">("loading");
  const [days, setDays] = useState(7);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [minMagnitude, setMinMagnitude] = useState(2.5);

  const selected = earthquakes.find((earthquake) => earthquake.id === selectedId);

  useEffect(() => {
    async function loadEarthquakes() {
      try {
        const url = `${API_URL}/earthquakes?start=${daysAgo(days)}&end=${daysAgo(0)}&min_magnitude=${minMagnitude}`;
        const response = await fetch(url);
        if (!response.ok) throw new Error(`API returned ${response.status}`);
        const result: Earthquake[] = await response.json();
        setEarthquakes(result);
        setStatus("ready");
      } catch {
        setStatus("error");
      }
    }
    loadEarthquakes();
  }, [days, minMagnitude]);

  return (
    <main className="mx-auto w-full max-w-6x1 p-6">
      <h1 className="text-2x1 font-bold">TerraWatch</h1>
      <p className="text-slate-400">
        {status === "loading" && "Loading earthquakes..."}
        {status === "ready" && earthquakes.length > 0 && `${earthquakes.length} earthquakes found`}
        {status === "ready" && earthquakes.length === 0 && "No earthquakes found"}
        {status === "error" && "Unable to load earthquakes"}
      </p>
      {status === "ready" && earthquakes.length > 0 && (
        <p className="mb-4 text-slate-400">
          Latest earthquake: magnitude {earthquakes[0].magnitude.toFixed(1)}
          {earthquakes[0].place && `, ${earthquakes[0].place}`}
          {" "}({new Date(earthquakes[0].occurred_at).toLocaleString(undefined, { timeZoneName: "short" })})
        </p>
      )}
      <div className="mb-4 flex flex-wrap gap-4">
        <label>
          Period{" "}
          <select
            value={days}
            onChange={(event) => setDays(Number(event.target.value))}
            className="rounded bg-slate-800 p-2"
          >
            <option value={1}>Since yesterday</option>
            <option value={3}>Past 3 days</option>
            <option value={7}>Past 7 days</option>
          </select>
        </label>
        <label>
          Minimum Magnitude{" "}
          <select
            value={minMagnitude}
            onChange={(event) => setMinMagnitude(Number(event.target.value))}
            className="rounded bg-slate-800 p-2"
            >
              <option value={2.5}>2.5</option>
              <option value={4.5}>4.5</option>
              <option value={6}>6</option>
          </select>
        </label>
      </div>

      <EarthquakeMap earthquakes={earthquakes} onSelect={setSelectedId} />
      {selected && <EarthquakeDetails earthquake={selected} />}
      {status === "ready" && <DailyChart earthquakes={earthquakes} days={days} />}

      <footer className="mt-6 text-sm text-slate-400">
        <p>
          Earthquake data:{" "}
          <a href="https://earthquake.usgs.gov/" className="underline">U.S. Geological Survey</a>
          {" "}(public domain). Map: Made with Natural Earth (public domain).
        </p>
        <p>
          Only events reported by USGS and its Hawaiian Volcano Observatory are shown, so areas covered by regional networks may have gaps.
        </p>
      </footer>
    </main>
  );
}
