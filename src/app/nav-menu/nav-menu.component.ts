import {Component, Input} from '@angular/core';
import {Link} from '../interfaces/Link';

@Component({
  selector: 'nav-menu',
  imports: [],
  templateUrl: './nav-menu.component.html',
  styleUrl: './nav-menu.component.css'
})
export class NavMenuComponent {
  @Input() variant?: 'row' | 'col';
  protected links: Link[] = [
    { displayVal: 'Home', url: '/' },
    { displayVal: 'About', url: '/about' },
    { displayVal: 'Contact', url: '/contact' }
  ]
}
