import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace authorizePatientDischarge {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorizingPhysician: {
      displayName: 'AuthorizingPhysician';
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
    dischargeReason: {
      displayName: 'DischargeReason';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    dischargeTimestamp: {
      displayName: 'DischargeTimestamp';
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
    followUpRequired: {
      displayName: 'FollowUpRequired';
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
    outcomeScore: {
      displayName: 'OutcomeScore';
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
   * Issues a discharge authorization with outcome scoring and follow-up requirements.
   */
  export interface Params {
    readonly authorizingPhysician?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dischargeReason?: ActionParam.PrimitiveType<'string'> | null;

    readonly dischargeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly followUpRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly outcomeScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a discharge authorization with outcome scoring and follow-up requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: authorizePatientDischarge.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<authorizePatientDischarge.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues a discharge authorization with outcome scoring and follow-up requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [authorizingPhysician]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [dischargeReason]
 * @param {ActionParam.PrimitiveType<"timestamp">} dischargeTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} followUpRequired
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} outcomeScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface authorizePatientDischarge extends ActionDefinition<authorizePatientDischarge.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'authorizePatientDischarge';
    description: 'Issues a discharge authorization with outcome scoring and follow-up requirements.';
    displayName: 'Authorize Patient Discharge';
    modifiedEntities: {
      DischargeAuthorization: {
        created: true;
        modified: false;
      };
    };
    parameters: authorizePatientDischarge.ParamsDefinition;
    rid: 'ri.action.authorize-patient-discharge';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'authorize-patient-discharge';

    signatures: authorizePatientDischarge.Signatures;
  };
  apiName: 'authorizePatientDischarge';
  type: 'action';
  unsanitizedApiName: 'authorize-patient-discharge';
  osdkMetadata: typeof $osdkMetadata;
}

export const authorizePatientDischarge: authorizePatientDischarge = {
  apiName: 'authorizePatientDischarge',
  type: 'action',
  unsanitizedApiName: 'authorize-patient-discharge',
  osdkMetadata: $osdkMetadata,
};
