import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ClientRequest } from '../models/clientRequest.models';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { ClientResponse } from '../models/clientResponse.models';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { LoginRequest, LoginResponse } from '../models/login.models';
import { TokenService } from './token-service';

@Injectable({
  providedIn: 'root',
})
export class ClientService {

  private http = inject(HttpClient);
  private router = inject(Router);
  private toastr = inject(ToastrService);
  private tokenService = inject(TokenService);

  private apiUrl = 'http://localhost:8088/api/auth';


  // Inscription (PUBLIQUE)
  // auth.service.ts
register(clientData: ClientRequest): Observable<ClientResponse> {
  return this.http.post<ClientResponse>(
    `${this.apiUrl}/register`, // ✅ URL exacte: /api/auth/register
    clientData,
    {
      headers: {
        'Content-Type': 'application/json' // ✅ Header requis
      }
    }
  ).pipe(
    catchError(error => {
      console.error('Erreur d\'inscription:', error);
      if (error.status === 400) {
        // Gère les erreurs de validation (400)
        return throwError(() => new Error('Veuillez corriger les erreurs dans le formulaire.'));
      } else if (error.status === 403) {
        // Ne devrait pas arriver si la config est correcte
        return throwError(() => new Error('Accès refusé. Vérifiez les permissions.'));
      } else {
        return throwError(() => new Error('Une erreur est survenue.'));
      }
    })
  );
}


   // Connexion (PUBLIQUE)
  // auth.service.ts
login(credentials: LoginRequest): Observable<LoginResponse> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    });

    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials, { headers }).pipe(
      tap(response => {
        this.tokenService.setTokens(response);
      }),
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'Une erreur est survenue';
        if (error.status === 401) {
          errorMessage = 'Email ou mot de passe incorrect';
        } else if (error.status === 403) {
          errorMessage = 'Accès refusé. Vérifiez vos permissions.';
        } else if (error.error?.message) {
          errorMessage = error.error.message;
        }
        console.error('Erreur complète:', error);
        return throwError(() => new Error(errorMessage));
      })
    );
  }

}
