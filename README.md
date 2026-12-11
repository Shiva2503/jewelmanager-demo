# JewelManager – Collection, Inventory & Sales Demo

A frontend-only React + Vite demonstration for a small jewellery shop.

## Included modules
- Dashboard with customer, collection, sales and stock summaries
- Collection: Customers, Areas, Entries and Customer Statement
- Gold inventory with configurable purity variants (examples: 916, 999, 833, 750, 585)
- Silver inventory with configurable purity variants (examples: 999, 925, 900, 800)
- Add/edit/activate/deactivate metal variants
- Stock inward and outward movements with a purity-specific stock ledger
- Sales register with customer/area selection, jewellery category, metal, purity, weight and sale value
- Optional chit utilisation at sale checkout; this reduces the customer's available chit balance
- Basic operational reports

## Run locally
1. Install Node.js (Node 20.19+ or 22.12+ recommended).
2. Open this folder in VS Code.
3. In the terminal run:

   ```bash
   npm install
   npm run dev
   ```
4. Open the localhost URL printed by Vite (usually http://localhost:5173).

To test a production build:

```bash
npm run build
```

## Demo data and limitations
- Data is stored in the current browser using localStorage. It does not sync across devices.
- Use fictional customer details only. There is no authentication, backend, database, audit trail or cloud backup.
- Stock is tracked as aggregate grams by metal and purity. Individual SKU / jewellery-piece inventory, stone weight, gross/net weight, making charges, purchase valuation and barcode support are not included yet.
- Sales support one jewellery line per demo invoice. Multi-item invoices, sale returns, GST/accounting reports and production invoice numbering are future work.
- Chit collections and sales are separate transactions. Chit utilisation at checkout is recorded as a debit against the customer's collection balance; it does not create a new collection receipt.
- Confirm the shop's actual purity catalogue, stock measurement rules, chit redemption terms and accounting treatment before production use.
