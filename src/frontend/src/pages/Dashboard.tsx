import {
  CalendarCheck,
  DollarSign,
  HardHat,
  TrendingUp,
  UserPlus,
} from "lucide-react";
import { useMemo } from "react";
import type { Page } from "../App";
import { BookingStatusBadge } from "../components/StatusBadge";
import {
  BOOKINGS,
  CUSTOMERS,
  SERVICES,
  WEEKLY_EARNINGS,
  WORKERS,
} from "../data/sampleData";

interface DashboardProps {
  onNavigate: (page: Page) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const totalRevenue = useMemo(
    () =>
      BOOKINGS.filter((b) => b.status === "Completed").reduce(
        (s, b) => s + b.totalAmount,
        0,
      ),
    [],
  );
  const activeBookings = BOOKINGS.filter((b) =>
    ["Assigned", "InProgress"].includes(b.status),
  ).length;
  const availableWorkers = WORKERS.filter(
    (w) => w.status === "Available",
  ).length;
  const newCustomers = CUSTOMERS.filter(
    (c) => c.createdAt >= "2026-03-01",
  ).length;

  const maxEarning = Math.max(...WEEKLY_EARNINGS.map((e) => e.earnings));

  const recentBookings = [...BOOKINGS]
    .sort(
      (a, b) =>
        new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime(),
    )
    .slice(0, 8);

  const kpiCards = [
    {
      label: "Current Revenue",
      value: `₹${(totalRevenue / 1000).toFixed(0)}K`,
      icon: <DollarSign size={20} className="text-white" />,
      color: "#2563EB",
      delta: "+12% this month",
    },
    {
      label: "Active Bookings",
      value: activeBookings,
      icon: <CalendarCheck size={20} className="text-white" />,
      color: "#F97316",
      delta: "+3 from yesterday",
    },
    {
      label: "Available Workers",
      value: availableWorkers,
      icon: <HardHat size={20} className="text-white" />,
      color: "#16A34A",
      delta: `${WORKERS.filter((w) => w.status === "Busy").length} currently busy`,
    },
    {
      label: "New Customers",
      value: newCustomers,
      icon: <UserPlus size={20} className="text-white" />,
      color: "#7C3AED",
      delta: "+2 this week",
    },
  ];

  return (
    <div className="space-y-6" data-ocid="dashboard.page">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiCards.map((card, i) => (
          <div
            key={card.label}
            data-ocid={`dashboard.kpi.card.${i + 1}`}
            className="bg-card rounded-xl border border-border shadow-[0_1px_3px_rgba(0,0,0,0.06)] p-5"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  {card.label}
                </p>
                <p className="text-3xl font-bold mt-2 text-foreground">
                  {card.value}
                </p>
                <p className="text-xs text-green-600 mt-1.5 flex items-center gap-1">
                  <TrendingUp size={11} />
                  {card.delta}
                </p>
              </div>
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md"
                style={{ backgroundColor: card.color }}
              >
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts + Top Services */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Bar Chart – Weekly Earnings */}
        <div className="xl:col-span-2 bg-card rounded-xl border border-border shadow-[0_1px_3px_rgba(0,0,0,0.06)] p-5">
          <h2 className="text-[13px] font-semibold text-foreground mb-5">
            Weekly Earnings Overview
          </h2>
          <div className="flex items-end gap-2 h-[160px]">
            {WEEKLY_EARNINGS.map((d) => {
              const pct = (d.earnings / maxEarning) * 100;
              return (
                <div
                  key={d.day}
                  className="flex-1 flex flex-col items-center gap-1.5"
                >
                  <span className="text-[10px] text-muted-foreground font-medium">
                    ₹{(d.earnings / 1000).toFixed(1)}k
                  </span>
                  <div
                    className="w-full rounded-t-md transition-all"
                    style={{
                      height: `${pct}%`,
                      backgroundColor: "#F97316",
                      opacity: 0.85,
                    }}
                  />
                  <span className="text-[11px] font-semibold text-muted-foreground">
                    {d.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Services */}
        <div className="bg-card rounded-xl border border-border shadow-[0_1px_3px_rgba(0,0,0,0.06)] p-5">
          <h2 className="text-[13px] font-semibold text-foreground mb-4">
            Top Services
          </h2>
          <div className="space-y-3">
            {SERVICES.map((svc, idx) => {
              const count = BOOKINGS.filter(
                (b) => b.serviceId === svc.id,
              ).length;
              const total = BOOKINGS.length;
              const pct = Math.round((count / total) * 100);
              return (
                <div key={svc.id}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-medium text-foreground truncate max-w-[60%]">
                      {svc.name}
                    </span>
                    <span className="text-muted-foreground">
                      {count} bookings
                    </span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${pct}%`,
                        backgroundColor:
                          idx === 0
                            ? "#F97316"
                            : idx === 1
                              ? "#2563EB"
                              : idx === 2
                                ? "#16A34A"
                                : "#7C3AED",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="bg-card rounded-xl border border-border shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <h2 className="text-[13px] font-semibold text-foreground">
            Recent Bookings
          </h2>
          <button
            type="button"
            onClick={() => onNavigate("bookings")}
            className="text-xs font-medium hover:underline"
            style={{ color: "#2563EB" }}
          >
            View all
          </button>
        </div>
        <div className="overflow-x-auto">
          <table
            className="w-full text-sm"
            data-ocid="dashboard.bookings.table"
          >
            <thead>
              <tr className="bg-muted/40">
                {[
                  "Booking ID",
                  "Customer",
                  "Service",
                  "Scheduled",
                  "Worker",
                  "Amount",
                  "Status",
                  "Actions",
                ].map((h) => (
                  <th
                    key={h}
                    className="text-left px-4 py-3 text-[11px] font-semibold text-muted-foreground uppercase tracking-wide whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentBookings.map((booking, idx) => {
                const customer = CUSTOMERS.find(
                  (c) => c.id === booking.customerId,
                );
                const service = SERVICES.find(
                  (s) => s.id === booking.serviceId,
                );
                const worker = WORKERS.find((w) => w.id === booking.workerId);
                return (
                  <tr
                    key={booking.id}
                    data-ocid={`dashboard.bookings.row.${idx + 1}`}
                    className="border-t border-border hover:bg-muted/20 transition-colors"
                  >
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      #{booking.id}
                    </td>
                    <td className="px-4 py-3 font-medium text-[13px]">
                      {customer?.name ?? "-"}
                    </td>
                    <td className="px-4 py-3 text-[13px] text-muted-foreground">
                      {service?.name ?? "-"}
                    </td>
                    <td className="px-4 py-3 text-[13px] text-muted-foreground whitespace-nowrap">
                      {new Date(booking.scheduledAt).toLocaleDateString(
                        "en-IN",
                        { day: "2-digit", month: "short", year: "numeric" },
                      )}
                    </td>
                    <td className="px-4 py-3 text-[13px] text-muted-foreground">
                      {worker?.name ?? (
                        <span className="text-amber-500 font-medium">
                          Unassigned
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-[13px] font-medium">
                      ₹{booking.totalAmount.toLocaleString("en-IN")}
                    </td>
                    <td className="px-4 py-3">
                      <BookingStatusBadge status={booking.status} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          className="text-xs font-medium text-white px-2.5 py-1 rounded-md"
                          style={{ backgroundColor: "#2563EB" }}
                        >
                          View
                        </button>
                        {!booking.workerId && (
                          <button
                            type="button"
                            className="text-xs font-medium text-white px-2.5 py-1 rounded-md"
                            style={{ backgroundColor: "#F97316" }}
                          >
                            Assign
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
