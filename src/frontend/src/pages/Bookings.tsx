import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useState } from "react";
import { BookingStatusBadge } from "../components/StatusBadge";
import { BOOKINGS, CUSTOMERS, SERVICES, WORKERS } from "../data/sampleData";
import type { Booking, BookingStatus } from "../types";

const STATUS_OPTIONS: BookingStatus[] = [
  "Pending",
  "Assigned",
  "InProgress",
  "Completed",
  "Cancelled",
];

export function Bookings() {
  const [bookings, setBookings] = useState<Booking[]>(BOOKINGS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const [form, setForm] = useState({
    customerId: "",
    serviceId: "",
    workerId: "",
    scheduledAt: "",
    address: "",
    notes: "",
    status: "Pending" as BookingStatus,
  });

  const filtered = bookings.filter((b) => {
    const customer = CUSTOMERS.find((c) => c.id === b.customerId);
    const service = SERVICES.find((s) => s.id === b.serviceId);
    const matchesSearch =
      !search ||
      customer?.name.toLowerCase().includes(search.toLowerCase()) ||
      service?.name.toLowerCase().includes(search.toLowerCase()) ||
      String(b.id).includes(search);
    const matchesStatus = statusFilter === "All" || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  function openAdd() {
    setEditingBooking(null);
    setForm({
      customerId: "",
      serviceId: "",
      workerId: "",
      scheduledAt: "",
      address: "",
      notes: "",
      status: "Pending",
    });
    setModalOpen(true);
  }

  function openEdit(booking: Booking) {
    setEditingBooking(booking);
    setForm({
      customerId: String(booking.customerId),
      serviceId: String(booking.serviceId),
      workerId: booking.workerId ? String(booking.workerId) : "",
      scheduledAt: booking.scheduledAt.slice(0, 16),
      address: booking.address,
      notes: booking.notes,
      status: booking.status,
    });
    setModalOpen(true);
  }

  function handleSave() {
    const service = SERVICES.find((s) => s.id === Number(form.serviceId));
    if (editingBooking) {
      setBookings((prev) =>
        prev.map((b) =>
          b.id === editingBooking.id
            ? {
                ...b,
                customerId: Number(form.customerId),
                serviceId: Number(form.serviceId),
                workerId: form.workerId ? Number(form.workerId) : undefined,
                scheduledAt: form.scheduledAt,
                address: form.address,
                notes: form.notes,
                status: form.status,
              }
            : b,
        ),
      );
    } else {
      const newBooking: Booking = {
        id: Math.max(...bookings.map((b) => b.id)) + 1,
        customerId: Number(form.customerId),
        serviceId: Number(form.serviceId),
        workerId: form.workerId ? Number(form.workerId) : undefined,
        scheduledAt: form.scheduledAt,
        address: form.address,
        notes: form.notes,
        status: form.status,
        totalAmount: service?.basePrice ?? 0,
        commission: (service?.basePrice ?? 0) * 0.15,
      };
      setBookings((prev) => [...prev, newBooking]);
    }
    setModalOpen(false);
  }

  function handleDelete(id: number) {
    setBookings((prev) => prev.filter((b) => b.id !== id));
    setDeleteId(null);
  }

  return (
    <div className="space-y-5" data-ocid="bookings.page">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Bookings</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {bookings.length} total bookings
          </p>
        </div>
        <Button
          onClick={openAdd}
          data-ocid="bookings.add_booking.button"
          style={{ backgroundColor: "#F47C20" }}
          className="text-white hover:opacity-90"
        >
          <Plus size={16} className="mr-1" /> Add Booking
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            placeholder="Search by customer, service, ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
            data-ocid="bookings.search_input"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger
            className="w-[160px]"
            data-ocid="bookings.status.select"
          >
            <SelectValue placeholder="Filter Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Statuses</SelectItem>
            {STATUS_OPTIONS.map((s) => (
              <SelectItem key={s} value={s}>
                {s === "InProgress" ? "In Progress" : s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm" data-ocid="bookings.table">
            <thead>
              <tr className="bg-muted/50">
                {[
                  "ID",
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
                    className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-8 text-center text-muted-foreground"
                    data-ocid="bookings.empty_state"
                  >
                    No bookings found
                  </td>
                </tr>
              )}
              {filtered.map((booking, idx) => {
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
                    data-ocid={`bookings.item.${idx + 1}`}
                    className="border-t border-border hover:bg-muted/30"
                  >
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      #{booking.id}
                    </td>
                    <td className="px-4 py-3 font-medium">
                      {customer?.name ?? "-"}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {service?.name ?? "-"}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {new Date(booking.scheduledAt).toLocaleDateString(
                        "en-IN",
                        { day: "2-digit", month: "short", year: "numeric" },
                      )}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {worker?.name ?? "—"}
                    </td>
                    <td className="px-4 py-3 font-semibold">
                      ₹{booking.totalAmount.toLocaleString("en-IN")}
                    </td>
                    <td className="px-4 py-3">
                      <BookingStatusBadge status={booking.status} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(booking)}
                          data-ocid={`bookings.edit_button.${idx + 1}`}
                          className="p-1.5 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteId(booking.id)}
                          data-ocid={`bookings.delete_button.${idx + 1}`}
                          className="p-1.5 rounded-md hover:bg-red-50 transition-colors text-muted-foreground hover:text-red-600"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-lg" data-ocid="bookings.dialog">
          <DialogHeader>
            <DialogTitle>
              {editingBooking ? "Edit Booking" : "Add New Booking"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Customer</Label>
                <Select
                  value={form.customerId}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, customerId: v }))
                  }
                >
                  <SelectTrigger data-ocid="bookings.customer.select">
                    <SelectValue placeholder="Select customer" />
                  </SelectTrigger>
                  <SelectContent>
                    {CUSTOMERS.map((c) => (
                      <SelectItem key={c.id} value={String(c.id)}>
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Service</Label>
                <Select
                  value={form.serviceId}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, serviceId: v }))
                  }
                >
                  <SelectTrigger data-ocid="bookings.service.select">
                    <SelectValue placeholder="Select service" />
                  </SelectTrigger>
                  <SelectContent>
                    {SERVICES.map((s) => (
                      <SelectItem key={s.id} value={String(s.id)}>
                        {s.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Assign Worker</Label>
                <Select
                  value={form.workerId}
                  onValueChange={(v) => setForm((f) => ({ ...f, workerId: v }))}
                >
                  <SelectTrigger data-ocid="bookings.worker.select">
                    <SelectValue placeholder="Optional" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">None</SelectItem>
                    {WORKERS.map((w) => (
                      <SelectItem key={w.id} value={String(w.id)}>
                        {w.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Status</Label>
                <Select
                  value={form.status}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, status: v as BookingStatus }))
                  }
                >
                  <SelectTrigger data-ocid="bookings.booking_status.select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUS_OPTIONS.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s === "InProgress" ? "In Progress" : s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Scheduled Date & Time</Label>
              <Input
                type="datetime-local"
                value={form.scheduledAt}
                onChange={(e) =>
                  setForm((f) => ({ ...f, scheduledAt: e.target.value }))
                }
                data-ocid="bookings.scheduled.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Address</Label>
              <Input
                value={form.address}
                onChange={(e) =>
                  setForm((f) => ({ ...f, address: e.target.value }))
                }
                placeholder="Service address"
                data-ocid="bookings.address.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Notes</Label>
              <Textarea
                value={form.notes}
                onChange={(e) =>
                  setForm((f) => ({ ...f, notes: e.target.value }))
                }
                placeholder="Additional notes..."
                data-ocid="bookings.notes.textarea"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setModalOpen(false)}
              data-ocid="bookings.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              data-ocid="bookings.save_button"
              style={{ backgroundColor: "#F47C20" }}
              className="text-white hover:opacity-90"
            >
              {editingBooking ? "Save Changes" : "Add Booking"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirm */}
      <Dialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <DialogContent data-ocid="bookings.delete.dialog">
          <DialogHeader>
            <DialogTitle>Delete Booking</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Are you sure you want to delete booking #{deleteId}? This action
            cannot be undone.
          </p>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteId(null)}
              data-ocid="bookings.delete.cancel_button"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => deleteId && handleDelete(deleteId)}
              data-ocid="bookings.delete.confirm_button"
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
