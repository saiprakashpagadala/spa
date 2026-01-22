import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
cards = [
  {
    title: 'Fast Development',
    description: 'Build scalable Angular applications faster with reusable components.'
  },
  {
    title: 'Responsive Design',
    description: 'Pixel-perfect UI across mobile, tablet, and desktop devices.'
  },
  {
    title: 'Secure Architecture',
    description: 'Follow industry-grade security and best practices.'
  },
  {
    title: 'Modern UI',
    description: 'Elegant design with smooth animations and clean layouts.'
  },
  {
    title: 'High Performance',
    description: 'Optimized rendering and efficient state management.'
  },
  {
    title: 'Scalable',
    description: 'Architecture that grows with your business needs.'
  }
];

}
