import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-task-input',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div style="margin-bottom:12px;">
      <input [(ngModel)]="title" placeholder="New task..." />
      <button (click)="add()">Add</button>
    </div>
  `
})
export class TaskInputComponent {
  title = '';
  taskService = inject(TaskService);

  add() {
    if (this.title.trim()) {
      this.taskService.addTask(this.title);
      this.title = '';
    }
  }
}
