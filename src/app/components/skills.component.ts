import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  template: `
    <section class="skills-section">
      <h2>Skills</h2>
      <ul>
        <li>Python, TensorFlow, PyTorch, Scikit-learn</li>
        <li>Data Engineering, ETL, SQL, Pandas</li>
        <li>Cloud: AWS, GCP, Azure</li>
        <li>Docker, CI/CD, MLOps</li>
        <li>Deep Learning, NLP, Computer Vision</li>
      </ul>
    </section>
  `,
  styles: [`
    .skills-section {
      background: #fff;
      border-radius: 12px;
      padding: 2rem;
      margin-bottom: 2rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.04);
    }
    h2 { color: #3f51b5; }
    ul { list-style: disc inside; }
  `]
})
export class SkillsComponent {}