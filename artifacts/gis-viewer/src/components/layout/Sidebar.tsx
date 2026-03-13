import { Layers, Search, BarChart2, Settings } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { SidebarItem } from "@/types";

const SIDEBAR_ITEMS: { id: SidebarItem; icon: React.ElementType; label: string }[] = [
  { id: "layers", icon: Layers, label: "Layers" },
  { id: "search", icon: Search, label: "Search" },
  { id: "analytics", icon: BarChart2, label: "Analytics" },
  { id: "settings", icon: Settings, label: "Settings" },
];

export function Sidebar() {
  const { activeSidebarItem, openPanel } = useApp();

  return (
    <aside className="w-14 bg-sidebar border-r border-sidebar-border flex flex-col items-center py-3 gap-1 flex-shrink-0 z-40">
      {SIDEBAR_ITEMS.map(({ id, icon: Icon, label }) => {
        const isActive = activeSidebarItem === id;
        return (
          <div key={id} className="relative group">
            <button
              onClick={() => openPanel(id)}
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
            <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 pointer-events-none">
              <div className="
                bg-popover border border-border text-foreground text-xs font-medium
                px-2.5 py-1.5 rounded-lg shadow-md whitespace-nowrap
                opacity-0 group-hover:opacity-100 transition-opacity duration-150
                z-50
              ">
                {label}
                <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-border" />
                <div className="absolute right-full top-1/2 -translate-y-1/2 ml-[1px] border-[3px] border-transparent border-r-popover" />
              </div>
            </div>
          </div>
        );
      })}
    </aside>
  );
}
