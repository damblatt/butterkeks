import {Component, computed, inject, input} from '@angular/core';
import {HelperService} from '../../../helper.service';

@Component({
  selector: 'app-section-title',
  imports: [],
  templateUrl: './section-title.component.html',
  styleUrl: './section-title.component.css',
})
export class SectionTitleComponent {
  title = input('');
  formattedTitle = computed(() => this.helper.capitalizeFirstLetter(this.title()))

  private readonly helper: HelperService = inject(HelperService)
}
