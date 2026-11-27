# Vecinus mobile

Vecinus is a Flutter application I am developing for condominium residents. It brings property balances, payment reporting, receipts and community notifications into a mobile interface.

The mobile client lives in `KevinRPR/vecinus-v1`, currently a private repository. It includes Android and iOS projects and communicates with a separate PHP backend.

## Interface

<img src="images/vecinus-login.png" alt="Vecinus resident sign-in interface" width="300">

Rendered from the Flutter application widgets in a test environment, without resident account data.

## Resident workflow

A resident signs in, reviews charges across their properties, reports a payment with its receipt and follows the report's status. The report is a request for administrative review; sending it does not mean that the payment is approved.

## What I focused on

### Payment reporting with interrupted connectivity

The client keeps a local queue of payment reports. Each report preserves a client identity across retries, along with the payload, receipt, attempt count and retry timing. Secure storage keeps pending reports across app sessions.

That identity is sent to the API so the backend can recognize repeated submissions. Avoiding duplicate financial writes still requires server-side enforcement.

### Sessions and quick access

The app persists session information, resolves expiration returned by the API and renews tokens through a dedicated service. PIN and biometric unlock are separate local access mechanisms; they do not replace backend validation of a session.

### Notifications and preferences

Firebase Messaging supports device registration and incoming push notifications when configured. A local inbox keeps application notifications. Theme, text scale, contrast and reduced-motion preferences are shared through the application shell.

## Architecture

```mermaid
flowchart TD
    UI[Flutter resident screens] --> API[HTTP API service]
    UI --> Auth[Session and token services]
    UI --> Queue[Payment report queue]
    Queue --> Storage[Secure storage]
    Queue --> API
    API --> Backend[External PHP backend]
    Push[Push service] --> Firebase[Firebase Messaging]
    Push --> API
```

## Verification

The repository contains unit and widget tests for sessions, refresh, payment helpers, report forms and payment details. A shared journey harness supplies synthetic responses for login → payments → report → history, with both a widget runner and an integration-test entry point.

Those tests exercise the mobile interactions without a production account. Real push delivery, backend authorization, payment approval and native device builds require separate environment checks.

## Stack

Flutter · Dart · HTTP · flutter_secure_storage · local_auth · Firebase Messaging · Firebase Analytics · Sentry

## Current scope

The product is in development. The native projects still need release identity, signing and device validation before store distribution. The PHP API is deployed separately from this mobile codebase.

[Kevin Palencia](https://github.com/KevinRPR) · [Portfolio source](../README.md)

## En español

Vecinus permite consultar deudas, reportar pagos y seguir avisos del condominio desde Flutter. El trabajo técnico incluye sesiones persistentes, acceso rápido, reportes con reintentos y pruebas del recorrido principal con datos sintéticos.
