import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnInit,
} from '@angular/core';
import { CommonService } from '../../core/common/common.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-completed-task',
  templateUrl: './completed-task.component.html',
  styleUrl: './completed-task.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompletedTaskComponent implements OnInit {
  public completedTask: any[] = [];
  public task: string = '';
  public hasErr: boolean = false;

  public trackById(index: number, task: { id: number }): number {
    return task.id;
  }

  constructor(private service: CommonService, private ref: ChangeDetectorRef, private router: Router) {}

  ngOnInit(): void {
    this.completedTask = this.service.taskListData.filter(
      (res: any) => res?.status == 'Completed'
    );
    this.ref.markForCheck();
  }

  public deleteTask(id: number): void {
    this.service.deleteTask(id);
    this.completedTask = this.service.taskListData.filter(
      (res: any) => res?.status == 'Completed'
    );
  }

  public addTask(): void {
    if (!this.task) {
      this.hasErr = true;
      return;
    }
    const params: any = {};
    params.title = '';
    params.shortDescription = this.task;
    params.id = !this.service.taskListData?.length ? 1 : ++this.service.taskListData[this.service.taskListData?.length - 1].id
    params.status = 'Pending';
    this.service.addTask(params);
    this.task = '';
    this.completedTask = this.service.taskListData.filter(
      (res: any) => res?.status == 'Completed'
    );
    this.hasErr = false;
    this.router.navigate(['/task-manager/all-task'])
  }

    public updateStatus(id: number, event: Event): void {
    const eve = event.target as HTMLInputElement;
    this.service.updateStatus(id, eve.checked)
    this.completedTask = this.service.taskListData.filter((res: any) => res?.status == 'Completed' );
  }
}
