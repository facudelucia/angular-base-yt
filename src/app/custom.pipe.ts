import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name: 'custom',
    standalone: true
})
export class CustomPipe implements PipeTransform{
    transform(value: any) {
        return value + " -transformed"
    }
    
}