export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kyosai" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kyosai-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kyosaimutualaid" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKyosai" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kyosai Mutual-Aid Pool Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Kyosai (共済) mutual-aid pool domain covering solidarity contributions, pool accounting, payout drafts, and council-ratified disbursements with deny-by-default attestation gating." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kyosai-mutual-aid-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KyosaiMember": "entityId",
  "ContributionSchedule": "entityId",
  "PoolBalance": "entityId",
  "PayoutDraft": "entityId",
  "CouncilAttestation": "entityId",
  "MurakumoGate": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-kyosai-member": {
    "objectType": "KyosaiMember",
    "primaryKey": "entityId"
  },
  "validate-contribution": {
    "objectType": "ContributionSchedule",
    "primaryKey": "entityId"
  },
  "draft-payout-request": {
    "objectType": "PayoutDraft",
    "primaryKey": "entityId"
  },
  "ratify-payout-draft": {
    "objectType": "CouncilAttestation",
    "primaryKey": "entityId"
  },
  "evaluate-murakumo-gate": {
    "objectType": "MurakumoGate",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
