# Cost Control Management System Project Report

Generated on 2026-04-27.

# Synopsis

## Project Title

Cost Control Management System

## Project Category

Management

## Synopsis

Cost Control Management System is a web-based management system designed to help users manage Cost Control Accounts, Cost Control Invoices, Cost Control Payments, Cost Control Expenses, and Cost Control Audit Entries through a secure dashboard, structured CRUD workflows, reports, and audit history.

The project uses the Student Project Factory management template and adapts it for the cost control domain. It includes domain-specific modules, sample seed data, dashboard statistics, API documentation, and demo credentials so students can run and explain the project confidently.

## Main Features

- Create Invoice: Create Invoice for cost control system with clear steps, ownership, and audit-ready status updates.
- Record Payment: Record Payment for cost control system with clear steps, ownership, and audit-ready status updates.
- Close Audit Entry: Close Audit Entry for cost control system with clear steps, ownership, and audit-ready status updates.

## Main Modules

- Dashboard
- Cost Control Accounts
- Cost Control Invoices
- Cost Control Payments
- Cost Control Expenses
- Cost Control Audit Entries
- Create Invoice
- Record Payment
- Close Audit Entry
- Reports
- Audit Trail

## Technology Stack

- Frontend: HTML + Tailwind
- Backend: Spring Boot
- Database: SQLite
- API Docs: Swagger
- Runtime: Docker Compose

## Domain Entities

- Cost Control Accounts: Cost Control Account Code, Cost Control Account Name, Cost Control Category, Finance & Billing Management Owner, Cost Control Account Status, Cost Control Account Code, Cost Control Account Type, Cost Control Balance
- Cost Control Invoices: Cost Control Invoice Code, Cost Control Invoice Name, Cost Control Category, Finance & Billing Management Owner, Cost Control Invoice Status, Cost Control Invoice Number, Cost Control Invoice Date, Cost Control Invoice Amount
- Cost Control Payments: Cost Control Payment Code, Cost Control Payment Name, Cost Control Category, Finance & Billing Management Owner, Cost Control Payment Status, Cost Control Payment Number, Cost Control Payment Date, Cost Control Payment Status
- Cost Control Expenses: Cost Control Expense Code, Cost Control Expense Name, Cost Control Category, Finance & Billing Management Owner, Cost Control Expense Status, Cost Control Expense Number, Cost Control Expense Type, Cost Control Expense Amount
- Cost Control Audit Entries: Cost Control AuditEntry Code, Cost Control AuditEntry Name, Cost Control Category, Finance & Billing Management Owner, Cost Control AuditEntry Status, Cost Control Audit Number, Cost Control Audit Period, Cost Control Risk Level

## Domain Workflows

- Create Invoice: Select Account -> Add Line Items -> Apply Tax -> Send Invoice
- Record Payment: Match Invoice -> Capture Method -> Verify Amount -> Mark Paid
- Close Audit Entry: Review Transaction -> Assign Risk -> Add Notes -> Close Audit

## Demo Access

```txt
Email: admin@example.com
Password: Admin@123
```


---

# Abstract

Cost Control Management System is developed to simplify and digitize the daily operations of a cost control management environment. Manual record keeping can cause delays, duplicate entries, weak reporting, and difficulty in tracking important activities. This system provides a centralized platform for managing Cost Control Accounts, Cost Control Invoices, Cost Control Payments, Cost Control Expenses, and Cost Control Audit Entries with proper authentication, validation, reports, and audit logs.

The application follows a modular architecture with separate frontend, backend, and database layers. The frontend uses HTML + Tailwind to provide a clean student-friendly dashboard, while the backend uses Spring Boot to expose REST APIs documented through Swagger. SQLite stores structured data such as Cost Control Accounts, Cost Control Invoices, Cost Control Payments, Cost Control Expenses, and Cost Control Audit Entries and configured domain workflows.

The project includes seed data based on domain records with code, title, description, and status, staff users and administrators, and Create Invoice, Record Payment, Close Audit Entry. This makes the system easy to demonstrate during project reviews, viva sessions, and final-year submissions.


---

# Problem Statement

