import { ITicket, TicketStatus } from "@/types/ticket";
import { TICKET_STATUS } from "../constant";
import { useTicketForm } from "../hooks/useTicketForm";

interface TicketModalProps {
  ticket: ITicket | null;
  onClose: () => void;
  onSave: (savedTicket: ITicket, isEdit: boolean) => void;
  onDelete: (id: string) => void;
}

export default function TicketModal({
  ticket,
  onClose,
  onSave,
  onDelete,
}: TicketModalProps) {
  const { formData, updateField, handleSubmit, handleCardDelete } =
    useTicketForm({ ticket, onSave, onDelete });

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 border border-gray-700 rounded-lg max-w-md w-full p-6 flex flex-col gap-4"
      >
        <h3 className="text-lg font-semibold">
          {ticket ? "Edit Ticket" : "Create New Ticket"}
        </h3>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-400 font-medium">Title *</label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) => updateField("title", e.target.value)}
            className="bg-gray-700 border border-gray-600 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-400 font-medium">
            Description
          </label>
          <textarea
            value={formData.description}
            rows={3}
            onChange={(e) => updateField("description", e.target.value)}
            className="bg-gray-700 border border-gray-600 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500 resize-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-400 font-medium">
              Assignee
            </label>
            <input
              type="text"
              value={formData.assignee}
              onChange={(e) => updateField("assignee", e.target.value)}
              className="bg-gray-700 border border-gray-600 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-400 font-medium">
              Due Date
            </label>
            <input
              type="date"
              value={formData.dueDate}
              onChange={(e) => updateField("dueDate", e.target.value)}
              className="bg-gray-700 border border-gray-600 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500 [color-scheme:dark]"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-400 font-medium">Status</label>
          <select
            value={formData.status}
            onChange={(e) =>
              updateField("status", e.target.value as TicketStatus)
            }
            className="bg-gray-700 border border-gray-600 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
          >
            {Object.values(TICKET_STATUS).map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-between items-center mt-2 pt-4 border-t border-gray-700">
          {ticket && (
            <button
              type="button"
              onClick={handleCardDelete}
              className="bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white px-3 py-1.5 rounded text-sm transition font-medium"
            >
              Delete
            </button>
          )}
          <div className="flex gap-2 ml-auto">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-700 hover:bg-gray-600 px-4 py-1.5 rounded text-sm transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 px-4 py-1.5 rounded text-sm font-medium transition"
            >
              Save
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
