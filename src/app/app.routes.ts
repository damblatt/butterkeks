import {Routes} from '@angular/router';
import {HomeSectionComponent} from './components/sections/home-section/home-section.component';
import {AboutSectionComponent} from './components/sections/about-section/about-section.component';
import {ContactSectionComponent} from './components/sections/contact-section/contact-section.component';
import {ProjectsSectionComponent} from './components/sections/projects-section/projects-section.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeSectionComponent
  },
  {
    path: 'about',
    component: AboutSectionComponent
  },
  {
    path: 'projects',
    component: ProjectsSectionComponent
  },
  {
    path: 'contact',
    component: ContactSectionComponent
  },
];
