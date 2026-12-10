// English page for coordination (/coordination): record, meaning,
// privacy. Thin entry over CoordinationV2;
// localized variants live at src/app/[locale]/coordination/.

import { localizedSeo } from "@/lib/seo";
import CoordinationV2 from "@/app/components/CoordinationV2";
import { getDictionary } from "@/i18n/dictionaries";

export const metadata = localizedSeo("/coordination", "en");

export default function Page() {
  return <CoordinationV2 t={getDictionary("en")} locale="en" />;
}
