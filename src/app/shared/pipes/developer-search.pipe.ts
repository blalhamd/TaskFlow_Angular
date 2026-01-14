import { Pipe, PipeTransform } from '@angular/core';
import { DeveloperViewModel } from '../interfaces/developer-view.model';

@Pipe({
  name: 'developerSearch',
})
export class DeveloperSearchPipe implements PipeTransform {
  transform(
    developers: DeveloperViewModel[],
    searchValue: string
  ): DeveloperViewModel[] {
    return developers.filter((x) =>
      x.fullName.toLowerCase().includes(searchValue.toLowerCase())
    );
  }
}
