import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonService } from '../../core/common/common.service';

@Component({
  selector: 'app-all-task',
  templateUrl: './all-task.component.html',
  styleUrl: './all-task.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AllTaskComponent implements OnInit {
  public taskList: any[] = [];
  public task: string = '';
  public hasErr: boolean = false;

  public trackById(index: number, task: { id: number }): number {
    return task.id
  }


  constructor(
    private service: CommonService,
    private ref: ChangeDetectorRef
  ){ }

  ngOnInit(): void {
    this.taskList = this.service.taskListData;
    this.ref.markForCheck();
  }

  public completeTask(id: number, event: Event): void {
    const eve = event.target as HTMLInputElement;
    console.log(eve.checked)
    this.service.updateStatus(id, eve.checked)
  }

  public deleteTask(id: number): void{
    this.service.deleteTask(id)
    this.taskList = this.service.taskListData;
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
    this.taskList = this.service.taskListData;
    this.hasErr = false;
  }



}
