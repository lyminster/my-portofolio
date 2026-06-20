import { Directive, ElementRef, Input, OnDestroy, Renderer2, afterNextRender, inject } from '@angular/core';

@Directive({
  selector: '[rgReveal]',
  standalone: true
})
export class RevealDirective implements OnDestroy {
  @Input() rgRevealDelay = 0;

  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly renderer = inject(Renderer2);
  private observer?: IntersectionObserver;

  constructor() {
    afterNextRender(() => this.initialize());
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  private initialize(): void {
    const element = this.elementRef.nativeElement;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.renderer.addClass(element, 'reveal-visible');
      return;
    }

    this.renderer.addClass(element, 'reveal');
    this.renderer.setStyle(element, '--reveal-delay', `${this.rgRevealDelay}ms`);

    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        this.renderer.addClass(element, 'reveal-visible');
        this.observer?.unobserve(element);
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    this.observer.observe(element);
  }
}
