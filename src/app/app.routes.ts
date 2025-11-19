import { Routes } from '@angular/router';
import { authGuard } from './components/auth/auth.guard';

export const routes: Routes = [
  {
    path:'',loadComponent: ()=> import('./components/accueil/accueil').then(m=>m.Accueil)
  },
  {
    path:'accounts',loadComponent: ()=> import('./components/accounts/accounts').then(m=>m.Accounts)
  },
  {
    path:'account-info',loadComponent: ()=> import('./components/my-account/my-account').then(m=>m.MyAccount),
    canActivate:[authGuard]
  },
  {
    path: 'create-account', loadComponent: ()=> import('./components/create-account/create-account').then(m=>m.CreateAccount),
    canActivate: [authGuard]
  },
  {
    path:'clients/register',loadComponent: ()=> import('./components/register/register').then(m=>m.Register)
  },
  {
    path:'clients/login',loadComponent: ()=> import('./components/login/login').then(m=>m.Login)
  },
  {
    path:'transactions/deposit',loadComponent: ()=> import('./components/transactions/deposit/deposit').then(m=>m.Deposit)
  },
  {
    path:'transactions/transfer',loadComponent: ()=> import('./components/transactions/transfer/transfer').then(m=>m.Transfer)
  },
  {
    path:'transactions/withdraw',loadComponent: ()=> import('./components/transactions/withdraw/withdraw').then(m=>m.Withdraw)
  }
];
