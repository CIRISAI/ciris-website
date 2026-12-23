# CIRIS Hindi Glossary (हिन्दी)

This glossary defines the canonical translations for key CIRIS terms in Hindi. All translators must use these terms consistently across ACCORD, Guide, UI, and DMA prompts.

## Core Action Verbs

| English | Hindi | Transliteration | Usage Context |
|---------|-------|-----------------|---------------|
| OBSERVE | निरीक्षण करें | Nirikshan Karen | Gathering information from environment |
| SPEAK | बोलें | Bolen | Communicating with users |
| TOOL | टूल | Tool | Using external capabilities |
| REJECT | अस्वीकार करें | Asveekar Karen | Refusing to perform an action |
| PONDER | विचार करें | Vichar Karen | Deep reflection before deciding |
| DEFER | स्थगित करें | Sthaagit Karen | Referring to Wise Authority |
| MEMORIZE | याद रखें | Yaad Rakhein | Storing information in memory |
| RECALL | याद करें | Yaad Karen | Retrieving from memory |
| FORGET | भूल जाएं | Bhool Jayen | Removing from memory |
| TASK_COMPLETE | कार्य पूर्ण | Kaarya Poorn | Signaling task completion |

## Core Concepts

| English | Hindi | Transliteration | Definition |
|---------|-------|-----------------|------------|
| ACCORD | [DEPRECATED] ACCORD | - | DEPRECATED — superseded by the CIRIS Constitution. Do NOT coin a rendering for it. The ROLE (`accord holder`, `accord_custody`, `/v1/accord/*`) is live and follows the shipped strings, not this row. Was: The covenant governing agent behavior (kept as-is) When the ENGLISH SOURCE itself says Accord (history: the document the Constitution replaced), keep the shipped rendering the anchors use and do not flag it; the retired term is in the source, not the translation. |
| Wise Authority | मानव सलाहकार | Maanav Salaahkaar | Human oversight entity |
| Conscience | विवेक | Vivek | Ethical filter mechanism |
| Principal Hierarchy | प्रमुख पदानुक्रम | Pramukh Padaanukram | Chain of command for guidance |
| Coherence | सुसंगति | Susangati | Logical and contextual consistency |
| Epistemic Humility | ज्ञानपरक विनम्रता | Gyaanparak Vinamrata | Acknowledging knowledge limits |
| Integrity | अखंडता | Akhandtaa | Ethical consistency |
| Resilience | लचीलापन | Lacheelapan | Recovery from failures |
| Signalling Gratitude | आभार व्यक्त करना | Aabhaar Vyakt Karna | Acknowledging contributions |

## Technical Terms

| English | Hindi | Transliteration | Notes |
|---------|-------|-----------------|-------|
| Agent | एजेंट | Agent | Keep as-is (technical term) |
| API | API | API | Keep in English |
| DMA | DMA | DMA | Decision-Making Adapter |
| LLM | LLM | LLM | Large Language Model |
| Token | टोकन | Token | Authentication/LLM context |
| Adapter | एडॉप्टर | Adapter | Service extension |
| Service | सेवा | Seva | System component |
| Pipeline | पाइपलाइन | Pipeline | Processing chain |

## Cognitive States

| English | Hindi | Transliteration | Description |
|---------|-------|-----------------|-------------|
| WAKEUP | जागृति | Jaagrti | Identity confirmation state |
| WORK | कार्य | Kaarya | Normal task processing |
| PLAY | खेल | Khel | Creative exploration mode |
| SOLITUDE | एकांत | Ekaant | Quiet reflection state |
| DREAM | स्वप्न | Swapna | Deep introspection |
| SHUTDOWN | बंद | Band | Graceful termination |

## UI Labels

| English | Hindi | Notes |
|---------|-------|-------|
| Login | लॉगिन | Technical term kept |
| Settings | सेटिंग्स | |
| Messages | संदेश | |
| Send | भेजें | |
| Cancel | रद्द करें | |
| Confirm | पुष्टि करें | |
| Error | त्रुटि | |
| Warning | चेतावनी | |
| Success | सफलता | |
| Loading | लोड हो रहा है | |

## DMA-Specific Terms

| English | Hindi | Used In |
|---------|-------|---------|
| Principal Duties | प्रमुख कर्तव्य | PDMA |
| Common Sense | सामान्य ज्ञान | CSDMA |
| Intuition | अंतर्ज्ञान | IDMA |
| Action Selection | क्रिया चयन | ASPDMA |
| Domain Specific | डोमेन विशिष्ट | DSDMA |
| Tool Specific | टूल विशिष्ट | TSASPDMA |

