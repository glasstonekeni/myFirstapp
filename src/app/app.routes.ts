import { Routes } from '@angular/router';
import { HomePage } from './home-page/home-page';
import { Viewrestaurant } from './viewrestaurant/viewrestaurant';
import { Biryanitypes } from './biryanitypes/biryanitypes';


export const routes: Routes = [
    {
        path:'',
        component:HomePage
    },
    {
        path:'restaurantdetails/:id',
        component:Viewrestaurant
    },
    {
    path: 'biryanitypes/:name',
    component: Biryanitypes
  }
];