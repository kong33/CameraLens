---
name: go-backend
description: "Use when creating or changing Go backend code in apps/api, including HTTP endpoints, handlers, middleware, business logic, SQL or data access, configuration, error handling, context, goroutines or concurrency, or Go tests. Apply this project's backend principles before implementation."
---

# Go Backend Development

## Scope

- Use this skill for the Go service, API contracts, business logic, data access, configuration, and tests in `apps/api`.
- Before editing, inspect the relevant handlers, call sites, domain types, configuration, and tests. Follow established project conventions unless they conflict with the requirements below.

## Core Principles

### 1. Make each unit's purpose explicit

- Each function should have one responsibility that can be described in a short sentence.
- Split a function when it combines responsibilities that change for different reasons. Do not create needless tiny functions just to reduce line count.
- Choose names that communicate domain intent and behavior. Avoid vague names and cryptic abbreviations.
- Prefer clear, direct code over clever or overly compact code.

### 2. Create abstractions to clarify boundaries

- An abstraction should express a domain concept, hide an implementation detail likely to change, or establish a useful dependency boundary.
- Do not add an interface or layer solely because it might be reusable someday.
- Keep abstractions smaller and clearer than the concrete code they replace. If callers become harder to understand, reconsider the abstraction.
- Define interfaces around the behavior a consumer needs, not as a mirror of every method on an implementation.
- Do not require repository interfaces, service layers, factories, or other patterns by default. Add only the boundaries the current problem needs.

### 3. Ask when reuse versus simplicity is undecided

- If the same behavior is already used in multiple places, or new code has the same responsibility as an existing shared implementation, prefer one canonical implementation.
- Reuse a function or module for shared logic, and choose other Go types or packages when they better represent the shared responsibility.
- If code is currently used once and the right abstraction boundary or API is unclear, ask the developer before choosing between reuse and simplicity. Briefly explain the options, their trade-offs, and a recommendation; wait for an answer before implementing code that depends on the choice.
- Do not force similar-looking code into one abstraction when the call sites have different domain meaning or policies.

### 4. Keep dependencies pointed toward the domain

- Keep domain rules independent of HTTP, database, and external-service details where doing so creates a meaningful boundary.
- HTTP handlers should translate requests and responses, validate transport-level input, and delegate the requested operation. Avoid putting unrelated business workflows in handlers.
- Pass dependencies explicitly at the boundary where they are needed. Avoid unnecessary global state and framework-like machinery.
- Do not introduce layers that add indirection without making responsibilities or change boundaries clearer.

### 5. Treat errors and input as part of the contract

- Validate external input at system boundaries; do not assume client input is trusted.
- Bound incoming request bodies and reject malformed or unexpected payloads according to the endpoint contract.
- Handle errors explicitly. Do not discard errors or turn failures into success-shaped responses.
- Preserve useful error context for callers and logs while keeping internal details and sensitive data out of public API responses.
- Use consistent response shapes and HTTP status codes that match the API contract.
- Make failure behavior observable and testable, not just the happy path.

### 6. Manage context, concurrency, and resources deliberately

- Pass `context.Context` through request-scoped work, respect cancellation and deadlines, and use `context.WithTimeout` for bounded operations.
- Before starting a goroutine, define how it stops, track its lifecycle so shutdown and tests do not leak goroutines, and define how its errors are handled.
- Avoid shared mutable state unless it is needed; protect it from data races when used concurrently.
- Give resources a clear owner, release them at the appropriate time, and check iteration errors (such as `rows.Err()`) when reading result sets.

## Workflow

1. Trace the relevant request or call path and identify the domain responsibility being changed.
2. Check for existing implementations and decide whether an abstraction makes the code's purpose or boundary clearer.
3. If reuse versus simplicity or the abstraction boundary is genuinely undecided, ask the developer and wait before implementing that choice.
4. Make the smallest change that preserves clear responsibilities and existing API contracts.
5. Add or update focused tests for observable behavior, including failure cases and contract status/error shapes.
6. Run the relevant checks, such as `go test ./...` (and `go test -race ./...` when touching concurrency or shared state), and report checks that could not be run, skipped tests, and any remaining assumptions.
