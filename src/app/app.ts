import { Component, signal } from '@angular/core';
import { CounterComponent } from './components/counter.component/counter.component';
import { ComponentStar } from './component/component.star/component.star';

@Component({
  selector: 'app-root',
  imports: [CounterComponent, ComponentStar],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('counter-app-angular');
}
