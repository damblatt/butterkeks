import {Routes} from '@angular/router';
import {HomeSectionComponent} from './components/sections/home-section/home-section.component';
import {AboutSectionComponent} from './components/sections/about-section/about-section.component';
import {ContactSectionComponent} from './components/sections/contact-section/contact-section.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeSectionComponent,
    data: {title: ''}
  },
  {
    path: 'about',
    component: AboutSectionComponent,
    data: {title: 'About me'}
  },
  {
    path: 'contact',
    component: ContactSectionComponent,
    data: {title: 'Contact'}
  },
];
