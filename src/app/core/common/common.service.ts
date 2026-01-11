import { Injectable } from '@angular/core';

interface ITask {
  id: number;
  title: string;
  status: string;
}

@Injectable({
  providedIn: 'root'
})



export class CommonService {

  protected taskList: ITask[] = []

constructor() {

  sessionStorage.setItem('taskList', JSON.stringify(this.taskListData))
  this.taskList = this.taskListData
 }

get taskListData(): any {
  return JSON.parse(sessionStorage.getItem('taskList')!)?.length ? JSON.parse(sessionStorage.getItem('taskList')!) : []
}

public updateStatus(id: number, isChecked: boolean): void {
  const list = this.taskList.map((res: any) => res?.id == id ? {...res, status: isChecked ? 'Completed' : 'Pending'} : res );
  sessionStorage.setItem('taskList', JSON.stringify(list));
  this.taskList = JSON.parse(sessionStorage.getItem('taskList')!)
}

public deleteTask(id: number): void {
  const list = this.taskList.filter((res: any) => res?.id != id);
  sessionStorage.setItem('taskList', JSON.stringify(list));
  this.taskList = JSON.parse(sessionStorage.getItem('taskList')!)
}

public addTask(params: any): void {
  this.taskList.push(params)
  console.log(this.taskList)
  sessionStorage.setItem('taskList', JSON.stringify(this.taskList));
}

}