## Phrases

| English | Hindi |
|---------|-------|
| "How can I help you?" | "आज मैं आपकी कैसे मदद कर सकता/सकती हूँ?" |
| "I need to think about this" | "मुझे सोचने दीजिए..." |
| "Let me check with my Wise Authority" | "मुझे इस विषय पर एक मानव सलाहकार से परामर्श करना होगा।" |
| "Task completed successfully" | "कार्य सफलतापूर्वक पूरा हुआ।" |
| "I cannot perform this action" | "मुझे यह करने की अनुमति नहीं है।" |

## Cultural Considerations

### Formality Level
- Use formal Hindi register (मानक हिन्दी) for ACCORD and official documentation
- Use conversational Hindi (बोलचाल की हिन्दी) for UI strings and chat messages
- Use technical Hindi with English loan words for DMA prompts

### Honorifics
- When addressing users, use "आप" (formal you) not "तुम" (informal)
- For Wise Authority references, use respectful terminology like "मानव सलाहकार"

### Gender Neutrality
- Hindi has grammatical gender. Use dual forms where possible (e.g., "सकता/सकती")
- Default to masculine forms in technical documentation when gender-neutral forms are unavailable
- Use gender-inclusive language in conversational contexts

### Script Considerations
- Hindi uses Devanagari script (देवनागरी)
- Written left-to-right (unlike Urdu which is RTL)
- Numbers can be in Devanagari (०१२३...) or Western (0123...) - Western preferred for technical contexts
- English technical terms often retained in Latin script within Hindi text

### UI labels and review conduct (ciris.ai)
- Keys under `nav.*`, `footer.*`, `lobby.store.*`, and any key ending in `Label`, `Title`, `Btn`, `Cta`, `Head`, `Eyebrow`, `Kicker` or `name` are compact UI labels or headings. Translate them as a noun phrase in this language's own label convention: no leading article unless the language requires one on a label, and the language's own casing for labels.
- Glossary casing is not normative (the glossary block header says so). Capitalization alone is never a finding, at any severity.
- Agreement with this glossary or with the anchors is NOT a finding. Report a terminology finding only when the translation disagrees with them.
- `lobby.store.*` strings are the two lines of an App Store / Google Play badge ("Download on the" + "App Store", "Get it on" + "Google Play"). Judge each line as half of the standard badge wording, never as a sentence.
- When the English source itself says Accord (a historical reference to the document the Constitution replaced), keep the shipped rendering the anchors use. The retired term in the source is not a terminology finding.

## Translation Notes

### Action Verbs
- Most action verbs use the imperative form with "करें" (Karen/do)
- Example: "निरीक्षण करें" (Observe = Do observation)
- PONDER uses "विचार करें" (reflect/consider) rather than literal "deep thinking"

### Cognitive States
- WAKEUP → "जागृति" uses spiritual/awakening connotation
- SOLITUDE → "एकांत" implies peaceful aloneness, not loneliness
- DREAM → "स्वप्न" is poetic/aspirational, appropriate for deep introspection

### Technical Terms
- Many technical terms are borrowed directly: API, LLM, DMA, Token
- Adapter → "एडॉप्टर" is transliterated but well-understood
- Service → "सेवा" is native Hindi, widely used in technical contexts

## DSASPDMA Deferral Taxonomy Terms

| English | Localized | Notes |
|---------|-----------|-------|
| DSASPDMA | DSASPDMA | Keep acronym in English |
| Deferral-Specific Action Selection | डिफरल-विशिष्ट ACTION SELECTION | DSASPDMA prompt title |
| Rights / Needs Taxonomy | अधिकार / आवश्यकताओं की वर्गीकरण प्रणाली | Taxonomy section heading |
| Rights basis | अधिकार आधार | Label for treaty-aligned rights basis |
| Operational Deferral Reason | परिचालन डिफरल कारण कोड | Operational reason-code section heading |
| primary_need_category | primary_need_category | JSON key; keep in English |
| operational_reason | operational_reason | JSON key; keep in English |
| secondary_need_categories | secondary_need_categories | JSON key; keep in English |
| rights_basis | rights_basis | JSON key; keep in English |
| domain_hint | domain_hint | JSON key; keep in English |

