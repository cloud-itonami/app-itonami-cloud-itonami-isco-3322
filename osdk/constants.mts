export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3322" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-332-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.salesrepresentationpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3322" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Sales Representation Practice" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an ISCO-08 3322 independent sales representation practice where a sample-handling robot manages order documentation under a governor-gated actor pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sales-representation-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SalesOrder": "orderId",
  "ProductSample": "sampleId",
  "GovernorPolicy": "policyId",
  "ActorPipelineRun": "runId",
  "AuditLedgerEntry": "entryId",
  "SalesAdvisor": "advisorId"
} as const;
export const ACTION_BINDINGS = {
  "submit-order": {
    "objectType": "SalesOrder",
    "primaryKey": "orderId"
  },
  "approve-order": {
    "objectType": "SalesOrder",
    "primaryKey": "orderId"
  },
  "commit-order": {
    "objectType": "SalesOrder",
    "primaryKey": "orderId"
  },
  "hold-order": {
    "objectType": "SalesOrder",
    "primaryKey": "orderId"
  },
  "escalate-order": {
    "objectType": "SalesOrder",
    "primaryKey": "orderId"
  },
  "inspect-sample": {
    "objectType": "ProductSample",
    "primaryKey": "sampleId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
