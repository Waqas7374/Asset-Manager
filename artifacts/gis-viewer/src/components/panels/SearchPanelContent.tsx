import { Search, MapPin, Navigation } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/context/AppContext";

const QUICK_LOCATIONS = [
  { name: "New York City", lat: 40.7128, lon: -74.0060, country: "USA" },
  { name: "London", lat: 51.5074, lon: -0.1278, country: "UK" },
  { name: "Tokyo", lat: 35.6762, lon: 139.6503, country: "Japan" },
  { name: "Sydney", lat: -33.8688, lon: 151.2093, country: "Australia" },
  { name: "Paris", lat: 48.8566, lon: 2.3522, country: "France" },
  { name: "Dubai", lat: 25.2048, lon: 55.2708, country: "UAE" },
];

export function SearchPanelContent() {
  const [query, setQuery] = useState("");

  const filtered = query
    ? QUICK_LOCATIONS.filter(l =>
        l.name.toLowerCase().includes(query.toLowerCase()) ||
        l.country.toLowerCase().includes(query.toLowerCase())
      )
    : QUICK_LOCATIONS;

  return (
    <div className="p-4 space-y-4">
      {/* Search input */}
      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search location..."
          className="
            w-full pl-8 pr-3 py-2 text-xs rounded-lg
            bg-secondary border border-border
            text-foreground placeholder:text-muted-foreground
            focus:outline-none focus:ring-1 focus:ring-ring focus:border-ring
            transition-colors
          "
        />
      </div>

      {/* Coordinate input */}
      <div className="space-y-2">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Coordinates
        </h3>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-[10px] text-muted-foreground block mb-1">Latitude</label>
            <input
              type="number"
              placeholder="0.000"
              className="
                w-full px-2.5 py-1.5 text-xs rounded-lg
                bg-secondary border border-border
                text-foreground placeholder:text-muted-foreground
                focus:outline-none focus:ring-1 focus:ring-ring
              "
            />
          </div>
          <div>
            <label className="text-[10px] text-muted-foreground block mb-1">Longitude</label>
            <input
              type="number"
              placeholder="0.000"
              className="
                w-full px-2.5 py-1.5 text-xs rounded-lg
                bg-secondary border border-border
                text-foreground placeholder:text-muted-foreground
                focus:outline-none focus:ring-1 focus:ring-ring
              "
            />
          </div>
        </div>
        <button className="w-full flex items-center justify-center gap-2 py-2 text-xs font-medium bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
          <Navigation size={12} />
          Fly to Coordinates
        </button>
      </div>

      <div className="border-t border-border" />

      {/* Quick locations */}
      <div>
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          {query ? "Results" : "Quick Locations"}
        </h3>
        <div className="space-y-1">
          {filtered.map(loc => (
            <button
              key={loc.name}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary text-left transition-colors group"
            >
              <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                <MapPin size={13} className="text-primary" />
              </div>
              <div>
                <p className="text-xs font-medium text-foreground leading-tight">{loc.name}</p>
                <p className="text-[10px] text-muted-foreground leading-tight">
                  {loc.country} · {loc.lat.toFixed(4)}, {loc.lon.toFixed(4)}
                </p>
              </div>
            </button>
          ))}
          {filtered.length === 0 && (
            <p className="text-xs text-muted-foreground text-center py-4">No results found</p>
          )}
        </div>
      </div>
    </div>
  );
}
