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
import { Eye, Pencil, Search } from "lucide-react";
import { useState } from "react";
import { BOOKINGS, CUSTOMERS, SERVICES } from "../data/sampleData";
import type { Customer } from "../types";

export function Customers() {
  const [customers, setCustomers] = useState<Customer[]>(CUSTOMERS);
  const [search, setSearch] = useState("");
  const [viewingCustomer, setViewingCustomer] = useState<Customer | null>(null);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
  });

  const filtered = customers.filter(
    (c) =>
      !search ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search) ||
      c.email.toLowerCase().includes(search.toLowerCase()),
  );

  function openEdit(customer: Customer) {
    setEditingCustomer(customer);
    setForm({
      name: customer.name,
      phone: customer.phone,
      email: customer.email,
      address: customer.address,
    });
  }

  function handleSave() {
    if (editingCustomer) {
      setCustomers((prev) =>
        prev.map((c) => (c.id === editingCustomer.id ? { ...c, ...form } : c)),
      );
    }
    setEditingCustomer(null);
  }

  function getBookingCount(customerId: number) {
    return BOOKINGS.filter((b) => b.customerId === customerId).length;
  }

  function getCustomerBookings(customerId: number) {
    return BOOKINGS.filter((b) => b.customerId === customerId);
  }

  return (
    <div className="space-y-5" data-ocid="customers.page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Customers</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {customers.length} registered customers
          </p>
        </div>
      </div>

      <div className="relative max-w-sm">
        <Search
          size={14}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          placeholder="Search customers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
          data-ocid="customers.search_input"
        />
      </div>

      <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm" data-ocid="customers.table">
            <thead>
              <tr className="bg-muted/50">
                {[
                  "Name",
                  "Phone",
                  "Email",
                  "Address",
                  "Bookings",
                  "Joined",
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
                    colSpan={7}
                    className="px-4 py-8 text-center text-muted-foreground"
                    data-ocid="customers.empty_state"
                  >
                    No customers found
                  </td>
                </tr>
              )}
              {filtered.map((customer, idx) => (
                <tr
                  key={customer.id}
                  data-ocid={`customers.item.${idx + 1}`}
                  className="border-t border-border hover:bg-muted/30"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                        style={{ backgroundColor: "#1F5FAE" }}
                      >
                        {customer.name.charAt(0)}
                      </div>
                      <span className="font-medium">{customer.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {customer.phone}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {customer.email}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground max-w-[180px] truncate">
                    {customer.address}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className="font-semibold"
                      style={{ color: "#F47C20" }}
                    >
                      {getBookingCount(customer.id)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {new Date(customer.createdAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setViewingCustomer(customer)}
                        data-ocid={`customers.view_button.${idx + 1}`}
                        className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground"
                      >
                        <Eye size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => openEdit(customer)}
                        data-ocid={`customers.edit_button.${idx + 1}`}
                        className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground"
                      >
                        <Pencil size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Modal */}
      {viewingCustomer && (
        <Dialog open onOpenChange={() => setViewingCustomer(null)}>
          <DialogContent className="max-w-lg" data-ocid="customers.view.dialog">
            <DialogHeader>
              <DialogTitle>Customer Details</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-white text-xl font-bold"
                  style={{ backgroundColor: "#1F5FAE" }}
                >
                  {viewingCustomer.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-lg">{viewingCustomer.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {viewingCustomer.email}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">
                    Phone
                  </p>
                  <p className="font-medium mt-1">{viewingCustomer.phone}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">
                    Joined
                  </p>
                  <p className="font-medium mt-1">
                    {new Date(viewingCustomer.createdAt).toLocaleDateString(
                      "en-IN",
                    )}
                  </p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">
                    Address
                  </p>
                  <p className="font-medium mt-1">{viewingCustomer.address}</p>
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">
                  Booking History ({getBookingCount(viewingCustomer.id)})
                </p>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {getCustomerBookings(viewingCustomer.id).map((booking) => {
                    const service = SERVICES.find(
                      (s) => s.id === booking.serviceId,
                    );
                    return (
                      <div
                        key={booking.id}
                        className="flex items-center justify-between p-3 bg-muted/40 rounded-lg"
                      >
                        <div>
                          <p className="text-sm font-medium">
                            {service?.name ?? "-"}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(booking.scheduledAt).toLocaleDateString(
                              "en-IN",
                            )}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold">
                            ₹{booking.totalAmount.toLocaleString("en-IN")}
                          </p>
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                              booking.status === "Completed"
                                ? "bg-green-100 text-green-700"
                                : booking.status === "Pending"
                                  ? "bg-orange-100 text-orange-700"
                                  : "bg-gray-100 text-gray-600"
                            }`}
                          >
                            {booking.status}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                  {getBookingCount(viewingCustomer.id) === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      No bookings yet
                    </p>
                  )}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setViewingCustomer(null)}
                data-ocid="customers.view.close_button"
              >
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Edit Modal */}
      {editingCustomer && (
        <Dialog open onOpenChange={() => setEditingCustomer(null)}>
          <DialogContent data-ocid="customers.edit.dialog">
            <DialogHeader>
              <DialogTitle>Edit Customer</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label>Full Name</Label>
                <Input
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  data-ocid="customers.name.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Phone</Label>
                <Input
                  value={form.phone}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, phone: e.target.value }))
                  }
                  data-ocid="customers.phone.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Email</Label>
                <Input
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                  data-ocid="customers.email.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Address</Label>
                <Input
                  value={form.address}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, address: e.target.value }))
                  }
                  data-ocid="customers.address.input"
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setEditingCustomer(null)}
                data-ocid="customers.edit.cancel_button"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSave}
                data-ocid="customers.edit.save_button"
                style={{ backgroundColor: "#F47C20" }}
                className="text-white hover:opacity-90"
              >
                Save Changes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
