import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-4923-usa-ata under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIndustryRuleStatement = defineObject({
  apiName: "IndustryRuleStatement",
  displayName: "Industry Rule Statement",
  pluralDisplayName: "Industry Rule Statements",
  description: "A single regulatory or policy rule statement published by the ATA for the road-freight sector under ISIC 4923.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleText: str(),
    effectiveDate: ts(),
    isicCode: str(),
    isMandatory: bool(),
    complianceCostEstimate: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFreightCarrierEntity = defineObject({
  apiName: "FreightCarrierEntity",
  displayName: "Freight Carrier Entity",
  pluralDisplayName: "Freight Carrier Entitys",
  description: "A US-based road-freight carrier subject to ATA industry rules under ISIC 4923.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    carrierName: str(),
    dotNumber: str(),
    fleetSize: int(),
    registrationDate: ts(),
    isAtaMember: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific obligation linking a freight carrier to an industry rule statement, tracking compliance status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    obligationStatus: str(),
    dueDate: ts(),
    violationCount: int(),
    lastAuditDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record documenting a compliance verification event for a carrier obligation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditType: str(),
    auditResult: str(),
    auditDate: ts(),
    auditorId: str(),
    evidenceHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPolicyStatementCategory = defineObject({
  apiName: "PolicyStatementCategory",
  displayName: "Policy Statement Category",
  pluralDisplayName: "Policy Statement Categorys",
  description: "A taxonomic category used to classify ATA rule statements by subject matter (safety, emissions, driver-hours, etc.).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    categoryCode: str(),
    categoryLabel: str(),
    sortOrder: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryTransparencyRecord = defineObject({
  apiName: "RegulatoryTransparencyRecord",
  displayName: "Regulatory Transparency Record",
  pluralDisplayName: "Regulatory Transparency Records",
  description: "A published transparency record documenting the public disclosure status of a rule or compliance event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    disclosureUrl: str(),
    disclosureDate: ts(),
    isPublic: bool(),
    redactionLevel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCarrierObligation = defineLink({
  apiName: "carrierObligation",
  one: {
    object: objFreightCarrierEntity,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "carrier",
      displayName: "carrier",
      pluralDisplayName: "carrier",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObligationRuleStatement = defineLink({
  apiName: "obligationRuleStatement",
  one: {
    object: objComplianceObligation,
    metadata: {
      apiName: "ruleStatements",
      displayName: "ruleStatements",
      pluralDisplayName: "ruleStatements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRuleStatement,
    metadata: {
      apiName: "obligation",
      displayName: "obligation",
      pluralDisplayName: "obligation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObligationAuditEntry = defineLink({
  apiName: "obligationAuditEntry",
  one: {
    object: objComplianceObligation,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "obligation",
      displayName: "obligation",
      pluralDisplayName: "obligation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuleStatementCategory = defineLink({
  apiName: "ruleStatementCategory",
  one: {
    object: objIndustryRuleStatement,
    metadata: {
      apiName: "categories",
      displayName: "categories",
      pluralDisplayName: "categories",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPolicyStatementCategory,
    metadata: {
      apiName: "ruleStatement",
      displayName: "ruleStatement",
      pluralDisplayName: "ruleStatement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuleStatementTransparency = defineLink({
  apiName: "ruleStatementTransparency",
  one: {
    object: objIndustryRuleStatement,
    metadata: {
      apiName: "transparencyRecords",
      displayName: "transparencyRecords",
      pluralDisplayName: "transparencyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryTransparencyRecord,
    metadata: {
      apiName: "ruleStatement",
      displayName: "ruleStatement",
      pluralDisplayName: "ruleStatement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCarrierEntity = defineCreateObjectAction({
  objectType: objFreightCarrierEntity,
  apiName: "register-carrier-entity",
  displayName: "Register Carrier Entity",
  description: "Registers a new US road-freight carrier into the ATA compliance catalog with DOT number and fleet details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    carrierName: reqStr(),
    dotNumber: reqStr(),
    fleetSize: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateComplianceObligation = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "create-compliance-obligation",
  displayName: "Create Compliance Obligation",
  description: "Creates a new compliance obligation linking a carrier to a specific ATA industry rule statement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    obligationStatus: reqStr(),
    dueDate: reqTs(),
    violationCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-ledger-entry",
  displayName: "Record Audit Ledger Entry",
  description: "Appends an immutable audit entry to the compliance ledger for a carrier obligation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditType: reqStr(),
    auditResult: reqStr(),
    auditDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishTransparencyRecord = defineCreateObjectAction({
  objectType: objRegulatoryTransparencyRecord,
  apiName: "publish-transparency-record",
  displayName: "Publish Transparency Record",
  description: "Publishes a regulatory transparency disclosure record for an industry rule statement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    disclosureUrl: reqStr(),
    disclosureDate: reqTs(),
    isPublic: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifyRuleStatement = defineCreateObjectAction({
  objectType: objIndustryRuleStatement,
  apiName: "classify-rule-statement",
  displayName: "Classify Rule Statement",
  description: "Assigns a policy statement category to an industry rule statement for taxonomic organization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleText: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
