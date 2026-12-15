export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-4923-usa-ata" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-49-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.roadfreighttruckingrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc4923UsaAt" as const;
export const ONTOLOGY_DISPLAY_NAME = "ATA Road Freight Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the American Trucking Associations (ATA) industry rule and policy-statement catalog aligned to ISIC 4923 (freight transport by road), governing regulatory transparency and compliance-cost" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/road-freight-trucking-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryRuleStatement": "entityId",
  "FreightCarrierEntity": "entityId",
  "ComplianceObligation": "entityId",
  "AuditLedgerEntry": "entityId",
  "PolicyStatementCategory": "entityId",
  "RegulatoryTransparencyRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-carrier-entity": {
    "objectType": "FreightCarrierEntity",
    "primaryKey": "entityId"
  },
  "create-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  },
  "record-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "publish-transparency-record": {
    "objectType": "RegulatoryTransparencyRecord",
    "primaryKey": "entityId"
  },
  "classify-rule-statement": {
    "objectType": "IndustryRuleStatement",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
