import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { ErpSolution } from './erp-solution/erp-solution';
import { AboutUs } from './about-us/about-us';
import { ContactUs } from './contact-us/contact-us';
import { CaseStudies } from './case-studies/case-studies';
import { News } from './news/news';
import { Navbar } from './navbar/navbar';

@NgModule({
  declarations: [
    App,
    ErpSolution,
    AboutUs,
    ContactUs,
    CaseStudies,
    News,
    Navbar
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [App]
})
export class AppModule { }