Organizations in the cost control domain often manage Cost Control Accounts, Cost Control Invoices, Cost Control Payments, Cost Control Expenses, and Cost Control Audit Entries using paper registers, spreadsheets, or disconnected tools. These methods become difficult to maintain as data volume increases.

## Existing Problems

- Data is scattered across multiple files or registers.
- Searching and updating Cost Control Accounts takes unnecessary time.
- Reports are prepared manually and may contain mistakes.
- Tracking Create Invoice and recent activity is difficult.
- There is no consistent audit history for important changes.
- Students and administrators cannot easily demonstrate a complete digital workflow.

## Proposed Problem Solution

Cost Control Management System solves these issues by providing a centralized web application with login, dashboard statistics, CRUD modules, reports, seed data, and documented APIs. The system is designed so that users can manage Cost Control Accounts, Cost Control Invoices, Cost Control Payments, Cost Control Expenses, and Cost Control Audit Entries in a structured and reliable way.


---

# Objectives

The main objective of Cost Control Management System is to build a complete and easy-to-understand management system for the cost control domain.

## Primary Objectives

- Provide secure admin login and protected dashboard access.
- Manage Cost Control Accounts, Cost Control Invoices, Cost Control Payments, Cost Control Expenses, and Cost Control Audit Entries using CRUD operations.
- Store all project data in SQLite.
- Provide dashboard statistics such as Total Invoices, Pending Payments, Monthly Expenses, and Audit Exceptions.
- Generate reports for monitoring and decision-making.
- Maintain audit logs for important user actions.
- Provide Swagger API documentation for backend testing.
- Include seed data for quick demonstration.

## Learning Objectives

- Understand full-stack project structure.
- Learn REST API design using Spring Boot.
- Practice database modeling and relationships.
- Build reusable frontend components.
- Use Docker Compose for local deployment.
- Prepare documentation required for college submission.


---

# Major Project Profile

## Project Category

Final Year Major Project

## Complexity

advanced

## Problem Depth

Cost Control Management System is positioned as a final-year major project.

## Advanced Modules

- Advanced module enrichment not available.

## Major Workflows

- Workflow enrichment not available.

## Analytics Reports

- Analytics enrichment not available.

## Config-Driven Generation Scope

Generation mode: deterministic-config

- Domain configuration was used for modules, workflows, seed data, and documentation.

## Acceptance Tests

- Standard validation checks apply.


---

# System Requirements

## Functional Requirements

- The system shall allow admin login using demo credentials.
- The system shall display dashboard statistics for Cost Control Management System.
- The system shall allow users to create, view, update, and delete Cost Control Accounts, Cost Control Invoices, Cost Control Payments, Cost Control Expenses, and Cost Control Audit Entries.
- The system shall support searching and filtering Cost Control Accounts.
- The system shall provide reports for key project data.
- The system shall maintain audit logs for important actions.
- The system shall expose REST APIs with Swagger documentation.

## Non-Functional Requirements

- The system should be easy to run locally.
- The UI should be simple and student-friendly.
- API responses should be structured and consistent.
- The database should support project data and domain-specific seed data.
- The project should be portable through Docker Compose.
- Documentation should be clear enough for viva and submission.

## Users

- Admin
- Staff or operator
- Viewer or report user


---

# Software Requirements

## Development Software

- Node.js 20 or later
- pnpm package manager
- Docker Desktop or Docker Engine
- SQLite, provided through Docker Compose or local configuration
- VS Code, Cursor, or another code editor
- Git

## Application Software

- Frontend: HTML + Tailwind
- Backend framework: Spring Boot
- Database: SQLite
- API documentation: Swagger
- Authentication: JWT-based auth structure

## Browser Requirement

Any modern browser such as Chrome, Edge, Firefox, or Safari can be used to access the frontend and Swagger documentation.


---

# Hardware Requirements

## Minimum Requirements

- Processor: Dual-core processor
- RAM: 4 GB
- Storage: 2 GB free space
- Network: Localhost access for frontend, backend, and database services

## Recommended Requirements

- Processor: Quad-core processor
- RAM: 8 GB or more
- Storage: 5 GB free space
- Docker-compatible development machine

## Deployment Environment

For college demonstration, the project can run on a laptop using Docker Compose. A separate production server is not required for basic project submission.


---

# Module Description

Cost Control Management System is divided into modules so each part of the system has a clear responsibility.

