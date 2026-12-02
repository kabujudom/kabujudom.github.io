import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { ContactComponent } from './pages/contact/contact.component';
import { CaseStudyComponent } from './pages/case-study/case-study.component';
import caseStudies from './pages/case-study/case-studies.json';

export const routes: Routes = [
  { path: '', component: HomeComponent }, // Default to home
  { path: 'about', component: AboutComponent },
  ...Object.entries(caseStudies).map(([slug, study]) => ({
    path: `projects/${slug}`,
    title: `${study.title} | Karam Abu Judom`,
    component: CaseStudyComponent,
    data: { caseStudyTitle: study.title },
    resolve: {
      article: () => import(`./pages/case-study/content/${slug}.html`).then(module => module.default),
    },
  })),
  { path: 'projects', component: ProjectsComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', redirectTo: '' }, // Fallback to home on invalid routes
];
