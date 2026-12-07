import { Component } from '@angular/core';
import { sum, formatText, removeChar, filterUsers, users, uploadStatus } from './training';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'angular-simulator';

  constructor() {
    console.log('Sum:', sum(10, 5));
    console.log('Status:', uploadStatus);
    console.log('Format:', formatText('angular simulator', 'uppercase'));
    console.log('Without symbol "e":', removeChar('hello', 'e'));
    console.log('Active users:', filterUsers(users, true));
  }
}
