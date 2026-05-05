import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { ExpenseService } from '../../services/expense.service';
import { Expense } from '../../models/expense.model';

@Component({
  selector: 'app-summary',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  template: `
    <div class="summary-container">
      <h1>Expense Summary</h1>

      <div class="summary-grid">
        <mat-card class="summary-card">
          <h3>💰 Total Expenses</h3>
          <p class="value">₹{{ totalExpenses }}</p>
          <p class="label">All Expenses</p>
        </mat-card>

        <mat-card class="summary-card">
          <h3>🍔 Food</h3>
          <p class="value">₹{{ categoryTotals['Food'] || 0 }}</p>
          <p class="label">{{ getCategoryPercentage('Food') }}% of total</p>
        </mat-card>

        <mat-card class="summary-card">
          <h3>🚗 Travel</h3>
          <p class="value">₹{{ categoryTotals['Travel'] || 0 }}</p>
          <p class="label">{{ getCategoryPercentage('Travel') }}% of total</p>
        </mat-card>

        <mat-card class="summary-card">
          <h3>💼 Office</h3>
          <p class="value">₹{{ categoryTotals['Office'] || 0 }}</p>
          <p class="label">{{ getCategoryPercentage('Office') }}% of total</p>
        </mat-card>

        <mat-card class="summary-card">
          <h3>💡 Utilities</h3>
          <p class="value">₹{{ categoryTotals['Utilities'] || 0 }}</p>
          <p class="label">{{ getCategoryPercentage('Utilities') }}% of total</p>
        </mat-card>

        <mat-card class="summary-card">
          <h3>📦 Other</h3>
          <p class="value">₹{{ categoryTotals['Other'] || 0 }}</p>
          <p class="label">{{ getCategoryPercentage('Other') }}% of total</p>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .summary-container {
      padding: 2rem;
      background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
      min-height: 100vh;
      font-family: 'Poppins', sans-serif;
    }

    h1 {
      font-size: 2.5rem;
      color: #2c3e50;
      margin-bottom: 2rem;
      font-weight: 700;
    }

    .summary-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
    }

    .summary-card {
      border-radius: 16px;
      padding: 2rem;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
      text-align: center;
    }

    .summary-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
    }

    .summary-card h3 {
      color: #7f8c8d;
      margin: 0 0 1rem 0;
      font-size: 1.1rem;
      font-weight: 600;
    }

    .value {
      font-size: 2rem;
      color: #667eea;
      margin: 0.5rem 0;
      font-weight: 700;
    }

    .label {
      color: #bdc3c7;
      margin: 0;
      font-size: 0.9rem;
    }

    @media (max-width: 768px) {
      .summary-container {
        padding: 1rem;
      }

      h1 {
        font-size: 1.8rem;
      }

      .summary-grid {
        grid-template-columns: 1fr;
        gap: 1rem;
      }
    }
  `]
})
export class SummaryComponent implements OnInit {
  totalExpenses = 0;
  categoryTotals: { [key: string]: number } = {};

  private expenseService = inject(ExpenseService);

  ngOnInit() {
    this.loadSummary();
  }

  loadSummary() {
    this.expenseService.getExpenses().subscribe((expenses: Expense[]) => {
      const activeExpenses = expenses.filter(e => !e.isDeleted);
      this.totalExpenses = activeExpenses.reduce((sum, exp) => sum + exp.amount, 0);

      this.categoryTotals = {
        'Food': 0,
        'Travel': 0,
        'Office': 0,
        'Utilities': 0,
        'Other': 0
      };

      activeExpenses.forEach(exp => {
        if (this.categoryTotals[exp.category] !== undefined) {
          this.categoryTotals[exp.category] += exp.amount;
        }
      });
    });
  }

  getCategoryPercentage(category: string): number {
    if (this.totalExpenses === 0) return 0;
    return Math.round((this.categoryTotals[category] || 0) / this.totalExpenses * 100);
  }
}