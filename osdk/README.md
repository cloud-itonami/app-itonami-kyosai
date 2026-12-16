<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kyosai — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kyosai-v1`
- **Display Name**: Kyosai Mutual-Aid Pool
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kyosaiMutualAidToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kyosaiMutualAidToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `KyosaiMember` (PK: `entityId`) — An active participant in the mutual-aid pool who is bound by the solidarity contribution schedule.
- `ContributionSchedule` (PK: `entityId`) — The fixed, non-discretionary contribution amount for a given round. All active members pay exactly this amount — no discount, no surcharge, no risk pricing.
- `PoolBalance` (PK: `entityId`) — Aggregate balance of the mutual-aid pool for a given round, reflecting collected contributions and pending or ratified payouts.
- `PayoutDraft` (PK: `entityId`) — A draft payout request that has been computed but not yet ratified. Kyosai only drafts payouts; ratification is exclusively a council authority.
- `CouncilAttestation` (PK: `entityId`) — A formal attestation record from the member council, required before any payout effect can be emitted. Without attestation, no effect is produced.
- `MurakumoGate` (PK: `entityId`) — A deny-by-default gate cell that evaluates whether all required attestations and conditions are satisfied before allowing any effect to be emitted.
