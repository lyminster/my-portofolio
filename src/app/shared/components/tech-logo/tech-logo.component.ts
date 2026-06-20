import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import {
  siAngular,
  siDocker,
  siDotnet,
  siFlutter,
  siGo,
  siGooglechrome,
  siJenkins,
  siKubernetes,
  siNodedotjs,
  siOpenjdk,
  siOpensearch,
  siPostgresql,
  siReact,
  siRedis,
  siSharp
} from 'simple-icons';

interface BrandIcon {
  readonly title: string;
  readonly hex: string;
  readonly path: string;
}

const ICONS: Readonly<Record<string, BrandIcon>> = {
  'C#': siSharp,
  '.NET': siDotnet,
  Golang: siGo,
  Java: siOpenjdk,
  'Node.js': siNodedotjs,
  Angular: siAngular,
  React: siReact,
  'Responsive Web': siGooglechrome,
  Flutter: siFlutter,
  Jenkins: siJenkins,
  Kubernetes: siKubernetes,
  Containers: siDocker,
  PostgreSQL: siPostgresql,
  Redis: siRedis,
  OpenSearch: siOpensearch
};

@Component({
  selector: 'rg-tech-logo',
  standalone: true,
  templateUrl: './tech-logo.component.html',
  styleUrl: './tech-logo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TechLogoComponent {
  readonly name = input.required<string>();
  readonly icon = computed(() => ICONS[this.name()]);
  readonly fill = computed(() => {
    const hex = this.icon()?.hex;
    return !hex || hex === '000000' || hex === '0F0F11' ? 'currentColor' : `#${hex}`;
  });
  readonly fallbackType = computed<'cloud' | 'database'>(() => this.name() === 'AWS' ? 'cloud' : 'database');
}
