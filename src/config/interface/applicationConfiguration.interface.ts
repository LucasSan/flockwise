export type Protocol = 'http' | 'https';

interface ServiceEndpoint {
  internal: {
    host: string;
    port: number;
    protocol: Protocol;
  };
}

export type DatabaseProvider = 'mysql';

export interface Database {
  provider: DatabaseProvider;
  host: string;
  port: string;
  database: string;
  user: string;
  password: string;
}

export interface ApplicationConfiguration {
  common: {
    serviceEndpoints: {
      api: ServiceEndpoint;
      auth: ServiceEndpoint;
      mastery: ServiceEndpoint;
    };
    auth: {
      internalValidationKey: string;
    };
  };
  database: Database;
}
