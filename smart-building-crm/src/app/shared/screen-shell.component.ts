import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-screen-shell',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="card screen-shell">
      <div class="screen-shell__header">
        <h2>{{ title }}</h2>
        <button class="btn btn-secondary" type="button">{{ actionLabel }}</button>
      </div>

      <div class="kpi-grid" *ngIf="stats.length">
        <article class="kpi" *ngFor="let stat of stats">
          <p>{{ stat.label }}</p>
          <h3>{{ stat.value }}</h3>
        </article>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th *ngFor="let col of columns">{{ col }}</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let row of rows">
              <td *ngFor="let cell of row">{{ cell }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `
})
export class ScreenShellComponent {
  @Input({ required: true }) title = '';
  @Input() actionLabel = 'Add';
  @Input() columns: string[] = [];
  @Input() rows: string[][] = [];
  @Input() stats: Array<{ label: string; value: string }> = [];
}
