import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CapabilityGroup } from '../../../models/portfolio.models';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { TechLogoComponent } from '../../../shared/components/tech-logo/tech-logo.component';

@Component({
  selector: 'rg-stack',
  standalone: true,
  imports: [RevealDirective, TechLogoComponent],
  templateUrl: './stack.component.html',
  styleUrl: './stack.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StackComponent {
  readonly groups: readonly CapabilityGroup[] = [
    { label: 'Backend', items: ['C#', '.NET', 'Golang', 'Java', 'Node.js'] },
    { label: 'Frontend', items: ['Angular', 'React', 'Responsive Web', 'Flutter'] },
    { label: 'Cloud & DevOps', items: ['Jenkins', 'Kubernetes', 'AWS', 'Containers'] },
    { label: 'Data & Platforms', items: ['SQL Server', 'PostgreSQL', 'DynamoDB', 'Redis', 'OpenSearch'] }
  ];
}
