export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ongakuka" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ongakuka-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ongakukaaimusic" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOngakuka" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ongakuka AI Music Generation" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the ongakuka (音楽家) appview — AI music generation service that produces compositions from lyrics and style prompts via murakumo audio inference." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "ongakukaAiMusicToRepositoryAnchor",
    "fromObject": "OngakukaCompositionRequest",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "ongakukaAiMusicToCanonicalParent",
    "fromObject": "OngakukaCompositionRequest",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/ongakuka-ai-music-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OngakukaCompositionRequest": "entityId",
  "OngakukaGeneratedAudio": "entityId",
  "OngakukaStyleProfile": "entityId",
  "OngakukaWorkerRoute": "entityId",
  "OngakukaViewPage": "entityId",
  "OngakukaBrokerSession": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-composition-request": {
    "objectType": "OngakukaCompositionRequest",
    "primaryKey": "entityId"
  },
  "publish-generated-audio": {
    "objectType": "OngakukaGeneratedAudio",
    "primaryKey": "entityId"
  },
  "activate-worker-route": {
    "objectType": "OngakukaWorkerRoute",
    "primaryKey": "entityId"
  },
  "render-view-page": {
    "objectType": "OngakukaViewPage",
    "primaryKey": "entityId"
  },
  "authenticate-broker-session": {
    "objectType": "OngakukaBrokerSession",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
