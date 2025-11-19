import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AccountInfo } from '../models/accountRequest.models';
import { AccountService } from '../services/account-service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-my-account',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './my-account.html',
  styleUrl: './my-account.css',
})
export class MyAccount {
  accountForm: FormGroup;
  accountInfo: AccountInfo | null = null;
  isLoading = false;

  private fb = inject(FormBuilder);
  private accountService = inject(AccountService);
  private toastr = inject(ToastrService);

  constructor() {
    this.accountForm = this.fb.group({
      accountNumber: ['', [
        Validators.required,
        Validators.pattern(/^[A-Za-z0-9]{8,16}$/)
      ]]
    });
  }

  lookupAccount(): void {
    if (this.accountForm.invalid) return;

    this.isLoading = true;
    this.accountService.getAccountInfo(this.accountForm.get('accountNumber')?.value)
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

}
