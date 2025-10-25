import { Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  template: `
    <section class="experience-section">
      <h2>Experience</h2>
      <ul>
        <li>
          <strong>Machine Learning Engineer</strong> – TechCorp (2022–Present)
          <br />
          Designed and deployed ML models for real-time analytics and automation.
        </li>
        <li>
          <strong>Data Scientist</strong> – DataWorks (2020–2022)
          <br />
          Built predictive models and data pipelines for business intelligence.
        </li>
      </ul>
    </section>
  `,
  styles: [`
    .experience-section {
      background: #fff;
      border-radius: 12px;
      padding: 2rem;
      margin-bottom: 2rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.04);
    }
    h2 { color: #3f51b5; }
    ul { list-style: disc inside; }
    strong { color: #222; }
  `]
})
export class ExperienceComponent {}