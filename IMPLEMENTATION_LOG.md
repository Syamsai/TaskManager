# Implementation Learning Journal

This journal records the development of a beginner-friendly task management
application. Each step is planned before implementation and updated afterward.

## Progress checklist

- [x] Step 1: Project overview, prerequisites and architecture
- [x] Step 2: Project folder and frontend/backend directory structure
- [x] Step 3: Python virtual environment and backend dependencies
- [x] Step 4: Basic FastAPI application
- [x] Step 5: FastAPI routes and HTTP methods
- [x] Step 6: SQLite database connection with SQLAlchemy
- [x] Step 7: Task database model
- [x] Step 8: Pydantic request and response schemas
- [x] Step 9: Create and read APIs
- [x] Step 10: Update and delete APIs
- [x] Step 11: Test backend APIs with Swagger UI
- [x] Step 12: React application with Vite and TypeScript
- [x] Step 13: React UI and reusable components
- [x] Step 14: Axios integration with FastAPI
- [x] Step 15: Frontend CRUD functionality
- [x] Step 16: Filtering, status updates and task statistics
- [x] Step 17: Loading states, validation and error handling
- [x] Step 18: Test the complete application
- [x] Step 19: README setup and execution instructions
- [x] Step 20: Architecture walkthrough and interview preparation

## Step-by-step journal

### Step 1: Project overview, prerequisites and architecture

**Objective:** Plan the task management application before writing code.

**Why:** Understanding the layers and their responsibilities makes the Python
backend easier to relate to a familiar React and TypeScript frontend.

**Files created/modified:**
- `IMPLEMENTATION_LOG.md` (created and maintained throughout this step).

**Concepts learned:**

- **React and TypeScript:** React displays the interface, while TypeScript checks
  the shapes of frontend data during development. Vite runs the frontend
  development server and builds the app.
- **HTTP and REST:** The browser sends requests such as `GET`, `POST`, `PUT` or
  `PATCH`, and `DELETE` to URLs representing tasks. The server responds with a
  status code and usually JSON, which is familiar from JavaScript APIs.
- **FastAPI:** A Python web framework that matches HTTP requests to Python
  functions called *route handlers*. It also generates interactive documentation.
- **Pydantic:** Defines and validates incoming and outgoing data. A Pydantic
  schema is similar to a TypeScript interface, but it can also validate data
  at runtime; TypeScript interfaces alone disappear when code runs.
- **SQLAlchemy:** An object-relational mapper (ORM). It maps Python classes and
  objects to database tables and rows so we can work with a database using Python.
- **SQLite:** A small database stored in a local file; it does not require a
  separate database server. Data persists after the API process stops.
- **Python virtual environment:** An isolated Python interpreter environment for
  this project and its dependencies, similar in purpose to project-specific
  `node_modules`. We will create one in Step 3, not now.
- **CORS:** Browser rules controlling whether a frontend served from one origin
  can make requests to a backend at another origin. FastAPI will explicitly allow
  the local Vite origin during development.

**Implementation:** Documented the following plan; no application code,
directories, environments, or dependencies were created in this step.

#### Architecture

```text
Browser: React + TypeScript
          |
          | Axios sends HTTP requests and receives JSON
          v
FastAPI routes -> Pydantic validates request and response data
          |
          v
SQLAlchemy models and database session
          |
          v
SQLite database file on the backend
```

For example, creating a task starts with a React form. Axios sends its data as
JSON to FastAPI. Pydantic checks the fields, the route uses a SQLAlchemy session
to save a model to SQLite, and FastAPI returns the saved task as JSON. React
updates the display. The backend remains responsible for validating requests
even if the frontend also validates the form.

The planned task fields are `id`, `title`, `description`, `status`, `priority`,
`due_date`, and `created_at`. The exact allowed values, optional fields, and
date-handling rules will be documented when we define the schemas so the UI and
API agree. Statistics and filtering can initially be derived from the task data;
we will keep the approach simple and explain the final choice in the relevant
step.

#### Prerequisites

- Python 3, including `pip` and the `venv` module. We will verify the selected
  Python version against the backend packages before installing them.
- Node.js and npm. Use a Node.js release supported by the Vite version selected
  in Step 12; verify the exact requirement then.
- A terminal such as PowerShell, a browser, and an editor such as VS Code.
- Internet access when installing packages. SQLite is accessed through Python
  and SQLAlchemy; a separate SQLite server is unnecessary.

In PowerShell, you can check available versions with:

```powershell
py --version
py -m pip --version
node --version
npm --version
```