## Core Modules

- Dashboard: Shows Cost Control Accounts, Cost Control Invoices, Cost Control Payments, Cost Control Expenses, and Cost Control Audit Entries statistics, insight panels, and domain workflow status.
- Cost Control Accounts: Manages cost control accounts with cost control account code, cost control account name, cost control category, finance & billing management owner, cost control account status, cost control account code, cost control account type, cost control balance.
- Cost Control Invoices: Manages cost control invoices with cost control invoice code, cost control invoice name, cost control category, finance & billing management owner, cost control invoice status, cost control invoice number, cost control invoice date, cost control invoice amount.
- Cost Control Payments: Manages cost control payments with cost control payment code, cost control payment name, cost control category, finance & billing management owner, cost control payment status, cost control payment number, cost control payment date, cost control payment status.
- Cost Control Expenses: Manages cost control expenses with cost control expense code, cost control expense name, cost control category, finance & billing management owner, cost control expense status, cost control expense number, cost control expense type, cost control expense amount.
- Cost Control Audit Entries: Tracks important actions performed in the system.
- Create Invoice: Supports workflow steps such as Select Account, Add Line Items, Apply Tax, Send Invoice.
- Record Payment: Supports workflow steps such as Match Invoice, Capture Method, Verify Amount, Mark Paid.
- Close Audit Entry: Tracks important actions performed in the system.
- Reports: Provides summary views for Cost Control Accounts, Cost Control Invoices, Cost Control Payments, Cost Control Expenses, and Cost Control Audit Entries and configured workflows.
- Audit Trail: Tracks important actions performed in the system.

## Domain Entities

- Cost Control Accounts: Cost Control Account Code, Cost Control Account Name, Cost Control Category, Finance & Billing Management Owner, Cost Control Account Status, Cost Control Account Code, Cost Control Account Type, Cost Control Balance
- Cost Control Invoices: Cost Control Invoice Code, Cost Control Invoice Name, Cost Control Category, Finance & Billing Management Owner, Cost Control Invoice Status, Cost Control Invoice Number, Cost Control Invoice Date, Cost Control Invoice Amount
- Cost Control Payments: Cost Control Payment Code, Cost Control Payment Name, Cost Control Category, Finance & Billing Management Owner, Cost Control Payment Status, Cost Control Payment Number, Cost Control Payment Date, Cost Control Payment Status
- Cost Control Expenses: Cost Control Expense Code, Cost Control Expense Name, Cost Control Category, Finance & Billing Management Owner, Cost Control Expense Status, Cost Control Expense Number, Cost Control Expense Type, Cost Control Expense Amount
- Cost Control Audit Entries: Cost Control AuditEntry Code, Cost Control AuditEntry Name, Cost Control Category, Finance & Billing Management Owner, Cost Control AuditEntry Status, Cost Control Audit Number, Cost Control Audit Period, Cost Control Risk Level

## Domain Workflows

- Create Invoice: Select Account -> Add Line Items -> Apply Tax -> Send Invoice
- Record Payment: Match Invoice -> Capture Method -> Verify Amount -> Mark Paid
- Close Audit Entry: Review Transaction -> Assign Risk -> Add Notes -> Close Audit

## Dashboard Statistics

- Total Invoices
- Pending Payments
- Monthly Expenses
- Audit Exceptions

## Unique Domain Features

- Create Invoice: Create Invoice for cost control system with clear steps, ownership, and audit-ready status updates.
- Record Payment: Record Payment for cost control system with clear steps, ownership, and audit-ready status updates.
- Close Audit Entry: Close Audit Entry for cost control system with clear steps, ownership, and audit-ready status updates.

## Seed Data Theme

- Primary Data: domain records with code, title, description, and status
- People / Owners: staff users and administrators
- Workflows: Create Invoice, Record Payment, Close Audit Entry


---

# ER Diagram

This ER diagram describes the main database relationships for Cost Control Management System.

```mermaid
erDiagram
  USERS ||--o{ AUDIT_LOGS : performs
  USERS ||--o{ DOMAIN_ITEMS : manages
  DOMAIN_ITEMS ||--o{ AUDIT_LOGS : tracks
  USERS {
    uuid id
    string name
    string email
    string role
  }
  DOMAIN_ITEMS {
    uuid id
    string entityName
    json payload
    string status
  }
  AUDIT_LOGS {
    uuid id
    string action
    string entity
    datetime createdAt
  }
```

