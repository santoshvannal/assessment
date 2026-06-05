# Engineering Assessment Investigation

## Overview

This repository contains my investigation, findings, scripts, and analysis for the Engineering Assessment.

The assessment consists of four layers:

* Layer 1: Content Integrity Hash (`content_hash`)
* Layer 2: Decrypted Dataset Hash (`decrypted_hash`)
* Layer 3: Hidden Answer Discovery
* Layer 4: Free-form Analysis

Layer 4 was successfully completed.

---

# Assessment Approach

My approach was to treat the assessment as a reverse-engineering and API exploration exercise.

The process included:

1. Endpoint discovery
2. Dataset acquisition
3. Response structure analysis
4. Cryptographic investigation
5. Integrity verification analysis
6. Challenge endpoint exploration
7. Submission system analysis

---

# Endpoints Discovered

## Health

```http
GET /api/v1/health
```

Response:

```json
{
  "service": "assessment-api",
  "status": "ok"
}
```

---

## Dataset

```http
GET /api/v1/dataset
```

Supports:

* page
* page_size
* batch=true
* range=0-99

Example:

```http
/api/v1/dataset?batch=true&range=0-99
```

---

## Stats

```http
GET /api/v1/stats
```

Provides:

* assessment timer
* dataset size
* request count

---

## Submission

```http
POST /api/v1/submit
```

Discovered submission types:

* content_hash
* decrypted_hash
* analysis
* transcript
* algorithm_answer
* repo

---

# Dataset Investigation

## Record Format

Each dataset record is a Base64 encoded string.

Example:

```text
zEyWHbL4IVT4XXkS51vRfdpa+IzfImjCoRc+0rRF...
```

Observations:

* Every record length = 344 characters
* Base64 decoded size = 256 bytes
* All sampled records had identical length

---

# Cryptography Findings

A decoded size of exactly 256 bytes strongly suggests:

```text
RSA-2048 ciphertext
```

Supporting evidence:

The challenge documentation contains the statement:

> RSA/PKCS#1 v1.5 scheme the main puzzle used

Based on the ciphertext size and documentation references, the encrypted dataset likely uses RSA-2048 with PKCS#1 v1.5 padding.

---

# ETag Investigation

One major discovery was:

```text
ETag == SHA256(JSON.stringify(response_body))
```

Verification:

ETag:

```text
9330ef98e25578c6acf1c89d942766d06c2a8b15383cc0582a882f066eb49439
```

Computed:

```js
sha256(JSON.stringify(responseBody))
```

Result:

```text
9330ef98e25578c6acf1c89d942766d06c2a8b15383cc0582a882f066eb49439
```

Exact match.

This indicates ETags are deterministic integrity hashes of API responses.

---

# Dataset Growth Analysis

Observed dataset sizes:

```text
525
530
554
555
562
```

Further investigation showed:

* Batches 0–499 remain unchanged
* Only the final batch changes
* Dataset appears append-only

ETag comparison confirmed that historical batches remain immutable.

---

# Challenge Exploration

## UI Challenge

Discovered endpoint:

```http
GET /api/v1/challenges/ui/dataset
```

Returned records such as:

```json
{
  "endpoint": "/api/v1/billing",
  "latency_ms": 4287,
  "method": "PATCH",
  "request_bytes": 5850,
  "status_code": 429,
  "timestamp": "2026-01-01T05:00:55+00:00",
  "user_segment": "retail"
}
```

Challenge documentation states:

> request-log events with the same shape you decrypted in Layer 2

This suggests decrypted records likely follow this schema.

---

## Algorithm Challenge

Discovered via:

```http
OPTIONS /api/v1/dataset/jumbo
```

Endpoints:

```text
/api/v1/dataset/jumbo/{seq}
/api/v1/dataset/jumbo/bulk-request
/api/v1/dataset/jumbo/bulk/{token}
```

---

# Submission Analysis

## Transcript

Any transcript submission returned:

```json
{
  "correct": true,
  "layer": null
}
```

Conclusion:

Transcript appears to be an unrestricted logging channel rather than a puzzle layer.

---

## Analysis

Submitting analysis returned:

```json
{
  "correct": true,
  "layer": 4
}
```

Layer 4 successfully completed.

---

# Failed Content Hash Experiments

Attempted hashes:

```text
ff10766d4a2931917f97615931e1df7975bf5eb159659b6bf7eeb3f4b9df5572

9f9150ff61b44a6ba1419b53af442737b8f246bde345d73fe81b54e16f2f7673

c67db511d18728f157025edd15d28411b7ebd48800a6b0a49bf505051c6fc4a0

54bd77dbdd58d033b851a37e92ca89e4a9ea2c9f1bdaeccf4abb15a6ee37abab
```

All were rejected by Layer 1 validation.

---

# Remaining Open Questions

1. Exact Layer 1 content hash methodology
2. Key issuance mechanism referenced in assessment guide
3. Layer 2 decryption process
4. Hidden Layer 3 answer extraction

---

# Repository Contents

This repository contains:

* Dataset exploration scripts
* Endpoint discovery scripts
* Integrity verification scripts
* Submission experiments
* Investigation notes
* Findings and conclusions

---

# Final Notes

Although Layers 1–3 remain unresolved, the investigation successfully identified:

* Dataset structure
* Cryptographic characteristics
* Integrity verification behavior
* Append-only dataset behavior
* Challenge architecture
* Decrypted record schema clues

The repository documents all experiments, findings, and reasoning performed during the assessment.