If the Windows Python launcher (`py`) is unavailable, try `python --version` and
`python -m pip --version`. These are optional checks for the reader, not commands
executed during this step. No particular version is assumed to be installed.

#### Proposed folder structure

The current workspace is the project root. Existing Python practice files will
remain untouched. Step 2 will create the two top-level application directories;
the files shown inside them are proposed for later steps, not created yet:

```text
python/                         project root (existing)
  IMPLEMENTATION_LOG.md         this learning journal
  README.md                     setup guide (Step 19)
  backend/
    app/
      main.py                   FastAPI app, routes, CORS
      database.py               SQLite engine and session
      models.py                 SQLAlchemy task model
      schemas.py                Pydantic request/response schemas
    requirements.txt            backend dependencies
    .venv/                      local Python environment, not source code
  frontend/
    src/
      components/               reusable UI components
      App.tsx                   application state and layout
      api.ts                    Axios API calls
      types.ts                  TypeScript task types
    package.json                frontend dependencies and scripts
```

This is a teaching-oriented starting point, not a rigid contract. Vite will
generate additional configuration files, and we will explain any necessary
changes as they are made. The database file and generated dependencies should
not be committed; repository ignore rules will be addressed when relevant.

#### Incremental plan

1. Establish this overview and architecture.
2. Create the frontend and backend directories without disturbing existing files.
3. Create a Python virtual environment and install backend dependencies.
4. Start a minimal FastAPI application.
5. Learn routes, HTTP methods, and responses.
6. Configure the SQLite engine and session lifecycle.
7. Define the SQLAlchemy task table.
8. Define Pydantic schemas and validation.
9. Implement task creation and retrieval.
10. Implement task updates and deletion.
11. Exercise the API with FastAPI's Swagger UI.
12. Scaffold the React, TypeScript, and Vite frontend.
13. Build the interface from reusable components.
14. Connect frontend requests to the API with Axios.
15. Complete frontend create, read, update, and delete flows.
16. Add status changes, filtering, and statistics.
17. Improve loading, validation, and error states.
18. Test the complete application, including persistence.
19. Write the setup and execution guide.
20. Review the architecture and prepare interview explanations.

Each step will be planned here first, implemented, verified, and then marked
complete. We will pause for verification before proceeding to the next step.

**Important code walkthrough:** No application code has been written yet. The
architecture diagram instead traces the responsibility of each planned layer.

**Commands:** Executed:

```powershell
Get-ChildItem -Force | Select-Object Name,Mode,Length
```

This listed the workspace contents so existing files would not be overwritten.
The journal itself was created and updated using the editor patch tool.

**Verification:** Open this journal and review the architecture, proposed
structure, checklist, and prerequisites. No installation or server is required
for this step. Optionally run the version-check commands above.

**Common mistakes:**
- Confusing a Pydantic schema with a SQLAlchemy database model: one describes
  API data and validation; the other maps persistent data to a database table.
- Assuming frontend validation replaces backend validation; clients can send
  requests without using the React form.
- Assuming SQLite needs a separate database server, or that a virtual
  environment is the database.
- Running npm commands in the backend directory or Python environment commands
  in the frontend directory once both exist.

**Issues encountered:** None. The workspace already contains unrelated Python
files; they were left unchanged.

**Status:** Completed.

### Step 2: Create the application directories

**Objective:** Create separate backend and frontend directories and protect generated files.

**Why:** Separating Python and JavaScript dependencies keeps commands and responsibilities clear.

**Files created/modified:** `backend/`, `frontend/`, `.gitignore`, this journal.

**Concepts learned:** `.gitignore` tells Git which generated files and secrets not to track; it does not delete or encrypt them.

**Implementation:** Created both directories and `.gitignore`; existing practice files were not touched.

**Important code walkthrough:** The ignore patterns will cover Python virtual environments, SQLite files, Node dependencies and build output.

**Commands:** `New-Item -ItemType Directory -Path backend,frontend`; `py --version`; `py -m pip --version`; `node --version`; `npm --version`; `Get-Item backend,frontend,.gitignore`; `Get-Content .gitignore`.

**Verification:** Directory and ignore-file inspection passed. Python 3.12.6, pip 24.2, Node 24.20.0 and npm 11.19.0 were available.

**Common mistakes:** Committing a virtual environment, a local database, or an `.env` file.

**Issues encountered:** None.

**Status:** Completed.

### Step 3: Python environment and dependencies

**Objective:** Create an isolated backend environment and install dependencies.

**Why:** Project-specific packages avoid changing the global Python installation.

**Files created/modified:** `backend/requirements.txt`, `backend/.venv/`, this journal.

