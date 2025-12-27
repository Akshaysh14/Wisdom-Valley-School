import { NgModule } from '@angular/core';
import { Policies } from './@pages/policies/policies';
import { routes } from './app.routes';
import { RouterModule } from '@angular/router';
import { Home } from './@pages/home/home';
import { CommonModule } from '@angular/common';
import { OurTeam } from './@pages/our-team/our-team';


@NgModule({
    imports: [
        Policies,
        OurTeam,
        Home,
        CommonModule,
        RouterModule.forRoot(routes),
    ],
})
export class AppModule {
}
