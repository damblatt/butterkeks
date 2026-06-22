import {Component, computed, inject, input} from '@angular/core';
import {HelperService} from '../../../helper.service';
import {TypewriterDirective} from '../../../directives/typewriter.directive';

@Component({
  selector: 'app-section-title',
  imports: [TypewriterDirective],
  templateUrl: './section-title.component.html',
  styleUrl: './section-title.component.css',
})
export class SectionTitleComponent {
  title = input('');
  formattedTitle = computed(() => this.helper.capitalizeFirstLetter(this.title()))

  private readonly helper: HelperService = inject(HelperService)
}
