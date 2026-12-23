import { Inject, OnApplicationShutdown } from '@nestjs/common';
import { NEO4J_DRIVER } from '../util/neo4j.constants';
import { Driver, session, Session } from 'neo4j-driver';

export class Neo4jService implements OnApplicationShutdown {
  constructor(@Inject(NEO4J_DRIVER) private readonly driver: Driver) {}

  async onApplicationShutdown() {
    await this.driver.close();
  }

  private getSession(database?: string): Session {
    return this.driver.session({
      database: database || 'neo4j',
      defaultAccessMode: session.READ,
    });
  }

  async read(
    cypher: string,
    params?: Record<string, unknown>,
    database?: string,
  ) {
    const session = this.getSession(database);
    try {
      return await session.run(cypher, params);
    } finally {
      await session.close();
    }
  }
}
