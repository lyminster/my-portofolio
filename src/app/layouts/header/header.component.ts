import { ChangeDetectionStrategy, Component, DestroyRef, HostListener, NgZone, afterNextRender, inject, signal } from '@angular/core';
import { animate } from 'motion';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'rg-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeaderComponent {
  readonly themeService = inject(ThemeService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly zone = inject(NgZone);
  readonly menuOpen = signal(false);
  readonly scrolled = signal(false);
  readonly activeSkill = signal('C# Backend');
  private readonly skills = ['C# Backend', 'Angular Frontend', 'Banking Systems', 'DevOps & Jenkins', 'Kubernetes', 'Full-Stack Architecture'];

  constructor() {
    afterNextRender(() => this.zone.runOutsideAngular(() => this.initializeSkillTicker()));
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 20);
  }

  toggleMenu(): void {
    this.menuOpen.update((value) => !value);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  private initializeSkillTicker(): void {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const skillElement = document.querySelector<HTMLElement>('[data-rotating-skill]');
    if (!skillElement) return;

    let index = 0;
    const interval = window.setInterval(async () => {
      await animate(skillElement, { opacity: [1, 0], y: [0, -8] }, { duration: 0.22, ease: 'easeIn' }).finished;
      index = (index + 1) % this.skills.length;
      this.zone.run(() => this.activeSkill.set(this.skills[index]));
      animate(skillElement, { opacity: [0, 1], y: [8, 0] }, { duration: 0.38, ease: [0.22, 1, 0.36, 1] });
    }, 2600);

    this.destroyRef.onDestroy(() => window.clearInterval(interval));
  }
}
