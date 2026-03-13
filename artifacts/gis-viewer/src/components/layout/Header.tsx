import { Globe, Bell, Moon, Sun } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useState } from "react";

export function Header() {
  const { isDarkMode, toggleDarkMode } = useApp();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <header className="h-14 bg-card border-b border-border flex items-center justify-between px-4 z-50 flex-shrink-0 shadow-sm">
      {/* Left: App name */}
      <div className="flex items-center gap-2.5">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary">
          <Globe className="w-4.5 h-4.5 text-primary-foreground" size={18} />
        </div>
        <div>
          <span className="font-semibold text-sm text-foreground tracking-tight">GeoVision</span>
          <span className="ml-1.5 text-xs text-muted-foreground font-medium">3D GIS Viewer</span>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-1.5">
        {/* Dark mode toggle */}
        <button
          onClick={toggleDarkMode}
          className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
          title={isDarkMode ? "Light mode" : "Dark mode"}
        >
          {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Notifications */}
        <button className="relative flex items-center justify-center w-8 h-8 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-primary rounded-full" />
        </button>

        {/* Divider */}
        <div className="w-px h-5 bg-border mx-1" />

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => setIsProfileOpen(v => !v)}
            className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-secondary transition-colors"
          >
            <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-xs font-semibold text-primary-foreground">
              JD
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-medium text-foreground leading-tight">John Doe</p>
              <p className="text-[10px] text-muted-foreground leading-tight">Admin</p>
            </div>
            <svg className="w-3 h-3 text-muted-foreground hidden sm:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Dropdown */}
          {isProfileOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setIsProfileOpen(false)} />
              <div className="absolute right-0 top-full mt-1.5 w-48 bg-popover border border-border rounded-xl shadow-lg z-50 py-1 overflow-hidden">
                <div className="px-3 py-2 border-b border-border">
                  <p className="text-xs font-semibold text-foreground">John Doe</p>
                  <p className="text-[11px] text-muted-foreground">john@geovision.io</p>
                </div>
                {[
                  { label: "Profile", icon: "👤" },
                  { label: "Settings", icon: "⚙️" },
                  { label: "Logout", icon: "🚪" },
                ].map(item => (
                  <button
                    key={item.label}
                    onClick={() => setIsProfileOpen(false)}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-foreground hover:bg-secondary transition-colors text-left"
                  >
                    <span>{item.icon}</span>
                    {item.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
