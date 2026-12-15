export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ongakuka" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ongakuka-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ongakukaaimusic" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOngakuka" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ongakuka AI Music Generation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for the ongakuka (音楽家) AI music generation appview, modelling composition requests, style prompts, generated audio artifacts, and the ClojureScript worker pipeline that routes and serv" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ongakuka-ai-music-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OngakukaCompositionRequest": "requestId",
  "OngakukaStyleProfile": "profileId",
  "OngakukaGeneratedAudio": "audioId",
  "OngakukaWorkerRoute": "routeId",
  "OngakukaViewPage": "pageId",
  "OngakukaBrokerSession": "sessionId"
} as const;
export const ACTION_BINDINGS = {
  "submit-composition-request": {
    "objectType": "OngakukaCompositionRequest",
    "primaryKey": "requestId"
  },
  "publish-generated-audio": {
    "objectType": "OngakukaGeneratedAudio",
    "primaryKey": "audioId"
  },
  "activate-worker-route": {
    "objectType": "OngakukaWorkerRoute",
    "primaryKey": "routeId"
  },
  "render-view-page": {
    "objectType": "OngakukaViewPage",
    "primaryKey": "pageId"
  },
  "authenticate-broker-session": {
    "objectType": "OngakukaBrokerSession",
    "primaryKey": "sessionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
