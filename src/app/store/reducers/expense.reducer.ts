import { createReducer, on } from '@ngrx/store';
import { Expense } from '../../models/expense.model';
import * as ExpenseActions from '../actions/expense.actions';
export interface ExpenseState {
  expenses: Expense[];
  loading: boolean;
  error: string | null;
  filter: {
    searchText: string;
    category?: string;
    dateFrom?: string;
    dateTo?: string;
  };
}

export const initialState: ExpenseState = {
  expenses: [],
  loading: false,
  error: null,
  filter: {
    searchText: ''
  }
};

export const expenseReducer = createReducer(
  initialState,
  
  on(ExpenseActions.loadExpenses, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  
  on(ExpenseActions.loadExpensesSuccess, (state, { expenses }) => ({
    ...state,
    expenses,
    loading: false
  })),
  
  on(ExpenseActions.loadExpensesFailure, (state, { error }) => ({
    ...state,
    error,
    loading: false
  })),
  
  on(ExpenseActions.addExpenseSuccess, (state, { expense }) => ({
    ...state,
    expenses: [expense, ...state.expenses]
  })),
  
  on(ExpenseActions.setFilter, (state, { filter }) => ({
    ...state,
    filter
  }))
);