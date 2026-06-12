import { AuthService } from './../services/auth';
import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router)

  if(authService.buscarToken()) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};
