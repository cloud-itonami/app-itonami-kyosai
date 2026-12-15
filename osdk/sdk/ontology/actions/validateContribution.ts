import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateContribution {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveFrom: {
      displayName: 'EffectiveFrom';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveTo: {
      displayName: 'EffectiveTo';
      multiplicity: false;
      nullable: true;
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
    roundIdentifier: {
      displayName: 'RoundIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledAmount: {
      displayName: 'ScheduledAmount';
      multiplicity: false;
      nullable: false;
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
   * Validates that a member's contribution exactly matches the schedule amount for the current round. Rejects both overpayment and underpayment per the solidarity invariant.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveFrom: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveTo?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly roundIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly scheduledAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validates that a member's contribution exactly matches the schedule amount for the current round. Rejects both overpayment and underpayment per the solidarity invariant.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateContribution.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateContribution.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validates that a member's contribution exactly matches the schedule amount for the current round. Rejects both overpayment and underpayment per the solidarity invariant.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} effectiveFrom
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveTo]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} roundIdentifier
 * @param {ActionParam.PrimitiveType<"double">} scheduledAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateContribution extends ActionDefinition<validateContribution.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateContribution';
    description: "Validates that a member's contribution exactly matches the schedule amount for the current round. Rejects both overpayment and underpayment per the solidarity invariant.";
    displayName: 'Validate Contribution';
    modifiedEntities: {
      ContributionSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: validateContribution.ParamsDefinition;
    rid: 'ri.action.validate-contribution';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-contribution';

    signatures: validateContribution.Signatures;
  };
  apiName: 'validateContribution';
  type: 'action';
  unsanitizedApiName: 'validate-contribution';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateContribution: validateContribution = {
  apiName: 'validateContribution',
  type: 'action',
  unsanitizedApiName: 'validate-contribution',
  osdkMetadata: $osdkMetadata,
};
