import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { ClientRequest, ClientService } from '../../core/services/client.service';

@Component({
  selector: 'app-client-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule, MatCardModule, MatSnackBarModule, MatIconModule],
  template: `
    <mat-card class="page-card">
      <div class="page-header">
        <div>
          <p class="eyebrow">{{ isEditMode ? 'Edit client' : 'New client' }}</p>
          <h1>{{ isEditMode ? 'Update client profile' : 'Create a client profile' }}</h1>
          <p class="subtitle">Complete the account details and submit the record.</p>
        </div>
        <button mat-stroked-button [routerLink]="['/clients']">
          <mat-icon>arrow_back</mat-icon>
          Back to list
        </button>
      </div>

      <form [formGroup]="clientForm" (ngSubmit)="saveClient()" class="form-grid">
        <mat-form-field appearance="outline">
          <mat-label>Full name</mat-label>
          <input matInput formControlName="name" />
          <mat-error *ngIf="clientForm.get('name')?.hasError('required')">Name is required.</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Email</mat-label>
          <input matInput formControlName="email" />
          <mat-error *ngIf="clientForm.get('email')?.hasError('required')">Email is required.</mat-error>
          <mat-error *ngIf="clientForm.get('email')?.hasError('email')">Enter a valid email address.</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Account type</mat-label>
          <mat-select formControlName="accountType">
            <mat-option value="Savings">Savings</mat-option>
            <mat-option value="Checking">Checking</mat-option>
          </mat-select>
          <mat-error *ngIf="clientForm.get('accountType')?.hasError('required')">Select an account type.</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Balance</mat-label>
          <input matInput type="number" formControlName="balance" />
          <mat-error *ngIf="clientForm.get('balance')?.hasError('required')">Balance is required.</mat-error>
          <mat-error *ngIf="clientForm.get('balance')?.hasError('min')">Balance cannot be negative.</mat-error>
        </mat-form-field>

        <div class="actions">
          <button mat-stroked-button type="button" [routerLink]="['/clients']">Cancel</button>
          <button mat-flat-button color="primary" type="submit" [disabled]="clientForm.invalid || saving">
            {{ saving ? 'Saving...' : (isEditMode ? 'Save changes' : 'Create client') }}
          </button>
        </div>
      </form>
    </mat-card>
  `,
  styles: [
    `
      .page-card { padding: 24px; border-radius: 16px; }
      .page-header { display: flex; justify-content: space-between; align-items: center; gap: 16px; margin-bottom: 24px; }
      .eyebrow { text-transform: uppercase; letter-spacing: 0.2em; color: #4f6bff; font-weight: 600; margin: 0 0 4px; }
      h1 { margin: 0; font-size: 1.8rem; }
      .subtitle { color: #5f6b7a; margin: 4px 0 0; }
      .form-grid { display: grid; gap: 16px; max-width: 640px; }
      .actions { display: flex; justify-content: flex-end; gap: 12px; margin-top: 8px; }
      @media (max-width: 768px) { .page-header { flex-direction: column; align-items: flex-start; } }
    `
  ]
})
export class ClientFormComponent implements OnInit {
  clientForm: FormGroup;
  isEditMode = false;
  saving = false;
  clientId?: number;

  constructor(
    private fb: FormBuilder,
    private clientService: ClientService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {
    this.clientForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      accountType: ['', Validators.required],
      balance: [0, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.clientId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.clientId) {
      this.isEditMode = true;
      this.loadClient();
    }
  }

  loadClient(): void {
    this.clientService.getClient(this.clientId!).subscribe({
      next: (client) => this.clientForm.patchValue(client),
      error: () => this.snackBar.open('Client could not be loaded.', 'Dismiss', { duration: 4000 })
    });
  }

  saveClient(): void {
    if (this.clientForm.invalid) return;

    this.saving = true;
    const payload: ClientRequest = this.clientForm.value;

    const request = this.isEditMode
      ? this.clientService.updateClient(this.clientId!, payload)
      : this.clientService.createClient(payload);

    request.subscribe({
      next: () => {
        this.snackBar.open(this.isEditMode ? 'Client updated successfully.' : 'Client created successfully.', 'Dismiss', { duration: 3000 });
        this.router.navigate(['/clients']);
      },
      error: () => {
        this.saving = false;
        this.snackBar.open('Unable to save the client. Please verify the form.', 'Dismiss', { duration: 4000 });
      }
    });
  }
}
