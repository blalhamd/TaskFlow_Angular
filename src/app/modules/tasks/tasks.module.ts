import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TasksRoutingModule } from './tasks-routing.module';
import { TasksComponent } from './tasks/tasks.component';
import { SharedModule } from '../../shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TasksDashboardComponent } from './tasks-dashboard/tasks-dashboard.component';
import { UpdateTaskComponent } from './update-task/update-task.component';
import { TaskDetailComponent } from './task-detail/task-detail.component';
import { AssignTaskComponent } from './assign-task/assign-task.component';

@NgModule({
  declarations: [
    TasksComponent,
    TasksDashboardComponent,
    UpdateTaskComponent,
    TaskDetailComponent,
    AssignTaskComponent,
  ],
  imports: [
    CommonModule,
    TasksRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
  ],
})
export class TasksModule {}
