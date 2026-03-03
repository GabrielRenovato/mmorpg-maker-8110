import { prisma } from "@server/utils/prisma";
import { defineEventHandler, readBody } from "h3";

export default defineEventHandler(async (event) => {
	try {
		const body = await readBody(event);
		const { name, description } = body;

		// Validate required fields based on Prisma Schema
		if (!name || typeof name !== "string") {
			return {
				statusCode: 400,
				message: "Project name is required and must be a string.",
			};
		}

		// Create the new project
		const newProject = await prisma.project.create({
			data: {
				name,
				description: description || null,
			},
		});

		return {
			success: true,
			data: newProject,
		};
	} catch (error: any) {
		// Handle potential Prisma errors (e.g., unique constraint violations)
		return {
			statusCode: 500,
			message: "Failed to create project",
			error: error.message,
		};
	}
});
