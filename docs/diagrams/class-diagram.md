# Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class CostControlAccount {
    +accountCode
    +name
    +category
    +ownerName
    +status
    +accountCode
  }
  class CostControlInvoice {
    +invoiceCode
    +name
    +category
    +ownerName
    +status
    +invoiceNo
  }
  class CostControlPayment {
    +paymentCode
    +name
    +category
    +ownerName
    +status
    +paymentNo
  }
  class CostControlExpense {
    +expenseCode
    +name
    +category
    +ownerName
    +status
    +expenseNo
  }
  class CostControlAuditEntry {
    +auditEntryCode
    +name
    +category
    +ownerName
    +status
    +auditNo
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }
  CostControlAccount --> CostControlInvoice
  CostControlAccount --> CostControlPayment
  CostControlAccount --> CostControlExpense
  CostControlAccount --> CostControlAuditEntry
  User --> AuditLog
```
