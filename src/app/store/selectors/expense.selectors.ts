import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ExpenseState } from '../reducers/expense.reducer';
import { Expense } from '../../models/expense.model';

export const selectExpenseState = createFeatureSelector<ExpenseState>('expenses');

export const selectAllExpenses = createSelector(
  selectExpenseState,
  (state: ExpenseState) => state.expenses
);

export const selectExpenseLoading = createSelector(
  selectExpenseState,
  (state: ExpenseState) => state.loading
);

export const selectExpenseError = createSelector(
  selectExpenseState,
  (state: ExpenseState) => state.error
);

export const selectFilter = createSelector(
  selectExpenseState,
  (state: ExpenseState) => state.filter
);

// Filtered expenses selector
export const selectFilteredExpenses = createSelector(
  selectAllExpenses,
  selectFilter,
  (expenses: Expense[], filter) => {
    return expenses.filter(expense => {
      const matchSearch = expense.description
        .toLowerCase()
        .includes(filter.searchText.toLowerCase());
      
      const matchCategory = !filter.category || expense.category === filter.category;
      
      const matchDate = (!filter.dateFrom || expense.date >= filter.dateFrom) &&
                       (!filter.dateTo || expense.date <= filter.dateTo);
      
      return matchSearch && matchCategory && matchDate && !expense.isDeleted;
    });
  }
);

export const selectTotalAmount = createSelector(
  selectFilteredExpenses,
  (expenses: Expense[]) => 
    expenses.reduce((sum, e) => sum + e.amount, 0)
);