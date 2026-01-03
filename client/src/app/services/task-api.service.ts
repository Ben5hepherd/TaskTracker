import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskApiService {
  private readonly http = inject(HttpClient);
  private readonly dataUrl = 'assets/tasks.json';

  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.dataUrl);
  }
}
