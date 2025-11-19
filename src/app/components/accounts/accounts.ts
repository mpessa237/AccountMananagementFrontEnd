import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AccountService } from '../services/account-service';
import { AccountInfo } from '../models/accountRequest.models';


@Component({
  selector: 'app-accounts',
  imports: [RouterModule,CommonModule,ReactiveFormsModule],
  templateUrl: './accounts.html',
  styleUrl: './accounts.css',
})
export class Accounts {

  showAccountLookup = false;
  accountLookupForm: FormGroup;
  accountInfo: AccountInfo | null = null;
  isLoading = false;

  private fb = inject(FormBuilder);
  private accountService = inject(AccountService);
  private router = inject(Router)

  constructor() {
    this.accountLookupForm = this.fb.group({
      accountNumber: ['', [
        Validators.required]]
    });
  }

  toggleAccountLookup(): void {
    this.showAccountLookup = !this.showAccountLookup;
    this.accountInfo = null; // Réinitialise les infos du compte
  }


  lookupAccount(): void {
    if (this.accountLookupForm.invalid) return;

    this.isLoading = true;
    this.accountService.getAccountInfo(this.accountLookupForm.get('accountNumber')?.value)
      .subscribe({
        next: (info) => {
          this.accountInfo = info;
          this.isLoading = false;
        },
        error: () => {
          this.isLoading = false;
          this.accountInfo = null;
        }
      });
  }

  // Ajoute ces méthodes à ta classe existante
openAccount(type: 'CURRENT' | 'SAVINGS'): void {
  this.router.navigate(['/clients/login'], {
    state: {
      message: `Pour créer un compte ${type === 'CURRENT' ? 'courant' : 'épargne'}, connectez-vous.`,
      redirectTo: '/create-account',
      accountType: type
    }
  });
}

consultAccount(): void {
  this.router.navigate(['/clients/login'], {
    state: {
      message: 'Pour consulter un compte, connectez-vous.',
      redirectTo: '/account-details'
    }
  });
}
}
