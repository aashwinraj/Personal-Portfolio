import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  template: `
    <section class="about-section">
      <h2>About Me</h2>
      <p>
        I am a passionate Machine Learning Engineer with a strong background in building scalable ML solutions, data pipelines, and deploying models to production. I enjoy solving real-world problems using data and AI.
      </p>
    </section>
  `,
  styles: [`
    .about-section {
      background: #fff;
      border-radius: 12px;
      padding: 2rem;
      margin-bottom: 2rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.04);
    }
    h2 { color: #3f51b5; }
  `]
})
export class AboutComponent {}