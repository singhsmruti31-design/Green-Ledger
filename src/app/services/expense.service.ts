import { Injectable, inject } from '@angular/core';
import { Firestore, collection, addDoc, updateDoc, doc, collectionSnapshots, query, where } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Expense, DailySummary } from '../models/expense.model';

@Injectable({
  providedIn: 'root'
})
export class ExpenseService {
  private firestore = inject(Firestore);

  constructor() {}

  getExpenses(): Observable<Expense[]> {
    const expensesRef = collection(this.firestore, 'expenses');
    return collectionSnapshots(expensesRef).pipe(
      map(snapshots => 
        snapshots.map(snap => ({ 
          id: snap.id, 
          ...snap.data() 
        } as Expense))
      )
    );
  }

  async addExpense(expense: Omit<Expense, 'id'>): Promise<void> {
    const expensesRef = collection(this.firestore, 'expenses');
    await addDoc(expensesRef, expense);
  }

  async updateExpense(id: string, data: Partial<Expense>): Promise<void> {
    const expenseRef = doc(this.firestore, 'expenses', id);
    await updateDoc(expenseRef, data);
  }

  async softDeleteExpense(id: string): Promise<void> {
    const expenseRef = doc(this.firestore, 'expenses', id);
    await updateDoc(expenseRef, { isDeleted: true });
  }

  async getDailySummary(date: string): Promise<DailySummary | null> {
    return null;
  }
}