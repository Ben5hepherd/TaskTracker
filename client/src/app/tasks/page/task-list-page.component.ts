import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { TaskStore } from '../../state/task.store';
import { TaskCardComponent } from '../card/task-card.component';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  standalone: true,
  selector: 'app-task-list-page',
  imports: [
    CommonModule,
    MatCardModule,
    TaskCardComponent,
    MatButtonModule,
    RouterModule,
    MatIconModule,
  ],
  templateUrl: './task-list-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class TaskListPageComponent {
  readonly store = inject(TaskStore);

  readonly tasks = this.store.tasks;
  readonly loading = this.store.loading;
}
