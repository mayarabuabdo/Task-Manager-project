export interface TaskQuery {
  title?: string;
  createdAt?: Date;
  statusId?: number;
  priorityId?: number;
  pageSize:number;
  pageNumber:number;
  sortColumn?:string;
  sortAscending?:boolean
}