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
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { SERVICES } from "../data/sampleData";
import type { Service, ServiceCategory } from "../types";

export function Services() {
  const [services, setServices] = useState<Service[]>(SERVICES);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "Cleaning" as ServiceCategory,
    basePrice: "",
    durationMinutes: "",
    isActive: true,
  });

  function openAdd() {
    setEditingService(null);
    setForm({
      name: "",
      description: "",
      category: "Cleaning",
      basePrice: "",
      durationMinutes: "",
      isActive: true,
    });
    setModalOpen(true);
  }

  function openEdit(svc: Service) {
    setEditingService(svc);
    setForm({
      name: svc.name,
      description: svc.description,
      category: svc.category,
      basePrice: String(svc.basePrice),
      durationMinutes: String(svc.durationMinutes),
      isActive: svc.isActive,
    });
    setModalOpen(true);
  }

  function handleSave() {
    if (editingService) {
      setServices((prev) =>
        prev.map((s) =>
          s.id === editingService.id
            ? {
                ...s,
                ...form,
                basePrice: Number(form.basePrice),
                durationMinutes: Number(form.durationMinutes),
              }
            : s,
        ),
      );
    } else {
      setServices((prev) => [
        ...prev,
        {
          id: Math.max(...prev.map((s) => s.id)) + 1,
          name: form.name,
          description: form.description,
          category: form.category,
          basePrice: Number(form.basePrice),
          durationMinutes: Number(form.durationMinutes),
          isActive: form.isActive,
        },
      ]);
    }
    setModalOpen(false);
  }

  function handleDelete(id: number) {
    setServices((prev) => prev.filter((s) => s.id !== id));
    setDeleteId(null);
  }

  const categoryColors: Record<ServiceCategory, string> = {
    Cleaning: "bg-blue-100 text-blue-700",
    Chimney: "bg-orange-100 text-orange-700",
    Sofa: "bg-purple-100 text-purple-700",
  };

  return (
    <div className="space-y-5" data-ocid="services.page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Services</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {services.length} services configured
          </p>
        </div>
        <Button
          onClick={openAdd}
          data-ocid="services.add_service.button"
          style={{ backgroundColor: "#F47C20" }}
          className="text-white hover:opacity-90"
        >
          <Plus size={16} className="mr-1" /> Add Service
        </Button>
      </div>

      <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm" data-ocid="services.table">
            <thead>
              <tr className="bg-muted/50">
                {[
                  "Name",
                  "Category",
                  "Base Price",
                  "Duration",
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
              {services.map((svc, idx) => (
                <tr
                  key={svc.id}
                  data-ocid={`services.item.${idx + 1}`}
                  className="border-t border-border hover:bg-muted/30"
                >
                  <td className="px-4 py-3">
                    <p className="font-medium text-foreground">{svc.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 max-w-xs truncate">
                      {svc.description}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${categoryColors[svc.category]}`}
                    >
                      {svc.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold">
                    ₹{svc.basePrice.toLocaleString("en-IN")}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {svc.durationMinutes} min
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        svc.isActive
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {svc.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(svc)}
                        data-ocid={`services.edit_button.${idx + 1}`}
                        className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteId(svc.id)}
                        data-ocid={`services.delete_button.${idx + 1}`}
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

      {/* Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent data-ocid="services.dialog">
          <DialogHeader>
            <DialogTitle>
              {editingService ? "Edit Service" : "Add New Service"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label>Service Name</Label>
              <Input
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                placeholder="e.g. Sofa Cleaning"
                data-ocid="services.name.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Description</Label>
              <Textarea
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
                placeholder="Service description..."
                data-ocid="services.description.textarea"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Category</Label>
                <Select
                  value={form.category}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, category: v as ServiceCategory }))
                  }
                >
                  <SelectTrigger data-ocid="services.category.select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Cleaning">Cleaning</SelectItem>
                    <SelectItem value="Chimney">Chimney</SelectItem>
                    <SelectItem value="Sofa">Sofa</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Base Price (₹)</Label>
                <Input
                  type="number"
                  value={form.basePrice}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, basePrice: e.target.value }))
                  }
                  placeholder="1200"
                  data-ocid="services.price.input"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Duration (minutes)</Label>
                <Input
                  type="number"
                  value={form.durationMinutes}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, durationMinutes: e.target.value }))
                  }
                  placeholder="90"
                  data-ocid="services.duration.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Active</Label>
                <div className="flex items-center h-10">
                  <Switch
                    checked={form.isActive}
                    onCheckedChange={(v) =>
                      setForm((f) => ({ ...f, isActive: v }))
                    }
                    data-ocid="services.active.switch"
                  />
                  <span className="ml-2 text-sm">
                    {form.isActive ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setModalOpen(false)}
              data-ocid="services.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              data-ocid="services.save_button"
              style={{ backgroundColor: "#F47C20" }}
              className="text-white hover:opacity-90"
            >
              {editingService ? "Save Changes" : "Add Service"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirm */}
      <Dialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <DialogContent data-ocid="services.delete.dialog">
          <DialogHeader>
            <DialogTitle>Delete Service</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Are you sure you want to delete this service? This action cannot be
            undone.
          </p>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteId(null)}
              data-ocid="services.delete.cancel_button"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => deleteId && handleDelete(deleteId)}
              data-ocid="services.delete.confirm_button"
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