## Domain Mapping

The data model includes users, roles, audit logs, and domain collections for Cost Control Accounts, Cost Control Invoices, Cost Control Payments, Cost Control Expenses, Cost Control Audit Entries. Key fields include Cost Control Accounts with Cost Control Account Code, Cost Control Account Name, Cost Control Category, Finance & Billing Management Owner, Cost Control Account Status, Cost Control Account Code, Cost Control Account Type, Cost Control Balance; Cost Control Invoices with Cost Control Invoice Code, Cost Control Invoice Name, Cost Control Category, Finance & Billing Management Owner, Cost Control Invoice Status, Cost Control Invoice Number, Cost Control Invoice Date, Cost Control Invoice Amount; Cost Control Payments with Cost Control Payment Code, Cost Control Payment Name, Cost Control Category, Finance & Billing Management Owner, Cost Control Payment Status, Cost Control Payment Number, Cost Control Payment Date, Cost Control Payment Status; Cost Control Expenses with Cost Control Expense Code, Cost Control Expense Name, Cost Control Category, Finance & Billing Management Owner, Cost Control Expense Status, Cost Control Expense Number, Cost Control Expense Type, Cost Control Expense Amount; Cost Control Audit Entries with Cost Control AuditEntry Code, Cost Control AuditEntry Name, Cost Control Category, Finance & Billing Management Owner, Cost Control AuditEntry Status, Cost Control Audit Number, Cost Control Audit Period, Cost Control Risk Level.

## Entity Field Summary

- Cost Control Accounts: Cost Control Account Code, Cost Control Account Name, Cost Control Category, Finance & Billing Management Owner, Cost Control Account Status, Cost Control Account Code, Cost Control Account Type, Cost Control Balance
- Cost Control Invoices: Cost Control Invoice Code, Cost Control Invoice Name, Cost Control Category, Finance & Billing Management Owner, Cost Control Invoice Status, Cost Control Invoice Number, Cost Control Invoice Date, Cost Control Invoice Amount
- Cost Control Payments: Cost Control Payment Code, Cost Control Payment Name, Cost Control Category, Finance & Billing Management Owner, Cost Control Payment Status, Cost Control Payment Number, Cost Control Payment Date, Cost Control Payment Status
- Cost Control Expenses: Cost Control Expense Code, Cost Control Expense Name, Cost Control Category, Finance & Billing Management Owner, Cost Control Expense Status, Cost Control Expense Number, Cost Control Expense Type, Cost Control Expense Amount
- Cost Control Audit Entries: Cost Control AuditEntry Code, Cost Control AuditEntry Name, Cost Control Category, Finance & Billing Management Owner, Cost Control AuditEntry Status, Cost Control Audit Number, Cost Control Audit Period, Cost Control Risk Level


---

# UML Diagrams

## Use Case Diagram

```mermaid
flowchart LR
  Admin((Admin))
  Staff((Staff))
  Viewer((Viewer))

  Login[Login]
  Dashboard[View Dashboard]
  ManagePrimary[Manage Cost Control Accounts]
  ManageWorkflow[Run Create Invoice]
  Reports[View Reports]
  Audit[View Audit Log]

  Admin --> Login
  Staff --> Login
  Viewer --> Login
  Admin --> Dashboard
  Staff --> Dashboard
  Viewer --> Dashboard
  Admin --> ManagePrimary
  Staff --> ManagePrimary
  Admin --> ManageWorkflow
  Staff --> ManageWorkflow
  Admin --> Reports
  Viewer --> Reports
  Admin --> Audit
```

## Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class DomainItem {
    +id
    +entityName
    +payload
    +status
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }

  User "1" --> "*" DomainItem
  DomainItem "1" --> "*" AuditLog
  User "1" --> "*" AuditLog