**Concepts learned:** `venv` isolates packages; `pip` installs them. Invoking `.venv\Scripts\python.exe` directly is equivalent to using the activated environment for that command, without relying on shell state between commands.

**Implementation:** Declared FastAPI, Uvicorn, SQLAlchemy, pytest and HTTPX; created and activated `.venv` and installed into it. Pydantic is installed as a FastAPI dependency.

**Important code walkthrough:** The dependency file records the packages needed to run and test the API.

**Commands:** `py -m venv backend\.venv`; `. .\backend\.venv\Scripts\Activate.ps1`; `python -m pip install -r backend\requirements.txt`; and `python -c "import sys, fastapi, uvicorn, sqlalchemy, pytest, httpx; print(sys.executable)"` in the same PowerShell session.

**Verification:** All imports succeeded and `sys.executable` pointed inside `backend\.venv`. Nothing was installed globally.

**Common mistakes:** Using global `pip` or assuming activation persists across separate terminals.

**Issues encountered:** None.

**Status:** Completed.

### Step 4: Basic FastAPI application

**Objective:** Start a minimal FastAPI server.

**Why:** A working server provides the foundation for routes and API documentation.

**Files created/modified:** `backend/app/__init__.py`, `backend/app/main.py`, this journal.

**Concepts learned:** A Python module is a `.py` file; `__init__.py` identifies the package. `app = FastAPI()` creates an application object, similar to instantiating an Express application.

**Implementation:** Created the FastAPI application and started it with Uvicorn.

**Important code walkthrough:** Uvicorn imports the `app` object from `app.main`.

**Commands:** From `backend`, `.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 18765`; from another shell, `Invoke-RestMethod http://127.0.0.1:18765/openapi.json`. The temporary server was stopped afterward.

**Verification:** The live OpenAPI document returned the expected `Task Management API` title.

**Common mistakes:** Starting Uvicorn from the wrong directory or using the global interpreter.

**Issues encountered:** None.

**Status:** Completed.

### Step 5: Routes and HTTP methods

**Objective:** Add a simple health route and learn route decorators.

**Why:** Routes connect URLs and HTTP methods to Python functions.

**Files created/modified:** `backend/app/main.py`, `backend/tests/test_health.py`, `backend/requirements.txt`, this journal.

**Concepts learned:** A decorator such as `@app.get("/")` registers the following function as a GET handler. Python uses indentation rather than braces to define a function body; `def` declares a function and `return` sends its result back.

**Implementation:** Added a root GET route returning a JSON health response and a focused test.

**Important code walkthrough:** FastAPI converts a returned Python dictionary to JSON.

**Commands:** From `backend`, `.venv\Scripts\python.exe -m pytest -q tests\test_health.py`; inspected `starlette\testclient.py` and installed the updated requirement with `backend\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt`; reran the test.

**Verification:** The test passed with HTTP 200 and the expected JSON, without warnings after the dependency change.

**Common mistakes:** Calling a route with the wrong HTTP method or indenting the function body incorrectly.

**Issues encountered:** The initially installed Starlette warned that its HTTPX TestClient integration is deprecated. Its installed source recommends `httpx2`; the requirements file was updated and installed in `.venv`. The original `httpx` remains harmlessly installed in this existing environment but is no longer a direct requirement.

**Status:** Completed.

### Step 6: SQLite connection and sessions

**Objective:** Configure SQLAlchemy to connect to a local SQLite database.

**Why:** Routes need a predictable database connection and a session that closes after each request.

**Files created/modified:** `backend/app/database.py`, `backend/tests/test_database.py`, this journal.

**Concepts learned:** An engine manages database connections; a session represents a unit of database work. `yield` supplies a session to FastAPI and `finally` closes it even when a request fails. `Path(__file__)` locates the database independently of the shell's working directory.

**Implementation:** Added the SQLite engine, session factory, declarative base, and session dependency. The database is located at `backend/tasks.db` and ignored by Git.

**Important code walkthrough:** SQLite's `check_same_thread=False` permits FastAPI to use sessions across its request-handling threads; each request still receives its own session.

**Commands:** From `backend`, `.venv\Scripts\python.exe -m pytest -q tests\test_database.py`.

**Verification:** The test executed `SELECT 1` through the session dependency and closed the generator: 1 passed.

**Common mistakes:** Sharing a session globally or constructing a relative database path that changes with the working directory.

**Issues encountered:** None.

**Status:** Completed.

### Step 7: Task database model

**Objective:** Define the task table with SQLAlchemy.

**Why:** The ORM needs a mapping between Python attributes and database columns.

