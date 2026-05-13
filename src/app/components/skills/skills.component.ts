import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent {
  skillCategories = [
    {
      title: 'Frontend',
      icon: 'fas fa-code',
      skills: [
        { name: 'HTML5', icon: 'fab fa-html5' },
        { name: 'CSS3', icon: 'fab fa-css3-alt' },
        { name: 'JavaScript', icon: 'fab fa-js' },
        { name: 'Angular', icon: 'fab fa-angular' },
        { name: 'React', icon: 'fab fa-react' },
        { name: 'TypeScript', icon: 'fab fa-microsoft' }
      ]
    },
    {
      title: 'Backend',
      icon: 'fas fa-server',
      skills: [
        { name: 'Node.js', icon: 'fab fa-node-js' },
        { name: 'Python', icon: 'fab fa-python' },
        { name: 'Express', icon: 'fas fa-server' },
        { name: 'MongoDB', icon: 'fas fa-database' },
        { name: 'PostgreSQL', icon: 'fas fa-database' },
        { name: 'Firebase', icon: 'fas fa-fire' }
      ]
    },
    {
      title: 'Tools & Others',
      icon: 'fas fa-tools',
      skills: [
        { name: 'Git', icon: 'fab fa-git-alt' },
        { name: 'Docker', icon: 'fab fa-docker' },
        { name: 'AWS', icon: 'fab fa-aws' },
        { name: 'Figma', icon: 'fab fa-figma' },
        { name: 'VS Code', icon: 'fas fa-code' },
        { name: 'Terminal', icon: 'fas fa-terminal' }
      ]
    }
  ];
}