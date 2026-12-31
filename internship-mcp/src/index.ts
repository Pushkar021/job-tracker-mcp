import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
    name: "internship-mcp",
    version: "1.0.0"
});


server.registerTool(
    "list_applications",
    {
        description: "Get all internship applications",
        inputSchema: {}
    },
    async () => {
        const response = await fetch(
            "https://super-enigma-xrgxwrpr9gqp2566-8080.app.github.dev/applications"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch applications");
        }

        const data = await response.json();

        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify(data)
                }
            ]
        };
    }
);

server.registerTool(
    "filter_by_status",
    {
        description: "Get internship applications by status",
        inputSchema: {
            status: z.enum([
                "APPLIED",
                "INTERVIEW",
                "OFFERED",
                "REJECTED"
            ])
        }
    },
    async ({ status }) => {
        const response = await fetch(
            "http://localhost:8080/applications"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch applications");
        }

        const data = await response.json();

        const filtered = data.filter(
            (app: { status: string }) => app.status === status
        );

        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify(filtered)
                }
            ]
        };
    }
);
server.registerTool(
    "create_application",
    {
        description: "Add a new internship application",
        inputSchema: {
            company: z.string().min(1),
            role: z.string().min(1)
        }
    },
    async ({ company, role }) => {
        const response = await fetch(
            "http://localhost:8080/applications",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ company, role })
            }
        );

        if (!response.ok) {
            throw new Error("Failed to create application");
        }

        const data = await response.json();

        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify(data)
                }
            ]
        };
    }
);
server.registerTool(
    "update_status",
    {
        description: "Update an internship application's status",
        inputSchema: {
            id: z.number().int().positive(),
            status: z.enum([
                "APPLIED",
                "INTERVIEW",
                "OFFERED",
                "REJECTED"
            ])
        }
    },
    async ({ id, status }) => {
        const response = await fetch(
            `http://localhost:8080/applications/${id}/status`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ status })
            }
        );

        if (!response.ok) {
            throw new Error("Failed to update status");
        }

        const data = await response.json();

        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify(data)
                }
            ]
        };
    }
);


async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
}

main();