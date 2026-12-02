import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import caseStudies from '../case-study/case-studies.json';
import { mlModelBackdoorProject, trafficCaseStudySlug, trafficDemoUrl } from './featured-projects';

const trafficCaseStudy = caseStudies[trafficCaseStudySlug];

interface Project {
  title: string;
  tools: string[];
  description: string;
  github?: string;
  externalLink?: string;
  caseStudyPath?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [NgFor, NgIf, RouterLink],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {
  constructor(private titleService: Title) {
    this.titleService.setTitle('Projects');
  }
  readonly projects: Project[] = [
    {
      title: trafficCaseStudy.title,
      tools: ["scikit-learn", "TensorFlow/Keras", "Streamlit"],
      github: "https://github.com/kabujudom/traffic-anomaly-detection-system",
      externalLink: trafficDemoUrl,
      caseStudyPath: '/projects/' + trafficCaseStudySlug,
      description: "An end-to-end machine learning pipeline for detecting anomalies in urban traffic flow. It compares <strong>statistical, traditional machine learning, and deep learning approaches</strong> across feature sets and global versus local model scopes.",
    },
    {
      ...mlModelBackdoorProject,
      tools: ["PyTorch", "Gradio", "Hugging Face Spaces"],
      description: "A data-centric AI security demo showing how unverified training data can compromise a custom CNN trained on <strong>CIFAR-10</strong>. The Hugging Face Spaces demo uses <strong>GradCAM</strong> to visualize the attack.",
    },
    {
      title: "TSAD Benchmark Suite",
      tools: ["Docker", "MLflow", "TensorFlow/Keras", "scikit-learn"],
      github: "https://github.com/kabujudom/tsad-benchmark",
      description: "A framework for comparing time-series anomaly detectors. It uses Docker for repeatable runs and MLflow to track and compare experiment results.",
    },
    {
      title: "Payment Transactions App",
      tools: ["Java", "Kotlin", "Spring Boot", "PostgreSQL", "Angular"],
      github: "https://github.com/kabujudom/payment-transactions-app",
      description: "I built the backend of this payments simulator in Java and Kotlin with Spring Boot and PostgreSQL. It uses JWT-based authentication and an onion architecture to separate business logic from infrastructure. The Angular and TypeScript frontend lets users view and add simulated transactions.",
    },
    {
      title: "Quantum Binary Classification",
      tools: ["Qiskit", "scikit-learn"],
      github: "https://github.com/kabujudom/quantum-binary-classification",
      description: "I compared classical support vector machines in scikit-learn with quantum support vector machines in Qiskit on binary classification tasks, measuring accuracy, precision, and F1 score.",
    },
  ];
}
