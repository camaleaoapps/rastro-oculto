window.CASES_DATA = [
  {
    id: 'case_01',
    number: 'CASO #01',
    title: 'O Sumiço na Cobertura 402',
    difficulty: '⭐⭐☆ Intermediário',
    duration: '10–15 min',
    isFree: true,
    freeRetries: true,
    retryPrice: '0,00',
    playable: true,
    priceSingle: '0,00',
    teaser: 'Um fundador de fintech desaparece às 23h40 após vizinhos ouvirem vidro quebrando. A porta estava trancada por dentro e R$ 8,4 milhões sumiram.',
    deviceName: 'iPhone 16 Pro de Lucas',
    clockTime: '23:58',
    clockDate: 'Sexta-feira, 14 de Novembro',
    battery: '🔋 14%',
    logsAppLabel: 'Portaria 402',
    briefing: {
      victim: 'Lucas Mendonça (32 anos), CEO da fintech VeloxPay',
      location: 'Cobertura 402 — Edifício Lumina, Jardins (SP)',
      incidentTime: 'Sexta-feira, 23h40',
      summary: 'Às 23h40, o morador do 401 ouviu um estrondo de vidro quebrando na cobertura de Lucas. A segurança subiu, encontrou a porta principal trancada, uma taça de vinho estilhaçada no tapete da sala e nenhum sinal de Lucas.\n\nEste smartphone foi achado ligado embaixo do sofá. Descubra quem está mentindo e o que realmente aconteceu às 23h40.'
    },
    notifications: [
      {
        app: 'chat',
        source: '💬 ZapChat • 23:44',
        text: 'Camila ❤️: "Lucas?? A portaria acabou de me ligar falando de vidro quebrado! Me atende!!"'
      },
      {
        app: 'logs',
        source: '🏢 Portaria 402 • 23:41',
        text: 'Alerta Acústico: Ruído de impacto/vidro reportado na Cobertura 402 às 23h40.'
      }
    ],
    clues: [
      { id: 'c1_camila', label: 'Briga com a noiva Camila sobre Pix misterioso de R$ 250 mil e selfie dela no Hotel Unique.' },
      { id: 'c1_rafael', label: 'Ameaça do sócio Rafael Torres às 22h10 sobre o rombo de R$ 8,4 milhões na VeloxPay.' },
      { id: 'c1_marina', label: 'Mensagem suspeita de Marina Salles mencionando "Subsolo 2" e "apagar nota do Cofre".' },
      { id: 'c1_trophy', label: 'Foto do Troféu VeloxPay mostrando a data oficial de fundação: 19 de Agosto (19/08).' },
      { id: 'c1_bank', label: 'Extrato bancário: dívida com Victor quitada às 16h30 e R$ 250 mil pagos para AeroJundiaí Táxi Aéreo.' },
      { id: 'c1_mail', label: 'E-mail da auditoria apontando uso de credencial espelhada da diretoria para enviar R$ 8,4M às Ilhas Cayman.' },
      { id: 'c1_logs', label: 'Log eletrônico: Porsche de Lucas saiu às 23h31 (9 min ANTES do vidro quebrar) e robô aspirador ligou às 23h40.' },
      { id: 'c1_vault', label: 'Nota secreta "PLANO FÊNIX" no Cofre (PIN 1908) detalhando a farsa com linha de nylon no robô aspirador.' }
    ],
    hints: [
      'Dica 1: Nem todo mundo que ameaçou Lucas estava no prédio às 23h40. Confira os horários exatos de entrada e saída no app "Portaria 402" e os pagamentos no "VeloxBank".',
      'Dica 2: O CofreNotas pede um PIN de 4 dígitos (DDMM) com o dia e mês em que a VeloxPay foi fundada. Procure uma foto comemorativa na "Galeria"!',
      'Dica 3: Digite o PIN 1908 no CofreNotas para abrir o arquivo secreto e compare o plano com o horário de saída do Porsche de Lucas às 23h31.'
    ],
    chats: [
      {
        id: 'chat_camila',
        clueId: 'c1_camila',
        name: 'Camila ❤️ (Noiva)',
        avatar: '💍',
        role: 'Noiva de Lucas • Influencer',
        time: '23:44',
        unread: 2,
        preview: 'Lucas?? A portaria acabou de me ligar...',
        messages: [
          { dir: 'in', time: '20:12', text: 'Lucas, caiu uma notificação da conta conjunta no meu e-mail. Que transferência de R$ 250.000 é essa hoje à tarde?!' },
          { dir: 'in', time: '20:14', text: 'Se você estiver aprontando de novo nas minhas costas, eu juro que você vai sumir da minha vida hoje!' },
          { dir: 'out', time: '20:19', text: 'Calma amor, é pagamento de fornecedor da empresa. Te explico quando você voltar do evento beneficente.' },
          { dir: 'in', time: '23:35', text: 'Tô saindo da mesa do leilão aqui no Hotel Unique agora. Daqui a 30 min chego em casa. Deixa uma taça de vinho pra mim.' },
          { dir: 'in', time: '23:44', text: 'Lucas?? A portaria acabou de me ligar falando de vidro quebrado! Me atende!!' }
        ]
      },
      {
        id: 'chat_rafael',
        clueId: 'c1_rafael',
        name: 'Rafael Torres (Sócio CFO)',
        avatar: '💼',
        role: 'Sócio e Diretor Financeiro da VeloxPay',
        time: '23:26',
        unread: 1,
        preview: 'Você tá louco cara, eu vou embora...',
        messages: [
          { dir: 'in', time: '22:08', text: 'Acabei de ver o pré-relatório da auditoria no e-mail. Faltam R$ 8,4 MILHÕES do caixa e tá assinado com o meu token?!' },
          { dir: 'out', time: '22:09', text: 'Sinto muito, Rafa. Segunda-feira às 8h vou entregar tudo pra Polícia Federal.' },
          {
            dir: 'in',
            time: '22:11',
            audioDuration: '0:14',
            audioTranscript: '"Lucas, NÃO faz isso! Eu nunca toquei nesse dinheiro, alguém clonou minha chave! Você vai destruir nós dois! Tô subindo aí às 23h pra gente resolver isso cara a cara!"'
          },
          { dir: 'in', time: '23:26', text: 'Você tá irredutível e frio demais. Acabei de entrar no elevador pra ir embora, mas segunda meu advogado vai provar que eu fui armado!' }
        ]
      },
      {
        id: 'chat_victor',
        clueId: 'c1_bank',
        name: 'Victor Braga',
        avatar: '🦈',
        role: 'Investidor / Credor Privado',
        time: '16:42',
        unread: 0,
        preview: 'Recebido. Estamos quites, garoto.',
        messages: [
          { dir: 'in', time: '11:30', text: 'Lembrando que teu prazo do empréstimo ponte de 1,2 milhão vence meia-noite. Meus rapazes não gostam de atraso.' },
          { dir: 'out', time: '16:31', text: 'Acabei de fazer a TED integral com juros. Olha tua conta.' },
          { dir: 'in', time: '16:42', text: 'Recebido. R$ 1.200.000 na conta. Estamos 100% quites, garoto. Bom fim de semana.' }
        ]
      },
      {
        id: 'chat_marina',
        clueId: 'c1_marina',
        name: 'Marina S. (Consultoria)',
        avatar: '✈️',
        role: 'Consultora Tributária Internacional',
        time: '23:27',
        unread: 0,
        preview: 'Não esquece de apagar a nota do Cofre!',
        messages: [
          { dir: 'in', time: '21:40', text: 'Tudo confirmado aqui no hangar de Jundiaí para 23h50. O comandante já abasteceu.' },
          { dir: 'out', time: '22:50', text: 'O Rafael acabou de chegar no prédio. Vai fazer o escândalo perfeito nas câmeras do hall.' },
          { dir: 'in', time: '23:27', text: 'Vi que ele já desceu. Desce direto pela escada pro Subsolo 2! Ah, NÃO ESQUECE de apagar a nota do Cofre antes de largar esse celular aí!' }
        ]
      }
    ],
    photos: [
      {
        id: 'p1_trophy',
        clueId: 'c1_trophy',
        title: 'Troféu Fundação VeloxPay',
        img: 'assets/photos/p1_trophy.jpg',
        exif: '19/08/2026 • Sede VeloxPay Faria Lima',
        description: 'Foto de um troféu de acrílico na mesa de Lucas. Na placa metálica está gravado em destaque: "VELOXPAY — FUNDADA EM 19 DE AGOSTO (19/08) — RUMO AO BILHÃO".',
        svg: `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
          <defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e293b"/><stop offset="100%" stop-color="#090d16"/></linearGradient></defs>
          <rect width="300" height="300" fill="url(#g1)"/>
          <polygon points="105,55 195,55 180,185 120,185" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="3"/>
          <text x="150" y="112" fill="#fff" font-size="22" font-weight="900" text-anchor="middle" font-family="sans-serif">VELOXPAY</text>
          <text x="150" y="138" fill="#38bdf8" font-size="11" font-weight="700" text-anchor="middle" font-family="monospace">FINTECH AWARD</text>
          <rect x="70" y="185" width="160" height="68" rx="8" fill="#1e1b4b" stroke="#f59e0b" stroke-width="3"/>
          <text x="150" y="210" fill="#fde68a" font-size="11" font-weight="700" text-anchor="middle" font-family="sans-serif">FUNDADA OFICIALMENTE EM</text>
          <text x="150" y="236" fill="#fbbf24" font-size="20" font-weight="900" text-anchor="middle" font-family="monospace">19 DE AGOSTO</text>
        </svg>`
      },
      {
        id: 'p1_robot',
        clueId: 'c1_logs',
        title: 'Teste Sala Estar (22h15)',
        img: 'assets/photos/p1_robot.jpg',
        exif: 'Hoje, 22:15 • Cobertura 402 (GPS Local)',
        description: 'Foto tirada pelo próprio Lucas às 22h15 da sala de estar. Mostra uma taça de vinho tinto equilibrada bem na beirada da mesa de centro e um carretel de linha de nylon transparente próximo à base do robô aspirador.',
        svg: `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="300" height="300" fill="#121624"/>
          <rect x="25" y="130" width="145" height="22" rx="4" fill="#334155"/>
          <rect x="40" y="152" width="12" height="90" fill="#1e293b"/>
          <path d="M142,88 L168,88 L163,115 Q155,124 147,115 Z" fill="#be123c" stroke="#fda4af" stroke-width="2"/>
          <line x1="155" y1="118" x2="155" y2="130" stroke="#fda4af" stroke-width="3"/>
          <circle cx="230" cy="225" r="38" fill="#1f2937" stroke="#10b981" stroke-width="3"/>
          <circle cx="230" cy="225" r="8" fill="#10b981"/>
          <line x1="155" y1="128" x2="215" y2="210" stroke="#93c5fd" stroke-width="2" stroke-dasharray="4,3"/>
          <text x="150" y="42" fill="#94a3b8" font-size="12" text-anchor="middle" font-family="monospace">IMG_4892.HEIC • 22:15</text>
          <text x="230" y="278" fill="#34d399" font-size="11" text-anchor="middle" font-family="sans-serif">RoboClean X1</text>
        </svg>`
      },
      {
        id: 'p1_camila_selfie',
        clueId: 'c1_camila',
        title: 'Foto Recebida — Camila',
        img: 'assets/photos/p1_camila_selfie.jpg',
        exif: 'Hoje, 23:35 • Hotel Unique, São Paulo',
        description: 'Selfie enviada por Camila no jantar beneficente às 23h35. Ao fundo aparece o relógio do palco marcando 23h35, comprovando que ela estava a 4 km da cobertura no momento do incidente.',
        svg: `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="300" height="300" fill="#1e132a"/>
          <rect x="45" y="40" width="210" height="75" rx="10" fill="#311042" stroke="#f472b6" stroke-width="2"/>
          <text x="150" y="72" fill="#fbcfe8" font-size="13" font-weight="800" text-anchor="middle">GALA HOTEL UNIQUE</text>
          <text x="150" y="98" fill="#f472b6" font-size="18" font-weight="900" text-anchor="middle" font-family="monospace">PALCO • 23:35</text>
          <circle cx="150" cy="195" r="46" fill="#f43f5e" opacity="0.25" stroke="#fda4af" stroke-width="2"/>
          <text x="150" y="203" fill="#fff" font-size="34" text-anchor="middle">💃</text>
          <text x="150" y="268" fill="#cbd5e1" font-size="11" text-anchor="middle">GPS Verificado: Av. Brigadeiro Luís Antônio</text>
        </svg>`
      },
      {
        id: 'p1_passport',
        clueId: 'c1_marina',
        title: 'Digitalização Passaporte',
        img: 'assets/photos/p1_passport.jpg',
        exif: 'Ontem, 18:04 • Pasta Local',
        description: 'Foto de um segundo passaporte europeu (cidadania portuguesa) em nome de Lucas M. Prado, junto a duas etiquetas de mala com código ZRH (Zurique, Suíça).',
        svg: `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="300" height="300" fill="#0f172a"/>
          <rect x="65" y="45" width="140" height="195" rx="10" fill="#581c1c" stroke="#fbbf24" stroke-width="2"/>
          <text x="135" y="85" fill="#fde68a" font-size="11" font-weight="700" text-anchor="middle">UNIÃO EUROPEIA</text>
          <circle cx="135" cy="135" r="24" fill="none" stroke="#fbbf24" stroke-width="2"/>
          <text x="135" y="195" fill="#fde68a" font-size="12" font-weight="800" text-anchor="middle">PASSAPORTE</text>
          <rect x="155" y="160" width="105" height="54" rx="6" fill="#f8fafc" stroke="#e11d48" stroke-width="3"/>
          <text x="207" y="193" fill="#0f172a" font-size="22" font-weight="900" text-anchor="middle" font-family="monospace">ZRH ✈️</text>
        </svg>`
      }
    ],
    bank: {
      accountOwner: 'Lucas Mendonça • Conta Private',
      balance: 'R$ 1.420,18',
      alert: '⚠️ Limite diário utilizado: 99,8% transferido nas últimas 24h.',
      transactions: [
        { clueId: 'c1_bank', time: 'Hoje, 17:45', title: 'Pix Enviado — AeroJundiaí Táxi Aéreo', sub: 'Fretamento executivo noturno (Ref: M. Salles)', amount: '- R$ 250.000,00', type: 'out' },
        { clueId: 'c1_bank', time: 'Hoje, 16:30', title: 'TED Enviada — V. Braga Participações', sub: 'Quitação integral contrato mútuo', amount: '- R$ 1.200.000,00', type: 'out' },
        { time: 'Ontem, 19:12', title: 'Compra Cartão — Casa Náutica & Pesca', sub: 'Linha monofilamento nylon 0.40mm alta resistência', amount: '- R$ 89,90', type: 'out' },
        { time: '12 Nov', title: 'Pró-labore VeloxPay Pagamentos S.A.', sub: 'Crédito em conta', amount: '+ R$ 65.000,00', type: 'in' }
      ]
    },
    vault: {
      pin: '1908',
      clueId: 'c1_vault',
      publicNotes: [
        {
          title: '📌 Checklist de Sexta-feira',
          body: '• Quitar o Victor até as 17h para ele não ir atrás da minha família.\n• Confirmar horário do hangar com a Marina.\n• Desativar FaceID e deixar apenas lembrete padrão.'
        },
        {
          title: '🔑 Lembrete do PIN do Cofre',
          body: 'Para não esquecer: mudei a senha de 4 dígitos da Pasta Secreta para o DIA e MÊS (DDMM) da fundação oficial da VeloxPay (a mesma data gravada no meu troféu).'
        }
      ],
      secretNotes: [
        {
          title: '🔥 PLANO FÊNIX (APAGAR ANTES DE SAIR!)',
          body: '1. Usar a chave espelhada do servidor do Rafael para mandar os R$ 8,4 milhões da VeloxPay para a offshore de Cayman.\n2. Atrair o Rafael até a cobertura às 23h. Deixar ele gritar e sair furioso pelas câmeras do elevador.\n3. Às 23h28, descer pela escada de serviço até o Subsolo 2 com o passaporte português e pegar a estrada para o hangar de Jundiaí.\n4. Deixar o robô aspirador agendado para iniciar o modo Turbo às 23h40: a linha de nylon presa nele vai puxar a taça de vinho da mesa, fazendo o vizinho do 401 ouvir vidro quebrando quando eu já estiver longe!\n5. A polícia vai achar este celular reserva com as ameaças do Rafael e prendê-lo pelo meu "sequestro".'
        }
      ]
    },
    mails: [
      {
        id: 'm1_audit',
        clueId: 'c1_mail',
        sender: 'Auditoria Externa <compliance@kpm-audit.com.br>',
        time: 'Hoje, 18:02',
        subject: 'URGENTE: Transferência atípica R$ 8,4M e IP de origem',
        snippet: 'Identificamos que a remessa para Cayman usou o token de Rafael, mas partiu do IP residencial da Cobertura 402...',
        body: 'Prezado Conselho da VeloxPay,\n\nDetectamos uma remessa internacional não autorizada de R$ 8.400.000,00 para uma conta nas Ilhas Cayman.\n\nDETALHE TÉCNICO CRÍTICO: Embora a transação tenha utilizado uma cópia do certificado digital do CFO Rafael Torres, os logs de rede comprovam que a operação foi disparada a partir do Wi-Fi residencial da Cobertura 402 (residência do CEO Lucas Mendonça) ontem às 03h14 da madrugada.'
      },
      {
        id: 'm1_anniv',
        clueId: 'c1_trophy',
        sender: 'RH VeloxPay <pessoas@veloxpay.com.br>',
        time: '19 de Ago',
        subject: 'Parabéns pelo aniversário da VeloxPay! 🎉',
        snippet: 'Hoje, 19 de agosto, celebramos mais um ano desde a fundação oficial da nossa fintech...',
        body: 'Time VeloxPay,\n\nHoje, 19 de agosto (19/08), comemoramos a data oficial de fundação da VeloxPay! Obrigado ao nosso fundador Lucas por liderar essa jornada.'
      }
    ],
    logs: [
      { time: '22:55:12', text: 'Elevador Social: Entrada autorizada na Cobertura 402 — Visitante: Rafael Torres.', alert: false },
      { time: '23:24:08', text: 'Elevador Social: Rafael Torres deixou a Cobertura 402 e saiu pela portaria principal às 23:26.', alert: false },
      { time: '23:28:40', text: 'Porta de Serviço 402: Trancada pelo lado de fora com chave física.', alert: false },
      { time: '23:31:05', clueId: 'c1_logs', text: 'Garagem Subsolo 2 (TAG SemParar): Saída do veículo Porsche Macan (Placa LUC-4A02) pertencente a Lucas Mendonça.', alert: true },
      { time: '23:40:00', clueId: 'c1_logs', text: 'Automação SmartHome: Robô Aspirador (RoboClean X1) iniciou rotina agendada "Turbo Sala".', alert: true },
      { time: '23:40:09', text: 'Interfone Portaria: Morador do apto 401 reportou barulho agudo de vidro estilhaçando no piso superior.', alert: true }
    ],
    quiz: [
      {
        question: '1. Quem é o verdadeiro mentor por trás do incidente na Cobertura 402?',
        options: [
          'Rafael Torres (o sócio CFO que foi até a cobertura às 23h para destruir provas da auditoria)',
          'Camila Prado (a noiva enfurecida que descobriu o Pix de R$ 250 mil na conta conjunta)',
          'O próprio Lucas Mendonça (forjou o próprio sumiço com ajuda de Marina Salles)',
          'Victor Braga (credor privado que cobrava a dívida de R$ 1,2 milhão até a meia-noite)'
        ],
        correctIndex: 2
      },
      {
        question: '2. Qual prova técnica desmonta a farsa do horário das 23h40?',
        options: [
          'A selfie de Camila no jantar do Hotel Unique às 23h35 com o relógio do palco ao fundo',
          'O Porsche de Lucas saiu da garagem do Subsolo 2 às 23h31 (9 min ANTES do vidro quebrar)',
          'A bateria do celular estar em 14% e o e-mail do RH enviado em agosto sobre a fundação',
          'O comprovante de TED de R$ 1,2 milhão feito às 16h30 para Victor Braga Participações'
        ],
        correctIndex: 1
      },
      {
        question: '3. Como o som de vidro quebrando às 23h40 foi produzido com o apartamento já vazio?',
        options: [
          'Rafael atirou uma pedra pela varanda antes de descer pelo elevador social às 23h24',
          'O vento forte da cobertura derrubou a janela de vidro da sala sobre a mesa de centro',
          'O robô aspirador ligou às 23h40 e puxou uma linha de nylon presa à taça de vinho',
          'Um efeito sonoro gravado tocou no volume máximo pela caixa Bluetooth da sala de estar'
        ],
        correctIndex: 2
      }
    ],
    conclusion: 'CASO ENCERRADO COM SUCESSO! Lucas Mendonça desviou R$ 8,4 milhões usando o Wi-Fi da própria cobertura com uma credencial clonada do sócio Rafael. Para escapar da Polícia Federal e incriminar Rafael, Lucas agendou o robô aspirador para derrubar uma taça de vinho com linha de nylon às 23h40 — enquanto ele já havia fugido pelo Subsolo 2 às 23h31 rumo a um jatinho em Jundiaí com Marina Salles! Graças ao seu laudo, a PF interceptou o voo antes da decolagem.'
  },

  /* ================= CASO 02 (VIP — COMPLETO E JOGÁVEL!) ================= */
  {
    id: 'case_02',
    number: 'CASO #02',
    title: 'Último Brinde em Gramado',
    difficulty: '⭐⭐⭐ Difícil',
    duration: '12–18 min',
    isFree: true,
    freeRetries: false,
    retryPrice: '1,90',
    playable: true,
    priceSingle: '0,00',
    teaser: 'Um temido crítico gastronômico entra em coma minutos após brindar em um chalé na Serra Gaúcha. Três pessoas estavam à mesa — e todos beberam da mesma garrafa.',
    deviceName: 'Galaxy S25 Ultra de Henrique',
    clockTime: '22:48',
    clockDate: 'Sábado, 22 de Julho',
    battery: '🔋 27%',
    logsAppLabel: 'Chalé Smart',
    briefing: {
      victim: 'Henrique Valente (38 anos), crítico gastronômico e empresário',
      location: 'Chalé Araucária — Gramado (RS)',
      incidentTime: 'Sábado, 22h15',
      summary: 'Durante um jantar íntimo em seu chalé em Gramado, Henrique brindou com um licor artesanal trazido pelo Chef Otávio. Todos à mesa beberam da mesma garrafa, mas apenas Henrique desmaiou às 22h15 com intoxicação aguda por sedativo.\n\nEstavam presentes: Beatriz (irmã endividada), Chef Otávio (rival humilhado por Henrique) e Diego (assistente pessoal). Investigue o celular de Henrique e descubra quem o envenenou e como!'
    },
    notifications: [
      {
        app: 'bank',
        source: '🏦 VeloxBank • 19:32',
        text: 'Alerta de Fraude: Compra de R$ 94.000,00 no Cartão Corporativo Adicional (Portador: DIEGO M.).'
      },
      {
        app: 'chat',
        source: '💬 ZapChat • 22:28',
        text: 'Beatriz (Irmã): "A ambulância já tá levando ele pro hospital! Polícia trancou o chalé!"'
      }
    ],
    clues: [
      { id: 'c2_otavio', label: 'Chef Otávio trouxe o licor, mas todos beberam da mesma garrafa sem passar mal.' },
      { id: 'c2_diego_bank', label: 'Extrato do VeloxBank revela R$ 184 mil desviados por Diego no cartão corporativo para corretora cripto.' },
      { id: 'c2_suite_mail', label: 'Reserva do Hotel Alpestre confirma Suíte Favorita nº 24 no mês 07 (Julho) -> PIN 2407.' },
      { id: 'c2_photo_ice', label: 'Foto do brinde às 22h05 mostra que APENAS o copo de Henrique tinha uma esfera grande de gelo.' },
      { id: 'c2_logs_pantry', label: 'Log do Chalé Smart mostra Diego abrindo o freezer da despensa sozinho às 20h40 com código de staff.' },
      { id: 'c2_vault', label: 'Nota no Cofre (PIN 2407): Henrique confrontou Diego às 20h10 e avisou que entregaria ele à polícia após o jantar.' }
    ],
    hints: [
      'Dica 1: Se todos beberam da mesma garrafa de licor do Chef Otávio e só Henrique passou mal, o veneno NÃO estava na garrafa. Olhe com atenção a foto das taças na Galeria!',
      'Dica 2: Para abrir o CofreNotas, junte o número da Suíte favorita de Henrique (veja no MailBox) com o mês de Julho (07).',
      'Dica 3: O PIN é 2407. Cruzar a nota secreta com o acesso ao freezer da despensa às 20h40 revela como o sedativo chegou apenas ao copo de Henrique.'
    ],
    chats: [
      {
        id: 'c2_chat_otavio',
        clueId: 'c2_otavio',
        name: 'Chef Otávio',
        avatar: '🍷',
        role: 'Chef Executivo Convidado',
        time: '19:50',
        unread: 0,
        preview: 'Estou levando meu licor de figo pra selar a paz.',
        messages: [
          { dir: 'in', time: '18:20', text: 'Henrique, tua crítica no mês passado quase faliu meu bistrô, mas aceitei teu convite hoje pra virarmos essa página.' },
          { dir: 'in', time: '19:50', text: 'Estou chegando no chalé e levando uma garrafa lacrada do meu licor artesanal para brindarmos todos juntos.' }
        ]
      },
      {
        id: 'c2_chat_diego',
        clueId: 'c2_logs_pantry',
        name: 'Diego (Assistente)',
        avatar: '🧊',
        role: 'Assistente Pessoal de Henrique',
        time: '21:55',
        unread: 0,
        preview: 'Já deixei sua esfera de gelo especial pronta Chefe.',
        messages: [
          { dir: 'out', time: '20:05', text: 'Diego, recebi um alerta absurdo do banco sobre o cartão adicional que fica com você. Precisamos ter uma conversa muito séria assim que os convidados forem embora às 22h30.' },
          { dir: 'in', time: '20:12', text: 'Chefe, por favor, posso explicar tudo! Não chama a polícia ainda, vamos conversar depois do jantar.' },
          { dir: 'in', time: '21:55', text: 'Como o senhor só bebe licor com esfera de gelo cristalino e os outros preferem puro, já preparei a sua esfera separada na fôrma especial do freezer.' }
        ]
      },
      {
        id: 'c2_chat_bia',
        name: 'Beatriz (Irmã)',
        avatar: '🧣',
        role: 'Irmã de Henrique',
        time: '22:28',
        unread: 1,
        preview: 'A ambulância já tá levando ele!',
        messages: [
          { dir: 'in', time: '17:10', text: 'Mano, obrigada por me receber em Gramado. Prometo te pagar aquele empréstimo da loja até dezembro.' },
          { dir: 'in', time: '22:28', text: 'Meu Deus, eu, o Otávio e o Diego bebemos da mesma garrafa e estamos bem, por que só o Henrique caiu?!' }
        ]
      }
    ],
    photos: [
      {
        id: 'p2_glasses',
        clueId: 'c2_photo_ice',
        title: 'Foto do Brinde na Lareira',
        img: 'assets/photos/p2_glasses.jpg',
        exif: 'Hoje, 22:05 • Sala da Lareira',
        description: 'Foto tirada por Henrique do brinde. Há 4 cálices com o mesmo licor âmbar. Três cálices estão sem gelo; APENAS o cálice em frente a Henrique contém uma grande esfera redonda de gelo derretendo.',
        svg: `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="300" height="300" fill="#1a120b"/>
          <text x="150" y="42" fill="#fde68a" font-size="13" font-weight="800" text-anchor="middle">BRINDE • 22:05</text>
          <rect x="45" y="135" width="44" height="58" rx="6" fill="#92400e" stroke="#fbbf24" stroke-width="2"/>
          <rect x="105" y="135" width="44" height="58" rx="6" fill="#92400e" stroke="#fbbf24" stroke-width="2"/>
          <rect x="165" y="135" width="54" height="66" rx="8" fill="#b45309" stroke="#38bdf8" stroke-width="3"/>
          <circle cx="192" cy="166" r="16" fill="#bae6fd" opacity="0.85"/>
          <text x="192" y="226" fill="#38bdf8" font-size="11" font-weight="800" text-anchor="middle">HENRIQUE (COM GELO)</text>
        </svg>`
      }
    ],
    bank: {
      accountOwner: 'Henrique Valente • Conta Black',
      balance: 'R$ 412.890,00',
      alert: '🚨 Cartão Corporativo Adicional (Diego M.) bloqueado por suspeita de desvio às 19h40.',
      transactions: [
        { clueId: 'c2_diego_bank', time: 'Hoje, 19:30', title: 'Cartão Adicional (Diego M.) — CryptoFast', sub: 'Compra não reconhecida pelo titular', amount: '- R$ 94.000,00', type: 'out' },
        { clueId: 'c2_diego_bank', time: 'Ontem, 23:15', title: 'Cartão Adicional (Diego M.) — CryptoFast', sub: 'Compra não reconhecida pelo titular', amount: '- R$ 90.000,00', type: 'out' }
      ]
    },
    vault: {
      pin: '2407',
      clueId: 'c2_vault',
      publicNotes: [
        {
          title: '🔑 Lembrete de PIN',
          body: 'PIN de 4 dígitos: Número da minha Suíte Master favorita no Hotel Alpestre + número do mês deste Festival de Inverno (Julho = 07).'
        }
      ],
      secretNotes: [
        {
          title: '🚨 Dossiê Desfalque Diego (20h10)',
          body: 'Acabei de puxar as faturas ocultas. Meu próprio assistente Diego desviou R$ 184 mil para uma carteira cripto achando que eu não veria no feriado.\n\nJá bloqueei o cartão e avisei que conversaremos às 22h30. Assim que o Otávio e a Bia saírem, vou acionar o delegado de Gramado.'
        }
      ]
    },
    mails: [
      {
        id: 'm2_hotel',
        clueId: 'c2_suite_mail',
        sender: 'Concierge Alpestre <reservas@alpestregramado.com.br>',
        time: '18 de Jul (Mês 07)',
        subject: 'Sua Suíte Master 24 aguarda sua próxima visita em Julho!',
        snippet: 'Prezado Sr. Henrique, deixamos sua tradicional Suíte 24 pré-reservada para o Festival de Julho (07)...',
        body: 'Prezado Sr. Henrique Valente,\n\nSabemos o quanto o senhor aprecia sua tradicional SUÍTE 24 durante o Festival de Inverno de JULHO (mês 07). Caso queira estender sua estadia além do chalé, estamos à disposição!'
      }
    ],
    logs: [
      { time: '19:52:10', text: 'Portão Principal: Chegada do convidado Chef Otávio com garrafa lacrada.', alert: false },
      { time: '20:40:18', clueId: 'c2_logs_pantry', text: 'Despensa & Freezer: Acesso destrancado com PIN de Staff #02 (Diego M.). Permanência: 6 minutos.', alert: true },
      { time: '21:58:02', text: 'Adega Principal: Henrique abriu o lacre original da garrafa de licor na frente de todos.', alert: false }
    ],
    quiz: [
      {
        question: '1. Quem tentou silenciar Henrique Valente durante o jantar?',
        options: [
          'Chef Otávio (por vingança pela crítica gastronômica que quase faliu o bistrô dele)',
          'Beatriz (para não precisar quitar o empréstimo da loja que venceria em dezembro)',
          'Diego, o assistente pessoal (para impedir a denúncia do desvio de R$ 184 mil)',
          'Ninguém: foi uma intoxicação alimentar acidental causada pelo licor de figo artesanal'
        ],
        correctIndex: 2
      },
      {
        question: '2. Como apenas Henrique foi envenenado se todos beberam da mesma garrafa lacrada?',
        options: [
          'O veneno estava congelado dentro da esfera de gelo preparada só para Henrique',
          'Otávio trocou a garrafa lacrada na adega quando todos estavam distraídos na lareira',
          'Henrique era alérgico a figo e sofreu uma reação anafilática fulminante após o brinde',
          'O sedativo foi passado na borda do guardanapo de pano colocado no lugar de Henrique'
        ],
        correctIndex: 0
      },
      {
        question: '3. Qual foi o motivo imediato do crime naquela noite?',
        options: [
          'Disputa pela herança antecipada do chalé de inverno em Gramado na Serra Gaúcha',
          'Henrique descobriu o desvio de R$ 184 mil às 19h30 e avisou que falaria com Diego',
          'Briga antiga por causa de uma estrela gastronômica perdida no festival de inverno',
          'Discussão acalorada sobre a venda das ações da empresa durante o jantar na lareira'
        ],
        correctIndex: 1
      }
    ],
    conclusion: 'BRILHANTE DEDUÇÃO! Diego entrou em pânico quando Henrique bloqueou o cartão às 19h40 após descobrir o furto de R$ 184 mil. Sabendo que Henrique era o único que tomava licor com esfera de gelo, Diego entrou na despensa às 20h40 e dissolveu sedativo na água da fôrma rápida de gelo. Todos beberam da mesma garrafa, mas apenas Henrique ingeriu o gelo adulterado!'
  },

  /* ================= CASO 03 (R$ 2,90 — COMPLETO E JOGÁVEL!) ================= */
  {
    id: 'case_03',
    number: 'CASO #03',
    title: 'O Grupo Secreto do Condomínio',
    difficulty: '⭐⭐⭐⭐ Especialista',
    duration: '15–20 min',
    isFree: false,
    freeRetries: false,
    retryPrice: '1,90',
    playable: true,
    priceSingle: '2,90',
    teaser: 'Um perfil anônimo chantageia moradores de um condomínio de luxo exigindo R$ 50 mil até meia-noite — até o celular do próprio chantagista ser achado no fundo da piscina.',
    deviceName: 'Aparelho Anônimo ("Síndico Sombra")',
    clockTime: '00:18',
    clockDate: 'Domingo, 16 de Novembro',
    battery: '🔋 9%',
    logsAppLabel: 'Reserva Smart',
    briefing: {
      victim: 'Identidade desconhecida ("O Síndico Sombra")',
      location: 'Piscina Aquecida — Condomínio Reserva Imperial',
      incidentTime: 'Meia-noite (00h04)',
      summary: 'Durante toda a noite de sábado, um chantagista usando um chip anônimo extorquiu moradores ricos do condomínio exigindo R$ 50 mil para não vazar segredos no grupo dos 200 condôminos.\n\nÀs 00h02 as luzes da piscina apagaram. Às 00h12 o vigia ouviu gritos, viu um vulto correndo e resgatou ESTE celular à prova d\'água no fundo da piscina. Descubra QUEM era o chantagista e QUEM o atacou na piscina!'
    },
    notifications: [
      {
        app: 'chat',
        source: '💬 ZapChat • 23:54',
        text: 'Enzo (Casa 22): "Mano fiquei preso na blitz da Lei Seca na Av. Europa! Não vaza o vídeo!!"'
      },
      {
        app: 'logs',
        source: '🏢 Reserva Smart • 00:04',
        text: 'Alerta do Aparelho: Detecção de impacto brusco e submersão na Área da Piscina.'
      }
    ],
    clues: [
      { id: 'c3_patricia_chat', label: 'Síndica Patrícia (Casa 08) descobriu às 23h30 que os documentos vazados saíram do PC da Administração.' },
      { id: 'c3_enzo_blitz', label: 'Enzo (Casa 22) ficou preso em uma blitz fora do condomínio às 23h51 e não chegou à piscina.' },
      { id: 'c3_bank_fabio', label: 'Extrato da conta laranja repassou R$ 48.000 da extorsão direto para o CPF de Fábio Nogueira (Casa 31).' },
      { id: 'c3_photo_cap', label: 'Foto disparada na queda à 00h04 mostra o boné verde "TÊNIS CLUBE #08" pertencente à Casa 08.' },
      { id: 'c3_mail_wedding', label: 'E-mail de bodas confirma data de casamento 15 de Novembro (15/11 -> PIN 1511).' },
      { id: 'c3_logs_pool', label: 'Catraca da piscina registrou entrada da TAG Casa 08 (Patrícia) às 23h58 e apagão agendado por admin_fabio31.' },
      { id: 'c3_vault', label: 'Nota no Cofre (PIN 1511) confirma que o subsíndico Fábio Nogueira era o chantagista.' }
    ],
    hints: [
      'Dica 1: Você precisa descobrir duas coisas: quem é o dono deste celular (veja para onde o dinheiro do VeloxBank foi transferido!) e quem entrou na piscina às 23h58 (veja o app Reserva Smart).',
      'Dica 2: O PIN do CofreNotas é o dia e mês (DDMM) das bodas de casamento do dono do aparelho. Confira a caixa de entrada do MailBox!',
      'Dica 3: Use o PIN 1511 no CofreNotas e veja na Galeria a foto disparada à 00h04 mostrando o boné #08.'
    ],
    chats: [
      {
        id: 'c3_chat_marcelo',
        name: 'Dr. Marcelo (Casa 14)',
        avatar: '🩺',
        role: 'Morador • Cirurgião',
        time: '22:41',
        unread: 0,
        preview: 'Pronto, paguei os 50 mil. Apaga essas fotos.',
        messages: [
          { dir: 'out', time: '21:15', text: 'Tem até meia-noite pra mandar R$ 50 mil na chave Pix, doutor. Ou o hospital inteiro vê onde você estava durante o plantão.' },
          { dir: 'in', time: '22:41', text: 'Pronto, fiz o Pix de R$ 50.000. Cumpra sua palavra e apague isso.' }
        ]
      },
      {
        id: 'c3_chat_patricia',
        clueId: 'c3_patricia_chat',
        name: 'Patrícia Síndica (Casa 08)',
        avatar: '🎾',
        role: 'Síndica Oficial do Condomínio',
        time: '23:32',
        unread: 1,
        preview: 'Eu sei que você tem acesso à sala da administração!',
        messages: [
          { dir: 'out', time: '22:00', text: 'R$ 50 mil até meia-noite ou a planilha real da reforma da quadra de tênis vai pro grupo do condomínio.' },
          { dir: 'in', time: '23:32', text: 'Olhei os metadados do PDF que você me mandou. Ele foi exportado do computador interno da Administração! Só EU e o subsíndico Fábio temos a chave daquela sala. Eu vou descobrir quem é você agora mesmo!' }
        ]
      },
      {
        id: 'c3_chat_enzo',
        clueId: 'c3_enzo_blitz',
        name: 'Enzo (Casa 22)',
        avatar: '🏎️',
        role: 'Morador • Influenciador',
        time: '23:54',
        unread: 1,
        preview: 'Fiquei preso na blitz da Lei Seca na Av. Europa!',
        messages: [
          { dir: 'in', time: '23:05', text: 'Cara, meu pai bloqueou meu Pix, mas te entrego meu Rolex Submariner na beira da piscina à meia-noite no escuro.' },
          { dir: 'out', time: '23:10', text: 'Meia-noite em ponto perto da borda funda. As luzes vão apagar por 4 minutos.' },
          { dir: 'in', time: '23:54', text: 'Mano deu ruim!! Fiquei preso na blitz da Lei Seca aqui na Av. Europa a 10 km do condomínio, guincharam o carro! Me dá mais 1 hora, não vaza o vídeo!!' }
        ]
      }
    ],
    photos: [
      {
        id: 'p3_reflection',
        clueId: 'c3_mail_wedding',
        title: 'Foto Monitor Administração',
        img: 'assets/photos/p3_reflection.jpg',
        exif: 'Ontem, 23:10 • Sala Administração',
        description: 'Foto da tela do computador da administração com as notas fiscais da quadra. No canto inferior do monitor há um post-it amarelo escrito: "Jantar Bodas Carla — 15/11" ao lado de uma chave com chaveiro "CASA 31".',
        svg: `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="300" height="300" fill="#0b1120"/>
          <rect x="30" y="35" width="240" height="155" rx="8" fill="#1e293b" stroke="#475569" stroke-width="4"/>
          <text x="150" y="95" fill="#93c5fd" font-size="13" font-weight="800" text-anchor="middle">PC ADMINISTRAÇÃO</text>
          <text x="150" y="120" fill="#e2e8f0" font-size="11" text-anchor="middle">Nota_Quadra_Tenis_Superfaturada.pdf</text>
          <rect x="175" y="155" width="88" height="62" fill="#fde047" transform="rotate(-4 175 155)"/>
          <text x="218" y="180" fill="#1e293b" font-size="10" font-weight="800" text-anchor="middle">BODAS CARLA</text>
          <text x="218" y="202" fill="#be123c" font-size="17" font-weight="900" text-anchor="middle" font-family="monospace">15/11</text>
          <text x="85" y="245" fill="#94a3b8" font-size="12" font-weight="700">🔑 Chaveiro: CASA 31</text>
        </svg>`
      },
      {
        id: 'p3_drop',
        clueId: 'c3_photo_cap',
        title: 'Disparo Acidental 00h04',
        img: 'assets/photos/p3_drop.jpg',
        exif: 'Hoje, 00:04 • Borda da Piscina',
        description: 'Foto borrada disparada pelo botão lateral durante a luta na beira da piscina antes do aparelho cair na água. Mostra uma mão empurrando o dono do celular e um boné branco e verde bordado "TÊNIS CLUBE #08".',
        svg: `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="300" height="300" fill="#041e2b"/>
          <circle cx="150" cy="145" r="75" fill="#065f46" stroke="#34d399" stroke-width="3"/>
          <text x="150" y="140" fill="#fff" font-size="14" font-weight="900" text-anchor="middle">TÊNIS CLUBE</text>
          <text x="150" y="172" fill="#fde047" font-size="28" font-weight="900" text-anchor="middle" font-family="monospace">CASA #08</text>
          <text x="150" y="265" fill="#38bdf8" font-size="11" text-anchor="middle" font-family="monospace">00:04:11 • FLASH AUTOMÁTICO</text>
        </svg>`
      }
    ],
    bank: {
      accountOwner: 'K. Oliveira Serviços (Conta Digital)',
      balance: 'R$ 2.000,00',
      alert: '⚠️ Repasse automático ativado para conta titular vinculada.',
      transactions: [
        { clueId: 'c3_bank_fabio', time: '22:45', title: 'Pix Enviado — Fábio Nogueira (Casa 31)', sub: 'Repasse para conta pessoal do Subsíndico', amount: '- R$ 48.000,00', type: 'out' },
        { time: '22:40', title: 'Pix Recebido — Marcelo A. M.', sub: 'Chave aleatória', amount: '+ R$ 50.000,00', type: 'in' }
      ]
    },
    vault: {
      pin: '1511',
      clueId: 'c3_vault',
      publicNotes: [
        {
          title: '🔑 Lembrete PIN',
          body: 'Mesma senha de 4 dígitos do alarme lá de casa: dia e mês (DDMM) do meu aniversário de casamento com a Carla.'
        }
      ],
      secretNotes: [
        {
          title: '💰 Lista de Alvos do Condomínio (Fábio - Casa 31)',
          body: 'Usando minha senha de subsíndico na administração, peguei as multas abafadas do Enzo, o ponto falso do Dr. Marcelo e a nota superfaturada da Patrícia.\n\nIncluí a Patrícia nos alvos para ela jamais suspeitar de mim. À meia-noite desligo o disjuntor da piscina pelo app admin_fabio31 para pegar o Rolex do Enzo no escuro.'
        }
      ]
    },
    mails: [
      {
        id: 'm3_bodas',
        clueId: 'c3_mail_wedding',
        sender: 'Restaurante Fasano <reservas@fasano.com.br>',
        time: '14 de Nov',
        subject: 'Confirmação Jantar de Bodas — Sr. Fábio & Sra. Carla (15/11)',
        snippet: 'Sua mesa para celebrar o aniversário de casamento em 15 de novembro (15/11) foi confirmada...',
        body: 'Prezado Sr. Fábio Nogueira,\n\nConfirmamos sua reserva especial para celebrar suas bodas de casamento na data 15 de Novembro (15/11).'
      }
    ],
    logs: [
      { time: '23:51:04', clueId: 'c3_enzo_blitz', text: 'Portaria Veículos: Veículo de Enzo (Casa 22) encontra-se FORA do condomínio desde as 21h10 (sem retorno registrado).', alert: false },
      { time: '23:58:19', clueId: 'c3_logs_pool', text: 'Catraca Área da Piscina: Entrada liberada via TAG Biométrica — Moradora: Patrícia (Casa 08 - Síndica).', alert: true },
      { time: '00:02:00', clueId: 'c3_logs_pool', text: 'Automação Predial: Iluminação da piscina desligada remotamente pelo login "admin_fabio31" (Subsíndico).', alert: true },
      { time: '00:04:12', text: 'Sensor Hidráulico: Queda de objeto/impacto na borda funda da piscina.', alert: true }
    ],
    quiz: [
      {
        question: '1. Quem era na verdade o chantagista anônimo "Síndico Sombra"?',
        options: [
          'Enzo (o influenciador da Casa 22 que prometeu entregar o relógio Rolex na piscina)',
          'Dr. Marcelo (o cirurgião da Casa 14 que simulou ter pago R$ 50 mil na chave Pix)',
          'Fábio Nogueira (subsíndico da Casa 31, que recebeu os R$ 48 mil da conta laranja)',
          'O vigia noturno da piscina que conhecia todos os horários e senhas do condomínio'
        ],
        correctIndex: 2
      },
      {
        question: '2. Quem emboscou Fábio na beira da piscina no escuro e derrubou o celular na água?',
        options: [
          'Patrícia, síndica da Casa 08 (entrou às 23h58 e seu boné #08 saiu na foto da queda)',
          'Enzo, que chegou escondido pelo muro dos fundos para não entregar o relógio Rolex',
          'Carla, esposa de Fábio, após descobrir as mensagens comprometedoras no aparelho',
          'Fábio escorregou sozinho na borda molhada da piscina durante o apagão das 00h02'
        ],
        correctIndex: 0
      },
      {
        question: '3. Por que Enzo (Casa 22) não poderia estar na piscina à meia-noite?',
        options: [
          'Ele estava dormindo na Casa 22 após tomar remédios para insônia logo após o jantar',
          'Ele ficou retido em uma blitz da Lei Seca fora do condomínio às 23h51 sem retornar',
          'Ele já tinha quitado a chantagem de R$ 50 mil via Pix antes do apagão da piscina',
          'Ele não tinha a TAG biométrica necessária para abrir a catraca da área da piscina'
        ],
        correctIndex: 1
      }
    ],
    conclusion: 'CASO SOLUCIONADO! O subsíndico Fábio Nogueira (Casa 31) usou o acesso da administração para chantagear os próprios vizinhos e agendou o apagão da piscina para receber o Rolex de Enzo. Porém, Enzo ficou preso numa blitz fora do condomínio, enquanto a síndica Patrícia (Casa 08) deduziu que o vazamento vinha de Fábio, seguiu-o até a piscina às 23h58 e entrou em luta corporal com ele para tomar o aparelho, que caiu na água!'
  },

  /* ================= TEMPORADA 1: CATÁLOGO EXPANDIDO (CASOS 04 A 10 — PACOTE VIP) ================= */
  /* ================= CASO 04 (R$ 2,90 — COMPLETO E JOGÁVEL!) ================= */
  {
    id: 'case_04',
    number: 'CASO #04',
    title: 'Voo Noturno 714',
    difficulty: '⭐⭐⭐⭐ Especialista',
    duration: '18–22 min',
    isFree: false,
    freeRetries: false,
    retryPrice: '1,90',
    playable: true,
    priceSingle: '2,90',
    teaser: 'Uma herdeira desaparece na sala VIP de Guarulhos 12 minutos antes do embarque internacional, deixando um celular com duas identidades.',
    deviceName: 'iPhone 15 de Helena V.',
    clockTime: '23:42',
    clockDate: 'Quinta-feira, 20 de Novembro',
    battery: '🔋 19%',
    logsAppLabel: 'GRU Terminal 3',
    briefing: {
      victim: 'Helena Vasconcelos (27 anos), herdeira do Grupo Vasconcelos',
      location: 'Sala VIP Star — Aeroporto de Guarulhos (Terminal 3)',
      incidentTime: 'Quinta-feira, 23h18',
      summary: 'Helena deveria embarcar no Voo 714 para Paris às 23h30. Às 23h18, as câmeras do saguão falharam por 4 minutos durante um alarme falso de incêndio. Quando a energia voltou, Helena havia sumido e este celular foi encontrado no sofá da Sala VIP.\n\nO mais estranho: o sistema da Polícia Federal mostra que o passaporte de Helena PASSOU pelo portão de embarque às 23h25 — mas o voo decolou sem a bagagem dela! Descubra o que aconteceu.'
    },
    notifications: [
      {
        app: 'chat',
        source: '💬 ZapChat • 23:28',
        text: 'Dr. Augusto (Pai): "Helena, a segurança do aeroporto me ligou! Onde você se meteu?!"'
      },
      {
        app: 'logs',
        source: '🏢 GRU Terminal 3 • 23:25',
        text: 'Portão 308: Embarque biométrico registrado — Passageira: Helena Vasconcelos.'
      }
    ],
    clues: [
      { id: 'c4_pai_chat', label: 'Pai de Helena (Dr. Augusto) exigia que ela assinasse a venda da empresa em Paris amanhã.' },
      { id: 'c4_clara_chat', label: 'Assistente Clara Mendes tem a mesma altura e recebeu peruca loira e passaporte diplomático reserva.' },
      { id: 'c4_bank_pix', label: 'Pix de R$ 180.000 enviado às 21h10 para "C. Mendes" com descrição "Acordo Silêncio Paris".' },
      { id: 'c4_photo_pass', label: 'Foto na Galeria mostra dois passaportes idênticos na capa, mas um em nome de "Beatriz Lemos" (09/05).' },
      { id: 'c4_mail_clinic', label: 'E-mail confirma que o PIN do cofre é a data de nascimento da nova identidade: 09 de Maio (0905).' },
      { id: 'c4_logs_crew', label: 'Log GRU Terminal 3: Crachá de serviço #884 saiu pela Porta de Tripulação às 23h21 durante o alarme.' },
      { id: 'c4_vault', label: 'Nota no Cofre (PIN 0905) revela a troca de identidades: Clara embarcou como Helena para ganhar tempo.' }
    ],
    hints: [
      'Dica 1: Se o passaporte de Helena passou no portão às 23h25, mas ela não queria ir a Paris, quem embarcou no lugar dela? Veja o ZapChat com Clara e o VeloxBank!',
      'Dica 2: O CofreNotas pede um PIN de 4 dígitos (DDMM). Procure a data de nascimento da identidade falsa "Beatriz Lemos" no MailBox ou na Galeria.',
      'Dica 3: Digite 0905 no CofreNotas e confira o horário de saída pela Porta de Tripulação (23h21) no app GRU Terminal 3.'
    ],
    chats: [
      {
        id: 'c4_chat_pai',
        clueId: 'c4_pai_chat',
        name: 'Dr. Augusto (Pai)',
        avatar: '🏛️',
        role: 'Presidente do Grupo Vasconcelos',
        time: '23:28',
        unread: 2,
        preview: 'Onde você se meteu?!',
        messages: [
          { dir: 'in', time: '20:15', text: 'Helena, os investidores franceses já estão esperando sua assinatura amanhã às 10h em Paris. Não me envergonhe.' },
          { dir: 'out', time: '20:22', text: 'Pai, já disse que não quero vender a empresa da mamãe. Você está me forçando a isso.' },
          { dir: 'in', time: '23:28', text: 'Helena, a segurança do aeroporto me ligou! Onde você se meteu?!' }
        ]
      },
      {
        id: 'c4_chat_clara',
        clueId: 'c4_clara_chat',
        name: 'Clara Mendes (Assistente)',
        avatar: '🕶️',
        role: 'Assistente Pessoal • Mesma estatura de Helena',
        time: '23:14',
        unread: 0,
        preview: 'Tô no banheiro da Sala VIP colocando a peruca.',
        messages: [
          { dir: 'in', time: '21:12', text: 'Recebi os R$ 180 mil na conta. Tem certeza de que o embarque automático só lê o passaporte e não pede foto se eu passar de óculos escuros e chapéu?' },
          { dir: 'out', time: '21:15', text: 'Tenho. Você embarca no Voo 714 como se fosse eu, dorme na primeira classe e volta no voo da tarde amanhã. Ninguém vai notar até eu já estar longe.' },
          { dir: 'in', time: '23:14', text: 'Tô no banheiro da Sala VIP colocando a peruca loira e o casaco bege. Quando o alarme tocar às 23h18, você sai pela porta de serviço.' }
        ]
      }
    ],
    photos: [
      {
        id: 'p4_passports',
        clueId: 'c4_photo_pass',
        title: 'Mesa do Hotel (Passaportes)',
        img: 'assets/photos/p4_passports.jpg',
        exif: 'Hoje, 19:40 • Hotel Marriott GRU',
        description: 'Foto de dois passaportes abertos lado a lado. Um é de Helena Vasconcelos; o outro está no nome "BEATRIZ LEMOS" com data de nascimento 09/05/1999.',
        svg: `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="300" height="300" fill="#090d16"/>
          <rect x="35" y="60" width="105" height="150" rx="8" fill="#1e3a8a" stroke="#60a5fa" stroke-width="2"/>
          <text x="87" y="105" fill="#fff" font-size="11" font-weight="800" text-anchor="middle">HELENA V.</text>
          <text x="87" y="130" fill="#93c5fd" font-size="10" text-anchor="middle">VOO 714</text>
          <rect x="160" y="60" width="105" height="150" rx="8" fill="#7f1d1d" stroke="#fbbf24" stroke-width="2"/>
          <text x="212" y="105" fill="#fde68a" font-size="11" font-weight="800" text-anchor="middle">BEATRIZ LEMOS</text>
          <text x="212" y="135" fill="#fff" font-size="14" font-weight="900" text-anchor="middle" font-family="monospace">09/05</text>
          <text x="150" y="255" fill="#94a3b8" font-size="11" text-anchor="middle">DUPLA IDENTIDADE • 19:40</text>
        </svg>`
      }
    ],
    bank: {
      accountOwner: 'Helena Vasconcelos • Private',
      balance: 'R$ 12.400,00',
      alert: '⚠️ Transferência internacional de reserva bloqueada pelo titular.',
      transactions: [
        { clueId: 'c4_bank_pix', time: 'Hoje, 21:10', title: 'Pix Enviado — Clara Mendes', sub: 'Acordo Silêncio Paris', amount: '- R$ 180.000,00', type: 'out' },
        { time: 'Hoje, 18:05', title: 'Compra — Loja Duty Free', sub: 'Peruca loira longa + Óculos escuros', amount: '- R$ 1.850,00', type: 'out' }
      ]
    },
    vault: {
      pin: '0905',
      clueId: 'c4_vault',
      publicNotes: [
        {
          title: '🔑 Lembrete PIN',
          body: 'Dia e mês (DDMM) do nascimento da minha nova identidade ("Beatriz Lemos").'
        }
      ],
      secretNotes: [
        {
          title: '✈️ ROTA DE FUGA — BEATRIZ LEMOS',
          body: '1. Deixar o celular antigo na Sala VIP para meu pai achar que fui sequestrada.\n2. Às 23h18 o contato aciona o alarme falso de incêndio.\n3. Clara pega meu passaporte e embarca no Voo 714 às 23h25.\n4. Eu saio pela Porta de Tripulação usando o crachá #884 às 23h21 direto para o carro rumo ao Uruguai.'
        }
      ]
    },
    mails: [
      {
        id: 'm4_doc',
        clueId: 'c4_mail_clinic',
        sender: 'Despachante Sul <contato@suldocs.net>',
        time: 'Ontem, 16:30',
        subject: 'Dados da Nova Documentação: Beatriz Lemos',
        snippet: 'Confirmando os dados emitidos: Nome Beatriz Lemos, Nascimento 09 de Maio (09/05)...',
        body: 'Olá,\n\nSegue confirmação dos dados da documentação alternativa:\nNome: Beatriz Lemos\nData de Nascimento: 09 de Maio (09/05).'
      }
    ],
    logs: [
      { time: '23:18:02', text: 'Alarme de Incêndio: Acionamento manual no corredor da Sala VIP Star.', alert: true },
      { time: '23:21:14', clueId: 'c4_logs_crew', text: 'Porta de Serviço / Tripulação: Saída registrada com crachá temporário #884 (Mulher de boné).', alert: true },
      { time: '23:25:40', text: 'Portão 308 (Voo 714): Passaporte de Helena Vasconcelos validado no embarque.', alert: false }
    ],
    quiz: [
      {
        question: '1. O que realmente aconteceu com Helena Vasconcelos às 23h18?',
        options: [
          'Foi sequestrada por rivais do pai dentro da Sala VIP durante o apagão das câmeras',
          'Fugiu pela Porta de Tripulação (#884) usando uma nova identidade ("Beatriz Lemos")',
          'Perdeu a hora dormindo no banheiro da Sala VIP após tomar um calmante para o voo',
          'Embarcou normalmente no Voo 714 pela primeira classe sem despachar as bagagens'
        ],
        correctIndex: 1
      },
      {
        question: '2. Quem passou pelo Portão 308 às 23h25 usando o passaporte de Helena?',
        options: [
          'Uma funcionária da companhia aérea subornada com parte dos R$ 180 mil do Pix',
          'A própria Helena disfarçada com peruca loira e óculos escuros da loja Duty Free',
          'Clara Mendes (assistente pessoal), paga com R$ 180 mil para simular o embarque',
          'Ninguém passou pelo portão; o sistema biométrico foi invadido remotamente às 23h25'
        ],
        correctIndex: 2
      },
      {
        question: '3. Qual era o motivo de Helena para desaparecer antes do voo?',
        options: [
          'Fugir de dívidas milionárias acumuladas em apostas esportivas fora do país',
          'Recusar-se a assinar a venda da empresa da família em Paris imposta pelo pai',
          'Encontrar um namorado secreto na França sem que o pai descobrisse o endereço',
          'Realizar uma cirurgia estética sigilosa em uma clínica particular no Uruguai'
        ],
        correctIndex: 1
      }
    ],
    conclusion: 'CASO SOLUCIONADO! Helena Vasconcelos não foi sequestrada: ela pagou R$ 180 mil para sua assistente Clara embarcar disfarçada no Voo 714 às 23h25, enquanto ela própria escapava pela porta de tripulação às 23h21 durante o alarme falso, assumindo a identidade de "Beatriz Lemos"!'
  },

  /* ================= CASO 05 (R$ 2,90 — COMPLETO E JOGÁVEL!) ================= */
  {
    id: 'case_05',
    number: 'CASO #05',
    title: 'A Noiva do Iate',
    difficulty: '⭐⭐⭐ Difícil',
    duration: '15–20 min',
    isFree: false,
    freeRetries: false,
    retryPrice: '1,90',
    playable: true,
    priceSingle: '2,90',
    teaser: 'Durante uma festa de noivado em Ilhabela, a noiva some em alto-mar e o celular do padrinho revela um acordo milionário assinado horas antes.',
    deviceName: 'Galaxy S24 de Rodrigo (Padrinho)',
    clockTime: '01:15',
    clockDate: 'Domingo, 15 de Junho',
    battery: '🔋 22%',
    logsAppLabel: 'Marina Ilhabela',
    briefing: {
      victim: 'Sofia Alencar (29 anos), noiva desaparecida no mar',
      location: 'Iate "Pérola Negra" — Enseada de Ilhabela (SP)',
      incidentTime: 'Sábado, 23h50',
      summary: 'Durante a festa de noivado a bordo do iate do empresário Eduardo, a noiva Sofia desapareceu no convés traseiro às 23h50. A Marinha encontrou apenas o véu dela boiando na água.\n\nO padrinho do casamento, Rodrigo (dono deste celular), alegou que estava bêbado na cabine. Investigue o aparelho dele e descubra se Sofia caiu no mar ou se algo muito maior aconteceu.'
    },
    notifications: [
      {
        app: 'chat',
        source: '💬 ZapChat • 00:12',
        text: 'Sofia (Noiva): "Cheguei na praia deserta com o jet-ski. Deu tudo certo, Rodrigo!"'
      },
      {
        app: 'bank',
        source: '🏦 VeloxBank • 18:00',
        text: 'Transferência Recebida: + R$ 500.000,00 de Sofia Alencar.'
      }
    ],
    clues: [
      { id: 'c5_sofia_chat', label: 'Sofia avisou Rodrigo à 00h12 que chegou à praia de jet-ski.' },
      { id: 'c5_eduardo_chat', label: 'Noivo Eduardo descobriu que Sofia vendeu ações sem avisar e ameaçou interná-la.' },
      { id: 'c5_bank_500k', label: 'Sofia transferiu R$ 500 mil para Rodrigo às 18h00 ("Comissão Resgate").' },
      { id: 'c5_photo_jetski', label: 'Foto às 23h40 mostra um jet-ski preto apagado atrás das pedras da enseada.' },
      { id: 'c5_mail_contract', label: 'E-mail de Dia dos Namorados confirma data especial 12 de Junho (12/06 -> PIN 1206).' },
      { id: 'c5_vault', label: 'Nota no Cofre (PIN 1206) detalha o plano de fuga de Sofia com ajuda do padrinho Rodrigo.' }
    ],
    hints: [
      'Dica 1: Olhe a notificação do ZapChat logo na tela inicial — Sofia está viva! Descubra como ela fugiu do iate.',
      'Dica 2: O PIN do CofreNotas é a data do Dia dos Namorados (12/06 -> 1206), citada no MailBox.',
      'Dica 3: Use 1206 no CofreNotas e confira o extrato do VeloxBank para entender o papel de Rodrigo.'
    ],
    chats: [
      {
        id: 'c5_chat_sofia',
        clueId: 'c5_sofia_chat',
        name: 'Sofia (Noiva)',
        avatar: '👰',
        role: 'A Noiva "Desaparecida"',
        time: '00:12',
        unread: 1,
        preview: 'Cheguei na praia deserta com o jet-ski!',
        messages: [
          { dir: 'in', time: '22:30', text: 'Rodrigo, o Eduardo descobriu que eu vendi minhas cotas da construtora. Ele disse que se eu não assinar a procuração amanhã, vai me destruir.' },
          { dir: 'out', time: '22:34', text: 'Relaxa, Sofia. O piloto do jet-ski já tá escondido atrás da pedra norte com as luzes apagadas.' },
          { dir: 'in', time: '23:48', text: 'Tô indo pra popa agora jogar o véu na água e pular no jet-ski.' },
          { dir: 'in', time: '00:12', text: 'Cheguei na praia deserta com o jet-ski. Deu tudo certo, Rodrigo! Obrigado por me ajudar a escapar desse casamento.' }
        ]
      },
      {
        id: 'c5_chat_eduardo',
        clueId: 'c5_eduardo_chat',
        name: 'Eduardo (Noivo)',
        avatar: '🥂',
        role: 'Empresário e Noivo de Sofia',
        time: '00:35',
        unread: 0,
        preview: 'A Marinha tá procurando ela na água!',
        messages: [
          { dir: 'in', time: '00:35', text: 'Rodrigo, acorda! A Sofia caiu no mar! A Marinha tá procurando ela na água, onde você tava?!' }
        ]
      }
    ],
    photos: [
      {
        id: 'p5_jetski',
        clueId: 'c5_photo_jetski',
        title: 'Enseada Norte (23h40)',
        img: 'assets/photos/p5_jetski.jpg',
        exif: 'Ontem, 23:40 • Popa do Iate',
        description: 'Foto noturna tirada por Rodrigo mostrando um jet-ski preto parado sem faróis atrás das rochas, a 30 metros do iate.',
        svg: `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="300" height="300" fill="#04101e"/>
          <path d="M0,210 Q150,190 300,210 L300,300 L0,300 Z" fill="#0c2d48"/>
          <polygon points="30,215 95,145 140,215" fill="#1e293b"/>
          <rect x="175" y="185" width="75" height="22" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
          <text x="212" y="175" fill="#38bdf8" font-size="11" font-weight="800" text-anchor="middle">JET-SKI APAGADO</text>
          <text x="150" y="45" fill="#94a3b8" font-size="12" text-anchor="middle" font-family="monospace">23:40 • ENSEADA NORTE</text>
        </svg>`
      }
    ],
    bank: {
      accountOwner: 'Rodrigo Peixoto • Conta Corrente',
      balance: 'R$ 514.200,00',
      alert: 'ℹ️ Crédito de alto valor recebido hoje.',
      transactions: [
        { clueId: 'c5_bank_500k', time: 'Ontem, 18:00', title: 'TED Recebida — Sofia Alencar', sub: 'Comissão Resgate / Logística', amount: '+ R$ 500.000,00', type: 'in' }
      ]
    },
    vault: {
      pin: '1206',
      clueId: 'c5_vault',
      publicNotes: [
        {
          title: '🔑 Lembrete PIN',
          body: 'Dia e mês (DDMM) do Dia dos Namorados no Brasil.'
        }
      ],
      secretNotes: [
        {
          title: '🚤 OPERAÇÃO PÉROLA NEGRA',
          body: '1. Sofia jogou o véu na água às 23h50 para simular queda acidental.\n2. Subiu no jet-ski fretado por mim e foi para a praia deserta.\n3. Eu finjo estar dormindo na cabine até Eduardo chamar a Marinha.'
        }
      ]
    },
    mails: [
      {
        id: 'm5_love',
        clueId: 'c5_mail_contract',
        sender: 'Marina Ilhabela <reservas@marinailhabela.com.br>',
        time: '12 de Junho',
        subject: 'Promoção Dia dos Namorados (12/06) — Locação Jet-Ski',
        snippet: 'Aproveite o dia 12 de junho (12/06) para navegar em Ilhabela...',
        body: 'Olá Rodrigo,\n\nConfirmamos sua locação especial de Dia dos Namorados (12/06) do Jet-Ski SeaDoo Preto.'
      }
    ],
    logs: [
      { time: '23:40:10', text: 'Radar Marina: Embarcação pequena sem luzes de navegação detectada próxima à pedra norte.', alert: true },
      { time: '23:50:00', text: 'Convés Iate: Véu encontrado flutuando próximo à popa.', alert: false }
    ],
    quiz: [
      {
        question: '1. O que realmente aconteceu com a noiva Sofia às 23h50?',
        options: [
          'Ela caiu acidentalmente bêbada no mar após tropeçar na borda molhada do convés',
          'Eduardo a empurrou do convés durante uma discussão sobre a venda das cotas',
          'Ela forjou a própria queda jogando o véu na água e fugiu em um jet-ski',
          'Ela se escondeu no porão de máquinas do iate para assustar os convidados'
        ],
        correctIndex: 2
      },
      {
        question: '2. Qual foi o papel do padrinho Rodrigo no desaparecimento?',
        options: [
          'Ele não sabia de nada e dormiu na cabine durante toda a festa de noivado',
          'Ele recebeu R$ 500 mil de Sofia para organizar o jet-ski e a fuga dela',
          'Ele tentou impedir Sofia de fugir, mas acabou perdendo o controle do barco',
          'Ele vendeu o iate de Eduardo sem autorização antes da chegada da Marinha'
        ],
        correctIndex: 1
      },
      {
        question: '3. Por que Sofia fugiu durante a própria festa de noivado?',
        options: [
          'Porque Eduardo descobriu que ela vendeu suas cotas da construtora e a ameaçou',
          'Porque ela tinha pânico de navegar em alto-mar durante a noite em Ilhabela',
          'Para resgatar antecipadamente o seguro de vida milionário do iate da família',
          'Por causa de uma briga antiga com a mãe sobre os custos da festa de casamento'
        ],
        correctIndex: 0
      }
    ],
    conclusion: 'MISTÉRIO RESOLVIDO! Sofia não se afogou: ela pagou R$ 500 mil ao padrinho Rodrigo para posicionar um jet-ski apagado atrás das pedras, jogou o véu no mar às 23h50 para simular um acidente e escapou do casamento abusivo com Eduardo!'
  },
  /* ================= CASO 06 (R$ 2,90 — COMPLETO E JOGÁVEL!) ================= */
  {
    id: 'case_06',
    number: 'CASO #06',
    title: 'Plantão da Meia-Noite',
    difficulty: '⭐⭐⭐⭐ Especialista',
    duration: '15–20 min',
    isFree: false,
    freeRetries: false,
    retryPrice: '1,90',
    playable: true,
    priceSingle: '2,90',
    teaser: 'Um laudo médico crucial é trocado na UTI de um hospital particular. O smartphone do diretor clínico guarda 3 áudios apagados.',
    deviceName: 'iPhone 15 Pro de Dr. Ricardo',
    clockTime: '02:14',
    clockDate: 'Quarta-feira, 04 de Dezembro',
    battery: '🔋 16%',
    logsAppLabel: 'Hospital MedLife',
    briefing: {
      victim: 'Dr. Ricardo Nogueira (45 anos), Diretor Clínico do Hospital MedLife',
      location: 'UTI Ala B — Hospital MedLife',
      incidentTime: 'Terça-feira, 23h50',
      summary: 'Um paciente VIP sofreu choque anafilático após receber medicação contraindicada porque o laudo de alergia no prontuário foi alterado às 23h50.\n\nA residente Júlia foi acusada de erro médico, mas o diretor clínico deixou este celular na sala de descanso. Descubra quem realmente alterou o laudo e por quê.'
    },
    notifications: [
      { app: 'chat', source: '💬 ZapChat • 23:55', text: 'Rep. Marcos (Pharma): "Transferência concluída, doutor. O estudo clínico está salvo."' },
      { app: 'logs', source: '🏢 Hospital MedLife • 23:50', text: 'Prontuário #9921 alterado no Terminal UTI-02.' }
    ],
    clues: [
      { id: 'c6_julia', label: 'Residente Júlia estava no Pronto-Socorro Térreo às 23h50 (não na UTI).' },
      { id: 'c6_marcos', label: 'Representante Marcos pagou R$ 350 mil para ocultar reação alérgica ao novo fármaco.' },
      { id: 'c6_photo', label: 'Foto mostra crachá de Dr. Ricardo ao lado do Terminal UTI-02 às 23h48.' },
      { id: 'c6_mail', label: 'E-mail de acreditação hospitalar confirma data 03 de Novembro (03/11 -> PIN 0311).' },
      { id: 'c6_vault', label: 'Nota no Cofre (PIN 0311) confirma que Dr. Ricardo usou o login da residente para incriminá-la.' }
    ],
    hints: [
      'Dica 1: Confira no app Hospital MedLife quem realmente estava na UTI às 23h50 e onde Júlia estava.',
      'Dica 2: O PIN do CofreNotas é a data da acreditação do hospital no MailBox (03/11 -> 0311).',
      'Dica 3: Digite 0311 no CofreNotas e veja o Pix de R$ 350 mil no VeloxBank.'
    ],
    chats: [
      {
        id: 'c6_chat_marcos',
        clueId: 'c6_marcos',
        name: 'Marcos (PharmaCorp)',
        avatar: '💊',
        role: 'Representante Farmacêutico',
        time: '23:55',
        unread: 1,
        preview: 'Transferência concluída, doutor.',
        messages: [
          { dir: 'in', time: '22:10', text: 'Se o laudo desse paciente vazar ligando a alergia ao nosso lote novo, perdemos a aprovação da Anvisa.' },
          { dir: 'out', time: '22:15', text: 'Por R$ 350 mil eu troco o laudo no sistema usando o token esquecido da residente Júlia.' },
          { dir: 'in', time: '23:55', text: 'Transferência concluída, doutor. O estudo clínico está salvo.' }
        ]
      },
      {
        id: 'c6_chat_julia',
        clueId: 'c6_julia',
        name: 'Dra. Júlia (Residente)',
        avatar: '🩺',
        role: 'Médica Residente',
        time: '00:10',
        unread: 1,
        preview: 'Eu estava no Pronto-Socorro Térreo!',
        messages: [
          { dir: 'in', time: '00:10', text: 'Dr. Ricardo, estão dizendo que meu login alterou um laudo na UTI às 23h50, mas eu estava atendendo uma emergência no Pronto-Socorro Térreo!' }
        ]
      }
    ],
    photos: [
      {
        id: 'p6_badge',
        clueId: 'c6_photo',
        title: 'Terminal UTI-02 (23h48)',
        img: 'assets/photos/p6_badge.jpg',
        exif: 'Ontem, 23:48 • UTI Ala B',
        description: 'Foto acidental mostrando o crachá da residente Júlia sobre a mesa de Dr. Ricardo em frente ao Terminal UTI-02.',
        svg: `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="300" fill="#09131c"/><rect x="70" y="70" width="160" height="110" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/><text x="150" y="125" fill="#fff" font-size="14" font-weight="800" text-anchor="middle">TERMINAL UTI-02</text><text x="150" y="150" fill="#38bdf8" font-size="12" text-anchor="middle">23:48 • LOGIN JÚLIA</text></svg>`
      }
    ],
    bank: {
      accountOwner: 'Dr. Ricardo Nogueira',
      balance: 'R$ 368.400,00',
      alert: 'ℹ️ Crédito de consultoria recebido.',
      transactions: [
        { clueId: 'c6_marcos', time: '23:54', title: 'TED Recebida — PharmaCorp Ltda', sub: 'Consultoria Técnica', amount: '+ R$ 350.000,00', type: 'in' }
      ]
    },
    vault: {
      pin: '0311',
      clueId: 'c6_vault',
      publicNotes: [{ title: '🔑 PIN', body: 'Dia e mês (DDMM) da acreditação oficial do Hospital MedLife.' }],
      secretNotes: [{ title: '⚠️ REGISTRO PRIVADO', body: 'Usei o crachá que a Júlia esqueceu no meu jaleco para alterar o prontuário às 23h50 e receber os R$ 350 mil da PharmaCorp.' }]
    },
    mails: [
      {
        id: 'm6_accred',
        clueId: 'c6_mail',
        sender: 'Qualidade MedLife <qualidade@medlife.com.br>',
        time: '03 de Nov',
        subject: 'Certificado de Acreditação Hospitalar (03/11)',
        snippet: 'Em 03 de novembro (03/11) nosso hospital recebeu o selo máximo...',
        body: 'Parabéns equipe! Em 03 de Novembro (03/11) celebramos a acreditação oficial do Hospital MedLife.'
      }
    ],
    logs: [
      { time: '23:49:10', clueId: 'c6_julia', text: 'Catraca Pronto-Socorro Térreo: Dra. Júlia registrou entrada em sala de trauma.', alert: false },
      { time: '23:50:04', text: 'Terminal UTI-02: Prontuário #9921 alterado com credencial de Júlia.', alert: true }
    ],
    quiz: [
      { question: '1. Quem realmente alterou o laudo médico na UTI às 23h50?', options: ['Dra. Júlia (para esconder um erro de dosagem cometido durante o plantão)', 'Dr. Ricardo Nogueira (usando o crachá esquecido por Júlia no jaleco)', 'Um invasor externo que clonou a rede Wi-Fi do hospital pela portaria', 'A enfermeira-chefe da Ala B seguindo ordens do plano de saúde'], correctIndex: 1 },
      { question: '2. Qual foi o motivo da fraude no prontuário?', options: ['Vingança pessoal contra Júlia após uma discussão no corredor da UTI', 'Receber R$ 350 mil da PharmaCorp para esconder reação alérgica ao fármaco', 'Erro involuntário de digitação no Terminal UTI-02 durante a troca de turno', 'Falha de sincronização no sistema eletrônico do Hospital MedLife'], correctIndex: 1 },
      { question: '3. O que prova a inocência de Dra. Júlia?', options: ['Ela estava no Pronto-Socorro Térreo às 23h49 segundo a catraca eletrônica', 'Ela ainda não possuía senha de acesso liberada para o sistema da UTI', 'Ela estava em férias programadas fora da cidade desde a semana passada', 'Ela não tinha permissão médica para editar laudos de alergia no terminal'], correctIndex: 0 }
    ],
    conclusion: 'CASO ENCERRADO! Dr. Ricardo aceitou R$ 350 mil da PharmaCorp para adulterar o prontuário usando o crachá que Júlia havia esquecido, enquanto ela atendia no Pronto-Socorro Térreo!'
  },

  /* ================= CASO 07 (R$ 2,90 — COMPLETO E JOGÁVEL!) ================= */
  {
    id: 'case_07',
    number: 'CASO #07',
    title: 'O Leilão Fantasma',
    difficulty: '⭐⭐⭐⭐ Especialista',
    duration: '18–25 min',
    isFree: false,
    freeRetries: false,
    retryPrice: '1,90',
    playable: true,
    priceSingle: '2,90',
    teaser: 'Um quadro de R$ 3 milhões é substituído por uma cópia perfeita em uma galeria nos Jardins enquanto os alarmes estavam ligados.',
    deviceName: 'Pixel 9 de Mateus (Restaurador)',
    clockTime: '21:30',
    clockDate: 'Sexta-feira, 02 de Maio',
    battery: '🔋 31%',
    logsAppLabel: 'Galeria Jardins',
    briefing: {
      victim: 'Quadro "O Horizonte" avaliado em R$ 3.000.000,00',
      location: 'Galeria Lumière — Jardins (SP)',
      incidentTime: 'Noite do Leilão, 20h45',
      summary: 'Minutos antes do leilão começar, o perito constatou que o quadro na parede era uma falsificação perfeita. Porém, os sensores da galeria não dispararam nenhuma vez naquela noite!\n\nO restaurador Mateus deixou este celular no ateliê dos fundos. Descubra quando e como a troca foi feita.'
    },
    notifications: [
      { app: 'chat', source: '💬 ZapChat • 20:50', text: 'Thiago (Sobrinho): "Deu certo! Ninguém notou na hora, mas o perito acabou de descobrir!"' }
    ],
    clues: [
      { id: 'c7_thiago', label: 'Thiago (sobrinho da dona) combinou a troca com Mateus para pagar dívidas.' },
      { id: 'c7_bank', label: 'Pix de R$ 220 mil recebido de comprador anônimo em Zurique pela tela original.' },
      { id: 'c7_mail', label: 'E-mail confirma abertura da galeria em 28 de Abril (28/04 -> PIN 2804).' },
      { id: 'c7_logs', label: 'Log mostra que Mateus retirou a tela para "restauro" 2 dias antes e devolveu a cópia.' },
      { id: 'c7_vault', label: 'Nota no Cofre (PIN 2804) confirma que a troca ocorreu 48h antes do leilão.' }
    ],
    hints: [
      'Dica 1: Os alarmes não tocaram hoje porque o quadro verdadeiro já não estava lá! Veja os logs da Galeria Jardins.',
      'Dica 2: O PIN do CofreNotas é a data de inauguração da galeria no MailBox (28/04 -> 2804).',
      'Dica 3: Digite 2804 no CofreNotas para confirmar o papel de Thiago.'
    ],
    chats: [
      {
        id: 'c7_chat_thiago',
        clueId: 'c7_thiago',
        name: 'Thiago (Sobrinho da Dona)',
        avatar: '🖼️',
        role: 'Organizador do Leilão',
        time: '20:50',
        unread: 1,
        preview: 'O perito acabou de descobrir!',
        messages: [
          { dir: 'out', time: '2 dias atrás', text: 'Terminei a cópia perfeita. Quando eu devolver a moldura do restauro hoje, ninguém vai notar.' },
          { dir: 'in', time: '20:50', text: 'Deu certo no começo, mas o perito trouxe luz UV e acabou de descobrir! Fica quieto no ateliê!' }
        ]
      }
    ],
    photos: [
      {
        id: 'p7_uv',
        clueId: 'c7_logs',
        title: 'Teste Luz UV',
        img: 'assets/photos/p7_uv.jpg',
        exif: '2 dias atrás • Ateliê',
        description: 'Foto da cópia pintada por Mateus secando no ateliê dois dias antes do leilão.',
        svg: `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="300" fill="#17152b"/><rect x="60" y="60" width="180" height="140" fill="#312e81" stroke="#fbbf24" stroke-width="6"/><text x="150" y="135" fill="#fde68a" font-size="14" font-weight="800" text-anchor="middle">CÓPIA • 48H ANTES</text></svg>`
      }
    ],
    bank: {
      accountOwner: 'Mateus Arte Restauro',
      balance: 'R$ 225.100,00',
      alert: 'ℹ️ Remessa internacional recebida.',
      transactions: [{ clueId: 'c7_bank', time: 'Ontem, 15:00', title: 'Transferência — ArtVault Zurich', sub: 'Obra Original', amount: '+ R$ 220.000,00', type: 'in' }]
    },
    vault: {
      pin: '2804',
      clueId: 'c7_vault',
      publicNotes: [{ title: '🔑 PIN', body: 'Dia e mês (DDMM) da inauguração da Galeria Lumière.' }],
      secretNotes: [{ title: '🎨 TROCA EXECUTADA', body: 'Troquei a tela original pela minha cópia há 48h durante o restauro oficial, com chave liberada pelo Thiago.' }]
    },
    mails: [
      { id: 'm7_open', clueId: 'c7_mail', sender: 'Galeria Lumière <contato@lumiere.art>', time: '28 de Abr', subject: 'Aniversário Galeria Lumière (28/04)', snippet: 'Celebramos nossa fundação em 28 de Abril (28/04)...', body: 'Fundada em 28 de Abril (28/04), a Galeria Lumière agradece a todos.' }
    ],
    logs: [
      { time: '48h atrás', clueId: 'c7_logs', text: 'Sala Cofre: Mateus retirou tela original para "Limpeza" autorizada por Thiago.', alert: true },
      { time: 'Hoje, 20:45', text: 'Sensores de Movimento: Nenhuma violação registrada.', alert: false }
    ],
    quiz: [
      { question: '1. Por que os alarmes da galeria não dispararam na noite do leilão?', options: ['Foram desligados remotamente por invasores antes da abertura do evento', 'O quadro já havia sido trocado por uma cópia 48h antes durante o restauro', 'Os sensores de movimento estavam sem bateria desde a reforma da semana passada', 'O ladrão entrou pelo duto de ventilação do teto evitando os sensores'], correctIndex: 1 },
      { question: '2. Quem facilitou o acesso de Mateus à obra original?', options: ['O vigia noturno da galeria em troca de parte do lucro da venda em Zurique', 'Thiago, sobrinho da dona e organizador do leilão na Galeria Lumière', 'O próprio comprador de Zurique que visitou o cofre disfarçado de perito', 'Ninguém: Mateus copiou a chave mestra da sala cofre sem ajuda interna'], correctIndex: 1 },
      { question: '3. Onde foi parar o quadro verdadeiro?', options: ['Foi destruído no ateliê para não deixar rastros da falsificação', 'Vendido para um comprador anônimo em Zurique por R$ 220 mil iniciais', 'Ficou escondido no porão da galeria aguardando o fim do leilão', 'Foi devolvido anonimamente para a dona logo após o perito usar luz UV'], correctIndex: 1 }
    ],
    conclusion: 'CASO RESOLVIDO! Mateus e Thiago trocaram o quadro 48 horas antes usando a autorização de restauro — por isso nenhum alarme tocou na noite do leilão!'
  },

  /* ================= CASO 08 (R$ 2,90 — COMPLETO E JOGÁVEL!) ================= */
  {
    id: 'case_08',
    number: 'CASO #08',
    title: 'Segredo no Camarim 03',
    difficulty: '⭐⭐⭐ Difícil',
    duration: '14–18 min',
    isFree: false,
    freeRetries: false,
    retryPrice: '1,90',
    playable: true,
    priceSingle: '2,90',
    teaser: 'Um cantor sertanejo cancela um show para 40 mil pessoas faltando 5 minutos para subir ao palco. O celular do empresário ficou trancado no camarim.',
    deviceName: 'iPhone de Beto (Empresário)',
    clockTime: '23:10',
    clockDate: 'Sábado, 11 de Agosto',
    battery: '🔋 24%',
    logsAppLabel: 'Arena Show',
    briefing: {
      victim: 'Dupla "Kauã & Murilo" — Cancelamento de Última Hora',
      location: 'Camarim 03 — Arena Expo',
      incidentTime: 'Sábado, 22h55',
      summary: 'Com 40 mil fãs esperando, a equipe anunciou que Kauã teve uma perda súbita de voz e cancelou o show. Porém, a contratante suspeita de sabotagem para quebrar o contrato. Vasculhe o celular do empresário Beto.'
    },
    notifications: [
      { app: 'chat', source: '💬 ZapChat • 22:52', text: 'Kauã: "Beto, o áudio falso da minha voz rouca já tá pronto. Pode soltar a nota!"' }
    ],
    clues: [
      { id: 'c8_kaua', label: 'Kauã não perdeu a voz; gravou um áudio falso para forçar rescisão contratual.' },
      { id: 'c8_bank', label: 'Beto recebeu R$ 400 mil de adiantamento de uma gravadora rival pela carreira solo de Kauã.' },
      { id: 'c8_mail', label: 'E-mail confirma aniversário de 10 anos da dupla em 10 de Agosto (10/08 -> PIN 1008).' },
      { id: 'c8_vault', label: 'Nota no Cofre (PIN 1008) detalha a cláusula de quebra de contrato.' }
    ],
    hints: [
      'Dica 1: Leia a conversa entre Beto e Kauã no ZapChat e confira o depósito no VeloxBank.',
      'Dica 2: O PIN do CofreNotas é a data de formação da dupla no MailBox (10/08 -> 1008).'
    ],
    chats: [
      {
        id: 'c8_chat_kaua',
        clueId: 'c8_kaua',
        name: 'Kauã (Cantor)',
        avatar: '🎤',
        role: 'Vocalista Principal',
        time: '22:52',
        unread: 1,
        preview: 'O áudio falso já tá pronto!',
        messages: [
          { dir: 'out', time: '21:40', text: 'Se cancelarmos hoje por motivo médico, o contrato com o Murilo cai por justa causa e assinamos o contrato solo amanhã.' },
          { dir: 'in', time: '22:52', text: 'Beto, o áudio falso da minha voz rouca já tá pronto. Pode soltar a nota!' }
        ]
      }
    ],
    photos: [
      {
        id: 'p8_contract',
        clueId: 'c8_kaua',
        title: 'Contrato Solo',
        img: 'assets/photos/p8_contract.jpg',
        exif: 'Hoje, 18:00 • Hotel',
        description: 'Foto da primeira página do contrato solo de Kauã com a gravadora rival.',
        svg: `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="300" fill="#18181b"/><rect x="55" y="45" width="190" height="210" rx="8" fill="#27272a" stroke="#f59e0b" stroke-width="2"/><text x="150" y="135" fill="#fbbf24" font-size="15" font-weight="900" text-anchor="middle">CARREIRA SOLO</text><text x="150" y="160" fill="#fff" font-size="12" text-anchor="middle">KAUÃ • ASSINADO</text></svg>`
      }
    ],
    bank: {
      accountOwner: 'Beto Produções',
      balance: 'R$ 415.000,00',
      alert: 'ℹ️ Luvas contratuais recebidas.',
      transactions: [{ clueId: 'c8_bank', time: 'Hoje, 17:30', title: 'TED Recebida — StarMusic Records', sub: 'Adiantamento Projeto Solo', amount: '+ R$ 400.000,00', type: 'in' }]
    },
    vault: {
      pin: '1008',
      clueId: 'c8_vault',
      publicNotes: [{ title: '🔑 PIN', body: 'Dia e mês (DDMM) de criação da dupla Kauã & Murilo.' }],
      secretNotes: [{ title: '📄 CLÁUSULA DE SAÍDA', body: 'Cancelando 3 shows seguidos por "doença", a Arena rescinde sem multa e Kauã fica livre para a StarMusic.' }]
    },
    mails: [
      { id: 'm8_bday', clueId: 'c8_mail', sender: 'Fã Clube <contato@kauaemurilo.com>', time: '10 de Ago', subject: '10 Anos de Kauã & Murilo (10/08)!', snippet: 'Hoje, 10 de agosto (10/08), faz 10 anos do primeiro show...', body: 'Parabéns pelos 10 anos desde 10 de Agosto (10/08)!' }
    ],
    logs: [
      { time: '22:54:00', text: 'Camarim 03: Trancado pelo lado de dentro por Beto e Kauã.', alert: true }
    ],
    quiz: [
      { question: '1. O show foi realmente cancelado por um problema médico de Kauã?', options: ['Sim, ele sofreu uma perda súbita de voz minutos antes de subir ao palco', 'Não, foi uma farsa com áudio gravado para forçar rescisão contratual', 'Não, faltou energia elétrica nos geradores principais da Arena Expo', 'Não, Murilo passou mal no camarim e se recusou a cantar naquela noite'], correctIndex: 1 },
      { question: '2. Qual era o objetivo financeiro do empresário Beto e de Kauã?', options: ['Assinar contrato solo milionário com a StarMusic Records (R$ 400 mil)', 'Pressionar a Arena Expo para conseguir aumento de cachê de última hora', 'Vender ingressos mais caros para uma nova data remarcada no mês seguinte', 'Encerrar a carreira musical e abrir uma produtora independente'], correctIndex: 0 },
      { question: '3. Qual prova no celular confirma a farsa às 22h52?', options: ['A mensagem de Kauã avisando que o áudio falso de voz rouca estava pronto', 'A bateria do aparelho estar em 24% no momento em que o camarim foi trancado', 'O horário oficial de início do show marcado para as 23h00 na Arena Expo', 'A foto do palco lotado enviada pela equipe de produção minutos antes'], correctIndex: 0 }
    ],
    conclusion: 'CASO RESOLVIDO! Kauã e Beto forjaram a perda de voz com um áudio gravado para romper o contrato da dupla e embolsar R$ 400 mil da gravadora rival!'
  },

  /* ================= CASO 09 (R$ 2,90 — COMPLETO E JOGÁVEL!) ================= */
  {
    id: 'case_09',
    number: 'CASO #09',
    title: 'Herança Criptografada',
    difficulty: '⭐⭐⭐⭐⭐ Mestre',
    duration: '20–25 min',
    isFree: false,
    freeRetries: false,
    retryPrice: '1,90',
    playable: true,
    priceSingle: '2,90',
    teaser: 'Um colecionador deixa uma carteira com 40 Bitcoins escondida no próprio celular para o único filho que descobrir quem sabotou seu carro.',
    deviceName: 'Phone de Sr. Antônio',
    clockTime: '19:05',
    clockDate: 'Segunda-feira, 15 de Setembro',
    battery: '🔋 41%',
    logsAppLabel: 'Oficina & Casa',
    briefing: {
      victim: 'Antônio Ribeiro (68 anos), sobrevivente de acidente suspeito',
      location: 'Rodovia Castelo Branco',
      incidentTime: 'Domingo, 16h20',
      summary: 'Os freios do carro de Sr. Antônio falharam na descida da serra. Ele sobreviveu e deixou este celular com uma mensagem: os 40 Bitcoins irão para o filho que provar quem pagou o mecânico para cortar o cabo de freio.'
    },
    notifications: [
      { app: 'chat', source: '💬 ZapChat • 14:10', text: 'Oficina Turbo: "O senhor Bruno já passou aqui e deixou tudo acertado."' }
    ],
    clues: [
      { id: 'c9_bruno', label: 'Filho mais velho Bruno visitou a oficina às 14h10 e pagou em vale-presente cripto.' },
      { id: 'c9_livia', label: 'Filha Lívia estava em viagem acadêmica no exterior (álibi confirmado).' },
      { id: 'c9_mail', label: 'E-mail de aniversário do Sr. Antônio confirma data 14 de Setembro (14/09 -> PIN 1409).' },
      { id: 'c9_vault', label: 'Nota no Cofre (PIN 1409) guarda a seed phrase dos 40 Bitcoins e aponta o culpado.' }
    ],
    hints: [
      'Dica 1: Veja a conversa com a Oficina Turbo no ZapChat e os registros no app Oficina & Casa.',
      'Dica 2: O PIN do CofreNotas é a data de aniversário do Sr. Antônio no MailBox (14/09 -> 1409).'
    ],
    chats: [
      {
        id: 'c9_chat_oficina',
        clueId: 'c9_bruno',
        name: 'Oficina Turbo',
        avatar: '🔧',
        role: 'Mecânica',
        time: '14:10',
        unread: 1,
        preview: 'O senhor Bruno já deixou tudo acertado.',
        messages: [
          { dir: 'in', time: '14:10', text: 'Sr. Antônio, seu filho Bruno passou aqui mais cedo no carro antes da revisão e acertou tudo por fora com o mecânico.' }
        ]
      },
      {
        id: 'c9_chat_livia',
        clueId: 'c9_livia',
        name: 'Lívia (Filha)',
        avatar: '🎓',
        role: 'Filha Caçula',
        time: '17:00',
        unread: 0,
        preview: 'Pai, acabei de pousar em Lisboa!',
        messages: [{ dir: 'in', time: '17:00', text: 'Pai, acabei de pousar em Lisboa pro congresso! Se cuida!' }]
      }
    ],
    photos: [
      {
        id: 'p9_brake',
        clueId: 'c9_bruno',
        title: 'Laudo Cabo de Freio',
        img: 'assets/photos/p9_brake.jpg',
        exif: 'Hoje, 10:00 • Perícia',
        description: 'Foto mostrando corte limpo feito por alicate hidráulico na mangueira de freio.',
        svg: `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="300" fill="#0f172a"/><line x1="40" y1="150" x2="140" y2="150" stroke="#ef4444" stroke-width="10"/><line x1="160" y1="150" x2="260" y2="150" stroke="#ef4444" stroke-width="10"/><text x="150" y="110" fill="#fca5a5" font-size="14" font-weight="800" text-anchor="middle">CORTE INTENCIONAL</text></svg>`
      }
    ],
    bank: {
      accountOwner: 'Antônio Ribeiro',
      balance: 'R$ 85.000,00',
      alert: 'ℹ️ Sem movimentações atípicas na conta do titular.',
      transactions: [{ time: 'Ontem', title: 'Revisão Preventiva', sub: 'Oficina Turbo', amount: '- R$ 1.200,00', type: 'out' }]
    },
    vault: {
      pin: '1409',
      clueId: 'c9_vault',
      publicNotes: [{ title: '🔑 PIN', body: 'Meu dia e mês de nascimento (DDMM).' }],
      secretNotes: [{ title: '₿ 40 BITCOINS — TESTAMENTO', body: 'Se Bruno tentou me matar pagando o mecânico, os 40 BTC são integralmente da minha filha Lívia.' }]
    },
    mails: [
      { id: 'm9_bday', clueId: 'c9_mail', sender: 'Clube Sênior <avisos@clubesenior.com>', time: '14 de Set', subject: 'Feliz Aniversário Sr. Antônio (14/09)!', snippet: 'Parabéns pelo seu dia 14 de setembro (14/09)...', body: 'Desejamos muita saúde neste 14 de Setembro (14/09)!' }
    ],
    logs: [
      { time: '13:45:00', clueId: 'c9_bruno', text: 'Câmera Oficina: Bruno Ribeiro entregou envelope ao mecânico fora do expediente.', alert: true }
    ],
    quiz: [
      { question: '1. Quem mandou sabotar os freios do carro de Sr. Antônio?', options: ['Lívia (para assumir o controle da carteira de Bitcoins antes do congresso)', 'Bruno Ribeiro (o filho mais velho que foi à oficina fora do expediente)', 'O mecânico da Oficina Turbo por erro técnico durante a revisão preventiva', 'Ninguém: foi um desgaste natural da mangueira na descida da serra'], correctIndex: 1 },
      { question: '2. Por que Lívia é inocente?', options: ['Estava em viagem internacional em Lisboa no momento do crime', 'Não sabe dirigir e nunca visitou a Oficina Turbo naquela semana', 'Não tinha interesse nos Bitcoins nem sabia a senha do CofreNotas', 'Estava internada em observação médica no hospital durante o domingo'], correctIndex: 0 },
      { question: '3. Quem herda os 40 Bitcoins segundo o CofreNotas?', options: ['Bruno Ribeiro, por ser o filho mais velho da família', 'Lívia, caso fosse provado que Bruno sabotou o carro', 'O dono da Oficina Turbo como pagamento pela revisão', 'O banco titular da conta de Sr. Antônio'], correctIndex: 1 }
    ],
    conclusion: 'CASO RESOLVIDO! Bruno sabotou os freios do próprio pai na oficina, mas o laudo e as câmeras provaram sua culpa — garantindo a herança de 40 Bitcoins para Lívia!'
  },

  /* ================= CASO 10 (FINAL DA TEMPORADA 1 — COMPLETO E JOGÁVEL!) ================= */
  {
    id: 'case_10',
    number: 'CASO #10',
    title: 'Arquivo Final: Operação Espelho',
    difficulty: '⭐⭐⭐⭐⭐ Mestre',
    duration: '25–30 min',
    isFree: false,
    freeRetries: false,
    retryPrice: '1,90',
    playable: true,
    priceSingle: '2,90',
    teaser: 'Um perito da própria Divisão Digital desaparece — e todos os casos anteriores estavam conectados por uma única organização.',
    deviceName: 'Aparelho Criptografado #00',
    clockTime: '00:01',
    clockDate: 'Quarta-feira, 01 de Janeiro',
    battery: '🔋 7%',
    logsAppLabel: 'Divisão Digital',
    briefing: {
      victim: 'Perito Rafael Lima (Desaparecido)',
      location: 'Sede da Divisão de Perícia Digital',
      incidentTime: 'Virada de Ano, 00h00',
      summary: 'O chefe da nossa própria divisão desapareceu deixando este aparelho criptografado. Ele descobriu que o mesmo grupo que lavou dinheiro em todos os casos anteriores tem um informante dentro da nossa equipe!'
    },
    notifications: [
      { app: 'chat', source: '💬 ZapChat • 23:58', text: 'Diretor Sérgio: "Apague a Operação Espelho agora, Rafael, ou você nunca mais volta."' }
    ],
    clues: [
      { id: 'c10_sergio', label: 'Diretor Sérgio ameaçou Rafael às 23h58 para apagar a Operação Espelho.' },
      { id: 'c10_bank', label: 'Conta offshore "Cayman Espelho" recebeu propina dos Casos #01, #03 e #07.' },
      { id: 'c10_mail', label: 'E-mail confirma fundação da Divisão em 01 de Janeiro (01/01 -> PIN 0101).' },
      { id: 'c10_vault', label: 'Nota no Cofre (PIN 0101) entrega a rede completa e salva Rafael.' }
    ],
    hints: [
      'Dica 1: Veja a ameaça do Diretor Sérgio no ZapChat e o extrato da conta Cayman no VeloxBank.',
      'Dica 2: O PIN do CofreNotas é 0101 (01 de Janeiro, citado no MailBox).'
    ],
    chats: [
      {
        id: 'c10_chat_sergio',
        clueId: 'c10_sergio',
        name: 'Diretor Sérgio',
        avatar: '🕶️',
        role: 'Chefe da Divisão',
        time: '23:58',
        unread: 1,
        preview: 'Apague a Operação Espelho agora!',
        messages: [
          { dir: 'in', time: '23:58', text: 'Apague a Operação Espelho agora, Rafael, ou você nunca mais volta.' }
        ]
      }
    ],
    photos: [
      {
        id: 'p10_board',
        clueId: 'c10_bank',
        title: 'Mapa de Conexões',
        img: 'assets/photos/p10_board.jpg',
        exif: 'Ontem, 23:40 • Sala Cofre',
        description: 'Quadro conectando os desvios dos Casos #01, #03 e #07 à mesma conta offshore em Cayman.',
        svg: `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="300" fill="#090d16"/><circle cx="150" cy="150" r="65" fill="none" stroke="#e11d48" stroke-width="4"/><text x="150" y="145" fill="#fff" font-size="13" font-weight="900" text-anchor="middle">CAYMAN</text><text x="150" y="165" fill="#fb7185" font-size="11" text-anchor="middle">OPERAÇÃO ESPELHO</text></svg>`
      }
    ],
    bank: {
      accountOwner: 'Fundo Cayman Espelho',
      balance: 'R$ 12.400.000,00',
      alert: '🚨 Rede de lavagem interligada detectada.',
      transactions: [{ clueId: 'c10_bank', time: 'Resumo', title: 'Remessas Casos #01, #03 e #07', sub: 'Taxa de proteção: Diretor Sérgio', amount: '+ R$ 12.400.000,00', type: 'in' }]
    },
    vault: {
      pin: '0101',
      clueId: 'c10_vault',
      publicNotes: [{ title: '🔑 PIN', body: 'Dia e mês (DDMM) de criação da Divisão Digital (Ano Novo).' }],
      secretNotes: [{ title: '🚨 DOSSIÊ FINAL', body: 'O Diretor Sérgio protegia todos os criminosos em troca de 20% das remessas para Cayman. Enviei cópia para a Polícia Federal.' }]
    },
    mails: [
      { id: 'm10_div', clueId: 'c10_mail', sender: 'RH Divisão <rh@divisaodigital.gov>', time: '01 de Jan', subject: 'Fundação da Divisão (01/01)', snippet: 'Criada em 01 de janeiro (01/01)...', body: 'A Divisão Digital foi fundada em 01 de Janeiro (01/01).' }
    ],
    logs: [
      { time: '23:59:00', text: 'Servidor Central: Upload automático enviado para a Polícia Federal.', alert: true }
    ],
    quiz: [
      { question: '1. Quem era o infiltrado que protegia os criminosos dentro da Divisão Digital?', options: ['O perito Rafael Lima, que forjou o próprio sumiço na virada do ano', 'O Diretor Sérgio, chefe da Divisão que recebia 20% das remessas', 'O estagiário de TI que tinha acesso ao servidor central de logs', 'Ninguém da Divisão estava envolvido; foi um ataque externo'], correctIndex: 1 },
      { question: '2. O que conectava os Casos #01, #03 e #07?', options: ['A mesma rede de lavagem em Cayman protegida pelo Diretor Sérgio', 'Apenas coincidência de datas próximas no calendário da perícia', 'O mesmo advogado criminalista contratado pelos três suspeitos', 'O mesmo edifício comercial onde ficavam os escritórios das vítimas'], correctIndex: 0 },
      { question: '3. O que Rafael fez antes de desaparecer?', options: ['Apagou todos os arquivos do servidor central para proteger a equipe', 'Enviou o dossiê completo automaticamente para a Polícia Federal às 23h59', 'Fugiu para Paris no Voo 714 usando um passaporte diplomático reserva', 'Vendeu o aparelho criptografado para um comprador anônimo em Zurique'], correctIndex: 1 }
    ],
    conclusion: 'TEMPORADA 1 CONCLUÍDA COM MESTRIA! Você desmascarou o Diretor Sérgio, desmontou a rede da Operação Espelho e salvou o perito Rafael!'
  }
];
