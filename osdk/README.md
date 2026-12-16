<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-ongakuka — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-ongakuka-v1`
- **Display Name**: Ongakuka AI Music Generation
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `ongakukaAiMusicToRepositoryAnchor` -> `gov.RepositoryAnchor`, `ongakukaAiMusicToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `OngakukaCompositionRequest` (PK: `entityId`) — A user-submitted request to generate music from lyrics and a style prompt.
- `OngakukaGeneratedAudio` (PK: `entityId`) — An AI-generated audio artifact produced from a composition request.
- `OngakukaStyleProfile` (PK: `entityId`) — A reusable style profile that constrains or guides AI music generation parameters.
- `OngakukaWorkerRoute` (PK: `entityId`) — A Cloudflare Worker route definition that maps request paths to handler functions.
- `OngakukaViewPage` (PK: `entityId`) — A rendered view page produced by the ClojureScript view layer (hiccup).
- `OngakukaBrokerSession` (PK: `entityId`) — An authenticated session managed by the broker layer for request routing and access control.
