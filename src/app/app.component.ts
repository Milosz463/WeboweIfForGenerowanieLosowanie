import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BanerComponent } from './baner/baner.component';
import { DyrektywIfForComponent } from './dyrektyw-if-for/dyrektyw-if-for.component';
import { PoleInputComponent } from './pole-input/pole-input.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, BanerComponent, DyrektywIfForComponent, PoleInputComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'plik';
}
