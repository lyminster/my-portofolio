import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Project } from '../../../models/portfolio.models';
import { RevealDirective } from '../../../shared/directives/reveal.directive';

@Component({
  selector: 'rg-projects',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsComponent {
  readonly activeProject = signal<string>('01');
  readonly projects: readonly Project[] = [
    {
      index: '01', title: 'Banking Transaction Platform', visual: 'banking',
      problem: 'Transaction workflows were fragmented across systems, making processing and reconciliation harder to manage.',
      contribution: 'Designed dependable backend and frontend flows, supported delivery pipelines, and kept sensitive client details anonymous.',
      technologies: ['C#', '.NET', 'Angular', 'SQL Server', 'Jenkins', 'Kubernetes']
    },
    {
      index: '02', title: 'Clinic Operations & Point of Sale', visual: 'clinic',
      problem: 'Clinics needed one real-time flow for schedules, sales, inventory, and operational reporting.',
      contribution: 'Delivered responsive modules and websocket-driven state for transactions, practitioner schedules, and stock.',
      technologies: ['Angular', 'Golang', 'AWS', 'PostgreSQL', 'DynamoDB', 'OpenSearch']
    },
    {
      index: '03', title: 'Enterprise Vendor Invoicing', visual: 'invoice',
      problem: 'Vendor invoicing and approvals were slow, formula-heavy, and difficult to connect with enterprise systems.',
      contribution: 'Built invoice and approval workflows, QR submission, tax calculations, and SAP-ready integration services.',
      technologies: ['Angular', 'C#', 'Golang', 'Node.js', 'SQL Server']
    },
    {
      index: '04', title: 'Mobile Sales & Inventory', visual: 'mobile',
      problem: 'Field teams needed reliable visibility into sales locations, inventory, and transactions while on the move.',
      contribution: 'Developed offline-friendly PWA and mobile flows with location tracking and real-time inventory reconciliation.',
      technologies: ['Angular', 'Flutter', 'Golang', 'AWS', 'DynamoDB', 'OpenStreetMap']
    },
    {
      index: '05', title: 'Jago Wedding — Online Invitation Platform', visual: 'wedding',
      image: 'assets/projects/jago-wedding-dashboard.png',
      url: 'https://jago-wedding.up.railway.app',
      problem: 'Couples need one place to prepare invitation details, choose a theme, manage media, collect RSVP responses, and publish a personal invitation.',
      contribution: 'Built the full-stack dashboard and public invitation flow, including live preview, media uploads, RSVP and guest messages, subdomain routing, and Midtrans payment lifecycle.',
      technologies: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Go', 'Fiber', 'PostgreSQL', 'Midtrans']
    },
    {
      index: '06', title: 'Pharmacy Point of Sale', visual: 'pos',
      image: 'assets/projects/pharmacy-pos-login.png',
      problem: 'A local pharmacy needs sales, purchasing, returns, stock opname, suppliers, customers, and business reporting in one operational workspace.',
      contribution: 'Built the Angular POS interface and Go APIs for cashier operations, inventory controls, role-based navigation, reporting, receipt printing, and PostgreSQL-backed transactions.',
      technologies: ['Angular 19', 'Angular Material', 'RxJS', 'Chart.js', 'Go', 'Fiber', 'GORM', 'PostgreSQL', 'JWT', 'Docker']
    }
  ];

  toggleProject(index: string): void {
    this.activeProject.set(this.activeProject() === index ? '' : index);
  }
}
