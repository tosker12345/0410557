
import { serviceDictionary } from "@akanjs/dictionary";

import type { ZsxdfgvcacsEndpoint } from "./zsxdfgvcacs.signal";

export const dictionary = serviceDictionary(["en", "ko"])
  .endpoint<ZsxdfgvcacsEndpoint>((fn) => ({}))
  .translate({});
