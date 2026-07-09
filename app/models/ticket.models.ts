import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: null },
    assignee: { type: String, default: null },
    date: { type: Date, default: null },
    status: { type: String, default: null },
    isActive: { type: Boolean, default: true },
    createdBy: { type: String, default: null },
    updatedBy: { type: String, default: null },
  },
  {
    timestamps: { createdAt: "createdAt", updatedAt: "updatedAt" },
  }
);

const AccountHead =
  mongoose.models.AccountHead || mongoose.model("AccountHead", ticketSchema);

export default AccountHead;
