import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { AboutComponent } from './components/about.component';
import { SkillsComponent } from './components/skills.component';
import { ProjectsComponent } from './components/projects.component';
import { ExperienceComponent } from './components/experience.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  imports: [CommonModule, RouterOutlet, AboutComponent, SkillsComponent, ProjectsComponent, ExperienceComponent]
})
export class App {
  protected readonly title = signal('ml-portfolio');

  // Sample projects array
  projects = [
    {
      title: 'ML Project 1',
      summary: 'A cool ML project.',
      description: 'Detailed description of ML Project 1.',
      tech: ['Python', 'TensorFlow'],
      thumbnail: '/assets/project1-thumb.jpg',
      images: ['/assets/project1-1.jpg', '/assets/project1-2.jpg']
    },
    {
      title: 'ML Project 2',
      summary: 'Another ML project.',
      description: 'Detailed description of ML Project 2.',
      tech: ['PyTorch', 'NLP'],
      thumbnail: '/assets/project2-thumb.jpg',
      images: ['/assets/project2-1.jpg', '/assets/project2-2.jpg']
    },
    {
      title: 'Vision AI Suite',
      summary: 'End-to-end computer vision toolkit.',
      description: 'A suite of tools for object detection, segmentation, and image enhancement using deep learning.',
      tech: ['Python', 'OpenCV', 'Keras'],
      thumbnail: '/assets/project3-thumb.jpg',
      images: ['/assets/project3-1.jpg', '/assets/project3-2.jpg']
    },
    {
      title: 'AutoML Platform',
      summary: 'Automated ML pipeline builder.',
      description: 'A platform to automate feature engineering, model selection, and hyperparameter tuning.',
      tech: ['Python', 'Scikit-Learn', 'Flask'],
      thumbnail: '/assets/project4-thumb.jpg',
      images: ['/assets/project4-1.jpg', '/assets/project4-2.jpg']
    }
  ];

  selectedProject: any = null;

  openModal(project: any) {
    this.selectedProject = project;
  }

  closeModal() {
    this.selectedProject = null;
  }

  onBackdropClick(event: MouseEvent) {
    if (event.target === event.currentTarget) {
      this.closeModal();
    }
  }
}
