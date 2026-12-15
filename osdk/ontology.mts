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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3322 under ADR-2608130100 and ADR-0093.",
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

export const objSalesOrder = defineObject({
  apiName: "SalesOrder",
  displayName: "Sales Order",
  pluralDisplayName: "Sales Orders",
  description: "An order record created and maintained by the sample-handling robot for a commercial sales representative engagement.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    orderStatus: str(),
    sampleCount: int(),
    totalAmount: dbl(),
    isCommitted: bool(),
    runId: str(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductSample = defineObject({
  apiName: "ProductSample",
  displayName: "Product Sample",
  pluralDisplayName: "Product Samples",
  description: "A physical product sample handled by the robotics system for evaluation or demonstration purposes.",
  primaryKeyPropertyApiName: "sampleId",
  titlePropertyApiName: "sampleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sampleId: str(),
    sampleName: str(),
    quantity: int(),
    isAvailable: bool(),
    lastInspectedAt: ts(),
    orderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A governance rule enforced by the SalesRepresentationGovernor to gate order commits and approvals.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyName: str(),
    isHardInvariant: bool(),
    thresholdValue: dbl(),
    enforcedAt: ts(),
    orderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorPipelineRun = defineObject({
  apiName: "ActorPipelineRun",
  displayName: "Actor Pipeline Run",
  pluralDisplayName: "Actor Pipeline Runs",
  description: "A single execution of the SalesRepresentationActor state graph (intake → advise → govern → decide → commit/hold).",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    currentState: str(),
    isEscalated: bool(),
    isHeld: bool(),
    startedAt: ts(),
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
  description: "An immutable record in the audit ledger capturing a governance decision or order commitment.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    actorId: str(),
    isImmutable: bool(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSalesAdvisor = defineObject({
  apiName: "SalesAdvisor",
  displayName: "Sales Advisor",
  pluralDisplayName: "Sales Advisors",
  description: "An advisory entity that evaluates order proposals and provides recommendations within the actor pipeline.",
  primaryKeyPropertyApiName: "advisorId",
  titlePropertyApiName: "advisorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    advisorId: str(),
    advisorName: str(),
    recommendationScore: dbl(),
    isActive: bool(),
    lastActiveAt: ts(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrderContainsSample = defineLink({
  apiName: "orderContainsSample",
  one: {
    object: objSalesOrder,
    metadata: {
      apiName: "samples",
      displayName: "samples",
      pluralDisplayName: "samples",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductSample,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "orderId",
});

export const linkOrderGovernedByPolicy = defineLink({
  apiName: "orderGovernedByPolicy",
  one: {
    object: objSalesOrder,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "orderId",
});

export const linkPipelineRunProducesOrder = defineLink({
  apiName: "pipelineRunProducesOrder",
  one: {
    object: objActorPipelineRun,
    metadata: {
      apiName: "producedOrders",
      displayName: "producedOrders",
      pluralDisplayName: "producedOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSalesOrder,
    metadata: {
      apiName: "pipelineRuns",
      displayName: "pipelineRuns",
      pluralDisplayName: "pipelineRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkPipelineRunAdvisedBy = defineLink({
  apiName: "pipelineRunAdvisedBy",
  one: {
    object: objActorPipelineRun,
    metadata: {
      apiName: "advisors",
      displayName: "advisors",
      pluralDisplayName: "advisors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSalesAdvisor,
    metadata: {
      apiName: "pipelineRuns",
      displayName: "pipelineRuns",
      pluralDisplayName: "pipelineRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkLedgerEntryRecordsOrder = defineLink({
  apiName: "ledgerEntryRecordsOrder",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedOrders",
      displayName: "recordedOrders",
      pluralDisplayName: "recordedOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSalesOrder,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionSubmitOrder = defineCreateObjectAction({
  objectType: objSalesOrder,
  apiName: "submit-order",
  displayName: "Submit Order",
  description: "Transitions an order from draft to submitted state, triggering the actor pipeline intake phase.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    orderStatus: reqStr(),
    sampleCount: reqInt(),
    totalAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveOrder = defineCreateObjectAction({
  objectType: objSalesOrder,
  apiName: "approve-order",
  displayName: "Approve Order",
  description: "Records governor approval for an order that passed the govern phase, enabling commit.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    orderStatus: reqStr(),
    sampleCount: reqInt(),
    totalAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitOrder = defineCreateObjectAction({
  objectType: objSalesOrder,
  apiName: "commit-order",
  displayName: "Commit Order",
  description: "Finalizes an approved order by writing it to the audit ledger and marking it as committed.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    orderStatus: reqStr(),
    sampleCount: reqInt(),
    totalAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHoldOrder = defineCreateObjectAction({
  objectType: objSalesOrder,
  apiName: "hold-order",
  displayName: "Hold Order",
  description: "Places an order in a hard hold state when a governor invariant is violated, blocking further progression.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    orderStatus: reqStr(),
    sampleCount: reqInt(),
    totalAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateOrder = defineCreateObjectAction({
  objectType: objSalesOrder,
  apiName: "escalate-order",
  displayName: "Escalate Order",
  description: "Flags an order for human-in-the-loop approval when the pipeline reaches the request-approval state.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    orderStatus: reqStr(),
    sampleCount: reqInt(),
    totalAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInspectSample = defineCreateObjectAction({
  objectType: objProductSample,
  apiName: "inspect-sample",
  displayName: "Inspect Sample",
  description: "Records a quality inspection of a product sample, updating the lastInspectedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    sampleId: reqStr(),
    sampleName: reqStr(),
    quantity: reqInt(),
    isAvailable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
