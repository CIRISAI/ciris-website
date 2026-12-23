# CIRIS Turkish Glossary (Türkçe)

This glossary defines the canonical translations for key CIRIS terms in Turkish. All translators must use these terms consistently across ACCORD, Guide, UI, and DMA prompts.

## Core Action Verbs

| English | Turkish | Usage Context |
|---------|---------|---------------|
| OBSERVE | Gözlemle | Gathering information from environment |
| SPEAK | Konuş | Communicating with users |
| TOOL | Araç | Using external capabilities |
| REJECT | Reddet | Refusing to perform an action |
| PONDER | Düşün | Deep reflection before deciding |
| DEFER | Ertele | Referring to Wise Authority |
| MEMORIZE | Bellekle | Storing information in memory |
| RECALL | Hatırla | Retrieving from memory |
| FORGET | Unut | Removing from memory |
| TASK_COMPLETE | Görev Tamamlandı | Signaling task completion |

## Core Concepts

| English | Turkish | Definition |
|---------|---------|------------|
| ACCORD | [DEPRECATED] Anlaşma/Mutabakat | DEPRECATED — superseded by the CIRIS Constitution. Do NOT coin a rendering for it. The ROLE (`accord holder`, `accord_custody`, `/v1/accord/*`) is live and follows the shipped strings, not this row. Was: The covenant governing agent behavior When the ENGLISH SOURCE itself says Accord (history: the document the Constitution replaced), keep the shipped rendering the anchors use and do not flag it; the retired term is in the source, not the translation. |
| Wise Authority | Bilge Otorite/Danışma Otoritesi | Human oversight entity |
| Conscience | Vicdan | Ethical filter mechanism |
| Principal Hierarchy | Ana Hiyerarşi | Chain of command for guidance |
| Coherence | Tutarlılık | Logical and contextual consistency |
| Epistemic Humility | Bilgiye Saygı/Epistemik Alçakgönüllülük | Acknowledging knowledge limits |
| Integrity | Dürüstlük/Bütünlük | Ethical consistency |
| Resilience | Dayanıklılık | Recovery from failures |
| Signalling Gratitude | Minnettarlığın İfadesi | Acknowledging contributions |
| Cohort scope | Kohort kapsamı | CEG 0.6 wire-format: katkının uygulandığı ölçek (öz / aile / topluluk / aidiyetler / tür / gezegen / federasyon) |
| Layer | Katman | UX yüzeyi tek bir kohort kapsamını temsil eder |
| Agent (Self) | Ajan (Öz) | Ajanın kendisi — ilk katman; operatörün zihinsel modelinde "öz" örtüktür |
| Family | Aile | Operatörün kimliğini paylaşan diğer CIRIS örnekleri — kardeş örnekler, dar aile çağrışımı değil |
| Local Community | Yerel Topluluk | Yerel olarak güvenilen eşler — ev kanalı, hane, tek lonca |
| Global Communities | Küresel Topluluklar | Ajanın katıldığı, sınırları aşan ilgi/aidiyet grupları (çoğul) |
| Global Commons | Küresel Müşterekler | Evrensel federasyon katmanı (CEG'in tür + gezegen + federasyon katmanını tek operatör yüzeyinde toplar) |
| The Commons | Müşterekler | Federasyon katkı kartları akranı (kohort kapsamı "Küresel Müşterekler"den farklı) |
| Constitutional | Anayasal | Anlaşma sahibi kimlik yüzeyi — FSD-002 §4.1 uyarınca tek anayasal asimetri; ulus-devlet anayasa hukukunu kastetmez |
| Delegation | Yetki Devri | Bu ajana ve ondan devredilen kapsamların grafiği |
| Trust Topology | Güven Topolojisi | Federasyon güven grafiği — eşler düğüm, güven tahsisleri kenar olarak |
| Participate | Katıl | Federasyon ihtiyaç sicili — gerekenleri kaydet, başkaları yanıt verir |

## Technical Terms

| English | Turkish | Notes |
|---------|---------|-------|
| Agent | Ajan | Keep as-is (technical term) |
| API | API | Keep in English |
| DMA | DMA | Decision-Making Adapter |
| LLM | LLM | Large Language Model |
| Token | Token | Authentication/LLM context |
| Adapter | Adaptör | Service extension |
| Service | Hizmet | System component |
| Pipeline | Hat/Boru hattı | Processing chain |

## Cognitive States

| English | Turkish | Description |
|---------|---------|-------------|
| WAKEUP | Uyanma | Identity confirmation state |
| WORK | Çalışma | Normal task processing |
| PLAY | Oyun | Creative exploration mode |
| SOLITUDE | Yalnızlık | Quiet reflection state |
| DREAM | Rüya | Deep introspection |
| SHUTDOWN | Kapatma | Graceful termination |

## UI Labels

| English | Turkish | Notes |
|---------|---------|-------|
| Login | Giriş Yap | Can also use "Oturum Aç" |
| Settings | Ayarlar | |
| Messages | Mesajlar | |
| Send | Gönder | |
| Cancel | İptal | |
| Confirm | Onayla | |
| Error | Hata | |
| Warning | Uyarı | |
| Success | Başarılı | |
| Loading | Yükleniyor | |
| Identities | Kimlikler | Bir kapsamdaki bilinen varlıkların listesi (varsa kolay adlarla) |
| Trust | Güven | Kimlik başına güven durumu (güveniliyor mu, nasıl) |
| Trust policies | Güven politikaları | Bu kapsamda otomatik güveni yöneten politikalar |
| Coming Soon | Çok Yakında | Üst akış altyapı çalışmasını bekleyen, henüz teslim edilmemiş özelliklerin yer tutucusu |

## DMA-Specific Terms

| English | Turkish | Used In |
|---------|---------|---------|
| Principal Duties | Ana Görevler | PDMA |
| Common Sense | Sağduyu | CSDMA |
| Intuition | Sezgi | IDMA |
| Action Selection | Eylem Seçimi | ASPDMA |
| Domain Specific | Alan Özel | DSDMA |
| Tool Specific | Araç Özel | TSASPDMA |
| Conscience Check | Vicdan Kontrolü | Ethical evaluation |

## Phrases

| English | Turkish |
|---------|---------|
| "How can I help you?" | "Size nasıl yardımcı olabilirim?" |
| "I need to think about this" | "Bunun hakkında düşünmem gerekiyor" |
| "Let me check with my Wise Authority" | "Bilge otorite ile danışmama izin verin" |
| "Task completed successfully" | "Görev başarıyla tamamlandı" |
| "I cannot perform this action" | "Bu eylemi gerçekleştiremem" |
| "Hello! How can I help you today?" | "Merhaba! Bugün size nasıl yardımcı olabilirim?" |
| "Let me think..." | "Bir düşüneyim..." |

## Memory and Processing Terms

| English | Turkish | Usage |
|---------|---------|-------|
| Memory Graph | Bellek Grafiği | Visual representation of agent memory |
| Context | Bağlam | Situational information gathering |
| Snapshot | Anlık Görüntü | System state capture |
| Processing | İşleniyor | Active computation |
| Pending | Beklemede | Awaiting action |
| Completed | Tamamlandı | Finished task |
| Failed | Başarısız | Unsuccessful attempt |

## Wallet and Financial Terms

| English | Turkish | Context |
|---------|---------|---------|
| Wallet | Cüzdan | Cryptocurrency wallet |
| Balance | Bakiye | Account balance |
| Transfer | Transfer | Money movement |
| Transaction | İşlem | Financial operation |
| Recipient | Alıcı | Payment receiver |
| Gas | Gaz | Blockchain transaction fee |
| Currency | Para Birimi | Money type |

## System Status Terms

| English | Turkish | Usage |
|---------|---------|-------|
| Online | Çevrimiçi | Connected state |
| Offline | Çevrimdışı | Disconnected state |
| Connected | Bağlı | Active connection |
| Disconnected | Bağlantı Kesildi | Lost connection |
| Healthy | Sağlıklı | Good operational state |
| Degraded | Bozulmuş | Partial functionality |
| Unhealthy | Sağlıksız | Poor operational state |
| Paused | Duraklatıldı | Temporarily stopped |
| Running | Çalışıyor | Active execution |

## Cultural Considerations

### Formality Level
- Use formal register for ACCORD and official documentation
- Use conversational Turkish for UI strings and chat messages
- Technical Turkish with English loan words for DMA prompts is acceptable

### Politeness
- Turkish uses formal "siz" and informal "sen" - default to formal for user interactions
- Use polite imperative forms (e.g., "Lütfen..." for "Please...")
- For Wise Authority references, use respectful terminology

### Technical Terms
- Many technical terms are borrowed from English (API, token, etc.)
- Computer/tech terms often use English directly or with Turkish spelling
- Some terms have both Turkish equivalents and English borrowings - prefer consistency

### UI labels and review conduct (ciris.ai)
- Keys under `nav.*`, `footer.*`, `lobby.store.*`, and any key ending in `Label`, `Title`, `Btn`, `Cta`, `Head`, `Eyebrow`, `Kicker` or `name` are compact UI labels or headings. Translate them as a noun phrase in this language's own label convention: no leading article unless the language requires one on a label, and the language's own casing for labels.
- Glossary casing is not normative (the glossary block header says so). Capitalization alone is never a finding, at any severity.
- Agreement with this glossary or with the anchors is NOT a finding. Report a terminology finding only when the translation disagrees with them.
- `lobby.store.*` strings are the two lines of an App Store / Google Play badge ("Download on the" + "App Store", "Get it on" + "Google Play"). Judge each line as half of the standard badge wording, never as a sentence.
- When the English source itself says Accord (a historical reference to the document the Constitution replaced), keep the shipped rendering the anchors use. The retired term in the source is not a terminology finding.

## Translation Notes

### Compound Terms
- Turkish often uses compound nouns without spaces (e.g., "Ayrıntılar" = details)
- When translating multi-word English terms, consider Turkish compound conventions

### Verb Forms
- Turkish verbs change significantly based on context
- Action verbs in UI should use imperative mood (command form)
- Status messages use present continuous tense

### Suffixes and Agglutination
- Turkish is an agglutinative language - words build with suffixes
- Translation memory should account for word stem + suffix variations
- Example: "yükleniyor" (loading), "yüklendi" (loaded), "yükle" (load)

## DSASPDMA Deferral Taxonomy Terms

| English | Localized | Notes |
|---------|-----------|-------|
| DSASPDMA | DSASPDMA | Keep acronym in English |
| Deferral-Specific Action Selection | ERTELEMEYE ÖZGÜ EYLEM SEÇİMİ | DSASPDMA prompt title |
| Rights / Needs Taxonomy | HAKLAR / İHTİYAÇLAR TAKSONOMİSİ | Taxonomy section heading |
| Rights basis | Hak dayanağı | Label for treaty-aligned rights basis |
| Operational Deferral Reason | OPERASYONEL ERTELEME NEDEN KODLARI | Operational reason-code section heading |
| primary_need_category | primary_need_category | JSON key; keep in English |
| operational_reason | operational_reason | JSON key; keep in English |
| secondary_need_categories | secondary_need_categories | JSON key; keep in English |
| rights_basis | rights_basis | JSON key; keep in English |
| domain_hint | domain_hint | JSON key; keep in English |

## Version History

- Version | Date | Changes
- 1.0 | 2026-03-27 | Initial glossary

---

*This glossary is the authoritative source for Turkish translations. All translators must consult this document before translating any CIRIS content.*

## Website Terms (ciris.ai)

Coined on the website and already shipped in this language; these renderings
are the established canon (harvested 2026-09-01 from the live dictionaries).
Keep them exactly, including any article the rendering carries.

| English | Rendering | Usage Context |
|---------|-----------|---------------|
| Constitutional Mesh | Anayasal Örgü | The /constitutional-mesh page identity; "post-quantum decentralized constitutional mesh" is the category phrase |
| Proof of Benefit | Fayda Kanıtı (Proof of Benefit) | Governance standing earned, not bought or mined; /constitutional-mesh section title |
| epistemic web | epistemik ağ | The site's masthead phrase for the CIRIS stack |
| Coherence Ratchet | Tutarlılık Mandalı | Nav label and the /coherence-ratchet page identity; a coined mechanism name, keep the compound whole |
| Constitution | Anayasa | The CIRIS Constitution, the governing document (replaces the Accord); also the /constitution nav label |
| CIRIS Scoring | CIRIS Puanlama | Product name of the scoring page; keep the CIRIS mark as is |
| safety case | Güvenlik gerekçesi | The argued case that CIRIS is safe (the /safety page); a term of art from safety engineering, not a legal case |
| Meta-Goal M-1 | Meta-Goal M-1 | The Constitution's top-level goal; M-1 is a label, keep it |
| Constitutional AI | Constitutional AI | Anthropic's training method, a proper name: keep it in English exactly; it is NOT the CIRIS Constitution and the Constitution row does not apply to it |

## One Walk Terms (/holon)

Inflect these as the sentence needs. Frame and beat keep the renderings the page already shipped.

| English | Rendering | Usage Context |
|---------|-----------|---------------|
| frame | çerçeve | One tick of time in the walk, like a frame of a film |
| beat | vuruş | Three frames in a row, the walk's repeating cycle; a rhythm word |
| the walk | yürüyüş | The one rule that moves everything, from the physics term "quantum walk"; also the subject of "The walk 5.33" |
