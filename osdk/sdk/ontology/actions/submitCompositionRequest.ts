import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitCompositionRequest {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lyricsText: {
      displayName: 'LyricsText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    profileId: {
      displayName: 'ProfileId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requestId: {
      displayName: 'RequestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    stylePrompt: {
      displayName: 'StylePrompt';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Creates a new composition request with lyrics and a style prompt, marking it as active for processing by the murakumo inference side.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lyricsText: ActionParam.PrimitiveType<'string'>;

    readonly profileId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestId: ActionParam.PrimitiveType<'string'>;

    readonly sessionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly stylePrompt: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new composition request with lyrics and a style prompt, marking it as active for processing by the murakumo inference side.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitCompositionRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitCompositionRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new composition request with lyrics and a style prompt, marking it as active for processing by the murakumo inference side.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} lyricsText
 * @param {ActionParam.PrimitiveType<"string">} [profileId]
 * @param {ActionParam.PrimitiveType<"string">} requestId
 * @param {ActionParam.PrimitiveType<"string">} [sessionId]
 * @param {ActionParam.PrimitiveType<"string">} stylePrompt
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitCompositionRequest extends ActionDefinition<submitCompositionRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitCompositionRequest';
    description: 'Creates a new composition request with lyrics and a style prompt, marking it as active for processing by the murakumo inference side.';
    displayName: 'Submit Composition Request';
    modifiedEntities: {
      OngakukaCompositionRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: submitCompositionRequest.ParamsDefinition;
    rid: 'ri.action.submit-composition-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-composition-request';

    signatures: submitCompositionRequest.Signatures;
  };
  apiName: 'submitCompositionRequest';
  type: 'action';
  unsanitizedApiName: 'submit-composition-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitCompositionRequest: submitCompositionRequest = {
  apiName: 'submitCompositionRequest',
  type: 'action',
  unsanitizedApiName: 'submit-composition-request',
  osdkMetadata: $osdkMetadata,
};
