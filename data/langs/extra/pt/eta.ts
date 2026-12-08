import { FACTS as F, type ExtraPage, type TopicKey } from "../../_schema";

// 追加トピック（pt・eta）2026-11-15。原本＝ルート（sv）の各ページ。事実と出典はルートのものだけ。

const CHECK_VISA = "[GOV.UK: Check if you need a UK visa](https://www.gov.uk/check-uk-visa)";

const pages: Partial<Record<TopicKey, ExtraPage>> = {
  "who-needs-eta": {
    slug: "quem-precisa-de-eta",
    group: "eta",
    title: "Quem precisa da UK ETA? Nacionalidades e exceções 2026",
    description: "Quem precisa da UK ETA e quem está isento: cidadãos britânicos e irlandeses, residentes autorizados no Reino Unido, trânsito airside. Guia por nacionalidade.",
    h1: "Quem precisa de uma UK ETA?",
    lead: "A UK ETA é exigida aos cidadãos de países isentos de visto para estadias curtas (turismo, negócios, estudos de curta duração). Cada viajante, incluindo bebés e crianças, precisa da sua própria ETA.",
    card: "Quem tem de pedir a UK ETA e quem está isento",
    sections: [
      { h: "Portugal e outras nacionalidades", blocks: [
        "Os cidadãos portugueses, como os restantes cidadãos da UE, precisam de ETA para viagens curtas ao Reino Unido.",
        `Se tem outra nacionalidade (por exemplo, brasileira), confirme se precisa de ETA ou de visto na ferramenta oficial ${CHECK_VISA}.`,
      ] },
      { h: "Quem está isento da ETA", blocks: [
        { ul: [
          "Cidadãos britânicos e irlandeses (com passaporte britânico ou irlandês)",
          "Pessoas com autorização para viver, trabalhar ou estudar no Reino Unido (por exemplo, visto, settled ou pre-settled status)",
          "Titulares de passaporte British Overseas Territories Citizen ou British National (Overseas)",
          "Residentes na Irlanda que viajem a partir da Irlanda, de Guernsey, de Jersey ou da Ilha de Man",
          "Passageiros em trânsito airside que não passam o controlo de fronteira",
          "Pessoas que aguardam a decisão de um pedido ao EU Settlement Scheme",
        ] },
      ] },
      { h: "O que é importante saber", blocks: [
        { ul: [
          "Quem tem cidadania britânica ou irlandesa não pode obter ETA e viaja com o documento dessa cidadania.",
          "Se a sua nacionalidade não estiver isenta de visto, pode precisar de um visto: confirme na ferramenta oficial do GOV.UK.",
          "Também os bebés e as crianças precisam da sua própria ETA.",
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
    slug: "eta-ou-visto",
    group: "eta",
    title: "UK ETA ou visto: qual é a diferença? 2026",
    description: `Diferença entre UK ETA e visto: a ETA permite estadias até ${F.staySixMonths} meses para turismo, negócios e estudos curtos, mas não trabalhar nem residir.`,
    h1: "UK ETA ou visto: a diferença",
    lead: "A UK ETA não é um visto: é uma autorização de viagem para cidadãos de países isentos de visto. Não garante a entrada — a decisão cabe à polícia de fronteira.",
    card: "O que a ETA permite e quando é preciso um visto",
    sections: [
      { h: "Para quem é a ETA", blocks: [
        "Os cidadãos portugueses viajam com ETA para estadias curtas.",
        `Se tem outra nacionalidade (por exemplo, brasileira), confirme se lhe basta a ETA ou se precisa de visto em ${CHECK_VISA}.`,
      ] },
      { h: `O que pode fazer com a ETA (máximo ${F.staySixMonths} meses)`, blocks: [
        { ul: [
          "Turismo e visitas a familiares e amigos",
          "Viagens de negócios (business)",
          "Estudos de curta duração (short-term study)",
          "Trânsito com passagem pelo controlo de fronteira",
          "Permitted paid engagement; atividades até 3 meses ao abrigo da Creative Worker concession",
        ] },
      ] },
      { h: "O que NÃO pode fazer com a ETA", blocks: [
        { ul: [
          `Estadias superiores a ${F.staySixMonths} meses`,
          "Trabalho pago ou não pago para uma empresa britânica ou por conta própria (salvo as exceções acima)",
          "Receber fundos públicos (public funds)",
          "Fixar residência de facto no Reino Unido através de visitas frequentes e repetidas",
          "Registar um casamento ou uma união de facto (exige o Marriage Visitor visa)",
        ] },
      ] },
    ],
    sources: [
      { label: "GOV.UK – What you can and cannot do with an ETA", url: "https://www.gov.uk/eta/what-you-can-cannot-do" },
      { label: "GOV.UK – Electronic travel authorisation (ETA)", url: "https://www.gov.uk/eta" },
      { label: "GOV.UK – Check if you need a UK visa", url: "https://www.gov.uk/check-uk-visa" },
    ],
  },

  "standard-visitor-visa": {
    slug: "visto-standard-visitor",
    group: "eta",
    title: "Visto Standard Visitor para o Reino Unido: quando a ETA não basta",
    description: "Se a UK ETA for recusada (sem recurso) ou a sua nacionalidade exigir visto, precisa de um Standard Visitor visa. Preços, prazos e passos segundo o GOV.UK.",
    h1: "Visto Standard Visitor: quando a ETA não basta",
    lead: "Se a sua UK ETA for recusada (não há recurso) ou se a sua nacionalidade exigir visto, tem de pedir um Standard Visitor visa para viajar para o Reino Unido. Abaixo, os factos segundo o GOV.UK.",
    card: "Preço, prazo e passos do visto quando a ETA não serve",
    sections: [
      { h: "Quem precisa de visto em vez de ETA", blocks: [
        { ul: [
          "Pessoas cuja nacionalidade exige visto para o Reino Unido (sem direito a ETA).",
          "Pessoas cujo pedido de ETA foi recusado — não é possível entrar no Reino Unido com ETA e é necessário um visto.",
          `Confirme de que visto precisa na ferramenta «Check if you need a UK visa» do GOV.UK: ${CHECK_VISA}.`,
        ] },
        "Os cidadãos portugueses viajam normalmente com ETA; quem tem outra nacionalidade (por exemplo, brasileira) deve confirmar a sua situação nessa ferramenta.",
      ] },
      { h: "Preços (GOV.UK)", blocks: [
        { table: { head: ["Tipo de visto", "Preço"], rows: [
          [`Standard Visitor (até ${F.staySixMonths} meses)`, "£135"],
          ["Longa duração — 2 anos", "£506"],
          ["Longa duração — 5 anos", "£903"],
          ["Longa duração — 10 anos", "£1 128"],
          ["Visto de trânsito", "£74,50"],
        ] } },
        `Os vistos de longa duração permitem várias entradas, mas cada estadia está limitada a ${F.staySixMonths} meses. Valores segundo o GOV.UK — podem mudar.`,
      ] },
      { h: "Prazo, validade e estadia", blocks: [
        { ul: [
          "Decisão: normalmente no prazo de 3 semanas após a marcação no centro de vistos.",
          `Estadia: no máximo ${F.staySixMonths} meses por visita.`,
          "Quando pedir: no máximo 3 meses antes da viagem.",
        ] },
      ] },
      { h: "Como pedir (GOV.UK)", blocks: [
        { ul: [
          "1. Faça o pedido online (pode guardar e concluir mais tarde).",
          "2. Marque uma ida a um centro de pedidos de visto.",
          "3. Compareça para comprovar a identidade, dar os dados biométricos (impressões digitais e fotografia) e entregar os documentos.",
          "4. Recebe a decisão por email; o passaporte é devolvido no centro.",
        ] },
        "Prepare, entre outros:",
        { ul: [
          "Passaporte válido (durante toda a estadia)",
          "Datas da viagem, alojamento e custo estimado",
          "Morada atual e há quanto tempo lá vive",
          "Rendimento anual (se aplicável) e dados da entidade patronal (se aplicável)",
          "Eventuais antecedentes criminais ou de imigração",
          "Traduções certificadas dos documentos que não estejam em inglês ou galês",
        ] },
        "Se a sua ETA foi recusada, veja também [o que fazer após a recusa da UK ETA](/pt/eta-recusada/).",
        { note: "Este é um serviço de informação independente, não um site governamental. Dados e preços podem mudar — confirme sempre a informação oficial no GOV.UK antes de fazer o pedido." },
      ] },
    ],
    faq: [
      { q: "Quando preciso de um Standard Visitor visa em vez da ETA?", a: "Quando a sua nacionalidade exige visto para o Reino Unido ou quando o pedido de ETA foi recusado. A recusa da ETA não admite recurso — para viajar, pede o visto adequado." },
      { q: "Quanto custa o Standard Visitor visa?", a: `Segundo o GOV.UK, o visto até ${F.staySixMonths} meses custa £135. Longa duração: £506 (2 anos), £903 (5 anos), £1 128 (10 anos). Visto de trânsito: £74,50.` },
      { q: "Quanto tempo demora a decisão?", a: "Normalmente recebe a decisão no prazo de 3 semanas após a marcação no centro de vistos." },
      { q: "Quanto tempo posso ficar no Reino Unido?", a: `A estadia normal é de no máximo ${F.staySixMonths} meses por visita.` },
    ],
    sources: [
      { label: "GOV.UK – Standard Visitor visa", url: "https://www.gov.uk/standard-visitor" },
      { label: "GOV.UK – Apply for a Standard Visitor visa", url: "https://www.gov.uk/standard-visitor/apply-standard-visitor-visa" },
      { label: "GOV.UK – Check if you need a UK visa", url: "https://www.gov.uk/check-uk-visa" },
    ],
  },

  "expiration": {
    slug: "quando-expira-a-eta",
    group: "eta",
    title: `Quando expira a UK ETA e quando pedir outra? ${F.validYears} anos (2026)`,
    description: `A UK ETA expira ao fim de ${F.validYears} anos ou quando o passaporte caduca, se for antes. Novo passaporte ou mudança de nome = novo pedido e novo pagamento de ${F.fee}.`,
    h1: "Quando expira a UK ETA e quando tem de pedir outra",
    lead: `A UK ETA é válida durante ${F.validYears} anos a contar da emissão ou até o passaporte caducar, consoante o que acontecer primeiro. Nesse período pode viajar para Inglaterra e o resto do Reino Unido as vezes que quiser, até ${F.staySixMonths} meses por visita (GOV.UK).`,
    card: "Quando a ETA deixa de valer e em que casos pedir de novo",
    sections: [
      { h: "Regras de validade", blocks: [
        { ul: [
          `Válida durante ${F.validYears} anos a contar da data de emissão`,
          "Deixa de valer juntamente com o passaporte (se este caducar antes)",
          "Permite várias entradas no Reino Unido durante a validade",
          `Cada estadia não pode ultrapassar ${F.staySixMonths} meses`,
          "A ETA está ligada a um passaporte concreto",
        ] },
        "Mais pormenores sobre a duração estão na página [Quanto tempo dura a UK ETA](/pt/validade/).",
      ] },
      { h: "Quando tem de fazer um novo pedido", blocks: [
        "Tem de pedir uma nova UK ETA nos seguintes casos:",
        { ul: [
          `Quando passarem ${F.validYears} anos desde a emissão da ETA`,
          "Quando tiver um passaporte novo",
          "Se mudar de nome",
          "Se houver alterações de circunstâncias que afetem a elegibilidade",
        ] },
      ] },
      { h: "Posso viajar com uma ETA prestes a expirar?", blocks: [
        "A UK ETA tem de ser válida no momento da entrada no Reino Unido. Não precisa de ser válida durante toda a estadia — o que conta é estar válida no dia da chegada. Ainda assim, recomenda-se fazer o novo pedido com tempo.",
      ] },
      { h: "Como confirmar a data de validade", blocks: [
        "Segundo o GOV.UK, pode consultá-la online em gov.uk/eta (Check your ETA): aí vê se tem uma ETA e quando expira. Veja também [como consultar o estado da UK ETA](/pt/consultar-estado/).",
      ] },
      { h: "E se mudar de passaporte com a ETA ainda válida?", blocks: [
        `A ETA está ligada a um passaporte concreto. Se tiver um passaporte novo (por exemplo, porque o anterior caducou ou porque mudou de nome), tem de fazer um novo pedido de ETA e pagar outra vez ${F.fee}. A ETA antiga deixa de valer.`,
        { note: `Dica: recomenda-se pedir a UK ETA pelo menos ${F.decisionDays} dias úteis antes da viagem prevista, para dar tempo à análise do pedido.` },
      ] },
    ],
    sources: [
      { label: "GOV.UK – Electronic travel authorisation (ETA)", url: "https://www.gov.uk/eta" },
      { label: "GOV.UK – Apply for an electronic travel authorisation (ETA)", url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta" },
    ],
  },

  "children-family": {
    slug: "eta-criancas-e-familia",
    group: "eta",
    title: "UK ETA para crianças e famílias: os bebés precisam? 2026",
    description: "Também os bebés e as crianças precisam da sua própria UK ETA. Pode fazer o pedido por outra pessoa com o passaporte e a fotografia do rosto dela.",
    h1: "UK ETA para crianças e famílias",
    lead: "Cada viajante, incluindo bebés e crianças, precisa da sua própria UK ETA. Pode fazer o pedido em nome de outra pessoa.",
    card: "Uma ETA por pessoa, também para bebés, e como pedir pela família",
    sections: [
      { h: "Pedido para a família", blocks: [
        { ul: [
          "Cada viajante precisa da sua própria ETA, incluindo crianças e bebés",
          "Pode pedir por outra pessoa: na aplicação, se a pessoa estiver presente; caso contrário, online (são precisas a fotografia do passaporte e a do rosto)",
          "As crianças incluídas no France-UK school trip travel information form não precisam de ETA",
        ] },
      ] },
    ],
    sources: [
      { label: "GOV.UK – Apply for an ETA", url: "https://www.gov.uk/eta/apply" },
      { label: "GOV.UK – When you do not need an ETA", url: "https://www.gov.uk/eta/when-not-need-eta" },
    ],
  },

  "eta-refused": {
    slug: "eta-recusada",
    group: "eta",
    title: "UK ETA recusada? O que fazer e que alternativas há (2026)",
    description: "Se a UK ETA for recusada, não há recurso. Para viajar para o Reino Unido tem de pedir um visto. O que fazer a seguir e qual a alternativa.",
    h1: "UK ETA recusada: e agora?",
    lead: "Se o seu pedido de UK ETA for recusado, não é possível recorrer (appeal). Se mesmo assim quiser viajar para o Reino Unido, tem de pedir um visto.",
    card: "Sem recurso: o caminho é pedir um visto",
    sections: [
      { h: "O que fazer em caso de recusa", blocks: [
        { ul: [
          "Não existe procedimento de recurso contra a recusa da ETA",
          "Para viajar para o Reino Unido é preciso pedir um visto adequado",
          "Confirme no GOV.UK que visto corresponde ao motivo da sua viagem",
        ] },
      ] },
      { h: "Próximo passo: Standard Visitor visa", blocks: [
        "Depois de uma recusa da ETA, o visto é a única via para o Reino Unido. Veja o preço (£135), o prazo e o processo no guia [Visto Standard Visitor para o Reino Unido](/pt/visto-standard-visitor/).",
      ] },
    ],
    sources: [
      { label: "GOV.UK – Electronic travel authorisation (ETA)", url: "https://www.gov.uk/eta" },
      { label: "Home Office – ETA factsheet (abril de 2026)", url: "https://homeofficemedia.blog.gov.uk/electronic-travel-authorisation-eta-factsheet-april-2026/" },
    ],
  },

  "common-mistakes": {
    slug: "erros-comuns",
    group: "eta",
    title: "Erros comuns no pedido da UK ETA e a aplicação oficial (2026)",
    description: "Erros comuns no pedido da UK ETA: dados que não coincidem com o passaporte, fotografias, pagamento e sites falsos. Use a aplicação oficial UK ETA.",
    h1: "Erros comuns e a aplicação UK ETA",
    lead: "Muitos problemas resultam de dados que não coincidem com o passaporte. Use sempre a aplicação oficial «UK ETA» e confirme os dados antes de enviar.",
    card: "Os erros que atrasam ou fazem recusar o pedido",
    sections: [
      { h: "Erros a evitar", blocks: [
        { ul: [
          "Os dados têm de coincidir exatamente com o passaporte: as discrepâncias causam atrasos ou recusas",
          "Fotografias exigidas: o rosto e todas as páginas do passaporte, nítidas e corretas",
          `Pagamento (${F.fee}): Apple Pay, Google Pay ou cartão (Amex, JCB, Mastercard, Visa); pode ser pedida a autenticação 3D Secure`,
          "É necessário um passaporte biométrico (com o símbolo de ePassport) para ler o chip",
          "Cuidado com sites falsos que imitam o Governo e cobram valores mais altos: use apenas o GOV.UK",
        ] },
        "Mais sobre a aplicação no guia [Aplicação oficial UK ETA](/pt/aplicacao-uk-eta/).",
      ] },
    ],
    sources: [
      { label: "GOV.UK – Using the UK ETA app", url: "https://www.gov.uk/guidance/using-the-uk-eta-app" },
      { label: "GOV.UK – Apply for an ETA", url: "https://www.gov.uk/eta/apply" },
    ],
  },

  "official-gov-uk": {
    slug: "site-oficial-gov-uk",
    group: "eta",
    title: "Site oficial GOV.UK da UK ETA: como reconhecer sites falsos",
    description: `Só o GOV.UK é a fonte oficial para pedir a UK ETA. Como reconhecer sites falsos e evitar fraudes com taxas acima de ${F.fee}.`,
    h1: "O site oficial GOV.UK para pedir a UK ETA",
    lead: "O pedido de UK ETA pode ser feito no site oficial do Governo britânico ou através da aplicação móvel oficial.",
    card: "Onde pedir a ETA e os sinais de um site falso",
    sections: [
      { h: "Endereço oficial", blocks: [
        "Página oficial da UK ETA: [www.gov.uk/eta](https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta).",
        "O domínio .gov.uk identifica os sites oficiais do Governo britânico.",
      ] },
      { h: "Como reconhecer o site oficial", blocks: [
        { ul: [
          "O endereço contém gov.uk (domínio do Governo britânico)",
          "O site é gerido pelo Home Office",
          `A taxa é exatamente ${F.fee}`,
          "Tem o design característico do GOV.UK, a preto e branco",
          "Não cobra nenhuma taxa por um tratamento «mais rápido»",
        ] },
      ] },
      { h: "Como reconhecer um site falso", blocks: [
        { note: `Sinais de alerta: o endereço não contém gov.uk; taxa bem acima de ${F.fee}; promessa de «aprovação garantida»; oferta de «tratamento mais rápido»; publicidade agressiva ou janelas pop-up insistentes; ausência do logótipo GOV.UK.` },
      ] },
      { h: "Aplicação móvel oficial", blocks: [
        "O pedido de UK ETA também pode ser feito na aplicação móvel oficial «UK ETA»:",
        { ul: [
          "iOS: procure «UK ETA» na App Store (editor: Home Office)",
          "Android: procure «UK ETA» no Google Play (editor: Home Office)",
        ] },
      ] },
      { h: "Outras páginas oficiais úteis", blocks: [
        { ul: [
          "[gov.uk/check-uk-visa](https://www.gov.uk/check-uk-visa) — confirmar se precisa de visto para o Reino Unido",
          "[gov.uk/standard-visitor](https://www.gov.uk/standard-visitor) — informação sobre o visto de visitante",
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
    slug: "aplicacao-uk-eta",
    group: "eta",
    title: "Aplicação oficial UK ETA: peça no telemóvel | iOS e Android 2026",
    description: "Com a aplicação oficial UK ETA faz o pedido no telemóvel: como a instalar, o que precisa (passaporte e fotografia) e como decorre o pedido.",
    h1: "A aplicação móvel UK ETA",
    lead: "O Governo britânico disponibiliza a aplicação móvel oficial «UK ETA», que permite fazer o pedido diretamente no smartphone.",
    card: "Instalar a aplicação, ler o passaporte por NFC e pedir",
    sections: [
      { h: "Sobre a aplicação UK ETA", blocks: [
        "A aplicação UK ETA é a ferramenta oficial do Home Office para pedir a autorização eletrónica de viagem. É a forma recomendada de fazer o pedido, porque permite ler o passaporte por NFC e preencher os dados automaticamente.",
      ] },
      { h: "Disponibilidade", blocks: [
        { ul: [
          "iOS (App Store) — para dispositivos Apple (iPhone). Requer iOS 16 ou posterior.",
          "Android (Google Play) — para dispositivos Android. Requer Android 12 ou posterior e NFC.",
        ] },
        "Procure a aplicação com o nome «UK ETA», editor: Home Office.",
      ] },
      { h: "Funcionalidades da aplicação", blocks: [
        { ul: [
          "Fazer um novo pedido de UK ETA",
          "Ler o passaporte biométrico (NFC + OCR)",
          "Tirar uma fotografia do rosto (selfie) para verificação",
          "Consultar o estado de um pedido existente",
          "Pagar com cartão, Apple Pay ou Google Pay",
          "Notificações push quando o estado muda",
        ] },
      ] },
      { h: "Como pedir pela aplicação", blocks: [
        { ul: [
          "1. Instale a aplicação «UK ETA» a partir da App Store ou do Google Play",
          "2. Crie uma conta (email e palavra-passe)",
          "3. Leia o passaporte biométrico (encoste o telemóvel ao passaporte)",
          "4. Tire uma fotografia do rosto (selfie)",
          "5. Responda às perguntas do formulário",
          `6. Pague ${F.fee}`,
          "7. Envie o pedido e aguarde a decisão",
        ] },
      ] },
      { h: "Leitura do passaporte (NFC)", blocks: [
        "A aplicação usa a tecnologia NFC (Near Field Communication) para ler os dados do chip biométrico do passaporte. Para ler o passaporte:",
        { ul: [
          "Abra o passaporte na página da fotografia",
          "Encoste a parte de trás do telemóvel ao passaporte aberto",
          "Mantenha-o imóvel durante 5-10 segundos",
          "Aguarde até a aplicação confirmar que os dados foram lidos",
        ] },
      ] },
      { h: "Vantagens da aplicação móvel", blocks: [
        { ul: [
          "Leitura do passaporte por NFC — preenchimento automático dos dados",
          "Pedido mais rápido do que no site",
          "Notificações push sobre o estado do pedido",
          "Segurança biométrica (Face ID / Touch ID)",
        ] },
        { note: "Atenção: certifique-se de que instala a aplicação oficial. Procure o editor «Home Office» na loja de aplicações. Aplicações falsas podem roubar dados pessoais." },
        "Para os restantes passos do pedido, veja [Como pedir a UK ETA](/pt/como-pedir/).",
      ] },
    ],
    sources: [
      { label: "GOV.UK – Apply for an electronic travel authorisation (ETA)", url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta" },
    ],
  },

  "photo-requirements": {
    slug: "fotografia-para-a-eta",
    group: "eta",
    title: "Foto para a ETA UK: requisitos oficiais da GOV.UK (2026)",
    description: "Foto para a ETA UK segundo a GOV.UK: a cores, JPG, mínimo 600×750 px, de 50 KB a 6 MB, fundo liso de cor clara e sem filtros. Se não cumprir, pode atrasar.",
    h1: "Foto para a ETA UK: requisitos",
    lead: "Cada pedido de ETA para o Reino Unido exige uma fotografia digital do rosto do requerente. A GOV.UK exige que cumpra as regras para fotografias digitais: a cores, nítida, com pelo menos 600 × 750 píxeis, entre 50 KB e 6 MB, em formato JPG e com um fundo liso de cor clara. Se a fotografia não cumprir as regras, o pedido pode ser atrasado ou recusado.",
    card: "Tamanho, formato, fundo, óculos e crianças: as regras oficiais da fotografia",
    sections: [
      { h: "Que fotografias o pedido exige", blocks: [
        "A GOV.UK pede duas fotografias: uma do passaporte com que vai viajar e outra do rosto da pessoa que faz o pedido. Esta página trata da fotografia do rosto.",
        { ul: [
          "Na [aplicação UK ETA](/pt/aplicacao-uk-eta/) usa a câmara do telemóvel para digitalizar o passaporte e tirar a fotografia do rosto.",
          "No pedido online, carrega uma fotografia do seu rosto. Tem de cumprir as regras da GOV.UK para fotografias digitais do rosto.",
          "Se fizer o pedido por outra pessoa que não está consigo, tem de o fazer online, com uma fotografia do passaporte e uma fotografia do rosto dessa pessoa.",
        ] },
        { note: "Segundo a GOV.UK, se a fotografia do rosto não cumprir as regras, o pedido pode ser atrasado ou recusado. Em caso de recusa, terá de fazer um novo pedido e pagar novamente: a taxa não é reembolsada." },
      ] },
      { h: "Formato e tamanho do ficheiro", blocks: [
        { table: { head: ["Requisito", "Regra da GOV.UK"], rows: [
          ["Dimensões", "Pelo menos 600 píxeis de largura e 750 píxeis de altura"],
          ["Tamanho do ficheiro", "Pelo menos 50 KB e no máximo 6 MB"],
          ["Formato", "JPG ou JPEG"],
          ["Orientação", "Vertical; sem efeito espelho nem invertida"],
          ["Cor e qualidade", "A cores, nítida e focada, tirada num espaço bem iluminado"],
          ["Edição", "Não alterada por software nem por outros meios (por exemplo, sem filtros)"],
        ] } },
        "A GOV.UK indica que a fotografia pode ser tirada com um telemóvel ou um tablet. Não indica medidas em milímetros, porque se trata de uma fotografia digital, não impressa.",
      ] },
      { h: "O que a fotografia deve mostrar", blocks: [
        { ul: [
          "A cabeça, os ombros e a parte superior do corpo",
          "Um fundo liso de cor clara, em contraste nítido consigo",
          "Nenhuma outra pessoa ou objeto",
          "O rosto bem visível, a olhar de frente para a câmara",
          "Expressão neutra com a boca fechada, e os olhos abertos e visíveis",
          "Sem cabelo à frente dos olhos, sem sombras no rosto ou atrás de si e sem olhos vermelhos",
          "Sem nada a cobrir a cabeça, exceto por motivos religiosos ou médicos",
          "Ombros e tronco vestidos",
        ] },
        "A fotografia tem de ser sua, não de um documento: não pode ser uma digitalização nem uma fotografia de outra fotografia, nem a mesma fotografia que consta do seu passaporte ou cartão de cidadão.",
        "A GOV.UK recomenda pedir a outra pessoa que tire a fotografia, porque isso reduz a probabilidade de ser rejeitada.",
      ] },
      { h: "Óculos", blocks: [
        "Não use óculos, a não ser que precise deles. Se tiver de os usar, não podem ser óculos de sol nem com lentes coloridas, e os olhos não podem ficar tapados pela armação nem por brilhos, reflexos ou sombras.",
      ] },
      { h: "Fotografias de bebés e crianças", blocks: [
        "Cada criança, incluindo os bebés, precisa da sua própria ETA e, por isso, da sua própria fotografia do rosto. Veja também [UK ETA para crianças e famílias](/pt/eta-criancas-e-familia/).",
        { ul: [
          "A criança tem de estar sozinha na fotografia. Os bebés não podem segurar brinquedos nem usar chupeta.",
          "As crianças com menos de 6 anos não têm de olhar diretamente para a câmara nem ter expressão neutra.",
          "As crianças com menos de um ano não têm de ter os olhos abertos. Pode apoiar-lhes a cabeça com a mão, mas a mão não pode ser visível.",
          "No caso de um bebé com menos de um ano, deite-o sobre um lençol liso de cor clara e tire a fotografia de cima.",
        ] },
      ] },
    ],
    faq: [
      { q: "Posso usar a fotografia do passaporte na ETA UK?", a: "Não. A GOV.UK indica que a fotografia do rosto não pode ser a mesma que consta do passaporte ou do documento de identificação, nem uma digitalização ou fotografia de outra fotografia. Tire uma fotografia nova." },
      { q: "Posso tirar a foto da ETA com o telemóvel?", a: "Sim. A GOV.UK indica que a fotografia pode ser tirada com um telemóvel ou um tablet. Na aplicação UK ETA, tira-a com a câmara do telemóvel durante o pedido." },
      { q: "O fundo tem de ser branco?", a: "A GOV.UK pede um fundo liso de cor clara, em contraste nítido consigo. Não exige branco puro." },
      { q: "O que acontece se a fotografia não for aceite?", a: "Segundo a GOV.UK, o pedido pode ser atrasado ou recusado. Se for recusado, tem de fazer um novo pedido, e a taxa não é reembolsada." },
    ],
    sources: [
      { label: "GOV.UK – Apply for an ETA", url: "https://www.gov.uk/eta/apply" },
      { label: "GOV.UK – Take a photo of your face for a visa application or permission (regras da fotografia)", url: "https://www.gov.uk/guidance/how-to-take-a-photo-for-a-visa-application-or-permission" },
    ],
    checked: "2026-12-08",
  },

  "northern-ireland-ireland": {
    slug: "irlanda-do-norte-e-irlanda-eta",
    group: "eta",
    title: "ETA e Irlanda: precisa de UK ETA para Belfast e a Irlanda do Norte? (2026)",
    description: "A UK ETA vale para o Reino Unido, incluindo a Irlanda do Norte (Belfast), mas não para a República da Irlanda. Quem precisa dela ao viajar a partir da Irlanda.",
    h1: "Irlanda do Norte, Irlanda e a UK ETA",
    lead: "A UK ETA é uma autorização para viajar para o Reino Unido (que inclui a Irlanda do Norte), Jersey, Guernsey e a Ilha de Man. Não se aplica à República da Irlanda, que é outro país, membro da UE, com regras de entrada próprias. Já a Irlanda do Norte faz parte do Reino Unido: embora não haja controlos de imigração na fronteira terrestre com a Irlanda, o Home Office indica que quem entra na Irlanda do Norte tem de ter ETA se a sua nacionalidade o exigir.",
    card: "De Dublin a Belfast, residentes na Irlanda e a Common Travel Area",
    sections: [
      { h: "Preciso da UK ETA para ir à Irlanda?", blocks: [
        "Não por causa da UK ETA. Nenhuma fonte oficial diz que a UK ETA seja necessária ou válida para entrar na República da Irlanda. A entrada na Irlanda segue as regras irlandesas: consulte o [Irish Immigration Service](https://www.irishimmigration.ie/) (serviço de imigração da Irlanda).",
        "A Irlanda do Norte (por exemplo, Belfast) é diferente: faz parte do Reino Unido, por isso aplicam-se ali as regras da UK ETA. Como cidadão português, ou seja, da UE, precisa de ETA para ir à Irlanda do Norte, salvo se se aplicar uma das exceções desta página.",
        `Se tem outra nacionalidade (por exemplo, brasileira), confirme se precisa de ETA ou de visto na ferramenta oficial ${CHECK_VISA}.`,
      ] },
      { h: "Resposta rápida", blocks: [
        { table: { head: ["A sua situação", "UK ETA?"], rows: [
          ["Cidadão irlandês ou britânico (incluindo dupla nacionalidade)", "Não precisa de ETA; com dupla nacionalidade não é possível obtê-la"],
          ["Residente legal na Irlanda, de uma nacionalidade que precisa de ETA, a viajar para o Reino Unido a partir da Irlanda, de Jersey, de Guernsey ou da Ilha de Man", "Não precisa de ETA, mas leve um documento irlandês que comprove a residência na Irlanda (a partir dos 16 anos)"],
          ["De férias na Irlanda e a seguir depois para a Irlanda do Norte ou a Grã-Bretanha", "Precisa de ETA se a sua nacionalidade a exigir"],
          ["Residente na Irlanda a voar para o Reino Unido a partir de fora da Common Travel Area", "Precisa de ETA se a sua nacionalidade a exigir"],
          ["Nacionalidade que precisa de visto para o Reino Unido", "Um visto britânico (ou um visto do British-Irish Visa Scheme), não uma ETA"],
        ] } },
      ] },
      { h: "Sem controlos na fronteira não quer dizer sem ETA", blocks: [
        "O Reino Unido, a Irlanda, Jersey, Guernsey e a Ilha de Man formam a Common Travel Area (CTA, zona comum de viagem). A GOV.UK indica que nunca passará por um controlo de imigração na fronteira terrestre entre a Irlanda e a Irlanda do Norte.",
        "Isto diz respeito aos controlos, não à autorização. Na sua ficha informativa sobre a ETA (abril de 2026), o Home Office explica que todas as pessoas que chegam ao Reino Unido, incluindo as que entram na Irlanda do Norte, têm de o fazer de acordo com as regras de imigração britânicas, o que inclui obter a ETA se for necessária.",
        "As páginas da GOV.UK sobre a ETA não referem a Irlanda do Norte em separado. Descrevem a ETA como autorização para viajar para o Reino Unido, Jersey, Guernsey ou a Ilha de Man, e a Irlanda do Norte faz parte do Reino Unido.",
      ] },
      { h: "Se vive na Irlanda", blocks: [
        "Segundo a GOV.UK, não precisa de ETA se for de um país que normalmente a exigiria e entrar no Reino Unido a partir da Irlanda, de Guernsey, de Jersey ou da Ilha de Man. A partir dos 16 anos, leve um destes documentos:",
        { ul: [
          "Carta de condução irlandesa ou licença de aprendizagem irlandesa (Irish learner permit)",
          "Medical card ou GP visit card",
          "Cartão Europeu de Seguro de Doença",
          "Irish Residence Permit (autorização de residência irlandesa) ou Permanent Residence Certificate",
          "National Age Card ou cartão de identidade diplomático",
        ] },
        "O documento tem de ser um original emitido pelo Governo irlandês e estar válido na data da viagem. As crianças com menos de 16 anos não precisam de comprovar que vivem na Irlanda.",
        "A exceção aplica-se apenas a viagens dentro da CTA. As orientações do Home Office indicam que os cidadãos de nacionalidades isentas de visto que vivem na Irlanda têm de obter a ETA para viajar para o Reino Unido a partir de fora da CTA; por exemplo, num voo de Lisboa para Londres.",
        "Se a sua nacionalidade precisa de visto para o Reino Unido, viver na Irlanda não altera isso: precisa de um visto antes de viajar para o Reino Unido. Os vistos emitidos pela Irlanda não são válidos para o Reino Unido, exceto os do British-Irish Visa Scheme (BIVS).",
      ] },
      { h: "Cidadãos irlandeses", blocks: [
        "Os cidadãos irlandeses não precisam de ETA. A GOV.UK acrescenta que quem tem dupla nacionalidade irlandesa (ou britânica) não pode obter uma ETA e viaja com o passaporte irlandês ou britânico. Ao abrigo da CTA, os cidadãos irlandeses podem viver, trabalhar e estudar no Reino Unido, e os britânicos na Irlanda.",
        "O Governo irlandês (Department of Foreign Affairs) indica que os cidadãos irlandeses e britânicos não são obrigados a levar passaporte quando viajam dentro da CTA, mas as companhias aéreas exigem-no muitas vezes para o embarque.",
      ] },
      { h: "Se seguir do Reino Unido para a Irlanda", blocks: [
        "A UK ETA é uma autorização para viajar para o Reino Unido e para as Dependências da Coroa. A Irlanda tem regras de imigração próprias. O Department of Foreign Affairs irlandês indica que os nacionais de fora do EEE devem ter um documento de viagem válido e, se exigido, um visto de entrada ou de trânsito irlandês. Consulte o Irish Immigration Service antes de viajar.",
      ] },
      { h: "O que as fontes oficiais não esclarecem", blocks: [
        { note: "A GOV.UK não descreve que controlos são feitos, se algum, aos visitantes que passam de carro ou autocarro da Irlanda para a Irlanda do Norte. O que deixa claro é que a obrigação de ter ETA se mantém. Se a sua situação não estiver aqui, use o webchat da GOV.UK para questões sobre a ETA ou a ferramenta [Check if you need a UK visa](https://www.gov.uk/check-uk-visa)." },
      ] },
    ],
    faq: [
      { q: "Preciso de ETA para ir de carro de Dublin a Belfast?", a: "Sim, se a sua nacionalidade exige ETA e não vive na Irlanda; é o caso dos cidadãos portugueses. Na fronteira terrestre não há controlos de imigração, mas o Home Office indica que quem entra na Irlanda do Norte tem de cumprir as regras de imigração britânicas, incluindo ter ETA se for necessária." },
      { q: "Vivo na Irlanda. Preciso da UK ETA?", a: "Não quando viaja para o Reino Unido a partir da Irlanda, de Jersey, de Guernsey ou da Ilha de Man, se residir legalmente na Irlanda e levar um documento irlandês original, como o Irish Residence Permit ou a carta de condução irlandesa (a partir dos 16 anos). Precisa dela se viajar para o Reino Unido a partir de fora da Common Travel Area." },
      { q: "Os cidadãos irlandeses precisam da UK ETA?", a: "Não. Os cidadãos irlandeses não precisam de ETA. Se tiver nacionalidade irlandesa e outra, a GOV.UK indica que não pode obter uma ETA: viaje com o seu passaporte irlandês válido." },
      { q: "A UK ETA permite entrar na Irlanda?", a: "Nenhuma fonte oficial o diz. A ETA abrange o Reino Unido, Jersey, Guernsey e a Ilha de Man; a entrada na Irlanda segue as regras irlandesas. Consulte o Irish Immigration Service." },
    ],
    sources: [
      { label: "GOV.UK – When you do not need an ETA (inclui residentes na Irlanda)", url: "https://www.gov.uk/eta/when-not-need-eta" },
      { label: "Home Office – ETA factsheet, abril de 2026 (Irlanda do Norte)", url: "https://homeofficemedia.blog.gov.uk/electronic-travel-authorisation-eta-factsheet-april-2026/" },
      { label: "GOV.UK – Travelling to the UK from Ireland, Isle of Man, Guernsey or Jersey", url: "https://www.gov.uk/guidance/travelling-between-the-uk-and-ireland-isle-of-man-guernsey-or-jersey" },
      { label: "GOV.UK – ETA: Irish resident exemption (orientações para os serviços)", url: "https://www.gov.uk/government/publications/electronic-travel-authorisation-irish-resident-exemption-caseworker-guidance" },
      { label: "Governo da Irlanda (DFA) – Brexit and You: Northern Ireland", url: "https://www.gov.ie/en/department-of-foreign-affairs/publications/brexit-and-you-northern-ireland/" },
      { label: "Governo da Irlanda (DFA) – Brexit: Frequently Raised Topics", url: "https://www.gov.ie/en/department-of-foreign-affairs/publications/brexit-frequently-raised-topics/" },
      { label: "Irish Immigration Service", url: "https://www.irishimmigration.ie/" },
    ],
    checked: "2026-12-08",
  },

  "transit": {
    slug: "transito-pelo-reino-unido",
    group: "eta",
    title: "Trânsito pelo Reino Unido: precisa de UK ETA? Guia 2026",
    description: "Precisa de UK ETA em trânsito? Sim se passar o controlo de fronteira (landside); não se mudar de voo sem o passar (airside). Regras e exceções.",
    h1: "Trânsito pelo Reino Unido: precisa de UK ETA?",
    lead: "Só precisa de UK ETA em trânsito se passar o controlo de fronteira num aeroporto do Reino Unido antes de seguir viagem (landside). Se mudar de voo sem passar o controlo de fronteira (airside), não precisa de ETA. Em caso de dúvida, pergunte à sua companhia aérea.",
    card: "Airside sem ETA, landside com ETA: como saber o seu caso",
    sections: [
      { h: "Regras de trânsito", blocks: [
        "Desde 2 de abril de 2025, os cidadãos da UE (incluindo os portugueses) precisam de UK ETA para o trânsito pelo Reino Unido se passarem o controlo de fronteira no aeroporto (trânsito landside). Para o trânsito sem passar o controlo de fronteira (trânsito airside) não é precisa ETA. Em caso de dúvida, pergunte à sua companhia aérea.",
        `Se tem outra nacionalidade (por exemplo, brasileira), confirme as regras que se lhe aplicam em ${CHECK_VISA}.`,
      ] },
      { h: "Quando é exigida a ETA em trânsito", blocks: [
        { ul: [
          "Trânsito landside (passa o controlo de fronteira): é exigida ETA",
          "Trânsito airside (sem controlo de passaportes): não é exigida ETA",
          "Segundo o factsheet oficial, os passageiros em trânsito em Heathrow/Manchester que não passam o controlo de passaportes do Reino Unido não precisam, por agora, de ETA",
          "Confirme sempre o tipo de trânsito com a sua companhia aérea",
        ] },
      ] },
      { h: "Tipos de trânsito", blocks: [
        { table: { head: ["Tipo", "O que significa", "UK ETA"], rows: [
          ["Trânsito airside (Airside Transit)", "Mudança de voo no aeroporto sem passar o controlo de fronteira. Se não tiver a certeza de que vai passar o controlo, pergunte à companhia aérea.", "Não é exigida"],
          ["Trânsito landside (Landside Transit)", "Passar o controlo de fronteira antes de seguir viagem, por exemplo para recolher a bagagem ou dormir num hotel. Entra formalmente no Reino Unido.", "É exigida"],
        ] } },
        "Em qualquer ligação via Reino Unido, precisa de UK ETA se passar o controlo de fronteira no aeroporto britânico, por mais curta que seja a escala. Se mudar de voo sem passar o controlo de fronteira (airside), não é precisa ETA.",
      ] },
      { h: "Exceções à exigência de ETA em trânsito", blocks: [
        "Há poucas exceções à exigência de ETA em trânsito:",
        { ul: [
          "Cidadãos irlandeses (Zona Comum de Viagem, CTA)",
          "Titulares de um visto britânico válido",
          "Titulares de autorização de residência permanente no Reino Unido (settled/pre-settled status)",
        ] },
      ] },
      { h: "Como evitar precisar de ETA em trânsito", blocks: [
        "Se não quiser pedir a UK ETA, pode escolher rotas que não passem pelo Reino Unido. Por exemplo:",
        { ul: [
          "Voos diretos até ao destino",
          "Escala em países da UE (Amesterdão, Frankfurt, Paris)",
          "Escala em Dublin (Irlanda — não exige ETA)",
        ] },
        { note: `Dica: se tiver um voo com escala em Londres, peça a UK ETA pelo menos ${F.decisionDays} dias úteis antes da partida. Sem ETA, pode ser-lhe recusado o embarque.` },
      ] },
    ],
    sources: [
      { label: "GOV.UK – Electronic travel authorisation (ETA)", url: "https://www.gov.uk/eta" },
      { label: "Home Office – ETA factsheet (abril de 2026)", url: "https://homeofficemedia.blog.gov.uk/electronic-travel-authorisation-eta-factsheet-april-2026/" },
      { label: "GOV.UK – Check if you need a UK visa", url: "https://www.gov.uk/check-uk-visa" },
    ],
  },

  "eta-news": {
    slug: "noticias-uk-eta",
    group: "eta",
    title: `Notícias UK ETA 2026: taxa de ${F.fee}, obrigatoriedade e mais`,
    description: `Últimas notícias da UK ETA: taxa de ${F.fee} desde 8 de abril de 2026, obrigatória desde 25 de fevereiro de 2026, novas taxas de imigração e segurança.`,
    h1: "Notícias sobre a UK ETA e as viagens ao Reino Unido",
    lead: `As principais novidades de 2025-2026 segundo o GOV.UK e o Home Office: a UK ETA custa ${F.fee} desde 8 de abril de 2026 e é plenamente obrigatória desde 25 de fevereiro de 2026.`,
    card: "Taxa, obrigatoriedade e outras mudanças de 2025-2026",
    sections: [
      { h: `8 de abril de 2026 — Taxa da UK ETA sobe para ${F.fee}`, blocks: [
        `Desde 8 de abril de 2026, a UK ETA custa ${F.fee} em vez dos anteriores £16 (um aumento de 25 %). O que conta é a data do pedido.`,
        `O Home Office confirmou o aumento da taxa da UK ETA (Electronic Travel Authorisation) de £16 para ${F.fee}. A nova tabela aplica-se a partir de 8 de abril de 2026.`,
        `É a data do pedido que determina o valor: quem fez o pedido antes de 8 de abril de 2026 pagou £16, e os pedidos feitos a 8 de abril ou depois custam ${F.fee}.`,
        `É mais um aumento na história do sistema: a ETA começou com uma taxa de £10, subiu depois para £16 e chega agora a ${F.fee}. A autorização continua válida durante ${F.validYears} anos e permite várias entradas (cada estadia até ${F.staySixMonths} meses).`,
        "O aumento abrange os cidadãos de mais de 50 países que precisam de UK ETA para entrar no Reino Unido.",
        "Fonte: [GOV.UK – Apply for an ETA](https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta)",
      ] },
      { h: "25 de fevereiro de 2026 — UK ETA plenamente obrigatória", blocks: [
        "Desde 25 de fevereiro de 2026, a UK ETA aplica-se em pleno: as companhias aéreas não deixam embarcar passageiros sem autorização válida.",
        "A 25 de fevereiro de 2026 terminou o período de transição da introdução da UK ETA. A partir dessa data, a exigência aplica-se em pleno.",
        "Na prática, os transportadores (companhias aéreas, ferries, Eurostar) não deixam embarcar viajantes que precisem de ETA e não a tenham. Os transportadores arriscam multas por transportar um passageiro sem autorização válida.",
        `Por isso, a ETA deve ser obtida antes da viagem — pelo menos ${F.decisionDays} dias úteis antes, porque um pequeno número de pedidos pode exigir uma análise adicional.`,
        "Fonte: [GOV.UK – Apply for an ETA](https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta)",
      ] },
      { h: "2 de abril de 2025 — Cidadãos da UE precisam de UK ETA", blocks: [
        "Desde 2 de abril de 2025, os cidadãos da UE, do EEE e da Suíça têm de obter a UK ETA antes de viajar para o Reino Unido.",
        "Desde 2 de abril de 2025, o sistema UK ETA abrange os cidadãos da União Europeia, do Espaço Económico Europeu e da Suíça.",
        "A ETA é exigida em viagens de turismo e de negócios, em visitas a familiares e em trânsitos que impliquem passar o controlo de fronteira. Aplica-se também a crianças e bebés — cada pessoa faz o seu próprio pedido.",
        `A autorização fica ligada eletronicamente ao passaporte usado no pedido e permite várias entradas durante ${F.validYears} anos.`,
        "Fonte: [GOV.UK – Apply for an ETA](https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta)",
      ] },
      { h: "8 de abril de 2026 — Taxas de imigração mais altas no Reino Unido", blocks: [
        "Juntamente com a ETA, a partir de 8 de abril de 2026 subiram também outras taxas do Home Office — entre elas as de vistos de entrada, de residência e de cidadania.",
        `A 8 de abril de 2026, o Home Office atualizou a sua tabela oficial de taxas. Além do aumento da ETA para ${F.fee}, subiu também a maioria das restantes taxas de imigração e de cidadania.`,
        "Isto inclui, entre outras, os vistos de visita (visit visa), as taxas de residência (settlement) e os pedidos de cidadania britânica.",
        "Se planeia uma estadia mais longa ou outro tipo de visto que não a ETA, confirme a taxa em vigor na página oficial do GOV.UK antes de fazer o pedido.",
        "Fonte: [GOV.UK – Visa fees](https://www.gov.uk/government/publications/visa-regulations-revised-table)",
      ] },
      { h: "1 de março de 2026 — Segurança na viagem ao Reino Unido: o que ter em conta", blocks: [
        "Antes de partir, convém consultar os avisos de segurança atuais e garantir que o passaporte e a ETA estão válidos.",
        "O Reino Unido é um destino popular e, em geral, seguro, mas antes de cada viagem convém consultar os avisos atuais das autoridades.",
        "Antes de viajar, confirme que: o passaporte é válido durante toda a estadia, tem uma UK ETA válida ligada a esse passaporte e tem seguro de viagem.",
        "A informação atualizada sobre a situação e o nível de ameaça é publicada por fontes oficiais — o Governo do Reino Unido (GOV.UK) e as representações diplomáticas competentes. Em emergências no Reino Unido, o número de emergência é o 999.",
        "Fonte: [GOV.UK – Foreign travel advice](https://www.gov.uk/foreign-travel-advice)",
      ] },
    ],
    sources: [
      { label: "GOV.UK – Apply for an ETA", url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta" },
      { label: "GOV.UK – Visa fees", url: "https://www.gov.uk/government/publications/visa-regulations-revised-table" },
      { label: "GOV.UK – Foreign travel advice", url: "https://www.gov.uk/foreign-travel-advice" },
    ],
  },
};
export default pages;
