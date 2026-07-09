import React, { useEffect, useState } from "react";
import { ticketApiService } from "../services/ticketApi.service";
import { ITicket, TicketStatus } from "../types/ticket";

export function useKanbanBoard() {
  const [tickets, setTickets] = useState<ITicket[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [editingTicket, setEditingTicket] = useState<ITicket | null>(null);

  useEffect(() => {
    fetchTickets();
  }, []);

  async function fetchTickets() {
    setLoading(true);
    const res = await ticketApiService.getAll();
    if (res.success && res.data) setTickets(res.data);
    setLoading(false);
  }

  function handleDragStart(e: React.DragEvent, id: string) {
    e.dataTransfer.setData("text/plain", id);
  }

  async function handleDrop(e: React.DragEvent, targetStatus: TicketStatus) {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    if (!id) return;

    const originalTickets = [...tickets];
    setTickets((prev) =>
      prev.map((t) => (t._id === id ? { ...t, status: targetStatus } : t)),
    );

    const res = await ticketApiService.update(id, { status: targetStatus });
    if (!res.success) setTickets(originalTickets);
  }

  function openModal(ticket: ITicket | null = null) {
    setEditingTicket(ticket);
    setIsOpen(true);
  }

  function closeModal() {
    setIsOpen(false);
  }

  function handleSave(savedTicket: ITicket, isEdit: boolean) {
    if (isEdit) {
      setTickets((prev) =>
        prev.map((t) => (t._id === savedTicket._id ? savedTicket : t)),
      );
    } else {
      setTickets((prev) => [...prev, savedTicket]);
    }
    setIsOpen(false);
  }

  function handleDeleteState(id: string) {
    setTickets((prev) => prev.filter((t) => t._id !== id));
    setIsOpen(false);
  }

  return {
    tickets,
    loading,
    isOpen,
    editingTicket,
    handleDragStart,
    handleDrop,
    openModal,
    closeModal,
    handleSave,
    handleDeleteState,
  };
}
