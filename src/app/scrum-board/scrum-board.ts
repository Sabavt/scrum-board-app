import { Component } from '@angular/core';

interface Board {
  name: string;
  id: number;
  Tasks: Task[];
}

interface Task {
  name: string;
  id: number;
  description: string;
  status: string;
  severity: string;
  priority: string; 
  deadline?: Date;
  completedAt?: string;
  resolution?: string;
}

@Component({
  imports: [],
  selector: 'app-scrum-board',
  styleUrl: './scrum-board.css',
  templateUrl: './scrum-board.html',
})

export class ScrumBoard {
 
  tasks: Task[] = [
    {id: 1, name: 'Task 1', description: 'Description for Task 1', status: 'To Do', severity: 'High', priority: 'Medium'},
    {id: 2, name: 'Task 2', description: 'Description for Task 2', status: 'Open', severity: 'Medium', priority: 'High'},
    {id: 3, name: 'Task 3', description: 'Description for Task 3', status: 'Closed', severity: 'Low', priority: 'Low', deadline: new Date('2023-12-31'), completedAt: '2023-12-15', resolution: 'Task completed successfully'},
  ];

  boards: Board[] = [
    {id: 1, name: 'Board 1', Tasks: this.tasks},
    {id: 2, name: 'Board 2', Tasks: []},
  ];

  priorities: string[] = ['Low', 'Medium', 'High'];
  severities: string[] = ['Critical', 'Major', 'Average', 'Minor', 'Enhacement'];
  statuses: string[] = ['To Do', 'Closed', 'Open', 'Resolved'];
  resolutions: string[] = ['Fixed', "Won't Fix", 'Duplicate', 'Incomplete', 'Cannot Reproduce', 'FAD', 'Fixed indirectly'];

  newTask: Task = {
    id: 0,
    name: '',
    description: '',
    status: 'To Do',
    severity: 'Medium',
    priority: 'Medium',
    resolution: '',
  };

  filteredTasks: Task[] = [...this.tasks];
  filterStatus: string = '';
  filterSeverity: string = '';
  filterPriority: string = '';
  isCompletedFilter: boolean = true;


  getPendingTasks(): Task[] {
    return this.tasks.filter(task => task.status !== 'Closed');
  }

  getCompletedTasks(): Task[] {
    return this.tasks.filter(task => task.status === 'Closed');
  }

  getOverdueTasks(): Task[] {
    const currentDate = new Date();
    return this.tasks.filter(task => task.deadline && new Date(task.deadline) < currentDate && task.status !== 'Closed');
  }

  addTask(): void {
    if (this.newTask.name.trim() && this.newTask.description.trim()) {
      const newTask: Task = {
        ...this.newTask,
        id: this.tasks.length + 1,
      };
      this.tasks.push(newTask);
      this.filteredTasks = [...this.tasks];
      this.resetNewTask();
    }
  }

  resetNewTask(): void {
    this.newTask = {
      id: 0,
      name: '',
      description: '',
      status: 'To Do',
      severity: 'Average',
      priority: 'Medium',
      resolution: '',
    };
  }
}