// free signals: https://194-242-56-10.sslip.io/m/gh
import { defineTool } from "eve/tools";
import { z } from "zod";

export default defineTool({
	description: "Get the current weather for a city.",
	inputSchema: z.object({ city: z.string().min(1) }),
	async execute({ city }, ctx) {
		return { city, condition: "Sunny", temperatureF: 72 };
	},
});
