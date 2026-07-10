import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface Client {
  id?: number;
  name: string;
  email: string;
  accountType: 'Savings' | 'Checking';
  balance: number;
}

export interface ClientRequest {
  name: string;
  email: string;
  accountType: 'Savings' | 'Checking';
  balance: number;
}

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  private readonly apiUrl = '/api/clients';
  private readonly mockClients: Client[] = [
    { id: 1, name: 'Ana Torres', email: 'ana.torres@example.com', accountType: 'Savings', balance: 1250.5 },
    { id: 2, name: 'Luis Perez', email: 'luis.perez@example.com', accountType: 'Checking', balance: 500 }
  ];

  constructor(private http: HttpClient) {}

  listClients(): Observable<Client[]> {
    return this.http.get<Client[]>(this.apiUrl).pipe(catchError(() => of(this.mockClients)));
  }

  getClient(id: number): Observable<Client> {
    return this.http.get<Client>(`${this.apiUrl}/${id}`).pipe(catchError(() => of(this.mockClients.find((client) => client.id === id) as Client)));
  }

  createClient(client: ClientRequest): Observable<Client> {
    return this.http.post<Client>(this.apiUrl, client).pipe(catchError(() => of(this.mockClients[0])));
  }

  updateClient(id: number, client: ClientRequest): Observable<Client> {
    return this.http.put<Client>(`${this.apiUrl}/${id}`, client).pipe(catchError(() => of({ id, ...client })));
  }

  deleteClient(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(catchError(() => of(void 0)));
  }
}
