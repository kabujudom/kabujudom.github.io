import { NgIf, NgTemplateOutlet } from '@angular/common';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatSidenavModule } from '@angular/material/sidenav';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgIf, NgTemplateOutlet, RouterLink, RouterLinkActive, RouterOutlet, MatSidenavModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  private static readonly THEME_KEY = 'theme';
  private readonly destroyRef = inject(DestroyRef);
  private readonly breakpointObserver = inject(BreakpointObserver);

  isMobile = this.breakpointObserver.isMatched(Breakpoints.Handset);
  isDarkMode = false;

  ngOnInit(): void {
    try {
      this.isDarkMode = localStorage.getItem(AppComponent.THEME_KEY) === 'dark';
    } catch {
      // The default still works when browser storage is unavailable.
    }
    this.applyTheme();

    this.breakpointObserver.observe(Breakpoints.Handset)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(({ matches }) => {
        this.isMobile = matches;
      });
  }

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
    this.applyTheme();
    try {
      localStorage.setItem(AppComponent.THEME_KEY, this.isDarkMode ? 'dark' : 'light');
    } catch {
      // The selected theme still applies to this page.
    }
  }

  private applyTheme(): void {
    document.body.classList.toggle('dark-theme', this.isDarkMode);
    document.body.classList.toggle('light-theme', !this.isDarkMode);
  }
}
