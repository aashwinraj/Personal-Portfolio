import { Component, HostListener } from '@angular/core';
import { trigger, transition, style, animate } from '@angular/animations';

import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'],
  standalone: true,
  imports: [CommonModule],
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [style({ opacity: 0 }), animate('200ms', style({ opacity: 1 }))]),
      transition(':leave', [animate('200ms', style({ opacity: 0 }))])
    ]),
    trigger('slideUpDown', [
      transition(':enter', [style({ transform: 'translateY(60px)', opacity: 0 }), animate('250ms cubic-bezier(.4,1.3,.6,1)', style({ transform: 'translateY(0)', opacity: 1 }))]),
      transition(':leave', [animate('200ms', style({ transform: 'translateY(60px)', opacity: 0 }))])
    ])
  ]
})
export class ProjectsComponent {
  projects = [
    {
      title: 'ML Image Classifier',
      description: 'A deep learning model that classifies images into 1000 categories.',
      images: [
        '/assets/project1-1.jpg',
        '/assets/project1-2.jpg',
        '/assets/project1-3.jpg'
      ]
    },
    {
      title: 'NLP Chatbot',
      description: 'Conversational AI chatbot for customer support.',
      images: [
        '/assets/project2-1.jpg',
        '/assets/project2-2.jpg'
      ]
    },
    {
      title: 'Recommendation System',
      description: 'Personalized product recommendations using collaborative filtering.',
      images: [
        '/assets/project3-1.jpg',
        '/assets/project3-2.jpg'
      ]
    },
    {
      title: 'Time Series Forecasting',
      description: 'Forecasting sales data using LSTM networks.',
      images: [
        '/assets/project4-1.jpg',
        '/assets/project4-2.jpg'
      ]
    }
  ];

  selectedProject: any = null;

  openModal(project: any) {
    this.selectedProject = project;
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    this.selectedProject = null;
    document.body.style.overflow = '';
  }

  @HostListener('document:keydown.escape', ['$event'])
  onEsc(event: any) {
    if (this.selectedProject) {
      this.closeModal();
    }
  }
}
