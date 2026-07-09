"use client";

import KanbanColumn from "@/src/components/KanbanColumn";
import TicketModal from "@/src/components/TicketModal";
import { TICKET_STATUS } from "@/src/constant";
import { useKanbanBoard } from "@/src/hooks/useKanbanBoard";

export default function KanbanPage() {
  const {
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
  } = useKanbanBoard();

  if (loading)
    return (
      <div className="p-8 text-center text-gray-400">Loading board...</div>
    );

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Project Board</h1>
        <button
          onClick={() => openModal()}
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded font-medium text-sm transition"
        >
          + Add Ticket
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
        {Object.values(TICKET_STATUS).map((column) => (
          <KanbanColumn
            key={column.key}
            column={column}
            tickets={tickets.filter((t) => t.status === column.key)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => handleDrop(e, column.key)}
            onDragStart={handleDragStart}
            onCardClick={openModal}
          />
        ))}
      </div>

      {isOpen && (
        <TicketModal
          ticket={editingTicket}
          onClose={closeModal}
          onSave={handleSave}
          onDelete={handleDeleteState}
        />
      )}
    </div>
  );
}
