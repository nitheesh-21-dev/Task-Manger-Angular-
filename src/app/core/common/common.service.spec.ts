import { TestBed } from '@angular/core/testing';
import { CommonService } from './common.service';

fdescribe('CommonService', () => {
  let service: CommonService;

  const mockTasks = [
    { id: 1, title: 'Task 1', status: 'Pending' },
    { id: 2, title: 'Task 2', status: 'Pending' }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CommonService]
    });

    // Clear sessionStorage before each test
    sessionStorage.clear();

    service = TestBed.inject(CommonService);
  });

  afterEach(() => {
    sessionStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should initialize taskList in sessionStorage on constructor call', () => {
    const storedData = JSON.parse(sessionStorage.getItem('taskList')!);
    expect(storedData).toEqual([]);
  });

  it('should return empty array when sessionStorage is empty (taskListData)', () => {
    expect(service.taskListData).toEqual([]);
  });

  it('should return task list from sessionStorage (taskListData)', () => {
    sessionStorage.setItem('taskList', JSON.stringify(mockTasks));
    expect(service.taskListData.length).toBe(2);
  });

  it('should add a new task', () => {
    const newTask = { id: 3, title: 'Task 3', status: 'Pending' };

    service.addTask(newTask);

    const storedData = JSON.parse(sessionStorage.getItem('taskList')!);
    expect(storedData.length).toBe(1);
    expect(storedData[0]).toEqual(newTask);
  });

  it('should update task status to Completed', () => {
    sessionStorage.setItem('taskList', JSON.stringify(mockTasks));
    (service as any).taskList = mockTasks;

    service.updateStatus(1);

    const updatedTasks = JSON.parse(sessionStorage.getItem('taskList')!);
    const updatedTask = updatedTasks.find((t: any) => t.id === 1);

    expect(updatedTask.status).toBe('Completed');
  });

  it('should delete a task by id', () => {
    sessionStorage.setItem('taskList', JSON.stringify(mockTasks));
    (service as any).taskList = mockTasks;

    service.deleteTask(1);

    const updatedTasks = JSON.parse(sessionStorage.getItem('taskList')!);
    expect(updatedTasks.length).toBe(1);
    expect(updatedTasks[0].id).toBe(2);
  });
});
