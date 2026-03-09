import { TestBed } from '@angular/core/testing';

import { VotiService } from './voti';

describe('Voti', () => {
  let service: VotiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VotiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
