import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name: 'userStatus'
})
export class UserStatusPipe implements PipeTransform{
    
    transform(userStatus: number): string {
        if (userStatus<3) {
            return 'lllllll'
        } 
        return 'maior que 3'
    }
}