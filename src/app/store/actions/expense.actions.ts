import { createAction, props } from '@ngrx/store';
import { Expense } from '../../models/expense.model';

export const loadExpenses = createAction(
  '[Expense] Load Expenses'
);

export const loadExpensesSuccess = createAction(
  '[Expense] Load Expenses Success',
  props<{ expenses: Expense[] }>()
);

export const loadExpensesFailure = createAction(
  '[Expense] Load Expenses Failure',
  props<{ error: string }>()
);

export const addExpense = createAction(
  '[Expense] Add Expense',
  props<{ expense: Omit<Expense, 'id'> }>()
);

export const addExpenseSuccess = createAction(
  '[Expense] Add Expense Success',
  props<{ expense: Expense }>()
);

export const updateExpense = createAction(
  '[Expense] Update Expense',
  props<{ id: string; data: Partial<Expense> }>()
);

export const deleteExpense = createAction(
  '[Expense] Delete Expense',
  props<{ id: string }>()
);

export const setFilter = createAction(
  '[Expense] Set Filter',
  props<{ filter: ExpenseFilter }>()
);

export interface ExpenseFilter {
  searchText: string;
  category?: string;
  dateFrom?: string;
  dateTo?: string;
}