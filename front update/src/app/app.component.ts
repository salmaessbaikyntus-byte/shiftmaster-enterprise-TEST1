import { Component, signal, effect, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgClass } from '@angular/common';

type Module = 'analytics' | 'reporting';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgClass, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  private readonly router = inject(Router);
  readonly activeModule = signal<Module>('analytics');
  readonly isDarkMode = signal(false);
  readonly isSidebarOpen = signal(true);

  constructor() {
    effect(() => {
      const dark = this.isDarkMode();
      if (dark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    });
    this.router.events.subscribe(() => {
      const url = this.router.url;
      if (url.includes('reporting')) this.activeModule.set('reporting');
      else this.activeModule.set('analytics');
    });
    if (this.router.url.includes('reporting')) this.activeModule.set('reporting');
  }

  setActiveModule(m: Module): void {
    this.activeModule.set(m);
  }

  toggleDarkMode(): void {
    this.isDarkMode.update((v) => !v);
  }

  toggleSidebar(): void {
    this.isSidebarOpen.update((v) => !v);
  }

  getPageTitle(): string {
    return this.activeModule() === 'analytics' ? 'Tour de Contrôle' : 'Centre Documentaire';
  }

  getMainTitle(): string {
    return this.activeModule() === 'analytics'
      ? 'Analytics & Performance'
      : 'Reporting & Audit RH';
  }

  getMainSubtitle(): string {
    return this.activeModule() === 'analytics'
      ? 'Surveillez la santé opérationnelle de vos plateaux en temps réel.'
      : "Générez et archivez vos documents réglementaires officiels.";
  }
}
