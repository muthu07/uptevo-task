import { Routes } from '@angular/router';
import { UsersComponent } from './users/users.component';
import { UserdetailComponent } from './users/userdetail/userdetail.component';

export const routes: Routes = [
    {path: '', redirectTo: '/users', pathMatch:'full'},
    {path: 'users', component: UsersComponent},
    {path: 'user/:id', component: UserdetailComponent}
];
