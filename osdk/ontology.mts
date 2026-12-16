import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objOngakukaCompositionRequest = defineObject({
  apiName: "OngakukaCompositionRequest",
  displayName: "Composition Request",
  pluralDisplayName: "Composition Requests",
  description: "A user-submitted request to generate music from lyrics and a style prompt.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lyricsText: str(),
    stylePrompt: str(),
    requestedDurationSeconds: int(),
    submittedAt: ts(),
    isApproved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOngakukaGeneratedAudio = defineObject({
  apiName: "OngakukaGeneratedAudio",
  displayName: "Generated Audio",
  pluralDisplayName: "Generated Audios",
  description: "An AI-generated audio artifact produced from a composition request.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    audioUrl: str(),
    durationSeconds: int(),
    sampleRateHz: int(),
    generatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOngakukaStyleProfile = defineObject({
  apiName: "OngakukaStyleProfile",
  displayName: "Style Profile",
  pluralDisplayName: "Style Profiles",
  description: "A reusable style profile that constrains or guides AI music generation parameters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    genreTag: str(),
    tempoBpm: int(),
    keySignature: str(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOngakukaWorkerRoute = defineObject({
  apiName: "OngakukaWorkerRoute",
  displayName: "Worker Route",
  pluralDisplayName: "Worker Routes",
  description: "A Cloudflare Worker route definition that maps request paths to handler functions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routePath: str(),
    handlerNs: str(),
    isActive: bool(),
    activatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOngakukaViewPage = defineObject({
  apiName: "OngakukaViewPage",
  displayName: "View Page",
  pluralDisplayName: "View Pages",
  description: "A rendered view page produced by the ClojureScript view layer (hiccup).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pagePath: str(),
    renderedAt: ts(),
    contentLengthBytes: int(),
    isCacheable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOngakukaBrokerSession = defineObject({
  apiName: "OngakukaBrokerSession",
  displayName: "Broker Session",
  pluralDisplayName: "Broker Sessions",
  description: "An authenticated session managed by the broker layer for request routing and access control.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionToken: str(),
    authenticatedAt: ts(),
    expiresAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
  manyForeignKeyProperty: "entityId",
});

export const linkStyleProfileConstrainsRequest = defineLink({
  apiName: "styleProfileConstrainsRequest",
  one: {
    object: objOngakukaStyleProfile,
    metadata: {
      apiName: "constrainedRequests",
      displayName: "constrainedRequests",
      pluralDisplayName: "constrainedRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOngakukaCompositionRequest,
    metadata: {
      apiName: "appliedStyleProfile",
      displayName: "appliedStyleProfile",
      pluralDisplayName: "appliedStyleProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkerRouteHandlesRequest = defineLink({
  apiName: "workerRouteHandlesRequest",
  one: {
    object: objOngakukaWorkerRoute,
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
      apiName: "routingRoute",
      displayName: "routingRoute",
      pluralDisplayName: "routingRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkViewPageRendersAudio = defineLink({
  apiName: "viewPageRendersAudio",
  one: {
    object: objOngakukaViewPage,
    metadata: {
      apiName: "displayedAudioArtifacts",
      displayName: "displayedAudioArtifacts",
      pluralDisplayName: "displayedAudioArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOngakukaGeneratedAudio,
    metadata: {
      apiName: "renderingPage",
      displayName: "renderingPage",
      pluralDisplayName: "renderingPage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBrokerSessionAuthorizesRoute = defineLink({
  apiName: "brokerSessionAuthorizesRoute",
  one: {
    object: objOngakukaBrokerSession,
    metadata: {
      apiName: "authorizedRoutes",
      displayName: "authorizedRoutes",
      pluralDisplayName: "authorizedRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOngakukaWorkerRoute,
    metadata: {
      apiName: "authorizingSession",
      displayName: "authorizingSession",
      pluralDisplayName: "authorizingSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "ongakukaAiMusicToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "ongakukaAiMusicGovernedRecords",
      displayName: "ongakukaAiMusicGovernedRecords",
      pluralDisplayName: "ongakukaAiMusicGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOngakukaCompositionRequest,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "ongakukaAiMusicToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "ongakukaAiMusicDomainItems",
      displayName: "ongakukaAiMusicDomainItems",
      pluralDisplayName: "ongakukaAiMusicDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOngakukaCompositionRequest,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSubmitCompositionRequest = defineCreateObjectAction({
  objectType: objOngakukaCompositionRequest,
  apiName: "submit-composition-request",
  displayName: "Submit Composition Request",
  description: "Creates a new composition request from user-provided lyrics and style prompt, validating inputs against the active style profile.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lyricsText: reqStr(),
    stylePrompt: reqStr(),
    requestedDurationSeconds: reqInt(),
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
  description: "Publishes a completed audio artifact from the murakumo inference pipeline, binding it to its originating composition request via validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    audioUrl: reqStr(),
    durationSeconds: reqInt(),
    sampleRateHz: reqInt(),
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
  description: "Activates a ClojureScript worker route, verifying that the handler namespace resolves in the compiled dist/worker.js bundle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routePath: reqStr(),
    handlerNs: reqStr(),
    isActive: reqBool(),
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
  description: "Triggers server-side rendering of a view page via the hiccup view layer, producing cacheable HTML output.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pagePath: reqStr(),
    renderedAt: reqTs(),
    contentLengthBytes: reqInt(),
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
  description: "Establishes a new authenticated broker session, issuing a session token and setting egress permissions per ADR-2608130100.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionToken: reqStr(),
    authenticatedAt: reqTs(),
    expiresAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
