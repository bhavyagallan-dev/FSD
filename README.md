# Full Stack Development Assignments

This repository contains three separate class assignments.

| Project folder | Assignment |
| --- | --- |
| `React-Task-Tracker` | React task tracker with priority sorting, status filters, completion controls, and productivity analytics |
| `Node-Note-Logger` | Node.js command-line note logger |
| `Express-Task-Manager` | Express.js in-memory task manager REST API |

## React Task Tracker

From the repository root:

```powershell
cd React-Task-Tracker
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build, run `npm run build` inside the same folder.

The application uses functional components and React hooks. Its reusable components are `TaskForm`, `TaskList`, `TaskItem`, and `Analytics`.

## Node Note Logger

From the repository root:

```powershell
cd Node-Note-Logger
node logger.js "Finish the assignment"
```

Each run appends the note and an ISO timestamp to `notes.txt` in that folder. Running without a message prints usage guidance and exits with an error status. No packages need to be installed.

For the Node assignment submission, upload only `Node-Note-Logger/logger.js`. Do not submit the generated `notes.txt` file.

## Express Task Manager

From the repository root:

```powershell
cd Express-Task-Manager
npm install
npm start
```

The API listens on `http://localhost:3000` by default. The `PORT` environment variable can override the port.

| Method | Route | Behavior |
| --- | --- | --- |
| GET | `/tasks` | Returns all tasks with status 200 |
| POST | `/tasks` | Accepts JSON containing a non-empty `title` and creates a task with status 201 |
| DELETE | `/tasks/:id` | Deletes a task by ID and returns status 204 |

A blank title or invalid ID returns status 400. Deleting an ID that does not exist returns status 404. Tasks are held in a JavaScript array and are cleared when the server restarts.

See `Express-Task-Manager/README.md` for example API requests.

## Submission files

- React: the `React-Task-Tracker` project folder, packaged as a ZIP if attaching files.
- Node: only `Node-Note-Logger/logger.js`.
- Express: the `Express-Task-Manager` project folder as a ZIP, or a repository link as allowed by the assignment.

Do not include `node_modules`, generated notes, or build output in submission archives.
