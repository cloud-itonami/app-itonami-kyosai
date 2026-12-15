import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateMurakumoGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cellIdentifier: {
      displayName: 'CellIdentifier';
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
    gateName: {
      displayName: 'GateName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gatePassed: {
      displayName: 'GatePassed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastEvaluated: {
      displayName: 'LastEvaluated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Evaluates whether a specific Murakumo gate's attestation conditions are satisfied. If the gate fails, no effects are permitted downstream.
   */
  export interface Params {
    readonly cellIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateName: ActionParam.PrimitiveType<'string'>;

    readonly gatePassed: ActionParam.PrimitiveType<'boolean'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastEvaluated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates whether a specific Murakumo gate's attestation conditions are satisfied. If the gate fails, no effects are permitted downstream.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateMurakumoGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateMurakumoGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates whether a specific Murakumo gate's attestation conditions are satisfied. If the gate fails, no effects are permitted downstream.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cellIdentifier
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateName
 * @param {ActionParam.PrimitiveType<"boolean">} gatePassed
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEvaluated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateMurakumoGate extends ActionDefinition<evaluateMurakumoGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateMurakumoGate';
    description: "Evaluates whether a specific Murakumo gate's attestation conditions are satisfied. If the gate fails, no effects are permitted downstream.";
    displayName: 'Evaluate Murakumo Gate';
    modifiedEntities: {
      MurakumoGate: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateMurakumoGate.ParamsDefinition;
    rid: 'ri.action.evaluate-murakumo-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-murakumo-gate';

    signatures: evaluateMurakumoGate.Signatures;
  };
  apiName: 'evaluateMurakumoGate';
  type: 'action';
  unsanitizedApiName: 'evaluate-murakumo-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateMurakumoGate: evaluateMurakumoGate = {
  apiName: 'evaluateMurakumoGate',
  type: 'action',
  unsanitizedApiName: 'evaluate-murakumo-gate',
  osdkMetadata: $osdkMetadata,
};
