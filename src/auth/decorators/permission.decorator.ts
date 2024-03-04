import { SetMetadata } from '@nestjs/common';

export const Permission = (
  ...permissions: Array<{ feature: string; permissions: Array<string> }>
) => {
  return SetMetadata('permissions', permissions);
};
