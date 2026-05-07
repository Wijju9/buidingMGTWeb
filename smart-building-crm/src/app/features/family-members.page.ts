import { Component } from '@angular/core';
import { ScreenShellComponent } from '../shared/screen-shell.component';

@Component({
  standalone: true,
  imports: [ScreenShellComponent],
  template:     '<app-screen-shell [title]="title" [actionLabel]="action" [stats]="stats" [columns]="columns" [rows]="rows" />'
})
export default class FamilyMembersPageComponent {
  title = 'Family Member Page';
  action = 'Add Member';
  stats = [
    { label: 'Open', value: '12' },
    { label: 'Pending', value: '8' },
    { label: 'Resolved', value: '21' }
  ];
  columns = ['Name', 'Category', 'Status', 'Updated'];
  rows = [
    ['Sample Item 1', 'General', 'Active', 'Today'],
    ['Sample Item 2', 'Priority', 'Pending', 'Yesterday'],
    ['Sample Item 3', 'Scheduled', 'Resolved', '2 days ago']
  ];
}
