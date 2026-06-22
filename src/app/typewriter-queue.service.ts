import {Injectable} from '@angular/core';

interface QueueEntry {
  el: HTMLElement;
  start: () => Promise<void>;
  visible: boolean;
  started: boolean;
}

@Injectable({providedIn: 'root'})
export class TypewriterQueueService {
  private readonly entries: QueueEntry[] = [];
  private typing = false;

  register(el: HTMLElement, start: () => Promise<void>): QueueEntry {
    const entry: QueueEntry = {el, start, visible: false, started: false};
    this.entries.push(entry);
    return entry;
  }

  markVisible(entry: QueueEntry): void {
    entry.visible = true;
    this.advance();
  }

  private advance(): void {
    if (this.typing) {
      return;
    }

    const sorted = [...this.entries].sort((a, b) => this.compareDocumentOrder(a.el, b.el));
    const nextIndex = sorted.findIndex((entry) => !entry.started);
    const next = sorted[nextIndex];
    if (!next || !next.visible) {
      return;
    }

    next.started = true;
    this.typing = true;
    const previous = sorted[nextIndex - 1];
    const pauseMs = previous ? this.gapPause(previous.el, next.el) : 0;

    setTimeout(() => {
      next.start().then(() => {
        this.typing = false;
        this.advance();
      });
    }, pauseMs);
  }

  private compareDocumentOrder(a: HTMLElement, b: HTMLElement): number {
    if (a === b) {
      return 0;
    }
    const position = a.compareDocumentPosition(b);
    if (position & Node.DOCUMENT_POSITION_FOLLOWING) {
      return -1;
    }
    if (position & Node.DOCUMENT_POSITION_PRECEDING) {
      return 1;
    }
    return 0;
  }

  private gapPause(previousEl: HTMLElement, nextEl: HTMLElement): number {
    const previousRect = previousEl.getBoundingClientRect();
    const nextRect = nextEl.getBoundingClientRect();
    const gap = Math.max(0, nextRect.top - previousRect.bottom);
    return Math.min(3000, 500 + gap * 8);
  }
}
