import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'custom',
  standalone: true,
})
export class CustomPipe implements PipeTransform {
  transform(value: string, type: 'reverse' | 'lettersOnly'): string {
    if (type === 'reverse') {
      return value.split('').reverse().join('');
    }
    if (type === 'lettersOnly') {
      return value.replace(/[^a-zA-Z]/g, '');
    }
    return value;
  }
}
