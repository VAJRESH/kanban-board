export const TICKET_STATUS = {
  backlog: { key: "backlog", label: "Backlog" },
  todo: { key: "todo", label: "Todo" },
  inProgress: { key: "in-progress", label: "In Progress" },
  completed: { key: "completed", label: "Completed" },
} as const;

export const TICKET_STATUS_LIST = Object.values(TICKET_STATUS).map(
  (s) => s.key,
);
