import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace administerTreatmentCourse {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    administeredBy: {
      displayName: 'AdministeredBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    administrationTimestamp: {
      displayName: 'AdministrationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dosageAmount: {
      displayName: 'DosageAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    treatmentCode: {
      displayName: 'TreatmentCode';
      multiplicity: false;
      nullable: false;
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
   * Records the administration of a treatment to a patient, tracking dosage and completion.
   */
  export interface Params {
    readonly administeredBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly administrationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dosageAmount: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly treatmentCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the administration of a treatment to a patient, tracking dosage and completion.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: administerTreatmentCourse.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<administerTreatmentCourse.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the administration of a treatment to a patient, tracking dosage and completion.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [administeredBy]
 * @param {ActionParam.PrimitiveType<"timestamp">} administrationTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} dosageAmount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"string">} treatmentCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface administerTreatmentCourse extends ActionDefinition<administerTreatmentCourse.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'administerTreatmentCourse';
    description: 'Records the administration of a treatment to a patient, tracking dosage and completion.';
    displayName: 'Administer Treatment Course';
    modifiedEntities: {
      TreatmentAdministration: {
        created: true;
        modified: false;
      };
    };
    parameters: administerTreatmentCourse.ParamsDefinition;
    rid: 'ri.action.administer-treatment-course';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'administer-treatment-course';

    signatures: administerTreatmentCourse.Signatures;
  };
  apiName: 'administerTreatmentCourse';
  type: 'action';
  unsanitizedApiName: 'administer-treatment-course';
  osdkMetadata: typeof $osdkMetadata;
}

export const administerTreatmentCourse: administerTreatmentCourse = {
  apiName: 'administerTreatmentCourse',
  type: 'action',
  unsanitizedApiName: 'administer-treatment-course',
  osdkMetadata: $osdkMetadata,
};
