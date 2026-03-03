import { Component, inject } from "@angular/core";
import { Router } from "@angular/router";
import { Button } from "primeng/button";

@Component({
	selector: "app-index",
	standalone: true,
	imports: [Button],
	templateUrl: './_index.html',
})
export default class IndexPage {
	feature = signal<any>(null);

	["/dashboard"]: any = ""; // Auto-injected
	["/landing"]: any = ""; // Auto-injected
	private router = inject(Router);

	features = signal<Feature[]>([
		{
			id: 1,
			title: "Visual Map Editor",
			description:
				"Paint tiles and design vast worlds using our intuitive grid system. Define width, height, and tile size effortlessly.",
			icon: "pi-th-large",
		},
		{
			id: 2,
			title: "TypeScript Scripting",
			description:
				"Write powerful game logic using TypeScript. Full type safety and IntelliSense support for ActorTemplates and Quests.",
			icon: "pi-code",
		},
		{
			id: 3,
			title: "Asset Management",
			description:
				"Upload and manage Sprites and Audio files. Configure frame rates, dimensions, and types directly in the engine.",
			icon: "pi-images",
		},
		{
			id: 4,
			title: "Quest & Item System",
			description:
				"Create complex quests with multiple objectives. Define items, consumables, and rewards with a few clicks.",
			icon: "pi-list",
		},
	]);
}

interface Feature {
	id: number;
	title: string;
	description: string;
	icon: string;
}
