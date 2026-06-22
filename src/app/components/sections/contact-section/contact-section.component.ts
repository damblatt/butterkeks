import { Component } from '@angular/core';
import { TypewriterDirective } from '../../../directives/typewriter.directive';

@Component({
  selector: 'app-contact-section',
  imports: [TypewriterDirective],
  templateUrl: './contact-section.component.html',
  styleUrl: './contact-section.component.css',
})
export class ContactSectionComponent {

}
