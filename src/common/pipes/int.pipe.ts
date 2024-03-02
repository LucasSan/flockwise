import { PipeTransform, Injectable, ArgumentMetadata } from '@nestjs/common';

@Injectable()
export class IntDefaultValuePipe implements PipeTransform {
  transform(value: string, metadata: ArgumentMetadata): any {
    const val = parseInt(value, 10);
    return isNaN(val) ? null : val;
  }
}
