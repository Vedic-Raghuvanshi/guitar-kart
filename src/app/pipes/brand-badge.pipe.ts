import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'brandBadge'
})
export class BrandBadgePipe implements PipeTransform {

  transform(value: string): string {
    if(!value){
    return '';
    }

 return value.toUpperCase() + ' 🎸';

  }
}
