import { Test, TestingModule } from '@nestjs/testing';
import { RoteirosService } from './roteiros.service';

describe('RoteirosService', () => {
  let service: RoteirosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RoteirosService],
    }).compile();

    service = module.get<RoteirosService>(RoteirosService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
