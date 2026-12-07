"use client";

import { useEffect, useMemo, useState } from "react";
import { geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { Feature, Geometry } from "geojson";

type StateProperties = { name: string };
type StateFeature = Feature<Geometry, StateProperties>;

const TOPOJSON_URL = "/us-states-albers-10m.json";

interface UsMapProps {
  guessedNames: Set<string>;
  normalize: (value: string) => string;
}

export default function UsMap({ guessedNames, normalize }: UsMapProps) {
  const [features, setFeatures] = useState<StateFeature[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetch(TOPOJSON_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load map data (${res.status})`);
        return res.json();
      })
      .then((topology: Topology) => {
        if (cancelled) return;
        const statesObject = topology.objects.states as GeometryCollection;
        const collection = feature(topology, statesObject) as unknown as {
          features: StateFeature[];
        };
        // The topojson includes the District of Columbia; we keep it on the
        // map for geographic accuracy but it is never counted or guessable.
        setFeatures(collection.features);
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const pathGenerator = useMemo(() => geoPath(), []);

  if (error) {
    return <p role="alert">Could not load the map: {error}</p>;
  }

  if (!features) {
    return <p>Loading map…</p>;
  }

  return (
    <svg
      viewBox="0 0 975 610"
      role="img"
      aria-label="Map of the United States"
      style={{ width: "100%", height: "auto", maxWidth: 960 }}
    >
      {features.map((stateFeature) => {
        const name = stateFeature.properties.name;
        const isDistrictOfColumbia = name === "District of Columbia";
        const isGuessed = guessedNames.has(normalize(name));

        return (
          <path
            key={name}
            d={pathGenerator(stateFeature) ?? undefined}
            fill={
              isDistrictOfColumbia
                ? "#e2e2e2"
                : isGuessed
                ? "#2e7d32"
                : "#d7dde3"
            }
            stroke="#ffffff"
            strokeWidth={1}
            style={{ transition: "fill 0.3s ease" }}
          >
            {isGuessed && !isDistrictOfColumbia ? <title>{name}</title> : null}
          </path>
        );
      })}
    </svg>
  );
}
