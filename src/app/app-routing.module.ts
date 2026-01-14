import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NotfoundComponent } from './shared/components/notfound/notfound.component';
import { AuthLayoutComponent } from './shared/components/layouts/auth-layout/auth-layout.component';
import { BlankLayoutComponent } from './shared/components/layouts/blank-layout/blank-layout.component';
import { AdminLayoutComponent } from './shared/components/layouts/admin-layout/admin-layout.component';
import { UnauthorizedComponent } from './shared/components/unauthorized/unauthorized.component';
import { roleGuard } from './shared/guards/role.guard';

const routes: Routes = [
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./modules/auth/auth.module').then((m) => m.AuthModule),
      },
    ],
  },
  {
    path: '',
    component: BlankLayoutComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./modules/tasks/tasks.module').then((m) => m.TasksModule),
        canMatch: [roleGuard],
        data: { roles: ['Admin', 'Developer'] },
      },
      {
        path: '',
        loadChildren: () =>
          import('./modules/developers/developers.module').then(
            (m) => m.DevelopersModule
          ),
        canMatch: [roleGuard],
        data: { roles: ['Admin', 'Developer'] },
      },
      {
        path: '',
        loadChildren: () =>
          import('./modules/account/account.module').then(
            (m) => m.AccountModule
          ),
        canMatch: [roleGuard],
        data: { roles: ['Admin', 'Developer'] },
      },
    ],
  },
  {
    path: '',
    component: AdminLayoutComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./modules/developers/developers.module').then(
            (m) => m.DevelopersModule
          ),
        canMatch: [roleGuard],
        data: { roles: ['Admin', 'Developer'] },
      },
    ],
  },
  {
    path: 'un-authorized',
    component: UnauthorizedComponent,
    title: 'un-authorized',
  },
  { path: '**', component: NotfoundComponent, title: 'not found' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
