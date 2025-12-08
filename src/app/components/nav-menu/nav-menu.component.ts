import {Component, Input} from '@angular/core';
import {Sections} from '../interfaces/Sections';

@Component({
  selector: 'nav-menu',
  imports: [],
  templateUrl: './nav-menu.component.html',
  styleUrl: './nav-menu.component.css'
})
export class NavMenuComponent {
  @Input() variant?: 'row' | 'col';
  protected readonly sections = Sections;

  protected scrollToSection(sectionName: string) {
    const element = document.getElementById(sectionName);
    if (element) {
      element.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }
}
