import { Controller } from "./controller";
import { ControllerMethods } from "./controllersMethods";

export interface Dependancy{
    dependsOn: string;
    paramKey:string
}