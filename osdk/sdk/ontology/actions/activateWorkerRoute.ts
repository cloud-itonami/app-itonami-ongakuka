import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateWorkerRoute {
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
    handlerNs: {
      displayName: 'HandlerNs';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    httpMethod: {
      displayName: 'HttpMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pathPattern: {
      displayName: 'PathPattern';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    routeId: {
      displayName: 'RouteId';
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
   * Enables a worker route definition so that incoming requests matching its path pattern are dispatched to the designated handler.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handlerNs: ActionParam.PrimitiveType<'string'>;

    readonly httpMethod: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pathPattern: ActionParam.PrimitiveType<'string'>;

    readonly routeId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enables a worker route definition so that incoming requests matching its path pattern are dispatched to the designated handler.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateWorkerRoute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateWorkerRoute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enables a worker route definition so that incoming requests matching its path pattern are dispatched to the designated handler.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} handlerNs
 * @param {ActionParam.PrimitiveType<"string">} httpMethod
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} pathPattern
 * @param {ActionParam.PrimitiveType<"string">} routeId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateWorkerRoute extends ActionDefinition<activateWorkerRoute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateWorkerRoute';
    description: 'Enables a worker route definition so that incoming requests matching its path pattern are dispatched to the designated handler.';
    displayName: 'Activate Worker Route';
    modifiedEntities: {
      OngakukaWorkerRoute: {
        created: true;
        modified: false;
      };
    };
    parameters: activateWorkerRoute.ParamsDefinition;
    rid: 'ri.action.activate-worker-route';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-worker-route';

    signatures: activateWorkerRoute.Signatures;
  };
  apiName: 'activateWorkerRoute';
  type: 'action';
  unsanitizedApiName: 'activate-worker-route';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateWorkerRoute: activateWorkerRoute = {
  apiName: 'activateWorkerRoute',
  type: 'action',
  unsanitizedApiName: 'activate-worker-route',
  osdkMetadata: $osdkMetadata,
};
