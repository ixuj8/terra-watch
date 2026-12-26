import type { Earthquake } from "@/components/EarthquakeMap";

export default function EarthquakeDetails({ earthquake }: { earthquake: Earthquake }) {
    return (
        <section className="mt-4 rounded-lg border border-slate-700 bg-slate-900 p-4">
            <h2 className="text-lg font-semibold">{earthquake.place ?? "Unknown place"}</h2>
            <p>Time: {new Date(earthquake.occurred_at).toLocaleString(undefined, { timeZoneName: "short" })}</p>
            <p>Magnitude: {earthquake.magnitude.toFixed(1)}</p>
            <p>Depth: {earthquake.depth_km === null ? "unknown" : `${earthquake.depth_km} km`}</p>
            {earthquake.url && (
                <a href={earthquake.url} target="_blank" rel="noreferrer" className="text-orange-400 underline">
                    View on USGS
                </a>
            )}
        </section>
    );
}
