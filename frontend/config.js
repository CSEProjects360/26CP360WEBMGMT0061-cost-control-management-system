window.PROJECT_CONFIG = {
  "projectName": "cost-control-management-system",
  "displayName": "Cost Control System",
  "shortDescription": "Cost Control System for finance & billing workflows, dashboard tracking, domain records, reports, and audit history.",
  "longDescription": "A student-ready cost control system generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.",
  "targetUsers": [
    "Finance Admin",
    "Accountant",
    "Auditor",
    "Manager"
  ],
  "useCases": [
    "Manage cost control accounts for Cost Control System",
    "Track cost control invoices and operational ownership",
    "Run create invoice workflow",
    "Generate cost control reports and audit history"
  ],
  "projectCategory": "web",
  "projectCategoryName": "Web Application",
  "category": "Management",
  "layoutVariant": "split-console",
  "visualIdentity": {
    "icon": "BadgeDollarSign",
    "heroTitle": "Cost Control System Workspace",
    "heroSubtitle": "Cost Control System workspace for cost control accounts, cost control invoices, cost control payments, cost control expenses, guided workflows, reports, and audit history.",
    "vectorTitle": "Cost Control System vector dashboard",
    "vectorMotifs": [
      "Cost Control Accounts",
      "Cost Control Invoices",
      "Cost Control Payments",
      "Cost Control Expenses",
      "Cost Control Audit Entries"
    ],
    "badge": "Finance Major Project",
    "vectorStyle": "finance-workflow"
  },
  "sidebarGroups": [
    {
      "group": "Finance Operations",
      "items": [
        {
          "label": "Dashboard",
          "icon": "BadgeIndianRupee",
          "route": "/dashboard",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 1
        },
        {
          "label": "Cost Control Accounts",
          "icon": "Landmark",
          "route": "/cost-control-accounts",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 2
        },
        {
          "label": "Cost Control Invoices",
          "icon": "FileText",
          "route": "/cost-control-invoices",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 3
        },
        {
          "label": "Cost Control Payments",
          "icon": "CreditCard",
          "route": "/cost-control-payments",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 4
        },
        {
          "label": "Cost Control Expenses",
          "icon": "Receipt",
          "route": "/cost-control-expenses",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 5
        },
        {
          "label": "Cost Control Audit Entries",
          "icon": "ShieldCheck",
          "route": "/cost-control-audit-entries",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 6
        },
        {
          "label": "Create Invoice",
          "icon": "CreditCard",
          "route": "/cost-control-workflows/create-invoice",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 7
        },
        {
          "label": "Record Payment",
          "icon": "CreditCard",
          "route": "/cost-control-workflows/record-payment",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 8
        },
        {
          "label": "Close Audit Entry",
          "icon": "CreditCard",
          "route": "/cost-control-workflows/close-audit-entry",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 9
        },
        {
          "label": "Reports",
          "icon": "ChartNoAxesCombined",
          "route": "/reports",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 10
        },
        {
          "label": "Audit Trail",
          "icon": "History",
          "route": "/audit-logs",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 11
        }
      ]
    }
  ],
  "entities": [
    {
      "name": "CostControlAccount",
      "plural": "Cost Control Accounts",
      "route": "/cost-control-accounts",
      "icon": "Landmark",
      "fields": [
        {
          "name": "accountCode",
          "label": "Cost Control Account Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Cost Control Account Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Cost Control Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Finance & Billing Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Cost Control Account Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "accountCode",
          "label": "Cost Control Account Code",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "accountType",
          "label": "Cost Control Account Type",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "balance",
          "label": "Cost Control Balance",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Cost Control Accounts",
        "createAction": "Add Cost Control Account",
        "intro": "Cost Control System uses cost control accounts to handle cost control operations with domain-specific tracking.",
        "searchPlaceholder": "Search cost control accounts by code, name, category, owner, or status...",
        "emptyState": "No cost control accounts have been added yet.",
        "successMessage": "Cost Control Account saved successfully.",
        "validationMessage": "Please enter valid cost control accounts details."
      },
      "seed": [
        {
          "accountCode": "CCA-2026-0001",
          "name": "Aarav Sharma",
          "category": "Cost Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "accountType": "Cost Operations",
          "balance": 1250,
          "title": "Cost Control Expense Claim"
        },
        {
          "accountCode": "CCA-2026-0002",
          "name": "Diya Patel",
          "category": "Cost Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "accountType": "Cost Service",
          "balance": 2500,
          "title": "Cost Control Payment Receipt"
        },
        {
          "accountCode": "CCA-2026-0003",
          "name": "Rohan Mehta",
          "category": "Cost Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "accountType": "Cost Review",
          "balance": 3750,
          "title": "Cost Control Budget Review"
        },
        {
          "accountCode": "CCA-2026-0004",
          "name": "Ananya Rao",
          "category": "Cost Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "accountType": "Cost Support",
          "balance": 5000,
          "title": "Cost Control Invoice INV-204"
        },
        {
          "accountCode": "CCA-2026-0005",
          "name": "Kabir Singh",
          "category": "Cost Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "accountType": "Cost Operations",
          "balance": 6250,
          "title": "Cost Control Expense Claim"
        },
        {
          "accountCode": "CCA-2026-0006",
          "name": "Isha Nair",
          "category": "Cost Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "accountType": "Cost Service",
          "balance": 7500,
          "title": "Cost Control Payment Receipt"
        },
        {
          "accountCode": "CCA-2026-0007",
          "name": "Arjun Verma",
          "category": "Cost Review",
          "ownerName": "Arjun Verma",
          "status": "Active",
          "accountType": "Cost Review",
          "balance": 8750,
          "title": "Cost Control Budget Review"
        },
        {
          "accountCode": "CCA-2026-0008",
          "name": "Meera Iyer",
          "category": "Cost Support",
          "ownerName": "Meera Iyer",
          "status": "Pending Review",
          "accountType": "Cost Support",
          "balance": 10000,
          "title": "Cost Control Invoice INV-204"
        },
        {
          "accountCode": "CCA-2026-0009",
          "name": "Vivaan Joshi",
          "category": "Cost Operations",
          "ownerName": "Vivaan Joshi",
          "status": "Approved",
          "accountType": "Cost Operations",
          "balance": 11250,
          "title": "Cost Control Expense Claim"
        },
        {
          "accountCode": "CCA-2026-0010",
          "name": "Sara Khan",
          "category": "Cost Service",
          "ownerName": "Sara Khan",
          "status": "In Progress",
          "accountType": "Cost Service",
          "balance": 12500,
          "title": "Cost Control Payment Receipt"
        }
      ]
    },
    {
      "name": "CostControlInvoice",
      "plural": "Cost Control Invoices",
      "route": "/cost-control-invoices",
      "icon": "FileText",
      "fields": [
        {
          "name": "invoiceCode",
          "label": "Cost Control Invoice Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Cost Control Invoice Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Cost Control Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Finance & Billing Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Cost Control Invoice Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "invoiceNo",
          "label": "Cost Control Invoice Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "invoiceDate",
          "label": "Cost Control Invoice Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Cost Control Invoice Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Cost Control Invoices",
        "createAction": "Manage Cost Control Invoice",
        "intro": "Cost Control System uses cost control invoices to handle cost control operations with domain-specific tracking.",
        "searchPlaceholder": "Search cost control invoices by code, name, category, owner, or status...",
        "emptyState": "No cost control invoices have been added yet.",
        "successMessage": "Cost Control Invoice saved successfully.",
        "validationMessage": "Please enter valid cost control invoices details."
      },
      "seed": [
        {
          "invoiceCode": "CCI-2026-0001",
          "name": "Aarav Sharma",
          "category": "Cost Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "invoiceNo": "CCI-2026-0001",
          "invoiceDate": "2026-05-01",
          "amount": 1250,
          "title": "Cost Control Expense Claim"
        },
        {
          "invoiceCode": "CCI-2026-0002",
          "name": "Diya Patel",
          "category": "Cost Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "invoiceNo": "CCI-2026-0002",
          "invoiceDate": "2026-05-02",
          "amount": 2500,
          "title": "Cost Control Payment Receipt"
        },
        {
          "invoiceCode": "CCI-2026-0003",
          "name": "Rohan Mehta",
          "category": "Cost Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "invoiceNo": "CCI-2026-0003",
          "invoiceDate": "2026-05-03",
          "amount": 3750,
          "title": "Cost Control Budget Review"
        },
        {
          "invoiceCode": "CCI-2026-0004",
          "name": "Ananya Rao",
          "category": "Cost Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "invoiceNo": "CCI-2026-0004",
          "invoiceDate": "2026-05-04",
          "amount": 5000,
          "title": "Cost Control Invoice INV-204"
        },
        {
          "invoiceCode": "CCI-2026-0005",
          "name": "Kabir Singh",
          "category": "Cost Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "invoiceNo": "CCI-2026-0005",
          "invoiceDate": "2026-05-05",
          "amount": 6250,
          "title": "Cost Control Expense Claim"
        },
        {
          "invoiceCode": "CCI-2026-0006",
          "name": "Isha Nair",
          "category": "Cost Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "invoiceNo": "CCI-2026-0006",
          "invoiceDate": "2026-05-06",
          "amount": 7500,
          "title": "Cost Control Payment Receipt"
        }
      ]
    },
    {
      "name": "CostControlPayment",
      "plural": "Cost Control Payments",
      "route": "/cost-control-payments",
      "icon": "CreditCard",
      "fields": [
        {
          "name": "paymentCode",
          "label": "Cost Control Payment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Cost Control Payment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Cost Control Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Finance & Billing Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Cost Control Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "paymentNo",
          "label": "Cost Control Payment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentDate",
          "label": "Cost Control Payment Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Cost Control Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Cost Control Payments",
        "createAction": "Manage Cost Control Payment",
        "intro": "Cost Control System uses cost control payments to handle cost control operations with domain-specific tracking.",
        "searchPlaceholder": "Search cost control payments by code, name, category, owner, or status...",
        "emptyState": "No cost control payments have been added yet.",
        "successMessage": "Cost Control Payment saved successfully.",
        "validationMessage": "Please enter valid cost control payments details."
      },
      "seed": [
        {
          "paymentCode": "CCP-2026-0001",
          "name": "Aarav Sharma",
          "category": "Cost Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "paymentNo": "CCP-2026-0001",
          "paymentDate": "2026-05-01",
          "paymentStatus": "Active",
          "title": "Cost Control Expense Claim"
        },
        {
          "paymentCode": "CCP-2026-0002",
          "name": "Diya Patel",
          "category": "Cost Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "paymentNo": "CCP-2026-0002",
          "paymentDate": "2026-05-02",
          "paymentStatus": "Pending Review",
          "title": "Cost Control Payment Receipt"
        },
        {
          "paymentCode": "CCP-2026-0003",
          "name": "Rohan Mehta",
          "category": "Cost Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "paymentNo": "CCP-2026-0003",
          "paymentDate": "2026-05-03",
          "paymentStatus": "Approved",
          "title": "Cost Control Budget Review"
        },
        {
          "paymentCode": "CCP-2026-0004",
          "name": "Ananya Rao",
          "category": "Cost Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "paymentNo": "CCP-2026-0004",
          "paymentDate": "2026-05-04",
          "paymentStatus": "In Progress",
          "title": "Cost Control Invoice INV-204"
        },
        {
          "paymentCode": "CCP-2026-0005",
          "name": "Kabir Singh",
          "category": "Cost Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "paymentNo": "CCP-2026-0005",
          "paymentDate": "2026-05-05",
          "paymentStatus": "Closed",
          "title": "Cost Control Expense Claim"
        },
        {
          "paymentCode": "CCP-2026-0006",
          "name": "Isha Nair",
          "category": "Cost Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "paymentNo": "CCP-2026-0006",
          "paymentDate": "2026-05-06",
          "paymentStatus": "Escalated",
          "title": "Cost Control Payment Receipt"
        }
      ]
    },
    {
      "name": "CostControlExpense",
      "plural": "Cost Control Expenses",
      "route": "/cost-control-expenses",
      "icon": "Receipt",
      "fields": [
        {
          "name": "expenseCode",
          "label": "Cost Control Expense Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Cost Control Expense Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Cost Control Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Finance & Billing Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Cost Control Expense Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "expenseNo",
          "label": "Cost Control Expense Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "expenseType",
          "label": "Cost Control Expense Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "amount",
          "label": "Cost Control Expense Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Cost Control Expenses",
        "createAction": "Manage Cost Control Expense",
        "intro": "Cost Control System uses cost control expenses to handle cost control operations with domain-specific tracking.",
        "searchPlaceholder": "Search cost control expenses by code, name, category, owner, or status...",
        "emptyState": "No cost control expenses have been added yet.",
        "successMessage": "Cost Control Expense saved successfully.",
        "validationMessage": "Please enter valid cost control expenses details."
      },
      "seed": [
        {
          "expenseCode": "CCE-2026-0001",
          "name": "Aarav Sharma",
          "category": "Cost Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "expenseNo": "CCE-2026-0001",
          "expenseType": "Cost Operations",
          "amount": 1250,
          "title": "Cost Control Expense Claim"
        },
        {
          "expenseCode": "CCE-2026-0002",
          "name": "Diya Patel",
          "category": "Cost Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "expenseNo": "CCE-2026-0002",
          "expenseType": "Cost Service",
          "amount": 2500,
          "title": "Cost Control Payment Receipt"
        },
        {
          "expenseCode": "CCE-2026-0003",
          "name": "Rohan Mehta",
          "category": "Cost Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "expenseNo": "CCE-2026-0003",
          "expenseType": "Cost Review",
          "amount": 3750,
          "title": "Cost Control Budget Review"
        },
        {
          "expenseCode": "CCE-2026-0004",
          "name": "Ananya Rao",
          "category": "Cost Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "expenseNo": "CCE-2026-0004",
          "expenseType": "Cost Support",
          "amount": 5000,
          "title": "Cost Control Invoice INV-204"
        },
        {
          "expenseCode": "CCE-2026-0005",
          "name": "Kabir Singh",
          "category": "Cost Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "expenseNo": "CCE-2026-0005",
          "expenseType": "Cost Operations",
          "amount": 6250,
          "title": "Cost Control Expense Claim"
        },
        {
          "expenseCode": "CCE-2026-0006",
          "name": "Isha Nair",
          "category": "Cost Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "expenseNo": "CCE-2026-0006",
          "expenseType": "Cost Service",
          "amount": 7500,
          "title": "Cost Control Payment Receipt"
        }
      ]
    },
    {
      "name": "CostControlAuditEntry",
      "plural": "Cost Control Audit Entries",
      "route": "/cost-control-audit-entries",
      "icon": "ShieldCheck",
      "fields": [
        {
          "name": "auditEntryCode",
          "label": "Cost Control AuditEntry Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Cost Control AuditEntry Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Cost Control Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Finance & Billing Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Cost Control AuditEntry Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "auditNo",
          "label": "Cost Control Audit Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "period",
          "label": "Cost Control Audit Period",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "riskLevel",
          "label": "Cost Control Risk Level",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Cost Control Audit Entries",
        "createAction": "Manage Cost Control AuditEntry",
        "intro": "Cost Control System uses cost control audit entries to handle cost control operations with domain-specific tracking.",
        "searchPlaceholder": "Search cost control audit entries by code, name, category, owner, or status...",
        "emptyState": "No cost control audit entries have been added yet.",
        "successMessage": "Cost Control Audit Entry saved successfully.",
        "validationMessage": "Please enter valid cost control audit entries details."
      },
      "seed": [
        {
          "auditEntryCode": "CCAE-2026-0001",
          "name": "Aarav Sharma",
          "category": "Cost Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "auditNo": "CCAE-2026-0001",
          "period": 1250,
          "riskLevel": "High",
          "title": "Cost Control Expense Claim"
        },
        {
          "auditEntryCode": "CCAE-2026-0002",
          "name": "Diya Patel",
          "category": "Cost Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "auditNo": "CCAE-2026-0002",
          "period": 2500,
          "riskLevel": "Medium",
          "title": "Cost Control Payment Receipt"
        },
        {
          "auditEntryCode": "CCAE-2026-0003",
          "name": "Rohan Mehta",
          "category": "Cost Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "auditNo": "CCAE-2026-0003",
          "period": 3750,
          "riskLevel": "Low",
          "title": "Cost Control Budget Review"
        },
        {
          "auditEntryCode": "CCAE-2026-0004",
          "name": "Ananya Rao",
          "category": "Cost Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "auditNo": "CCAE-2026-0004",
          "period": 5000,
          "riskLevel": "Critical",
          "title": "Cost Control Invoice INV-204"
        },
        {
          "auditEntryCode": "CCAE-2026-0005",
          "name": "Kabir Singh",
          "category": "Cost Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "auditNo": "CCAE-2026-0005",
          "period": 6250,
          "riskLevel": "High",
          "title": "Cost Control Expense Claim"
        },
        {
          "auditEntryCode": "CCAE-2026-0006",
          "name": "Isha Nair",
          "category": "Cost Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "auditNo": "CCAE-2026-0006",
          "period": 7500,
          "riskLevel": "Medium",
          "title": "Cost Control Payment Receipt"
        }
      ]
    }
  ],
  "workflows": [
    {
      "name": "CreateInvoice",
      "label": "Create Invoice",
      "description": "Create Invoice for cost control system with clear steps, ownership, and audit-ready status updates.",
      "route": "/cost-control-workflows/create-invoice",
      "steps": [
        "Select Account",
        "Add Line Items",
        "Apply Tax",
        "Send Invoice"
      ],
      "actions": [
        "Select Account",
        "Add Line Items",
        "Apply Tax",
        "Send Invoice"
      ],
      "serviceMethod": "createInvoice",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "RecordPayment",
      "label": "Record Payment",
      "description": "Record Payment for cost control system with clear steps, ownership, and audit-ready status updates.",
      "route": "/cost-control-workflows/record-payment",
      "steps": [
        "Match Invoice",
        "Capture Method",
        "Verify Amount",
        "Mark Paid"
      ],
      "actions": [
        "Match Invoice",
        "Capture Method",
        "Verify Amount",
        "Mark Paid"
      ],
      "serviceMethod": "recordPayment",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "CloseAuditEntry",
      "label": "Close Audit Entry",
      "description": "Close Audit Entry for cost control system with clear steps, ownership, and audit-ready status updates.",
      "route": "/cost-control-workflows/close-audit-entry",
      "steps": [
        "Review Transaction",
        "Assign Risk",
        "Add Notes",
        "Close Audit"
      ],
      "actions": [
        "Review Transaction",
        "Assign Risk",
        "Add Notes",
        "Close Audit"
      ],
      "serviceMethod": "closeAuditEntry",
      "pluginHook": "generateWorkflowActions"
    }
  ],
  "pluginHooks": [
    "beforeCreateEntity",
    "afterCreateEntity",
    "calculateDerivedFields",
    "generateWorkflowActions",
    "seedDomainData"
  ],
  "theme": {
    "accent": "finance-cost-control",
    "sidebarTitle": "Cost Control System for finance & billing workflows, dashboard tracking, domain records, reports, and audit history."
  },
  "themeConfig": {
    "projectName": "cost-control-management-system",
    "displayName": "Cost Control System",
    "domain": "finance-cost-control",
    "designTemplateId": "finance-split-console",
    "designTemplateName": "Cost Control System Split Console",
    "style": "finance-major-project",
    "styleDescription": "Cost Control System layout with finance-workflow visuals and domain-specific controls.",
    "colors": {
      "primary": "#047857",
      "accent": "#f97316",
      "background": "#f7fee7",
      "surface": "#ffffff",
      "muted": "#dcfce7",
      "text": "#111827"
    },
    "radius": "10px",
    "density": "comfortable",
    "vector": "finance-workflow",
    "vectorFamily": "finance-cost-control",
    "illustration": {
      "title": "Cost Control System visual",
      "motifs": [
        "Cost Control Accounts",
        "Cost Control Invoices",
        "Cost Control Payments",
        "Cost Control Expenses"
      ]
    },
    "sidebarVariant": "split-console",
    "cardStyle": "insight-panel",
    "layout": {
      "variant": "split-console"
    }
  },
  "dashboardTitle": "Cost Control System Command Center",
  "dashboardIntro": "Cost Control System shows cost control accounts, cost control invoices, cost control payments, cost control expenses, workflows, alerts, and reports.",
  "workflowPanelTitle": "Cost Control System Workflow Board",
  "tableSearchPlaceholder": "Search cost control accounts, cost control invoices, cost control payments...",
  "emptyState": "No cost control accounts found for this filter.",
  "navigationLabels": [
    {
      "to": "/dashboard",
      "label": "Dashboard",
      "icon": "BadgeIndianRupee",
      "group": "Finance Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/cost-control-accounts",
      "label": "Cost Control Accounts",
      "icon": "Landmark",
      "group": "Finance Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/cost-control-invoices",
      "label": "Cost Control Invoices",
      "icon": "FileText",
      "group": "Finance Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/cost-control-payments",
      "label": "Cost Control Payments",
      "icon": "CreditCard",
      "group": "Finance Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/cost-control-expenses",
      "label": "Cost Control Expenses",
      "icon": "Receipt",
      "group": "Finance Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/cost-control-audit-entries",
      "label": "Cost Control Audit Entries",
      "icon": "ShieldCheck",
      "group": "Finance Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/cost-control-workflows/create-invoice",
      "label": "Create Invoice",
      "icon": "CreditCard",
      "group": "Finance Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/cost-control-workflows/record-payment",
      "label": "Record Payment",
      "icon": "CreditCard",
      "group": "Finance Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/cost-control-workflows/close-audit-entry",
      "label": "Close Audit Entry",
      "icon": "CreditCard",
      "group": "Finance Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/reports",
      "label": "Reports",
      "icon": "ChartNoAxesCombined",
      "group": "Finance Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/audit-logs",
      "label": "Audit Trail",
      "icon": "History",
      "group": "Finance Operations",
      "roles": [
        "admin",
        "operator"
      ]
    }
  ],
  "dashboardCards": [
    {
      "key": "domain:CostControlAccount",
      "title": "Total Invoices",
      "helper": "count metric from CostControlAccount",
      "sourceEntity": "CostControlAccount",
      "metric": "count",
      "value": "27"
    },
    {
      "key": "domain:CostControlInvoice",
      "title": "Pending Payments",
      "helper": "pendingCount metric from CostControlInvoice",
      "sourceEntity": "CostControlInvoice",
      "metric": "pendingCount",
      "value": "40"
    },
    {
      "key": "domain:CostControlPayment",
      "title": "Monthly Expenses",
      "helper": "sumValue metric from CostControlPayment",
      "sourceEntity": "CostControlPayment",
      "metric": "sumValue",
      "value": "41"
    },
    {
      "key": "domain:CostControlExpense",
      "title": "Audit Exceptions",
      "helper": "todayCount metric from CostControlExpense",
      "sourceEntity": "CostControlExpense",
      "metric": "todayCount",
      "value": "45"
    }
  ],
  "domainModules": [
    {
      "title": "Cost Control Accounts",
      "description": "Cost Control Accounts module with Cost Control Account Code, Cost Control Account Name, Cost Control Category, Finance & Billing Management Owner.",
      "metric": "24",
      "tone": "blue"
    },
    {
      "title": "Cost Control Invoices",
      "description": "Cost Control Invoices module with Cost Control Invoice Code, Cost Control Invoice Name, Cost Control Category, Finance & Billing Management Owner.",
      "metric": "10",
      "tone": "emerald"
    },
    {
      "title": "Cost Control Payments",
      "description": "Cost Control Payments module with Cost Control Payment Code, Cost Control Payment Name, Cost Control Category, Finance & Billing Management Owner.",
      "metric": "25",
      "tone": "amber"
    },
    {
      "title": "Cost Control Expenses",
      "description": "Cost Control Expenses module with Cost Control Expense Code, Cost Control Expense Name, Cost Control Category, Finance & Billing Management Owner.",
      "metric": "29",
      "tone": "rose"
    },
    {
      "title": "Cost Control Audit Entries",
      "description": "Cost Control Audit Entries module with Cost Control AuditEntry Code, Cost Control AuditEntry Name, Cost Control Category, Finance & Billing Management Owner.",
      "metric": "18",
      "tone": "violet"
    }
  ],
  "workflowSteps": [
    "Select Account",
    "Add Line Items",
    "Apply Tax",
    "Send Invoice"
  ],
  "quickActions": [
    "Create Invoice",
    "Record Payment",
    "Close Audit Entry"
  ],
  "insightPanels": [
    {
      "title": "Create Invoice",
      "value": "15",
      "description": "Create Invoice for cost control system with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Record Payment",
      "value": "12",
      "description": "Record Payment for cost control system with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Close Audit Entry",
      "value": "19",
      "description": "Close Audit Entry for cost control system with clear steps, ownership, and audit-ready status updates."
    }
  ],
  "formSchema": [
    {
      "name": "accountCode",
      "label": "Cost Control Account Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true,
      "unique": true
    },
    {
      "name": "name",
      "label": "Cost Control Account Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "category",
      "label": "Cost Control Category",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "ownerName",
      "label": "Finance & Billing Management Owner",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "status",
      "label": "Cost Control Account Status",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending Review",
        "Approved",
        "Closed"
      ]
    },
    {
      "name": "accountCode",
      "label": "Cost Control Account Code",
      "type": "number",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "accountType",
      "label": "Cost Control Account Type",
      "type": "number",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "balance",
      "label": "Cost Control Balance",
      "type": "number",
      "required": true,
      "table": true,
      "form": true
    }
  ],
  "recordPage": {
    "entityName": "CostControlAccount",
    "title": "Cost Control Accounts",
    "route": "/cost-control-accounts",
    "createAction": "Add Cost Control Account",
    "intro": "Cost Control System uses cost control accounts to handle cost control operations with domain-specific tracking.",
    "searchPlaceholder": "Search cost control accounts by code, name, category, owner, or status...",
    "emptyState": "No cost control accounts have been added yet.",
    "fields": [
      {
        "name": "accountCode",
        "label": "Cost Control Account Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Cost Control Account Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Cost Control Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Finance & Billing Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Cost Control Account Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "accountCode",
        "label": "Cost Control Account Code",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "accountType",
        "label": "Cost Control Account Type",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "balance",
        "label": "Cost Control Balance",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "accountCode",
        "label": "Cost Control Account Code"
      },
      {
        "key": "name",
        "label": "Cost Control Account Name"
      },
      {
        "key": "category",
        "label": "Cost Control Category"
      },
      {
        "key": "ownerName",
        "label": "Finance & Billing Management Owner"
      },
      {
        "key": "status",
        "label": "Cost Control Account Status"
      },
      {
        "key": "accountCode",
        "label": "Cost Control Account Code"
      },
      {
        "key": "accountType",
        "label": "Cost Control Account Type"
      },
      {
        "key": "balance",
        "label": "Cost Control Balance"
      }
    ]
  },
  "transactionPage": {
    "entityName": "CostControlInvoice",
    "title": "Cost Control Invoices",
    "route": "/cost-control-invoices",
    "createAction": "Manage Cost Control Invoice",
    "intro": "Cost Control System uses cost control invoices to handle cost control operations with domain-specific tracking.",
    "searchPlaceholder": "Search cost control invoices by code, name, category, owner, or status...",
    "emptyState": "No cost control invoices have been added yet.",
    "fields": [
      {
        "name": "invoiceCode",
        "label": "Cost Control Invoice Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Cost Control Invoice Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Cost Control Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Finance & Billing Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Cost Control Invoice Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "invoiceNo",
        "label": "Cost Control Invoice Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "invoiceDate",
        "label": "Cost Control Invoice Date",
        "type": "date",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "amount",
        "label": "Cost Control Invoice Amount",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "invoiceCode",
        "label": "Cost Control Invoice Code"
      },
      {
        "key": "name",
        "label": "Cost Control Invoice Name"
      },
      {
        "key": "category",
        "label": "Cost Control Category"
      },
      {
        "key": "ownerName",
        "label": "Finance & Billing Management Owner"
      },
      {
        "key": "status",
        "label": "Cost Control Invoice Status"
      },
      {
        "key": "invoiceNo",
        "label": "Cost Control Invoice Number"
      },
      {
        "key": "invoiceDate",
        "label": "Cost Control Invoice Date"
      },
      {
        "key": "amount",
        "label": "Cost Control Invoice Amount"
      }
    ]
  },
  "entityPages": {
    "CostControlAccount": {
      "entityName": "CostControlAccount",
      "title": "Cost Control Accounts",
      "route": "/cost-control-accounts",
      "createAction": "Add Cost Control Account",
      "intro": "Cost Control System uses cost control accounts to handle cost control operations with domain-specific tracking.",
      "searchPlaceholder": "Search cost control accounts by code, name, category, owner, or status...",
      "emptyState": "No cost control accounts have been added yet.",
      "fields": [
        {
          "name": "accountCode",
          "label": "Cost Control Account Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Cost Control Account Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Cost Control Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Finance & Billing Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Cost Control Account Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "accountCode",
          "label": "Cost Control Account Code",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "accountType",
          "label": "Cost Control Account Type",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "balance",
          "label": "Cost Control Balance",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "accountCode",
          "label": "Cost Control Account Code"
        },
        {
          "key": "name",
          "label": "Cost Control Account Name"
        },
        {
          "key": "category",
          "label": "Cost Control Category"
        },
        {
          "key": "ownerName",
          "label": "Finance & Billing Management Owner"
        },
        {
          "key": "status",
          "label": "Cost Control Account Status"
        },
        {
          "key": "accountCode",
          "label": "Cost Control Account Code"
        },
        {
          "key": "accountType",
          "label": "Cost Control Account Type"
        },
        {
          "key": "balance",
          "label": "Cost Control Balance"
        }
      ]
    },
    "CostControlInvoice": {
      "entityName": "CostControlInvoice",
      "title": "Cost Control Invoices",
      "route": "/cost-control-invoices",
      "createAction": "Manage Cost Control Invoice",
      "intro": "Cost Control System uses cost control invoices to handle cost control operations with domain-specific tracking.",
      "searchPlaceholder": "Search cost control invoices by code, name, category, owner, or status...",
      "emptyState": "No cost control invoices have been added yet.",
      "fields": [
        {
          "name": "invoiceCode",
          "label": "Cost Control Invoice Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Cost Control Invoice Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Cost Control Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Finance & Billing Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Cost Control Invoice Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "invoiceNo",
          "label": "Cost Control Invoice Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "invoiceDate",
          "label": "Cost Control Invoice Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Cost Control Invoice Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "invoiceCode",
          "label": "Cost Control Invoice Code"
        },
        {
          "key": "name",
          "label": "Cost Control Invoice Name"
        },
        {
          "key": "category",
          "label": "Cost Control Category"
        },
        {
          "key": "ownerName",
          "label": "Finance & Billing Management Owner"
        },
        {
          "key": "status",
          "label": "Cost Control Invoice Status"
        },
        {
          "key": "invoiceNo",
          "label": "Cost Control Invoice Number"
        },
        {
          "key": "invoiceDate",
          "label": "Cost Control Invoice Date"
        },
        {
          "key": "amount",
          "label": "Cost Control Invoice Amount"
        }
      ]
    },
    "CostControlPayment": {
      "entityName": "CostControlPayment",
      "title": "Cost Control Payments",
      "route": "/cost-control-payments",
      "createAction": "Manage Cost Control Payment",
      "intro": "Cost Control System uses cost control payments to handle cost control operations with domain-specific tracking.",
      "searchPlaceholder": "Search cost control payments by code, name, category, owner, or status...",
      "emptyState": "No cost control payments have been added yet.",
      "fields": [
        {
          "name": "paymentCode",
          "label": "Cost Control Payment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Cost Control Payment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Cost Control Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Finance & Billing Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Cost Control Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "paymentNo",
          "label": "Cost Control Payment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentDate",
          "label": "Cost Control Payment Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Cost Control Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "paymentCode",
          "label": "Cost Control Payment Code"
        },
        {
          "key": "name",
          "label": "Cost Control Payment Name"
        },
        {
          "key": "category",
          "label": "Cost Control Category"
        },
        {
          "key": "ownerName",
          "label": "Finance & Billing Management Owner"
        },
        {
          "key": "status",
          "label": "Cost Control Payment Status"
        },
        {
          "key": "paymentNo",
          "label": "Cost Control Payment Number"
        },
        {
          "key": "paymentDate",
          "label": "Cost Control Payment Date"
        },
        {
          "key": "paymentStatus",
          "label": "Cost Control Payment Status"
        }
      ]
    },
    "CostControlExpense": {
      "entityName": "CostControlExpense",
      "title": "Cost Control Expenses",
      "route": "/cost-control-expenses",
      "createAction": "Manage Cost Control Expense",
      "intro": "Cost Control System uses cost control expenses to handle cost control operations with domain-specific tracking.",
      "searchPlaceholder": "Search cost control expenses by code, name, category, owner, or status...",
      "emptyState": "No cost control expenses have been added yet.",
      "fields": [
        {
          "name": "expenseCode",
          "label": "Cost Control Expense Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Cost Control Expense Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Cost Control Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Finance & Billing Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Cost Control Expense Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "expenseNo",
          "label": "Cost Control Expense Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "expenseType",
          "label": "Cost Control Expense Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "amount",
          "label": "Cost Control Expense Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "expenseCode",
          "label": "Cost Control Expense Code"
        },
        {
          "key": "name",
          "label": "Cost Control Expense Name"
        },
        {
          "key": "category",
          "label": "Cost Control Category"
        },
        {
          "key": "ownerName",
          "label": "Finance & Billing Management Owner"
        },
        {
          "key": "status",
          "label": "Cost Control Expense Status"
        },
        {
          "key": "expenseNo",
          "label": "Cost Control Expense Number"
        },
        {
          "key": "expenseType",
          "label": "Cost Control Expense Type"
        },
        {
          "key": "amount",
          "label": "Cost Control Expense Amount"
        }
      ]
    },
    "CostControlAuditEntry": {
      "entityName": "CostControlAuditEntry",
      "title": "Cost Control Audit Entries",
      "route": "/cost-control-audit-entries",
      "createAction": "Manage Cost Control AuditEntry",
      "intro": "Cost Control System uses cost control audit entries to handle cost control operations with domain-specific tracking.",
      "searchPlaceholder": "Search cost control audit entries by code, name, category, owner, or status...",
      "emptyState": "No cost control audit entries have been added yet.",
      "fields": [
        {
          "name": "auditEntryCode",
          "label": "Cost Control AuditEntry Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Cost Control AuditEntry Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Cost Control Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Finance & Billing Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Cost Control AuditEntry Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "auditNo",
          "label": "Cost Control Audit Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "period",
          "label": "Cost Control Audit Period",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "riskLevel",
          "label": "Cost Control Risk Level",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "auditEntryCode",
          "label": "Cost Control AuditEntry Code"
        },
        {
          "key": "name",
          "label": "Cost Control AuditEntry Name"
        },
        {
          "key": "category",
          "label": "Cost Control Category"
        },
        {
          "key": "ownerName",
          "label": "Finance & Billing Management Owner"
        },
        {
          "key": "status",
          "label": "Cost Control AuditEntry Status"
        },
        {
          "key": "auditNo",
          "label": "Cost Control Audit Number"
        },
        {
          "key": "period",
          "label": "Cost Control Audit Period"
        },
        {
          "key": "riskLevel",
          "label": "Cost Control Risk Level"
        }
      ]
    }
  },
  "reportSections": [
    {
      "heading": "Project Overview",
      "description": "A student-ready cost control system generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation."
    },
    {
      "heading": "Demo Use Cases",
      "description": "Manage cost control accounts for Cost Control System, Track cost control invoices and operational ownership, Run create invoice workflow, Generate cost control reports and audit history"
    },
    {
      "heading": "Learning Outcomes",
      "description": "Cost Control System domain modelling, Finance & Billing Management CRUD and dashboard design, Cost Control workflow automation, Student-ready documentation, screenshots, and Docker deployment"
    }
  ],
  "docs": {
    "problemStatement": "Cost Control System needs a focused system for cost control accounts, cost control invoices, cost control payments, cost control expenses, workflows, reports, and audit visibility instead of manual spreadsheets.",
    "learningOutcomes": [
      "Cost Control System domain modelling",
      "Finance & Billing Management CRUD and dashboard design",
      "Cost Control workflow automation",
      "Student-ready documentation, screenshots, and Docker deployment"
    ]
  },
  "frontendType": "html-tailwind",
  "frontendName": "HTML + Tailwind",
  "frontendMode": "pure-html"
};

window.API_URL = 'http://localhost:18080/api';
