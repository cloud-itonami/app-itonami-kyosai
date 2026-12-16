import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace draftPayoutRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    draftTimestamp: {
      displayName: 'DraftTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRatified: {
      displayName: 'IsRatified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requestedAmount: {
      displayName: 'RequestedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    requestingMemberId: {
      displayName: 'RequestingMemberId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    roundIdentifier: {
      displayName: 'RoundIdentifier';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a payout draft for a member's request. This action only produces a draft record; no funds are moved and no effect is emitted.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRatified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestedAmount: ActionParam.PrimitiveType<'double'>;

    readonly requestingMemberId: ActionParam.PrimitiveType<'string'>;

    readonly roundIdentifier?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a payout draft for a member's request. This action only produces a draft record; no funds are moved and no effect is emitted.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: draftPayoutRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<draftPayoutRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a payout draft for a member's request. This action only produces a draft record; no funds are moved and no effect is emitted.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} draftTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRatified]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} requestedAmount
 * @param {ActionParam.PrimitiveType<"string">} requestingMemberId
 * @param {ActionParam.PrimitiveType<"string">} [roundIdentifier]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface draftPayoutRequest extends ActionDefinition<draftPayoutRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'draftPayoutRequest';
    description: "Creates a payout draft for a member's request. This action only produces a draft record; no funds are moved and no effect is emitted.";
    displayName: 'Draft Payout Request';
    modifiedEntities: {
      PayoutDraft: {
        created: true;
        modified: false;
      };
    };
    parameters: draftPayoutRequest.ParamsDefinition;
    rid: 'ri.action.draft-payout-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'draft-payout-request';

    signatures: draftPayoutRequest.Signatures;
  };
  apiName: 'draftPayoutRequest';
  type: 'action';
  unsanitizedApiName: 'draft-payout-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const draftPayoutRequest: draftPayoutRequest = {
  apiName: 'draftPayoutRequest',
  type: 'action',
  unsanitizedApiName: 'draft-payout-request',
  osdkMetadata: $osdkMetadata,
};
