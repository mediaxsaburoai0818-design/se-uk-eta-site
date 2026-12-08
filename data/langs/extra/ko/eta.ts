import { FACTS as F, type ExtraPage, type TopicKey } from "../../_schema";

// 追加トピック（ko・eta）2026-11-15 バッチ2。原本＝ルート（sv）の各ページ。事実と出典はルートのものだけ。
// 韓国＝ETA対象国（既存 ko.ts の通り）・EU外。EU市民向けの日付（2025-04-02）は「欧州への拡大」として紹介し、韓国の適用日は書かない（ルートに無い）。

const pages: Partial<Record<TopicKey, ExtraPage>> = {
  "who-needs-eta": {
    slug: "eta-pilyo-daesang",
    group: "eta",
    title: "UK ETA는 누가 필요한가: 대상 국적과 면제 대상 | 2026",
    description: "UK ETA가 필요한 사람과 면제되는 사람을 정리했습니다. 영국·아일랜드 국민, 체류 허가 보유자, 입국심사를 거치지 않는 환승객은 면제됩니다.",
    h1: "UK ETA는 누가 필요한가",
    lead: "UK ETA는 비자 면제 국가 국민이 관광, 출장, 단기 유학 등으로 영국에 짧게 머물 때 필요합니다. 영유아와 어린이를 포함해 여행자 한 사람마다 각자 ETA가 있어야 합니다.",
    card: "ETA를 받아야 하는 사람과 면제되는 사람, 한국 여권 소지자 포함",
    sections: [
      { h: "ETA가 필요한 사람", blocks: [
        "ETA는 비자 면제 국가 국민이 관광, 출장, 단기 유학 목적으로 영국을 짧게 방문할 때 필요합니다. 한국은 이 국가에 해당하므로 대한민국 국민도 ETA가 필요합니다.",
        { note: "영유아와 어린이를 포함해 여행자 한 사람마다 각자 ETA가 필요합니다." },
      ] },
      { h: "ETA가 면제되는 사람", blocks: [
        { ul: [
          "영국 및 아일랜드 국민(영국 또는 아일랜드 여권 소지자)",
          "영국에서 거주·취업·학업 허가를 받은 사람(예: 비자, settled/pre-settled status)",
          "British Overseas Territories Citizen 또는 British National (Overseas) 여권 소지자",
          "아일랜드에 거주하며 아일랜드, 건지(Guernsey), 저지(Jersey), 맨섬(Isle of Man)에서 출발하는 사람",
          "입국심사를 거치지 않고 공항 안에서 환승하는(airside) 여행자",
          "EU Settlement Scheme 신청 결과를 기다리고 있는 사람",
        ] },
      ] },
      { h: "알아 두실 점", blocks: [
        { ul: [
          "영국 또는 아일랜드 국적을 가진 사람은 ETA를 받을 수 없으며, 해당 국적의 서류로 여행합니다.",
          "국적이 비자 면제 대상이 아니라면 비자가 필요할 수 있습니다. GOV.UK의 공식 확인 도구 [Check if you need a UK visa](https://www.gov.uk/check-uk-visa)에서 확인하시기 바랍니다.",
          "영유아와 어린이도 각자 ETA가 필요합니다.",
        ] },
      ] },
    ],
    sources: [
      { label: "GOV.UK – When you do not need an ETA", url: "https://www.gov.uk/eta/when-not-need-eta" },
      { label: "GOV.UK – Check when you can get an ETA", url: "https://www.gov.uk/guidance/check-when-you-can-get-an-electronic-travel-authorisation-eta" },
      { label: "GOV.UK – Check if you need a UK visa", url: "https://www.gov.uk/check-uk-visa" },
    ],
  },

  "eta-vs-visa": {
    slug: "eta-wa-bija-chai",
    group: "eta",
    title: "UK ETA와 비자의 차이: 무엇이 다른가 | 2026",
    description: `UK ETA와 비자의 차이를 정리했습니다. ETA로는 관광·출장·단기 유학 목적으로 최대 ${F.staySixMonths}개월 머물 수 있지만, 취업이나 정착은 할 수 없습니다.`,
    h1: "UK ETA와 비자의 차이",
    lead: "UK ETA는 비자가 아니라 비자 면제 국가 국민을 위한 여행 허가입니다. 입국을 보장하지는 않으며, 입국 여부는 국경 당국이 결정합니다.",
    card: "ETA로 할 수 있는 일과 비자가 필요한 경우",
    sections: [
      { h: `ETA로 할 수 있는 일(최대 ${F.staySixMonths}개월)`, blocks: [
        { ul: [
          "관광, 가족·친구 방문",
          "출장(business)",
          "단기 유학(short-term study)",
          "입국심사를 통과하는 환승",
          "Permitted paid engagement, Creative Worker concession에 따른 최대 3개월간의 활동",
        ] },
      ] },
      { h: "ETA로 할 수 없는 일", blocks: [
        { ul: [
          `${F.staySixMonths}개월을 넘는 체류`,
          "영국 기업을 위한 유급·무급 근무 또는 자영업(위에 적은 예외 제외)",
          "공적 지원(public funds) 수급",
          "잦은 반복 방문으로 사실상 영국에 정착하는 것",
          "혼인 또는 시민 파트너십 등록(Marriage Visitor visa 필요)",
        ] },
      ] },
    ],
    sources: [
      { label: "GOV.UK – What you can and cannot do with an ETA", url: "https://www.gov.uk/eta/what-you-can-cannot-do" },
      { label: "GOV.UK – Electronic travel authorisation (ETA)", url: "https://www.gov.uk/eta" },
    ],
  },

  "standard-visitor-visa": {
    slug: "standard-visitor-bija",
    group: "eta",
    title: "영국 Standard Visitor 비자: ETA로 갈 수 없을 때 | 2026",
    description: "UK ETA가 거절되었거나(이의 신청 불가) 국적상 비자가 필요한 경우 Standard Visitor 비자를 신청합니다. GOV.UK 기준 비용, 소요 기간, 신청 절차.",
    h1: "영국 Standard Visitor 비자: ETA로 갈 수 없을 때",
    lead: "UK ETA가 거절되었거나(이의 신청 불가) 국적상 비자가 필요한 경우, 영국에 가려면 Standard Visitor 비자를 신청해야 합니다. 아래 내용은 GOV.UK를 기준으로 정리했습니다.",
    card: "비자 비용(£135부터), 소요 기간, 신청 단계",
    sections: [
      { h: "ETA 대신 비자가 필요한 사람", blocks: [
        { ul: [
          "국적상 영국 비자가 필요한 사람(ETA 대상이 아닌 사람)",
          "ETA 신청이 거절된 사람. 이 경우 ETA로는 영국에 입국할 수 없으며 비자가 필요합니다.",
          "어떤 비자가 필요한지는 GOV.UK의 확인 도구 [Check if you need a UK visa](https://www.gov.uk/check-uk-visa)에서 확인하실 수 있습니다.",
        ] },
      ] },
      { h: "비용(GOV.UK)", blocks: [
        { table: { head: ["비자", "비용"], rows: [
          ["Standard Visitor(최대 6개월)", "£135"],
          ["장기 비자 – 2년", "£506"],
          ["장기 비자 – 5년", "£903"],
          ["장기 비자 – 10년", "£1,128"],
          ["환승 비자", "£74.50"],
        ] } },
        "장기 비자는 여러 번 입국할 수 있지만, 1회 체류는 6개월로 제한됩니다. 금액은 GOV.UK 기준이며 변경될 수 있습니다.",
      ] },
      { h: "소요 기간, 유효기간, 체류 기간", blocks: [
        { ul: [
          "결과: 보통 비자 신청 센터 방문 후 3주 이내",
          "체류: 1회 방문당 최대 6개월",
          "신청 시기: 여행 3개월 전부터 가능",
        ] },
      ] },
      { h: "신청 방법(GOV.UK)", blocks: [
        { ul: [
          "1. 온라인으로 신청합니다(저장해 두었다가 나중에 마칠 수 있습니다).",
          "2. 비자 신청 센터 방문을 예약합니다.",
          "3. 센터를 방문해 신원을 확인하고 생체 정보(지문과 사진)를 등록한 뒤 서류를 제출합니다.",
          "4. 결과는 이메일로 받으며, 여권은 센터에서 돌려받습니다.",
        ] },
        "다음과 같은 정보를 준비하시기 바랍니다.",
        { ul: [
          "유효한 여권(체류 기간 내내 유효해야 함)",
          "여행 일정, 숙소, 예상 경비",
          "현재 주소와 거주 기간",
          "연 소득(해당하는 경우)과 고용주 정보(해당하는 경우)",
          "범죄 또는 출입국 관련 이력(있는 경우)",
          "영어나 웨일스어가 아닌 서류의 공인 번역본",
        ] },
        { note: "이 사이트는 독립적인 정보 제공 서비스이며 정부 사이트가 아닙니다. 정보와 비용은 변경될 수 있으니 신청 전에 반드시 GOV.UK의 공식 정보를 확인하시기 바랍니다." },
      ] },
    ],
    faq: [
      { q: "ETA 대신 Standard Visitor 비자가 필요한 경우는 언제입니까?", a: "국적상 영국 비자가 필요한 경우, 또는 ETA 신청이 거절된 경우입니다. ETA 거절 결정에는 이의 신청을 할 수 없으므로, 여행하려면 알맞은 비자를 신청해야 합니다." },
      { q: "Standard Visitor 비자 비용은 얼마입니까?", a: "GOV.UK에 따르면 최대 6개월 비자는 £135입니다. 장기 비자는 £506(2년), £903(5년), £1,128(10년)이며, 환승 비자는 £74.50입니다." },
      { q: "심사에는 얼마나 걸립니까?", a: "보통 비자 신청 센터 방문 후 3주 이내에 결과가 나옵니다." },
      { q: "영국에 얼마나 머물 수 있습니까?", a: "일반적으로 1회 방문당 최대 6개월입니다." },
    ],
    sources: [
      { label: "GOV.UK – Standard Visitor visa", url: "https://www.gov.uk/standard-visitor" },
      { label: "GOV.UK – Apply for a Standard Visitor visa", url: "https://www.gov.uk/standard-visitor/apply-standard-visitor-visa" },
      { label: "GOV.UK – Check if you need a UK visa", url: "https://www.gov.uk/check-uk-visa" },
    ],
  },

  "expiration": {
    slug: "eta-manryo",
    group: "eta",
    title: "UK ETA는 언제 만료되고, 언제 다시 신청하는가 | 2026",
    description: `UK ETA는 ${F.validYears}년이 지나거나 여권이 만료되면 함께 만료됩니다. 새 여권을 발급받았거나 이름 등 상황이 바뀐 경우에도 다시 신청해야 합니다.`,
    h1: "UK ETA 만료와 재신청 시기",
    lead: `UK ETA는 발급일로부터 ${F.validYears}년 동안, 또는 여권이 만료될 때까지 중 먼저 도래하는 날까지 유효합니다. 허가가 만료되었거나 새 여권을 발급받으면 다시 신청해야 합니다.`,
    card: "만료 규칙과 ETA를 다시 신청해야 하는 경우",
    sections: [
      { h: "유효기간 규칙 요약", blocks: [
        `유효기간에 대한 자세한 내용은 [UK ETA 유효기간](/ko/yuhyogigan/) 페이지에서 다룹니다. 요점은 다음과 같습니다(GOV.UK).`,
        { ul: [
          `발급일로부터 ${F.validYears}년간 유효`,
          "여권이 먼저 만료되면 그 시점에 함께 만료",
          "유효기간 중 영국에 여러 번 입국 가능",
          `1회 체류는 최대 ${F.staySixMonths}개월`,
          "ETA는 특정 여권 1개에 연결됨",
        ] },
      ] },
      { h: "언제 ETA를 다시 신청해야 합니까?", blocks: [
        "다음과 같은 경우에는 UK ETA를 새로 신청해야 합니다.",
        { ul: [
          `ETA 발급 후 ${F.validYears}년이 지났을 때`,
          "새 여권을 발급받았을 때",
          "이름이 바뀌었을 때",
          "ETA 자격에 영향을 주는 상황 변화가 있을 때",
        ] },
      ] },
      { h: "곧 만료되는 ETA로 여행할 수 있습니까?", blocks: [
        "UK ETA는 영국에 입국할 때 유효하면 됩니다. 체류 기간 내내 유효할 필요는 없으며, 중요한 것은 도착일에 유효한지입니다. 그래도 새 신청은 여유 있게 해 두시는 것이 좋습니다.",
      ] },
      { h: "만료일은 어떻게 확인합니까?", blocks: [
        "GOV.UK에 따르면 gov.uk/eta(Check your ETA)에서 온라인으로 확인할 수 있으며, ETA 보유 여부와 만료일이 표시됩니다. [UK ETA 상태 확인 방법](/ko/sangtae-hwagin/)도 참고하시기 바랍니다.",
      ] },
      { h: "ETA 유효기간 중에 여권을 바꾸면 어떻게 됩니까?", blocks: [
        `ETA는 특정 여권 1개에 연결됩니다. 새 여권을 발급받으면(예: 기존 여권 만료, 이름 변경) ETA를 새로 신청하고 수수료 ${F.fee}을 다시 내야 합니다. 기존 ETA는 효력을 잃습니다.`,
        { note: `팁: 신청 처리에 필요한 시간을 고려해, UK ETA는 여행 예정일보다 최소 ${F.decisionDays} 영업일 전에 신청하시기 바랍니다.` },
      ] },
    ],
    sources: [
      { label: "GOV.UK – Apply for an electronic travel authorisation (ETA)", url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta" },
      { label: "GOV.UK – Electronic travel authorisation (ETA)", url: "https://www.gov.uk/eta" },
    ],
  },

  "children-family": {
    slug: "adong-gajok",
    group: "eta",
    title: "아동·가족의 UK ETA: 영유아도 각자 필요합니다 | 2026",
    description: "영유아와 어린이도 각자 UK ETA가 필요합니다. 본인의 여권과 얼굴 사진이 있으면 다른 사람을 대신해 신청할 수 있습니다.",
    h1: "아동과 가족의 UK ETA",
    lead: "영유아와 어린이를 포함해 여행자 한 사람마다 각자 UK ETA가 필요합니다. 다른 사람을 대신해 신청할 수도 있습니다.",
    card: "가족 한 사람마다 ETA가 필요하며, 대신 신청하는 방법",
    sections: [
      { h: "가족 신청", blocks: [
        { ul: [
          "어린이와 영유아를 포함해 여행자마다 각자 ETA가 필요합니다",
          "다른 사람을 대신해 신청할 수 있습니다. 본인이 함께 있으면 앱으로, 그렇지 않으면 온라인으로 신청합니다(여권과 얼굴 사진 필요)",
          "France-UK school trip travel information form에 이름이 올라 있는 어린이는 ETA가 필요하지 않습니다",
        ] },
      ] },
    ],
    sources: [
      { label: "GOV.UK – Apply for an ETA", url: "https://www.gov.uk/eta/apply" },
      { label: "GOV.UK – When you do not need an ETA", url: "https://www.gov.uk/eta/when-not-need-eta" },
    ],
  },

  "eta-refused": {
    slug: "eta-geobu",
    group: "eta",
    title: "UK ETA가 거절되었다면: 대처 방법과 대안 | 2026",
    description: "UK ETA 거절 결정에는 이의 신청을 할 수 없습니다. 영국에 가려면 비자를 신청해야 합니다. 거절 후의 선택지를 정리했습니다.",
    h1: "UK ETA가 거절되었을 때",
    lead: "UK ETA 신청이 거절되면 그 결정에 이의 신청(appeal)을 할 수 없습니다. 그래도 영국에 가려면 비자를 신청해야 합니다.",
    card: "이의 신청 불가, 다음 단계는 알맞은 비자",
    sections: [
      { h: "거절된 뒤 해야 할 일", blocks: [
        { ul: [
          "ETA 거절에 대한 이의 신청 절차는 없습니다",
          "영국에 가려면 목적에 맞는 비자를 신청해야 합니다",
          "여행 목적에 맞는 비자는 GOV.UK에서 확인하시기 바랍니다",
        ] },
      ] },
      { h: "다음 단계: Standard Visitor 비자", blocks: [
        "ETA가 거절된 뒤 영국에 갈 수 있는 방법은 비자뿐입니다. 비용(£135), 소요 기간, 신청 절차는 [영국 Standard Visitor 비자 안내](/ko/standard-visitor-bija/)에서 확인하시기 바랍니다.",
      ] },
    ],
    sources: [
      { label: "GOV.UK – Electronic travel authorisation (ETA)", url: "https://www.gov.uk/eta" },
      { label: "Home Office – ETA factsheet (2026년 4월)", url: "https://homeofficemedia.blog.gov.uk/electronic-travel-authorisation-eta-factsheet-april-2026/" },
    ],
  },

  "common-mistakes": {
    slug: "heunhan-silsu",
    group: "eta",
    title: "UK ETA 신청에서 흔한 실수와 공식 앱 | 2026",
    description: "UK ETA 신청에서 흔한 실수: 여권 정보 불일치, 사진 요건, 결제, 가짜 사이트. 공식 UK ETA 앱을 사용하시기 바랍니다.",
    h1: "흔한 실수와 UK ETA 앱",
    lead: "문제의 상당수는 여권과 일치하지 않는 입력 정보에서 생깁니다. 반드시 공식 앱 「UK ETA」를 사용하고, 제출 전에 입력 내용을 확인하시기 바랍니다.",
    card: "여권 정보, 사진, 결제, 사기 사이트: 피해야 할 실수",
    sections: [
      { h: "피해야 할 실수", blocks: [
        { ul: [
          "입력 정보는 여권과 정확히 일치해야 합니다. 다르면 지연되거나 거절될 수 있습니다",
          "필요한 사진: 얼굴과 여권의 모든 면을 선명하고 정확하게",
          `결제(${F.fee}): Apple Pay, Google Pay 또는 카드(Amex, JCB, Mastercard, Visa). 3D Secure 인증이 필요할 수 있습니다`,
          "칩을 읽으려면 전자여권(ePassport 표시)이 필요합니다",
          "정부를 사칭해 더 높은 수수료를 받는 가짜 사이트에 주의하시고, GOV.UK만 이용하시기 바랍니다",
        ] },
      ] },
    ],
    sources: [
      { label: "GOV.UK – Using the UK ETA app", url: "https://www.gov.uk/guidance/using-the-uk-eta-app" },
      { label: "GOV.UK – Apply for an ETA", url: "https://www.gov.uk/eta/apply" },
    ],
  },

  "official-gov-uk": {
    slug: "gongsik-gov-uk",
    group: "eta",
    title: "UK ETA 공식 GOV.UK 사이트: 가짜 사이트 구별법 | 2026",
    description: "UK ETA는 GOV.UK가 유일한 공식 신청처입니다. 가짜 사이트를 알아보고 추가 수수료를 받는 사기를 피하는 방법을 정리했습니다.",
    h1: "UK ETA 공식 신청 사이트 GOV.UK",
    lead: "UK ETA는 영국 정부의 공식 웹사이트나 공식 모바일 앱에서 신청할 수 있습니다.",
    card: "공식 주소, 가짜 사이트의 경고 신호, 공식 앱",
    sections: [
      { h: "공식 웹 주소", blocks: [
        "UK ETA 공식 페이지: [www.gov.uk/eta](https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta). .gov.uk 도메인은 영국 정부의 공식 사이트임을 뜻합니다.",
      ] },
      { h: "공식 사이트를 알아보는 방법", blocks: [
        { ul: [
          "주소에 gov.uk(영국 정부 도메인)가 들어 있습니다",
          "Home Office가 운영합니다",
          `수수료가 정확히 ${F.fee}입니다`,
          "GOV.UK 특유의 흑백 디자인입니다",
          "「빠른 처리」 명목의 요금을 받지 않습니다",
        ] },
      ] },
      { h: "가짜 사이트를 알아보는 방법", blocks: [
        { note: "경고 신호: 주소에 gov.uk가 없음 · 수수료가 " + F.fee + "보다 눈에 띄게 높음 · 「승인 보장」을 약속함 · 「빠른 처리」를 제안함 · 공격적인 광고나 끈질긴 팝업 · GOV.UK 로고가 없음." },
      ] },
      { h: "공식 모바일 앱", blocks: [
        "UK ETA는 공식 모바일 앱 「UK ETA」에서도 신청할 수 있습니다.",
        { ul: [
          "iOS: App Store에서 「UK ETA」 검색(제공: Home Office)",
          "Android: Google Play에서 「UK ETA」 검색(제공: Home Office)",
        ] },
      ] },
      { h: "그 밖의 유용한 정부 페이지", blocks: [
        { ul: [
          "[gov.uk/check-uk-visa](https://www.gov.uk/check-uk-visa) – 영국 비자 필요 여부 확인",
          "[gov.uk/standard-visitor](https://www.gov.uk/standard-visitor) – 방문 비자 안내",
        ] },
      ] },
    ],
    sources: [
      { label: "GOV.UK – Apply for an electronic travel authorisation (ETA)", url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta" },
      { label: "GOV.UK – Check if you need a UK visa", url: "https://www.gov.uk/check-uk-visa" },
      { label: "GOV.UK – Standard Visitor visa", url: "https://www.gov.uk/standard-visitor" },
    ],
  },

  "mobile-app": {
    slug: "eta-aep",
    group: "eta",
    title: "UK ETA 공식 앱: 휴대폰으로 신청하기 | iOS·Android 2026",
    description: "공식 UK ETA 앱을 이용하면 휴대폰에서 바로 신청할 수 있습니다. 앱 설치 방법, 준비물(여권과 얼굴 사진), 신청 절차를 정리했습니다.",
    h1: "UK ETA 모바일 앱",
    lead: "영국 정부는 스마트폰에서 바로 신청할 수 있는 공식 모바일 앱 「UK ETA」를 제공합니다.",
    card: "설치, 지원 기기, NFC 여권 스캔, 신청 단계",
    sections: [
      { h: "UK ETA 앱 소개", blocks: [
        "UK ETA 앱은 전자 여행 허가를 신청하기 위한 Home Office의 공식 도구입니다. NFC로 여권을 스캔해 정보를 자동으로 입력할 수 있어 권장되는 신청 방법입니다.",
      ] },
      { h: "지원 환경", blocks: [
        { ul: [
          "iOS(App Store) – Apple 기기(iPhone)용. iOS 16 이상이 필요합니다.",
          "Android(Google Play) – Android 기기용. Android 12 이상과 NFC가 필요합니다.",
        ] },
        "「UK ETA」라는 이름으로 검색하시기 바랍니다. 제공: Home Office.",
      ] },
      { h: "앱의 기능", blocks: [
        { ul: [
          "새 UK ETA 신청",
          "전자여권 스캔(NFC + OCR)",
          "본인 확인용 얼굴 사진(셀피) 촬영",
          "기존 신청의 상태 확인",
          "카드, Apple Pay, Google Pay 결제",
          "상태가 바뀌면 푸시 알림",
        ] },
      ] },
      { h: "앱으로 신청하는 방법", blocks: [
        { ul: [
          "1. App Store 또는 Google Play에서 「UK ETA」 앱을 내려받습니다",
          "2. 계정을 만듭니다(이메일 주소와 비밀번호)",
          "3. 전자여권을 스캔합니다(휴대폰을 여권에 댑니다)",
          "4. 얼굴 사진(셀피)을 촬영합니다",
          "5. 신청서 질문에 답합니다",
          `6. ${F.fee}을 결제합니다`,
          "7. 신청서를 제출하고 결과를 기다립니다",
        ] },
      ] },
      { h: "여권 스캔(NFC)", blocks: [
        "앱은 NFC(Near Field Communication) 기술로 여권의 전자 칩에서 정보를 읽습니다. 여권은 다음과 같이 스캔합니다.",
        { ul: [
          "여권의 사진이 있는 면을 펼칩니다",
          "휴대폰 뒷면을 펼친 여권에 댑니다",
          "5~10초 동안 움직이지 않습니다",
          "앱에서 정보를 읽었다는 확인이 나올 때까지 기다립니다",
        ] },
      ] },
      { h: "모바일 앱의 장점", blocks: [
        { ul: [
          "NFC 여권 스캔으로 정보가 자동 입력됩니다",
          "웹사이트보다 빠르게 신청할 수 있습니다",
          "신청 상태를 푸시 알림으로 받습니다",
          "생체 인증 보안(Face ID / Touch ID)",
        ] },
        { note: "주의: 반드시 공식 앱을 내려받으시기 바랍니다. 앱 스토어에서 제공자가 「Home Office」인지 확인하십시오. 가짜 앱은 개인정보를 빼돌릴 수 있습니다." },
      ] },
    ],
    sources: [
      { label: "GOV.UK – Apply for an electronic travel authorisation (ETA)", url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta" },
    ],
  },

  "photo-requirements": {
    slug: "eta-sajin-gyujeong",
    group: "eta",
    title: "영국 ETA 사진 규정: 크기·배경·파일 형식 정리 (GOV.UK 기준) | 2026",
    description: "영국 ETA 사진은 컬러 JPG, 600×750픽셀 이상, 50KB~6MB, 밝은 단색 배경이 기준입니다. 필터 보정은 안 됩니다. 규정에 맞지 않으면 심사가 지연되거나 거절될 수 있습니다.",
    h1: "영국 ETA 사진 규정",
    lead: "UK ETA를 신청할 때는 신청자 얼굴의 디지털 사진이 반드시 필요합니다. GOV.UK 기준으로 사진은 컬러이고 초점이 맞아야 하며, 600×750픽셀 이상, 50KB~6MB의 JPG 파일로, 밝은 색의 단색 배경에서 찍어야 합니다. 사진이 규정에 맞지 않으면 신청이 지연되거나 거절될 수 있습니다.",
    card: "크기·파일 형식·배경·안경·아동 사진까지, 공식 사진 규정 정리",
    sections: [
      { h: "신청할 때 필요한 사진", blocks: [
        "GOV.UK에 따르면 신청에는 두 가지 사진이 필요합니다. 여행에 사용할 여권 사진과 신청자 얼굴 사진입니다. 이 페이지에서는 얼굴 사진을 다룹니다.",
        { ul: [
          "UK ETA 앱에서는 휴대전화 카메라로 여권을 스캔하고 얼굴 사진을 찍습니다.",
          "온라인으로 신청할 때는 얼굴 사진을 업로드합니다. 이때 GOV.UK의 얼굴 디지털 사진 규정을 따라야 합니다.",
          "함께 있지 않은 사람을 대신해 신청할 때는 온라인으로 신청해야 하며, 그 사람의 여권 사진과 얼굴 사진이 필요합니다.",
        ] },
        { note: "GOV.UK: 신청자 얼굴 사진이 규정에 맞지 않으면 신청이 지연되거나 거절될 수 있습니다. 거절되면 다시 신청하고 수수료(£20)를 다시 내야 하며, 환불은 되지 않습니다." },
        "앱 사용 방법은 [UK ETA 앱 안내](/ko/eta-aep/), 신청 절차 전체는 [UK ETA 신청 방법](/ko/sinceong-bangbeop/)에서 확인하실 수 있습니다.",
      ] },
      { h: "파일 형식과 크기", blocks: [
        { table: { head: ["항목", "GOV.UK 규정"], rows: [
          ["크기", "가로 600픽셀 이상, 세로 750픽셀 이상"],
          ["파일 용량", "50KB 이상, 6MB 이하"],
          ["파일 형식", "JPG 또는 JPEG"],
          ["방향", "세로 방향. 좌우 반전·상하 반전 불가"],
          ["색상과 화질", "컬러, 선명하고 초점이 맞을 것, 밝은 실내에서 촬영"],
          ["보정", "소프트웨어 등으로 수정하지 않을 것(예: 필터 사용 불가)"],
        ] } },
        "GOV.UK는 휴대전화나 태블릿으로 찍은 사진도 사용할 수 있다고 안내합니다. 인쇄용 사진이 아니라 디지털 사진이므로, 밀리미터 단위의 사진 크기는 정해져 있지 않습니다.",
      ] },
      { h: "사진에 담겨야 하는 것", blocks: [
        { ul: [
          "머리, 어깨, 상반신",
          "밝은 색의 단색 배경으로, 본인과 뚜렷하게 구분될 것",
          "다른 사람이나 물건이 찍혀 있지 않을 것",
          "얼굴이 잘 보이고, 카메라를 정면으로 바라볼 것",
          "입을 다문 무표정, 눈을 뜨고 있어 눈이 보일 것",
          "머리카락이 눈을 가리지 않고, 얼굴이나 뒤쪽에 그림자가 없으며, 적목 현상이 없을 것",
          "종교적·의료적 이유가 아니면 모자 등 머리를 가리는 것을 쓰지 않을 것",
          "어깨와 상반신이 옷으로 가려져 있을 것",
        ] },
        "사진은 서류가 아니라 본인을 찍은 것이어야 합니다. 다른 사진을 스캔하거나 다시 찍은 사진은 사용할 수 없고, 여권이나 신분증에 들어간 사진과 같은 사진도 사용할 수 없습니다.",
        "GOV.UK는 다른 사람에게 사진을 찍어 달라고 하면 사진이 반려될 가능성을 줄이는 데 도움이 된다고 안내합니다.",
      ] },
      { h: "안경", blocks: [
        "꼭 필요한 경우가 아니면 안경을 쓰지 않습니다. 써야 한다면 선글라스나 색이 들어간 안경은 안 되며, 안경테나 빛 반사, 그림자가 눈을 가리지 않아야 합니다.",
      ] },
      { h: "영유아·어린이 사진", blocks: [
        "영유아를 포함해 어린이도 각자 ETA가 필요하므로, 얼굴 사진도 한 사람씩 따로 준비해야 합니다. 가족 신청은 [아동·가족의 UK ETA](/ko/adong-gajok/)를 참고하시기 바랍니다.",
        { ul: [
          "사진에는 아이 혼자만 찍혀야 합니다. 아기가 장난감을 들거나 공갈젖꼭지를 물고 있으면 안 됩니다.",
          "6세 미만은 카메라를 정면으로 보지 않아도 되고, 무표정이 아니어도 됩니다.",
          "1세 미만은 눈을 뜨고 있지 않아도 됩니다. 손으로 머리를 받쳐도 되지만 손이 사진에 보이면 안 됩니다.",
          "1세 미만은 밝은 색의 단색 시트 위에 눕히고 위에서 촬영합니다.",
        ] },
      ] },
    ],
    faq: [
      { q: "여권 사진을 영국 ETA 사진으로 써도 되나요?", a: "안 됩니다. GOV.UK는 여권이나 신분증에 들어간 사진과 같은 사진, 다른 사진을 스캔하거나 다시 찍은 사진은 사용할 수 없다고 안내합니다. 새로 찍은 사진을 사용하시기 바랍니다." },
      { q: "휴대전화로 찍은 사진도 되나요?", a: "됩니다. GOV.UK는 휴대전화나 태블릿으로 찍은 사진도 사용할 수 있다고 안내합니다. UK ETA 앱에서는 신청 중에 휴대전화 카메라로 직접 찍습니다." },
      { q: "배경은 꼭 흰색이어야 하나요?", a: "GOV.UK의 기준은 본인과 뚜렷하게 구분되는 밝은 색의 단색 배경입니다. 순백색이어야 한다는 규정은 없습니다." },
      { q: "사진이 규정에 맞지 않으면 어떻게 되나요?", a: "GOV.UK에 따르면 신청이 지연되거나 거절될 수 있습니다. 거절되면 다시 신청해야 하며, 수수료는 환불되지 않습니다." },
    ],
    sources: [
      { label: "GOV.UK – Apply for an ETA", url: "https://www.gov.uk/eta/apply" },
      { label: "GOV.UK – Take a photo of your face for a visa application or permission", url: "https://www.gov.uk/guidance/how-to-take-a-photo-for-a-visa-application-or-permission" },
    ],
    checked: "2026-12-08",
  },

  "northern-ireland-ireland": {
    slug: "bukaillaendeu-aillaendeu",
    group: "eta",
    title: "북아일랜드도 UK ETA가 필요합니다: 아일랜드 여행과 ETA 정리 | 2026",
    description: "북아일랜드는 영국의 일부이므로 UK ETA 규정이 적용됩니다. 아일랜드는 별개의 나라로 입국 규정이 따로 있습니다. 아일랜드 거주자 면제 조건도 정리했습니다.",
    h1: "북아일랜드·아일랜드와 UK ETA",
    lead: "북아일랜드는 영국의 일부입니다. 영국 내무부(Home Office)는 아일랜드와 북아일랜드 사이의 육로 국경에 출입국 심사가 없더라도, 북아일랜드에 들어가는 모든 사람은 영국 이민 규정에 따라야 하며 필요한 경우 ETA를 받아야 한다고 밝히고 있습니다. 반면 아일랜드 공화국은 별개의 나라로, UK ETA가 아니라 아일랜드의 입국 규정이 적용됩니다.",
    card: "더블린에서 벨파스트로 갈 때, 아일랜드 거주자, Common Travel Area",
    sections: [
      { h: "아일랜드에 가는데 UK ETA가 필요한가요?", blocks: [
        "UK ETA는 영국(북아일랜드 포함), 저지, 건지, 맨섬으로 여행하기 위한 허가입니다. 아일랜드 공화국은 영국과 별개의 나라(EU 회원국)로, 자체 입국 규정이 있습니다. 아일랜드 입국에 UK ETA가 필요하다거나 UK ETA로 아일랜드에 입국할 수 있다고 밝힌 공식 자료는 없습니다. 아일랜드 입국 요건은 [아일랜드 이민국(Irish Immigration Service)](https://www.irishimmigration.ie/)에서 확인하시기 바랍니다.",
        "반대로 북아일랜드(벨파스트 등)는 영국에 속하므로, 한국 여권 소지자처럼 ETA 대상 국적이라면 북아일랜드에 갈 때도 ETA 규정이 그대로 적용됩니다.",
      ] },
      { h: "상황별 정리", blocks: [
        { table: { head: ["상황", "UK ETA"], rows: [
          ["아일랜드 또는 영국 국민(이중국적 포함)", "필요 없음. 이중국적자는 ETA를 받을 수 없음"],
          ["아일랜드에 합법적으로 거주하는 ETA 대상 국적자가 아일랜드·저지·건지·맨섬에서 영국으로 이동", "필요 없음. 단, 아일랜드 거주를 증명하는 아일랜드 서류 지참(16세 이상)"],
          ["아일랜드 여행 후 북아일랜드나 그레이트브리튼으로 이동", "국적상 ETA가 필요하다면 필요"],
          ["아일랜드 거주자가 Common Travel Area 밖에서 영국으로 입국(항공편 등)", "국적상 ETA가 필요하다면 필요"],
          ["영국 비자가 필요한 국적", "ETA가 아니라 영국 비자(또는 British-Irish Visa Scheme 비자)가 필요"],
        ] } },
      ] },
      { h: "국경 심사가 없어도 ETA는 필요합니다", blocks: [
        "영국, 아일랜드, 저지, 건지, 맨섬은 공동 여행 구역(Common Travel Area, CTA)을 이루고 있습니다. GOV.UK는 아일랜드와 북아일랜드 사이의 육로 국경에서는 출입국 심사를 받는 일이 없다고 안내합니다.",
        "이는 심사가 있느냐의 문제이지, 입국 허가가 필요하냐의 문제가 아닙니다. 영국 내무부는 ETA 팩트시트(2026년 4월)에서, 북아일랜드에 들어가는 사람을 포함해 영국에 도착하는 모든 사람은 영국 이민 규정에 따라 입국해야 하며 필요한 경우 ETA를 받아야 한다고 밝히고 있습니다.",
        "GOV.UK의 ETA 안내 페이지에는 북아일랜드가 따로 언급되어 있지 않습니다. ETA는 영국, 저지, 건지, 맨섬으로 여행하기 위한 허가로 설명되어 있으며, 북아일랜드는 영국의 일부입니다.",
      ] },
      { h: "아일랜드에 거주하는 경우", blocks: [
        "GOV.UK: 원래 ETA가 필요한 국적이라도 아일랜드에 거주하면서 아일랜드, 건지, 저지, 맨섬에서 영국으로 들어가는 경우에는 ETA가 필요하지 않습니다. 16세 이상은 다음 서류 중 하나를 지참해야 합니다.",
        { ul: [
          "아일랜드 운전면허증(Irish driving licence) 또는 연습면허(Irish learner permit)",
          "Medical card 또는 GP visit card",
          "유럽 건강보험카드(European Health Insurance Card)",
          "아일랜드 체류허가(Irish Residence Permit) 또는 영주 증명서(Permanent Residence Certificate)",
          "National Age Card 또는 외교관 신분증(diplomatic identity card)",
        ] },
        "서류는 아일랜드 정부가 발급한 원본이어야 하며, 여행 시점에 유효해야 합니다. 16세 미만은 아일랜드 거주 증명이 필요하지 않습니다.",
        "이 면제는 CTA 안에서 이동할 때만 적용됩니다. 내무부 지침에 따르면 아일랜드에 거주하는 비자 면제 국적자라도 CTA 밖에서 영국으로 갈 때(예: 파리에서 런던으로 가는 항공편)는 ETA를 받아야 합니다.",
        "영국 비자가 필요한 국적이라면 아일랜드에 거주하더라도 달라지지 않으며, 영국에 가기 전에 비자를 받아야 합니다. 아일랜드가 발급한 비자는 영국에서 유효하지 않습니다. 다만 British-Irish Visa Scheme(BIVS, 영국·아일랜드 비자 제도)에 따라 발급된 비자는 예외입니다.",
      ] },
      { h: "아일랜드 국민", blocks: [
        "아일랜드 국민은 ETA가 필요하지 않습니다. GOV.UK는 아일랜드(또는 영국) 국적을 가진 이중국적자는 ETA를 받을 수 없으며, 아일랜드 또는 영국 여권으로 여행해야 한다고 덧붙이고 있습니다. CTA에 따라 아일랜드 국민은 영국에서, 영국 국민은 아일랜드에서 거주·취업·학업을 할 수 있습니다.",
        "아일랜드 정부(외무부, Department of Foreign Affairs)는 아일랜드·영국 국민이 CTA 안에서 이동할 때 여권을 지참할 의무는 없지만, 항공사는 탑승 시 여권을 요구하는 경우가 많다고 안내합니다.",
      ] },
      { h: "영국에서 아일랜드로 이동하는 경우", blocks: [
        "UK ETA는 영국과 왕실령(저지, 건지, 맨섬)으로 여행하기 위한 허가입니다. 아일랜드에는 별도의 출입국 규정이 있습니다. 아일랜드 외무부는 EEA 이외 국적자는 유효한 여행 서류를 소지하고, 필요한 경우 아일랜드 입국 비자나 통과 비자를 갖춰야 한다고 안내합니다. 출발 전에 [아일랜드 이민국](https://www.irishimmigration.ie/)에서 확인하시기 바랍니다.",
      ] },
      { h: "공식 자료에 명시되지 않은 부분", blocks: [
        { note: "GOV.UK는 아일랜드에서 육로로 북아일랜드에 들어가는 여행자에게 어떤 확인이 이루어지는지(또는 이루어지지 않는지)는 설명하지 않습니다. 분명히 밝히고 있는 것은 ETA가 필요하다는 규정 자체는 그대로 적용된다는 점입니다. 이 페이지에 해당하지 않는 상황이라면 GOV.UK의 ETA 문의 웹채팅이나 [Check if you need a UK visa](https://www.gov.uk/check-uk-visa) 도구를 이용하시기 바랍니다." },
        "ETA가 필요한 사람과 면제 대상은 [UK ETA는 누가 필요한가](/ko/eta-pilyo-daesang/)에서도 정리하고 있습니다.",
      ] },
    ],
    faq: [
      { q: "더블린에서 벨파스트로 차로 갈 때도 ETA가 필요한가요?", a: "ETA가 필요한 국적이고 아일랜드에 거주하지 않는다면 필요합니다. 육로 국경에 출입국 심사는 없지만, 영국 내무부는 북아일랜드에 들어가는 모든 사람이 영국 이민 규정에 따라야 하며 필요한 경우 ETA를 받아야 한다고 밝히고 있습니다." },
      { q: "아일랜드에 살고 있습니다. UK ETA가 필요한가요?", a: "아일랜드에 합법적으로 거주하고, 아일랜드 체류허가(Irish Residence Permit)나 아일랜드 운전면허증 같은 아일랜드 정부 발급 서류 원본을 지참한다면(16세 이상), 아일랜드·저지·건지·맨섬에서 영국으로 갈 때는 필요하지 않습니다. Common Travel Area 밖에서 영국으로 갈 때는 ETA가 필요합니다." },
      { q: "아일랜드에 가려면 UK ETA가 필요한가요?", a: "그렇게 밝힌 공식 자료는 없습니다. UK ETA는 영국, 저지, 건지, 맨섬을 위한 허가이며, 아일랜드 입국은 아일랜드 규정을 따릅니다. 아일랜드 이민국(Irish Immigration Service)에서 확인하시기 바랍니다." },
      { q: "아일랜드 국민도 UK ETA가 필요한가요?", a: "필요하지 않습니다. 아일랜드 국적과 다른 국적을 함께 가진 경우 GOV.UK는 ETA를 받을 수 없다고 안내하므로, 유효한 아일랜드 여권으로 여행하시기 바랍니다." },
    ],
    sources: [
      { label: "GOV.UK – When you do not need an ETA (아일랜드 거주자 포함)", url: "https://www.gov.uk/eta/when-not-need-eta" },
      { label: "Home Office – ETA factsheet (2026년 4월, 북아일랜드)", url: "https://homeofficemedia.blog.gov.uk/electronic-travel-authorisation-eta-factsheet-april-2026/" },
      { label: "GOV.UK – Travelling to the UK from Ireland, Isle of Man, Guernsey or Jersey", url: "https://www.gov.uk/guidance/travelling-between-the-uk-and-ireland-isle-of-man-guernsey-or-jersey" },
      { label: "GOV.UK – ETA: Irish resident exemption (caseworker guidance)", url: "https://www.gov.uk/government/publications/electronic-travel-authorisation-irish-resident-exemption-caseworker-guidance" },
      { label: "아일랜드 정부(외무부) – Brexit and You: Northern Ireland", url: "https://www.gov.ie/en/department-of-foreign-affairs/publications/brexit-and-you-northern-ireland/" },
      { label: "아일랜드 정부(외무부) – Brexit: Frequently Raised Topics", url: "https://www.gov.ie/en/department-of-foreign-affairs/publications/brexit-frequently-raised-topics/" },
      { label: "Irish Immigration Service(아일랜드 이민국)", url: "https://www.irishimmigration.ie/" },
    ],
    checked: "2026-12-08",
  },

  "transit": {
    slug: "hwanseung-transit",
    group: "eta",
    title: "영국 경유·환승 시 UK ETA가 필요한가 | 2026",
    description: "영국 공항 환승 시 UK ETA가 필요한지 정리했습니다. 입국심사를 통과하면(landside) 필요하고, 통과하지 않고 갈아타면(airside) 필요하지 않습니다.",
    h1: "영국 환승 시 UK ETA가 필요합니까?",
    lead: "환승할 때 UK ETA가 필요한 것은 다음 여정 전에 영국 공항의 입국심사를 통과하는 경우(landside)뿐입니다. 입국심사를 거치지 않고 비행기를 갈아타는 경우(airside)에는 ETA가 필요하지 않습니다. 확실하지 않으면 항공사에 문의하시기 바랍니다.",
    card: "airside와 landside: 환승 시 ETA가 필요한 경우",
    sections: [
      { h: "환승 규칙", blocks: [
        "ETA 대상 국적자는 영국 공항에서 입국심사를 통과하는 환승(landside transit)이라면 UK ETA가 필요하며, 한국 여권 소지자도 마찬가지입니다. 유럽 국가(EU) 국민에게는 2025년 4월 2일부터 이 요건이 적용되었습니다. 입국심사를 거치지 않는 환승(airside transit)에는 ETA가 필요하지 않습니다. 확실하지 않으면 항공사에 문의하시기 바랍니다.",
        { ul: [
          "Landside 환승(입국심사 통과): ETA 필요",
          "Airside 환승(여권 심사 없음): ETA 불필요",
          "공식 factsheet에 따르면 히드로(Heathrow) 또는 맨체스터(Manchester)를 경유하면서 영국 여권 심사를 통과하지 않는 여행자는 현재 ETA가 필요하지 않습니다",
          "환승 유형은 항상 항공사에 확인하시기 바랍니다",
        ] },
      ] },
      { h: "환승 유형", blocks: [
        { table: { head: ["유형", "내용", "ETA 필요 여부"], rows: [
          ["Airside 환승(공항 내)", "입국심사를 통과하지 않고 공항 안에서 갈아탑니다. 입국심사를 통과해야 하는지 확실하지 않으면 항공사에 문의하시기 바랍니다.", "불필요"],
          ["Landside 환승", "다음 여정 전에 입국심사를 통과합니다. 예를 들어 수하물을 찾거나 호텔에서 묵는 경우이며, 이때는 정식으로 영국에 입국하게 됩니다.", "필요"],
        ] } },
        "영국 공항에서 입국심사를 통과한다면 환승 시간이 아무리 짧아도 UK ETA가 필요합니다. 입국심사를 거치지 않고 갈아타는 경우(airside)에는 ETA가 필요하지 않습니다.",
      ] },
      { h: "환승 시 ETA 요건의 예외", blocks: [
        "환승 시 ETA 요건에는 예외가 많지 않습니다.",
        { ul: [
          "아일랜드 국민(공동 여행 구역, CTA)",
          "유효한 영국 비자 소지자",
          "영국 영주 자격 보유자(settled/pre-settled status)",
        ] },
      ] },
      { h: "환승 때 ETA 없이 가려면", blocks: [
        "UK ETA를 신청하고 싶지 않다면 영국을 거치지 않는 경로를 선택할 수 있습니다. 예를 들면 다음과 같습니다.",
        { ul: [
          "목적지 직항편",
          "EU 국가에서 환승(암스테르담, 프랑크푸르트, 파리)",
          "더블린에서 환승(아일랜드 – ETA 불필요)",
        ] },
        { note: `팁: 런던에서 환승하는 항공편이라면 출발 최소 ${F.decisionDays} 영업일 전에 UK ETA를 신청하시기 바랍니다. ETA가 없으면 탑승을 거부당할 수 있습니다.` },
      ] },
    ],
    sources: [
      { label: "GOV.UK – Electronic travel authorisation (ETA)", url: "https://www.gov.uk/eta" },
      { label: "Home Office – ETA factsheet (2026년 4월)", url: "https://homeofficemedia.blog.gov.uk/electronic-travel-authorisation-eta-factsheet-april-2026/" },
    ],
  },

  "eta-news": {
    slug: "eta-sosik",
    group: "eta",
    title: `UK ETA 소식 2026: 수수료 ${F.fee}, 전면 시행 등 주요 변경`,
    description: `UK ETA 최신 소식: 2026년 4월 8일 수수료 ${F.fee} 인상, 2026년 2월 25일부터 전면 시행, 2025년 4월 2일 유럽 국민으로 대상 확대.`,
    h1: "UK ETA와 영국 여행 관련 소식",
    lead: `최근 변경 사항 요약: UK ETA 수수료는 2026년 4월 8일부터 ${F.fee}이며, 2026년 2월 25일부터 전면 시행되고 있고, 2025년 4월 2일부터는 EU 국민도 대상이 되었습니다. GOV.UK와 Home Office 자료를 기준으로 정리했습니다.`,
    card: `수수료 ${F.fee} 인상, 전면 시행 등 최근 변경 사항`,
    sections: [
      { h: `2026년 4월 8일: UK ETA 수수료 ${F.fee} 인상`, blocks: [
        `2026년 4월 8일부터 UK ETA 수수료는 기존 £16에서 25% 인상된 ${F.fee}입니다. 기준은 신청일입니다.`,
        `Home Office는 UK ETA(Electronic Travel Authorisation) 수수료 인상(£16 → ${F.fee})을 확정했습니다. 새 요금은 2026년 4월 8일부터 적용됩니다.`,
        `금액은 신청일로 정해집니다. 2026년 4월 8일 이전에 신청한 사람은 £16을 냈고, 2026년 4월 8일 이후 신청분은 ${F.fee}입니다.`,
        `제도 도입 이후 또 한 번의 인상입니다. 수수료는 £10에서 시작해 £16을 거쳐 현재 ${F.fee}입니다. 허가는 여전히 ${F.validYears}년간 유효하며 여러 번 입국할 수 있습니다(1회 체류 최대 ${F.staySixMonths}개월).`,
        "이번 인상은 영국 입국에 UK ETA가 필요한 50여 개국 국민에게 적용됩니다.",
        "출처: [GOV.UK – Apply for an ETA](https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta)",
      ] },
      { h: "2026년 2월 25일: UK ETA 전면 의무화", blocks: [
        "2026년 2월 25일부터 UK ETA가 전면 시행되어, 항공사는 유효한 허가가 없는 승객을 탑승시키지 않습니다.",
        "UK ETA 도입의 유예 기간은 2026년 2월 25일에 끝났습니다. 이날부터 요건이 전면 적용됩니다.",
        "실제로 운송 회사(항공사, 페리, Eurostar)는 ETA가 필요하지만 없는 여행자를 태우지 않습니다. 운송 회사는 유효한 허가가 없는 승객을 태우면 벌금을 물 수 있습니다.",
        `따라서 ETA는 여행 전에 받아 두셔야 합니다. 일부 신청은 추가 확인이 필요할 수 있으므로 최소 ${F.decisionDays} 영업일 전에 신청하시기 바랍니다.`,
        "출처: [GOV.UK – Apply for an ETA](https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta)",
      ] },
      { h: "2025년 4월 2일: 유럽 국민도 UK ETA 대상", blocks: [
        "2025년 4월 2일부터 EU, 유럽경제지역(EEA), 스위스 국민도 영국에 가기 전에 UK ETA를 받아야 합니다.",
        "2025년 4월 2일부터 UK ETA 제도는 유럽연합, 유럽경제지역, 스위스 국민에게도 적용되었습니다.",
        "ETA는 관광·출장, 친척 방문, 입국심사를 통과하는 환승 시에 필요합니다. 어린이와 영유아도 해당하며, 한 사람마다 각자 신청합니다.",
        `허가는 신청에 사용한 여권에 전자적으로 연결되며, ${F.validYears}년 동안 여러 번 입국할 수 있습니다.`,
        "출처: [GOV.UK – Apply for an ETA](https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta)",
      ] },
      { h: "2026년 4월 8일: 영국 출입국 관련 수수료 인상", blocks: [
        "ETA와 함께 2026년 4월 8일부터 Home Office의 다른 수수료도 올랐습니다. 방문 비자, 정착, 국적 취득 관련 수수료 등이 포함됩니다.",
        `Home Office는 2026년 4월 8일 공식 수수료표를 개정했습니다. ETA 수수료 인상(${F.fee}) 외에도 대부분의 출입국·국적 관련 수수료가 인상되었습니다.`,
        "방문 비자(visit visa), 정착(settlement) 관련 수수료, 영국 국적 신청 등이 해당합니다.",
        "장기 체류나 ETA 이외의 비자를 계획하고 계신다면 신청 전에 GOV.UK 공식 페이지에서 현재 수수료를 확인하시기 바랍니다.",
        "출처: [GOV.UK – Visa fees](https://www.gov.uk/government/publications/visa-regulations-revised-table)",
      ] },
      { h: "2026년 3월 1일: 영국 여행 시 안전에 관해 알아 둘 점", blocks: [
        "출발 전에 최신 안전 공지를 확인하고, 여권과 ETA가 유효한지 확인해 두시기 바랍니다.",
        "영국은 인기 있고 전반적으로 안전한 여행지이지만, 여행할 때마다 당국의 최신 공지를 확인하는 것이 좋습니다.",
        "출발 전에 여권이 체류 기간 내내 유효한지, 그 여권에 연결된 유효한 UK ETA가 있는지, 여행자 보험에 가입했는지 확인하시기 바랍니다.",
        "현지 상황과 위협 수준에 관한 최신 정보는 영국 정부(GOV.UK)와 관련 재외 공관 등 공식 출처에서 발표합니다. 영국의 긴급 전화번호는 999입니다.",
        "출처: [GOV.UK – Foreign travel advice](https://www.gov.uk/foreign-travel-advice)",
      ] },
    ],
    sources: [
      { label: "GOV.UK – Apply for an electronic travel authorisation (ETA)", url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta" },
      { label: "GOV.UK – Visa fees", url: "https://www.gov.uk/government/publications/visa-regulations-revised-table" },
      { label: "GOV.UK – Foreign travel advice", url: "https://www.gov.uk/foreign-travel-advice" },
    ],
  },
};
export default pages;
