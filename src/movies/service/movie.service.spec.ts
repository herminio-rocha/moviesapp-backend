import { Integer } from 'neo4j-driver';
import { MovieService } from './movie.service';
import { MovieRepository } from '../repository/movie.repository';

describe('MovieService', () => {
  const repository = {
    findMovies: jest.fn(),
    getTotalItems: jest.fn(),
  };
  const service = new MovieService(repository as unknown as MovieRepository);

  beforeEach(() => jest.resetAllMocks());

  it('passes pagination and maps Neo4j records', async () => {
    const fields: Record<string, unknown> = {
      title: 'The Matrix',
      year: Integer.fromNumber(1999),
      directors: ['The Wachowskis'],
      actors: ['Keanu Reeves'],
    };
    repository.findMovies.mockResolvedValue({
      records: [{ get: (key: string) => fields[key] }],
    });
    const pagination = { offset: 10, limit: 5 };
    await expect(service.getMovies(pagination)).resolves.toEqual([
      {
        title: 'The Matrix',
        year: 1999,
        directors: ['The Wachowskis'],
        actors: ['Keanu Reeves'],
      },
    ]);
    expect(repository.findMovies).toHaveBeenCalledWith(pagination);
  });

  it('returns an empty list for an empty page', async () => {
    repository.findMovies.mockResolvedValue({ records: [] });
    await expect(service.getMovies({ offset: 0, limit: 10 })).resolves.toEqual(
      [],
    );
  });

  it('returns the total from the repository', async () => {
    repository.getTotalItems.mockResolvedValue(42);
    await expect(service.getTotalMovies()).resolves.toBe(42);
  });
});
