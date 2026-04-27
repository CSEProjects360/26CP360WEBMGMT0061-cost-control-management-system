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
