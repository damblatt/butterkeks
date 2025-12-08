import { Component } from '@angular/core';
import {NavMenuComponent} from '../components/nav-menu/nav-menu.component';

@Component({
  selector: 'app-footer',
  imports: [
    NavMenuComponent
  ],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {

}
