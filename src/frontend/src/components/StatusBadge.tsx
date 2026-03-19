import type { BookingStatus, WorkerStatus } from "../types";

interface BookingStatusBadgeProps {
  status: BookingStatus;
}

export function BookingStatusBadge({ status }: BookingStatusBadgeProps) {
  const config: Record<BookingStatus, { label: string; className: string }> = {
    Pending: {
      label: "Pending",
      className: "bg-orange-100 text-orange-700 border border-orange-200",
    },
    Assigned: {
      label: "Assigned",
      className: "bg-blue-100 text-blue-700 border border-blue-200",
    },
    InProgress: {
      label: "In Progress",
      className: "bg-indigo-100 text-indigo-700 border border-indigo-200",
    },
    Completed: {
      label: "Completed",
      className: "bg-green-100 text-green-700 border border-green-200",
    },
    Cancelled: {
      label: "Cancelled",
      className: "bg-gray-100 text-gray-600 border border-gray-200",
    },
  };

  const { label, className } = config[status];
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${className}`}
    >
      {label}
    </span>
  );
}

interface WorkerStatusBadgeProps {
  status: WorkerStatus;
}

export function WorkerStatusBadge({ status }: WorkerStatusBadgeProps) {
  const config: Record<WorkerStatus, { label: string; className: string }> = {
    Available: {
      label: "Available",
      className: "bg-green-100 text-green-700 border border-green-200",
    },
    Busy: {
      label: "Busy",
      className: "bg-orange-100 text-orange-700 border border-orange-200",
    },
    Offline: {
      label: "Offline",
      className: "bg-gray-100 text-gray-600 border border-gray-200",
    },
  };

  const { label, className } = config[status];
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${className}`}
    >
      {label}
    </span>
  );
}
