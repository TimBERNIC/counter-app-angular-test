import { Component } from '@angular/core';
import { CounterService } from '../../services/counter.service';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.css',
})
export class CounterComponent {
  constructor(private counterService: CounterService) {}

  onIncrement() {
    this.counterService.increment();
  }
  onDecrement() {
    this.counterService.decrement();
    if (this.currentValue <= 0) {
      this.counterService.reset();
    }
  }
  onReset() {
    this.counterService.reset();
  }

  get currentValue() {
    return this.counterService.counter();
  }
}
