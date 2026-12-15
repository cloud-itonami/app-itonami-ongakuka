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
  description: "Common governed interface for cloud-itonami/app-itonami-ongakuka under ADR-2608130100 and ADR-0093.",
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

export const objOngakukaCompositionRequest = defineObject({
  apiName: "OngakukaCompositionRequest",
  displayName: "Composition Request",
  pluralDisplayName: "Composition Requests",
  description: "A user-initiated request to generate music, carrying lyrics and a style prompt through the ongakuka appview.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    lyricsText: str(),
    stylePrompt: str(),
    submittedAt: ts(),
    isActive: bool(),
    profileId: str(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOngakukaStyleProfile = defineObject({
  apiName: "OngakukaStyleProfile",
  displayName: "Style Profile",
  pluralDisplayName: "Style Profiles",
  description: "A reusable style profile that can be attached to composition requests, derived from vendor PINS or user-defined presets.",
  primaryKeyPropertyApiName: "profileId",
  titlePropertyApiName: "profileId",
  implementsInterfaces: interfaceMapping,
  properties: {
    profileId: str(),
    profileName: str(),
    genreTag: str(),
    tempoRange: int(),
    isDefault: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOngakukaGeneratedAudio = defineObject({
  apiName: "OngakukaGeneratedAudio",
  displayName: "Generated Audio Artifact",
  pluralDisplayName: "Generated Audio Artifacts",
  description: "The audio output produced by the murakumo inference side, surfaced through the ongakuka appview.",
  primaryKeyPropertyApiName: "audioId",
  titlePropertyApiName: "audioId",
  implementsInterfaces: interfaceMapping,
  properties: {
    audioId: str(),
    sourceRequestId: str(),
    durationSeconds: dbl(),
    generatedAt: ts(),
    isPublished: bool(),
    requestId: str(),
    pageId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOngakukaWorkerRoute = defineObject({
  apiName: "OngakukaWorkerRoute",
  displayName: "Worker Route",
  pluralDisplayName: "Worker Routes",
  description: "A route definition within the ClojureScript worker (src/ongakuka/route.cljk) that determines which handler responds to an incoming request.",
  primaryKeyPropertyApiName: "routeId",
  titlePropertyApiName: "routeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    routeId: str(),
    httpMethod: str(),
    pathPattern: str(),
    handlerNs: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOngakukaViewPage = defineObject({
  apiName: "OngakukaViewPage",
  displayName: "View Page",
  pluralDisplayName: "View Pages",
  description: "A page rendered by the hiccup-based view layer (src/ongakuka/view.cljk) within the ongakuka appview.",
  primaryKeyPropertyApiName: "pageId",
  titlePropertyApiName: "pageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pageId: str(),
    pageTitle: str(),
    templateKey: str(),
    renderCount: int(),
    lastRenderedAt: ts(),
    routeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOngakukaBrokerSession = defineObject({
  apiName: "OngakukaBrokerSession",
  displayName: "Broker Session",
  pluralDisplayName: "Broker Sessions",
  description: "A session managed by the broker layer (app/src/broker.js) that coordinates communication between the appview and the murakumo inference backend.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    connectionState: str(),
    messageCount: int(),
    openedAt: ts(),
    isAuthenticated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCompositionRequestProducesAudio = defineLink({
  apiName: "compositionRequestProducesAudio",
  one: {
    object: objOngakukaCompositionRequest,
    metadata: {
      apiName: "producedAudioArtifacts",
      displayName: "producedAudioArtifacts",
      pluralDisplayName: "producedAudioArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOngakukaGeneratedAudio,
    metadata: {
      apiName: "originatingRequest",
      displayName: "originatingRequest",
      pluralDisplayName: "originatingRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkStyleProfileAppliedToRequest = defineLink({
  apiName: "styleProfileAppliedToRequest",
  one: {
    object: objOngakukaStyleProfile,
    metadata: {
      apiName: "appliedRequests",
      displayName: "appliedRequests",
      pluralDisplayName: "appliedRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOngakukaCompositionRequest,
    metadata: {
      apiName: "applyingProfile",
      displayName: "applyingProfile",
      pluralDisplayName: "applyingProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "profileId",
});

export const linkWorkerRouteServesViewPage = defineLink({
  apiName: "workerRouteServesViewPage",
  one: {
    object: objOngakukaWorkerRoute,
    metadata: {
      apiName: "servedPages",
      displayName: "servedPages",
      pluralDisplayName: "servedPages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOngakukaViewPage,
    metadata: {
      apiName: "servingRoute",
      displayName: "servingRoute",
      pluralDisplayName: "servingRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routeId",
});

export const linkBrokerSessionHandlesRequest = defineLink({
  apiName: "brokerSessionHandlesRequest",
  one: {
    object: objOngakukaBrokerSession,
    metadata: {
      apiName: "handledRequests",
      displayName: "handledRequests",
      pluralDisplayName: "handledRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOngakukaCompositionRequest,
    metadata: {
      apiName: "managingSession",
      displayName: "managingSession",
      pluralDisplayName: "managingSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkViewPageReferencesAudio = defineLink({
  apiName: "viewPageReferencesAudio",
  one: {
    object: objOngakukaViewPage,
    metadata: {
      apiName: "referencedAudioArtifacts",
      displayName: "referencedAudioArtifacts",
      pluralDisplayName: "referencedAudioArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOngakukaGeneratedAudio,
    metadata: {
      apiName: "referencingPage",
      displayName: "referencingPage",
      pluralDisplayName: "referencingPage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "pageId",
});

export const actionSubmitCompositionRequest = defineCreateObjectAction({
  objectType: objOngakukaCompositionRequest,
  apiName: "submit-composition-request",
  displayName: "Submit Composition Request",
  description: "Creates a new composition request with lyrics and a style prompt, marking it as active for processing by the murakumo inference side.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    lyricsText: reqStr(),
    stylePrompt: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishGeneratedAudio = defineCreateObjectAction({
  objectType: objOngakukaGeneratedAudio,
  apiName: "publish-generated-audio",
  displayName: "Publish Generated Audio",
  description: "Marks a generated audio artifact as published, making it available for display on the ongakuka appview.",
  status: "active",
  parameterConfiguration: {
    audioId: reqStr(),
    sourceRequestId: reqStr(),
    durationSeconds: reqDbl(),
    generatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateWorkerRoute = defineCreateObjectAction({
  objectType: objOngakukaWorkerRoute,
  apiName: "activate-worker-route",
  displayName: "Activate Worker Route",
  description: "Enables a worker route definition so that incoming requests matching its path pattern are dispatched to the designated handler.",
  status: "active",
  parameterConfiguration: {
    routeId: reqStr(),
    httpMethod: reqStr(),
    pathPattern: reqStr(),
    handlerNs: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderViewPage = defineCreateObjectAction({
  objectType: objOngakukaViewPage,
  apiName: "render-view-page",
  displayName: "Render View Page",
  description: "Triggers a render of the view page via the hiccup template, incrementing the render count and updating the last-rendered timestamp.",
  status: "active",
  parameterConfiguration: {
    pageId: reqStr(),
    pageTitle: reqStr(),
    templateKey: reqStr(),
    renderCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuthenticateBrokerSession = defineCreateObjectAction({
  objectType: objOngakukaBrokerSession,
  apiName: "authenticate-broker-session",
  displayName: "Authenticate Broker Session",
  description: "Authenticates an open broker session, enabling it to relay composition requests to and from the murakumo inference backend.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    connectionState: reqStr(),
    messageCount: reqInt(),
    openedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
