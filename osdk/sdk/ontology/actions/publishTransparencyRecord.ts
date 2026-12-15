import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishTransparencyRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disclosureDate: {
      displayName: 'DisclosureDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disclosureUrl: {
      displayName: 'DisclosureUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isPublic: {
      displayName: 'IsPublic';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    redactionLevel: {
      displayName: 'RedactionLevel';
      multiplicity: false;
      nullable: true;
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
   * Publishes a regulatory transparency disclosure record for an industry rule statement.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclosureDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclosureUrl: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublic: ActionParam.PrimitiveType<'boolean'>;

    readonly redactionLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a regulatory transparency disclosure record for an industry rule statement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishTransparencyRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishTransparencyRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes a regulatory transparency disclosure record for an industry rule statement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} disclosureDate
 * @param {ActionParam.PrimitiveType<"string">} disclosureUrl
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isPublic
 * @param {ActionParam.PrimitiveType<"string">} [redactionLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishTransparencyRecord extends ActionDefinition<publishTransparencyRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishTransparencyRecord';
    description: 'Publishes a regulatory transparency disclosure record for an industry rule statement.';
    displayName: 'Publish Transparency Record';
    modifiedEntities: {
      RegulatoryTransparencyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: publishTransparencyRecord.ParamsDefinition;
    rid: 'ri.action.publish-transparency-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-transparency-record';

    signatures: publishTransparencyRecord.Signatures;
  };
  apiName: 'publishTransparencyRecord';
  type: 'action';
  unsanitizedApiName: 'publish-transparency-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishTransparencyRecord: publishTransparencyRecord = {
  apiName: 'publishTransparencyRecord',
  type: 'action',
  unsanitizedApiName: 'publish-transparency-record',
  osdkMetadata: $osdkMetadata,
};
