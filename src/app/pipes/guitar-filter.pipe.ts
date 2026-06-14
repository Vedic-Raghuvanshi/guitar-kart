import { Pipe, PipeTransform } from '@angular/core';
import { Guitar } from '../models/guitar.model';

@Pipe({
  name: 'guitarFilter'
})
export class GuitarFilterPipe implements PipeTransform {

  transform(guitars: Guitar[], searchText: string): Guitar[] {
    if(!guitars) {
      return [];
  }
  if (!searchText) {
    return guitars;
  }

  searchText = searchText.toLowerCase();

  return guitars.filter( guitar =>
    guitar.name.toLowerCase().includes(searchText) ||
    guitar.brand.toLowerCase().includes(searchText)
  );

}
}
