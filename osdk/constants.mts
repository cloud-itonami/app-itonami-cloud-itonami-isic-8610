export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8610" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-861-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hospitalactivitiesisic8610" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8610" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hospital Activities Ontology" as const;
export const ONTOLOGY_SUMMARY = "ISIC Rev.5 8610 hospital-activity ontology covering inpatient admission intake, jurisdiction assessment, credential screening, treatment administration, and discharge authorization as governed artifac" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hospital-activities-isic-8610-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InpatientAdmission": "entityId",
  "JurisdictionAssessment": "entityId",
  "CredentialScreening": "entityId",
  "TreatmentAdministration": "entityId",
  "DischargeAuthorization": "entityId",
  "ClinicalOversightGovernor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-inpatient-admission": {
    "objectType": "InpatientAdmission",
    "primaryKey": "entityId"
  },
  "approve-jurisdiction-assessment": {
    "objectType": "JurisdictionAssessment",
    "primaryKey": "entityId"
  },
  "verify-practitioner-credential": {
    "objectType": "CredentialScreening",
    "primaryKey": "entityId"
  },
  "administer-treatment-course": {
    "objectType": "TreatmentAdministration",
    "primaryKey": "entityId"
  },
  "authorize-patient-discharge": {
    "objectType": "DischargeAuthorization",
    "primaryKey": "entityId"
  },
  "escalate-clinical-oversight": {
    "objectType": "ClinicalOversightGovernor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
