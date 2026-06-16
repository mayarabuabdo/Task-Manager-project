export interface TaskModelData {
  title: string;
  createdAt: Date;
  description?: string;
  statusId: number;
  priorityId: number;
  priority:string;
  status:string;
}