**Files created/modified:** `backend/app/models.py`, `backend/tests/test_model.py`, this journal.

**Concepts learned:** A class defines a reusable shape; inheriting from `Base` registers it with SQLAlchemy. `Mapped` and `mapped_column` describe typed table fields. `None` represents an absent value, like JavaScript's `null`.

**Implementation:** Defined all requested fields, defaults, and nullable description and due date.

**Important code walkthrough:** `id` is the primary key, `date` stores a calendar date, and `created_at` is generated in UTC. Status and priority are stored as readable strings.

**Commands:** From `backend`, `.venv\Scripts\python.exe -m pytest -q tests\test_model.py`.

**Verification:** In-memory insertion and retrieval passed, including defaults and timestamps.

**Common mistakes:** Confusing `date` with a datetime or reusing one fixed timestamp for every row.

**Issues encountered:** None.

**Status:** Completed.

### Step 8: Pydantic schemas and validation

**Objective:** Define and validate task input and output.

**Why:** HTTP data comes from untrusted clients and needs a clear contract.

**Files created/modified:** `backend/app/schemas.py`, `backend/tests/test_schemas.py`, this journal.

**Concepts learned:** Pydantic models use Python type annotations at runtime. `Literal` restricts values; `| None` means optional; a validator can normalize data. `from_attributes` reads values from ORM objects.

**Implementation:** Added create and response schemas. Titles are trimmed and limited to 200 characters; descriptions are optional and limited to 5,000. Status is `pending` or `completed`, priority is `low`, `medium`, or `high`, and due dates are optional calendar dates.

**Important code walkthrough:** Whitespace-only titles are rejected; SQLite stores timezone information without an offset, so returned creation times will be interpreted as UTC.

**Commands:** From `backend`, `.venv\Scripts\python.exe -m pytest -q tests\test_schemas.py`.

**Verification:** Five tests passed, including valid input and invalid titles, statuses, priorities and dates.

**Common mistakes:** Treating Python type hints alone as runtime validation or accepting an empty title.

**Issues encountered:** None.

**Status:** Completed.

### Step 9: Create and read APIs

**Objective:** Create tasks and retrieve one or all tasks.

**Why:** These endpoints form the first usable slice of the application.

**Files created/modified:** `backend/app/main.py`, `backend/tests/conftest.py`, `backend/tests/test_tasks.py`, this journal.

**Concepts learned:** FastAPI dependency injection supplies a separate database session per request. A context manager around application lifespan creates tables at startup. `HTTPException` returns an explicit HTTP error.

**Implementation:** Initialized the table on application startup and added POST `/tasks`, GET `/tasks`, and GET `/tasks/{id}`.

**Important code walkthrough:** POST validates JSON and commits a row; GET returns schema-shaped JSON; a missing task returns 404.

**Commands:** From `backend`, `.venv\Scripts\python.exe -m pytest -q tests\test_tasks.py`.

**Verification:** Two API tests passed using an isolated in-memory SQLite database, covering creation, list, detail, invalid title and 404.

**Common mistakes:** Forgetting to commit, returning a success code for a missing task, or testing against real user data.

**Issues encountered:** None.

**Status:** Completed.

### Step 10: Update and delete APIs

**Objective:** Complete the task CRUD endpoints.

**Why:** Users need to edit and remove existing tasks, including changing status.

**Files created/modified:** `backend/app/main.py`, `backend/tests/test_tasks.py`, this journal.

**Concepts learned:** PUT replaces the editable representation; DELETE removes a resource. A 204 response has no body. A Python `for` loop and `setattr` apply the validated fields to the ORM object.

**Implementation:** Added PUT and DELETE routes using the existing lookup and validation.

**Important code walkthrough:** Updates preserve server-generated ID and creation time; missing IDs produce 404.

**Commands:** From `backend`, `.venv\Scripts\python.exe -m pytest -q tests\test_tasks.py`.

**Verification:** All three API tests passed; the new test covers replacement, completion, timestamp preservation, deletion, invalid input and missing IDs.

**Common mistakes:** Sending a partial object to a full-replacement PUT or returning JSON with a 204 response.

**Issues encountered:** None.

**Status:** Completed.

### Step 11: Inspect and exercise the API documentation

**Objective:** Verify Swagger UI and the generated API contract.

**Why:** Interactive docs make it easier to explore and manually test the API.

**Files created/modified:** This journal.

**Concepts learned:** FastAPI generates an OpenAPI JSON specification from routes and schemas; Swagger UI renders that specification.

