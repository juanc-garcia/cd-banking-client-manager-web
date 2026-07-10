import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ClientService } from './client.service';

describe('ClientService', () => {
  let service: ClientService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ClientService]
    });
    service = TestBed.inject(ClientService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch clients from the API', () => {
    service.listClients().subscribe((clients) => {
      expect(clients.length).toBe(1);
      expect(clients[0].name).toBe('Ana Torres');
    });

    const req = httpMock.expectOne('/api/clients');
    expect(req.request.method).toBe('GET');
    req.flush([{ id: 1, name: 'Ana Torres', email: 'ana@example.com', accountType: 'Savings', balance: 1250.5 }]);
  });

  it('should create a client through the API', () => {
    service.createClient({ name: 'Test User', email: 'test@example.com', accountType: 'Checking', balance: 250 }).subscribe((client) => {
      expect(client.name).toBe('Test User');
    });

    const req = httpMock.expectOne('/api/clients');
    expect(req.request.method).toBe('POST');
    req.flush({ id: 3, name: 'Test User', email: 'test@example.com', accountType: 'Checking', balance: 250 });
  });

  it('should update a client through the API', () => {
    service.updateClient(1, { name: 'Updated User', email: 'updated@example.com', accountType: 'Savings', balance: 300 }).subscribe((client) => {
      expect(client.id).toBe(1);
      expect(client.name).toBe('Updated User');
    });

    const req = httpMock.expectOne('/api/clients/1');
    expect(req.request.method).toBe('PUT');
    req.flush({ id: 1, name: 'Updated User', email: 'updated@example.com', accountType: 'Savings', balance: 300 });
  });

  it('should delete a client through the API', () => {
    service.deleteClient(1).subscribe(() => {
      expect(true).toBeTrue();
    });

    const req = httpMock.expectOne('/api/clients/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
