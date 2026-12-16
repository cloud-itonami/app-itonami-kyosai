import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKyosaiMember = defineObject({
  apiName: "KyosaiMember",
  displayName: "Kyosai Member",
  pluralDisplayName: "Kyosai Members",
  description: "An active participant in the mutual-aid pool who is bound by the solidarity contribution schedule.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberName: str(),
    registrationDate: ts(),
    activeStatus: bool(),
    roundIdentifier: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContributionSchedule = defineObject({
  apiName: "ContributionSchedule",
  displayName: "Contribution Schedule",
  pluralDisplayName: "Contribution Schedules",
  description: "The fixed, non-discretionary contribution amount for a given round. All active members pay exactly this amount — no discount, no surcharge, no risk pricing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roundIdentifier: str(),
    scheduledAmount: dbl(),
    effectiveDate: ts(),
    isLocked: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPoolBalance = defineObject({
  apiName: "PoolBalance",
  displayName: "Pool Balance",
  pluralDisplayName: "Pool Balances",
  description: "Aggregate balance of the mutual-aid pool for a given round, reflecting collected contributions and pending or ratified payouts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roundIdentifier: str(),
    totalCollected: dbl(),
    totalDisbursed: dbl(),
    netAvailable: dbl(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPayoutDraft = defineObject({
  apiName: "PayoutDraft",
  displayName: "Payout Draft",
  pluralDisplayName: "Payout Drafts",
  description: "A draft payout request that has been computed but not yet ratified. Kyosai only drafts payouts; ratification is exclusively a council authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestingMemberId: str(),
    requestedAmount: dbl(),
    draftTimestamp: ts(),
    isRatified: bool(),
    roundIdentifier: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCouncilAttestation = defineObject({
  apiName: "CouncilAttestation",
  displayName: "Council Attestation",
  pluralDisplayName: "Council Attestations",
  description: "A formal attestation record from the member council, required before any payout effect can be emitted. Without attestation, no effect is produced.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestingMemberId: str(),
    attestationDate: ts(),
    isSigned: bool(),
    targetPayoutId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoGate = defineObject({
  apiName: "MurakumoGate",
  displayName: "Murakumo Gate",
  pluralDisplayName: "Murakumo Gates",
  description: "A deny-by-default gate cell that evaluates whether all required attestations and conditions are satisfied before allowing any effect to be emitted.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateName: str(),
    isPassed: bool(),
    evaluationTimestamp: ts(),
    requiredAttestations: int(),
    collectedAttestations: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
      apiName: "memberRecord",
      displayName: "memberRecord",
      pluralDisplayName: "memberRecord",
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
      apiName: "scheduleRecord",
      displayName: "scheduleRecord",
      pluralDisplayName: "scheduleRecord",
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
      apiName: "payoutDraftRecord",
      displayName: "payoutDraftRecord",
      pluralDisplayName: "payoutDraftRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCouncilAttestationMurakumoGate = defineLink({
  apiName: "councilAttestationMurakumoGate",
  one: {
    object: objCouncilAttestation,
    metadata: {
      apiName: "murakumoGates",
      displayName: "murakumoGates",
      pluralDisplayName: "murakumoGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoGate,
    metadata: {
      apiName: "councilAttestationRecord",
      displayName: "councilAttestationRecord",
      pluralDisplayName: "councilAttestationRecord",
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
      apiName: "memberRecord",
      displayName: "memberRecord",
      pluralDisplayName: "memberRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kyosaiMutualAidToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kyosaiMutualAidGovernedRecords",
      displayName: "kyosaiMutualAidGovernedRecords",
      pluralDisplayName: "kyosaiMutualAidGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKyosaiMember,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kyosaiMutualAidToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kyosaiMutualAidDomainItems",
      displayName: "kyosaiMutualAidDomainItems",
      pluralDisplayName: "kyosaiMutualAidDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKyosaiMember,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterKyosaiMember = defineCreateObjectAction({
  objectType: objKyosaiMember,
  apiName: "register-kyosai-member",
  displayName: "Register Kyosai Member",
  description: "Registers a new member into the mutual-aid pool for the current solidarity round, binding them to the fixed contribution schedule.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberName: reqStr(),
    registrationDate: reqTs(),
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
  description: "Validates that a member's contribution exactly matches the scheduled amount for the round. Rejects both overpayment and underpayment — no risk pricing is permitted.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    roundIdentifier: reqStr(),
    scheduledAmount: reqDbl(),
    effectiveDate: reqTs(),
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
  description: "Creates a payout draft for a member's request. This action only produces a draft record; no funds are moved and no effect is emitted.",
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
  objectType: objPayoutDraft,
  apiName: "ratify-payout-draft",
  displayName: "Ratify Payout Draft",
  description: "Records council ratification of a payout draft. Ratification is exclusively a council authority and cannot be triggered unilaterally.",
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

export const actionEvaluateMurakumoGate = defineCreateObjectAction({
  objectType: objMurakumoGate,
  apiName: "evaluate-murakumo-gate",
  displayName: "Evaluate Murakumo Gate",
  description: "Evaluates whether all required attestations and structural conditions are satisfied. If any gate fails, no downstream effect is permitted.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateName: reqStr(),
    isPassed: reqBool(),
    evaluationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
