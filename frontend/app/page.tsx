"use client";

import { useEffect, useState } from "react";
import EarthquakeMap, { type Earthquake } from "@/components/EarthquakeMap";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

function daysAgo(days: number) {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() - days);
  return date.toISOString().slice(0, 10);
}

export default function Home() {
  const [earthquakes, setEarthquakes] = useState<Earthquake[]>([]);
  const [message, setMessage] = useState("Loading earthquakes...");

  useEffect(() => {
    async function loadEarthquakes() {
      try {
        const url = `${API_URL}/earthquakes?start=${daysAgo(7)}&end=${daysAgo(0)}`;
        const response = await fetch(url);
        if (!response.ok) throw new Error(`API returned ${response.status}`);
        const result: Earthquake[] = await response.json();
        setEarthquakes(result);
        setMessage(`${result.length} earthquakes in the past 7 days`);
      } catch {
        setMessage("Could not load earthquakes.");
      }
    }
    loadEarthquakes();
  }, []);

  return (
    <main className="mx-auto w-full max-w-6x1 p-6">
      <h1 className="text-2x1 font-bold">TerraWatch</h1>
      <p className="mb-4 text-slate-400">{message}</p>
      <EarthquakeMap earthquakes={earthquakes} />
    </main>
  );
}
