import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialog } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { ExpenseService } from '../../services/expense.service';
import { Expense } from '../../models/expense.model';
import { ExpenseFormDialogComponent } from '../expense-form-dialog/expense-form-dialog.component';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-expense-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatCardModule,
    MatInputModule,
    MatFormFieldModule,
    FormsModule
  ],
  template: `
    <div class="expense-container">
      <div class="header">
        <h1>My Expenses</h1>
        <button mat-raised-button color="primary" (click)="openAddExpenseDialog()">➕ Add Expense</button>
      </div>

      <mat-card class="expense-card">
        <mat-form-field appearance="outline" class="search-field">
          <mat-label>Search Expenses</mat-label>
          <input matInput placeholder="Search by description..." [(ngModel)]="searchText" (ngModelChange)="filterExpenses()">
        </mat-form-field>

        <div class="table-wrapper">
          <table mat-table [dataSource]="filteredExpenses" class="expense-table">
            <!-- Date Column -->
            <ng-container matColumnDef="date">
              <th mat-header-cell *matHeaderCellDef>Date</th>
              <td mat-cell *matCellDef="let element">{{ element.date }}</td>
            </ng-container>

            <!-- Description Column -->
            <ng-container matColumnDef="description">
              <th mat-header-cell *matHeaderCellDef>Description</th>
              <td mat-cell *matCellDef="let element">{{ element.description }}</td>
            </ng-container>

            <!-- Category Column -->
            <ng-container matColumnDef="category">
              <th mat-header-cell *matHeaderCellDef>Category</th>
              <td mat-cell *matCellDef="let element">
                <span class="category-badge">{{ element.category }}</span>
              </td>
            </ng-container>

            <!-- Amount Column -->
            <ng-container matColumnDef="amount">
              <th mat-header-cell *matHeaderCellDef>Amount</th>
              <td mat-cell *matCellDef="let element" class="amount">₹{{ element.amount }}</td>
            </ng-container>

            <!-- Mode Column -->
            <ng-container matColumnDef="mode">
              <th mat-header-cell *matHeaderCellDef>Mode</th>
              <td mat-cell *matCellDef="let element">{{ element.paymentMode }}</td>
            </ng-container>

            <!-- Actions Column -->
            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let element">
                <button mat-icon-button color="warn" (click)="deleteExpense(element.id)" title="Delete">
                  🗑️
                </button>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
          </table>

          <div *ngIf="filteredExpenses.length === 0" class="no-data">
            <p>No expenses found. Start by adding your first expense! 💰</p>
          </div>
        </div>
      </mat-card>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }

    .expense-container {
      padding: 2rem;
      background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
      min-height: 100vh;
      font-family: 'Poppins', sans-serif;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .header h1 {
      font-size: 2.5rem;
      color: #2c3e50;
      margin: 0;
      font-weight: 700;
    }

    .expense-card {
      border-radius: 16px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
      padding: 2rem;
      background: white;
    }

    .search-field {
      width: 100%;
      margin-bottom: 2rem;
    }

    .table-wrapper {
      overflow-x: auto;
    }

    .expense-table {
      width: 100%;
      border-collapse: collapse;
    }

    .category-badge {
      display: inline-block;
      padding: 0.4rem 0.8rem;
      background: #667eea;
      color: white;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 600;
    }

    .amount {
      font-weight: 700;
      color: #667eea;
      font-size: 1.1rem;
    }

    th {
      background: #f5f7fa;
      font-weight: 700;
      color: #2c3e50;
      padding: 1rem;
      text-align: left;
      border-bottom: 2px solid #e0e0e0;
    }

    td {
      padding: 1rem;
      border-bottom: 1px solid #e0e0e0;
    }

    tr:hover {
      background: #f9f9f9;
    }

    button[mat-icon-button] {
      cursor: pointer;
      padding: 0.5rem;
      font-size: 1.2rem;
      transition: all 0.3s ease;
    }

    button[mat-icon-button]:hover {
      transform: scale(1.2);
    }

    button[mat-raised-button] {
      height: 48px;
      font-size: 1rem;
      font-weight: 600;
      border-radius: 12px;
      background: linear-gradient(135deg, #667eea, #764ba2) !important;
      color: white !important;
    }

    button[mat-raised-button]:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
    }

    .no-data {
      text-align: center;
      padding: 3rem 1rem;
      color: #7f8c8d;
    }

    @media (max-width: 768px) {
      .expense-container {
        padding: 1rem;
      }

      .header {
        flex-direction: column;
        align-items: stretch;
      }

      .header h1 {
        font-size: 1.8rem;
      }

      .expense-table {
        font-size: 0.9rem;
      }

      th, td {
        padding: 0.75rem;
      }
    }
  `]
})
export class ExpenseListComponent implements OnInit {
  displayedColumns: string[] = ['date', 'description', 'category', 'amount', 'mode', 'actions'];
  expenses: Expense[] = [];
  filteredExpenses: Expense[] = [];
  searchText = '';

  private expenseService = inject(ExpenseService);
  private dialog = inject(MatDialog);

  ngOnInit() {
    this.loadExpenses();
  }

  loadExpenses() {
    this.expenseService.getExpenses().subscribe((expenses: Expense[]) => {
      this.expenses = expenses.filter(e => !e.isDeleted);
      this.filterExpenses();
    });
  }

  filterExpenses() {
    if (this.searchText.trim() === '') {
      this.filteredExpenses = this.expenses;
    } else {
      this.filteredExpenses = this.expenses.filter(e =>
        e.description.toLowerCase().includes(this.searchText.toLowerCase()) ||
        e.category.toLowerCase().includes(this.searchText.toLowerCase())
      );
    }
  }

  openAddExpenseDialog() {
    this.dialog.open(ExpenseFormDialogComponent, {
      width: '500px',
      maxWidth: '90vw'
    }).afterClosed().subscribe((result) => {
      if (result) {
        this.expenseService.addExpense(result).then(() => {
          this.loadExpenses();
        }).catch(err => {
          console.error('Error adding expense:', err);
          alert('Error adding expense');
        });
      }
    });
  }

  deleteExpense(id: string) {
    if (confirm('Are you sure you want to delete this expense? ❌')) {
      this.expenseService.softDeleteExpense(id).then(() => {
        alert('✓ Expense deleted successfully!');
        this.loadExpenses();
      }).catch(err => {
        console.error('Delete error:', err);
        alert('Error deleting expense: ' + err.message);
      });
    }
  }
}