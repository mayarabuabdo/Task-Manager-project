import { Routes } from '@angular/router';
import { NewTask } from './pages/new-task/new-task';
import {TaskList} from './pages/task-list/task-list'
import { TableParent } from './pages/table-parent/table-parent';
import { FormParent } from './pages/form-parent/form-parent';
import { NewTask2 } from './pages/new-task2/new-task2';
export const routes: Routes = [
    {path:"",component:TaskList},
    {path:"ListTask",component:TaskList},
    {path:"parentTable", component:TableParent},
    {path:"FormParent", component:FormParent},
    {path:"newtask" , component:NewTask2},
    {path:"editTaskInfo/:id" , component:NewTask2}

];
