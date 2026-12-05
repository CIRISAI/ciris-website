// English page for crypto agility (/crypto-agility): the NSA and NIST post-quantum
// deadlines and the CIRIS Crypto Agility Plan. Thin entry over CryptoAgilityV2;
// localized variants live at src/app/[locale]/crypto-agility/.

import { localizedSeo } from "@/lib/seo";
import CryptoAgilityV2 from "@/app/components/CryptoAgilityV2";
import { getDictionary } from "@/i18n/dictionaries";

export const metadata = localizedSeo("/crypto-agility", "en");

export default function Page() {
  return <CryptoAgilityV2 t={getDictionary("en")} locale="en" />;
}
