import React from "react";
import { ITicket } from "../types/ticket";

interface TicketCardProps {
  ticket: ITicket;
  onDragStart: (e: React.DragEvent) => void;
  onClick: () => void;
}

export default function TicketCard({
  ticket,
  onDragStart,
  onClick,
}: TicketCardProps) {
  return (
    <div
      draggable
      onDragStart={onDragStart}
      onClick={onClick}
      className="bg-gray-700 p-4 rounded-md shadow border border-gray-600 cursor-grab active:cursor-grabbing hover:border-gray-500 transition flex flex-col gap-2"
    >
      <h3 className="font-medium text-white break-words">{ticket.title}</h3>
      <p className="text-xs text-gray-400 line-clamp-2">{ticket.description}</p>
      <div className="flex justify-between items-center text-[11px] text-gray-400 pt-2 border-t border-gray-600 mt-1">
        <span className="bg-gray-800 px-2 py-0.5 rounded">
          🧑‍💻 {ticket.assignee || "Unassigned"}
        </span>
        <span>📅 {ticket.dueDate || "No date"}</span>
      </div>
    </div>
  );
}
