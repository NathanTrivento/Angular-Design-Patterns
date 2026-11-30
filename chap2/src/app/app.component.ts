import { Component } from '@angular/core';
import { FloydComponent } from './components/floyd/floyd.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FloydComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'app';
}
