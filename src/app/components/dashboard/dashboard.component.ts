import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ExpenseService } from '../../services/expense.service';
import { ExpenseFormDialogComponent } from '../expense-form-dialog/expense-form-dialog.component';
import { Expense } from '../../models/expense.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatDialogModule, RouterLink],
  template: `
    <div class="dashboard-container">
      <div class="header">
        <h1>Dashboard</h1>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon">💰</div>
          <h3>Total Expenses</h3>
          <p class="stat-value">₹{{ totalExpenses }}</p>
          <p class="stat-label">All Time</p>
        </div>

        <div class="stat-card">
          <div class="stat-icon">📊</div>
          <h3>Total Entries</h3>
          <p class="stat-value">{{ expenseCount }}</p>
          <p class="stat-label">Expense Records</p>
        </div>

        <div class="stat-card">
          <div class="stat-icon">📈</div>
          <h3>Average Expense</h3>
          <p class="stat-value">₹{{ averageExpense }}</p>
          <p class="stat-label">Per Transaction</p>
        </div>

        <div class="stat-card">
          <div class="stat-icon">💡</div>
          <h3>Top Category</h3>
          <p class="stat-value">{{ topCategory }}</p>
          <p class="stat-label">By Amount</p>
        </div>
      </div>

      <div class="action-buttons">
        <button mat-raised-button color="primary" (click)="openAddExpenseDialog()" class="action-btn">
          ➕ Add Expense
        </button>
        <button mat-raised-button color="accent" routerLink="/expenses" class="action-btn">
          📊 View All Expenses
        </button>
      </div>

      <div class="welcome-message">
        <h2>Welcome to GreenLedger! 🌿</h2>
        <p>Start tracking your expenses and manage your budget smartly.</p>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 2rem;
      background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
      min-height: 100vh;
      font-family: 'Poppins', sans-serif;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 3rem;
    }

    .header h1 {
      font-size: 2.5rem;
      color: #2c3e50;
      margin: 0;
      font-weight: 700;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
      margin-bottom: 3rem;
    }

    .stat-card {
      background: white;
      border-radius: 16px;
      padding: 2rem;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
      animation: slideUp 0.5s ease-out;
    }

    .stat-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
    }

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .stat-icon {
      font-size: 2.5rem;
      margin-bottom: 1rem;
    }

    .stat-card h3 {
      font-size: 1rem;
      color: #7f8c8d;
      margin: 0 0 0.5rem 0;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .stat-value {
      font-size: 2rem;
      color: #667eea;
      margin: 0.5rem 0;
      font-weight: 700;
    }

    .stat-label {
      color: #bdc3c7;
      font-size: 0.85rem;
      margin: 0;
    }

    .action-buttons {
      display: flex;
      gap: 1rem;
      margin-bottom: 3rem;
      flex-wrap: wrap;
    }

    .action-btn {
      height: 48px;
      font-size: 1rem;
      font-weight: 600;
      border-radius: 12px;
      transition: all 0.3s ease;
    }

    .action-btn:hover {
      transform: translateY(-4px);
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
    }

    .welcome-message {
      background: white;
      border-radius: 16px;
      padding: 2rem;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
      text-align: center;
    }

    .welcome-message h2 {
      color: #2c3e50;
      margin: 0 0 0.5rem 0;
      font-size: 1.8rem;
    }

    .welcome-message p {
      color: #7f8c8d;
      margin: 0;
      font-size: 1rem;
    }

    @media (max-width: 768px) {
      .dashboard-container {
        padding: 1rem;
      }

      .header h1 {
        font-size: 1.8rem;
      }

      .stats-grid {
        grid-template-columns: 1fr;
        gap: 1rem;
      }

      .action-buttons {
        flex-direction: column;
      }

      .action-btn {
        width: 100%;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  totalExpenses = 0;
  expenseCount = 0;
  averageExpense = 0;
  topCategory = 'N/A';

  private authService = inject(AuthService);
  private expenseService = inject(ExpenseService);
  private router = inject(Router);
  private dialog = inject(MatDialog);

  ngOnInit() {
    this.loadDashboardData();
  }

  loadDashboardData() {
    this.expenseService.getExpenses().subscribe((expenses: Expense[]) => {
      if (expenses && expenses.length > 0) {
        const activeExpenses = expenses.filter(e => !e.isDeleted);
        this.expenseCount = activeExpenses.length;
        this.totalExpenses = activeExpenses.reduce((sum, exp) => sum + (exp.amount || 0), 0);
        this.averageExpense = this.expenseCount > 0 ? Math.round(this.totalExpenses / this.expenseCount) : 0;
        
        const categoryMap: { [key: string]: number } = {};
        activeExpenses.forEach(exp => {
          categoryMap[exp.category] = (categoryMap[exp.category] || 0) + exp.amount;
        });
        this.topCategory = Object.keys(categoryMap).length > 0 
          ? Object.keys(categoryMap).reduce((a, b) => categoryMap[a] > categoryMap[b] ? a : b)
          : 'N/A';
      }
    });
  }

  openAddExpenseDialog() {
    this.dialog.open(ExpenseFormDialogComponent, {
      width: '500px',
      maxWidth: '90vw'
    }).afterClosed().subscribe((result) => {
      if (result) {
        this.expenseService.addExpense(result).then(() => {
          this.loadDashboardData();
        }).catch(err => console.error('Error adding expense:', err));
      }
    });
  }
}