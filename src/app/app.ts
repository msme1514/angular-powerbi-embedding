import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PowerbiReport } from './powerbi-report/powerbi-report';
import { SafeUrlPipe } from './safe-url.pipe';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PowerbiReport, SafeUrlPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-powerbi-demo');
}
