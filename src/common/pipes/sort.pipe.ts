import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class ParseSortPipe implements PipeTransform {
  transform(value?: string | null): { [key: string]: string } | void {
    if (!value) {
      return;
    }

    try {
      JSON.parse(value);
    } catch (e) {
      throw new BadRequestException('Invalid JSON format');
    }

    const json = JSON.parse(value);

    return Object.keys(json).reduce(
      (result: { [key: string]: string }, key) => {
        if (typeof json[key] === 'string') {
          result[key] = JSON.stringify(json[key]).toLowerCase();
        }

        return result;
      },
      {},
    );
  }
}
