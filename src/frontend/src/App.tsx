import { Toaster } from "@/components/ui/sonner";
import {
  Bell,
  CalendarPlus,
  ChevronDown,
  MessageSquare,
  Plus,
  Search,
  UserPlus,
} from "lucide-react";
import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Bookings } from "./pages/Bookings";
import { Customers } from "./pages/Customers";
import { Dashboard } from "./pages/Dashboard";
import { Reports } from "./pages/Reports";
import { Services } from "./pages/Services";
import { Settings } from "./pages/Settings";
import { Workers } from "./pages/Workers";

export type Page =
  | "dashboard"
  | "bookings"
  | "services"
  | "customers"
  | "workers"
  | "reports"
  | "settings";

const PAGE_TITLES: Record<Page, string> = {
  dashboard: "Dashboard Overview",
  bookings: "Bookings",
  services: "Services",
  customers: "Customers",
  workers: "Workers",
  reports: "Reports",
  settings: "Settings",
};

const PAGE_SUBTITLES: Record<Page, string> = {
  dashboard: "Welcome back, Sarah Jones!",
  bookings: "Manage all service bookings",
  services: "Manage service catalog & pricing",
  customers: "View and manage customer records",
  workers: "Manage technician profiles",
  reports: "Revenue & performance analytics",
  settings: "Configure application settings",
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("dashboard");
  const [searchQuery, setSearchQuery] = useState("");

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard onNavigate={setCurrentPage} />;
      case "bookings":
        return <Bookings />;
      case "services":
        return <Services />;
      case "customers":
        return <Customers />;
      case "workers":
        return <Workers />;
      case "reports":
        return <Reports />;
      case "settings":
        return <Settings />;
      default:
        return <Dashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />

      {/* Main content */}
      <div className="ml-[240px] flex-1 flex flex-col min-h-screen">
        {/* Top utility bar */}
        <header className="sticky top-0 z-20 bg-card border-b border-border px-6 py-3 flex items-center justify-between gap-4">
          {/* Search */}
          <div className="relative flex-1 max-w-xs">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search bookings, services…"
              data-ocid="topbar.search_input"
              className="w-full pl-8 pr-3 py-1.5 text-sm rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground"
            />
          </div>

          <div className="flex items-center gap-2">
            {/* Bell */}
            <button
              type="button"
              className="relative p-2 rounded-lg hover:bg-muted transition-colors"
              data-ocid="topbar.notifications.button"
            >
              <Bell size={17} className="text-muted-foreground" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
            </button>

            {/* Chat */}
            <button
              type="button"
              className="relative p-2 rounded-lg hover:bg-muted transition-colors"
              data-ocid="topbar.messages.button"
            >
              <MessageSquare size={17} className="text-muted-foreground" />
            </button>

            {/* Divider */}
            <div className="w-px h-6 bg-border mx-1" />

            {/* User chip */}
            <button
              type="button"
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-muted transition-colors"
              data-ocid="topbar.user.button"
            >
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                style={{
                  background:
                    "linear-gradient(135deg, #0B1220 0%, #1d2d44 100%)",
                }}
              >
                SJ
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-xs font-semibold leading-tight text-foreground">
                  Sarah Jones
                </p>
                <p className="text-[10px] text-muted-foreground leading-tight">
                  Super Admin
                </p>
              </div>
              <ChevronDown size={13} className="text-muted-foreground" />
            </button>
          </div>
        </header>

        {/* Page header */}
        <div className="px-6 pt-6 pb-2 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              {PAGE_TITLES[currentPage]}
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              {PAGE_SUBTITLES[currentPage]}
            </p>
          </div>
          {currentPage === "dashboard" && (
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                type="button"
                onClick={() => setCurrentPage("bookings")}
                data-ocid="dashboard.new_booking.button"
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-border bg-card text-foreground hover:bg-muted transition-colors"
              >
                <CalendarPlus size={13} />
                New Booking
              </button>
              <button
                type="button"
                onClick={() => setCurrentPage("workers")}
                data-ocid="dashboard.add_worker.button"
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-border bg-card text-foreground hover:bg-muted transition-colors"
              >
                <UserPlus size={13} />
                Add Worker
              </button>
            </div>
          )}
          {currentPage === "bookings" && (
            <button
              type="button"
              data-ocid="bookings.add.button"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg text-white transition-colors"
              style={{ backgroundColor: "#F97316" }}
            >
              <Plus size={13} />
              New Booking
            </button>
          )}
        </div>

        {/* Page content */}
        <main className="flex-1 p-6 pt-4">{renderPage()}</main>

        {/* Footer */}
        <footer className="px-6 py-3 border-t border-border">
          <p className="text-xs text-muted-foreground text-center">
            © {new Date().getFullYear()}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-foreground"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>

      <Toaster />
    </div>
  );
}
