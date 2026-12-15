import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace authenticateBrokerSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    connectionState: {
      displayName: 'ConnectionState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    isAuthenticated: {
      displayName: 'IsAuthenticated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    messageCount: {
      displayName: 'MessageCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    openedAt: {
      displayName: 'OpenedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sessionId: {
      displayName: 'SessionId';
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
   * Authenticates an open broker session, enabling it to relay composition requests to and from the murakumo inference backend.
   */
  export interface Params {
    readonly connectionState: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAuthenticated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly messageCount: ActionParam.PrimitiveType<'integer'>;

    readonly openedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Authenticates an open broker session, enabling it to relay composition requests to and from the murakumo inference backend.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: authenticateBrokerSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<authenticateBrokerSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Authenticates an open broker session, enabling it to relay composition requests to and from the murakumo inference backend.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} connectionState
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAuthenticated]
 * @param {ActionParam.PrimitiveType<"integer">} messageCount
 * @param {ActionParam.PrimitiveType<"timestamp">} openedAt
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface authenticateBrokerSession extends ActionDefinition<authenticateBrokerSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'authenticateBrokerSession';
    description: 'Authenticates an open broker session, enabling it to relay composition requests to and from the murakumo inference backend.';
    displayName: 'Authenticate Broker Session';
    modifiedEntities: {
      OngakukaBrokerSession: {
        created: true;
        modified: false;
      };
    };
    parameters: authenticateBrokerSession.ParamsDefinition;
    rid: 'ri.action.authenticate-broker-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'authenticate-broker-session';

    signatures: authenticateBrokerSession.Signatures;
  };
  apiName: 'authenticateBrokerSession';
  type: 'action';
  unsanitizedApiName: 'authenticate-broker-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const authenticateBrokerSession: authenticateBrokerSession = {
  apiName: 'authenticateBrokerSession',
  type: 'action',
  unsanitizedApiName: 'authenticate-broker-session',
  osdkMetadata: $osdkMetadata,
};
