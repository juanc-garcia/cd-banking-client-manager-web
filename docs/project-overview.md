# Banking Client Manager


An internal application for managing banking clients.

## Overview


Frontend (Angular)

- Client list 
- Create/edit form 
- Detail view 
- REST API integration 


## Features

### Client CRUD Operations
- Create a new client
- Retrieve all clients
- Retrieve a single client by ID
- Update an existing client
- Delete a client by ID

## Client Data Model

Each client contains the following fields:

- id: unique identifier for the client
- name: full name of the client
- email: unique email address
- accountType: account type, either Savings or Checking
- balance: current account balance

## Business Rules

The API enforces the following validation rules:

- Email must be a valid email format
- Balance must be greater than or equal to 0
- Account type must be either Savings or Checking
- Name and email are required fields

## API Summary

The backend exposes REST endpoints under the following base path:

- /api/clients

Supported operations:

- POST /api/clients
- GET /api/clients
- GET /api/clients/{id}
- PUT /api/clients/{id}
- DELETE /api/clients/{id}

## Technical Stack

- Java 17
- Spring Boot 3.1.4
- Spring Web
- Spring Data JPA
- Hibernate
- Bean Validation
- H2 in-memory database

