# Kanban Board

Kanban Task App Live Project
Build Kanban-style swim lanes: backlog, to-do, in progress, completed.
Cards must support create, read, update, delete inside each ticket.
Ticket fields required: title, description, assignee, date picker, status.
Drag-and-drop between columns required; avoid using a ready-made Kanban library.
Optional backend/API or simple database if feasible within the hour.

Kanban board view with drag and drop funcitonality for tickets. Tickets can be created, updated and deleted.

Folder structure

/app - contains UI pages and api routes
/public - assets and files that needs to be served
/src - all the core codebase
--/components - created direct files as the comps are limited
--/hooks
--/services - api wrappers for frontend for organization
--/types - app wide types
--/server - all server side related code (separate folder for segregration and prevention of compilation issues in next caused by server files imports)

Tech Stack

- Next Js (v16)
- Mongodb

Key Decisions

- Used react state instead of libs like Zustand, Recoil as the data is minimal and does not require cross page references and other complexities.
- Used directly the api route generation of next js instead of some lib like next-connect as there was no need for middlewares, controller reuse, etc
