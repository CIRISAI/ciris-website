// English page for IETF standards (/standards): our Internet-Drafts
// and who cites them. Thin entry over StandardsV2;
// localized variants live at src/app/[locale]/standards/.

import { localizedSeo } from "@/lib/seo";
import StandardsV2 from "@/app/components/StandardsV2";
import { getDictionary } from "@/i18n/dictionaries";

export const metadata = localizedSeo("/standards", "en");

export default function Page() {
  return <StandardsV2 t={getDictionary("en")} locale="en" />;
}
