import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objInpatientAdmission = defineObject({
  apiName: "InpatientAdmission",
  displayName: "Inpatient Admission Record",
  pluralDisplayName: "Inpatient Admission Records",
  description: "Represents a patient admission event for hospital inpatient care under ISIC 8610, capturing intake metadata and clinical urgency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    patientRef: str(),
    admissionTimestamp: ts(),
    urgencyLevel: int(),
    wardAssigned: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionAssessment = defineObject({
  apiName: "JurisdictionAssessment",
  displayName: "Jurisdiction Assessment",
  pluralDisplayName: "Jurisdiction Assessments",
  description: "Records the regulatory and jurisdictional evaluation required before hospital treatment can proceed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    assessmentTimestamp: ts(),
    complianceScore: dbl(),
    isApproved: bool(),
    reviewerId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCredentialScreening = defineObject({
  apiName: "CredentialScreening",
  displayName: "Credential Screening",
  pluralDisplayName: "Credential Screenings",
  description: "Tracks the verification of medical credentials and licensing for staff assigned to patient care.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    practitionerRef: str(),
    licenseNumber: str(),
    screeningTimestamp: ts(),
    isVerified: bool(),
    expiryDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTreatmentAdministration = defineObject({
  apiName: "TreatmentAdministration",
  displayName: "Treatment Administration",
  pluralDisplayName: "Treatment Administrations",
  description: "Documents the administration of clinical treatments to admitted patients, including dosage and timing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    treatmentCode: str(),
    dosageAmount: dbl(),
    administrationTimestamp: ts(),
    isCompleted: bool(),
    administeredBy: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDischargeAuthorization = defineObject({
  apiName: "DischargeAuthorization",
  displayName: "Discharge Authorization",
  pluralDisplayName: "Discharge Authorizations",
  description: "Captures the authorization event for patient discharge from inpatient care, including follow-up requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dischargeTimestamp: ts(),
    followUpRequired: bool(),
    outcomeScore: dbl(),
    authorizingPhysician: str(),
    dischargeReason: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClinicalOversightGovernor = defineObject({
  apiName: "ClinicalOversightGovernor",
  displayName: "Clinical Oversight Governor",
  pluralDisplayName: "Clinical Oversight Governors",
  description: "The governance artifact that enforces clinical quality and safety oversight across all hospital activity phases.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorState: str(),
    lastAuditTimestamp: ts(),
    escalationThreshold: int(),
    isEnforcing: bool(),
    oversightScope: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAdmissionHasAssessment = defineLink({
  apiName: "admissionHasAssessment",
  one: {
    object: objInpatientAdmission,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "admission",
      displayName: "admission",
      pluralDisplayName: "admission",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentRequiresScreening = defineLink({
  apiName: "assessmentRequiresScreening",
  one: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "screenings",
      displayName: "screenings",
      pluralDisplayName: "screenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCredentialScreening,
    metadata: {
      apiName: "assessment",
      displayName: "assessment",
      pluralDisplayName: "assessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScreeningEnablesTreatment = defineLink({
  apiName: "screeningEnablesTreatment",
  one: {
    object: objCredentialScreening,
    metadata: {
      apiName: "treatments",
      displayName: "treatments",
      pluralDisplayName: "treatments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentAdministration,
    metadata: {
      apiName: "screening",
      displayName: "screening",
      pluralDisplayName: "screening",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTreatmentLeadsToDischarge = defineLink({
  apiName: "treatmentLeadsToDischarge",
  one: {
    object: objTreatmentAdministration,
    metadata: {
      apiName: "discharges",
      displayName: "discharges",
      pluralDisplayName: "discharges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDischargeAuthorization,
    metadata: {
      apiName: "treatment",
      displayName: "treatment",
      pluralDisplayName: "treatment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorOverseesAdmission = defineLink({
  apiName: "governorOverseesAdmission",
  one: {
    object: objClinicalOversightGovernor,
    metadata: {
      apiName: "overseenAdmissions",
      displayName: "overseenAdmissions",
      pluralDisplayName: "overseenAdmissions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInpatientAdmission,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterInpatientAdmission = defineCreateObjectAction({
  objectType: objInpatientAdmission,
  apiName: "register-inpatient-admission",
  displayName: "Register Inpatient Admission",
  description: "Creates a new inpatient admission record with initial triage and ward assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    patientRef: reqStr(),
    admissionTimestamp: reqTs(),
    urgencyLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveJurisdictionAssessment = defineCreateObjectAction({
  objectType: objJurisdictionAssessment,
  apiName: "approve-jurisdiction-assessment",
  displayName: "Approve Jurisdiction Assessment",
  description: "Marks a jurisdiction assessment as approved, enabling downstream treatment workflows.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    assessmentTimestamp: reqTs(),
    complianceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyPractitionerCredential = defineCreateObjectAction({
  objectType: objCredentialScreening,
  apiName: "verify-practitioner-credential",
  displayName: "Verify Practitioner Credential",
  description: "Confirms that a practitioner's medical credentials and license are valid and current.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    practitionerRef: reqStr(),
    licenseNumber: reqStr(),
    screeningTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdministerTreatmentCourse = defineCreateObjectAction({
  objectType: objTreatmentAdministration,
  apiName: "administer-treatment-course",
  displayName: "Administer Treatment Course",
  description: "Records the administration of a treatment to a patient, tracking dosage and completion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    treatmentCode: reqStr(),
    dosageAmount: reqDbl(),
    administrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuthorizePatientDischarge = defineCreateObjectAction({
  objectType: objDischargeAuthorization,
  apiName: "authorize-patient-discharge",
  displayName: "Authorize Patient Discharge",
  description: "Issues a discharge authorization with outcome scoring and follow-up requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dischargeTimestamp: reqTs(),
    followUpRequired: reqBool(),
    outcomeScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateClinicalOversight = defineCreateObjectAction({
  objectType: objClinicalOversightGovernor,
  apiName: "escalate-clinical-oversight",
  displayName: "Escalate Clinical Oversight",
  description: "Triggers an escalation event in the clinical oversight governor when thresholds are breached.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorState: reqStr(),
    lastAuditTimestamp: reqTs(),
    escalationThreshold: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
