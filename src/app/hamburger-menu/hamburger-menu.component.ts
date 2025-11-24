import {Component} from '@angular/core';
import {Link} from '../interfaces/Link';

@Component({
  selector: 'app-hamburger-menu',
  imports: [],
  templateUrl: './hamburger-menu.component.html',
  styleUrl: './hamburger-menu.component.css'
})
export class HamburgerMenuComponent {
  protected links: Link[] = [
    { displayVal: 'Home', url: '/' },
    { displayVal: 'About', url: '/about' },
    { displayVal: 'Contact', url: '/contact' }
  ]
}