**Implementation:** Ran Uvicorn, opened Swagger UI in a browser, executed its GET `/tasks` operation, and exercised CRUD through HTTP. The temporary task was deleted afterward.

**Important code walkthrough:** The OpenAPI document describes endpoint methods, response codes, and validation schemas automatically.

**Commands:** From `backend`, `.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 18765`; PowerShell `Invoke-RestMethod` for `/openapi.json` and task CRUD; `Invoke-WebRequest http://127.0.0.1:18765/docs -UseBasicParsing`. The server was stopped afterward.

**Verification:** Swagger rendered the operation list and its interactive GET returned HTTP 200. Live create, read, update and delete requests succeeded; the OpenAPI and Swagger HTML were present.

**Common mistakes:** Confusing the `/docs` user interface with the `/openapi.json` specification, or leaving sample tasks behind.

**Issues encountered:** Windows PowerShell's `Invoke-WebRequest` initially attempted interactive HTML parsing; using `-UseBasicParsing` resolved it. A browser element reference also became stale; selecting the operation by its stable Swagger ID worked.

**Status:** Completed.

### Step 12: Scaffold React with Vite and TypeScript

**Objective:** Create and build a React TypeScript frontend.

**Why:** Vite provides a simple development server and production build.

**Files created/modified:** Vite-generated files under `frontend/`, `frontend/node_modules/`, this journal.

**Concepts learned:** `package.json` lists dependencies and scripts; `package-lock.json` records the dependency tree. Vite compiles TypeScript and bundles browser assets.

**Implementation:** Scaffolded the official React TypeScript template and installed npm dependencies locally.

**Important code walkthrough:** The template's entry point mounts React into the HTML document.

**Commands:** `npm create vite@latest frontend -- --template react-ts` failed; retried with `npm create vite@latest frontend --registry=https://registry.npmjs.org/ -- --template react-ts`. From `frontend`, ran `npm install --registry=https://registry.npmjs.org/` and `npm run build`.

**Verification:** The initial TypeScript and Vite production build succeeded. npm reported zero vulnerabilities.

**Common mistakes:** Running frontend npm commands from the backend directory or committing `node_modules`.

**Issues encountered:** The configured npm registry returned HTTP 401. Explicitly selecting the public npm registry for package installation succeeded without changing or exposing user configuration. npm also warned about unrelated user configuration keys.

**Status:** Completed.

### Step 13: Reusable React interface

**Objective:** Build a responsive task form and task list.

**Why:** Small components keep the presentation understandable and reusable.

**Files created/modified:** `frontend/src/App.tsx`, `frontend/src/App.css`, `frontend/src/index.css`, `frontend/src/types.ts`, `frontend/src/components/TaskForm.tsx`, `frontend/src/components/TaskList.tsx`, this journal.

**Concepts learned:** Props pass data and callbacks to components; `useState` keeps form inputs controlled. TypeScript interfaces describe the task data exchanged with the API.

**Implementation:** Added typed task data, a controlled form, reusable task list and responsive layout with a clearly labelled temporary local preview.

**Important code walkthrough:** The form converts input strings to a task payload; the list exposes buttons for detail, completion, editing and deletion.

**Commands:** From `frontend`, `npm run build` and `npm run lint`.

**Verification:** TypeScript, Vite build and lint all passed.

**Common mistakes:** Mutating React state directly or nesting interactive buttons.

**Issues encountered:** None.

**Status:** Completed.

### Step 14: Connect React and FastAPI with Axios

**Objective:** Load real tasks from the API.

**Why:** The browser and backend need a clear HTTP integration rather than local preview data.

**Files created/modified:** `frontend/package.json`, `frontend/package-lock.json`, `frontend/src/api.ts`, `frontend/src/App.tsx`, `backend/app/main.py`, `backend/tests/test_tasks.py`, this journal.

**Concepts learned:** Axios returns promises for HTTP requests. `useEffect` loads data after rendering; cleanup prevents an outdated request from updating the component. CORS allows the known local Vite origin.

**Implementation:** Configured an Axios client, fetched real tasks, and allowed the two local Vite origins.

**Important code walkthrough:** The API base URL defaults to `http://127.0.0.1:8000` and can be overridden with `VITE_API_URL`.

**Commands:** From `frontend`, `npm install --registry=https://registry.npmjs.org/`, `npm run build`, and `npm run dev -- --host 127.0.0.1 --port 5173 --strictPort`; from `backend`, `.venv\Scripts\python.exe -m pytest -q tests\test_tasks.py` and `.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000`.

**Verification:** Four backend tests passed including CORS preflight; the frontend built, and a real browser request to `/tasks` returned 200 with an empty list.

