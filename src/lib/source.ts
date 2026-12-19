import { docs } from "../../.source/server";
import { loader } from "fumadocs-core/source";

// @note server-only source used by the search endpoint
export const source = loader({
  baseUrl: "/",
  source: docs.toFumadocsSource(),
});
