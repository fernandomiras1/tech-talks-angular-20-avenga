import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RickAndMortyListComponent } from './components/rick-and-morty-list/rick-and-morty-list.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RickAndMortyListComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('angular-20-demo-fmiras');
}
