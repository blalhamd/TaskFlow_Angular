import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DevelopersRoutingModule } from './developers-routing.module';
import { DevelopersComponent } from './components/developers/developers.component';
import { DeveloperDetailsComponent } from './components/developer-details/developer-details.component';
import { DeveloperCreateComponent } from './components/developer-create/developer-create.component';
import { DeveloperUpdateComponent } from './components/developer-update/developer-update.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  declarations: [
    DevelopersComponent,
    DeveloperDetailsComponent,
    DeveloperCreateComponent,
    DeveloperUpdateComponent,
  ],
  imports: [
    CommonModule,
    DevelopersRoutingModule,
    FormsModule,
    SharedModule,
    ReactiveFormsModule,
  ],
})
export class DevelopersModule {}
