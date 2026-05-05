import { Injectable } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  
  // Check if user is logged in
  const isLoggedIn = localStorage.getItem('gl_loggedIn') === 'true';
  const sessionExpiry = localStorage.getItem('gl_sessionExpiry');
  
  if (isLoggedIn && sessionExpiry) {
    const expiryTime = new Date(sessionExpiry);
    if (expiryTime > new Date()) {
      return true; // Session valid
    }
  }
  
  // Session expired or not logged in
  localStorage.removeItem('gl_loggedIn');
  localStorage.removeItem('gl_sessionExpiry');
  router.navigate(['/login']);
  return false;
};