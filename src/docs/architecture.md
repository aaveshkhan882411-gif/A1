# GrowthAI Agents Platform — Clean Architecture Blueprint

This documentation describes the modular, clean software architectural layers that comprise the **GrowthAI Agents** enterprise SaaS platform.

## 💎 Software Architecture Layers

The platform is divided into domain-driven modules, ensuring complete isolation of concerns, compliance audits readiness (SOC2/GDPR), continuous testing capabilities, and robust performance under high traffic loads.

```
┌──────────────────────────────────────────────────────────────┐
│                      UI Presentation                         │
│       (Navbar, Hero, Features, Dashboard, CrmBoard...)       │
└──────────────┬────────────────────────────────┬──────────────┘
               │                                │
               ▼                                ▼
┌──────────────────────────────┐┌──────────────────────────────┐
│     In-Memory Database       ││      Simulation APIs         │
│      (src/lib/state)         ││       (src/lib/api)          │
└──────────────┬───────────────┘└───────────────┬──────────────┘
               │                                │
               └───────────────┬────────────────┘
                               │
                               ▼
┌──────────────────────────────────────────────────────────────┐
│                    Enterprise Service Layer                  │
│                                                              │
│  ┌────────────────┐ ┌────────────────┐ ┌────────────────┐    │
│  │   src/auth/    │ │    src/ai/     │ │   src/crm/     │    │
│  │ (Auth & RBAC)  │ │ (LLM Engines)  │ │ (Qualifiers)   │    │
│  └────────────────┘ └────────────────┘ └────────────────┘    │
│  ┌────────────────┐ ┌────────────────┐ ┌────────────────┐    │
│  │  src/billing/  │ │src/automation/ │ │src/monitoring/ │    │
│  │(Card/Invoices) │ │ (Jobs & Hooks) │ │(Logs & Metrics)│    │
│  └────────────────┘ └────────────────┘ └────────────────┘    │
│  ┌─────────────────────────┐ ┌─────────────────────────┐     │
│  │   src/communications/   │ │     src/knowledge/      │     │
│  │(SES Emails & Handoffs)  │ │ (Vector Semantics & KB) │     │
│  └─────────────────────────┘ └─────────────────────────┘     │
└──────────────────────────────────────────────────────────────┘
```

## 📁 Architectural Module Manifest

### 1. Core Config & Utilities (`src/shared/`)
- **`config.ts`**: Centralized configuration flags for endpoints, SLA latency targets, and machine timeouts.
- **`utils.ts`**: ISO formatting and cryptographic seed/UUID generators.
- **`validation.ts`**: Pure validators verifying emails, telephone numbers, and inputs.
- **`middleware.ts`**: High-order handler logging transaction latency and counts.

### 2. Authorization & RBAC (`src/auth/`)
- **`authService.ts`**: Direct customer authentication and token mapping.
- **`rbac.ts`**: Pure rule evaluations confirming specific permission tags per role type.

### 3. Cognitive Intel Engine (`src/ai/`)
- **`aiEngine.ts`**: Machine response models with distinct tone parameters and qualifier detections.
- **`agentBuilder.ts`**: System prompt compiler formatting guidelines dynamically.

### 4. Enterprise CRM & Lead Pipeline (`src/crm/`)
- **`crmService.ts`**: Lead tier categorization algorithms mapping statuses to visual indicators.

### 5. Automated Schedulers & Webhooks (`src/automation/`)
- **`engine.ts`**: Routing agents and callbacks to external webhook handlers.
- **`queue.ts`**: Priority background job polling workers preserving local system threads.

### 6. Billing & Invoicing Processor (`src/billing/`)
- **`paymentService.ts`**: Stripe simulator compiling standard compliant tax receipts.
- **`plans.ts`**: Dynamic subscription features matching three tier pricing points.

### 7. SES Communications (`src/communications/`)
- **`chatService.ts`**: Managing thread interlocks and automated escalation markers.
- **`emailService.ts`**: Fully compiled corporate email HTML components.
- **`notificationService.ts`**: Structured alert constructors for workspace notifications.

### 8. Vector Databases & Parser (`src/knowledge/`)
- **`kbService.ts`**: Semantic keyword mapping engines searching document corpora.
- **`uploadService.ts`**: Security heuristic sanitization quarantining executable formats.

### 9. Logging & Telemetry Monitor (`src/monitoring/`)
- **`logger.ts`**: Multi-level structured logger outputting readable SOC2 traces.
- **`metrics.ts`**: Latency monitors recording throughput counts and concurrent sessions.

## ⚡ Continuous Verification & Testing

Our continuous verification engine is powered by Vitest, running unit-tests to guarantee absolute compliance and regression mitigation:

```bash
# Run verified service test suite
npm run test
```
