import { DOCUMENT } from '@angular/common';
import { Component, OnDestroy, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-case-study',
  imports: [RouterLink],
  template: `
    <main class="case-study">
      <a routerLink="/projects">All projects</a>
      <h1>{{ title }}</h1>
      <div [innerHTML]="article"></div>
    </main>
  `,
})
export class CaseStudyComponent implements OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly route = inject(ActivatedRoute);
  protected readonly title = this.route.snapshot.data['caseStudyTitle'];
  protected readonly article = this.route.snapshot.data['article'];

  ngOnDestroy(): void {
    // Metadata in a direct response belongs to this route alone.
    this.document.head.querySelectorAll('[data-case-study-metadata]').forEach(tag => tag.remove());
  }
}