**Common mistakes:** Using `localhost` for one configured origin and `127.0.0.1` for the other without allowing both, or assuming CORS is authentication.

**Issues encountered:** None beyond the npm registry configuration noted in Step 12.

**Status:** Completed.

### Step 15: Frontend CRUD

**Objective:** Persist create, detail, update and delete actions through the API.

**Why:** Local preview changes are not durable and cannot be shared with the backend.

**Files created/modified:** `frontend/src/api.ts`, `frontend/src/App.tsx`, `frontend/src/components/TaskForm.tsx`, `frontend/src/components/TaskList.tsx`, this journal.

**Concepts learned:** Async functions use `await` to obtain API results; React state is updated only after the server confirms the operation. Full PUT requests send every editable field.

**Implementation:** Replaced temporary local actions with Axios requests and API-backed task details. Inputs are disabled during requests and delete requires confirmation.

**Important code walkthrough:** The form submits editable fields; task ID and creation time remain server-controlled. Deletion asks for confirmation.

**Commands:** From `frontend`, `npm run build` and `npm run lint`; exercised the running frontend using browser automation.

**Verification:** Build and lint passed. In a real browser, created a task, viewed its details, edited it, reloaded to confirm persistence, and deleted it. Error-state testing is expanded in Step 17.

**Common mistakes:** Treating a failed request as successful or overwriting a task with an incomplete PUT payload.

**Issues encountered:** Vite briefly reported a hot-reload error while the generated file was being replaced; a normal page reload after the completed edit loaded the app successfully. The browser test paused at the confirmation dialog and resumed after it was accepted.

**Status:** Completed.

### Step 16: Status, filtering and statistics

**Objective:** Make it easy to organize tasks by completion state.

**Why:** Users need to understand overall progress and focus on relevant tasks.

**Files created/modified:** `frontend/src/App.tsx`, `frontend/src/App.css`, `frontend/src/components/TaskStats.tsx`, this journal.

**Concepts learned:** Derived state is calculated from existing React state rather than duplicated. Filtering changes only the visible list; totals still count all tasks.

**Implementation:** Added a status filter and total/completed/pending counts using the existing status update API.

**Important code walkthrough:** Counts use array `filter`; the selected filter determines which tasks reach `TaskList`.

**Commands:** From `frontend`, `npm run build` and `npm run lint`; used browser automation and PowerShell `Invoke-RestMethod` to remove the two verification tasks.

**Verification:** Build and lint passed. Browser checks created two tasks, completed one, verified counts of 2/1/1, filtered the list, and reloaded to confirm persisted status. Both test tasks were removed.

**Common mistakes:** Computing overall statistics from the filtered list or changing only local state without persisting status.

**Issues encountered:** None.

**Status:** Completed.

### Step 17: Loading, validation and error handling

**Objective:** Make failures and invalid input understandable and recoverable.

**Why:** Network and validation errors must not look like successful empty results.

**Files created/modified:** `frontend/src/App.tsx`, `frontend/src/App.css`, `frontend/src/api.ts`, `frontend/src/components/TaskForm.tsx`, `frontend/src/App.test.tsx`, `frontend/index.html`, `frontend/package.json`, `frontend/package-lock.json`, this journal.

**Concepts learned:** A `try`/`catch` handles rejected promises; a loading state is different from an empty result. Frontend validation improves usability, while backend validation remains authoritative.

**Implementation:** Added whitespace validation, accessible field errors, loading and retry states, server/network error messages, and focused Vitest tests. The browser tab now has an application title.

**Important code walkthrough:** Preserve form values on failed writes, avoid showing misleading zero totals after a load error, and provide a retry action.

**Commands:** From `frontend`, `npm install --registry=https://registry.npmjs.org/`, `npm test`, `npm run build`, and `npm run lint`.

**Verification:** Three frontend tests passed, covering loading, load failure and retry, blank title, server error and retained input, creation, completion, filtering and statistics. Build and lint passed.

**Common mistakes:** Hiding request failures, clearing input after an unsuccessful save, or relying only on HTML `required` for whitespace-only titles.

**Issues encountered:** None beyond the npm registry configuration noted in Step 12.

**Status:** Completed.

### Step 18: Test the complete application

**Objective:** Verify frontend, backend, persistence, browser behavior and responsive layout together.

**Why:** Isolated component tests cannot prove the complete request and persistence flow.

**Files created/modified:** `backend/tests/test_health.py`, `backend/tests/test_database.py`, `backend/tests/test_persistence.py`, `frontend/src/App.tsx`, this journal.

