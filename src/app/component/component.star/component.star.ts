import { Component, signal } from '@angular/core';
import { CounterService } from '../../services/counter.service';

@Component({
  selector: 'app-star-display',
  imports: [],
  templateUrl: './component.star.html',
  styleUrl: './component.star.css',
})
export class ComponentStar {
  constructor(private counterService: CounterService) {}

  get stars() {
    const count = this.counterService.counter();
    return count > 0 ? '⭐'.repeat(count) : '';
  }
}
