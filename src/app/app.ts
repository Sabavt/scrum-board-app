import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})

export class App implements OnInit, OnDestroy {
  protected readonly title = signal('scrum-board-app');

  private scrollTimer: ReturnType<typeof setTimeout> | null = null;

  private readonly onScroll = (): void => {
    document.documentElement.classList.add('is-scrolling');
    if (this.scrollTimer) {
      clearTimeout(this.scrollTimer);
    }
    this.scrollTimer = setTimeout(() => {
      document.documentElement.classList.remove('is-scrolling');
    }, 600);
  };

  ngOnInit(): void {
    window.addEventListener('scroll', this.onScroll, { passive: true });
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    if (this.scrollTimer) {
      clearTimeout(this.scrollTimer);
    }
    document.documentElement.classList.remove('is-scrolling');
  }
}
