import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { AboutComponent } from './pages/about.component';
import { WorkComponent } from './pages/work.component';
import { ProjectsComponent } from './pages/projects.component';
import { CpComponent } from './pages/cp.component';
import { ContactComponent } from './pages/contact.component';
import { NotFoundComponent } from './pages/notfound.component';
import { ResumeComponent } from './pages/resume.component';

const t = (s: string) => `${s} · Aditya Roy Chowdhury`;

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Aditya Roy Chowdhury · systems & C++' },
  { path: 'about', component: AboutComponent, title: t('about') },
  { path: 'work', component: WorkComponent, title: t('work') },
  { path: 'projects', component: ProjectsComponent, title: t('projects') },
  { path: 'cp', component: CpComponent, title: t('competitive programming') },
  { path: 'contact', component: ContactComponent, title: t('contact') },
  { path: 'resume', component: ResumeComponent, title: t('resume') },
  { path: 'cv', redirectTo: 'resume' },
  // old URLs from the previous site
  { path: 'home', redirectTo: '' },
  { path: 'skills', redirectTo: 'work' },
  { path: 'portfolio', redirectTo: 'projects' },
  { path: '**', component: NotFoundComponent, title: t('404') },
];
