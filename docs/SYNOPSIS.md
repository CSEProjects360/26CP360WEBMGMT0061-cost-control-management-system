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
