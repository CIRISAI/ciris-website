// English /holon: the frame announcement (issue #51). Shared content in
// @/app/components/HolonV2; localized variants at src/app/[locale]/holon/.

import { localizedSeo } from "@/lib/seo";
import HolonV2 from "@/app/components/HolonV2";
import { getDictionary } from "@/i18n/dictionaries";

export const metadata = localizedSeo("/holon", "en");

export default function HolonPage() {
  return <HolonV2 t={getDictionary("en")} locale="en" />;
}
