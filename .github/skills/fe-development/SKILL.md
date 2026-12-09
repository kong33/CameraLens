---
name: fe-development
description: "Use when creating or changing frontend code in apps/mobile, especially React Native, Expo, TypeScript, screens, components, hooks, UI state, styling, or frontend tests. Apply this project's FE rules before implementation."
---

# Frontend Development

## Scope

- Use this skill when creating or changing React Native, Expo, or TypeScript frontend code and tests in `apps/mobile`.
- Before editing, inspect the nearby screens, shared functions/components/hooks, call sites, tests, and existing project conventions.

## Required Rules

### 1. One function, one responsibility

- Each function must have one clear purpose that can be described in a short sentence.
- Split a function when it combines distinct responsibilities. Do not create needless tiny functions just to reduce line count.
- Keep screen components focused on composing the screen and coordinating its behavior. Move independent data processing or complex state transitions into an appropriate function, hook, or module.

### 2. Names must communicate intent

- Choose function, component, and variable names that make their roles clear without requiring guesswork.
- Avoid context-free names such as `data`, `value`, `item`, `process`, or `handle`, and avoid cryptic abbreviations.
- Use `PascalCase` for components and `camelCase` for functions and variables. Name booleans to express state, such as `is`, `has`, `can`, or `should` prefixes.
- Distinguish event handlers from callback props: use names such as `handleSubmit` for handlers and `onSubmit` for callback props.

### 3. Ask when reuse versus simplicity is an open choice

- If code is already used in two or more places, or new code has the same responsibility as an existing shared implementation, use one shared implementation.
- Put shared behavior at the right level: a shared function/module for pure logic, a component for reusable UI, or a hook for reusable stateful behavior.
- If the code is only used once and the right abstraction boundary or API is unclear, ask the developer before choosing between reuse and simplicity. Explain the options, their trade-offs, and a concise recommendation; wait for the answer before implementing code that depends on that choice.

### 4. Never duplicate the same function

- Do not copy the same function into multiple files or declare equivalent implementations more than once.
- When a function is needed in two or more places, extract one canonical shared implementation and update all call sites to use it.
- If call sites have meaningfully different behavior or the right shared location is unclear, do not force a generic abstraction; ask the developer.

## Engineering Principles

- Prefer the existing Expo/React Native structure and dependencies. Do not add a library or make a broad architectural change without a requirement.
- Make UI controls accessible: provide meaningful labels and state, and use appropriate roles and interactions for touchable elements.
- When changing asynchronous or data-driven UI, handle the relevant loading, error, and empty states.
- Keep state and side effects scoped to where they are needed. Do not store values that can be derived without a reason, or mutate external state during rendering.
- Keep changes focused; avoid unrelated cleanup and formatting changes.

## Workflow

1. Inspect the relevant screen, shared functions/components/hooks, call sites, and tests.
2. State the change's responsibility and check whether an existing shared implementation should be used.
3. If reuse versus simplicity remains undecided, ask the developer and wait before implementing that choice.
4. Make the smallest change that follows the established project patterns.
5. Run checks appropriate to the change, including relevant tests and `npm run typecheck`, and report their results.