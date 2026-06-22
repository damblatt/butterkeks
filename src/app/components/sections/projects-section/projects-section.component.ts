import { Component } from '@angular/core';
import { TypewriterDirective } from '../../../directives/typewriter.directive';

@Component({
  selector: 'app-projects-section',
  imports: [TypewriterDirective],
  templateUrl: './projects-section.component.html',
  styleUrl: './projects-section.component.css',
})
export class ProjectsSectionComponent {

}
