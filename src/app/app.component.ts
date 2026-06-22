import {Component} from '@angular/core';
import {HeaderComponent} from './components/header/header.component';
import {RouterModule} from '@angular/router';
import {SectionComponent} from './components/section/section.component';
import {NgComponentOutlet} from '@angular/common';
import {FooterComponent} from './footer/footer.component';
import {Sections} from './components/interfaces/Sections';

@Component({
  selector: 'app-root',
  imports: [RouterModule, HeaderComponent, SectionComponent, NgComponentOutlet, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'butterkeks';
  protected readonly pageSections = Sections;
}
