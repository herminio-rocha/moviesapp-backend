import { isInt } from 'neo4j-driver';
import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Movie {
  @Field()
  title: string;

  @Field()
  year: number;

  @Field(() => [String])
  directors: string[];

  @Field(() => [String])
  actors: string[];
}

export function mapNeo4jRecordToMovie(record: {
  get(key: string): unknown;
}): Movie {
  const year = record.get('year');
  return {
    title: record.get('title') as string,
    year: isInt(year) ? year.toNumber() : (year as number),
    directors: record.get('directors') as string[],
    actors: record.get('actors') as string[],
  };
}
