import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";

import SidebarComponent from "./components/sidebar.component";

@Component({
	selector: "app-root",
	standalone: true,
	imports: [RouterOutlet, SidebarComponent],
	template: `
    <div class="flex h-screen overflow-hidden">
      <app-sidebar></app-sidebar>
      <main class="flex-1 overflow-y-auto bg-surface-ground">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
})
export default class AppComponent {}
