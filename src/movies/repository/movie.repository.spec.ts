import { Integer } from 'neo4j-driver';
import { Neo4jService } from '../../neo4j/service/neo4j.service';
import { MovieRepository } from './movie.repository';

describe('MovieRepository', () => {
  const neo4j = { read: jest.fn() };
  const repository = new MovieRepository(neo4j as unknown as Neo4jService);

  beforeEach(() => jest.resetAllMocks());

  it('uses integer parameters for pagination', async () => {
    neo4j.read.mockResolvedValue({ records: [] });
    await repository.findMovies({ offset: 5, limit: 10 });
    expect(neo4j.read).toHaveBeenCalledWith(expect.any(String), {
      offset: Integer.fromNumber(5),
      limit: Integer.fromNumber(10),
    });
  });

  it('converts the Neo4j total to a number', async () => {
    neo4j.read.mockResolvedValue({
      records: [{ get: () => Integer.fromNumber(42) }],
    });
    await expect(repository.getTotalItems()).resolves.toBe(42);
  });
});
