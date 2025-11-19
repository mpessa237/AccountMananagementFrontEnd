import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AccountRequest, AccountType } from '../models/accountRequest.models';
import { AccountService } from '../services/account-service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TokenService } from '../services/token-service';

@Component({
  selector: 'app-create-account',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './create-account.html',
  styleUrl: './create-account.css',
})
export class CreateAccount {
  accountForm: FormGroup;
  accountType = AccountType;
  isLoading = false;
  predefinedType: AccountType | null = null;

  private fb = inject(FormBuilder);
  private accountService = inject(AccountService);
  private router = inject(Router);
  private tokenService = inject(TokenService);

  // Dans ton create-account.component.ts existant
ngOnInit(): void {
  // Ajoute ceci à ton ngOnInit existant
  if (history.state?.accountType) {
    this.accountForm.get('accountType')?.setValue(history.state.accountType);
    this.accountForm.get('accountType')?.disable(); // Désactive le champ si prédéfini
  }
}

  constructor() {
    this.accountForm = this.fb.group({
      accountType: [{value: AccountType.CURRENT, disabled: !!this.predefinedType}, Validators.required],
      currency: ['XAF', Validators.required],
      balance: [0, [Validators.required, Validators.min(0)]]
    });
  }

  createAccount(): void {
    if (this.accountForm.invalid) return;

    this.isLoading = true;
    this.accountService.createAccount(this.accountForm.value as AccountRequest)
      .subscribe({
        next: () => {
          this.router.navigate(['/my-accounts']);
        },
        error: (err) => {
          alert(err.error?.message || 'Erreur lors de la création du compte');
          this.isLoading = false;
        }
      });
  }
}
