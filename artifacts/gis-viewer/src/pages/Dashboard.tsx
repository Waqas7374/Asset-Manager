import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { SlidingPanel } from "@/components/layout/SlidingPanel";
import { MapViewer } from "@/components/map/MapViewer";

export function Dashboard() {
  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <SlidingPanel />
        <MapViewer />
      </div>
    </div>
  );
}
