import { Directive, ElementRef, Input, OnDestroy, Renderer2, afterNextRender, inject } from '@angular/core';
import { animate, inView } from 'motion';

@Directive({
  selector: '[rgReveal]',
  standalone: true
})
export class RevealDirective implements OnDestroy {
  @Input() rgRevealDelay = 0;

  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly renderer = inject(Renderer2);
  private stopObserving?: () => void;
  private animation?: ReturnType<typeof animate>;

  constructor() {
    afterNextRender(() => this.initialize());
  }

  ngOnDestroy(): void {
    this.stopObserving?.();
    this.animation?.stop();
  }

  private initialize(): void {
    const element = this.elementRef.nativeElement;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.renderer.addClass(element, 'reveal-visible');
      return;
    }

    this.renderer.addClass(element, 'reveal');
    this.stopObserving = inView(
      element,
      () => {
        this.animation = animate(
          element,
          {
            opacity: [0, 1],
            y: [34, 0],
            scale: [0.985, 1],
            filter: ['blur(7px)', 'blur(0px)']
          },
          {
            duration: 0.72,
            delay: this.rgRevealDelay / 1000,
            ease: [0.22, 1, 0.36, 1]
          }
        );
        this.animation.finished.then(() => this.renderer.addClass(element, 'reveal-visible'));
      },
      { amount: 0.12, margin: '0px 0px -8% 0px' }
    );
  }
}
