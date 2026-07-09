import { TICKET_STATUS } from "../constant";

export type TicketStatus =
  (typeof TICKET_STATUS)[keyof typeof TICKET_STATUS]["key"];

export interface ITicket {
  _id?: string;
  title: string;
  description: string;
  assignee: string;
  dueDate: string;
  status: TicketStatus;
  createdAt?: string;
  updatedAt?: string;
}