**Concepts learned:** Integration tests exercise multiple layers together; a temporary SQLite file can prove persistence across application restarts without touching user data.

**Implementation:** Isolated the health and connection tests from the real database, added a temporary-file restart persistence test, and ensured status updates send only editable fields.

**Important code walkthrough:** Tests override the database dependency to use isolated databases; a separate test reopens the same temporary file.

**Commands:** From `backend`, `.venv\Scripts\python.exe -m pytest -q` and `.venv\Scripts\python.exe -m compileall -q app tests`; from `frontend`, `npm test`, `npm run build`, and `npm run lint`. Browser automation exercised the local app.

**Verification:** Backend: 13 tests passed and Python compilation succeeded. Frontend: 3 tests passed, build and lint succeeded. Browser checks covered blank titles, CRUD, detail, status/filter/statistics, reload persistence, simulated network failure/retry, and a narrow viewport without horizontal overflow. Test tasks were deleted.

**Common mistakes:** Testing against a real user database or assuming a successful build proves API integration.

**Issues encountered:** The Pylance syntax-check service was unavailable (transport error), so Python syntax was independently checked with `compileall` and the complete pytest suite. Pylance-specific diagnostics were not verified.

**Status:** Completed.

### Step 19: README and setup guide

**Objective:** Document how to install, run, test and use the application.

**Why:** A new developer should be able to reproduce the project without relying on chat history.

**Files created/modified:** `README.md`, this journal.

**Concepts learned:** Two development servers run in separate terminals; the frontend calls the API over HTTP. SQLite stores its data locally and the schema is initialized at API startup.

**Implementation:** Wrote Windows PowerShell setup, execution and test commands, URLs, the API contract, local database behavior and troubleshooting.

**Important code walkthrough:** The guide will explain where data is stored, how to configure the API URL, and where to find the journal.

**Commands:** From `frontend`, queried the installed Vite and Vitest Node requirements using `node -p`; ran `backend\.venv\Scripts\python.exe -m pip check`; used `Invoke-RestMethod` and `Invoke-WebRequest -UseBasicParsing` to inspect the running API and frontend. Installation, test, build and run commands had already been executed in Steps 3, 11, 12, 14 and 18.

**Verification:** The documented API methods matched OpenAPI, both development URLs responded, the database file existed, and pip reported no broken requirements. The README recommends the tested Node 24 version.

**Common mistakes:** Using the wrong working directory, forgetting the virtual environment, or expecting the frontend to start the backend.

**Issues encountered:** None.

**Status:** Completed.

### Step 20: Architecture walkthrough and interview preparation

**Objective:** Consolidate the complete request flow and Python concepts into a review reference.

**Why:** Understanding the responsibilities and tradeoffs is more valuable than copying code.

**Files created/modified:** This journal.

**Concepts learned:** Python syntax, FastAPI validation, SQLAlchemy sessions, HTTP behavior and React state fit together as follows.

**Implementation:** Added the architecture walkthrough and interview preparation below.

**Important code walkthrough:**

#### Follow a task from form to database

1. `TaskForm.tsx` keeps form values in React state, rejects a blank title, and
   sends a `TaskInput` to its `onSave` callback. Optional empty values become
   `null`, matching the API's nullable fields.
2. `App.tsx` calls `createTask` or `updateTask`. `api.ts` uses Axios to send
   JSON to the corresponding FastAPI URL. The UI updates only after success;
   failed saves leave the form available and show an error.
3. FastAPI matches the URL and method to a decorated function in `main.py`.
   It constructs `TaskCreate` from the request and validates the title, status,
   priority and dates. Invalid input receives HTTP 422 before the function runs.
4. `Depends(get_db)` supplies a SQLAlchemy session. The create route converts
   the schema to a dictionary with `model_dump()`, constructs the ORM `Task`,
   adds it, commits the transaction and refreshes it to obtain stored values.
5. SQLite keeps the row in `backend/tasks.db`. The `TaskRead` response schema
   reads ORM attributes, includes `id` and `created_at`, and supplies UTC
   timezone information when SQLite returns a naive datetime.
6. FastAPI sends JSON and HTTP 201. React adds the returned task to state.
   The list filter and statistics derive their results from the full state.
   On subsequent page loads, `GET /tasks` reads the persisted rows.

Updating uses a full `PUT`, preserving server-generated fields; status changes
send all editable values. Deleting uses `DELETE` and returns HTTP 204 with no
body. Missing tasks return 404. FastAPI's `/docs` is generated from the same
routes and schemas, not maintained separately.

#### Python concepts for a JavaScript/TypeScript developer

