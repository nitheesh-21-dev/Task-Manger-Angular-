import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'task-manager',
    pathMatch: 'full'
  },
  {
    path: 'task-manager',
    loadChildren: () => import('./task-manager/task-manager.module').then(m => m.TaskManagerModule)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
