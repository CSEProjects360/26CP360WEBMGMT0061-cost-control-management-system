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
