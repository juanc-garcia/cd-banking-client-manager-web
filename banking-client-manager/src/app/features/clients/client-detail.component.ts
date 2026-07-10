import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Client, ClientService } from '../../core/services/client.service';

@Component({
  selector: 'app-client-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule, MatSnackBarModule],
  template: `
    <mat-card class="page-card" *ngIf="client; else loading">
      <div class="page-header">
        <div>
          <p class="eyebrow">Client profile</p>
          <h1>{{ client.name }}</h1>
          <p class="subtitle">Review account details and manage the relationship.</p>
        </div>
        <div class="actions">
          <button mat-stroked-button [routerLink]="['/clients']">
            <mat-icon>arrow_back</mat-icon>
            Back
          </button>
          <button mat-flat-button color="primary" [routerLink]="['/clients', client.id, 'edit']">
            <mat-icon>edit</mat-icon>
            Edit
          </button>
        </div>
      </div>

      <div class="detail-grid">
        <div class="detail-item"><span>Email</span><strong>{{ client.email }}</strong></div>
        <div class="detail-item"><span>Account type</span><strong>{{ client.accountType }}</strong></div>
        <div class="detail-item"><span>Balance</span><strong>{{ client.balance | currency }}</strong></div>
      </div>
    </mat-card>

    <ng-template #loading>
      <mat-card class="page-card">Loading client details...</mat-card>
    </ng-template>
  `,
  styles: [
    `
      .page-card { padding: 24px; border-radius: 16px; }
      .page-header { display: flex; justify-content: space-between; align-items: center; gap: 16px; margin-bottom: 24px; }
      .eyebrow { text-transform: uppercase; letter-spacing: 0.2em; color: #4f6bff; font-weight: 600; margin: 0 0 4px; }
      h1 { margin: 0; font-size: 1.8rem; }
      .subtitle { color: #5f6b7a; margin: 4px 0 0; }
      .actions { display: flex; gap: 12px; }
      .detail-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
      .detail-item { padding: 16px; background: #f7f9ff; border-radius: 12px; display: flex; flex-direction: column; gap: 6px; }
      .detail-item span { color: #5f6b7a; }
      @media (max-width: 768px) { .page-header, .detail-grid { grid-template-columns: 1fr; flex-direction: column; align-items: flex-start; } }
    `
  ]
})
export class ClientDetailComponent implements OnInit {
  client?: Client;

  constructor(private route: ActivatedRoute, private clientService: ClientService, private snackBar: MatSnackBar, private router: Router) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.clientService.getClient(id).subscribe({
        next: (client) => (this.client = client),
        error: () => this.snackBar.open('Unable to load the client details.', 'Dismiss', { duration: 4000 })
      });
    }
  }
}
