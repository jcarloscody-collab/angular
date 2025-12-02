import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name: 'statusClass'
})
export class StatusClassPipe implements PipeTransform {
    transform(param: string) {
      return  param.toLocaleUpperCase() + '  -----  ' + 1000
    }
}