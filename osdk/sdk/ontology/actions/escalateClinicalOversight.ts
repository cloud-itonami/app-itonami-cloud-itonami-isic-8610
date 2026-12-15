import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateClinicalOversight {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    escalationThreshold: {
      displayName: 'EscalationThreshold';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    governorState: {
      displayName: 'GovernorState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isEnforcing: {
      displayName: 'IsEnforcing';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastAuditTimestamp: {
      displayName: 'LastAuditTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    oversightScope: {
      displayName: 'OversightScope';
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
   * Triggers an escalation event in the clinical oversight governor when thresholds are breached.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly escalationThreshold: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorState: ActionParam.PrimitiveType<'string'>;

    readonly isEnforcing?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastAuditTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly oversightScope?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers an escalation event in the clinical oversight governor when thresholds are breached.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateClinicalOversight.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateClinicalOversight.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers an escalation event in the clinical oversight governor when thresholds are breached.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} escalationThreshold
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorState
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnforcing]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastAuditTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [oversightScope]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateClinicalOversight extends ActionDefinition<escalateClinicalOversight.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateClinicalOversight';
    description: 'Triggers an escalation event in the clinical oversight governor when thresholds are breached.';
    displayName: 'Escalate Clinical Oversight';
    modifiedEntities: {
      ClinicalOversightGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateClinicalOversight.ParamsDefinition;
    rid: 'ri.action.escalate-clinical-oversight';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-clinical-oversight';

    signatures: escalateClinicalOversight.Signatures;
  };
  apiName: 'escalateClinicalOversight';
  type: 'action';
  unsanitizedApiName: 'escalate-clinical-oversight';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateClinicalOversight: escalateClinicalOversight = {
  apiName: 'escalateClinicalOversight',
  type: 'action',
  unsanitizedApiName: 'escalate-clinical-oversight',
  osdkMetadata: $osdkMetadata,
};
