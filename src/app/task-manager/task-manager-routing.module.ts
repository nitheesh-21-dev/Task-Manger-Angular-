import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AllTaskComponent } from './all-task/all-task.component';
import { CompletedTaskComponent } from './completed-task/completed-task.component';
import { PendingTaskComponent } from './pending-task/pending-task.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'all-task',
    pathMatch: 'full'
  },
  {
    path: '',
    children: [
      {
        path: 'all-task',
        component: AllTaskComponent
      },
      {
        path: 'completed-task',
        component: CompletedTaskComponent
      },
      {
        path: 'pending-task',
        component: PendingTaskComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TaskManagerRoutingModule { }
