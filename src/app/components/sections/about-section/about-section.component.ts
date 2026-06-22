import { Component } from '@angular/core';
import { TypewriterDirective } from '../../../directives/typewriter.directive';

@Component({
  selector: 'app-about-section',
  imports: [TypewriterDirective],
  templateUrl: './about-section.component.html',
  styleUrl: './about-section.component.css',
})
export class AboutSectionComponent {

}
