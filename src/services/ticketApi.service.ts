import handleFetch from ".";
import { ITicket } from "../types/ticket";

const BASE_URL = "/api/tickets";

export const ticketApiService = {
  getAll: () => handleFetch<ITicket[]>(BASE_URL),

  create: (ticketData: Omit<ITicket, "_id">) =>
    handleFetch<ITicket>(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ticketData),
    }),

  update: (id: string, updateData: Partial<ITicket>) =>
    handleFetch<ITicket>(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updateData),
    }),

  delete: (id: string) =>
    handleFetch<ITicket>(`${BASE_URL}/${id}`, {
      method: "DELETE",
    }),
};
