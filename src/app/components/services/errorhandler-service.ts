import { HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root',
})
export class ErrorhandlerService {

    private toastr = inject(ToastrService);

    handleError(error: HttpErrorResponse): void {
    if (error.error instanceof ErrorEvent) {
      this.toastr.error('Une erreur est survenue: ' + error.error.message);
    } else {
      this.toastr.error(error.error?.message || 'Une erreur est survenue.');
    }
  }

}