- **Modules and imports:** A `.py` file is a module. `from app.models import
  Task` imports a name, similar to a named ES module import. The
  `app/__init__.py` file identifies our application package.
- **Indentation and functions:** `def name(...):` defines a function; the
  indented block is its body. Unlike JavaScript, indentation is syntax, not
  just formatting. A colon starts blocks such as functions, `if`, `try` and
  `class`.
- **Classes and inheritance:** `class Task(Base)` inherits from the SQLAlchemy
  base class. Class attributes describe table columns. A `Task(...)` instance
  represents a row, not the table itself.
- **Annotations:** `title: str` and `list[TaskRead]` describe types. Python
  itself does not automatically validate annotations. FastAPI, Pydantic and
  SQLAlchemy interpret annotations for their own purposes.
- **Optional values and literals:** `str | None` means a string or `None`
  (roughly `string | null`); `Literal["pending", "completed"]` restricts
  permitted values in Pydantic. A default of `None` makes a schema field
  optional to provide.
- **Decorators:** `@app.post(...)` registers a function as a route; decorators
  are applied to the function defined immediately below them. Similarly,
  `@field_validator` registers Pydantic validation logic.
- **Generators and cleanup:** `get_db` creates a session, `yield`s it to
  FastAPI, and closes it in `finally`. A generator can pause and resume; it is
  not the same as JavaScript's `async`/`await`. Closing the session even when
  an exception occurs prevents leaked connections.
- **Async lifespan:** `async def` defines a coroutine; `@asynccontextmanager`
  turns the lifespan generator into an async context manager. Startup work
  runs before `yield`, while any future shutdown cleanup would run afterward.
  The ordinary database route functions are synchronous.
- **Exceptions:** `raise HTTPException(...)` is like `throw`, but FastAPI
  translates this particular exception into the specified HTTP response.
  Unhandled server errors are not disguised as successful responses.
- **Dictionaries and unpacking:** `model_dump()` returns a Python dictionary.
  `Task(**values)` unpacks its keys as named arguments, similar to passing an
  object as named fields, not quite the same syntax as JavaScript's spread.
- **Loop and attribute assignment:** `for field, value in ...items()` iterates
  over dictionary entries. `setattr(task, field, value)` assigns each validated
  editable field on the ORM instance.
- **Lambdas, timestamps and paths:** `lambda: datetime.now(timezone.utc)`
  creates a new timestamp when a row is inserted, not once at module import.
  `Path(__file__)` locates the backend regardless of the current terminal
  directory; the database URL uses an f-string (`f"..."`) for interpolation.
- **Sessions and transactions:** `add` stages a new object; `commit` writes
  the transaction; `refresh` reloads the object. Each request receives its own
  session, and the dependency closes it afterward.

#### Interview practice

1. **Why validate in both React and FastAPI?** React gives immediate feedback;
   the server must still validate because clients can bypass the UI.
2. **How is a schema different from a model?** Pydantic schemas define and
   validate API data; the SQLAlchemy model maps persistent fields to a table.
3. **What is dependency injection here?** FastAPI calls `get_db` and supplies
   the resulting session to a route, instead of the route creating and leaking
   a global session.
4. **Why a 201, 204, 404, or 422?** They distinguish creation, successful
   deletion without a body, a missing resource, and invalid input respectively.
5. **How does persistence work?** SQLite writes a local file, so a new session
   or process can read committed tasks. The restart test checks this with an
   isolated temporary database file.
6. **What is CORS?** A browser-enforced cross-origin access policy. Our server
   permits two local Vite origins; CORS is not authentication or authorization.
7. **Why derive the statistics?** The task list is the source of truth; derived
   totals avoid synchronizing duplicate counts. Filtering affects only the view.
8. **What is a limitation of `create_all`?** It creates missing tables but does
   not migrate an existing schema. A growing application needs a migration
   strategy and production security, which are outside this beginner project.

**Commands:** Inspected `backend/app/main.py`, `database.py`, `models.py`,
`schemas.py`, `frontend/src/api.ts`, and `App.tsx` using the file viewer.
Used PowerShell `Get-Content`, `[regex]::Matches`, and `Test-Path` to check the
journal's 20 sections and the walkthrough's file paths.

**Verification:** Compared the walkthrough with the actual implementation and
confirmed all 20 journal sections and referenced application files exist. The
passing tests and live browser checks are recorded in Step 18.

**Common mistakes:** Confusing Python type annotations with validation or assuming `create_all` performs database migrations.

**Issues encountered:** None. After Step 1, the user explicitly authorized
autonomous execution, replacing the original plan to pause after each step.

**Status:** Completed.
