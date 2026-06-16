import { AppActions } from "./appActions";

export const appActionsConfigurations :
 Record<AppActions,{icon:string , color:string}>=
{
    edit:{
        icon:"edit",
        color:"#1976d2"
    },
     add:{
        icon:"add",
        color:"#388e3c"
    },
     delete:{
        icon:"delete",
        color:"#d32f2f"
    },
     view:{
        icon:"visibility",
        color:"#455a64"
    }

}