# Vecinus

Vecinus is a condominium management platform I am developing with mobile, resident self-service and administrative interfaces. It connects property balances, payment reporting, receipts and community notifications.

The private repository `KevinRPR/vecinus-v1` groups the Flutter app, PHP API, public website, resident portal and administrative system. The mobile application and web applications remain separate runtimes, with the source organized as one monorepo.

## Interface

<img src="images/vecinus-login.png" alt="Vecinus resident sign-in interface" width="300">

Rendered from the Flutter application widgets in a test environment, without resident account data.

## Repository structure

| Component | Source |
| --- | --- |
| Flutter app | `apps/mobile` |
| Resident API | `server/public/movil` |
| Public website | `server/public/intra` |
| Resident portal | `server/public/vecinus` |
| Administration | `server/public/sys` |

The web directories retain their relative paths because the portal and administration share PHP helpers. The repository also contains a schema-only PostgreSQL snapshot, with no resident rows or ready-to-use accounts.

## Resident workflow

A resident signs in, reviews charges across their properties, reports a payment with its receipt and follows the report's status. The report is a request for administrative review; sending it does not mean that the payment is approved.

## Implementation decisions

### Payment reporting with interrupted connectivity

The client keeps a local queue of payment reports. Each report preserves a client identity across retries, along with the payload, receipt, attempt count and retry timing. Secure storage keeps pending reports across app sessions.

That identity is sent to the API so the backend can recognize repeated submissions. Avoiding duplicate financial writes still requires server-side enforcement.

### Sessions and quick access

The app persists session information, resolves expiration returned by the API and renews tokens through a dedicated service. PIN and biometric unlock are separate local access mechanisms; they do not replace backend validation of a session.

### Notifications and preferences

Firebase Messaging supports device registration and incoming push notifications when configured. A local inbox keeps application notifications. Theme, text scale, contrast and reduced-motion preferences are shared through the application shell.

## Architecture

```mermaid
flowchart LR
    Mobile[Flutter app] --> API[PHP resident API]
    API --> DB[(PostgreSQL)]
    Portal[Resident portal] --> Shared[Shared PHP helpers]
    Admin[Administration] --> Shared
    Shared --> DB
    Website[Public website] --> Leads[Private enquiry storage]
    Mobile --> Push[Firebase Messaging]
```

## Shared backend and verification

The API, resident portal and administration use PostgreSQL. Source configuration is separated from deployment credentials, uploaded evidence, logs and enquiry data.


The repository contains unit and widget tests for sessions, refresh, payment helpers, report forms and payment details. A shared journey harness supplies synthetic responses for login → payments → report → history, with both a widget runner and an integration-test entry point.

Those tests exercise the mobile interactions without a production account. Real push delivery, backend authorization, payment approval and native device builds require separate environment checks.

## Stack

Flutter · Dart · PHP · PostgreSQL · HTTP · secure storage · Firebase Messaging · Firebase Analytics · Sentry

## Current scope

The product is in development. The native projects still need release identity, signing and device validation before store distribution. The source is consolidated without automatically deploying changes to the hosted applications. Web workflow validation and store distribution remain separate release work.

[Kevin Palencia](https://github.com/KevinRPR) · [Portfolio source](../README.md)

## En español

Vecinus reúne la app Flutter, la API, la página pública, el portal de residentes y el panel administrativo. Incluye sesiones persistentes, reportes con reintentos y pruebas del recorrido móvil con datos sintéticos. El código y el esquema están versionados; los datos reales y las credenciales quedan fuera.
