import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CounterService {
  private readonly STORAGE_KEY = 'counter-value';
  counter = signal(this.loadFromStorage());
  increment() {
    this.counter.update((value: number) => value + 1);
    this.saveToStorage(this.counter());
  }
  decrement() {
    this.counter.update((value: number) => value - 1);
    this.saveToStorage(this.counter());
  }
  reset() {
    this.counter.set(0);
    this.saveToStorage(this.counter());
  }

  private loadFromStorage() {
    const savedValue = localStorage.getItem(this.STORAGE_KEY);
    return savedValue ? parseInt(savedValue) : 0;
  }
  private saveToStorage(value: number) {
    localStorage.setItem(this.STORAGE_KEY, value.toString());
  }
}
