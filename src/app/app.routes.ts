import { Routes } from '@angular/router';
import { LoginComponent } from './components/auth/login/login.component';
import { SignupComponent } from './components/auth/signup/signup.component';
import { LayoutComponent } from './components/layout/layout.component';
import { DashboardComponent } from './components/layout/dashboard.component';
import { ExpenseListComponent } from './components/expense-list/expense-list.component';
import { SummaryComponent } from './components/shared/summary.component';

export const routes: Routes = [
  { 
    path: '', 
    redirectTo: 'login', 
    pathMatch: 'full' 
  },
  { 
    path: 'login', 
    component: LoginComponent
  },
  { 
    path: 'signup', 
    component: SignupComponent
  },
  { 
    path: '', 
    component: LayoutComponent,
    children: [
      { 
        path: 'dashboard', 
        component: DashboardComponent
      },
      { 
        path: 'expenses', 
        component: ExpenseListComponent
      },
      { 
        path: 'summary', 
        component: SummaryComponent
      }
    ]
  },
  { 
    path: '**', 
    redirectTo: 'login' 
  }
];