# 3D Budget Approval Policy

## Current batch policy

Project Plan v4 requires one explicit batch approval for the exact manifest,
ordered Character IDs, operations, and maximum credits. The approval format
and binding requirements are in `BATCH_AUTHORIZATION_POLICY.md`.

The batch controller implements manifest-bound batch approval, separately from
the single-request `3d:approve` command. The recorded 16-character batch is
currently **not approvable**: all character profiles lack verified
configuration, required costs are unknown, and no live balance evidence is
recorded. The generalized controller has only been tested with a fake runner;
real Meshy CLI task compatibility has not been validated.

## Existing A01 approval

The prior 51-credit A01 approval applied only to that A01 request and has
already been consumed. It cannot authorize another A01 operation or any
future character.

## Required future estimate

Before an approval can be requested, the batch report must show exact IDs,
operations per character, current verified prices, confirmed versus uncertain
costs, total maximum budget, balance evidence timestamp, projected remainder,
and retry exposure. Unknown required cost blocks approval. Do not treat
unavailable values as zero or reuse the A01 calibration as a universal price.
