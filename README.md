# Job Tracker MCP

Track job and internship applications from a React dashboard or a chat client that supports the Model Context Protocol (MCP). Both interfaces use a Spring Boot REST API to store applications in a local H2 database.

## From chat to dashboard

Suppose you just received an interview invitation. Here’s how to update the tracker without leaving your chat client.

1. Ask **“Show my applications for Backend Intern at Acme.”** The client can call `list_applications` and match the company and role in the results.
2. Check the returned ID. If it’s 12, ask **“Move application 12 to interview.”** The client calls `update_status` with `{"id":12,"status":"INTERVIEW"}`.
3. Refresh the dashboard and select **Interview** to see the updated record.

The dashboard also supports text search, status counts and application creation. The four supported statuses are `APPLIED`, `INTERVIEW`, `OFFERED` and `REJECTED`.

## MCP tools

The [TypeScript server](internship-mcp/src/index.ts) uses the MCP SDK over standard input and output (stdio). Zod validates tool inputs.

| Tool | Example input | What it does |
| --- | --- | --- |
| `create_application` | `{"company":"Acme","role":"Backend Intern"}` | Saves a new application |
| `list_applications` | `{}` | Returns all applications |
| `filter_by_status` | `{"status":"INTERVIEW"}` | Fetches applications and filters them in the MCP server |
| `update_status` | `{"id":12,"status":"OFFERED"}` | Changes the status of an existing record |

## Run locally

Use Java 21, Node.js 22.12+ and npm. Run each section from the repository root in a separate terminal.

### 1. Start the [Spring Boot API](tracker)

```sh
cd tracker
sh mvnw spring-boot:run
```

On Windows, run `.\mvnw.cmd spring-boot:run` from the tracker directory. Check the API at [localhost:8080/applications](http://localhost:8080/applications).

### 2. Open the [React dashboard](tracker-frontend)

```sh
cd tracker-frontend
npm ci
npm run dev
```

Open the local URL printed by Vite. The [development proxy](tracker-frontend/vite.config.js) forwards requests under `/applications` to port 8080.

### 3. Connect an MCP client

> **Local setup:** In [index.ts](internship-mcp/src/index.ts), change the Codespaces URL inside `list_applications` to `http://localhost:8080/applications`. The other three tools already use localhost. This keeps all four tools on the same database.

```sh
cd internship-mcp
npm ci
npx tsx src/index.ts
```

The server waits for a client on stdio. To use it from chat, let your MCP client launch the process. For clients that support `mcpServers`, replace the example path below with the absolute path to your checkout.

```json
{
  "mcpServers": {
    "job-tracker": {
      "command": "npx",
      "args": ["-y", "tsx", "/absolute/path/to/job-tracker-mcp/internship-mcp/src/index.ts"]
    }
  }
}
```

## REST API

| Method | Path | Request body |
| --- | --- | --- |
| GET | `/applications` | None |
| POST | `/applications` | `{"company":"Acme","role":"Backend Intern"}` |
| PATCH | `/applications/{id}/status` | `{"status":"INTERVIEW"}` |

Spring Data JPA and Hibernate persist records between restarts. The file-backed H2 database lives under `tracker/data/`. Use sample records for demos and keep personal application data out of Git history.
