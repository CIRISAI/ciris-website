// Server entry for the trace page. It hands the client view only the thought
// model's copy, so the whole English dictionary stays out of the bundle.

import { getDictionary } from "@/i18n/dictionaries";
import ExploreTraceView from "./ExploreTraceView";

export default function ExploreTracePage() {
  return <ExploreTraceView model={getDictionary("en").howItWorks.thoughtModel} />;
}
