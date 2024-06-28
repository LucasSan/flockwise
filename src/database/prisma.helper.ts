import { Prisma } from '@prisma/client';

export function extractLogLevel(): Prisma.LogLevel[] {
  const validLevels: Prisma.LogLevel[] = ['info', 'query', 'warn', 'error'];

  for (let i = 2; i < process.argv.length; i++) {
    // No need to look at the first two arguments as they are the executable (node) and second is the js-script
    const argument: any = process.argv[i];

    if (/^--log-levels?($|=.*$)/.test(argument)) {
      let levelArgument: any = null;

      if (argument.indexOf('=') > -1) {
        // If argument includes "=" (--log-level=warn)
        levelArgument = argument.split('=')[1];
      } else {
        // If argument doesn't include "=", look at the next CLI argument
        levelArgument = process.argv[i + 1];
      }

      if (!levelArgument) throw new Error('Missing log-level argument');
      if (levelArgument === 'verbose') return validLevels; // Return all levels if "verbose" in given

      const levels: Prisma.LogLevel[] = levelArgument.split(/,|;/); // Split log-levels by "," and ";" to allow for multiple log-levels

      for (let ii = 0; ii < levels.length; ii++) {
        if (!validLevels.includes(levels[ii]))
          throw new Error(`Invalid log-level argument "${levels[ii]}"`);
      }

      return levels;
    }
  }
  return ['warn', 'error']; // No "--log-level" argument given, fallback to ['warn', 'error']
  // return ['info', 'query', 'warn', 'error'];
}
