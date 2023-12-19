import {
  ApplicationConfiguration,
  DatabaseProvider,
  Protocol,
} from './interface/applicationConfiguration.interface';

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace NodeJS {
    interface Process {
      serviceConfig: ApplicationConfiguration;
    }
  }
}

let config: ApplicationConfiguration;

export async function initializeConfigurations(): Promise<void> {
  if (!process.env.MYSQL_USER) {
    throw new Error(
      'No database user configured. Is read from env "MYSQL_USER"',
    );
  }

  if (!process.env.SERVICE_MASTERY_MYSQL_DATABASE) {
    throw new Error(
      'No database configured. Is read from env "SERVICE_MASTERY_MYSQL_DATABASE"',
    );
  }

  config = {
    common: {
      serviceEndpoints: {
        api: {
          internal: {
            host: process.env.SERVICE_API_HOST || 'localhost',
            port: parsePort(process.env.SERVICE_API_PORT) || 55101,
            protocol: parseProtocol(process.env.SERVICE_API_PROTOCOL) || 'http',
          },
        },
        auth: {
          internal: {
            host: process.env.SERVICE_AUTH_HOST || 'localhost',
            port: parsePort(process.env.SERVICE_AUTH_PORT) || 55103,
            protocol:
              parseProtocol(process.env.SERVICE_AUTH_PROTOCOL) || 'http',
          },
        },
        mastery: {
          internal: {
            host: process.env.SERVICE_MASTERY_HOST || 'localhost',
            port: parsePort(process.env.SERVICE_MASTERY_PORT) || 3000,
            protocol:
              parseProtocol(process.env.SERVICE_MASTERY_PROTOCOL) || 'http',
          },
        },
      },
      auth: {
        internalValidationKey:
          process.env.AUTH_INTERNAL_VALIDATION_KEY || 'internalValidationKey',
      },
    },
    database: {
      provider: (process.env.DATABASE_PROVIDER as DatabaseProvider) || 'mysql',
      host: process.env.MYSQL_HOST || 'localhost',
      user: process.env.MYSQL_USER,
      port: process.env.MYSQL_PORT || '3306',
      database: process.env.SERVICE_MASTERY_MYSQL_DATABASE || 'service-mastery',
      password: process.env.MYSQL_PASSWORD || '',
    },
  };
}

function parsePort(str: string | undefined): number | null {
  if (str === undefined || str === null) {
    return null;
  }

  const parsedNumber = parseInt(str);

  if (isNaN(parsedNumber)) {
    return null;
  }

  return parsedNumber;
}

function parseProtocol(str: string | undefined): Protocol | null {
  const isProtocol = str === 'http' || str === 'https';
  return isProtocol ? str : null;
}

export default (): ApplicationConfiguration => {
  if (!config) {
    throw new Error(
      'Configuration not initialized. Call initializeConfigurations before bootstrap',
    );
  }
  return config;
};
