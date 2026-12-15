import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace inspectSample {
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
    isAvailable: {
      displayName: 'IsAvailable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastInspectedAt: {
      displayName: 'LastInspectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sampleId: {
      displayName: 'SampleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sampleName: {
      displayName: 'SampleName';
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
   * Records a quality inspection of a product sample, updating the lastInspectedAt timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAvailable: ActionParam.PrimitiveType<'boolean'>;

    readonly lastInspectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly orderId?: ActionParam.PrimitiveType<'string'> | null;

    readonly quantity: ActionParam.PrimitiveType<'integer'>;

    readonly sampleId: ActionParam.PrimitiveType<'string'>;

    readonly sampleName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a quality inspection of a product sample, updating the lastInspectedAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: inspectSample.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<inspectSample.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a quality inspection of a product sample, updating the lastInspectedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isAvailable
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspectedAt]
 * @param {ActionParam.PrimitiveType<"string">} [orderId]
 * @param {ActionParam.PrimitiveType<"integer">} quantity
 * @param {ActionParam.PrimitiveType<"string">} sampleId
 * @param {ActionParam.PrimitiveType<"string">} sampleName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface inspectSample extends ActionDefinition<inspectSample.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'inspectSample';
    description: 'Records a quality inspection of a product sample, updating the lastInspectedAt timestamp.';
    displayName: 'Inspect Sample';
    modifiedEntities: {
      ProductSample: {
        created: true;
        modified: false;
      };
    };
    parameters: inspectSample.ParamsDefinition;
    rid: 'ri.action.inspect-sample';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'inspect-sample';

    signatures: inspectSample.Signatures;
  };
  apiName: 'inspectSample';
  type: 'action';
  unsanitizedApiName: 'inspect-sample';
  osdkMetadata: typeof $osdkMetadata;
}

export const inspectSample: inspectSample = {
  apiName: 'inspectSample',
  type: 'action',
  unsanitizedApiName: 'inspect-sample',
  osdkMetadata: $osdkMetadata,
};
