import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { Expense } from '../../models/expense.model';

@Component({
  selector: 'app-expense-form-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="dialog-container">
      <h2>➕ Add New Expense</h2>
      
      <form [formGroup]="expenseForm" (ngSubmit)="onSave()" class="expense-form">
        
        <!-- Date -->
        <div class="form-group">
          <label>📅 Date *</label>
          <input type="date" formControlName="date" class="form-input">
        </div>

        <!-- Description -->
        <div class="form-group">
          <label>📝 Description *</label>
          <input type="text" formControlName="description" placeholder="What did you spend on?" class="form-input">
        </div>

        <!-- Category -->
        <div class="form-group">
          <label>🏷️ Category *</label>
          <select formControlName="category" class="form-input">
            <option value="Food">🍔 Food</option>
            <option value="Travel">🚗 Travel</option>
            <option value="Office">💼 Office</option>
            <option value="Utilities">💡 Utilities</option>
            <option value="Other">📦 Other</option>
          </select>
        </div>

        <!-- Amount -->
        <div class="form-group">
          <label>💰 Amount *</label>
          <div class="amount-input">
            <span>₹</span>
            <input type="number" formControlName="amount" placeholder="Enter amount" class="form-input">
          </div>
        </div>

        <!-- Payment Mode -->
        <div class="form-group">
          <label>💳 Payment Mode *</label>
          <select formControlName="paymentMode" class="form-input">
            <option value="Cash">💵 Cash</option>
            <option value="UPI">📱 UPI</option>
            <option value="Card">💳 Card</option>
          </select>
        </div>

        <!-- Buttons -->
        <div class="form-actions">
          <button type="button" (click)="onCancel()" class="btn btn-cancel">Cancel</button>
          <button type="submit" [disabled]="!expenseForm.valid" class="btn btn-primary">✓ Save Expense</button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .dialog-container {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      min-width: 500px;
      font-family: 'Poppins', sans-serif;
    }

    h2 {
      color: #2c3e50;
      font-weight: 700;
      margin: 0 0 2rem 0;
      font-size: 1.5rem;
    }

    .expense-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .form-group label {
      font-weight: 600;
      color: #2c3e50;
      font-size: 0.95rem;
    }

    .form-input {
      padding: 12px 15px;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 1rem;
      font-family: 'Poppins', sans-serif;
      transition: all 0.3s ease;
      background: white;
      color: #2c3e50;
    }

    .form-input:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .form-input:hover {
      border-color: #667eea;
    }

    .amount-input {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      padding: 0 10px;
      transition: all 0.3s ease;
    }

    .amount-input:focus-within {
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .amount-input span {
      font-weight: 600;
      color: #667eea;
      font-size: 1.1rem;
    }

    .amount-input input {
      flex: 1;
      border: none;
      padding: 12px 0;
      font-size: 1rem;
      font-family: 'Poppins', sans-serif;
      background: transparent;
      color: #2c3e50;
    }

    .amount-input input:focus {
      outline: none;
    }

    .form-actions {
      display: flex;
      gap: 1rem;
      margin-top: 2rem;
      border-top: 1px solid #e0e0e0;
      padding-top: 1.5rem;
      justify-content: flex-end;
    }

    .btn {
      padding: 12px 24px;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      font-family: 'Poppins', sans-serif;
    }

    .btn-cancel {
      background: #ecf0f1;
      color: #2c3e50;
    }

    .btn-cancel:hover {
      background: #bdc3c7;
    }

    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }

    .btn-primary:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
    }

    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    @media (max-width: 600px) {
      .dialog-container {
        min-width: 90vw;
        padding: 1.5rem;
      }

      .form-actions {
        flex-direction: column;
      }

      .btn {
        width: 100%;
      }
    }
  `]
})
export class ExpenseFormDialogComponent implements OnInit {
  expenseForm!: FormGroup;
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<ExpenseFormDialogComponent>);

  ngOnInit() {
    const today = new Date().toISOString().split('T')[0];
    this.expenseForm = this.fb.group({
      date: [today, Validators.required],
      description: ['', [Validators.required, Validators.minLength(3)]],
      category: ['Food', Validators.required],
      amount: ['', [Validators.required, Validators.min(1)]],
      paymentMode: ['Cash', Validators.required]
    });
  }

  onSave() {
    if (this.expenseForm.valid) {
      const formValue = this.expenseForm.value;

      const expense: Omit<Expense, 'id'> = {
        date: formValue.date,
        description: formValue.description,
        category: formValue.category,
        amount: parseFloat(formValue.amount),
        paymentMode: formValue.paymentMode,
        isDeleted: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      console.log('Saving expense:', expense);
      this.dialogRef.close(expense);
    }
  }

  onCancel() {
    this.dialogRef.close();
  }
}