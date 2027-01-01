import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { Injectable } from '@angular/core';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService, private router: Router) {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    if (req.headers.get('No-Auth')?.toLowerCase() === 'true') {
      return next.handle(
        req.clone({ headers: req.headers.delete('No-Auth') })
      );
    }
    const token: any = this.authService.getToken();
    if (token !== 'undefined' && token !== null) {
      req = this.addToken(req, token);
    }
    return next.handle(req).pipe(
      catchError((err: HttpErrorResponse) => {
        console.log(err.status);
        if (err.status === 401) {
          this.authService.logout();
          return throwError(() => err);
        } else if (err.status === 403) {
          this.router.navigate(['/forbidden']);
        } else if (err.status === 404) {
          return throwError(() => err);
        }
        return throwError(() => 'Some thing is wrong');
      })
    );
  }

  private addToken(request: HttpRequest<any>, token: string) {
    return request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
  }
}
