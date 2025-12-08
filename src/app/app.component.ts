import {Component, inject, OnInit} from '@angular/core';
import {HeaderComponent} from './components/header/header.component';
import {ActivatedRoute, Router, RouterModule} from '@angular/router';
import {HelperService} from './helper.service';
import {HomeSectionComponent} from './components/sections/home-section/home-section.component';
import {AboutSectionComponent} from './components/sections/about-section/about-section.component';
import {ContactSectionComponent} from './components/sections/contact-section/contact-section.component';
import {SectionComponent} from './components/section/section.component';
import {NgComponentOutlet} from '@angular/common';
import {FooterComponent} from './footer/footer.component';

@Component({
  selector: 'app-root',
  imports: [RouterModule, HeaderComponent, SectionComponent, NgComponentOutlet, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'butterkeks';
  pageTitle = '';
  private readonly router: Router = inject(Router);
  private readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute)
  private readonly helper: HelperService = inject(HelperService)
  protected pageSections = [
    {component: HomeSectionComponent, name: ''},
    {component: AboutSectionComponent, name: 'About me'},
    {component: ContactSectionComponent, name: 'Contact me'}
  ];

  ngOnInit() {
    this.router.events.subscribe(() => {
      const currentRoute = this.activatedRoute.snapshot.firstChild?.data['title'];
      if (currentRoute) {
        this.pageTitle = this.helper.capitalizeFirstLetter(currentRoute);  // Den Titel in der root-Komponente setzen
      }
    });
  }
}