```

## Sequence Diagram

```mermaid
sequenceDiagram
  actor Admin
  participant UI as Frontend
  participant API as Backend API
  participant DB as SQLite

  Admin->>UI: Submit login
  UI->>API: POST /api/auth/login
  API->>DB: Verify user
  DB-->>API: User found
  API-->>UI: JWT token
  Admin->>UI: Create Cost Control Accounts
  UI->>API: POST /api/domain/CostControlAccount
  API->>DB: Save CostControlAccount
  API-->>UI: Created response
```


---

# API Documentation

The backend exposes REST APIs for Cost Control Management System. Swagger documentation is available at:

```txt
http://localhost:18080/api/docs
```

## Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Login and receive an access token |

## Common APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend health |
| GET | `/api/dashboard/stats` | Fetch dashboard statistics |
| GET | `/api/reports/summary` | View report summary |
| GET | `/api/audit-log` | View audit history |

## Domain APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/domain/CostControlAccount` | List Cost Control Accounts |
| POST | `/api/domain/CostControlAccount` | Create Cost Control Accounts entry |
| GET | `/api/domain/CostControlInvoice` | List Cost Control Invoices |
| POST | `/api/domain/CostControlInvoice` | Create Cost Control Invoices entry |
| GET | `/api/domain/CostControlPayment` | List Cost Control Payments |
| POST | `/api/domain/CostControlPayment` | Create Cost Control Payments entry |
| GET | `/api/domain/CostControlExpense` | List Cost Control Expenses |
| POST | `/api/domain/CostControlExpense` | Create Cost Control Expenses entry |
| GET | `/api/domain/CostControlAuditEntry` | List Cost Control Audit Entries |
| POST | `/api/domain/CostControlAuditEntry` | Create Cost Control Audit Entries entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```


---

# Test Cases

| Test Case ID | Scenario | Steps | Expected Result |
| --- | --- | --- | --- |
| TC-001 | Admin login | Enter valid demo credentials and submit | Dashboard opens successfully |
| TC-002 | Invalid login | Enter wrong password and submit | Error message is displayed |
| TC-003 | View dashboard | Login and open dashboard | Statistics for Total Invoices, Pending Payments, Monthly Expenses, and Audit Exceptions are shown |
| TC-004 | Create CostControlAccount | Open Cost Control Accounts page and submit valid form | New CostControlAccount entry is created |
| TC-005 | Edit record | Update an existing Cost Control Accounts item | Updated values are saved |
| TC-006 | Delete record | Delete an existing item after confirmation | Item is removed or marked inactive |
| TC-007 | Search Cost Control Accounts | Search by domain fields | Matching Cost Control Accounts are displayed |
| TC-008 | View reports | Open reports page | Summary report loads correctly |
| TC-009 | Swagger check | Open `/api/docs` | Swagger documentation is visible |
| TC-010 | Health check | Call `/api/health` | API returns healthy status |

## Domain-Specific Test Focus

The tester should verify that seed data correctly represents domain records with code, title, description, and status, staff users and administrators, and Create Invoice, Record Payment, Close Audit Entry.


---

# Future Scope

Cost Control Management System can be extended with more advanced features after the base project is complete.

## Possible Enhancements

- Add role-based permissions for each module.
- Add advanced analytics and charts.
- Add PDF and Excel export for reports.
- Add email or SMS notifications.
- Add file upload support for documents and receipts.
- Add multi-branch or multi-location support.
- Add mobile-friendly progressive web app behavior.
- Add automated backups for SQLite.
- Add approval workflows for important Create Invoice actions.

## Domain-Specific Enhancements

- Create Invoice: Create Invoice for cost control system with clear steps, ownership, and audit-ready status updates.
- Record Payment: Record Payment for cost control system with clear steps, ownership, and audit-ready status updates.
- Close Audit Entry: Close Audit Entry for cost control system with clear steps, ownership, and audit-ready status updates.


---

# Conclusion

Cost Control Management System provides a complete full-stack management project for the cost control domain. It solves common problems related to manual record keeping, slow searching, weak reporting, and lack of centralized data.

The system includes secure login, dashboard statistics, CRUD modules, reports, audit logs, seed data, API documentation, and Docker-based setup. The project also helps students understand frontend development, backend APIs, database design, authentication, deployment, and project documentation.

Overall, Cost Control Management System is suitable for college demonstrations, viva preparation, and final-year project submission because it combines practical domain features with a clear and explainable technical architecture.

