# Sumeki

Sumeki is a business management application I am developing with Laravel and PostgreSQL. It brings sales, stock and financial workflows into the same system, with a Filament administration panel and Livewire interactions.

**Status:** in development. The product name is Sumeki; the visual identity and older internal names are still being consolidated. The application source is currently in a private repository.

## The problem

A sale is more than a row in a sales table. It may reduce warehouse stock, register money in a cash session and leave a customer balance to collect later. A delivery, payment retry or reversal must preserve the relationship between those records.

Sumeki models those operations as business workflows, rather than letting each screen update balances independently.

## Product scope

| Area | Implemented modules |
| --- | --- |
| Commercial | Quotations, point of sale, customer orders, deliveries and fiscal documents |
| Inventory | Products and variants, warehouses, reservations, transfers and counts |
| Purchasing | Purchase orders, goods receipts, supplier invoices and payables |
| Finance | Cash sessions, receivables, payments, transfers and reconciliation |
| Administration | Company setup, roles, permissions, activity logging and reports |

Fiscal documents require issuer and business configuration. Individual printer or electronic integrations need their own validation.

## How the pieces fit

```mermaid
flowchart TD
    UI[Filament and Livewire] --> Services[Laravel domain services]
    Services --> Sales[Sales and pricing]
    Services --> Stock[Inventory ledger]
    Services --> Money[Payments and treasury]
    Sales --> DB[(PostgreSQL)]
    Stock --> DB
    Money --> DB
```

### One place to change stock

The inventory ledger records stock movements and updates balances. Idempotency keys identify repeated operations; PostgreSQL transaction and row locks coordinate writes. Sales, reservations and transfers share that ledger instead of maintaining their own stock arithmetic.

### Documents preserve their original values

Issued documents store their commercial values, including price, cost, tax and exchange-rate snapshots. Updating a catalogue price should not change an old sale or the historical report built from it.

### Financial actions have explicit boundaries

POS sales, receivable payments and bank reconciliation run through domain services with database transactions and locking. Reconciliation history remains separate from the original financial movement.

### Each company has its own instance

The ERP is separate from the SaaS control application. Each company instance has its own database, storage and credentials. That choice requires instance-aware releases, backups and workers, but gives business data an explicit isolation boundary.

## Verification

The repository contains PHPUnit feature tests for stock, pricing, sales, purchasing, treasury, permissions and reporting, plus browser scenarios. Feature tests require PostgreSQL, a dedicated test database and a separate schema so database behaviour is exercised against the actual engine.

## Stack

PHP · Laravel 13 · PostgreSQL · Filament 5 · Livewire 4 · Blade · Tailwind CSS 4 · Vite 8 · PHPUnit

## Next steps

Consolidate the product identity and record an updated walkthrough with synthetic data. The interface is evolving, so this case study focuses on the implemented workflows and engineering decisions.

[Kevin Palencia](https://github.com/KevinRPR) · [Portfolio source](../README.md)

## En español

Sumeki reúne ventas, inventario, compras y tesorería. Mi trabajo se concentra en que existencias, documentos y movimientos financieros mantengan su coherencia al confirmar, repetir o revertir operaciones. El producto sigue en desarrollo y su identidad visual no es definitiva.
