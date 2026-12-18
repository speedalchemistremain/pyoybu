// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { telegram } from "./telegram";

const { data, error } = await telegram("/setMyCommands", {
	body: {
		scope: { type: "all_private_chats" },
		commands: [
			{
				command: "events",
				description: "browse events based on your preferences",
			},
			{
				command: "me",
				description: "view your profile info",
			},
			{
				command: "clubs",
				description: "list every clubs on the campus",
			},
			{
				command: "departments",
				description: "list every departments on the campus",
			},
			{
				command: "subscriptions",
				description: "list all my future notification",
			},
			{
				command: "unsubscribe",
				description: "remove me from all future notification",
			},
		],
	},
});

console.log({ data, error });
