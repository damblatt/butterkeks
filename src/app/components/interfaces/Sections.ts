import {HomeSectionComponent} from '../sections/home-section/home-section.component';
import {AboutSectionComponent} from '../sections/about-section/about-section.component';
import {ContactSectionComponent} from '../sections/contact-section/contact-section.component';

export const Sections = [
  {component: HomeSectionComponent, navTitle: 'Home', title: ''},
  {component: AboutSectionComponent, navTitle: 'About', title: 'About me'},
  {component: ContactSectionComponent, navTitle: 'Contact', title: 'Contact me'}
]
