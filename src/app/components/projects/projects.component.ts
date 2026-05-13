import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {
  projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured online store with cart functionality, payment integration, and admin dashboard.',
      tags: ['Angular', 'Node.js', 'MongoDB'],
      icon: 'fas fa-shopping-cart'
    },
    {
      title: 'Task Management App',
      description: 'A productivity app with drag-and-drop interface, real-time updates, and team collaboration features.',
      tags: ['Angular', 'Firebase', 'RxJS'],
      icon: 'fas fa-tasks'
    },
    {
      title: 'Analytics Dashboard',
      description: 'Interactive data visualization dashboard with real-time charts and customizable widgets.',
      tags: ['Angular', 'D3.js', 'Express'],
      icon: 'fas fa-chart-line'
    },
    {
      title: 'Chat Application',
      description: 'Real-time messaging app with WebSocket support, file sharing, and end-to-end encryption.',
      tags: ['Angular', 'Socket.io', 'Node.js'],
      icon: 'fas fa-comments'
    },
    {
      title: 'Portfolio Website',
      description: 'A modern, responsive portfolio website built with Angular showcasing skills and projects.',
      tags: ['Angular', 'SCSS', 'TypeScript'],
      icon: 'fas fa-laptop-code'
    },
    {
      title: 'Weather App',
      description: 'A weather forecasting application with location-based updates and beautiful visualizations.',
      tags: ['Angular', 'OpenWeather API', 'SCSS'],
      icon: 'fas fa-cloud-sun'
    }
  ];
}