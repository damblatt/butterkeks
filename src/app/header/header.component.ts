import {Component, inject, OnInit} from '@angular/core';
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
export class HeaderComponent implements OnInit {
  protected route: string = '';
  private readonly router: Router = inject(Router)

  ngOnInit() {
    this.route = this.router.url.split('?')[0].replace('/', '');
  }

}
