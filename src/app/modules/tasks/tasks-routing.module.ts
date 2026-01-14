import { TasksDashboardComponent } from './tasks-dashboard/tasks-dashboard.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TasksComponent } from './tasks/tasks.component';
import { authGuard } from '../../shared/guards/auth.guard';
import { UpdateTaskComponent } from './update-task/update-task.component';
import { AssignTaskComponent } from './assign-task/assign-task.component';
import { TaskDetailComponent } from './task-detail/task-detail.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'tasks',
    pathMatch: 'full',
  },
  {
    path: 'assignments',
    component: TasksComponent,
    canActivate: [authGuard],
    title: 'Assignments',
  },
  {
    path: 'tasks',
    component: TasksDashboardComponent,
    canActivate: [authGuard],
    title: 'Tasks',
  },
  {
    path: 'update/:id',
    component: UpdateTaskComponent,
    canActivate: [authGuard],
    title: 'update',
  },
  {
    path: 'assign/:id',
    component: AssignTaskComponent,
    canActivate: [authGuard],
    title: 'assign',
  },
  {
    path: 'details/:id',
    component: TaskDetailComponent,
    canActivate: [authGuard],
    title: 'details',
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TasksRoutingModule {}
