import { Routes } from '@angular/router';
import { Policies } from './@pages/policies/policies';
import { Home } from './@pages/home/home';
import { OurTeam } from './@pages/our-team/our-team';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'policies', component: Policies },
    { path: 'our-team', component: OurTeam },
];