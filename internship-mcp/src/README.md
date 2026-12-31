# Internship Application Tracker — MCP Server

An MCP server that enables AI assistants to interact with a Spring Boot internship tracking backend.

## Tech Stack

- Node.js and TypeScript
- Model Context Protocol SDK
- Zod
- Java and Spring Boot
- Spring Data JPA and H2 Database

## Available Tools

- `list_applications` — Retrieve all applications.
- `filter_by_status` — Filter applications by status.
- `create_application` — Create an application.
- `update_status` — Update application status.

## Architecture

MCP Client → MCP Server → Spring Boot REST API → H2 Database

## Setup

Start the Spring Boot backend on port 8080.

Install dependencies:

```bash
npm install
```

Launch MCP Inspector:

```bash
npx @modelcontextprotocol/inspector npx tsx src/index.ts
```

## Current Scope

Local STDIO transport with MCP Inspector testing. AI assistant integration and production authentication are future improvements.