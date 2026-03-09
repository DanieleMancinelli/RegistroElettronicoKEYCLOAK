import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Docente } from './pages/docente/docente';
import { Studente } from './pages/studente/studente';
import { AccessoNegato } from './pages/accesso-negato/accesso-negato';
import { authGuard } from './core/auth.guard';
import { docenteGuard } from './core/docente.guard';
import { studenteGuard } from './core/studente.guard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'docente', component: Docente, canActivate: [authGuard, docenteGuard] },
  { path: 'studente', component: Studente, canActivate: [authGuard, studenteGuard] },
  { path: 'accesso-negato', component: AccessoNegato },
  { path: '**', redirectTo: '' }
];
