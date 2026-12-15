import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ratifyPayoutDraft {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationTimestamp: {
      displayName: 'AttestationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    attestingMemberIds: {
      displayName: 'AttestingMemberIds';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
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
    payoutDraftId: {
      displayName: 'PayoutDraftId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ratifiedAmount: {
      displayName: 'RatifiedAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Records a council attestation on a payout draft. Only drafts with a valid council attestation may proceed to apply-ratified-payout.
   */
  export interface Params {
    readonly attestationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly attestingMemberIds: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly payoutDraftId: ActionParam.PrimitiveType<'string'>;

    readonly ratifiedAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a council attestation on a payout draft. Only drafts with a valid council attestation may proceed to apply-ratified-payout.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ratifyPayoutDraft.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ratifyPayoutDraft.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a council attestation on a payout draft. Only drafts with a valid council attestation may proceed to apply-ratified-payout.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} attestationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} attestingMemberIds
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} payoutDraftId
 * @param {ActionParam.PrimitiveType<"double">} [ratifiedAmount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ratifyPayoutDraft extends ActionDefinition<ratifyPayoutDraft.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ratifyPayoutDraft';
    description: 'Records a council attestation on a payout draft. Only drafts with a valid council attestation may proceed to apply-ratified-payout.';
    displayName: 'Ratify Payout Draft';
    modifiedEntities: {
      CouncilAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: ratifyPayoutDraft.ParamsDefinition;
    rid: 'ri.action.ratify-payout-draft';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ratify-payout-draft';

    signatures: ratifyPayoutDraft.Signatures;
  };
  apiName: 'ratifyPayoutDraft';
  type: 'action';
  unsanitizedApiName: 'ratify-payout-draft';
  osdkMetadata: typeof $osdkMetadata;
}

export const ratifyPayoutDraft: ratifyPayoutDraft = {
  apiName: 'ratifyPayoutDraft',
  type: 'action',
  unsanitizedApiName: 'ratify-payout-draft',
  osdkMetadata: $osdkMetadata,
};
