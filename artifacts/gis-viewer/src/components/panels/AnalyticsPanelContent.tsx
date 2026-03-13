import { TrendingUp, Globe, Activity, Layers } from "lucide-react";

const STATS = [
  { label: "Features Loaded", value: "2,847", change: "+12%", icon: Globe, color: "text-blue-500" },
  { label: "Active Layers", value: "3", change: "0%", icon: Layers, color: "text-green-500" },
  { label: "Render Time", value: "42ms", change: "-8%", icon: Activity, color: "text-orange-500" },
  { label: "Map Updates", value: "128", change: "+5%", icon: TrendingUp, color: "text-purple-500" },
];

const ACTIVITY = [
  { time: "2m ago", action: "Layer switched to OpenStreetMap" },
  { time: "5m ago", action: "Flew to New York City" },
  { time: "12m ago", action: "Enabled road overlay" },
  { time: "1h ago", action: "Session started" },
];

export function AnalyticsPanelContent() {
  return (
    <div className="p-4 space-y-5">
      {/* Stats grid */}
      <div>
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Session Stats
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {STATS.map(stat => (
            <div key={stat.label} className="bg-secondary rounded-xl p-3">
              <div className={`mb-1.5 ${stat.color}`}>
                <stat.icon size={14} />
              </div>
              <p className="text-base font-bold text-foreground leading-tight">{stat.value}</p>
              <p className="text-[10px] text-muted-foreground leading-tight">{stat.label}</p>
              <p className={`text-[10px] mt-0.5 font-medium ${stat.change.startsWith("+") ? "text-green-500" : stat.change.startsWith("-") ? "text-orange-500" : "text-muted-foreground"}`}>
                {stat.change}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Mini chart placeholder */}
      <div>
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Render Performance
        </h3>
        <div className="bg-secondary rounded-xl p-3 h-24 flex items-end gap-1">
          {[40, 60, 45, 80, 55, 70, 42, 65, 50, 75, 48, 72].map((h, i) => (
            <div
              key={i}
              className="flex-1 bg-primary/60 rounded-t-sm transition-all"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <p className="text-[10px] text-muted-foreground mt-1.5 text-center">
          Frame time over last 60s (ms)
        </p>
      </div>

      <div className="border-t border-border" />

      {/* Activity log */}
      <div>
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Recent Activity
        </h3>
        <div className="space-y-2">
          {ACTIVITY.map((item, i) => (
            <div key={i} className="flex items-start gap-2.5">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-foreground leading-tight">{item.action}</p>
                <p className="text-[10px] text-muted-foreground">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
