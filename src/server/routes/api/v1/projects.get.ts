import { defineEventHandler } from "h3";
import { prisma } from "@server/utils/prisma";

export default defineEventHandler(() => ({
	status: "ok",
	message: "API endpoint working",
}));
