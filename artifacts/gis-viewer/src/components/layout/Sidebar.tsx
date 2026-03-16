import { Layers, Search, BarChart2, Settings, Ruler, Square, Globe, Zap, FileText } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { SidebarItem } from "@/types";

const TOP_ITEMS: { id: SidebarItem; icon: React.ElementType; label: string }[] = [
  { id: "layers", icon: Layers, label: "Layers" },
  { id: "active-layers", icon: Globe, label: "Active Layers" },
  { id: "mapping", icon: Ruler, label: "Mapping Tools" },
  { id: "aoi", icon: Square, label: "Area of Interest" },
  { id: "search", icon: Search, label: "Search" },
  { id: "simulation", icon: Zap, label: "Simulation" },
  { id: "info-sheet", icon: FileText, label: "Info Sheet" },
  { id: "analytics", icon: BarChart2, label: "Analytics" },
];

const BOTTOM_ITEMS: { id: SidebarItem; icon: React.ElementType; label: string }[] = [
  { id: "settings", icon: Settings, label: "Settings" },
];

function SidebarButton({
  id,
  icon: Icon,
  label,
  isActive,
  onClick,
}: {
  id: SidebarItem;
  icon: React.ElementType;
  label: string;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <div className="relative group">
      <button
        onClick={onClick}
        className={`
          flex items-center justify-center w-9 h-9 rounded-lg transition-all duration-150
          ${isActive
            ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
            : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          }
        `}
        aria-label={label}
      >
        <Icon size={18} />
      </button>
      {/* Tooltip */}
      <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 pointer-events-none z-50">
        <div className="
          bg-popover border border-border text-foreground text-xs font-medium
          px-2.5 py-1.5 rounded-lg shadow-md whitespace-nowrap
          opacity-0 group-hover:opacity-100 transition-opacity duration-150
        ">
          {label}
          <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-border" />
          <div className="absolute right-full top-1/2 -translate-y-1/2 ml-[1px] border-[3px] border-transparent border-r-popover" />
        </div>
      </div>
    </div>
  );
}

export function Sidebar() {
  const { activeSidebarItem, openPanel } = useApp();

  return (
    <aside className="w-14 bg-sidebar border-r border-sidebar-border flex flex-col items-center py-3 gap-1 flex-shrink-0 z-40">
      {/* Top items */}
      <div className="flex flex-col items-center gap-1 flex-1">
        {TOP_ITEMS.map(({ id, icon, label }) => (
          <SidebarButton
            key={id}
            id={id}
            icon={icon}
            label={label}
            isActive={activeSidebarItem === id}
            onClick={() => openPanel(id)}
          />
        ))}
      </div>
      {/* Divider */}
      <div className="w-6 h-px bg-sidebar-border my-1" />
      {/* Bottom items */}
      {BOTTOM_ITEMS.map(({ id, icon, label }) => (
        <SidebarButton
          key={id}
          id={id}
          icon={icon}
          label={label}
          isActive={activeSidebarItem === id}
          onClick={() => openPanel(id)}
        />
      ))}
    </aside>
  );
}
