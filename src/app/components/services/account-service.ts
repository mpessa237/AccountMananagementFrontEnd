import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { catchError, Observable, throwError } from 'rxjs';
import { AccountInfo, AccountRequest } from '../models/accountRequest.models';
import { AccountResponse } from '../models/accountResponse.models';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private http = inject(HttpClient);
  private toastr = inject(ToastrService);
  private apiUrl = 'http://localhost:8088/api/accounts';

  // Création de compte (nécessite authentification)
  createAccount(accountRequest: AccountRequest): Observable<AccountResponse> {
    return this.http.post<AccountResponse>(this.apiUrl, accountRequest).pipe(
      catchError((error) => {
        this.toastr.error(error.error?.message || 'Erreur lors de la création du compte');
        return throwError(() => error);
      })
    );
  }

  // Accès aux infos d'un compte (nécessite authentification)
  getAccountInfo(accountNumber: string): Observable<AccountInfo> {
    return this.http.get<AccountInfo>(`${this.apiUrl}/${accountNumber}`).pipe(
      catchError((error) => {
        let errorMessage = 'Erreur lors de la récupération des informations du compte';
        if (error.status === 403) {
          errorMessage = 'Accès non autorisé à ce compte';
        } else if (error.status === 404) {
          errorMessage = 'Compte non trouvé';
        } else if (error.error?.message) {
          errorMessage = error.error.message;
        }
        this.toastr.error(errorMessage);
        return throwError(() => new Error(errorMessage));
      })
    );
  }

}
