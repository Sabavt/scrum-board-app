import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Board {
  title: string;
  id: number;
  Bugs: Bug[];
}

interface Bug {
  title: string;
  id: number;
  description: string;
  status: string;
  severity: string;
  priority: string;
  deadline?: Date;
  completedAt?: string;
  resolution?: string;
  category?: string;
}

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-scrum-board',
  styleUrl: './scrum-board.css',
  templateUrl: './scrum-board.html',
})

export class ScrumBoard {


  Bugs: Bug[] = [];

  boards: Board[] = [
    { id: 1, title: 'Board 1', Bugs: this.Bugs }
  ];

  priorities: string[] = ['Low', 'Medium', 'High'];
  severities: string[] = ['Critical', 'Major', 'Average', 'Minor', 'Enhacement'];
  statuses: string[] = ['To Do', 'Closed', 'Open', 'Resolved'];
  resolutions: string[] = ['Fixed', "Won't Fix", 'Duplicate', 'Incomplete', 'Cannot Reproduce', 'FAD', 'Fixed indirectly'];

  newBug: Bug = {
    id: 0,
    title: '',
    description: '',
    status: 'To Do',
    severity: 'Medium',
    priority: 'Medium',
    resolution: '',
  };

  filteredBugs: Bug[] = [...this.Bugs];
  filterStatus: string = '';
  filterSeverity: string = '';
  filterPriority: string = '';
  isCompletedFilter: boolean = false;


  getPendingBugsCount(): number {
    return this.Bugs.filter(Bug => Bug.status !== 'Closed').length;
  }

  getCompletedBugsCount(): number {
    return this.Bugs.filter(Bug => Bug.status === 'Closed').length;
  }

  getOverdueBugsCount(): number {
    const currentDate = new Date();
    return this.Bugs.filter(Bug => Bug.deadline && new Date(Bug.deadline) < currentDate && Bug.status !== 'Closed').length;
  }

  addBug(): void {
    if (!this.newBug.title.trim() || !this.newBug.deadline || !this.newBug.priority || !this.newBug.severity || !this.newBug.status) {
      alert('Please fill in all required fields.');
      return;
    }
    if (this.newBug.title.trim()) {
      const newBug: Bug = {
        ...this.newBug,
        id: this.Bugs.length + 1,
      };
      this.Bugs.push(newBug);
      this.filteredBugs = [...this.Bugs];
      this.resetNewBug();

    }
  }

  resetNewBug(): void {
    this.newBug = {
      id: 0,
      title: '',
      description: '',
      status: 'To Do',
      severity: 'Average',
      priority: 'Medium',
      resolution: '',
    };
  }

  getCompletionRate(): number {
    const totalBugs = this.Bugs.length;
    const completedBugs = this.Bugs.filter(Bug => Bug.status === 'Closed').length;
    return totalBugs > 0 ? (completedBugs / totalBugs) * 100 : 0;
  }

  getProductivityLevel(): string {
    if (this.getCompletionRate() >= 80) {
      return 'High';
    } else if (this.getCompletionRate() >= 50) {
      return 'Medium';
    } else {
      return 'Low';
    }
  }

  onFieldFocus(field: string): void {
    console.log(`Field ${field} focused`);
  }

  onFieldBlur(field: string): void {
    console.log(`Field ${field} blurred`);
  }

  onFilterChange($event: Event) {
    const checkbox = $event.target as HTMLInputElement;
    this.isCompletedFilter = checkbox.checked;
    this.filteredBugs = this.getFilteredBugs();
    console.log(checkbox.checked ? 'Filtering to show only completed bugs' : 'Showing all bugs');
  }

  clearForm() {
    this.resetNewBug();
  }

  deleteBug(BugId: number): void {
    this.Bugs = this.Bugs.filter(Bug => Bug.id !== BugId);
    this.filteredBugs = [...this.Bugs];
  }

  isOverdue(Bug: Bug): boolean {
    const currentDate = new Date();
    return Bug.deadline ? new Date(Bug.deadline) < currentDate && Bug.status !== 'Closed' : false;
  }

  toggleBugComplete(BugId: number): void {
    const Bug = this.Bugs.find(t => t.id === BugId);
    if (Bug) {
      Bug.status = Bug.status === 'Closed' ? 'To Do' : 'Closed';
      Bug.completedAt = Bug.status === 'Closed' ? new Date().toISOString() : undefined;
    }
  }

  getFilteredBugs(): Bug[] {
    console.log('Filtering bugs with:', {
      filterStatus: this.filterStatus,
      filterSeverity: this.filterSeverity,
      filterPriority: this.filterPriority,
      isCompletedFilter: this.isCompletedFilter
    });
    return this.Bugs.filter(Bug => {
      const matchesStatus = this.filterStatus === '' || Bug.status === this.filterStatus;
      const matchesSeverity = this.filterSeverity === '' || Bug.severity === this.filterSeverity;
      const matchesPriority = this.filterPriority === '' || Bug.priority === this.filterPriority;
      const matchesCompletion = this.isCompletedFilter ? Bug.status === 'Closed' : Bug.status !== 'Closed';
      return matchesStatus && matchesSeverity && matchesPriority && matchesCompletion;
    });
  }
}