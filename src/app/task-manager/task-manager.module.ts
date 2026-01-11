import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TaskManagerRoutingModule } from './task-manager-routing.module';
import { AllTaskComponent } from './all-task/all-task.component';
import { CompletedTaskComponent } from './completed-task/completed-task.component';
import { PendingTaskComponent } from './pending-task/pending-task.component';
import { FormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';


@NgModule({
  declarations: [
    AllTaskComponent,
    CompletedTaskComponent,
    PendingTaskComponent
  ],
  imports: [
    CommonModule,
    TaskManagerRoutingModule,
    FormsModule,
    SharedModule
  ]
})
export class TaskManagerModule { }