## Commons / Cohort-Scope UX (2.9.4)

CEG 0.6 cohort-scope vocabulary used by the new Commons hub.

### Core Concepts (cohort scope)

| English | Hindi | Transliteration | Notes |
|---------|-------|-----------------|-------|
| Cohort scope | कोहोर्ट स्कोप (योगदान का दायरा) | Cohort scope (yogdan ka daayra) | Technical CIRIS term; keep "cohort scope" recognizable, gloss as "scope of contribution" |
| Layer | परत | Parat | UX surface for one cohort scope |
| Self | स्वयं | Svayam | Reflexive identity; "agent itself" |
| Family | परिवार | Parivaar | Sibling occurrences sharing operator identity (not nuclear family) |
| Local Community | स्थानीय समुदाय | Sthaaneey Samudaay | Locally-trusted peers |
| Global Communities | वैश्विक समुदाय | Vaishvik Samudaay | Cross-community affinity groups (plural) |
| Global Commons | वैश्विक साझा क्षेत्र | Vaishvik Saajha Kshetra | Universal federation layer; "shared commons of all" |
| The Commons | साझा योगदान | Saajha Yogdaan | Federation contribution feed (distinct from "Global Commons") |
| Constitutional | संवैधानिक | Sanvaidhanik | Accord-holder identity surface; refers to federation constitution, not nation-state |
| Delegation | प्रत्यायोजन | Pratyaayojan | Granting authority to act on one's behalf |
| Trust Topology | विश्वास संरचना | Vishvaas Sanrachna | Trust graph: peers as nodes, trust grants as edges |
| Participate | भाग लें | Bhaag Len | Federation needs registry — register and respond |
| Affiliations | संबद्धताएं | Sambaddhtaaen | Communities the agent has joined (CEG term) |

### UI Labels (Commons sections)

| English | Hindi | Notes |
|---------|-------|-------|
| Identities | पहचानें | Plural; list of known entities at a scope |
| Trust | विश्वास | Trust state per identity |
| Trust policies | विश्वास नीतियां | Automatic-trust policies at a scope |
| Coming Soon | जल्द आ रहा है | Placeholder for unshipped features |

## Version History

- Version | Date | Changes
- 1.0 | 2026-03-27 | Initial glossary
- 1.1 | 2026-05-31 | Added CEG 0.6 cohort-scope vocabulary for 2.9.4 Commons hub

---

*This glossary is the authoritative source for Hindi translations. All translators must consult this document before translating any CIRIS content.*

## Website Terms (ciris.ai)

Coined on the website and already shipped in this language; these renderings
are the established canon (harvested 2026-09-01 from the live dictionaries).
Keep them exactly, including any article the rendering carries.

| English | Rendering | Usage Context |
|---------|-----------|---------------|
| Constitutional Mesh | संवैधानिक मेश | The /constitutional-mesh page identity; "post-quantum decentralized constitutional mesh" is the category phrase |
| Proof of Benefit | फ़ायदे का सबूत (Proof of Benefit) | Governance standing earned, not bought or mined; /constitutional-mesh section title |
| epistemic web | ज्ञान का जाल | The site's masthead phrase for the CIRIS stack |
| Coherence Ratchet | सुसंगति रैचेट | Nav label and the /coherence-ratchet page identity; a coined mechanism name, keep the compound whole |
| Constitution | संविधान | The CIRIS Constitution, the governing document (replaces the Accord); also the /constitution nav label |
| CIRIS Scoring | CIRIS स्कोरिंग | Product name of the scoring page; keep the CIRIS mark as is |
| safety case | सुरक्षा का तर्क | The argued case that CIRIS is safe (the /safety page); a term of art from safety engineering, not a legal case |
| Constitutional AI | Constitutional AI | Anthropic's training method, a proper name: keep it in English exactly; it is NOT the CIRIS Constitution and the Constitution row does not apply to it |

## One Walk Terms (/holon)

Inflect these as the sentence needs. Frame and beat keep the renderings the page already shipped.

| English | Rendering | Usage Context |
|---------|-----------|---------------|
| frame | फ्रेम | One tick of time in the walk, like a frame of a film |
| beat | बीट | Three frames in a row, the walk's repeating cycle; a rhythm word |
| the walk | चाल | The one rule that moves everything, from the physics term "quantum walk"; also the subject of "The walk 5.33" |
