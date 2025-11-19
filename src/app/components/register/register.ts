import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ClientService } from '../services/client-service';
import { ClientRequest } from '../models/clientRequest.models';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-register',
  imports: [CommonModule,ReactiveFormsModule,RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  private fb = inject(FormBuilder);
  private clientService = inject(ClientService);
  private router = inject(Router);
  private toastr = inject(ToastrService);


  registerForm = this.fb.group({
    firstname: [''],
    lastname: ['',[Validators.required,Validators.minLength(2)]],
    address: [''],
    phoneNumber: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    cin: ['', [Validators.required]],
  });


  onSubmit(): void {
  if (this.registerForm.invalid) {
    this.registerForm.markAllAsTouched();
    return;
  }
  // On cast la valeur du formulaire en ClientRequest
  const client: ClientRequest = this.registerForm.value as ClientRequest;
  this.clientService.register(client).subscribe({
    next: (response) => {
      this.toastr.success('Inscription réussie ! Un compte par défaut a été créé pour vous.');
      this.router.navigate(['/clients/login']);
    },
    error: (err: any) => { // ou mieux : (err: HttpErrorResponse)
  this.toastr.error(err.error?.message || 'Une erreur est survenue.');
}

  });
}


}
