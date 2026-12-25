"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [status, setStatus] = useState("checking...");

  useEffect(() => {
    async function checkApi() {
      try {
        const response = await fetch("http://localhost:8000/health");
        const result = await response.json();
        setStatus(result.status);
      } catch {
        setStatus("unreachable");
      }
    }
    checkApi();
  }, []);

  return (
    <main className="p-8">
      <h1 className="text-2x1 font-bold">TerraWatch</h1>
      <p>API status: {status}</p>
    </main>
  );
}
