import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ErpSolution } from './erp-solution/erp-solution';
import { AboutUs } from './about-us/about-us';
import { ContactUs } from './contact-us/contact-us';
import { CaseStudies } from './case-studies/case-studies';
import { News } from './news/news';

const routes: Routes = [
  {path:"", component: ErpSolution},
  {path:"about-us", component:AboutUs},
  {path:"contact-us", component:ContactUs},
  {path:"case-studies", component:CaseStudies},
  {path:"news", component:News}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
