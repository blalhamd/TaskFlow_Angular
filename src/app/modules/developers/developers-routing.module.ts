import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DevelopersComponent } from './components/developers/developers.component';
import { authGuard } from '../../shared/guards/auth.guard';
import { DeveloperDetailsComponent } from './components/developer-details/developer-details.component';
import { DeveloperCreateComponent } from './components/developer-create/developer-create.component';
import { DeveloperUpdateComponent } from './components/developer-update/developer-update.component';

const routes: Routes = [
  { path: '', redirectTo: 'developers', pathMatch: 'full' },
  {
    path: 'developers',
    component: DevelopersComponent,
    canActivate: [authGuard],
    title: 'developers',
  },
  {
    path: 'developers/:id',
    component: DeveloperDetailsComponent,
    canActivate: [authGuard],
    title: 'details',
    pathMatch: 'full',
  },
  {
    path: 'create',
    component: DeveloperCreateComponent,
    canActivate: [authGuard],
    title: 'create',
    pathMatch: 'full',
  },
  {
    path: 'edit/:id',
    component: DeveloperUpdateComponent,
    canActivate: [authGuard],
    title: 'update',
    pathMatch: 'full',
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DevelopersRoutingModule {}
