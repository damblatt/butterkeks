import {AfterViewInit, Directive, ElementRef, OnDestroy, inject, input} from '@angular/core';
import {TypewriterQueueService} from '../typewriter-queue.service';
import {environment} from '../../environments/environment';

@Directive({
  selector: '[appTypewriter]',
})
export class TypewriterDirective implements AfterViewInit, OnDestroy {
  characterDelayMs = input(15, {alias: 'appTypewriterDelay'});
  pauseBeforeLastCharMs = input(0, {alias: 'appTypewriterPauseBeforeLast'});

  private readonly el: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly queue = inject(TypewriterQueueService);
  private observer?: IntersectionObserver;
  private queueEntry?: ReturnType<TypewriterQueueService['register']>;

  ngAfterViewInit(): void {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !environment.typewriter) {
      this.el.nativeElement.classList.add('tw-active');
      return;
    }

    this.queueEntry = this.queue.register(this.el.nativeElement, () => this.type());

    this.observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          this.queue.markVisible(this.queueEntry!);
          this.observer?.disconnect();
        }
      }
    }, {threshold: 0.2});
    this.observer.observe(this.el.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  private type(): Promise<void> {
    const host = this.el.nativeElement;
    host.classList.add('tw-active');

    const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
    const textNodes: Text[] = [];
    let node: Node | null;
    while ((node = walker.nextNode())) {
      textNodes.push(node as Text);
    }

    const baseDelay = this.characterDelayMs();
    const pauseBeforeLastCharMs = this.pauseBeforeLastCharMs();
    const totalChars = textNodes.reduce((sum, textNode) => sum + (textNode.textContent?.length ?? 0), 0);
    const charSpans: HTMLSpanElement[] = [];
    const charTimes: number[] = [];
    let elapsed = 0;
    let charCount = 0;

    for (const textNode of textNodes) {
      const fragment = document.createDocumentFragment();
      for (const char of textNode.textContent ?? '') {
        charCount++;
        if (pauseBeforeLastCharMs > 0 && charCount === totalChars) {
          elapsed += pauseBeforeLastCharMs;
        }

        const span = document.createElement('span');
        span.className = 'tw-char';
        span.style.animationDelay = `${elapsed}ms`;
        span.textContent = char;
        fragment.appendChild(span);
        charSpans.push(span);
        charTimes.push(elapsed);

        let charDelay = baseDelay * (0.6 + Math.random() * 0.8);
        if (/[.,!?]/.test(char)) {
          charDelay += baseDelay * (3 + Math.random() * 3);
        } else if (char === ' ') {
          charDelay += baseDelay * (1.5 + Math.random() * 2);
        }
        elapsed += charDelay;
      }
      textNode.replaceWith(fragment);
    }

    const cursor = document.createElement('span');
    cursor.className = 'tw-cursor';
    if (charSpans.length > 0) {
      charSpans[0].before(cursor);
    } else {
      host.appendChild(cursor);
    }

    charSpans.forEach((span, i) => {
      setTimeout(() => span.after(cursor), charTimes[i]);
    });

    return new Promise((resolve) => setTimeout(() => {
      cursor.remove();
      resolve();
    }, elapsed));
  }
}
