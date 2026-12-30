# FezuERP website: guide for whoever works on it next

Shop software for Fazal Clothes (wholesale suits). The shop uses it every day with real data. The owner writes Roman Urdu / Hindi: answer in simple Roman Urdu.

## Where everything is
| Part | Place |
| --- | --- |
| Website code (this repo) | GitHub `fezu22/FEZU_ERP-F`, React + Vite + Tailwind |
| Server code | GitHub `fezu22/FEZU_ERP_B`, see its own `AGENTS.md` |
| Live website | https://fezu-rp.pages.dev, Cloudflare Pages project `fezu-rp` |
| Live API | https://fezu-erp-api.muhammadfarazkhalil94.workers.dev/api, Cloudflare Worker `fezu-erp-api` |
| Data | Cloudflare D1 (SQL) database `fezu-erp`. MongoDB and Railway are no longer used |

## Work and go live
1. `npm install`, then `VITE_API_URL=http://localhost:8787/api npm run dev` with the server running locally.
2. `npm test` and `npx vite build`. 11 tests failed before the December 2026 work and still do; add no new failures.
3. Push to `main`: Cloudflare Pages builds and publishes it by itself. If the change needs a server change, put the server live first.

## Main files
- `App.jsx`: login, pages, saving, invoice view. `startNextBill()` empties New sale after a bill.
- `src/pages/new-sale/NewSale.jsx`: bill form, bill date, udhaar modal (`src/components/CreditCustomerDialog`), suggestions (`src/components/SuggestInput.jsx`).
- `src/pages/bill-receipt/BillReceipt.jsx`: receipt and print layout.
- `src/i18n/urdu.js`, `src/i18n/urduMore.js`: Urdu beside every English text. For a new English text add its Urdu there. In keys `#` stands for a number or amount and `~` for other words. Put `data-no-translate` on names of people and products.
- `src/data/businessLogic.js`: browser copy of the server's calculations. Change both together.

## Decisions by the owner
- No daily opening or closing. The Daily cash page (cash count, banks and wallets, withdrawals, financial history) was removed on purpose; its old rows stay in the database.
- A typed customer name is saved as a customer with the bill. Credit needs a mobile number.
- The receipt has no RATE column. Payment promises and quick suit stock entry were removed on purpose.
- Supplier cheques are given as a series (first number, count, cash dates from a calendar). They come off the supplier balance when given, and go back on if they bounce, are cancelled or are deleted. Customer cheques still count only when they clear.
- Show product names, not SKU codes.
- Never test by saving on the live site. Use a local copy.
- Never put passwords, tokens or keys in this repository.
