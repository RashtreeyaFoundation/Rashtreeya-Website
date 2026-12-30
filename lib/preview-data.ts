// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Rashtreeya / Innvt contributors.

export type PreviewMode = 'statement' | 'bill';
export type PreviewLang = 'en' | 'hi' | 'ml' | 'ur';
export type TileTone = 'accent' | 'institutional' | 'verified';

export interface PreviewTile {
  readonly label: string;
  readonly tone: TileTone;
  readonly body: string;
}

export interface PreviewEntry {
  readonly dir: 'ltr' | 'rtl';
  readonly lang: PreviewLang;
  readonly title: string;
  readonly citation: string;
  readonly summary: string;
  readonly tiles: readonly PreviewTile[];
}

export const PREVIEW_DATA: Record<PreviewMode, Record<PreviewLang, PreviewEntry>> = {
  statement: {
    en: {
      dir: 'ltr',
      lang: 'en',
      title: '6-Part Statement Lens — Public Fiscal Claim',
      citation: '[T] indiabudget.gov.in · rbi.org.in · mospi.gov.in',
      summary:
        'Every public speech or headline is decomposed into six strictly separated blocks so verified statistics stay isolated from competing interpretations.',
      tiles: [
        {
          label: '1. VERBATIM QUOTE [U]',
          tone: 'accent',
          body: 'Exact archived transcript with date, venue, and speaker attribution — zero paraphrasing.',
        },
        {
          label: '2. OFFICIAL BASELINE [T]',
          tone: 'institutional',
          body: 'Union Budget actuals, RBI handbook series, and MoSPI constant-price figures linked to primary sources.',
        },
        {
          label: "3. PROPONENTS' CASE [A]",
          tone: 'verified',
          body: 'Strongest policy argument made by supporters: long-term capital multipliers and infrastructure crowding-in.',
        },
        {
          label: "4. CRITICS' CASE [A]",
          tone: 'accent',
          body: 'Strongest policy critique raised by economists & opposition: distributional lag and state fiscal headroom.',
        },
        {
          label: '5. CONTEXT LENS [A]',
          tone: 'institutional',
          body: 'Nominal vs real inflation adjustment, GDP denominator shifts, and Union vs State spending split.',
        },
        {
          label: '6. PRECEDENT TIMELINE [T]',
          tone: 'verified',
          body: 'Multi-year comparison across 2014–2026 official statements and Finance Commission award cycles.',
        },
      ],
    },
    hi: {
      dir: 'ltr',
      lang: 'hi',
      title: '6-भाग वक्तव्य विश्लेषण — सार्वजनिक राजकोषीय दावा',
      citation: '[T] indiabudget.gov.in · rbi.org.in · mospi.gov.in',
      summary:
        'किसी भी सार्वजनिक भाषण या बयान को छह स्पष्ट भागों में विभाजित किया जाता है ताकि सत्यापित सरकारी आँकड़े [T] और विश्लेषणात्मक दृष्टिकोण [A] अलग रहें।',
      tiles: [
        {
          label: '1. मूल वक्तव्य [U]',
          tone: 'accent',
          body: 'तिथि, स्थान और वक्ता के संदर्भ के साथ सटीक मूल कथन — बिना किसी बदलाव के।',
        },
        {
          label: '2. आधिकारिक आधार [T]',
          tone: 'institutional',
          body: 'केंद्रीय बजट, RBI और MoSPI के स्थिर-मूल्य आँकड़े सीधे प्राथमिक स्रोतों से।',
        },
        {
          label: '3. समर्थकों का तर्क [A]',
          tone: 'verified',
          body: 'दीर्घकालिक पूंजीगत व्यय गुणक और बुनियादी ढाँचे के विस्तार का मजबूत पक्ष।',
        },
        {
          label: '4. आलोचकों का तर्क [A]',
          tone: 'accent',
          body: 'राज्यों की राजकोषीय गुंजाइश और ग्रामीण उपभोग संतुलन पर प्रमुख प्रश्न।',
        },
        {
          label: '5. संदर्भ दृष्टिकोण [A]',
          tone: 'institutional',
          body: 'मुद्रास्फीति-समायोजित वास्तविक मान और केंद्र-राज्य व्यय अनुपात का पारदर्शी अंतर।',
        },
        {
          label: '6. ऐतिहासिक क्रम [T]',
          tone: 'verified',
          body: 'वित्त आयोग चक्रों और पिछले बजटों के आधिकारिक दस्तावेज़ों से तुलना।',
        },
      ],
    },
    ml: {
      dir: 'ltr',
      lang: 'ml',
      title: '6-ഭാഗ പ്രസ്താവനാ വിശകലനം — പൊതു ധനകാര്യ അവകാശവാദം',
      citation: '[T] indiabudget.gov.in · rbi.org.in · mospi.gov.in',
      summary:
        'ഔദ്യോഗിക രേഖകളും [T] വിവിധ പക്ഷങ്ങളുടെ വാദങ്ങളും [A] പരസ്പരം കലരാതെ ആറു വ്യക്തമായ വിഭാഗങ്ങളായി വായിക്കാം.',
      tiles: [
        {
          label: '1. യഥാർത്ഥ പ്രസ്താവന [U]',
          tone: 'accent',
          body: 'തീയതിയും വേദിയും ഉൾപ്പെടെയുള്ള മാറ്റമില്ലാത്ത പ്രസംഗരേഖ.',
        },
        {
          label: '2. ഔദ്യോഗിക രേഖ [T]',
          tone: 'institutional',
          body: 'കേന്ദ്ര ബജറ്റ്, RBI, MoSPI എന്നിവയുടെ സ്ഥിരീകരിച്ച പ്രാഥമിക കണക്കുകൾ.',
        },
        {
          label: '3. അനുകൂല വാദം [A]',
          tone: 'verified',
          body: 'മൂലധന നിക്ഷേപവും അടിസ്ഥാന സൗകര്യ വളർച്ചയും സംബന്ധിച്ച ശക്തമായ വാദങ്ങൾ.',
        },
        {
          label: '4. വിമർശന വാദം [A]',
          tone: 'accent',
          body: 'സംസ്ഥാനങ്ങളുടെ ധനകാര്യ സ്വാതന്ത്ര്യവും വിലക്കയറ്റ ആഘാതവും സംബന്ധിച്ച ആശങ്കകൾ.',
        },
        {
          label: '5. പശ്ചാത്തല കാഴ്ച [A]',
          tone: 'institutional',
          body: 'പണപ്പെരുപ്പം ക്രമീകരിച്ച യഥാർത്ഥ നിരക്കുകളും കേന്ദ്ര-സംസ്ഥാന വിഹിതവും.',
        },
        {
          label: '6. ചരിത്ര താരതമ്യം [T]',
          tone: 'verified',
          body: 'മുൻകാല ബജറ്റുകളും ധനകാര്യ കമ്മീഷൻ ശുപാർശകളുമായുള്ള കാലക്രമ താരതമ്യം.',
        },
      ],
    },
    ur: {
      dir: 'rtl',
      lang: 'ur',
      title: 'چھ حصوں پر مشتمل بیان کا تجزیہ — عوامی مالیاتی دعویٰ',
      citation: '[T] indiabudget.gov.in · rbi.org.in · mospi.gov.in',
      summary:
        'ہر عوامی بیان کو چھ واضح حصوں میں تقسیم کیا جاتا ہے تاکہ مصدقہ سرکاری اعداد و شمار [T] اور مختلف نقطہ ہائے نظر [A] الگ رہیں۔',
      tiles: [
        {
          label: '1. اصل بیان [U]',
          tone: 'accent',
          body: 'تاریخ اور مقام کے ساتھ مکمل اور غیر تبدیل شدہ اصل اقتباس۔',
        },
        {
          label: '2. مصدقہ سرکاری ریکارڈ [T]',
          tone: 'institutional',
          body: 'مرکزی بجٹ، RBI اور MoSPI کے بنیادی سرکاری اعداد و شمار۔',
        },
        {
          label: '3. حامیوں کا مؤقف [A]',
          tone: 'verified',
          body: 'طویل مدتی بنیادی ڈھانچے اور سرمایہ کاری کے اثرات کا مضبوط استدلال۔',
        },
        {
          label: '4. ناقدین کا مؤقف [A]',
          tone: 'accent',
          body: 'ریاستی مالیاتی گنجائش اور گھریلو افراطِ زر پر اہم سوالات۔',
        },
        {
          label: '5. سیاق و سباق [A]',
          tone: 'institutional',
          body: 'افراطِ زر کے مطابق حقیقی شرح اور مرکز و ریاست کے اخراجات کا فرق۔',
        },
        {
          label: '6. تاریخی تسلسل [T]',
          tone: 'verified',
          body: 'گزشتہ مالیاتی کمیشن اور سابقہ بجٹ دستاویزات سے تقابلی جائزہ۔',
        },
      ],
    },
  },
  bill: {
    en: {
      dir: 'ltr',
      lang: 'en',
      title: '6-Sector Policy & Bill Impact Matrix — Offline Gazette Deconstructor',
      citation: '[T] egazette.gov.in · sansad.in · prsindia.org',
      summary:
        "Drop any Parliamentary Bill or State Gazette PDF offline to inspect clause citations alongside a balanced six-sector constitutional & economic impact matrix.",
      tiles: [
        {
          label: 'HOUSEHOLDS & CONSUMERS',
          tone: 'accent',
          body: 'Direct compliance duties, fee caps, grievance redress timelines, and household price pass-through.',
        },
        {
          label: 'FARMERS & RURAL ECONOMY',
          tone: 'verified',
          body: 'Procurement clauses, mandi/cooperative jurisdiction, credit eligibility, and water/land provisions.',
        },
        {
          label: 'MSMEs & WORKERS',
          tone: 'institutional',
          body: 'Filing thresholds, digital reporting costs, transition periods, and statutory labour safeguards.',
        },
        {
          label: 'FEDERALISM (UNION / STATES)',
          tone: 'accent',
          body: 'Seventh Schedule list mapping (Union, State, Concurrent) and State rule-making delegation.',
        },
        {
          label: 'FISCAL OUTLAY & FINANCIAL MEMO',
          tone: 'verified',
          body: "Recurring vs non-recurring Consolidated Fund estimates from the Bill's Financial Memorandum.",
        },
        {
          label: 'CONSTITUTIONAL & LEGAL ANCHORS',
          tone: 'institutional',
          body: 'Articles cited, delegated legislation scope, judicial review clauses, and prior statutory amendments.',
        },
      ],
    },
    hi: {
      dir: 'ltr',
      lang: 'hi',
      title: '6-क्षेत्रीय विधेयक प्रभाव मैट्रिक्स — ऑफ़लाइन राजपत्र विश्लेषक',
      citation: '[T] egazette.gov.in · sansad.in · prsindia.org',
      summary:
        'किसी भी संसदीय विधेयक या राजपत्र PDF को ऑफ़लाइन खोलें और धारा-वार प्रमाण के साथ छह प्रमुख क्षेत्रों पर संतुलित प्रभाव देखें।',
      tiles: [
        {
          label: 'परिवार एवं उपभोक्ता',
          tone: 'accent',
          body: 'सीधे नागरिक अधिकार, शुल्क सीमा और शिकायत निवारण समय-सीमा।',
        },
        {
          label: 'किसान एवं ग्रामीण अर्थव्यवस्था',
          tone: 'verified',
          body: 'खरीद प्रावधान, सहकारी अधिकार क्षेत्र और ग्रामीण ऋण पात्रता।',
        },
        {
          label: 'MSME एवं श्रमिक',
          tone: 'institutional',
          body: 'अनुपालन सीमा, संक्रमण अवधि और वैधानिक श्रम सुरक्षा।',
        },
        {
          label: 'संघवाद (केंद्र / राज्य)',
          tone: 'accent',
          body: 'सातवीं अनुसूची (संघ, राज्य, समवर्ती सूची) और राज्यों की नियम-निर्माण शक्तियाँ।',
        },
        {
          label: 'वित्तीय ज्ञापन एवं व्यय',
          tone: 'verified',
          body: 'भारत की संचित निधि से आवर्ती और अनावर्ती व्यय अनुमान।',
        },
        {
          label: 'संवैधानिक एवं विधिक आधार',
          tone: 'institutional',
          body: 'संबंधित अनुच्छेद, प्रत्यायोजित विधान और पूर्व अधिनियमों में संशोधन।',
        },
      ],
    },
    ml: {
      dir: 'ltr',
      lang: 'ml',
      title: '6-മേഖലാ ബിൽ ആഘാത മാട്രിക്സ് — ഓഫ്‌ലൈൻ ഗസറ്റ് വിശകലനം',
      citation: '[T] egazette.gov.in · sansad.in · prsindia.org',
      summary:
        'പാർലമെന്റ് ബില്ലുകളും സംസ്ഥാന ഗസറ്റുകളും ഓഫ്‌ലൈനായി വായിച്ച് ആറു മേഖലകളിലുമുള്ള സമതുലിത ആഘാതം മനസ്സിലാക്കാം.',
      tiles: [
        {
          label: 'കുടുംബങ്ങളും ഉപഭോക്താക്കളും',
          tone: 'accent',
          body: 'പൗരാവകാശങ്ങൾ, ഫീസ് പരിധികൾ, പരാതി പരിഹാര സമയക്രമം.',
        },
        {
          label: 'കർഷകരും ഗ്രാമീണ സമ്പദ്‌വ്യവസ്ഥയും',
          tone: 'verified',
          body: 'സംഭരണ വ്യവസ്ഥകൾ, സഹകരണ മേഖല, കാർഷിക വായ്പാ മാനദണ്ഡങ്ങൾ.',
        },
        {
          label: 'MSME-കളും തൊഴിലാളികളും',
          tone: 'institutional',
          body: 'നിയമപാലന പരിധികൾ, മാറ്റക്കാലാവധി, തൊഴിൽ സംരക്ഷണം.',
        },
        {
          label: 'ഫെഡറലിസം (കേന്ദ്രം / സംസ്ഥാനം)',
          tone: 'accent',
          body: 'ഏഴാം ഷെഡ്യൂൾ അധികാര വിഭജനവും സംസ്ഥാന ചട്ടനിർമ്മാണ അവകാശവും.',
        },
        {
          label: 'ധനകാര്യ മെമ്മോറാണ്ടം',
          tone: 'verified',
          body: 'ആവർത്തന-അനാവർത്തന ചെലവ് കണക്കുകളും ബജറ്റ് ബാധ്യതയും.',
        },
        {
          label: 'ഭരണഘടനാ അടിസ്ഥാനം',
          tone: 'institutional',
          body: 'ഭരണഘടനാ അനുച്ഛേദങ്ങൾ, ജുഡീഷ്യൽ പുനഃപരിശോധന, നിയമ ഭേദഗതികൾ.',
        },
      ],
    },
    ur: {
      dir: 'rtl',
      lang: 'ur',
      title: 'چھ شعبوں پر مشتمل بل اثرات کا جائزہ — آف لائن گزٹ تجزیہ کار',
      citation: '[T] egazette.gov.in · sansad.in · prsindia.org',
      summary:
        'کسی بھی پارلیمانی بل یا سرکاری گزٹ PDF کو آف لائن کھولیں اور دفعہ وار حوالوں کے ساتھ چھ اہم شعبوں پر متوازن اثرات دیکھیں۔',
      tiles: [
        {
          label: 'گھریلو صارفین',
          tone: 'accent',
          body: 'براہِ راست شہری حقوق، فیس کی حد اور شکایات کے ازالے کی مدت۔',
        },
        {
          label: 'کسان اور دیہی معیشت',
          tone: 'verified',
          body: 'خریداری کی شقیں، امدادی باہمی دائرہ کار اور زرعی قرض کی شرائط۔',
        },
        {
          label: 'چھوٹے کاروبار اور محنت کش',
          tone: 'institutional',
          body: 'قانونی تعمیل کی حد، عبوری مدت اور مزدوروں کا قانونی تحفظ۔',
        },
        {
          label: 'وفاقیت (مرکز / ریاستیں)',
          tone: 'accent',
          body: 'ساتویں شیڈول کے اختیارات اور ریاستی قانون سازی کا دائرہ۔',
        },
        {
          label: 'مالیاتی میمورنڈم',
          tone: 'verified',
          body: 'مجموعی فنڈ سے متوقع مستقل اور غیر مستقل اخراجات۔',
        },
        {
          label: 'آئینی اور قانونی بنیادیں',
          tone: 'institutional',
          body: 'متعلقہ آئینی دفعات، عدالتی نظرثانی اور سابقہ قوانین میں ترامیم۔',
        },
      ],
    },
  },
};
