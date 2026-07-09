import React from "react";
import { ITicket } from "../types/ticket";
import { useDragOver } from "../hooks/useDragOver";
import TicketCard from "./TicketCard";

interface KanbanColumnProps {
  column: { key: string; label: string };
  tickets: ITicket[];
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onDragStart: (e: React.DragEvent, id: string) => void;
  onCardClick: (ticket: ITicket) => void;
}

export default function KanbanColumn({
  column,
  tickets,
  onDragOver,
  onDrop,
  onDragStart,
  onCardClick,
}: KanbanColumnProps) {
  const { isDragOver, handleDragOver, handleDragLeave, handleDrop } =
    useDragOver(onDragOver, onDrop);

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`bg-gray-800 rounded-lg p-4 min-h-[500px] border flex flex-col gap-3 transition-colors ${
        isDragOver
          ? "border-dashed border-blue-500"
          : "border-solid border-gray-700"
      }`}
    >
      <div className="flex justify-between items-center mb-2">
        <h2 className="font-semibold text-gray-300">{column.label}</h2>
        <span className="bg-gray-700 text-xs px-2 py-0.5 rounded-full">
          {tickets.length}
        </span>
      </div>

      {tickets.map((ticket) => (
        <TicketCard
          key={ticket._id}
          ticket={ticket}
          onDragStart={(e) => onDragStart(e, ticket._id!)}
          onClick={() => onCardClick(ticket)}
        />
      ))}
    </div>
  );
}
