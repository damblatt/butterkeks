import {HomeSectionComponent} from '../sections/home-section/home-section.component';
import {AboutSectionComponent} from '../sections/about-section/about-section.component';
import {ContactSectionComponent} from '../sections/contact-section/contact-section.component';
import { ProjectsSectionComponent } from '../sections/projects-section/projects-section.component';

export const Sections = [
  {component: HomeSectionComponent, navTitle: 'Home', title: ''},
  {component: AboutSectionComponent, navTitle: 'About', title: 'About me'},
  {component: ProjectsSectionComponent, navTitle: 'Projects', title: 'My Projects'},
  {component: ContactSectionComponent, navTitle: 'Contact', title: 'Contact me'}
]
