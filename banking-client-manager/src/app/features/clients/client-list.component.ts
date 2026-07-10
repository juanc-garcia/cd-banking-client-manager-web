import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Client, ClientService } from '../../core/services/client.service';

@Component({
  selector: 'app-client-list',
  standalone: true,
  imports: [CommonModule, RouterLink, MatTableModule, MatButtonModule, MatIconModule, MatCardModule, MatSnackBarModule, MatDialogModule],
  template: `
    <mat-card class="page-card">
      <div class="page-header">
        <div>
          <p class="eyebrow">Client portfolio</p>
          <h1>Banking clients</h1>
          <p class="subtitle">Manage client accounts with a professional and secure workflow.</p>
        </div>
        <button mat-flat-button color="primary" [routerLink]="['/clients/new']">
          <mat-icon>add</mat-icon>
          Add client
        </button>
      </div>

      <div *ngIf="loading" class="state">Loading clients...</div>
      <div *ngIf="!loading && clients.length === 0" class="state">No clients available yet.</div>

      <table *ngIf="!loading && clients.length > 0" mat-table [dataSource]="clients" class="client-table">
        <ng-container matColumnDef="name">
          <th mat-header-cell *matHeaderCellDef>Name</th>
          <td mat-cell *matCellDef="let client">{{ client.name }}</td>
        </ng-container>

        <ng-container matColumnDef="email">
          <th mat-header-cell *matHeaderCellDef>Email</th>
          <td mat-cell *matCellDef="let client">{{ client.email }}</td>
        </ng-container>

        <ng-container matColumnDef="accountType">
          <th mat-header-cell *matHeaderCellDef>Account type</th>
          <td mat-cell *matCellDef="let client">{{ client.accountType }}</td>
        </ng-container>

        <ng-container matColumnDef="balance">
          <th mat-header-cell *matHeaderCellDef>Balance</th>
          <td mat-cell *matCellDef="let client">{{ client.balance | currency }}</td>
        </ng-container>

        <ng-container matColumnDef="actions">
          <th mat-header-cell *matHeaderCellDef>Actions</th>
          <td mat-cell *matCellDef="let client">
            <button mat-button [routerLink]="['/clients', client.id]">View</button>
            <button mat-button color="accent" [routerLink]="['/clients', client.id, 'edit']">Edit</button>
            <button mat-button color="warn" (click)="deleteClient(client)">Delete</button>
          </td>
        </ng-container>

        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
        <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
      </table>
    </mat-card>
  `,
  styles: [
    `
      .page-card { padding: 24px; border-radius: 16px; }
      .page-header { display: flex; justify-content: space-between; align-items: center; gap: 16px; margin-bottom: 24px; }
      .eyebrow { text-transform: uppercase; letter-spacing: 0.2em; color: #4f6bff; font-weight: 600; margin: 0 0 4px; }
      h1 { margin: 0; font-size: 1.8rem; }
      .subtitle { color: #5f6b7a; margin: 4px 0 0; }
      .state { padding: 24px 0; color: #5f6b7a; }
      .client-table { width: 100%; }
      @media (max-width: 768px) { .page-header { flex-direction: column; align-items: flex-start; } }
    `
  ]
})
export class ClientListComponent implements OnInit {
  clients: Client[] = [];
  loading = true;
  displayedColumns = ['name', 'email', 'accountType', 'balance', 'actions'];

  constructor(private clientService: ClientService, private router: Router, private snackBar: MatSnackBar, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.loadClients();
  }

  loadClients(): void {
    this.loading = true;
    this.clientService.listClients().subscribe({
      next: (clients) => {
        this.clients = clients;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.snackBar.open('Unable to load clients right now.', 'Dismiss', { duration: 4000 });
      }
    });
  }

  deleteClient(client: Client): void {
    const confirmed = window.confirm(`Delete ${client.name}?`);
    if (!confirmed) return;

    this.clientService.deleteClient(client.id!).subscribe({
      next: () => {
        this.snackBar.open('Client deleted successfully.', 'Dismiss', { duration: 3000 });
        this.loadClients();
      },
      error: () => {
        this.snackBar.open('Unable to delete the selected client.', 'Dismiss', { duration: 4000 });
      }
    });
  }
}
