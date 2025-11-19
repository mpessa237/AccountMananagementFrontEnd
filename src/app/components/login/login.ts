import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ClientService } from '../services/client-service';
import { LoginRequest } from '../models/login.models';


@Component({
  selector: 'app-login',
  imports: [CommonModule,ReactiveFormsModule,RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
 loginForm: FormGroup;
  message: string | null = null;
  isLoading = false;
  redirectTo: string | null = null;
  accountType: 'CURRENT' | 'SAVINGS' | null = null;

  private fb = inject(FormBuilder);
  private clientService = inject(ClientService);
  private router = inject(Router);

  constructor() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    // Récupère les données passées via router.navigate
    if (history.state) {
      this.message = history.state.message || null;
      this.redirectTo = history.state.redirectTo || null;
      this.accountType = history.state.accountType || null;
    }
  }

  onSubmit(): void {
    if (this.loginForm.invalid) return;

    this.isLoading = true;
    this.clientService.login(this.loginForm.value as LoginRequest)
      .subscribe({
        next: () => {
          this.isLoading = false;
          // Redirige vers la page demandée après connexion
          if (this.redirectTo) {
            if (this.redirectTo === '/create-account' && this.accountType) {
              this.router.navigate([this.redirectTo], {
                state: { accountType: this.accountType }
              });
            } else {
              this.router.navigate([this.redirectTo]);
            }
          } else {
            this.router.navigate(['/create-account']); // Par défaut
          }
        },
        error: (err) => {
          alert(err.error?.message || 'Email ou mot de passe incorrect');
          this.isLoading = false;
        }
      });
  }
}
