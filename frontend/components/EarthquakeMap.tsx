"use client";

import { useEffect, useRef } from "react";
import { type GeoJSONSource, Map as MapLibreMap, NavigationControl } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

type Props = {
    earthquakes: Earthquake[];
    onSelect: (id: string) => void;
};

export type Earthquake = {
    id: string;
    magnitude: number;
    occurred_at: string;
    place: string | null;
    latitude: number;
    longitude: number;
    depth_km: number | null;
    url: string | null;
};

function toFeature(earthquake: Earthquake) {
    return {
        type: "Feature" as const,
        geometry: {
            type: "Point" as const,
            coordinates: [earthquake.longitude, earthquake.latitude],
        },
        properties: { id: earthquake.id, magnitude: earthquake.magnitude },
    };
}

export default function EarthquakeMap({ earthquakes, onSelect }: Props) {
    const container = useRef<HTMLDivElement>(null);
    const mapRef = useRef<MapLibreMap | null>(null);

    useEffect(() => {
        if (!container.current) return;

        const map = new MapLibreMap({
            container: container.current,
            center: [0, 20],
            zoom: 1,
            attributionControl: false,
            style: {
                version: 8,
                sources: {
                    countries: { type: "geojson", data: "/countries.geojson" },
                    earthquakes: {
                        type: "geojson",
                        data: { type: "FeatureCollection", features: [] },
                    },
                },
                layers: [
                    { id: "ocean", type: "background", paint: { "background-color": "#0b1220" } },
                    { id: "land", type: "fill", source: "countries", paint: { "fill-color": "#1e293b" } },
                    { id: "borders", type: "line", source: "countries", paint: { "line-color": "#475569", "line-width": 0.5 }, },
                    {
                        id: "earthquakes",
                        type: "circle",
                        source: "earthquakes",
                        paint: {
                            "circle-color": "#f97316",
                            "circle-opacity": 0.6,
                            "circle-radius": ["interpolate", ["linear"], ["get", "magnitude"], 2.5, 3, 5, 8, 8, 24],
                        },
                    },
                ],
            },
        });
        map.addControl(new NavigationControl());
        map.on("click", "earthquakes", (event) => {
            const id = event.features?.[0]?.properties.id;
            if (id) onSelect(id);
        });
        mapRef.current = map;

        return () => {
            map.remove();
            mapRef.current = null;
        };
    }, [onSelect]);

    useEffect(() => {
        const map = mapRef.current;
        if (!map) return;

        function updateDots() {
            const source = map?.getSource<GeoJSONSource>("earthquakes");
            source?.setData({ type: "FeatureCollection", features: earthquakes.map(toFeature) });
        }

        if (map.getSource("earthquakes")) updateDots();
        else map.once("load", updateDots);

        return () => {
            map.off("load", updateDots);
        };
    }, [earthquakes]);

    return <div ref={container} className="h-[70vh] w-full rounded-lg" />;
}
