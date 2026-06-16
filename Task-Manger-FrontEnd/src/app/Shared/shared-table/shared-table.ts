import { AfterViewInit, Component, Input, OnChanges, Output, SimpleChanges, ViewChild, EventEmitter, OnInit } from '@angular/core';
import { MatTableModule , MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule   } from '@angular/material/paginator';
import { PageEvent } from '@angular/material/paginator';
import { MatSort, MatSortModule,Sort } from '@angular/material/sort';
import {tableColumn} from '../../models/tableColumn'
import {sortTable} from '../../models/sortTable'
import { AppActions } from '../sharedModels/appActions';
import { CommonModule } from '@angular/common';
import {MatIconModule} from '@angular/material/icon';
import {appActionsConfigurations} from '../sharedModels/appActionsConfiguration'
import {TableActionEvent} from '../sharedModels/TableActionEvent'
@Component({
  selector: 'app-shared-table',

  imports: [MatTableModule, MatPaginatorModule, MatSortModule,MatIconModule,CommonModule],
  templateUrl: './shared-table.html',
  styleUrl: './shared-table.css',
})
export class SharedTable implements OnChanges , AfterViewInit {

 @Input() data: any[] = [];
 @Input() columns:tableColumn[]=[];
 @Input() showFirstLastButtons = false;
 @Input() tableActions?:AppActions[]=[]
 @Input() totalRecords:number=0


@Output() pageChange = new EventEmitter<PageEvent>();
@Output() sortColumn= new EventEmitter<sortTable>();
@Output() actionClick=new EventEmitter<TableActionEvent>();

@ViewChild(MatSort) tableSort!: MatSort;

dataSource=new MatTableDataSource<any> ();
displayColumns:string[]=[]

ngOnChanges(changes: SimpleChanges): void {
   if (changes['data'] && this.data) {
    this.dataSource.data = [...this.data]; 
  }
    this.displayColumns=this.columns.filter(column=>!column.hidden).map(column=>column.key);
    if(this.tableActions && this.tableActions.length>0){
      this.displayColumns.push("actions")
    }
}

ngAfterViewInit(): void {

}

onPaginatorChange(pageEvent:PageEvent){
this.pageChange.emit(pageEvent);
}

getActionConfig(action:AppActions){
  return appActionsConfigurations[action]
}

onActionClick(action:AppActions,row:any){
   this.actionClick.emit({ action, row });
}
onSortChange(sortEvent: Sort) {
  const sortParam: sortTable = {
    sortColumn: sortEvent.active,
    sortAscending: sortEvent.direction === 'asc'
  };

  this.sortColumn.emit(sortParam);
} 
}
