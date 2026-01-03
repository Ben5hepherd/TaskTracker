import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Task } from '../models/task.model';
import { TaskApiService } from '../services/task-api.service';
import { delay } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TaskStore {
  private readonly api = inject(TaskApiService);

  private readonly _tasks = signal<Task[]>([]);
  private readonly _loading = signal<boolean>(true);

  readonly tasks = this._tasks.asReadonly();
  readonly loading = this._loading.asReadonly();

  readonly totalCount = computed(() => this._tasks().length);
  readonly completedCount = computed(
    () => this._tasks().filter((t) => t.completed).length
  );
  readonly openCount = computed(
    () => this._tasks().filter((t) => !t.completed).length
  );

  constructor() {
    this.loadTasks();

    effect(() => {
      console.log(
        'Completed:',
        this.completedCount(),
        'Open:',
        this.openCount()
      );
    });
  }

  loadTasks(): void {
    this._loading.set(true);

    this.api
      .getTasks()
      .pipe(delay(1000))
      .subscribe({
        next: (tasks) => {
          this._tasks.set(tasks);
          this._loading.set(false);
        },
        error: () => this._loading.set(false),
      });
  }

  toggleCompleted(taskId: string): void {
    this._tasks.update((tasks) => {
      const updated = tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      );
      return updated;
    });
  }
}
