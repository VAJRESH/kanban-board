import React, { useState } from "react";
import { ticketApiService } from "../services/ticketApi.service";
import { ITicket } from "../types/ticket";

interface UseTicketFormParams {
  ticket: ITicket | null;
  onSave: (savedTicket: ITicket, isEdit: boolean) => void;
  onDelete: (id: string) => void;
}

export function useTicketForm({
  ticket,
  onSave,
  onDelete,
}: UseTicketFormParams) {
  const [formData, setFormData] = useState<Omit<ITicket, "_id">>({
    title: ticket?.title || "",
    description: ticket?.description || "",
    assignee: ticket?.assignee || "",
    dueDate: ticket?.dueDate || "",
    status: ticket?.status || "backlog",
  });

  function updateField<K extends keyof Omit<ITicket, "_id">>(
    field: K,
    value: Omit<ITicket, "_id">[K],
  ) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (ticket?._id) {
      const res = await ticketApiService.update(ticket._id, formData);
      if (res.success && res.data) onSave(res.data, true);
    } else {
      const res = await ticketApiService.create(formData);
      if (res.success && res.data) onSave(res.data, false);
    }
  }

  async function handleCardDelete() {
    if (!ticket?._id || !confirm("Delete this ticket?")) return;
    const res = await ticketApiService.delete(ticket._id);
    if (res.success) onDelete(ticket._id);
  }

  return { formData, updateField, handleSubmit, handleCardDelete };
}
