import { Component, signal } from '@angular/core';
import { TaskInputComponent } from './task-input/task-input.component';
import { TaskListComponent } from './task-list/task-list.component';

@Component({
  selector: 'app-root',
  imports: [TaskInputComponent, TaskListComponent],
  template: `
   <h1>📝 Task Manager</h1>
    <app-task-input></app-task-input>
    <app-task-list></app-task-list>
    `
})
export class App {
  protected readonly title = signal('task-manager');
}
