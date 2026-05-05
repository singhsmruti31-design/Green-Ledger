import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, switchMap, mergeMap } from 'rxjs/operators';
import * as ExpenseActions from '../actions/expense.actions';
import { ExpenseService } from '../../services/expense.service';
import { Expense } from '../../models/expense.model';

@Injectable()
export class ExpenseEffects {
  private actions$ = inject(Actions);
  private expenseService = inject(ExpenseService);

  loadExpenses$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ExpenseActions.loadExpenses),
      switchMap(() =>
        this.expenseService.getExpenses().pipe(
          map((expenses: Expense[]) =>
            ExpenseActions.loadExpensesSuccess({ expenses })
          ),
          catchError(error =>
            of(ExpenseActions.loadExpensesFailure({ 
              error: error.message 
            }))
          )
        )
      )
    )
  );

  addExpense$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ExpenseActions.addExpense),
      mergeMap(({ expense }) =>
        this.expenseService.addExpense(expense).then(() => {
          return ExpenseActions.loadExpenses();
        }).catch(error =>
          ExpenseActions.loadExpensesFailure({ 
            error: error.message 
          })
        )
      )
    )
  );

  updateExpense$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ExpenseActions.updateExpense),
      mergeMap(({ id, data }) =>
        this.expenseService.updateExpense(id, data).then(() => {
          return ExpenseActions.loadExpenses();
        }).catch(error =>
          ExpenseActions.loadExpensesFailure({ 
            error: error.message 
          })
        )
      )
    )
  );

  deleteExpense$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ExpenseActions.deleteExpense),
      mergeMap(({ id }) =>
        this.expenseService.softDeleteExpense(id).then(() => {
          return ExpenseActions.loadExpenses();
        }).catch(error =>
          ExpenseActions.loadExpensesFailure({ 
            error: error.message 
          })
        )
      )
    )
  );
}