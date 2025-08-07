import { CommonModule } from '@angular/common';
import { AfterViewInit, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import * as pbi from 'powerbi-client';
import { SafeUrlPipe } from '../safe-url.pipe';

@Component({
  selector: 'app-powerbi-report',
  standalone: true,
  imports: [CommonModule, FormsModule, SafeUrlPipe],
  templateUrl: './powerbi-report.html',
  styleUrl: './powerbi-report.css'
})
export class PowerbiReport {
  embedUrl: string = 'https://app.powerbi.com/reportEmbed?reportId=713ad805-7fe1-4359-a0eb-1146addb31c2&autoAuth=true&embeddedDemo=true';

  newUrl: string = '';

  updateEmbedUrl() {
    if (this.newUrl.trim()) {
      this.embedUrl = this.newUrl.trim();
      this.newUrl = '';
    }
  }

}
