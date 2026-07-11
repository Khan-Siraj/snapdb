# ADR-001

## Title

Use JavaScript Map as Storage Engine

## Status

Accepted

## Context

SnapDB requires fast key-value lookup.

The storage engine should support

- O(1) lookup
- O(1) insertion
- O(1) deletion

## Decision

Use JavaScript Map.

## Alternatives Considered

### Object

Pros

- Simple

Cons

- Prototype pollution
- Poor API
- Dynamic deletion slower

### Array

Rejected.

O(n) lookup.

## Consequences

Positive

- Clean API
- Optimized for dynamic keys

Negative

- Uses more memory