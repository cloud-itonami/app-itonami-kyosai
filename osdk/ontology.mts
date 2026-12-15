import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kyosai under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKyosaiMember = defineObject({
  apiName: "KyosaiMember",
  displayName: "Kyosai Member",
  pluralDisplayName: "Kyosai Members",
  description: "An active member of the mutual-aid pool who pays the solidarity contribution schedule and participates in council deliberation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberName: str(),
    enrollmentDate: ts(),
    activeStatus: bool(),
    contributionTier: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContributionSchedule = defineObject({
  apiName: "ContributionSchedule",
  displayName: "Contribution Schedule",
  pluralDisplayName: "Contribution Schedules",
  description: "A defined payment schedule specifying the exact solidarity contribution amount for a given round. All active members in the same round pay exactly this amount.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roundIdentifier: str(),
    scheduledAmount: dbl(),
    effectiveFrom: ts(),
    effectiveTo: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPoolBalance = defineObject({
  apiName: "PoolBalance",
  displayName: "Pool Balance",
  pluralDisplayName: "Pool Balances",
  description: "A snapshot of the mutual-aid pool's financial state at a given point in time, tracking collected contributions and disbursed payouts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roundIdentifier: str(),
    totalCollected: dbl(),
    totalDisbursed: dbl(),
    snapshotTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPayoutDraft = defineObject({
  apiName: "PayoutDraft",
  displayName: "Payout Draft",
  pluralDisplayName: "Payout Drafts",
  description: "A draft payout request created by the Kyosai domain layer. Drafts are non-adjudicating — they record a proposed disbursement but carry no authority to execute.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestingMemberId: str(),
    requestedAmount: dbl(),
    draftTimestamp: ts(),
    isRatified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCouncilAttestation = defineObject({
  apiName: "CouncilAttestation",
  displayName: "Council Attestation",
  pluralDisplayName: "Council Attestations",
  description: "A formal attestation record from the member council confirming that a payout draft has been reviewed and ratified. Only attested payouts may enter the pool.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    payoutDraftId: str(),
    attestingMemberIds: str(),
    attestationTimestamp: ts(),
    ratifiedAmount: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoGate = defineObject({
  apiName: "MurakumoGate",
  displayName: "Murakumo Gate",
  pluralDisplayName: "Murakumo Gates",
  description: "A deny-by-default gate record in the Murakumo boundary layer. Each gate evaluates whether attestation conditions are met before allowing any effect to proceed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateName: str(),
    cellIdentifier: str(),
    gatePassed: bool(),
    lastEvaluated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberContributionSchedule = defineLink({
  apiName: "memberContributionSchedule",
  one: {
    object: objKyosaiMember,
    metadata: {
      apiName: "contributionSchedules",
      displayName: "contributionSchedules",
      pluralDisplayName: "contributionSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContributionSchedule,
    metadata: {
      apiName: "member",
      displayName: "member",
      pluralDisplayName: "member",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSchedulePoolBalance = defineLink({
  apiName: "schedulePoolBalance",
  one: {
    object: objContributionSchedule,
    metadata: {
      apiName: "poolBalances",
      displayName: "poolBalances",
      pluralDisplayName: "poolBalances",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPoolBalance,
    metadata: {
      apiName: "schedule",
      displayName: "schedule",
      pluralDisplayName: "schedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPayoutDraftCouncilAttestation = defineLink({
  apiName: "payoutDraftCouncilAttestation",
  one: {
    object: objPayoutDraft,
    metadata: {
      apiName: "councilAttestations",
      displayName: "councilAttestations",
      pluralDisplayName: "councilAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCouncilAttestation,
    metadata: {
      apiName: "payoutDraft",
      displayName: "payoutDraft",
      pluralDisplayName: "payoutDraft",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMurakumoGatePayoutDraft = defineLink({
  apiName: "murakumoGatePayoutDraft",
  one: {
    object: objMurakumoGate,
    metadata: {
      apiName: "payoutDrafts",
      displayName: "payoutDrafts",
      pluralDisplayName: "payoutDrafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPayoutDraft,
    metadata: {
      apiName: "murakumoGate",
      displayName: "murakumoGate",
      pluralDisplayName: "murakumoGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberPayoutDraft = defineLink({
  apiName: "memberPayoutDraft",
  one: {
    object: objKyosaiMember,
    metadata: {
      apiName: "payoutDrafts",
      displayName: "payoutDrafts",
      pluralDisplayName: "payoutDrafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPayoutDraft,
    metadata: {
      apiName: "member",
      displayName: "member",
      pluralDisplayName: "member",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterKyosaiMember = defineCreateObjectAction({
  objectType: objKyosaiMember,
  apiName: "register-kyosai-member",
  displayName: "Register Kyosai Member",
  description: "Registers a new member into the mutual-aid pool with an assigned contribution tier and sets their active status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberName: reqStr(),
    enrollmentDate: reqTs(),
    activeStatus: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateContribution = defineCreateObjectAction({
  objectType: objContributionSchedule,
  apiName: "validate-contribution",
  displayName: "Validate Contribution",
  description: "Validates that a member's contribution exactly matches the schedule amount for the current round. Rejects both overpayment and underpayment per the solidarity invariant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    roundIdentifier: reqStr(),
    scheduledAmount: reqDbl(),
    effectiveFrom: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftPayoutRequest = defineCreateObjectAction({
  objectType: objPayoutDraft,
  apiName: "draft-payout-request",
  displayName: "Draft Payout Request",
  description: "Creates a non-adjudicating payout draft for a member's claim. The draft carries no execution authority and awaits council ratification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestingMemberId: reqStr(),
    requestedAmount: reqDbl(),
    draftTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRatifyPayoutDraft = defineCreateObjectAction({
  objectType: objCouncilAttestation,
  apiName: "ratify-payout-draft",
  displayName: "Ratify Payout Draft",
  description: "Records a council attestation on a payout draft. Only drafts with a valid council attestation may proceed to apply-ratified-payout.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    payoutDraftId: reqStr(),
    attestingMemberIds: reqStr(),
    attestationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateMurakumoGate = defineCreateObjectAction({
  objectType: objMurakumoGate,
  apiName: "evaluate-murakumo-gate",
  displayName: "Evaluate Murakumo Gate",
  description: "Evaluates whether a specific Murakumo gate's attestation conditions are satisfied. If the gate fails, no effects are permitted downstream.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateName: reqStr(),
    cellIdentifier: reqStr(),
    gatePassed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
