import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveOrder {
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
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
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
    isCommitted: {
      displayName: 'IsCommitted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderStatus: {
      displayName: 'OrderStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sampleCount: {
      displayName: 'SampleCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalAmount: {
      displayName: 'TotalAmount';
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
   * Records governor approval for an order that passed the govern phase, enabling commit.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCommitted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orderId: ActionParam.PrimitiveType<'string'>;

    readonly orderStatus: ActionParam.PrimitiveType<'string'>;

    readonly runId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sampleCount: ActionParam.PrimitiveType<'integer'>;

    readonly totalAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records governor approval for an order that passed the govern phase, enabling commit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records governor approval for an order that passed the govern phase, enabling commit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCommitted]
 * @param {ActionParam.PrimitiveType<"string">} orderId
 * @param {ActionParam.PrimitiveType<"string">} orderStatus
 * @param {ActionParam.PrimitiveType<"string">} [runId]
 * @param {ActionParam.PrimitiveType<"integer">} sampleCount
 * @param {ActionParam.PrimitiveType<"double">} totalAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveOrder extends ActionDefinition<approveOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveOrder';
    description: 'Records governor approval for an order that passed the govern phase, enabling commit.';
    displayName: 'Approve Order';
    modifiedEntities: {
      SalesOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: approveOrder.ParamsDefinition;
    rid: 'ri.action.approve-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-order';

    signatures: approveOrder.Signatures;
  };
  apiName: 'approveOrder';
  type: 'action';
  unsanitizedApiName: 'approve-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveOrder: approveOrder = {
  apiName: 'approveOrder',
  type: 'action',
  unsanitizedApiName: 'approve-order',
  osdkMetadata: $osdkMetadata,
};
