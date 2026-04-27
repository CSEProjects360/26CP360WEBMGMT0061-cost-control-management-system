# Presentation Content

## Project

Cost Control Management System

## Slide 1: Title

Cost Control Management System

Final Year Major Project using HTML + Tailwind, Spring Boot, SQLite, Swagger, Docker, and config-driven generation.

## Slide 2: Problem Statement

Manual handling of Cost Control Accounts, Cost Control Invoices, Cost Control Payments, Cost Control Expenses, and Cost Control Audit Entries causes delays, duplicate entries, weak reporting, and poor tracking in the cost control domain.

## Slide 3: Objectives

Provide secure login, domain workflows, analytics dashboard, reports, audit history, seed data, documented APIs, and student-ready project material.

## Slide 4: Existing System

Existing work is usually managed using paper registers, spreadsheets, or disconnected tools with limited validation and reporting.

## Slide 5: Proposed System

Cost Control Management System centralizes Cost Control Accounts, Cost Control Invoices, Cost Control Payments, Cost Control Expenses, and Cost Control Audit Entries in one web application with a frontend dashboard, backend REST API, and SQLite storage.

## Slide 6: Technology Stack

Frontend: HTML + Tailwind
Backend: Spring Boot
Database: SQLite
API Docs: Swagger
Runtime: Docker Compose

## Slide 7: System Architecture

Browser frontend communicates with the Spring Boot API. The API validates requests, applies authentication, stores data in SQLite, and exposes Swagger documentation.

## Slide 8: Modules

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

## Slide 9: Database Design

The data model includes users, roles, audit logs, and domain collections for Cost Control Accounts, Cost Control Invoices, Cost Control Payments, Cost Control Expenses, Cost Control Audit Entries. Key fields include Cost Control Accounts with Cost Control Account Code, Cost Control Account Name, Cost Control Category, Finance & Billing Management Owner, Cost Control Account Status, Cost Control Account Code, Cost Control Account Type, Cost Control Balance; Cost Control Invoices with Cost Control Invoice Code, Cost Control Invoice Name, Cost Control Category, Finance & Billing Management Owner, Cost Control Invoice Status, Cost Control Invoice Number, Cost Control Invoice Date, Cost Control Invoice Amount; Cost Control Payments with Cost Control Payment Code, Cost Control Payment Name, Cost Control Category, Finance & Billing Management Owner, Cost Control Payment Status, Cost Control Payment Number, Cost Control Payment Date, Cost Control Payment Status; Cost Control Expenses with Cost Control Expense Code, Cost Control Expense Name, Cost Control Category, Finance & Billing Management Owner, Cost Control Expense Status, Cost Control Expense Number, Cost Control Expense Type, Cost Control Expense Amount; Cost Control Audit Entries with Cost Control AuditEntry Code, Cost Control AuditEntry Name, Cost Control Category, Finance & Billing Management Owner, Cost Control AuditEntry Status, Cost Control Audit Number, Cost Control Audit Period, Cost Control Risk Level.

## Slide 10: Screenshots Placeholder

Use screenshots from docs/screenshots: login page, dashboard, management pages, reports, audit log, and Swagger.

## Slide 11: Testing

Testing includes backend build, frontend build, Docker config, migration, seed, health endpoint, Swagger endpoint, login API, CRUD smoke test, browser smoke test, screenshots, and uniqueness validation.

## Slide 12: Future Scope

- Create Invoice: Create Invoice for cost control system with clear steps, ownership, and audit-ready status updates.
- Record Payment: Record Payment for cost control system with clear steps, ownership, and audit-ready status updates.
- Close Audit Entry: Close Audit Entry for cost control system with clear steps, ownership, and audit-ready status updates.
- PDF/Excel export
- role-based permissions
- email/SMS notifications
- advanced analytics

## Slide 13: Conclusion

Cost Control Management System is major-project ready because it includes working code, workflows, analytics scope, seed data, Docker setup, validation, browser testing, screenshots, config-driven project material, and complete submission documentation.
