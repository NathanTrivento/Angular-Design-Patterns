import { AngularPreDirective } from './angular-pre.directive';
import { ElementRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';

describe('AngularPreDirective', () => {
  it('should create an instance', () => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: ElementRef,
          useValue: new ElementRef(document.createElement('pre')),
        },
      ],
    });
    const directive = TestBed.runInInjectionContext(() => new AngularPreDirective());
    expect(directive).toBeTruthy();
  });
});
