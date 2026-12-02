import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { mlModelBackdoorProject, trafficCaseStudySlug } from '../projects/featured-projects';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  readonly trafficCaseStudyLink = ['/projects', trafficCaseStudySlug];
  readonly mlModelBackdoor = mlModelBackdoorProject;

  constructor(private titleService: Title) {
    this.titleService.setTitle('Karam Abu Judom');
  }
}
