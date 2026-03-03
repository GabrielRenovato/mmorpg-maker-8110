import { Component, signal } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";

@Component({
	selector: "app-sidebar",
	standalone: true,
	imports: [RouterLink, RouterLinkActive],
	templateUrl: './_sidebar.html',
})
export default class SidebarComponent {
	readonly collapsed = signal(false);
	toggleCollapse() {
		this.collapsed.update((v) => !v);
	}
}
