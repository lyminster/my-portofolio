import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { HeaderComponent } from './layouts/header/header.component';
import { AboutComponent } from './features/home/about/about.component';
import { ContactComponent } from './features/home/contact/contact.component';
import { ExperienceComponent } from './features/home/experience/experience.component';
import { HeroComponent } from './features/home/hero/hero.component';
import { ProjectsComponent } from './features/home/projects/projects.component';
import { StackComponent } from './features/home/stack/stack.component';
import { MotionService } from './core/services/motion.service';

@Component({
  selector: 'rg-root',
  standalone: true,
  imports: [
    HeaderComponent,
    HeroComponent,
    AboutComponent,
    ExperienceComponent,
    ProjectsComponent,
    StackComponent,
    ContactComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
  private readonly motion = inject(MotionService);
}
