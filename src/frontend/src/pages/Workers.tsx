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
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { WorkerStatusBadge } from "../components/StatusBadge";
import { WORKERS } from "../data/sampleData";
import type { Worker, WorkerStatus } from "../types";

const STATUS_OPTIONS: WorkerStatus[] = ["Available", "Busy", "Offline"];

export function Workers() {
  const [workers, setWorkers] = useState<Worker[]>(WORKERS);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingWorker, setEditingWorker] = useState<Worker | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    specialty: "",
    status: "Available" as WorkerStatus,
  });

  function openAdd() {
    setEditingWorker(null);
    setForm({ name: "", phone: "", specialty: "", status: "Available" });
    setModalOpen(true);
  }

  function openEdit(worker: Worker) {
    setEditingWorker(worker);
    setForm({
      name: worker.name,
      phone: worker.phone,
      specialty: worker.specialty,
      status: worker.status,
    });
    setModalOpen(true);
  }

  function handleSave() {
    if (editingWorker) {
      setWorkers((prev) =>
        prev.map((w) => (w.id === editingWorker.id ? { ...w, ...form } : w)),
      );
    } else {
      setWorkers((prev) => [
        ...prev,
        {
          id: Math.max(...prev.map((w) => w.id)) + 1,
          name: form.name,
          phone: form.phone,
          specialty: form.specialty,
          status: form.status,
          totalJobsDone: 0,
          joinedAt: new Date().toISOString().slice(0, 10),
        },
      ]);
    }
    setModalOpen(false);
  }

  function handleDelete(id: number) {
    setWorkers((prev) => prev.filter((w) => w.id !== id));
    setDeleteId(null);
  }

  function handleStatusChange(workerId: number, newStatus: WorkerStatus) {
    setWorkers((prev) =>
      prev.map((w) => (w.id === workerId ? { ...w, status: newStatus } : w)),
    );
  }

  const availableCount = workers.filter((w) => w.status === "Available").length;
  const busyCount = workers.filter((w) => w.status === "Busy").length;
  const offlineCount = workers.filter((w) => w.status === "Offline").length;

  return (
    <div className="space-y-5" data-ocid="workers.page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">
            Workers / Technicians
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {workers.length} workers registered
          </p>
        </div>
        <Button
          onClick={openAdd}
          data-ocid="workers.add_worker.button"
          style={{ backgroundColor: "#F47C20" }}
          className="text-white hover:opacity-90"
        >
          <Plus size={16} className="mr-1" /> Add Worker
        </Button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4">
        {[
          {
            label: "Available",
            count: availableCount,
            color: "#16A34A",
            bg: "bg-green-50",
            border: "border-green-200",
          },
          {
            label: "Busy",
            count: busyCount,
            color: "#F47C20",
            bg: "bg-orange-50",
            border: "border-orange-200",
          },
          {
            label: "Offline",
            count: offlineCount,
            color: "#6B7280",
            bg: "bg-gray-50",
            border: "border-gray-200",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className={`${stat.bg} ${stat.border} border rounded-xl p-4 text-center`}
          >
            <p className="text-2xl font-bold" style={{ color: stat.color }}>
              {stat.count}
            </p>
            <p className="text-sm text-muted-foreground mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm" data-ocid="workers.table">
            <thead>
              <tr className="bg-muted/50">
                {[
                  "Name",
                  "Phone",
                  "Specialty",
                  "Status",
                  "Jobs Done",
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
              {workers.map((worker, idx) => (
                <tr
                  key={worker.id}
                  data-ocid={`workers.item.${idx + 1}`}
                  className="border-t border-border hover:bg-muted/30"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                        style={{ backgroundColor: "#0B2F4A" }}
                      >
                        {worker.name.charAt(0)}
                      </div>
                      <span className="font-medium">{worker.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {worker.phone}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {worker.specialty}
                  </td>
                  <td className="px-4 py-3">
                    <Select
                      value={worker.status}
                      onValueChange={(v) =>
                        handleStatusChange(worker.id, v as WorkerStatus)
                      }
                    >
                      <SelectTrigger
                        className="w-[130px] h-7 text-xs"
                        data-ocid={`workers.status.select.${idx + 1}`}
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {STATUS_OPTIONS.map((s) => (
                          <SelectItem key={s} value={s}>
                            {s}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </td>
                  <td
                    className="px-4 py-3 font-semibold"
                    style={{ color: "#1F5FAE" }}
                  >
                    {worker.totalJobsDone}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {new Date(worker.joinedAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(worker)}
                        data-ocid={`workers.edit_button.${idx + 1}`}
                        className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteId(worker.id)}
                        data-ocid={`workers.delete_button.${idx + 1}`}
                        className="p-1.5 rounded-md hover:bg-red-50 text-muted-foreground hover:text-red-600"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent data-ocid="workers.dialog">
          <DialogHeader>
            <DialogTitle>
              {editingWorker ? "Edit Worker" : "Add New Worker"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label>Full Name</Label>
              <Input
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                placeholder="e.g. Rajesh Kumar"
                data-ocid="workers.name.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Phone</Label>
              <Input
                value={form.phone}
                onChange={(e) =>
                  setForm((f) => ({ ...f, phone: e.target.value }))
                }
                placeholder="+91-9876543210"
                data-ocid="workers.phone.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Specialty</Label>
              <Input
                value={form.specialty}
                onChange={(e) =>
                  setForm((f) => ({ ...f, specialty: e.target.value }))
                }
                placeholder="e.g. Sofa & Upholstery"
                data-ocid="workers.specialty.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Status</Label>
              <Select
                value={form.status}
                onValueChange={(v) =>
                  setForm((f) => ({ ...f, status: v as WorkerStatus }))
                }
              >
                <SelectTrigger data-ocid="workers.status_form.select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STATUS_OPTIONS.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setModalOpen(false)}
              data-ocid="workers.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              data-ocid="workers.save_button"
              style={{ backgroundColor: "#F47C20" }}
              className="text-white hover:opacity-90"
            >
              {editingWorker ? "Save Changes" : "Add Worker"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <DialogContent data-ocid="workers.delete.dialog">
          <DialogHeader>
            <DialogTitle>Remove Worker</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Are you sure you want to remove this worker? This cannot be undone.
          </p>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteId(null)}
              data-ocid="workers.delete.cancel_button"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => deleteId && handleDelete(deleteId)}
              data-ocid="workers.delete.confirm_button"
            >
              Remove
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
