import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CalendarCheck, IndianRupee, Percent, TrendingUp } from "lucide-react";
import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BOOKINGS, MONTHLY_EARNINGS, SERVICES } from "../data/sampleData";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function Reports() {
  const [selectedMonth, setSelectedMonth] = useState("2"); // March (0-indexed)
  const [selectedYear, setSelectedYear] = useState("2026");

  const completedBookings = BOOKINGS.filter(
    (b) => b.status === "Completed" || b.status === "InProgress",
  );
  const totalEarnings = completedBookings.reduce(
    (sum, b) => sum + b.totalAmount,
    0,
  );
  const totalCommission = completedBookings.reduce(
    (sum, b) => sum + b.commission,
    0,
  );

  const servicePerformance = useMemo(() => {
    return SERVICES.map((svc) => {
      const svcBookings = BOOKINGS.filter(
        (b) =>
          b.serviceId === svc.id &&
          (b.status === "Completed" || b.status === "InProgress"),
      );
      const revenue = svcBookings.reduce((sum, b) => sum + b.totalAmount, 0);
      const commission = svcBookings.reduce((sum, b) => sum + b.commission, 0);
      const margin = revenue > 0 ? ((revenue - commission) / revenue) * 100 : 0;
      return {
        id: svc.id,
        name: svc.name,
        category: svc.category,
        totalBookings: svcBookings.length,
        revenue,
        commission,
        margin,
      };
    }).sort((a, b) => b.revenue - a.revenue);
  }, []);

  const summaryCards = [
    {
      label: "Total Bookings",
      value: completedBookings.length,
      icon: <CalendarCheck size={18} className="text-white" />,
      bg: "#1F5FAE",
    },
    {
      label: "Total Earnings",
      value: `₹${totalEarnings.toLocaleString("en-IN")}`,
      icon: <IndianRupee size={18} className="text-white" />,
      bg: "#16A34A",
    },
    {
      label: "Total Commission",
      value: `₹${totalCommission.toLocaleString("en-IN")}`,
      icon: <Percent size={18} className="text-white" />,
      bg: "#F47C20",
    },
    {
      label: "Net Revenue",
      value: `₹${(totalEarnings - totalCommission).toLocaleString("en-IN")}`,
      icon: <TrendingUp size={18} className="text-white" />,
      bg: "#7C3AED",
    },
  ];

  return (
    <div className="space-y-5" data-ocid="reports.page">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-foreground">
            Reports & Earnings
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Financial overview and service performance
          </p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedMonth} onValueChange={setSelectedMonth}>
            <SelectTrigger
              className="w-[140px]"
              data-ocid="reports.month.select"
            >
              <SelectValue placeholder="Month" />
            </SelectTrigger>
            <SelectContent>
              {MONTHS.map((m, i) => (
                <SelectItem key={m} value={String(i)}>
                  {m}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger
              className="w-[100px]"
              data-ocid="reports.year.select"
            >
              <SelectValue placeholder="Year" />
            </SelectTrigger>
            <SelectContent>
              {["2024", "2025", "2026"].map((y) => (
                <SelectItem key={y} value={y}>
                  {y}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {summaryCards.map((card, i) => (
          <div
            key={card.label}
            data-ocid={`reports.summary.card.${i + 1}`}
            className="bg-card rounded-xl border border-border shadow-card p-5"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {card.label}
                </p>
                <p className="text-2xl font-bold mt-2 text-foreground">
                  {card.value}
                </p>
              </div>
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: card.bg }}
              >
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Monthly Earnings Chart */}
      <div className="bg-card rounded-xl border border-border shadow-card p-5">
        <h2 className="text-sm font-semibold text-foreground mb-4">
          Daily Earnings — {MONTHS[Number(selectedMonth)]} {selectedYear}
        </h2>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart
            data={MONTHLY_EARNINGS}
            margin={{ top: 5, right: 10, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#E6ECF3" />
            <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#6B7280" }} />
            <YAxis
              tick={{ fontSize: 11, fill: "#6B7280" }}
              tickFormatter={(v) => `₹${v / 1000}k`}
            />
            <Tooltip
              formatter={(value: number) => [
                `₹${value.toLocaleString("en-IN")}`,
                "Earnings",
              ]}
              contentStyle={{
                borderRadius: "8px",
                border: "1px solid #E6ECF3",
                fontSize: "12px",
              }}
            />
            <Bar dataKey="earnings" fill="#1F5FAE" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Service Performance Table */}
      <div className="bg-card rounded-xl border border-border shadow-card">
        <div className="px-5 py-4 border-b border-border">
          <h2 className="text-sm font-semibold text-foreground">
            Service Performance
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" data-ocid="reports.services.table">
            <thead>
              <tr className="bg-muted/50">
                {[
                  "Service",
                  "Category",
                  "Bookings",
                  "Revenue",
                  "Commission (15%)",
                  "Margin",
                ].map((h) => (
                  <th
                    key={h}
                    className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {servicePerformance.map((svc, idx) => (
                <tr
                  key={svc.id}
                  data-ocid={`reports.services.item.${idx + 1}`}
                  className="border-t border-border hover:bg-muted/30"
                >
                  <td className="px-4 py-3 font-medium">{svc.name}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        svc.category === "Sofa"
                          ? "bg-purple-100 text-purple-700"
                          : svc.category === "Chimney"
                            ? "bg-orange-100 text-orange-700"
                            : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {svc.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold">
                    {svc.totalBookings}
                  </td>
                  <td
                    className="px-4 py-3 font-semibold"
                    style={{ color: "#16A34A" }}
                  >
                    ₹{svc.revenue.toLocaleString("en-IN")}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    ₹{svc.commission.toLocaleString("en-IN")}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden max-w-[80px]">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${svc.margin}%`,
                            backgroundColor: "#16A34A",
                          }}
                        />
                      </div>
                      <span className="text-xs font-medium">
                        {svc.margin.toFixed(1)}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
