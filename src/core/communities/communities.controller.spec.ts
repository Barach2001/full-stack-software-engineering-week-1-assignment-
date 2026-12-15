import { Test, TestingModule } from '@nestjs/testing';
import { CommunitiesController } from './communities.controller';
import { CommunitiesService } from './communities.service';

describe('CommunitiesController', () => {
  let controller: CommunitiesController;
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommunitiesController], providers: [CommunitiesService],
    }).compile();
    controller = module.get<CommunitiesController>(CommunitiesController);
  });

  it('lists communities', () => expect(controller.findAll()).toEqual([]));
  it('creates and retrieves a community', () => {
    const created = controller.create({ name: 'Readers', description: 'Reading together', type: 'public' });
    expect(controller.findOne(created.id)).toEqual(created);
  });
});
