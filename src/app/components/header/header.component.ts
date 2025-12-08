import {Component, inject} from '@angular/core';
import {NavMenuComponent} from '../nav-menu/nav-menu.component';
import {Router} from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [
    NavMenuComponent
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  router: Router = inject(Router);

  get route() {
    return this.router.url.split('?')[0].replace('/', '');
  }
}
