import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renderViewPage {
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
    lastRenderedAt: {
      displayName: 'LastRenderedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    pageId: {
      displayName: 'PageId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pageTitle: {
      displayName: 'PageTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    renderCount: {
      displayName: 'RenderCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    routeId: {
      displayName: 'RouteId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    templateKey: {
      displayName: 'TemplateKey';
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
   * Triggers a render of the view page via the hiccup template, incrementing the render count and updating the last-rendered timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastRenderedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly pageId: ActionParam.PrimitiveType<'string'>;

    readonly pageTitle: ActionParam.PrimitiveType<'string'>;

    readonly renderCount: ActionParam.PrimitiveType<'integer'>;

    readonly routeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly templateKey: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a render of the view page via the hiccup template, incrementing the render count and updating the last-rendered timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renderViewPage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renderViewPage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a render of the view page via the hiccup template, incrementing the render count and updating the last-rendered timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRenderedAt]
 * @param {ActionParam.PrimitiveType<"string">} pageId
 * @param {ActionParam.PrimitiveType<"string">} pageTitle
 * @param {ActionParam.PrimitiveType<"integer">} renderCount
 * @param {ActionParam.PrimitiveType<"string">} [routeId]
 * @param {ActionParam.PrimitiveType<"string">} templateKey
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renderViewPage extends ActionDefinition<renderViewPage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renderViewPage';
    description: 'Triggers a render of the view page via the hiccup template, incrementing the render count and updating the last-rendered timestamp.';
    displayName: 'Render View Page';
    modifiedEntities: {
      OngakukaViewPage: {
        created: true;
        modified: false;
      };
    };
    parameters: renderViewPage.ParamsDefinition;
    rid: 'ri.action.render-view-page';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'render-view-page';

    signatures: renderViewPage.Signatures;
  };
  apiName: 'renderViewPage';
  type: 'action';
  unsanitizedApiName: 'render-view-page';
  osdkMetadata: typeof $osdkMetadata;
}

export const renderViewPage: renderViewPage = {
  apiName: 'renderViewPage',
  type: 'action',
  unsanitizedApiName: 'render-view-page',
  osdkMetadata: $osdkMetadata,
};
