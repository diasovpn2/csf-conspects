(function () {
  'use strict';
  window.CSF_TESTS = window.CSF_TESTS || [];
  window.CSF_TESTS.push({
    id: 'v4',
    code: 'V4',
    titleEn: 'Variant 4: Comprehensive Mixed Final Exam (M01–M27 & L1–L13)',
    titleRu: 'Вариант 4: Комплексный итоговый экзамен (M01–M27 и L1–L13)',
    descEn: '50 fresh exam questions spanning all 27 CyberEss modules, all 13 university lectures, Logic Map traps, and 2024–2026 case studies.',
    descRu: '50 новых экзаменационных вопросов по всем 27 модулям CyberEss, 13 лекциям курса, ловушкам Logic Map и кейсам 2024–2026 годов.',
    sections: ['All', 'Networks & Attacks', 'Defense & Crypto', 'Gov, Risk & IR'],
    questions: [
      {
        num: 1,
        section: 'Networks & Attacks',
        topicRef: 'm01',
        qEn: 'In the Lockheed Martin Cyber Kill Chain, which phase directly follows Installation and establishes a persistent remote communication channel before Actions on Objectives?',
        qRu: 'В модели Cyber Kill Chain какая фаза следует непосредственно за Installation и устанавливает канал удалённого управления перед Actions on Objectives?',
        options: [
          'Weaponization, where the payload is paired with an exploit',
          'Command and Control (C2), where remote control is established',
          'Reconnaissance, where public target metadata is gathered',
          'Delivery, where the artifact is transmitted to the victim'
        ],
        optionsRu: [
          'Weaponization, где нагрузка объединяется с эксплойтом',
          'Command and Control (C2), где устанавливается удалённое управление',
          'Reconnaissance, где собираются открытые сведения о цели',
          'Delivery, где артефакт передаётся жертве'
        ],
        answer: 1,
        expEn: 'Command and Control (C2) occurs after Installation so the adversary can remotely direct the compromised host toward final objectives.',
        expRu: 'Этап Command and Control (C2) наступает после Installation и даёт злоумышленнику удалённый канал управления узлом.'
      },
      {
        num: 2,
        section: 'Networks & Attacks',
        topicRef: 'm24',
        qEn: 'Which four core vertices define the Diamond Model of Intrusion Analysis used to correlate cyber incidents?',
        qRu: 'Какие четыре базовые вершины образуют модель Diamond Model для анализа и корреляции инцидентов?',
        options: [
          'Prevention, Detection, Containment, and Recovery',
          'Asset, Threat, Vulnerability, and Residual Risk',
          'Adversary, Capability, Infrastructure, and Victim',
          'Confidentiality, Integrity, Availability, and Non-repudiation'
        ],
        optionsRu: [
          'Предотвращение, обнаружение, сдерживание и восстановление',
          'Актив, угроза, уязвимость и остаточный риск',
          'Злоумышленник, возможности, инфраструктура и жертва',
          'Конфиденциальность, целостность, доступность и неотказуемость'
        ],
        answer: 2,
        expEn: 'The Diamond Model connects Adversary, Capability, Infrastructure, and Victim to analyze relationships across intrusion events.',
        expRu: 'Diamond Model связывает вершины Adversary, Capability, Infrastructure и Victim для анализа связей в инциденте.'
      },
      {
        num: 3,
        section: 'Networks & Attacks',
        topicRef: 'm02',
        qEn: 'Why are traditional Network Management Platforms (NMPs) considered outdated for modern enterprise environments?',
        qRu: 'Почему традиционные платформы управления сетью (NMP) считаются устаревшими для современных корпоративных сред?',
        options: [
          'Modern management adopts a holistic view centered on business processes rather than isolated devices',
          'Traditional NMPs encrypt all SNMP telemetry so administrators cannot view interface counters',
          'Modern networks no longer require configuration backups or fault monitoring',
          'Traditional NMPs eliminate the need for any hardware-vendor management utilities'
        ],
        optionsRu: [
          'Современное управление использует целостный (holistic) подход вокруг бизнес-процессов, а не отдельных устройств',
          'Традиционные NMP шифруют всю телеметрию SNMP так, что счётчики недоступны администратору',
          'Современным сетям больше не нужны резервные копии конфигураций и мониторинг сбоев',
          'Традиционные NMP полностью устраняют необходимость в утилитах от производителей оборудования'
        ],
        answer: 0,
        expEn: 'Modern holistic network management aligns monitoring and operations with end-to-end business processes rather than individual boxes.',
        expRu: 'Современный целостный подход ориентирован на сквозные бизнес-процессы, а не на администрирование разрозненных устройств.'
      },
      {
        num: 4,
        section: 'Networks & Attacks',
        topicRef: 'lec05',
        qEn: 'How does a three-tier network management architecture improve upon a classic two-tier manager-agent model?',
        qRu: 'Чем трёхуровневая архитектура управления сетью отличается от классической модели manager-agent?',
        options: [
          'It replaces all SNMP agents with manual command-line checks by engineers',
          'It removes the central management server so devices operate with no oversight',
          'It restricts monitoring exclusively to accounting data under ISO FCAPS',
          'It distributes collection and processing responsibilities across intermediate nodes'
        ],
        optionsRu: [
          'Она заменяет всех агентов SNMP ручными проверками через командную строку',
          'Она убирает центральный сервер управления, оставляя устройства без контроля',
          'Она ограничивает мониторинг только данными учёта (Accounting) в ISO FCAPS',
          'Она распределяет задачи сбора и обработки данных между промежуточными узлами'
        ],
        answer: 3,
        expEn: 'A three-tier architecture scales better than manager-agent by offloading polling and aggregation to intermediate nodes.',
        expRu: 'Трёхуровневая архитектура распределяет нагрузку опроса и агрегации через промежуточные узлы.'
      },
      {
        num: 5,
        section: 'Networks & Attacks',
        topicRef: 'm06',
        qEn: 'Under the secure network administration practices covered in Lecture 5 (CIS Control 7 / Netwrix), what is the minimum recommended frequency for auditing network device configurations?',
        qRu: 'Какова минимальная рекомендуемая частота аудита конфигураций сетевых устройств согласно Лекции 5 (CIS Control 7 / Netwrix)?',
        options: [
          'Only after a confirmed major security breach occurs',
          'At least once a month alongside automated change alerting',
          'Once every three years during hardware refresh cycles',
          'Only when a new Network Engineer is hired'
        ],
        optionsRu: [
          'Только после подтверждения крупного инцидента безопасности',
          'Не реже одного раза в месяц в сочетании с автоматическими оповещениями',
          'Один раз в три года при плановой замене оборудования',
          'Только при найме нового сетевого инженера'
        ],
        answer: 1,
        expEn: 'Configurations should be audited at least monthly so unauthorized or accidental drift is detected before exploitation.',
        expRu: 'Регулярный аудит не реже раза в месяц позволяет вовремя выявлять несанкционированные изменения и дрейф настроек.'
      },
      {
        num: 6,
        section: 'Networks & Attacks',
        topicRef: 'm03',
        qEn: 'What fundamental characteristic do Cross-Site Scripting (XSS) and Malvertising share from an end user perspective?',
        qRu: 'Какая общая черта объединяет атаки Cross-Site Scripting (XSS) и малвертайзинг (Malvertising) с точки зрения пользователя?',
        options: [
          'Both rely solely on brute-forcing administrator SSH credentials',
          'Both only affect unencrypted HTTP connections on public Wi-Fi',
          'Both inject malicious code into legitimate websites, putting users at risk even on trusted sites',
          'Both are eliminated completely by hiding HTML form fields'
        ],
        optionsRu: [
          'Обе атаки опираются исключительно на подбор паролей администратора по SSH',
          'Обе работают только при незашифрованном HTTP-подключении в публичном Wi-Fi',
          'Обе внедряют вредоносный код на легитимные сайты, подвергая риску пользователей даже на доверенных ресурсах',
          'Обе полностью устраняются сокрытием HTML-полей формы'
        ],
        answer: 2,
        expEn: 'XSS (via inputs/comments) and malvertising (via ad networks) both deliver malicious scripts through legitimate sites, requiring server controls and user awareness.',
        expRu: 'И XSS, и малвертайзинг внедряют вредоносный код в доверенные сайты, поэтому требуют серверной защиты и осведомлённости пользователей.'
      },
      {
        num: 7,
        section: 'Networks & Attacks',
        topicRef: 'lec03',
        qEn: 'Why does an HTTPS flood typically exhaust a web server much faster than an equivalent-rate plain HTTP flood?',
        qRu: 'Почему HTTPS-флуд обычно истощает ресурсы веб-сервера значительно быстрее, чем обычный HTTP-флуд при той же интенсивности запросов?',
        options: [
          'TLS cryptographic handshakes impose roughly 15 times more CPU overhead per connection',
          'HTTPS bypasses all network firewalls and automatically disables rate limiting',
          'HTTP traffic is automatically dropped by default on every enterprise CDN',
          'HTTPS packets always amplify reflection traffic by 1,000 times like UDP'
        ],
        optionsRu: [
          'Криптографическое рукопожатие TLS создаёт примерно в 15 раз большую нагрузку на CPU при каждом соединении',
          'HTTPS обходит любые сетевые экраны и автоматически отключает ограничение частоты запросов',
          'Обычный HTTP-трафик по умолчанию блокируется всеми корпоративными CDN',
          'Пакеты HTTPS всегда усиливают отражённый трафик в 1 000 раз, как UDP'
        ],
        answer: 0,
        expEn: 'Asymmetric cryptography during TLS session setup makes HTTPS floods far more computationally expensive for the origin server.',
        expRu: 'Асимметричная криптография на этапе установления TLS-сессии резко увеличивает вычислительную нагрузку на сервер.'
      },
      {
        num: 8,
        section: 'Networks & Attacks',
        topicRef: 'm04',
        qEn: 'How does the 2024–2026 "ClickFix" social engineering technique compromise a victim workstation?',
        qRu: 'Каким образом техника социальной инженерии «ClickFix» (2024–2026) приводит к компрометации рабочей станции жертвы?',
        options: [
          'By exploiting a zero-day buffer overflow inside router BGP routing tables',
          'By brute-forcing the user BitLocker recovery key over Bluetooth',
          'By intercepting SMS one-time codes via rogue cellular base stations',
          'By tricking users with fake verification prompts into pasting and executing clipboard commands'
        ],
        optionsRu: [
          'Эксплуатацией уязвимости нулевого дня в таблицах маршрутизации BGP',
          'Перебором ключа восстановления BitLocker через Bluetooth-интерфейс',
          'Перехватом одноразовых SMS-кодов с помощью поддельной базовой станции',
          'Обманом пользователя поддельным окном проверки, заставляя вставить и запустить команду из буфера обмена'
        ],
        answer: 3,
        expEn: 'ClickFix abuses user trust via fake CAPTCHA or error dialogs so the user manually executes a staged command from the clipboard.',
        expRu: 'ClickFix маскируется под проверку или исправление ошибки, побуждая пользователя самостоятельно выполнить скопированную команду.'
      },
      {
        num: 9,
        section: 'Networks & Attacks',
        topicRef: 'm05',
        qEn: 'Which wireless controller optimization feature actively steers capable dual-band client devices onto the less congested 5 GHz band?',
        qRu: 'Какая функция беспроводного контроллера целенаправленно переводит поддерживающие устройства на менее загруженный диапазон 5 ГГц?',
        options: [
          'Auto-Healing',
          'Client Steering',
          'Auto-Scaling',
          'Enhanced Open (OWE)'
        ],
        optionsRu: [
          'Auto-Healing',
          'Client Steering',
          'Auto-Scaling',
          'Enhanced Open (OWE)'
        ],
        answer: 1,
        expEn: 'Client Steering moves clients to 5 GHz, whereas Auto-Healing tunes AP transmit power and Auto-Scaling expands neighboring AP coverage.',
        expRu: 'Client Steering переводит клиентов на 5 ГГц, тогда как Auto-Healing регулирует мощность, а Auto-Scaling компенсирует мёртвые зоны.'
      },
      {
        num: 10,
        section: 'Networks & Attacks',
        topicRef: 'lec04',
        qEn: 'In enterprise Wi-Fi management, how does Auto-Scaling differ from Auto-Healing, and which RFC defines Enhanced Open (OWE)?',
        qRu: 'Чем Auto-Scaling отличается от Auto-Healing в корпоративном Wi-Fi и какой стандарт RFC описывает Enhanced Open (OWE)?',
        options: [
          'Auto-Scaling adjusts encryption keys; Enhanced Open is defined in RFC 3227',
          'Auto-Scaling disables 5 GHz radios; Enhanced Open is defined in RFC 1918',
          'Auto-Scaling has neighboring APs boost signal to cover dead zones; Enhanced Open is defined in RFC 8110',
          'Auto-Scaling hides the SSID broadcast; Enhanced Open is defined in RFC 2822'
        ],
        optionsRu: [
          'Auto-Scaling меняет ключи шифрования; Enhanced Open описан в RFC 3227',
          'Auto-Scaling отключает диапазон 5 ГГц; Enhanced Open описан в RFC 1918',
          'Auto-Scaling усиливает сигнал соседних точек для закрытия белых пятен; Enhanced Open описан в RFC 8110',
          'Auto-Scaling скрывает вещание SSID; Enhanced Open описан в RFC 2822'
        ],
        answer: 2,
        expEn: 'Auto-Scaling fills coverage gaps via neighboring APs (Auto-Healing tunes power), and OWE (opportunistic wireless encryption) is specified in IETF RFC 8110.',
        expRu: 'Auto-Scaling закрывает «белые пятна» соседними точками доступа, а шифрование открытых сетей Enhanced Open (OWE) описано в RFC 8110.'
      },
      {
        num: 11,
        section: 'Networks & Attacks',
        topicRef: 'm07',
        qEn: 'Why do modern infostealers such as Lumma frequently allow attackers to access cloud accounts even when two-factor authentication (2FA) is enabled?',
        qRu: 'Почему современные инфостилеры, такие как Lumma, часто позволяют злоумышленникам входить в облачные аккаунты даже при включённой 2FA?',
        options: [
          'They steal active browser session cookies and tokens directly from the endpoint',
          'They factor RSA-2048 keys locally on the victim laptop within milliseconds',
          'They force cloud identity providers to downgrade TLS 1.3 to plaintext HTTP',
          'They automatically rewrite server-side RBAC policies inside the SaaS database'
        ],
        optionsRu: [
          'Они крадут активные сессионные cookie и токены браузера непосредственно с устройства пользователя',
          'Они за миллисекунды раскладывают ключи RSA-2048 на ноутбуке жертвы',
          'Они заставляют облачных провайдеров понизить TLS 1.3 до открытого HTTP',
          'Они автоматически перезаписывают серверные политики RBAC в базе SaaS'
        ],
        answer: 0,
        expEn: 'Session cookie theft lets attackers replay an already-authenticated session, bypassing login-time 2FA prompts.',
        expRu: 'Кража сессионных cookie позволяет переиспользовать уже пройденную аутентификацию в обход повторного запроса 2FA.'
      },
      {
        num: 12,
        section: 'Networks & Attacks',
        topicRef: 'm08',
        qEn: 'In client-side web security, why is protecting first-party JavaScript important, and what practice should developers strictly avoid?',
        qRu: 'Почему в клиентской веб-безопасности важно защищать собственный (first-party) JavaScript и чего разработчикам следует строго избегать?',
        options: [
          'To speed up browser rendering; developers should avoid server-side input validation',
          'To eliminate the need for TLS; developers should disable Content Security Policy headers',
          'To replace third-party cookies; developers should store passwords in localStorage plaintext',
          'To preserve proper feature functionality; developers should avoid placing sensitive PII in accessible HTML meta fields'
        ],
        optionsRu: [
          'Для ускорения рендеринга браузера; следует избегать серверной валидации ввода',
          'Для отказа от TLS; следует отключать заголовки Content Security Policy',
          'Для замены сторонних cookie; следует хранить пароли в localStorage в открытом виде',
          'Для корректной работы функций; следует избегать размещения чувствительных PII в доступных meta-полях HTML'
        ],
        answer: 3,
        expEn: 'First-party JS integrity preserves intended application behavior on untrusted user devices, while sensitive PII must never sit in accessible meta tags.',
        expRu: 'Защита first-party JS обеспечивает корректную работу функций на неподконтрольном устройстве клиента, а PII нельзя хранить в доступных meta-полях.'
      },
      {
        num: 13,
        section: 'Networks & Attacks',
        topicRef: 'm09',
        qEn: 'How does an attacker commonly perform a Man-in-the-Middle (MitM) attack against encrypted traffic on a mobile device?',
        qRu: 'Каким способом злоумышленник обычно реализует атаку Man-in-the-Middle (MitM) против шифрованного трафика на мобильном устройстве?',
        options: [
          'By disabling the smartphone airplane mode remotely over NFC',
          'By tricking the user into installing a fake root CA certificate on the device',
          'By increasing the transmit power of nearby cellular towers',
          'By deleting the mobile application from the official app store'
        ],
        optionsRu: [
          'Дистанционным отключением авиарежима смартфона через NFC',
          'Обманным побуждением пользователя установить поддельный корневой сертификат на устройство',
          'Увеличением мощности передатчиков ближайших сотовых вышек',
          'Удалением мобильного приложения из официального магазина'
        ],
        answer: 1,
        expEn: 'Installing a rogue trusted certificate allows the attacker proxy to terminate and re-sign TLS traffic without browser/app warnings.',
        expRu: 'Установка поддельного доверенного сертификата позволяет перехватывать и переподписывать TLS-трафик без предупреждений.'
      },
      {
        num: 14,
        section: 'Networks & Attacks',
        topicRef: 'lec06',
        qEn: 'In mobile device forensics, what distinguishes physical extraction from logical extraction?',
        qRu: 'В чём главное отличие физического извлечения (physical extraction) от логического извлечения (logical extraction) в мобильной форензике?',
        options: [
          'Physical extraction reads only cloud backups, while logical extraction requires desoldering the CPU',
          'Physical extraction modifies active OS logs, while logical extraction decrypts iCloud natively',
          'Physical extraction copies raw flash storage bit-for-bit including deleted artifacts, while logical extraction reads OS-accessible files',
          'Physical extraction works without chain of custody, while logical extraction is inadmissible in audits'
        ],
        optionsRu: [
          'Физическое извлечение читает только облачные копии, а логическое требует выпаивания процессора',
          'Физическое извлечение меняет системные журналы, а логическое само расшифровывает iCloud',
          'Физическое извлечение делает побитовую копию памяти с удалёнными артефактами, а логическое читает доступные ОС файлы',
          'Физическое извлечение не требует цепочки хранения (chain of custody), в отличие от логического'
        ],
        answer: 2,
        expEn: 'Physical extraction captures raw storage sectors (enabling recovery of deleted records), whereas logical extraction queries active filesystem data.',
        expRu: 'Физическое извлечение снимает «сырую» копию памяти (включая удалённые данные), тогда как логическое получает лишь активные файлы через ОС.'
      },
      {
        num: 15,
        section: 'Networks & Attacks',
        topicRef: 'lec10',
        qEn: 'What systemic software supply-chain risk was exposed by the 2024 XZ Utils incident?',
        qRu: 'Какой системный риск цепочки поставок ПО наглядно продемонстрировал инцидент с XZ Utils в 2024 году?',
        options: [
          'Long-term social engineering of an open-source maintainer can insert stealthy backdoors into widely distributed packages',
          'Mandatory hardware security keys prevent all vulnerabilities in compiled C libraries',
          'Storing source code in public repositories eliminates the need for dependency verification',
          'Expired TLS certificates on package mirrors automatically quarantine infected binaries'
        ],
        optionsRu: [
          'Длительная социальная инженерия в отношении мейнтейнера открытого ПО способна внедрить скрытый бэкдор в массовые дистрибутивы',
          'Аппаратные ключи безопасности автоматически предотвращают любые ошибки в скомпилированных библиотеках C',
          'Размещение исходного кода в публичных репозиториях избавляет от необходимости проверять зависимости',
          'Истёкшие TLS-сертификаты зеркал пакетов автоматически изолируют заражённые бинарные файлы'
        ],
        answer: 0,
        expEn: 'The XZ Utils incident showed how patient maintainer compromise and obfuscated test artifacts can threaten downstream OS ecosystems.',
        expRu: 'Инцидент с XZ Utils показал, как перехват доверия мейнтейнера угрожает всей цепочке дистрибуции программного обеспечения.'
      },
      {
        num: 16,
        section: 'Networks & Attacks',
        topicRef: 'm12',
        qEn: 'Which operational lesson emerged from the July 2024 CrowdStrike outage that triggered global Windows BSOD crashes?',
        qRu: 'Какой ключевой операционный урок выявил глобальный сбой CrowdStrike в июле 2024 года, вызвавший массовые BSOD в Windows?',
        options: [
          'Endpoints should disable all EDR kernel drivers permanently',
          'Rapid security content updates require staged deployment rings and thorough pre-release validation',
          'Replacing local backups with ECB-mode encryption prevents kernel crashes',
          'Windows 10 End of Life eliminates kernel-mode driver dependencies'
        ],
        optionsRu: [
          'На рабочих станциях следует навсегда отключать все драйверы EDR уровня ядра',
          'Срочные обновления правил безопасности требуют поэтапного раската (staged rollout) и строгой валидации',
          'Замена локальных резервных копий на шифрование в режиме ECB предотвращает сбои ядра',
          'Окончание поддержки Windows 10 полностью убирает зависимость от драйверов ядра'
        ],
        answer: 1,
        expEn: 'Even benign faulty configuration updates at kernel privilege can cause massive availability outages without staged rollout rings.',
        expRu: 'Даже невредоносное ошибочное обновление на уровне ядра способно вызвать глобальный отказ доступности без поэтапного тестирования.'
      },
      {
        num: 17,
        section: 'Networks & Attacks',
        topicRef: 'ref-logic',
        qEn: 'According to the Logic Map security distinctions, what is the primary security benefit of Network Address Translation (NAT)?',
        qRu: 'Согласно карте логики (Logic Map), в чём заключается основное преимущество безопасности технологии NAT?',
        options: [
          'It encrypts all internal and external traffic better than a VPN',
          'It eliminates the need for perimeter firewalls and intrusion detection',
          'It automatically blocks phishing emails at the SMTP gateway',
          'It reduces exposed public IPs, making it harder for attackers to identify specific internal targets'
        ],
        optionsRu: [
          'Она шифрует весь внутренний и внешний трафик надёжнее, чем VPN',
          'Она устраняет необходимость в межсетевых экранах периметра и IDS',
          'Она автоматически блокирует фишинговые письма на почтовом шлюзе',
          'Она сокращает число публичных IP-адресов, усложняя поиск конкретных внутренних целей'
        ],
        answer: 3,
        expEn: 'NAT hides internal addressing behind fewer public IPs; encryption is handled by VPNs/TLS, not NAT.',
        expRu: 'NAT скрывает внутреннюю адресацию за меньшим числом публичных IP; шифрование же обеспечивают VPN и TLS.'
      },
      {
        num: 18,
        section: 'Defense & Crypto',
        topicRef: 'm10',
        qEn: 'Why does a whitelist (allowlist) approach generally provide stronger access or application security than a blacklist (blocklist)?',
        qRu: 'Почему подход белого списка (whitelist) обычно обеспечивает более надёжную защиту доступа и приложений, чем чёрный список (blacklist)?',
        options: [
          'A blacklist automatically encrypts unapproved network packets',
          'A whitelist requires zero initial configuration or asset inventory',
          'A whitelist permits only explicitly approved items and denies everything else by default',
          'A blacklist prevents zero-day malware before signatures are published'
        ],
        optionsRu: [
          'Чёрный список автоматически шифрует неразрешённые сетевые пакеты',
          'Белый список вообще не требует начальной настройки или инвентаризации активов',
          'Белый список разрешает только явно одобренные объекты, блокируя всё остальное по умолчанию',
          'Чёрный список предотвращает вредоносное ПО нулевого дня до выхода сигнатур'
        ],
        answer: 2,
        expEn: 'Default-deny whitelisting blocks unknown threats automatically, whereas blacklisting only stops previously known bad items.',
        expRu: 'Белый список работает по принципу «запрещено всё, что не разрешено явно», поэтому останавливает и неизвестные угрозы.'
      },
      {
        num: 19,
        section: 'Defense & Crypto',
        topicRef: 'm14',
        qEn: 'What is the standard Cisco placement rule for Extended ACLs versus Standard ACLs on routers?',
        qRu: 'Каково стандартное правило размещения расширенных (Extended) и стандартных (Standard) списков контроля доступа ACL на маршрутизаторах?',
        options: [
          'Extended ACLs are placed closest to the source; Standard ACLs are placed closest to the destination',
          'Extended ACLs are placed closest to the destination; Standard ACLs are placed closest to the source',
          'Both Standard and Extended ACLs must be placed only on core internet-facing interfaces',
          'Standard ACLs filter Layer 7 URLs; Extended ACLs filter only MAC addresses'
        ],
        optionsRu: [
          'Extended ACL размещают ближе к источнику, а Standard ACL — ближе к назначению',
          'Extended ACL размещают ближе к назначению, а Standard ACL — ближе к источнику',
          'Оба типа ACL следует размещать исключительно на внешних интерфейсах ядра сети',
          'Standard ACL фильтруют URL уровня L7, а Extended ACL — только MAC-адреса'
        ],
        answer: 0,
        expEn: 'Extended ACLs match source, destination, and ports so they drop unwanted traffic near the source; Standard ACLs match only source IP so they go near the destination.',
        expRu: 'Extended ACL фильтруют точно и отсекают лишний трафик у источника, а Standard ACL проверяют лишь IP источника и ставятся ближе к цели.'
      },
      {
        num: 20,
        section: 'Defense & Crypto',
        topicRef: 'm15',
        qEn: 'In a Zone-Based Policy Firewall (ZPF), how does the "inspect" action differ from the "pass" action?',
        qRu: 'В чём отличие действия «inspect» от действия «pass» в зональном межсетевом экране (Zone-Based Policy Firewall, ZPF)?',
        options: [
          'inspect silently discards packets, while pass logs every payload to syslog',
          'inspect performs stateful inspection permitting return traffic dynamically, while pass allows traffic one way without state tracking',
          'inspect applies only to router management traffic, while pass applies only to VPN tunnels',
          'inspect disables TCP handshake validation, while pass enforces deep packet decryption'
        ],
        optionsRu: [
          'inspect тихо отбрасывает пакеты, а pass записывает содержимое каждого пакета в syslog',
          'inspect выполняет stateful-инспекцию с динамическим разрешением обратного трафика, а pass пропускает трафик без отслеживания состояния',
          'inspect применяется только к трафику управления роутером, а pass — только к VPN-туннелям',
          'inspect отключает проверку TCP-рукопожатия, а pass принудительно расшифровывает пакеты'
        ],
        answer: 1,
        expEn: 'ZPF inspect tracks session state so legitimate return traffic is allowed automatically, whereas pass requires an explicit reverse policy.',
        expRu: 'Действие inspect отслеживает состояние сессии и разрешает ответный трафик, а pass пропускает поток односторонне без сохранения состояния.'
      },
      {
        num: 21,
        section: 'Defense & Crypto',
        topicRef: 'm16',
        qEn: 'Within a Zone-Based Policy Firewall configuration, which traffic is governed by the built-in "self" zone?',
        qRu: 'Какой трафик регулируется встроенной зоной «self» в конфигурации Zone-Based Policy Firewall?',
        options: [
          'Transit traffic passing from an internal LAN zone to an external WAN zone',
          'Broadcast Wi-Fi frames exchanged between two wireless access points',
          'Encrypted end-to-end messaging traffic inside a mobile chat application',
          'Traffic originating from or destined directly to the firewall router itself'
        ],
        optionsRu: [
          'Транзитный трафик, проходящий из внутренней зоны LAN во внешнюю зону WAN',
          'Широковещательные кадры Wi-Fi между двумя беспроводными точками доступа',
          'Сквозной шифрованный трафик сообщений внутри мобильного мессенджера',
          'Трафик, исходящий от самого маршрутизатора с межсетевым экраном или адресованный ему напрямую'
        ],
        answer: 3,
        expEn: 'The self zone represents the router control/management plane itself (e.g., SSH, routing protocols, or pings to/from the device).',
        expRu: 'Зона self описывает сам маршрутизатор (например, управление по SSH или протоколы маршрутизации к нему/от него), а не транзитный трафик.'
      },
      {
        num: 22,
        section: 'Defense & Crypto',
        topicRef: 'm20',
        qEn: 'Why is maintaining a synchronized network time source (such as NTP) critical for network defense and operations?',
        qRu: 'Почему наличие единого синхронизированного источника времени (например, NTP) критически важно для сетевой защиты и расследований?',
        options: [
          'It increases Ethernet link bandwidth across segmented VLANs',
          'It replaces the need for central logging servers and IDS sensors',
          'It enables accurate real-time log correlation and forensic timeline reconstruction',
          'It prevents attackers from performing ARP spoofing on local switches'
        ],
        optionsRu: [
          'Оно увеличивает пропускную способность Ethernet в сегментированных VLAN',
          'Оно заменяет серверы централизованного логирования и сенсоры IDS',
          'Оно позволяет точно сопоставлять журналы в реальном времени и восстанавливать хронологию при расследовании',
          'Оно защищает локальные коммутаторы от атак ARP-спуфинга'
        ],
        answer: 2,
        expEn: 'Without consistent timestamps across devices, analysts cannot reliably correlate events across firewalls, servers, and endpoints.',
        expRu: 'Без синхронного времени на всех узлах невозможно корректно сопоставлять события разных журналов при анализе и форензике.'
      },
      {
        num: 23,
        section: 'Defense & Crypto',
        topicRef: 'm13',
        qEn: 'Why do hybrid protocols like TLS 1.3 pair asymmetric cryptography during the handshake with symmetric cryptography for session data?',
        qRu: 'Почему гибридные протоколы, такие как TLS 1.3, используют асимметричную криптографию на этапе рукопожатия и симметричную — для передачи данных?',
        options: [
          'Asymmetric crypto establishes shared keys without pre-shared secrets, while symmetric crypto encrypts bulk data far faster',
          'Symmetric crypto provides digital signatures for PKI certificates, while asymmetric crypto hashes passwords',
          'Asymmetric crypto compresses network packets, while symmetric crypto prevents IP fragmentation',
          'Symmetric crypto eliminates the need for random nonces, while asymmetric crypto replaces all CAs'
        ],
        optionsRu: [
          'Асимметричная криптография безопасно согласует общий ключ без предварительного обмена, а симметричная намного быстрее шифрует основной поток данных',
          'Симметричная криптография создаёт цифровые подписи сертификатов PKI, а асимметричная хэширует пароли',
          'Асимметричная криптография сжимает сетевые пакеты, а симметричная предотвращает фрагментацию IP',
          'Симметричная криптография отменяет нужду в случайных числах (nonce), а асимметричная заменяет удостоверяющие центры'
        ],
        answer: 0,
        expEn: 'Hybrid encryption combines the key-exchange convenience of asymmetric algorithms with the high throughput of symmetric ciphers like AES or ChaCha20.',
        expRu: 'Гибридная схема объединяет удобство согласования ключей асимметричной криптографией со скоростью симметричных шифров (AES, ChaCha20).'
      },
      {
        num: 24,
        section: 'Defense & Crypto',
        topicRef: 'lec08',
        qEn: 'What cryptographic function does NIST FIPS 203 (ML-KEM) provide in the transition to Post-Quantum Cryptography (PQC)?',
        qRu: 'Какую криптографическую функцию обеспечивает стандарт NIST FIPS 203 (ML-KEM) при переходе к постквантовой криптографии (PQC)?',
        options: [
          'Password stretching using memory-hard salt iterations like Argon2',
          'Quantum-resistant key encapsulation to establish shared symmetric keys',
          'Deterministic collision-resistant file hashing replacing SHA-3',
          'Homomorphic arithmetic on unencrypted database columns'
        ],
        optionsRu: [
          'Усиление паролей с помощью соления и ресурсоёмкого хэширования наподобие Argon2',
          'Квантово-устойчивую инкапсуляцию ключей для выработки общих симметричных ключей',
          'Детерминированное хэширование файлов вместо стандарта SHA-3',
          'Гомоморфные вычисления над незашифрованными столбцами базы данных'
        ],
        answer: 1,
        expEn: 'ML-KEM (FIPS 203) is NIST primary post-quantum key encapsulation mechanism, complementing ML-DSA and SLH-DSA for digital signatures.',
        expRu: 'ML-KEM (FIPS 203) — стандарт постквантового механизма инкапсуляции ключей, дополняющий подписи ML-DSA и SLH-DSA.'
      },
      {
        num: 25,
        section: 'Defense & Crypto',
        topicRef: 'm19',
        qEn: 'What is the core idea behind the "Hotel principle" in practical cryptographic key management?',
        qRu: 'В чём заключается суть «принципа отеля» (Hotel principle) в практическом управлении криптографическими ключами?',
        options: [
          'Reusing a single static AES key across every user session for 10 years',
          'Publishing the master private key in Certificate Transparency logs',
          'Encrypting every file twice using Electronic Codebook (ECB) mode',
          'Separating a protected master key from short-lived scoped working keys to limit compromise impact'
        ],
        optionsRu: [
          'Повторном использовании одного статического ключа AES во всех сессиях в течение 10 лет',
          'Публикации закрытого мастер-ключа в журналах Certificate Transparency',
          'Двойном шифровании каждого файла в режиме Electronic Codebook (ECB)',
          'Разделении защищённого мастер-ключа и короткоживущих рабочих ключей для ограничения ущерба при компрометации'
        ],
        answer: 3,
        expEn: 'Like hotel master keys versus disposable room keycards, short-lived working keys ensure one leaked key does not expose the entire system.',
        expRu: 'Как карта гостя в отеле не заменяет мастер-ключ, компрометация рабочего ключа не раскрывает всю систему.'
      },
      {
        num: 26,
        section: 'Defense & Crypto',
        topicRef: 'lec09',
        qEn: 'Which implementation flaw enabled attackers to mathematically recover the private signing key in the 2010 Sony PlayStation 3 breach?',
        qRu: 'Какая ошибка реализации криптографии позволила злоумышленникам математически вычислить закрытый ключ подписи в инциденте Sony PS3 (2010)?',
        options: [
          'Reusing the same random nonce (k) across multiple ECDSA signatures',
          'Deploying Forward Secrecy with ephemeral per-session Diffie-Hellman keys',
          'Using Authenticated Encryption with Associated Data (AEAD)',
          'Enforcing 3-of-5 threshold secret sharing across hardware modules'
        ],
        optionsRu: [
          'Повторное использование одного случайного числа nonce (k) для разных подписей ECDSA',
          'Применение прямой секретности (Forward Secrecy) с эфемерными ключами Диффи–Хеллмана',
          'Использование аутентифицированного шифрования (AEAD)',
          'Разделение секрета по пороговой схеме 3-из-5 между аппаратными модулями'
        ],
        answer: 0,
        expEn: 'Reusing the ECDSA nonce k leaks the private signing key through simple algebraic comparison of two signatures.',
        expRu: 'Повторное использование одноразового числа k в ECDSA позволяет алгебраически восстановить закрытый ключ по двум подписям.'
      },
      {
        num: 27,
        section: 'Defense & Crypto',
        topicRef: 'm18',
        qEn: 'Which password policy directly reflects NIST SP 800-63B-4 (August 2025) recommendations?',
        qRu: 'Какая парольная политика напрямую соответствует рекомендациям стандарта NIST SP 800-63B-4 (август 2025)?',
        options: [
          'Mandatory 60-day password rotation and strict special-character composition rules',
          'Blocking password managers by disabling paste in login fields',
          'Minimum 15-character length for single-factor passwords, breach-list screening, and no arbitrary periodic rotation',
          'Storing passwords using fast unsalted SHA-256 hashes for faster authentication'
        ],
        optionsRu: [
          'Обязательная смена пароля каждые 60 дней и жёсткие правила набора спецсимволов',
          'Блокировка вставки из менеджеров паролей в полях входа',
          'Длина не менее 15 символов для однофакторных паролей, проверка по базам утечек и отказ от периодической смены',
          'Хранение паролей в виде быстрых хэшей SHA-256 без соли для ускорения входа'
        ],
        answer: 2,
        expEn: 'NIST SP 800-63B-4 emphasizes length (>=15 chars when password-only), checking breached password lists, allowing paste, and dropping periodic rotation.',
        expRu: 'NIST SP 800-63B-4 делает ставку на длину (>=15 символов без MFA), проверку по словарям утечек, поддержку вставки и отмену регулярной ротации.'
      },
      {
        num: 28,
        section: 'Defense & Crypto',
        topicRef: 'lec11',
        qEn: 'What fundamental access-control weakness enabled the widespread 2024 Snowflake customer data breaches?',
        qRu: 'Какая фундаментальная слабость контроля доступа сделала возможными массовые утечки данных клиентов Snowflake в 2024 году?',
        options: [
          'Quantum computers broke FIDO2 hardware passkeys on Snowflake portals',
          'Targeted customer accounts lacked MFA, allowing login with infostealer-harvested credentials',
          'Snowflake disabled TLS encryption for all cloud storage buckets',
          'Attackers exploited a physical USB baiting drop inside Snowflake headquarters'
        ],
        optionsRu: [
          'Квантовые компьютеры взломали аппаратные ключи FIDO2 на порталах Snowflake',
          'На скомпрометированных аккаунтах отсутствовала MFA, что позволило войти по украденным стиллерами учётным данным',
          'Snowflake отключила шифрование TLS для всех облачных хранилищ',
          'Злоумышленники применили подброшенную флешку в главном офисе Snowflake'
        ],
        answer: 1,
        expEn: 'Attackers reused previously stolen passwords from infostealer logs against Snowflake accounts that did not enforce MFA.',
        expRu: 'Злоумышленники использовали ранее похищенные инфостилерами пароли против учётных записей без обязательной многофакторной аутентификации.'
      },
      {
        num: 29,
        section: 'Defense & Crypto',
        topicRef: 'm11',
        qEn: 'Which event illustrates a violation of horizontal access control?',
        qRu: 'Какой сценарий иллюстрирует нарушение горизонтального контроля доступа (horizontal access control)?',
        options: [
          'A guest user successfully opens the system administrator configuration console',
          'An external firewall drops incoming malformed packets on port 443',
          'A database administrator rotates encryption keys according to schedule',
          'A regular customer views another customer private account having the same privilege level'
        ],
        optionsRu: [
          'Гостевой пользователь успешно открывает консоль администратора системы',
          'Внешний межсетевой экран отбрасывает некорректные пакеты на порту 443',
          'Администратор базы данных планово обновляет ключи шифрования',
          'Обычный клиент просматривает закрытый аккаунт другого клиента с тем же уровнем привилегий'
        ],
        answer: 3,
        expEn: 'Horizontal violations occur across peer accounts at the same privilege tier, whereas vertical escalation moves up to admin privileges.',
        expRu: 'Горизонтальное нарушение даёт доступ к данным равного по правам пользователя, а вертикальное — повышение до более высоких привилегий.'
      },
      {
        num: 30,
        section: 'Defense & Crypto',
        topicRef: 'm17',
        qEn: 'Under the Cloud Shared Responsibility Model, which area always remains the customer responsibility even in SaaS and PaaS environments?',
        qRu: 'Согласно модели разделённой ответственности в облаке (Shared Responsibility), какая область всегда остаётся за клиентом даже в SaaS и PaaS?',
        options: [
          'Managing user identities, access permissions (RBAC), and data classification',
          'Securing physical data center fences and cooling infrastructure',
          'Patching the underlying cloud provider hypervisor hardware',
          'Replacing failed hard drives inside the provider storage racks'
        ],
        optionsRu: [
          'Управление учётными записями, правами доступа (RBAC) и классификацией данных',
          'Физическая охрана периметра ЦОД и систем охлаждения',
          'Обновление прошивок гипервизора на оборудовании облачного провайдера',
          'Замена вышедших из строя дисков в серверных стойках провайдера'
        ],
        answer: 0,
        expEn: 'Regardless of service model, the cloud customer always owns data governance, identities, and access configuration.',
        expRu: 'Независимо от модели (IaaS, PaaS, SaaS) клиент всегда отвечает за свои данные, идентификацию и настройку прав доступа.'
      },
      {
        num: 31,
        section: 'Defense & Crypto',
        topicRef: 'lec07',
        qEn: 'In database security terminology (Lecture 7), what threat is described by the term "Dead souls"?',
        qRu: 'Какую угрозу безопасности баз данных в Лекции 7 описывает термин «Мёртвые души» (Dead souls)?',
        options: [
          'Unencrypted backup tapes lost during physical courier transport',
          'Automated SQL injection scanners probing public login forms',
          'Active or unrevoked database accounts belonging to former employees or retired services',
          'Denial-of-service floods exhausting database connection pools'
        ],
        optionsRu: [
          'Незашифрованные резервные ленты, утерянные при физической перевозке',
          'Автоматические сканеры SQL-инъекций, проверяющие публичные формы входа',
          'Неотозванные учётные записи уволенных сотрудников или выведенных сервисов с лишними правами',
          'DDoS-атаки, исчерпывающие пул подключений к базе данных'
        ],
        answer: 2,
        expEn: 'Dormant accounts from departed staff or unused services retain excessive access and are prime targets for stealthy abuse.',
        expRu: 'Забытые аккаунты бывших сотрудников сохраняют избыточные привилегии и часто используются злоумышленниками незаметно.'
      },
      {
        num: 32,
        section: 'Defense & Crypto',
        topicRef: 'm23',
        qEn: 'How does a penetration test fundamentally differ from a vulnerability assessment?',
        qRu: 'В чём состоит принципиальное отличие теста на проникновение (pentest) от оценки уязвимостей (vulnerability assessment)?',
        options: [
          'A vulnerability assessment requires no permission, while a pentest breaks the law',
          'A vulnerability assessment only identifies weaknesses, whereas a pentest actively attempts to exploit them with permission',
          'A vulnerability assessment tests employees via phishing, whereas a pentest only inspects paper policies',
          'A pentest automatically patches every flaw it discovers without human involvement'
        ],
        optionsRu: [
          'Оценка уязвимостей не требует разрешения, а пентест всегда является незаконным',
          'Оценка уязвимостей лишь выявляет слабые места, тогда как пентест с разрешения заказчика пытается их эксплуатировать',
          'Оценка уязвимостей проверяет персонал фишингом, а пентест изучает только бумажные регламенты',
          'Пентест автоматически устанавливает патчи на все найденные дыры без участия человека'
        ],
        answer: 1,
        expEn: 'Vulnerability assessments discover and catalog flaws, whereas authorized penetration tests simulate real attackers by exploiting them.',
        expRu: 'Сканирование и оценка лишь находят уязвимости, а пентест легально проверяет возможность их реальной эксплуатации.'
      },
      {
        num: 33,
        section: 'Defense & Crypto',
        topicRef: 'ref-logic',
        qEn: 'When comparing Black-Box and White-Box penetration testing, what is the main drawback of Black-Box testing?',
        qRu: 'Каков главный недостаток тестирования методом «чёрного ящика» (Black-Box) по сравнению с «белым ящиком» (White-Box)?',
        options: [
          'It provides full source code access, making it less realistic',
          'It automatically guarantees zero false positives across all layers',
          'It eliminates the planning and scoping stage of testing',
          'It may miss vulnerabilities due to limited prior knowledge and time constraints'
        ],
        optionsRu: [
          'Оно даёт полный доступ к исходному коду, снижая реалистичность',
          'Оно автоматически гарантирует отсутствие ложных срабатываний на всех уровнях',
          'Оно отменяет начальный этап планирования и согласования границ (planning)',
          'Оно может пропустить уязвимости из-за минимума исходной информации и нехватки времени'
        ],
        answer: 3,
        expEn: 'Black-box testing mimics an outsider realistically, but limited knowledge and time mean hidden flaws can go undiscovered.',
        expRu: 'Black-Box реалистично имитирует внешнего атакующего, но дефицит знаний о системе и времени повышает риск пропуска уязвимостей.'
      },
      {
        num: 34,
        section: 'Defense & Crypto',
        topicRef: 'lec01',
        qEn: 'Under the Information Security fundamentals in Lecture 1, what does the "time factor" of Availability mean?',
        qRu: 'Что означает «фактор времени» для свойства доступности (Availability) в основах информационной безопасности (Лекция 1)?',
        options: [
          'Authorized users must be able to access required information within an acceptable defined timeframe',
          'Confidential data must be rotated to public status after 90 days',
          'Static integrity prohibits any modification of database records over time',
          'All security controls must expire automatically at midnight'
        ],
        optionsRu: [
          'Авторизованные пользователи должны получать нужную информацию в пределах допустимого заданного времени',
          'Конфиденциальные данные обязаны становиться публичными спустя 90 дней',
          'Статическая целостность запрещает любое изменение записей базы данных со временем',
          'Все средства защиты должны автоматически отключаться ровно в полночь'
        ],
        answer: 0,
        expEn: 'Information available too late to serve its operational purpose fails the time requirement of Availability.',
        expRu: 'Если система или данные становятся доступны слишком поздно для выполнения задачи, требование доступности нарушено.'
      },
      {
        num: 35,
        section: 'Gov, Risk & IR',
        topicRef: 'm21',
        qEn: 'Which set accurately lists the four standard risk treatment options summarized by the mnemonic E-R-S-A?',
        qRu: 'Какой набор точно перечисляет четыре стандартных варианта обработки риска по мнемонике E-R-S-A?',
        options: [
          'Encrypt, Rotate, Scan, Audit',
          'Escalate, Report, Silence, Archive',
          'Eliminate, Reduce, Share, Accept',
          'Evade, Ignore, Replace, Delay'
        ],
        optionsRu: [
          'Шифровать, ротировать, сканировать, проверять',
          'Эскалировать, доложить, скрыть, архивировать',
          'Устранить (Eliminate), снизить (Reduce), разделить (Share), принять (Accept)',
          'Уклониться, игнорировать, заменить, отложить'
        ],
        answer: 2,
        expEn: 'E-R-S-A stands for Eliminate (avoid), Reduce (mitigate), Share (transfer/insure), and Accept (retain).',
        expRu: 'Четыре способа обработки риска: устранить (избежать), снизить (смягчить), разделить (передать, например страхованием) и принять.'
      },
      {
        num: 36,
        section: 'Gov, Risk & IR',
        topicRef: 'lec12',
        qEn: 'How does the focus of a Detective control differ from a Forensic control?',
        qRu: 'Чем фокус обнаруживающего (Detective) контроля отличается от криминалистического (Forensic) контроля?',
        options: [
          'Detective controls encrypt data at rest, while forensic controls block outbound ports',
          'Detective controls identify suspicious activity, whereas forensic controls collect and preserve evidence',
          'Detective controls patch software flaws, whereas forensic controls train end users',
          'Detective controls replace preventive firewalls, whereas forensic controls insure financial loss'
        ],
        optionsRu: [
          'Обнаруживающие контроли шифруют данные, а криминалистические блокируют порты',
          'Обнаруживающие контроли выявляют подозрительную активность, а криминалистические собирают и сохраняют доказательства',
          'Обнаруживающие контроли устанавливают патчи, а криминалистические обучают персонал',
          'Обнаруживающие контроли заменяют межсетевые экраны, а криминалистические страхуют ущерб'
        ],
        answer: 1,
        expEn: 'Detective controls spot anomalies or ongoing incidents, while forensic controls focus on preserving verifiable evidence for investigation.',
        expRu: 'Detective-контроли фиксируют подозрительную активность, а Forensic-контроли обеспечивают сбор доказательств для расследования.'
      },
      {
        num: 37,
        section: 'Gov, Risk & IR',
        topicRef: 'm22',
        qEn: 'What breach notification timelines are established by Kazakhstan Laws No. 94-V ("On Personal Data") and No. 418-V ("On Informatization")?',
        qRu: 'Какие сроки уведомления об инцидентах установлены законами РК № 94-V («О персональных данных») и № 418-V («Об информатизации»)?',
        options: [
          '72 hours for both personal data breaches and operational IS incidents',
          '30 calendar days under Law 94-V and 7 days under Law 418-V',
          'Only annual reporting during external financial audits',
          '1 working day to the authorized body under Law 94-V, and 3 hours for IS centers under Law 418-V'
        ],
        optionsRu: [
          '72 часа как для утечек персональных данных, так и для инцидентов ИБ',
          '30 календарных дней по Закону 94-V и 7 дней по Закону 418-V',
          'Только ежегодная отчётность во время внешнего финансового аудита',
          '1 рабочий день уполномоченному органу по Закону 94-V и 3 часа для центров ИБ по Закону 418-V'
        ],
        answer: 3,
        expEn: 'RK Law 94-V mandates personal data breach notification within 1 working day, while Law 418-V mandates 3-hour IS incident reporting to KZ-CERT/NCC IS.',
        expRu: 'Закон РК 94-V требует уведомить орган в течение 1 рабочего дня, а Закон 418-V задаёт 3 часа на сообщение об инциденте ИБ (KZ-CERT / НКЦ ИБ).'
      },
      {
        num: 38,
        section: 'Gov, Risk & IR',
        topicRef: 'lec13',
        qEn: 'Why should vulnerability management teams combine CVSS v4.0 with EPSS, CISA KEV, and asset context instead of relying on Base CVSS alone?',
        qRu: 'Почему при приоритизации уязвимостей следует сочетать CVSS v4.0 с EPSS, CISA KEV и контекстом актива, а не опираться только на базовую оценку CVSS?',
        options: [
          'CVSS reflects technical severity, whereas EPSS estimates exploitation probability and KEV confirms active exploitation',
          'EPSS automatically generates source-code patches for every CVE in the NVD database',
          'CVSS v4.0 measures only financial cost, whereas KEV measures network bandwidth',
          'Combining them allows organizations to skip the Verify phase of the vulnerability lifecycle'
        ],
        optionsRu: [
          'CVSS отражает техническую критичность, тогда как EPSS оценивает вероятность эксплуатации, а KEV подтверждает реальные атаки',
          'EPSS автоматически генерирует патчи исходного кода для каждой записи CVE в NVD',
          'CVSS v4.0 измеряет только финансовый ущерб, а KEV — пропускную способность сети',
          'Их сочетание позволяет полностью пропустить этап проверки (Verify) в жизненном цикле уязвимостей'
        ],
        answer: 0,
        expEn: 'Pairing technical severity (CVSS) with exploit likelihood (EPSS), known active exploitation (KEV), and business criticality focuses patching where risk is highest.',
        expRu: 'Сочетание тяжести (CVSS), вероятности атаки (EPSS), факта эксплуатации (KEV) и критичности актива оптимизирует очерёдность патчинга.'
      },
      {
        num: 39,
        section: 'Gov, Risk & IR',
        topicRef: 'm25',
        qEn: 'In the 3-2-1-1-0 backup strategy, what does the second "1" specifically require?',
        qRu: 'Что конкретно означает вторая «1» в правиле резервного копирования 3-2-1-1-0?',
        options: [
          'Using 1 single cloud vendor for both primary production and all backups',
          'Keeping 1 unencrypted copy directly attached to the domain controller',
          'Maintaining at least 1 immutable or offline air-gapped copy protected from ransomware',
          'Performing 1 full backup restore test every 10 years'
        ],
        optionsRu: [
          'Использование 1 облачного провайдера для основной системы и всех копий',
          'Хранение 1 незашифрованной копии, постоянно подключённой к контроллеру домена',
          'Наличие минимум 1 неизменяемой (immutable) или автономной (air-gapped) копии для защиты от шифровальщиков',
          'Проведение 1 теста восстановления раз в 10 лет'
        ],
        answer: 2,
        expEn: '3-2-1-1-0 stands for 3 copies, 2 media types, 1 offsite, 1 immutable/offline, and 0 errors after verification.',
        expRu: 'Формула 3-2-1-1-0 означает: 3 копии, 2 носителя, 1 вне площадки, 1 неизменяемая или оффлайн-копия и 0 ошибок при проверке.'
      },
      {
        num: 40,
        section: 'Gov, Risk & IR',
        topicRef: 'm26',
        qEn: 'In a Business Impact Analysis (BIA), why must the Recovery Time Objective (RTO) always be strictly less than the Maximum Tolerable Downtime (MTD)?',
        qRu: 'Почему при анализе влияния на бизнес (BIA) целевое время восстановления (RTO) всегда должно быть строго меньше максимально допустимого простоя (MTD)?',
        options: [
          'Because RPO measures hardware cost rather than data loss intervals',
          'Because recovery must complete before downtime crosses the threshold of unacceptable business damage',
          'Because MTD is only calculated for cold sites and never applies to critical applications',
          'Because RTO includes the time required to negotiate cyber insurance payouts after recovery'
        ],
        optionsRu: [
          'Потому что RPO измеряет стоимость оборудования, а не интервал потери данных',
          'Потому что восстановление должно завершиться до того, как простой превысит критический порог ущерба для бизнеса',
          'Потому что MTD рассчитывается только для «холодных» площадок и не относится к важным сервисам',
          'Потому что RTO включает время переговоров со страховой компанией после восстановления'
        ],
        answer: 1,
        expEn: 'If RTO meets or exceeds MTD, the organization suffers irreversible operational or financial harm before service returns.',
        expRu: 'Если RTO достигнет или превысит MTD, организация понесёт неприемлемый ущерб раньше, чем сервис вернётся в строй.'
      },
      {
        num: 41,
        section: 'Gov, Risk & IR',
        topicRef: 'lec02',
        qEn: 'What key behavioral vulnerability was highlighted by the "Promotion in a cafe" social engineering pentest discussed in Lecture 2?',
        qRu: 'Какую ключевую поведенческую уязвимость продемонстрировал тест «Акция в кафе» из Лекции 2?',
        options: [
          'Zero employees ever interact with external promotional emails',
          'Technical spam filters catch 100% of typosquatted domain links',
          'Only IT administrators fall for physical USB baiting drops',
          'Roughly 18% of recipients not only clicked the lure link but also submitted credentials or data'
        ],
        optionsRu: [
          'Ни один сотрудник никогда не взаимодействует с внешними рекламными письмами',
          'Технические спам-фильтры перехватывают 100% ссылок с тайпсквоттингом',
          'Только ИТ-администраторы попадаются на подброшенные USB-накопители',
          'Около 18% получателей не просто перешли по ссылке, но и ввели свои данные на поддельном ресурсе'
        ],
        answer: 3,
        expEn: 'In the exercise, 77% ignored the lure, 5% clicked without submitting, and 18% entered data, underscoring the need for user awareness.',
        expRu: 'В тесте 77% проигнорировали письмо, 5% лишь перешли по ссылке, а 18% ввели данные, подтвердив важность обучения персонала.'
      },
      {
        num: 42,
        section: 'Gov, Risk & IR',
        topicRef: 'm27',
        qEn: 'According to RFC 3227 Order of Volatility, which category of digital evidence must forensic responders collect first?',
        qRu: 'Согласно порядку летучести (Order of Volatility) стандарта RFC 3227, какую категорию доказательств следует собирать в первую очередь?',
        options: [
          'CPU registers, caches, and volatile RAM before disk storage and archival backups',
          'Offline tape archives and printed paper access logs before memory',
          'Physical hard drive sectors before inspecting running network connections',
          'Remote cloud audit logs before capturing local system memory'
        ],
        optionsRu: [
          'Регистры CPU, кэш и оперативную память (RAM) до дисковых накопителей и архивных копий',
          'Автономные ленточные архивы и бумажные журналы до снятия оперативной памяти',
          'Секторы жёстких дисков до фиксации активных сетевых соединений',
          'Удалённые облачные журналы до захвата локальной оперативной памяти'
        ],
        answer: 0,
        expEn: 'RFC 3227 mandates collecting the most ephemeral artifacts (registers, cache, RAM) first so power loss or reboot does not destroy them.',
        expRu: 'RFC 3227 предписывает начинать сбор с самых недолговечных данных (регистры, кэш, RAM), чтобы не потерять их при перезагрузке.'
      },
      {
        num: 43,
        section: 'Gov, Risk & IR',
        topicRef: 'ref-logic',
        qEn: 'In a Role-Based Access Control (RBAC) system, what is its primary administrative benefit and what information does the client supply?',
        qRu: 'В чём главное административное преимущество ролевого управления доступом (RBAC) и какие данные передаёт клиент?',
        options: [
          'It removes user authentication; the client supplies only a public MAC address',
          'It grants identical admin rights to everyone; the client supplies only a session cookie',
          'It simplifies user management via predefined roles; the client provides user ID, attributes, and roles',
          'It encrypts browser meta tags; the client supplies only an unverified email header'
        ],
        optionsRu: [
          'Оно отменяет аутентификацию; клиент передаёт только публичный MAC-адрес',
          'Оно выдаёт всем одинаковые права администратора; клиент передаёт только сессионную cookie',
          'Оно упрощает управление правами через заданные роли; клиент передаёт ID пользователя, атрибуты и роли',
          'Оно шифрует meta-теги браузера; клиент передаёт только заголовок письма'
        ],
        answer: 2,
        expEn: 'RBAC assigns permissions to roles rather than individual accounts, simplifying administration while evaluating user ID, attributes, and roles.',
        expRu: 'RBAC привязывает права к ролям, упрощая администрирование, а клиент передаёт идентификатор пользователя, атрибуты и роли.'
      },
      {
        num: 44,
        section: 'Gov, Risk & IR',
        topicRef: 'lec13',
        qEn: 'Which combination of operational failures enabled the 2017 Equifax breach impacting 147 million people?',
        qRu: 'Какое сочетание операционных сбоев сделало возможной утечку данных Equifax (2017), затронувшую 147 миллионов человек?',
        options: [
          'An insider sold root SSH keys on a darknet forum despite active MFA',
          'An unpatched Apache Struts vulnerability and an expired SSL inspection certificate that blinded monitoring for 76 days',
          'A rogue Wi-Fi access point planted in a regional branch office parking lot',
          'A quantum decryption attack against Equifax SHA-3 password hashes'
        ],
        optionsRu: [
          'Инсайдер продал корневые SSH-ключи на теневом форуме несмотря на активную MFA',
          'Неустановленный патч для Apache Struts и просроченный SSL-сертификат инспекции трафика, скрывавший атаку 76 дней',
          'Поддельная точка доступа Wi-Fi, установленная на парковке регионального офиса',
          'Квантовая атака на хэши паролей SHA-3 в базе Equifax'
        ],
        answer: 1,
        expEn: 'Equifax failed to patch a known critical flaw and missed exfiltration for 76 days because an expired certificate broke traffic inspection.',
        expRu: 'Equifax не закрыла известную критическую уязвимость, а истёкший сертификат инспекции 76 дней скрывал выгрузку данных.'
      },
      {
        num: 45,
        section: 'Gov, Risk & IR',
        topicRef: 'lec12',
        qEn: 'When is a Data Protection Impact Assessment (DPIA) specifically required under GDPR Articles 35–36, unlike a general IS risk assessment?',
        qRu: 'Когда согласно статьям 35–36 GDPR требуется оценка воздействия на защиту данных (DPIA) в отличие от общей оценки рисков ИБ?',
        options: [
          'Only after an organization receives an administrative fine for a firewall outage',
          'Whenever an IT team replaces a switch or updates router firmware',
          'Only when transferring encrypted public marketing brochures to cloud storage',
          'Before starting processing of personal data likely to result in high risk to individuals rights and freedoms'
        ],
        optionsRu: [
          'Только после наложения административного штрафа за сбой межсетевого экрана',
          'При каждой замене коммутатора или обновлении прошивки маршрутизатора',
          'Только при загрузке зашифрованных публичных рекламных брошюр в облако',
          'До начала обработки персональных данных, несущей высокий риск для прав и свобод субъектов данных'
        ],
        answer: 3,
        expEn: 'A DPIA focuses specifically on risks to individuals privacy rights prior to high-risk processing such as large-scale profiling or new surveillance.',
        expRu: 'DPIA проводится заранее перед высокорисковой обработкой ПДн и оценивает риски именно для прав и свобод физических лиц.'
      },
      {
        num: 46,
        section: 'Gov, Risk & IR',
        topicRef: 'm22',
        qEn: 'In the corporate security documentation hierarchy (Policy, Standard, Procedure, Guideline), how does a Standard differ from a Guideline?',
        qRu: 'Чем «Стандарт» (Standard) отличается от «Рекомендации» (Guideline) в иерархии документов корпоративной безопасности?',
        options: [
          'A Standard defines mandatory measurable rules, whereas a Guideline offers recommended best practices with flexibility',
          'A Standard is optional advice for managers, whereas a Guideline is legally binding national legislation',
          'A Standard lists step-by-step clicks for an operator, whereas a Guideline states high-level board intent',
          'Both Standards and Guidelines are purely informal suggestions that are never audited'
        ],
        optionsRu: [
          'Стандарт задаёт обязательные измеримые требования, тогда как Рекомендация предлагает гибкие лучшие практики',
          'Стандарт — это необязательный совет руководителю, а Рекомендация — закон государственного уровня',
          'Стандарт описывает пошаговые клики оператора, а Рекомендация — общую волю совета директоров',
          'Оба документа носят исключительно неформальный характер и никогда не проверяются аудитом'
        ],
        answer: 0,
        expEn: 'Policy sets management intent, Standards define mandatory measurable baselines, Procedures give step-by-step instructions, and Guidelines offer recommended advice.',
        expRu: 'Политика задаёт направление, Стандарт — обязательные измеримые нормы, Процедура — пошаговый алгоритм, а Рекомендация — советуемые практики.'
      },
      {
        num: 47,
        section: 'Gov, Risk & IR',
        topicRef: 'm25',
        qEn: 'In STRIDE threat modeling, which security property is directly violated by Repudiation, and which control mitigates it?',
        qRu: 'Какое свойство безопасности напрямую нарушает угроза Repudiation (отказ от авторства) в модели STRIDE и какая мера её снижает?',
        options: [
          'Availability; mitigated by adding redundant load balancers',
          'Confidentiality; mitigated by stripping HTML comments',
          'Non-repudiation; mitigated by tamper-evident audit logging and digital signatures',
          'Authorization; mitigated by hiding wireless SSID broadcasts'
        ],
        optionsRu: [
          'Доступность; снижается добавлением резервных балансировщиков нагрузки',
          'Конфиденциальность; снижается удалением комментариев из HTML',
          'Неотказуемость; снижается защищённым от подделки логированием и цифровыми подписями',
          'Авторизация; снижается скрытием вещания беспроводного SSID'
        ],
        answer: 2,
        expEn: 'Repudiation allows an actor to deny performing an action; immutable audit logs and cryptographic signatures preserve non-repudiation.',
        expRu: 'Угроза отказа от авторства (Repudiation) подрывает неотказуемость и закрывается неизменяемыми журналами аудита и ЭЦП.'
      },
      {
        num: 48,
        section: 'Gov, Risk & IR',
        topicRef: 'm26',
        qEn: 'Which disaster recovery site model maintains pre-installed hardware, network connectivity, and near-real-time data replication for the shortest RTO?',
        qRu: 'Какая модель резервной площадки (DRP) поддерживает установленное оборудование, каналы связи и репликацию данных почти в реальном времени для минимального RTO?',
        options: [
          'Cold site',
          'Hot site',
          'Warm site',
          'Tabletop site'
        ],
        optionsRu: [
          'Холодная площадка (Cold site)',
          'Горячая площадка (Hot site)',
          'Тёплая площадка (Warm site)',
          'Настольная площадка (Tabletop site)'
        ],
        answer: 1,
        expEn: 'A Hot site is fully provisioned and synchronized for rapid failover (lowest RTO, highest cost), unlike Warm or Cold sites.',
        expRu: 'Горячая площадка (Hot site) полностью развёрнута и синхронизирована для быстрого переключения с минимальным RTO при наибольших затратах.'
      },
      {
        num: 49,
        section: 'Gov, Risk & IR',
        topicRef: 'm23',
        qEn: 'How does Software Composition Analysis (SCA) complement SAST and DAST in application security testing?',
        qRu: 'Как анализ состава ПО (SCA) дополняет SAST и DAST в тестировании безопасности приложений?',
        options: [
          'SCA executes live black-box fuzzing against production APIs',
          'SCA performs physical memory extraction on mobile devices',
          'SCA replaces network firewalls by filtering Layer 3 ICMP floods',
          'SCA inventories third-party open-source dependencies for known CVEs and license risks'
        ],
        optionsRu: [
          'SCA выполняет активный фаззинг работающих производственных API',
          'SCA производит физическое извлечение памяти с мобильных устройств',
          'SCA заменяет сетевые экраны, фильтруя ICMP-флуд на уровне L3',
          'SCA инвентаризирует сторонние открытые библиотеки и зависимости на наличие известных CVE и лицензионных рисков'
        ],
        answer: 3,
        expEn: 'While SAST inspects custom source code and DAST tests running apps, SCA tracks third-party libraries and open-source vulnerabilities.',
        expRu: 'SAST проверяет собственный код, DAST — работающее приложение, а SCA контролирует уязвимости и лицензии сторонних библиотек.'
      },
      {
        num: 50,
        section: 'Gov, Risk & IR',
        topicRef: 'm27',
        qEn: 'Why must forensic examiners record cryptographic hashes (such as SHA-256) immediately after acquiring evidence and document every transfer?',
        qRu: 'Зачем криминалисты вычисляют криптографические хэши (например, SHA-256) сразу после снятия образа и фиксируют каждую передачу носителя?',
        options: [
          'To preserve an unbroken chain of custody and prove the evidence remained unaltered',
          'To compress disk images so they fit inside client-side browser cookies',
          'To decrypt AES-256 volumes without knowing the user passphrase',
          'To automatically notify regulatory bodies within 3 hours under Law 418-V'
        ],
        optionsRu: [
          'Чтобы обеспечить непрерывную цепочку хранения (chain of custody) и доказать неизменность доказательств',
          'Чтобы сжать образы дисков до размера клиентских cookie-файлов браузера',
          'Чтобы расшифровать тома AES-256 без знания парольной фразы пользователя',
          'Чтобы автоматически уведомить регуляторов в течение 3 часов по Закону 418-V'
        ],
        answer: 0,
        expEn: 'Matching acquisition hashes and a documented chain of custody demonstrate evidence integrity for legal and audit proceedings.',
        expRu: 'Совпадение хэш-сумм и документированная цепочка хранения подтверждают подлинность и неизменность доказательств в суде и аудите.'
      }
    ]
  });
})();
