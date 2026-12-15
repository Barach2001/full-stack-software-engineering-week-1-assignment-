import { NotFoundException } from '@nestjs/common';
import { CommunitiesService } from './communities.service';

describe('CommunitiesService', () => {
  let service: CommunitiesService;
  beforeEach(() => { service = new CommunitiesService(); });

  it('creates a community with generated id and createdAt', () => {
    const result = service.create({ name: 'Tech Learners', description: 'Learn together', type: 'public' });
    expect(result.id).toBeTruthy();
    expect(result.createdAt).toBeInstanceOf(Date);
    expect(service.findOne(result.id)).toEqual(result);
  });

  it('filters by community name without case sensitivity', () => {
    service.create({ name: 'Tech Learners', description: 'A', type: 'public' });
    service.create({ name: 'Garden Club', description: 'B', type: 'private' });
    expect(service.findAll('TECH').map((item) => item.name)).toEqual(['Tech Learners']);
  });

  it('returns an empty array when there are no matches', () => {
    expect(service.findAll('missing')).toEqual([]);
  });

  it('throws NotFoundException when an id does not exist', () => {
    expect(() => service.findOne('unknown-id')).toThrow(NotFoundException);
  });
});
