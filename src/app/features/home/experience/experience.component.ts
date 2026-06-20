import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Experience } from '../../../models/portfolio.models';
import { RevealDirective } from '../../../shared/directives/reveal.directive';

@Component({
  selector: 'rg-experience',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExperienceComponent {
  readonly experiences: readonly Experience[] = [
    { years: '2022–2024', company: 'PT Access Mobile Indonesia', role: 'Team Leader Software Engineer' },
    { years: '2019–2022', company: 'PT Access Mobile Indonesia', role: 'Software Engineer' },
    { years: '2015–2019', company: 'PT Mitra Adi Perkasa', role: 'Software Engineer' },
    { years: '2014–2015', company: 'PT Sysbit', role: 'Programmer' }
  ];
}
