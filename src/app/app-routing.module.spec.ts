import { Location } from '@angular/common';
import { Component } from '@angular/core';
import { TestBed, async } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AppRoutingModule } from './app-routing.module';
import { HomeComponent } from './views/home/home.component';

@Component({ template: '<router-outlet></router-outlet>' })
class HostComponent {}

describe('AppRoutingModule', () => {
  let router: Router;
  let location: Location;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [AppRoutingModule],
      declarations: [HostComponent, HomeComponent]
    }).compileComponents();

    router = TestBed.get(Router);
    location = TestBed.get(Location);
  }));

  it('should render the homepage at the site root', async(() => {
    const fixture = TestBed.createComponent(HostComponent);
    router.navigateByUrl('/').then(() => {
      fixture.detectChanges();
      expect(location.path()).toBe('');
      expect(fixture.debugElement.nativeElement.querySelector('h1').textContent).toContain('Your home,');
    });
  }));

  it('should send the old /home route back to the homepage', async(() => {
    router.navigateByUrl('/home').then(() => {
      expect(location.path()).toBe('');
    });
  }));

  it('should send retired blog routes back to the homepage', async(() => {
    router.navigateByUrl('/blog/finishing').then(() => {
      expect(location.path()).toBe('');
    });
  }));
});
