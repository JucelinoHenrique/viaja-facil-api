import { Test, TestingModule } from '@nestjs/testing';
import { RoteirosController } from './roteiros.controller';

describe('RoteirosController', () => {
  let controller: RoteirosController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RoteirosController],
    }).compile();

    controller = module.get<RoteirosController>(RoteirosController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
