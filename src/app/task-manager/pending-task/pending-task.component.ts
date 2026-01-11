import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonService } from '../../core/common/common.service';

@Component({
  selector: 'app-pending-task',
  templateUrl: './pending-task.component.html',
  styleUrl: './pending-task.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PendingTaskComponent implements OnInit {
  public pendingTask: any[] = [];
  public task: string = '';
  public hasErr: boolean = false;

  public trackById(index: number, task: { id: number }): number {
    return task.id;
  }

  constructor(
    private service: CommonService,
    private ref: ChangeDetectorRef
  ) {  }

  ngOnInit(): void {
    this.pendingTask = this.service.taskListData.filter((res: any) => res?.status == 'Pending' );
    this.ref.markForCheck();
  }

  public updateStatus(id: number, event: Event): void {
    const eve = event.target as HTMLInputElement;
    this.service.updateStatus(id, eve.checked)
    this.pendingTask = this.service.taskListData.filter((res: any) => res?.status == 'Pending' );
  }

  public deleteTask(id: number): void{
    this.service.deleteTask(id)
    this.pendingTask = this.service.taskListData.filter((res: any) => res?.status == 'Pending' );
  }

    public addTask(): void {
       if(!this.task){
      this.hasErr = true;
      return
    }
      const params: any = {};
      params.title = '';
      params.shortDescription = this.task;
      params.id = !this.service.taskListData?.length ? 1 : ++this.service.taskListData[this.service.taskListData?.length - 1].id;
      params.status = 'Pending';
      this.service.addTask(params)
      this.task = '';
      this.pendingTask = this.service.taskListData.filter((res: any) => res?.status == 'Pending' );
      this.hasErr = false;
  }

}
