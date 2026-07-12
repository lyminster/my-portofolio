import { DestroyRef, Injectable, NgZone, afterNextRender, inject } from '@angular/core';
import { animate, scroll, stagger } from 'motion';

@Injectable({ providedIn: 'root' })
export class MotionService {
  private readonly destroyRef = inject(DestroyRef);
  private readonly zone = inject(NgZone);
  private readonly cleanupTasks: Array<() => void> = [];

  constructor() {
    afterNextRender(() => this.zone.runOutsideAngular(() => this.initialize()));
    this.destroyRef.onDestroy(() => this.cleanupTasks.splice(0).forEach((cleanup) => cleanup()));
  }

  private initialize(): void {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const heroItems = Array.from(document.querySelectorAll<HTMLElement>('[data-motion-hero]'));
    if (heroItems.length) {
      const heroAnimation = animate(
        heroItems,
        { opacity: [0, 1], y: [28, 0], filter: ['blur(6px)', 'blur(0px)'] },
        {
          duration: 0.8,
          delay: stagger(0.09, { startDelay: 0.08 }),
          ease: [0.22, 1, 0.36, 1]
        }
      );
      this.cleanupTasks.push(() => heroAnimation.stop());
    }

    const progress = document.querySelector<HTMLElement>('[data-motion-progress]');
    if (progress) {
      const progressAnimation = animate(progress, { scaleX: [0, 1] }, { ease: 'linear' });
      this.cleanupTasks.push(scroll(progressAnimation));
      this.cleanupTasks.push(() => progressAnimation.stop());
    }

    const portrait = document.querySelector<HTMLElement>('[data-motion-parallax]');
    if (portrait) {
      const portraitAnimation = animate(portrait, { y: [24, -24] }, { ease: 'linear' });
      this.cleanupTasks.push(
        scroll(portraitAnimation, {
          target: portrait,
          offset: ['start end', 'end start']
        })
      );
      this.cleanupTasks.push(() => portraitAnimation.stop());
    }

    const ambient = document.querySelector<HTMLElement>('[data-motion-ambient]');
    if (ambient) {
      const ambientAnimation = animate(
        ambient,
        { x: [-10, 14, -10], y: [8, -12, 8], scale: [0.96, 1.04, 0.96] },
        { duration: 9, repeat: Infinity, ease: 'easeInOut' }
      );
      this.cleanupTasks.push(() => ambientAnimation.stop());
    }

    this.initializePortraitTilt();
  }

  private initializePortraitTilt(): void {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const card = document.querySelector<HTMLElement>('[data-motion-tilt]');
    const glare = card?.querySelector<HTMLElement>('[data-motion-glare]');
    if (!card) return;

    let tiltAnimation: ReturnType<typeof animate> | undefined;

    const handlePointerMove = (event: PointerEvent): void => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      const rotateY = (x - 0.5) * 14;
      const rotateX = (0.5 - y) * 14;

      glare?.style.setProperty('--glare-x', `${x * 100}%`);
      glare?.style.setProperty('--glare-y', `${y * 100}%`);
      tiltAnimation?.stop();
      tiltAnimation = animate(
        card,
        { rotateX, rotateY, rotateZ: 1.5, scale: 1.025 },
        { duration: 0.22, ease: 'easeOut' }
      );
    };

    const resetTilt = (): void => {
      tiltAnimation?.stop();
      tiltAnimation = animate(
        card,
        { rotateX: 0, rotateY: 0, rotateZ: 1.5, scale: 1 },
        { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
      );
    };

    card.addEventListener('pointermove', handlePointerMove);
    card.addEventListener('pointerleave', resetTilt);
    this.cleanupTasks.push(() => {
      card.removeEventListener('pointermove', handlePointerMove);
      card.removeEventListener('pointerleave', resetTilt);
      tiltAnimation?.stop();
    });
  }
}
