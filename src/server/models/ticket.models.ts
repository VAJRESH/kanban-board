import { TICKET_STATUS, TICKET_STATUS_LIST } from "@/src/constant";
import mongoose from "mongoose";

const TicketSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    assignee: String,
    dueDate: String,
    status: {
      type: String,
      enum: TICKET_STATUS_LIST,
      default: TICKET_STATUS.backlog.key,
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

const Ticket = mongoose.models.Ticket || mongoose.model("Ticket", TicketSchema);

export default Ticket;
