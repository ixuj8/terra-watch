"use client";

import { useEffect, useState } from "react";
import EarthquakeMap, { type Earthquake } from "@/components/EarthquakeMap";
import EarthquakeDetails from "@/components/EarthquakeDetails";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

function daysAgo(days: number) {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() - days);
  return date.toISOString().slice(0, 10);
}

export default function Home() {
  const [earthquakes, setEarthquakes] = useState<Earthquake[]>([]);
  const [message, setMessage] = useState("Loading earthquakes...");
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
        setMessage(`${result.length} earthquakes in the past ${days} days`);
      } catch {
        setMessage("Could not load earthquakes.");
      }
    }
    loadEarthquakes();
  }, [days, minMagnitude]);

  return (
    <main className="mx-auto w-full max-w-6x1 p-6">
      <h1 className="text-2x1 font-bold">TerraWatch</h1>
      <p className="mb-4 text-slate-400">{message}</p>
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
    </main>
  );
}
