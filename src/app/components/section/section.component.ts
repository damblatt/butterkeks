import {Component, input} from '@angular/core';
import {SectionTitleComponent} from './section-title/section-title.component';

@Component({
  selector: 'app-section',
  imports: [
    SectionTitleComponent
  ],
  templateUrl: './section.component.html',
  styleUrl: './section.component.css',
})
export class SectionComponent {
  title = input('');
  sectionId = input('');
}
