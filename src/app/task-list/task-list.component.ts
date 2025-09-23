import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  template: `

    <div class='filters'>
        <button (click)="taskService.setFilter('all')">All</button>
        <button (click)="taskService.setFilter('todo')">Todo</button>
        <button (click)="taskService.setFilter('done')">Done</button>
    <ul>
      @for (task of taskService.tasks(); track task.id) {
        <li>
          <input 
            type="checkbox" 
            [checked]="task.done" 
            (change)="taskService.toggleTask(task.id)" 
          />
          <span [style.text-decoration]="task.done ? 'line-through' : 'none'">
            {{ task.title }}
          </span>
          <button (click)="taskService.deleteTask(task.id)">❌</button>
        </li>
      } @empty {
        <p>No tasks yet! 🎉</p>
      }
    </ul>
  `
})
export class TaskListComponent {
  taskService = inject(TaskService);
}
