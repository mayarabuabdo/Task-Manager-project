export interface TaskModel {
  title: string;
  createdAt: Date;
  description?: string;
  statusId: number;
  priorityId: number;
  id?:number
}