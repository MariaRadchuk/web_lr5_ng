import { TestBed } from '@angular/core/testing';

import { Array } from './array';

describe('Array', () => {
  let service: Array;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Array);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
