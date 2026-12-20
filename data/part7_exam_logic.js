(function () {
  'use strict';
  window.CSF_TOPICS = window.CSF_TOPICS || [];
  window.CSF_TOPICS.push(
    {
      id: 'ref-lectures',
      part: 'part7',
      code: 'L1–L13',
      lectures: ['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L9', 'L10', 'L11', 'L12', 'L13'],
      titleEn: 'KBTU Lectures 1–13 Crosswalk & Unique Lecture Material',
      titleRu: 'Карта лекций 1–13 КБТУ и уникальные материалы лекций',
      summaryEn: 'Master crosswalk of all 13 KBTU CSF (2026) lecture decks onto Cisco CyberEss modules M01–M27, followed by deep dives into university-only material: Kazakhstan cybersecurity legislation, ITU-T X.800, 2024–2026 breach cases, FCAPS/CIS Control 7, Post-Quantum Cryptography, OWASP Top 10:2025, NIST SP 800-63B-4, CVSS v4.0/EPSS/KEV, STRIDE, 3-2-1-1-0 backups, and the Three Lines Model.',
      summaryRu: 'Сводная карта всех 13 лекций курса КБТУ (2026) с привязкой к модулям Cisco CyberEss M01–M27, а также подробный разбор уникального университетского материала: законодательство РК, ITU-T X.800, инциденты 2024–2026 гг., FCAPS и CIS Control 7, постквантовая криптография, OWASP Top 10:2025, NIST SP 800-63B-4, CVSS v4.0/EPSS/KEV, STRIDE, правило 3-2-1-1-0 и модель трёх линий защиты.',
      tags: ['lectures-crosswalk', 'kazakhstan-law', 'itu-t-x800', 'pqc', 'owasp-2025', 'cvss-v4', 'stride', 'three-lines'],
      sections: [
        {
          id: 'ref-lec-1',
          num: 'R1.1',
          titleEn: 'Master Crosswalk: KBTU Lectures 1–13 → Cisco Modules M01–M27',
          titleRu: 'Сводная карта: Лекции 1–13 КБТУ → Модули Cisco M01–M27',
          en: '<p>The KBTU <strong>Cybersecurity Fundamentals (2026)</strong> lecture series consists of 13 PDF decks (<code>Lecture_CSF_1_2026.pdf</code> through <code>Lecture_CSF_13_2026.pdf</code>, taught by Assel K. Mukasheva for L1–L12 and Taubayev Azamat for L13). While they align closely with the 27 Cisco Cybersecurity Essentials modules, the lectures inject crucial <strong>Kazakhstan regulatory context</strong>, international architecture standards (ITU-T X.800, ISO FCAPS, NIST SP 800-63B-4, CVSS v4.0), and <strong>2024–2026 real-world threat cases</strong> absent from Cisco\'s curriculum.</p>' +
              '<p><strong>Coverage Gap Note:</strong> Cisco modules <strong>M14–M16</strong> (ACL, Firewall Technologies, Zone-Based Policy Firewalls) and <strong>M24</strong> (Threat Intelligence — STIX/TAXII/CybOX/Talos) are primarily lab/Cisco-exam topics not covered as standalone KBTU lecture decks, whereas L1–L13 add extensive depth in law, PQC, modern authentication, vulnerability prioritization, data lifecycle, and governance.</p>',
          ru: '<p>Курс лекций КБТУ <strong>«Основы кибербезопасности» (2026)</strong> включает 13 презентаций (<code>Lecture_CSF_1_2026.pdf</code> .. <code>Lecture_CSF_13_2026.pdf</code>; лекции 1–12 — Асель К. Мукашева, лекция 13 — Таубаев Азамат). Лекции пересекаются с 27 модулями Cisco Cybersecurity Essentials, но дополняют их <strong>законодательством РК</strong>, современными международными стандартами (ITU-T X.800, ISO FCAPS, NIST SP 800-63B-4, CVSS v4.0) и <strong>реальными киберинцидентами 2024–2026 гг.</strong>, которых нет в учебнике Cisco.</p>' +
              '<p><strong>Примечание по охвату:</strong> модули Cisco <strong>M14–M16</strong> (ACL, файрволы, ZPF) и <strong>M24</strong> (разведка угроз STIX/TAXII/CybOX/Talos) изучаются преимущественно по материалам Cisco и лабораторным работам, тогда как лекции L1–L13 дают углублённые университетские темы по праву, PQC, современной аутентификации, приоритизации уязвимостей и корпоративной безопасности.</p>',
          table: {
            captionEn: 'Complete Mapping of Lecture_CSF_1_2026 .. Lecture_CSF_13_2026 to Cisco M01–M27',
            captionRu: 'Полная таблица соответствия лекций L1–L13 модулям M01–M27 и уникальным темам',
            headersEn: ['Lecture PDF', 'Title & Lecturer', 'Mapped Modules', 'Unique Lecture Additions'],
            headersRu: ['Файл лекции', 'Название и лектор', 'Модули', 'Уникальные дополнения лекции'],
            rows: [
              ['L1 (38 sl.)', 'IS and CS: Differences. Review of the legislation of the RK (A. Mukasheva)', 'M10, M13, M18, M19, M22', 'IS vs CS; static/dynamic integrity; 3 regime levels; RK Laws (NatSec 20%/10%/49% & 19 threats, 94-V, State Secrets); ITU-T X.800 (5×8 matrix)'],
              ['L2 (24 sl.)', 'Malware & Social Engineering Attacks. Investigation of IS/CS Incidents (A. Mukasheva)', 'M01, M04, M09, M27', '4 SE stages, 12 SE types, psychological triggers; .kz→.nz typosquatting; .xlsm/.hta/NTLM; AnyDesk/TeamViewer; cafe pentest (77%/5%/18%); Traffic apple USB; Q1 2024/2025 OT/ICS stats'],
              ['L3 (19 sl.)', 'Investigation of Attacks on Web Applications & Network-Based Attacks (A. Mukasheva)', 'M01, M03, M04, M20, M27', 'L3/L4/L7 DDoS taxonomy; UDP amp (10×–1000×); HTTPS flood (15× cost, THC-SSL-DoS); WP Pingback; FBS/HTTPBot; SlowLoris/R.U.D.Y.; Aisuru 31.4 Tbps (Dec 2025); 3-step traffic analysis'],
              ['L4 (21 sl.)', 'Wireless Network Security & Cloud Application Incidents (A. Mukasheva)', 'M01, M05, M17', 'SSID/BSSID/ESS; WEP→Wi-Fi 7 (6 GHz WPA3); KRACK & 2025 WPA3 downgrade; 3 weak APs vs 1 strong; Client Steering/Auto Healing; Cloud cases: Capital One, Snowflake, Salesforce OAuth, Oracle EBS'],
              ['L5 (15 sl., "Lec 6")', 'Administering a Secure Network (A. Mukasheva)', 'M02, M06, M10, M12, M19, M20, M23, M25, M26', 'ISO FCAPS; SNMP NMP; CIS Control 7 (7 steps); Netwrix 5-step methodology; automated TCP RESET; monthly audit cadence; 4 monitoring issues; Net Admin vs Net Engineer'],
              ['L6 (21 sl.)', 'Mobile Device Security: Threats, Attacks & Defense Methods (A. Mukasheva)', 'M01, M04, M05, M09, M12, M18, M23, M27', 'Android AOSP vs iOS sandbox; BlueBugging/BlueBorne; Pegasus iOS 18.4.1 (Serbia), Mamont/Creduz, Triada/Keenadu; Logical vs Physical extraction; MobSF, Cellebrite, Frida, Drozer'],
              ['L7 (23 sl.)', 'Data Collection & Copying Techniques / Database Incidents (A. Mukasheva)', 'M03, M04, M09, M10, M13, M17, M22, M23, M25–M27', '"Dead souls" DB privileges; CVE-2025-1094 PostgreSQL; MOVEit/Cl0p, National Public Data (1B+), Snowflake; Live RAM vs Static disk acquisition; 7 properties × 3 levels; sqlmap/Guardium/Imperva'],
              ['L8 (21 sl.)', 'Basic Cryptography: How Encryption Works in Plain Words (A. Mukasheva)', 'M10, M13, M18, M19', 'Kerckhoffs; n(n-1)/2 keys; TLS 1.3 4-step; Flame MD5 & SHAttered SHA-1; Hive Systems 2025; KZ EDS (NCC RK); Ballot SC-081 (47d); KZ NatSec Cert (2019–20); Salt Typhoon; PQC FIPS 203–205 & IR 8547'],
              ['L9 (16 sl.)', 'Advanced Cryptography: How Cryptography Protects Us in Real Life (A. Mukasheva)', 'M13, M17, M18, M19', 'ECB penguin leak; AEAD; Sony PS3 k-reuse (2010); Hotel principle & 5-stage key lifecycle; MS Signing Key Breach (2023); Double Ratchet + PQXDH; DigiNotar & CT; Homomorphic Enc (iOS 18); Secret Sharing; QKD'],
              ['L10 (20 sl.)', 'Client and Application Security (A. Mukasheva)', 'M01, M03, M04, M05, M07, M08, M09, M12, M25', '5 client layers; ShadyPanda extensions; Lumma infostealer (cookie theft); ClickFix (Win+R, Ctrl+V, Enter); XZ Utils CVE-2024-3094; npm chalk/debug; Win10 EOL & CrowdStrike 2024; OWASP 2025; Veracode GenAI (45%/86% XSS)'],
              ['L11 (20 sl.)', 'Authentication and Account Management (A. Mukasheva)', 'M01, M10, M13, M18, M22', '5 auth factors; 16B leak (2025); NIST SP 800-63B-4 (>=15 chars, no complexity/rotation); 2FA ladder; MFA fatigue (Uber 2022) & AiTM; Change Healthcare; FAR/FRR; Passkeys; egov.kz; Midnight Blizzard & M&S'],
              ['L12 (22 sl.)', 'Access Management & Risk Mitigation (IS Risk Mgmt & IR) (A. Mukasheva)', 'M10, M11, M20, M21, M22, M26, M27', 'ISO 27005:2022; DPIA (GDPR Art. 35–36); NIST SP 800-61r3 (2025) & ISO 27035-1:2023; RK Law 94-V (1 working day, 2026 SMS rules) & 418-V (KZ-CERT, NCC IS, 3h); GDPR 72h / NIS2 Art. 23; Maersk & Uber 2016'],
              ['L13 (42 sl.)', 'Vulnerability Assessment, Data Security & Corporate Security (T. Azamat)', 'M09, M10, M18, M22, M23, M25, M26', '5-step VM (Verify most skipped); CVSS v4.0 + EPSS + KEV (BOD 26-04); SLAs (3/15/30/90d); NIST 800-88; Confidential Computing; 3-2-1-1-0; STRIDE; Three Lines Model; BIA (RTO < MTD); Equifax 2017']
            ]
          },
          hook: {
            en: 'Remember the thematic arc of L1–L13: L1 (Law & Architecture) → L2–L7 (Attack Surfaces: SE, DDoS, Wi-Fi/Cloud, NetAdmin, Mobile, DB) → L8–L9 (Crypto & PQC) → L10–L11 (Apps & Identity) → L12–L13 (Risk, IR, Vulns, Data & Governance).',
            ru: 'Запомните логику L1–L13: L1 (Право и архитектура) → L2–L7 (Поверхности атак: социнженерия, DDoS, Wi-Fi/облако, сети, мобильные, БД) → L8–L9 (Криптография и PQC) → L10–L11 (Приложения и идентификация) → L12–L13 (Риски, IR, уязвимости, данные и управление).'
          }
        },
        {
          id: 'ref-lec-2',
          num: 'R1.2',
          titleEn: 'L1 Deep Dive: IS vs CS, Kazakhstan Legislation & ITU-T X.800',
          titleRu: 'Лекция 1: ИБ против КБ, законодательство РК и стандарт ITU-T X.800',
          en: '<p><strong>Information Security (IS) vs Cybersecurity (CS):</strong> IS protects information across <em>all</em> media (paper, verbal, digital) through confidentiality, integrity, and availability, whereas CS is the subset protecting digital/networked cyberspace systems from cyberattacks. Lecture 1 distinguishes <strong>Static Integrity</strong> (data has not changed while stored) from <strong>Dynamic Integrity</strong> (data remains consistent and valid during transactions/processing) and highlights the <strong>time factor of Availability</strong> (acceptable downtime thresholds). Protection operates on three regime levels: <strong>Legislative</strong> (laws, regulations), <strong>Administrative</strong> (policies, procedures, training), and <strong>Software-Hardware</strong> (technical controls).</p>' +
              '<h4>Kazakhstan Legislation (Key Exam Figures)</h4>' +
              '<ul>' +
              '<li><strong>Law of the RK "On National Security":</strong> Defines <strong>19 threats to national security</strong> (including information security threats, foreign intelligence, cyber interference, and critical infrastructure disruption) and sets strict <strong>foreign ownership limits</strong> in strategic information/media/telecom sectors: <strong>20%</strong> (mass media ownership/voting cap), <strong>10%</strong> (restrictions on foreign participation in certain strategic/telecom holdings without special approval), and <strong>49%</strong> (cap on foreign equity in telecom operators owning national/backbone infrastructure).</li>' +
              '<li><strong>Law of the RK No. 94-V "On Personal Data and Their Protection":</strong> Governs collection, processing, storage (localization in RK), subject consent, and mandatory protection of personal data (see also L12 for 1-working-day breach notification and 2026 eGov/SMS rules).</li>' +
              '<li><strong>Law of the RK "On State Secrets":</strong> Classifies state secrets by secrecy levels and restricts access via clearance procedures and certified cryptographic means.</li>' +
              '</ul>' +
              '<h4>ITU-T X.800 Security Architecture</h4>' +
              '<p>ITU-T Recommendation <strong>X.800</strong> defines a formal matrix of <strong>5 security services</strong> implemented by <strong>8 specific security mechanisms</strong>, supported by <strong>5 pervasive (continuity) measures</strong>: Trusted Functionality, Security Label, Event Detection, Security Audit Trail, and Security Recovery.</p>',
          ru: '<p><strong>Информационная безопасность (ИБ) и кибербезопасность (КБ):</strong> ИБ защищает информацию в <em>любой</em> форме (бумага, речь, цифра), а КБ — подмножество ИБ, защищающее цифровые системы и киберпространство. В лекции 1 разделяют <strong>статическую целостность</strong> (неизменность данных при хранении) и <strong>динамическую целостность</strong> (корректность данных при обработке и транзакциях), а также фактор времени для <strong>доступности</strong>. Режим защиты строится на трёх уровнях: <strong>законодательном</strong>, <strong>административном</strong> и <strong>программно-аппаратном</strong>.</p>' +
              '<h4>Законодательство Республики Казахстан (ключевые цифры)</h4>' +
              '<ul>' +
              '<li><strong>Закон РК «О национальной безопасности»:</strong> определяет <strong>19 угроз национальной безопасности</strong> (включая угрозы информбезопасности и КИИ) и устанавливает <strong>ограничения на иностранное участие</strong> в медиа- и телеком-секторе: <strong>20%</strong> (доля иностранного участия в СМИ), <strong>10%</strong> (порог согласования/ограничения в ряде стратегических активов) и <strong>49%</strong> (предел иностранного владения в операторах магистральных сетей связи).</li>' +
              '<li><strong>Закон РК № 94-V «О персональных данных и их защите»:</strong> регулирует сбор, обработку, локализацию в РК, согласие субъекта и защиту ПДн (уведомление об утечке в течение 1 рабочего дня — см. L12).</li>' +
              '<li><strong>Закон РК «О государственных секретах»:</strong> устанавливает степени секретности, порядок допуска и требования к сертифицированной защите сведений, составляющих гостайну.</li>' +
              '</ul>' +
              '<h4>Архитектура безопасности ITU-T X.800</h4>' +
              '<p>Рекомендация <strong>ITU-T X.800</strong> задаёт матрицу из <strong>5 сервисов безопасности</strong> и <strong>8 специфических механизмов</strong>, дополненных <strong>5 сквозными мерами непрерывности</strong>: доверенная функциональность (Trusted Functionality), метка безопасности (Security Label), обнаружение событий (Event Detection), журнал аудита (Security Audit Trail) и восстановление (Security Recovery).</p>',
          table: {
            captionEn: 'ITU-T X.800 Matrix: 5 Security Services × 8 Specific Mechanisms',
            captionRu: 'Матрица ITU-T X.800: 5 сервисов безопасности × 8 специфических механизмов',
            headersEn: ['Security Service', 'Primary Purpose', 'Supporting Mechanisms (from the 8)'],
            headersRu: ['Сервис безопасности', 'Назначение', 'Применяемые механизмы (из 8)'],
            rows: [
              ['1. Authentication', 'Verify peer entity or data origin identity', 'Encipherment, Digital Signature, Authentication Exchange'],
              ['2. Access Control', 'Prevent unauthorized use of a resource', 'Access Control mechanism (ACLs, permissions, labels)'],
              ['3. Data Confidentiality', 'Protect data from unauthorized disclosure', 'Encipherment, Traffic Padding, Routing Control'],
              ['4. Data Integrity', 'Detect unauthorized modification/replay/deletion', 'Encipherment, Digital Signature, Data Integrity (hashes/MAC)'],
              ['5. Non-repudiation', 'Prove origin or delivery so neither party can deny', 'Digital Signature, Data Integrity, Notarization']
            ]
          },
          trap: {
            en: 'Do not confuse ITU-T X.800 "Traffic Padding" (confidentiality against traffic analysis) or "Notarization" (trusted third party for non-repudiation) with general CIA controls. Also remember: Static Integrity = at rest; Dynamic Integrity = in motion/transaction.',
            ru: 'Не путайте «заполнение трафика» (Traffic Padding — конфиденциальность от анализа трафика) и «нотаризацию» (Notarization — неотказуемость через третью сторону) в X.800. Помните также разницу между статической и динамической целостностью.'
          },
          hook: {
            en: 'RK Ownership Caps: 20% Media, 10% Strategic threshold, 49% Telecom backbone. X.800 = 5 Services × 8 Mechanisms + 5 Pervasive measures.',
            ru: 'Лимиты в РК: 20% СМИ, 10% порог, 49% телеком. X.800 = 5 сервисов × 8 механизмов + 5 сквозных мер.'
          }
        },
        {
          id: 'ref-lec-3',
          num: 'R1.3',
          titleEn: 'L2–L4 Deep Dive: Social Engineering, OT/ICS, DDoS Taxonomy & Wi-Fi/Cloud Cases',
          titleRu: 'Лекции 2–4: Социнженерия, OT/ICS, таксономия DDoS и кейсы Wi-Fi/облаков',
          en: '<p><strong>L2 — Social Engineering & OT/ICS:</strong> SE attacks follow <strong>4 stages</strong> (Information Gathering → Relationship Building → Exploitation → Execution) across <strong>12 attack types</strong> (phishing, spear phishing, whaling, vishing, smishing, pretexting, baiting, quid pro quo, tailgating, piggybacking, dumpster diving, scareware/reverse SE). Psychological triggers include <strong>fear/trust, authority, pity, threat, sympathy, and guilt (reverse SE)</strong>. Technical lures include <strong>typosquatting</strong> (e.g., <code>.kz → .nz</code>), weaponized <code>.xlsm</code>/<code>.hta</code> attachments, Word documents leaking <strong>NTLM hashes</strong> via remote templates, HTML image-wrapped phishing links, and legitimate RMM abuse (<strong>AnyDesk, TeamViewer, ScreenConnect</strong>). Real KBTU/field benchmarks: the <strong>"Promotion in a cafe"</strong> pentest yielded <strong>77% ignore / 5% click / 18% enter credentials</strong>; <strong>"Traffic apple"</strong> demonstrated USB baiting; Q1 2024 &amp; Q1 2025 industrial <strong>OT/ICS</strong> telemetry highlighted persistent malware and phishing as top initial vectors into industrial networks.</p>' +
              '<p><strong>L3 — DDoS Taxonomy & Traffic Analysis:</strong> Attacks span OSI L3/L4/L7: <strong>L3/L4 volumetric &amp; protocol</strong> — ICMP flood &amp; Smurf (broadcast reflection), UDP flood amplification (<strong>10×–1,000×</strong> via DNS/NTP/Memcached), <strong>TCP SYN flood</strong> (exhausts half-open table; mitigated by <strong>SYN cookies</strong>) vs <strong>TCP Connection Flood</strong> (completes handshake to exhaust socket limits). <strong>L7 application</strong> — HTTP flood, business-logic attacks (mitigated via WAF, rate limit, CAPTCHA, anomaly detection, auto-scaling, CDN), <strong>HTTPS flood</strong> (~<strong>15× higher server CPU cost</strong> due to TLS handshake, e.g., <code>THC-SSL-DoS</code>), <strong>WordPress Pingback DDoS</strong> (XML-RPC &lt;=400B reflection), <strong>Full Browser Stack (FBS)</strong> &amp; <code>HTTPBot</code> (headless browsers bypassing JS challenges), <strong>Slow &amp; Low</strong> (<code>SlowLoris</code> holding headers open, <code>R.U.D.Y.</code> slow POST body), and DNS flood. Peak modern scale: <strong>Aisuru botnet reached 31.4 Tbps in Dec 2025</strong>. Incident investigation uses a <strong>3-step traffic analysis</strong>: (1) Protocol/Traffic/Host-based telemetry → (2) Breach analysis → (3) Remediation prioritization.</p>' +
              '<p><strong>L4 — Wireless &amp; Cloud Cases:</strong> Clarifies <strong>SSID</strong> (network name), <strong>BSSID</strong> (AP radio MAC), and <strong>ESS</strong> (multi-AP roaming network). Security evolution: <strong>WEP (1999) → WPA (2003) → WPA2 (2004, AES-CCMP) → WPA3 (2018, SAE) → Enhanced Open (OWE, RFC 8110) → Wi-Fi 7 (mandatory WPA3 on 6 GHz)</strong>. Debunks myths: hidden SSID is trivially revealed via <code>airodump-ng</code> probe capture, and MAC filtering is bypassed by spoofing. Covers <strong>KRACK (2017)</strong> nonce reuse, <strong>2025 WPA3 downgrade/mesh vulnerabilities</strong>, Rogue AP &amp; Evil Twin, and enterprise RF design: <strong>3 low-power APs beat 1 high-power AP</strong> (shrinks external RF leakage perimeter), plus Client Steering (to 5 GHz), Auto Healing (power tuning), and Seamless Roaming.</p>',
          ru: '<p><strong>L2 — Социальная инженерия и OT/ICS:</strong> Атака социнженерии проходит <strong>4 этапа</strong> (сбор информации → установление контакта → эксплуатация → выполнение) и включает <strong>12 типов атак</strong>. Ключевые психологические триггеры: <strong>страх/доверие, авторитет, жалость, угроза, симпатия, чувство вины (обратная СИ)</strong>. Приёмы доставки: тайпсквоттинг (<code>.kz → .nz</code>), макросы <code>.xlsm</code> и скрипты <code>.hta</code>, перехват <strong>NTLM-хешей</strong> через Word, ссылки внутри картинок HTML и злоупотребление легитимным ПО удалённого доступа (<strong>AnyDesk, TeamViewer, ScreenConnect</strong>). Показательные кейсы: акция в кафе (<strong>77% игнорируют / 5% кликают / 18% вводят данные</strong>), USB-приманка «Traffic apple» и статистика инцидентов в промышленных сетях <strong>OT/ICS</strong> за Q1 2024 и Q1 2025.</p>' +
              '<p><strong>L3 — Таксономия DDoS и анализ трафика:</strong> Атаки по уровням OSI: <strong>L3/L4</strong> — ICMP-флуд и Smurf, UDP-амплификация (<strong>10×–1 000×</strong>), <strong>TCP SYN-флуд</strong> (защита — <strong>SYN cookies</strong>) против <strong>TCP Connection Flood</strong> (полные соединения); <strong>L7</strong> — HTTP-флуд, атаки на бизнес-логику (WAF, rate limit, CAPTCHA, CDN), <strong>HTTPS-флуд</strong> (~<strong>в 15× тяжелее для сервера</strong> из-за TLS, инструмент <code>THC-SSL-DoS</code>), WordPress Pingback (&lt;=400 байт), <strong>Full Browser Stack (FBS)</strong> и <code>HTTPBot</code>, <strong>Slow &amp; Low</strong> (<code>SlowLoris</code>, <code>R.U.D.Y.</code>), DNS-флуд. Рекордный ботнет <strong>Aisuru (31,4 Тбит/с, декабрь 2025)</strong>. Расследование: 3-шаговый анализ трафика (сетевой/хостовый сбор → анализ взлома → приоритизация мер).</p>' +
              '<p><strong>L4 — Wi-Fi и облачные инциденты:</strong> SSID (имя сети), BSSID (MAC радиоинтерфейса AP), ESS (единая сеть из нескольких AP). Эволюция: <strong>WEP (1999) → WPA (2003) → WPA2 (2004 AES) → WPA3 (2018) → Enhanced Open (OWE) → Wi-Fi 7 (обязательный WPA3 на 6 ГГц)</strong>. Скрытый SSID легко раскрывается в <code>airodump-ng</code>, а MAC-фильтрация обходится спуфингом. Упомянуты <strong>KRACK (2017)</strong>, уязвимости отката WPA3/mesh (2025), Rogue AP и Evil Twin, а также принцип периметра RF: <strong>3 слабые точки доступа лучше 1 мощной</strong>.</p>',
          table: {
            captionEn: 'L4 Major Cloud Breaches & Shared Responsibility Lessons',
            captionRu: 'Крупные облачные инциденты из лекции 4 и уроки модели разделённой ответственности',
            headersEn: ['Case & Year', 'Root Cause / Attack Vector', 'Scale / Impact', 'Lesson (Shared Responsibility)'],
            headersRu: ['Кейс и год', 'Первопричина / вектор атаки', 'Масштаб / ущерб', 'Урок (разделённая ответственность)'],
            rows: [
              ['Capital One (2019)', 'Misconfigured AWS WAF + SSRF accessing EC2 IAM metadata role', '100M+ customer records exposed', 'Cloud provider secures AWS infra; customer owns WAF rules & IAM least privilege'],
              ['Snowflake (2024)', 'Stolen customer credentials + absence of mandatory MFA on accounts', 'Massive multi-tenant customer data theft', 'Customer must enforce MFA, IP allowlisting & credential hygiene'],
              ['Salesforce OAuth (2025)', 'Compromised third-party OAuth tokens / connected apps abuse', '700+ companies impacted via SaaS integration', 'SaaS customer controls third-party OAuth app permissions & token scopes'],
              ['Oracle E-Business Suite (2025)', 'Exploited application/enterprise suite vulnerabilities & weak patching', 'Widespread enterprise data extortion', 'Timely patching & perimeter hardening remain customer duties in IaaS/hosted apps']
            ]
          },
          trap: {
            en: 'In L3, distinguish SlowLoris (sends partial HTTP headers slowly to hold connections open) from R.U.D.Y. (sends POST content-length headers and drips body 1 byte at a time). Both are L7 "Slow & Low" attacks requiring very little bandwidth.',
            ru: 'В L3 различайте SlowLoris (медленно шлёт незавершённые HTTP-заголовки) и R.U.D.Y. (открывает POST и шлёт тело запроса по 1 байту). Оба относятся к L7-атакам типа Slow & Low с минимальным трафиком.'
          }
        },
        {
          id: 'ref-lec-4',
          num: 'R1.4',
          titleEn: 'L5–L7 Deep Dive: FCAPS, CIS Control 7, Mobile Forensics & Database Testing',
          titleRu: 'Лекции 5–7: FCAPS, CIS Control 7, мобильная криминалистика и аудит БД',
          en: '<p><strong>L5 — Administering a Secure Network:</strong> Built around ISO <strong>FCAPS</strong> (<strong>F</strong>ault/Failure, <strong>C</strong>onfiguration, <strong>A</strong>ccounting, <strong>P</strong>erformance, <strong>S</strong>ecurity) and SNMP-based Network Management Platforms (NMP). Key governance frameworks: <strong>CIS Control 7</strong> (Continuous Vulnerability Management — 7 operational steps from asset inventory and automated scanning to remediation tracking) and the <strong>Netwrix 5-step change-control methodology</strong> (<code>Netwrix Change Tracker</code>). Technical controls include automated <strong>TCP RESET</strong> active response to sever malicious sessions, mandatory configuration/security auditing <strong>at least once a month</strong>, and awareness of 4 device monitoring issues (agent overhead, encrypted/blind traffic, alert fatigue, clock drift). Contrast: a <strong>Network Engineer</strong> designs and architects networks; a <strong>Network Administrator</strong> operates, monitors, patches, and enforces daily security baselines.</p>' +
              '<p><strong>L6 — Mobile Security & Forensics:</strong> Compares <strong>Android</strong> (AOSP open ecosystem, sideloading <code>.apk</code>, OEM patch fragmentation) with <strong>iOS</strong> (App Store walled garden, strict app sandbox, jailbreak risk). Five major mobile threats: <strong>Smishing</strong>, malicious/repackaged <code>.apk</code> apps, public Wi-Fi MitM/Evil Twin, Bluetooth <strong>BlueBugging</strong> (device takeover) &amp; zero-pairing <strong>BlueBorne</strong>, and NFC/RFID skimming &amp; counterfeit tags. Modern 2025–2026 cases: <strong>Pegasus zero-click</strong> spyware targeting <strong>iOS 18.4.1</strong> (Serbia), <strong>Mamont / Creduz</strong> banking Trojans, and <strong>Triada / Keenadu</strong> factory firmware backdoors pre-installed in supply chains. Defenses: VPN, mobile firewall, secure browser, AV, E2EE, <strong>MDM/BYOD remote wipe</strong>, Google Play Protect AI. Forensics contrasts <strong>Logical extraction</strong> (OS APIs, active files only) vs <strong>Physical extraction</strong> (bit-for-bit flash dump, recovers deleted data) with strict <strong>chain of custody</strong>.</p>' +
              '<p><strong>L7 — Database Incidents & Forensic Acquisition:</strong> Five DB threats: excessive/unused privileges &amp; <strong>"Dead souls"</strong> (orphan accounts of former staff), SQL &amp; NoSQL injection (incl. <strong><code>CVE-2025-1094</code></strong> in PostgreSQL), weak auth/no MFA, unencrypted storage/exposed backups, and DoS. Major DB incidents: <strong>MOVEit/Cl0p (2023)</strong>, <strong>National Public Data (2024, 1B+ records leaked)</strong>, and <strong>Snowflake (2024)</strong>. Forensic copying contrasts <strong>Live acquisition (RAM/volatile memory)</strong> vs <strong>Static acquisition (sector-by-sector disk image)</strong> verified with cryptographic hashes and chain of custody. Security testing verifies <strong>7 properties (AAA + CIA + Sustainability)</strong> across <strong>3 levels (business logic, access control, UI)</strong> using the <strong>Protect → Test → Investigate → Improve</strong> cycle.</p>',
          ru: '<p><strong>L5 — Администрирование защищённой сети:</strong> Модель ISO <strong>FCAPS</strong> (<strong>F</strong>ault — сбои, <strong>C</strong>onfiguration — конфигурация, <strong>A</strong>ccounting — учёт, <strong>P</strong>erformance — производительность, <strong>S</strong>ecurity — безопасность) и платформы SNMP. Методологии: <strong>CIS Control 7</strong> (7 шагов непрерывного управления уязвимостями) и 5-шаговый контроль изменений <strong>Netwrix</strong> (<code>Netwrix Change Tracker</code>). Активное реагирование включает автоматический разрыв сессии через <strong>TCP RESET</strong>, аудит не реже <strong>1 раза в месяц</strong> и учёт 4 проблем мониторинга. Разница ролей: <strong>сетевой инженер</strong> проектирует архитектуру, <strong>сетевой администратор</strong> поддерживает, мониторит и обновляет её ежедневно.</p>' +
              '<p><strong>L6 — Мобильная безопасность и криминалистика:</strong> Сравнение <strong>Android</strong> (открытая AOSP, sideloading <code>.apk</code>, задержка патчей OEM) и <strong>iOS</strong> (App Store, строгая песочница, угроза джейлбрейка). 5 угроз: smishing, переупакованные <code>.apk</code>, MitM/Evil Twin в публичном Wi-Fi, Bluetooth <strong>BlueBugging</strong> и беспарольный <strong>BlueBorne</strong>, NFC/RFID-скимминг. Кейсы 2025–2026 гг.: zero-click <strong>Pegasus на iOS 18.4.1</strong> (Сербия), банковские трояны <strong>Mamont / Creduz</strong>, заводские бэкдоры в прошивке <strong>Triada / Keenadu</strong>. Криминалистика: <strong>логическое извлечение</strong> (через API ОС) против <strong>физического извлечения</strong> (побитовый дамп флеш-памяти с восстановлением удалённого) + цепь сохранности (chain of custody).</p>' +
              '<p><strong>L7 — Инциденты с БД и снятие доказательств:</strong> 5 угроз БД: избыточные привилегии и <strong>«мёртвые души»</strong> (неудалённые учётки уволенных), SQL/NoSQL-инъекции (включая <strong><code>CVE-2025-1094</code></strong> в PostgreSQL), слабая аутентификация без MFA, открытые бэкапы и DoS. Кейсы: <strong>MOVEit/Cl0p (2023)</strong>, <strong>National Public Data (2024, 1+ млрд записей)</strong>, <strong>Snowflake (2024)</strong>. Снятие копий: <strong>Live acquisition (ОЗУ/RAM)</strong> vs <strong>Static acquisition (посекторный образ диска)</strong> с хешированием. Тестирование БД охватывает <strong>7 свойств (AAA + CIA + устойчивость)</strong> на <strong>3 уровнях (бизнес-логика, доступ, UI)</strong> по циклу <strong>Protect → Test → Investigate → Improve</strong>.</p>',
          table: {
            captionEn: 'L6 & L7 Specialized Security, Testing & Forensics Tools',
            captionRu: 'Специализированные инструменты мобильной и БД-безопасности из лекций 6 и 7',
            headersEn: ['Tool', 'Domain (Lecture)', 'Primary Function'],
            headersRu: ['Инструмент', 'Домен (лекция)', 'Основное назначение'],
            rows: [
              ['MobSF', 'Mobile (L6)', 'Automated static & dynamic mobile app security analysis (APK/IPA)'],
              ['Frida', 'Mobile (L6)', 'Dynamic instrumentation toolkit to hook & inspect running mobile apps'],
              ['Drozer', 'Mobile (L6)', 'Android security assessment framework for IPC, intents & exported components'],
              ['Cellebrite', 'Mobile (L6)', 'Commercial digital forensics suite for logical & physical mobile extraction'],
              ['sqlmap', 'Database (L7)', 'Automated SQL injection detection and database exploitation/testing tool'],
              ['OWASP ZAP / Nessus', 'Web/DB (L7)', 'Web proxy DAST scanner (ZAP) & vulnerability scanner (Nessus)'],
              ['IBM Guardium / Imperva / Oracle Data Safe', 'Database (L7)', 'Database Activity Monitoring (DAM), DLP, privilege auditing & protection']
            ]
          },
          hook: {
            en: 'FCAPS = Fault, Configuration, Accounting, Performance, Security. Audit frequency in L5 = at least once a month. DB "Dead souls" = leftover active accounts of former staff.',
            ru: 'FCAPS = Сбои, Конфигурация, Учёт, Производительность, Безопасность. Частота аудита в L5 = минимум раз в месяц. «Мёртвые души» в БД = незакрытые аккаунты бывших сотрудников.'
          }
        },
        {
          id: 'ref-lec-5',
          num: 'R1.5',
          titleEn: 'L8–L9 Deep Dive: Modern Crypto, Kazakhstan PKI/EDS & Post-Quantum Standards',
          titleRu: 'Лекции 8–9: Современная криптография, ЭЦП РК и постквантовые стандарты',
          en: '<p><strong>L8 — Foundations, PKI & PQC:</strong> Cryptology = Cryptography (making ciphers) + Cryptanalysis (breaking them). Key principles: <strong>Kerckhoffs\'s principle</strong> (security must rely only on the secrecy of the key, never the algorithm); symmetric key scaling requires <strong><code>n(n - 1) / 2</code></strong> pairwise keys (AES, ChaCha20); asymmetric uses public/private pairs (RSA, ECC) and powers the <strong>TLS 1.3 4-step hybrid handshake</strong>. Broken hashes proved by real attacks: <strong>MD5</strong> forged in <strong>Flame (2012)</strong> and <strong>SHA-1</strong> collided in <strong>SHAttered (2017)</strong>. Password storage requires per-user <strong>salt + slow memory-hard KDFs</strong> (<code>bcrypt</code>, <code>scrypt</code>, <code>Argon2</code>; Hive Systems 2025 benchmark).</p>' +
              '<p><strong>Kazakhstan PKI & Global Cert Lifetimes:</strong> Digital signatures in Kazakhstan rely on <strong>EDS issued by the National Certification Center (NCC of RK / НУЦ РК)</strong>. Globally, <strong>CA/Browser Forum Ballot SC-081</strong> progressively shrinks maximum TLS certificate lifetimes from <strong>398 → 200 → 100 → 47 days by 2029</strong> to force automation. Lecture 8 also examines the <strong>Kazakhstan National Security Certificate (2019–2020)</strong> root-CA MitM controversy and <strong>Salt Typhoon (2024)</strong> telecom espionage underscoring why true end-to-end encryption (E2EE) beats server-side encryption.</p>' +
              '<p><strong>L9 — Applied Cryptography & Post-Quantum Transition:</strong></p>' +
              '<ul>' +
              '<li><strong>Block Modes & Nonce Safety:</strong> Electronic Codebook (<strong>ECB</strong>) leaks visual patterns (ECB penguin bitmap); use chained/authenticated modes (<strong>AEAD</strong> like AES-GCM). Never reuse PRNG nonces/<code>k</code> — <strong>Sony PS3 (2010)</strong> leaked its ECDSA signing key by using a static <code>k</code>.</li>' +
              '<li><strong>Key Management & Forward Secrecy:</strong> The <strong>Hotel Principle</strong> separates a protected Master Key from scoped, short-lived Working Keys across the <strong>5-stage Key Lifecycle (Create → Store → Change → Revoke → Destroy)</strong>. Counterexample: <strong>Microsoft Signing Key Breach (2023)</strong> allowed Storm-0558 to forge tokens. <strong>Forward Secrecy</strong> uses ephemeral per-session keys; <strong>Double Ratchet</strong> (WhatsApp/Signal + <strong>PQXDH</strong>) rotates keys <em>per message</em>.</li>' +
              '<li><strong>PKI Hardening & Privacy Crypto:</strong> <strong>DigiNotar (2011)</strong> rogue-CA collapse led to <strong>Certificate Transparency (CT)</strong> public logs. <strong>Homomorphic Encryption</strong> allows computing on ciphertext (used in <strong>Apple iOS 18</strong> private spam-call lookup). <strong>Threshold Secret Sharing</strong> (e.g., 3-of-5) splits a master secret across custodians. <strong>QKD (Quantum Key Distribution)</strong> detects eavesdropping via quantum state collapse on fiber/optical links.</li>' +
              '</ul>',
          ru: '<p><strong>L8 — Основы, PKI и PQC:</strong> Криптология = криптография + криптоанализ. <strong>Принцип Керкгоффса</strong>: стойкость должна зависеть только от секретности ключа, а не алгоритма. В симметричном шифровании (AES, ChaCha20) для <code>n</code> участников нужно <strong><code>n(n - 1) / 2</code></strong> ключей. Асимметрия (RSA, ECC) обеспечивает обмен ключами в <strong>4-шаговом рукопожатии TLS 1.3</strong>. Коллизии на практике: <strong>MD5</strong> в <strong>Flame (2012)</strong> и <strong>SHA-1</strong> в <strong>SHAttered (2017)</strong>. Для паролей обязательны <strong>соль + медленные KDF</strong> (<code>bcrypt</code>, <code>scrypt</code>, <code>Argon2</code>; таблица Hive Systems 2025).</p>' +
              '<p><strong>PKI в РК и сроки сертификатов:</strong> В Казахстане юридически значимая подпись строится на <strong>ЭЦП от НУЦ РК (NCC RK)</strong>. В мире <strong>CA/Browser Forum Ballot SC-081</strong> поэтапно сокращает максимальный срок действия TLS-сертификатов: <strong>398 → 200 → 100 → 47 дней к 2029 году</strong>. Также разобраны кейс <strong>Национального сертификата безопасности РК (2019–2020)</strong> и атаки <strong>Salt Typhoon (2024)</strong>, доказывающие преимущество E2EE над серверным шифрованием.</p>' +
              '<p><strong>L9 — Прикладная криптография:</strong></p>' +
              '<ul>' +
              '<li><strong>Режимы и случайность:</strong> режим <strong>ECB</strong> сохраняет узоры исходных данных (утечка на битмапах), поэтому используют режимы <strong>AEAD</strong> (AES-GCM). Повторное использование nonce/<code>k</code> смертельно — на <strong>Sony PS3 (2010)</strong> из-за фиксированного <code>k</code> вычислили приватный ключ ECDSA.</li>' +
              '<li><strong>Жизненный цикл ключей и Forward Secrecy:</strong> «принцип отеля» (мастер-ключ + временные рабочие ключи) и <strong>5 этапов (Создание → Хранение → Смена → Отзыв → Уничтожение)</strong>; пример утечки — <strong>Microsoft Signing Key Breach (2023)</strong>. <strong>Forward Secrecy</strong> меняет ключи на каждую сессию, а <strong>Double Ratchet</strong> (Signal/WhatsApp + <strong>PQXDH</strong>) — на каждое сообщение.</li>' +
              '<li><strong>CT, гомоморфное шифрование, QKD:</strong> крах <strong>DigiNotar (2011)</strong> породил <strong>Certificate Transparency (CT)</strong>. <strong>Гомоморфное шифрование</strong> (поиск спам-звонков в <strong>Apple iOS 18</strong>) позволяет вычислять над зашифрованными данными. <strong>Пороговое разделение секрета</strong> (например, 3-из-5) и <strong>QKD</strong> (квантовое распределение ключей) защищают особо критичные каналы и ключи.</li>' +
              '</ul>',
          table: {
            captionEn: 'NIST Post-Quantum Cryptography Standards & Migration Deadlines (L8)',
            captionRu: 'Постквантовые стандарты NIST и сроки миграции (лекция 8)',
            headersEn: ['Standard / Milestone', 'Algorithm / Rule', 'Replaces / Timeline'],
            headersRu: ['Стандарт / веха', 'Алгоритм / правило', 'Что заменяет / сроки'],
            rows: [
              ['NIST FIPS 203', 'ML-KEM (Module-Lattice Key-Encapsulation Mechanism)', 'Replaces RSA/ECDH key exchange (Kyber)'],
              ['NIST FIPS 204', 'ML-DSA (Module-Lattice Digital Signature Algorithm)', 'Primary replacement for RSA/ECDSA signatures (Dilithium)'],
              ['NIST FIPS 205', 'SLH-DSA (Stateless Hash-Based Digital Signature)', 'Conservative hash-based backup signature (SPHINCS+)'],
              ['NIST IR 8547', 'RSA, ECDSA, ECDH deprecation schedule', 'Deprecated after 2030; disallowed after 2035'],
              ['Gidney (2025) estimate', 'Quantum factoring of 2048-bit RSA', 'Reduced estimate to < 1 million noisy physical qubits'],
              ['CA/B Ballot SC-081', 'Max TLS certificate validity reduction', '398d → 200d (2026) → 100d (2027) → 47 days (2029)']
            ]
          },
          trap: {
            en: 'Do not confuse Forward Secrecy (ephemeral keys per session, e.g., ECDHE in TLS 1.3) with Double Ratchet (rotates symmetric keys per message, as in Signal/WhatsApp). Also remember: NIST FIPS 203 = ML-KEM (key exchange), FIPS 204 = ML-DSA (signatures), FIPS 205 = SLH-DSA (hash-based signatures).',
            ru: 'Не путайте Forward Secrecy (ключи на сессию) и Double Ratchet (ключи на каждое сообщение). Запомните: FIPS 203 = ML-KEM (обмен ключами), FIPS 204 = ML-DSA (подписи), FIPS 205 = SLH-DSA (хеш-подписи).'
          }
        },
        {
          id: 'ref-lec-6',
          num: 'R1.6',
          titleEn: 'L10–L11 Deep Dive: Client/App Security (OWASP 2025) & Modern AuthN (NIST 800-63B-4)',
          titleRu: 'Лекции 10–11: Безопасность приложений (OWASP 2025) и современная аутентификация (NIST 800-63B-4)',
          en: '<p><strong>L10 — Client & Application Security:</strong> Protects 5 client layers (Hardware/Firmware, OS, Browser/Runtime, Applications/Extensions, User). Five modern client threats: zero-day/unpatched flaws (amplified by <strong>Windows 10 EOL in Oct 2025</strong> and operational fragility shown by <strong>CrowdStrike BSOD in July 2024</strong>); malicious browser extensions (<strong>ShadyPanda</strong>); infostealers (<strong>Lumma</strong> stealing live session cookies to <strong>bypass 2FA completely</strong>); user-executed traps (<strong>ClickFix</strong> tricking users into pressing <code>Win+R, Ctrl+V, Enter</code>); and software supply-chain compromises (<strong>XZ Utils <code>CVE-2024-3094</code></strong> SSH backdoor and <strong>npm <code>chalk</code>/<code>debug</code></strong> hijack). IoT clients power massive botnets like <strong>Aisuru (31.4 Tbps)</strong>.</p>' +
              '<p><strong>OWASP Top 10:2025 & GenAI Code Risks:</strong> Highlights the updated <strong>OWASP Top 10:2025</strong> top categories including Broken Access Control, Security Misconfiguration, Injection, Cryptographic Failures, and the newly elevated <strong>Software Supply Chain Failures</strong>. <strong>Veracode 2025</strong> found that <strong>45% of AI-generated code</strong> contains security flaws—with an <strong>86% failure rate on XSS</strong>. Three programmer rules in SDLC: never trust user input (validate/parameterize), follow least privilege/fail-closed defaults, and keep dependencies audited/patched.</p>' +
              '<p><strong>L11 — Authentication & Account Management:</strong> Covers IAAA/AAA (4 steps) and <strong>5 authentication factors</strong>: knowledge (know), possession (have), inherence (are), location (somewhere you are), behavior (something you do). Differentiates credential attacks: brute force, dictionary, <strong>credential stuffing</strong> (reusing leaked pairs, e.g., <strong>16B credential leak in June 2025</strong>), <strong>password spraying</strong> (one common password across many users to avoid lockout), and phishing/AiTM proxies. <strong>Biometrics</strong> balance False Acceptance Rate (<strong>FAR</strong>) vs False Rejection Rate (<strong>FRR</strong>) with templates stored in a local secure enclave. <strong>Passkeys</strong> use FIDO2 asymmetric public-key challenge-response bound to the domain (phishing-resistant). In Kazakhstan, <strong><code>egov.kz</code></strong> supports QR eGov Mobile, EDS+SMS, ID+password, and biometrics. Enterprise lifecycle covers Standard, Privileged, Service, and Shared accounts across Joiner-Mover-Leaver, illustrated by <strong>Change Healthcare (2024, no MFA)</strong>, <strong>Snowflake (2024)</strong>, <strong>Microsoft Midnight Blizzard (2024)</strong>, and <strong>Marks & Spencer (2025)</strong> help-desk social engineering.</p>',
          ru: '<p><strong>L10 — Безопасность клиентских систем и приложений:</strong> 5 клиентских слоёв и 5 главных угроз: уязвимости/zero-day (плюс <strong>окончание поддержки Windows 10 в октябре 2025</strong> и сбой <strong>CrowdStrike BSOD в июле 2024</strong>); вредоносные расширения браузера (<strong>ShadyPanda</strong>); инфостилеры (<strong>Lumma</strong> крадёт сессионные cookie и <strong>обходит 2FA</strong>); ловушки для пользователей (<strong>ClickFix</strong>: <code>Win+R, Ctrl+V, Enter</code>); атаки на цепочку поставок (<strong>XZ Utils <code>CVE-2024-3094</code></strong> и компрометация <strong>npm <code>chalk</code>/<code>debug</code></strong>). В <strong>OWASP Top 10:2025</strong> в топ вошли сбои цепочки поставок ПО (Software Supply Chain Failures). По данным <strong>Veracode 2025</strong>, <strong>45% кода, сгенерированного ИИ</strong>, содержат уязвимости (причём <strong>86% провалов по XSS</strong>).</p>' +
              '<p><strong>L11 — Аутентификация и управление учётными записями:</strong> 4 шага IAAA/AAA и <strong>5 факторов</strong> (знание, владение, биометрия, местоположение, поведение). Различия атак: credential stuffing (подстановка утекших пар — в июне 2025 года зафиксирована утечка 16 млрд записей) vs password spraying (один пароль на тысячи аккаунтов). Биометрия оценивается через баланс <strong>FAR</strong> и <strong>FRR</strong>, шаблоны хранятся локально в Secure Enclave. <strong>Passkeys (FIDO2)</strong> устойчивы к фишингу за счёт привязки публичного ключа к домену. На <strong><code>egov.kz</code></strong> применяются QR eGov Mobile, ЭЦП+SMS, ИИН+пароль и биометрия. Громкие кейсы: <strong>Uber (2022, MFA fatigue)</strong>, <strong>Change Healthcare (2024, без MFA)</strong>, <strong>Snowflake (2024)</strong>, <strong>Microsoft Midnight Blizzard (2024)</strong> и <strong>Marks & Spencer (2025, атака на техподдержку)</strong>.</p>',
          table: {
            captionEn: 'NIST SP 800-63B-4 (Aug 2025) Password Rules & 2FA Strength Ladder (L11)',
            captionRu: 'Правила паролей NIST SP 800-63B-4 (авг. 2025) и рейтинг надёжности 2FA (лекция 11)',
            headersEn: ['Topic', 'Old Myth / Weak Practice', 'Modern Standard (NIST SP 800-63B-4 / L11)'],
            headersRu: ['Аспект', 'Устаревшая / слабая практика', 'Современный стандарт (NIST SP 800-63B-4 / L11)'],
            rows: [
              ['Password length', 'Short 8-char password with forced symbols', '>= 15 characters when used as single-factor (>= 8 with MFA)'],
              ['Composition & rotation', 'Mandatory uppercase/digits/specials + 60–90 day forced reset', 'BANS complexity composition rules and periodic 60–90 day rotation (rotate only on compromise)'],
              ['Breach & paste checks', 'Block password managers / paste; ignore leaks', 'MUST allow paste; check against known breached password lists'],
              ['2FA Tier 1 (Strongest)', 'SMS OTP or phone call', 'Hardware security key / Passkey (FIDO2, phishing-resistant)'],
              ['2FA Tier 2 (Strong)', 'Simple Approve/Deny push (vulnerable to MFA fatigue)', 'Number-matching push notification (mitigates Uber-style fatigue)'],
              ['2FA Tier 3 / Tier 4', 'Static backup codes', 'TOTP 30-second authenticator app (Tier 3) > SMS OTP (Tier 4, SIM-swap risk)']
            ]
          },
          trap: {
            en: 'Exam vs Modern NIST Trap: Legacy Cisco questions mention "enforce complexity and periodic password changes" (from older guidelines), whereas Lecture 11 explicitly tests NIST SP 800-63B-4 (Aug 2025), which BANS composition rules and 60–90 day rotation and requires >=15 chars for single-factor! Read the question context carefully.',
            ru: 'Ловушка «старый тест vs новый NIST»: в классических вопросах Cisco ещё встречаются «сложность и периодическая смена паролей», но в лекции 11 прямо подчёркнуто, что NIST SP 800-63B-4 (2025) запрещает принудительную сложность и смену каждые 60–90 дней, требуя >=15 символов без MFA!'
          }
        },
        {
          id: 'ref-lec-7',
          num: 'R1.7',
          titleEn: 'L12–L13 Deep Dive: Risk, IR & KZ Law, CVSS v4.0/EPSS/KEV, STRIDE & Three Lines',
          titleRu: 'Лекции 12–13: Риски, IR и законы РК, CVSS v4.0/EPSS/KEV, STRIDE и Три линии защиты',
          en: '<p><strong>L12 — Risk Management & Incident Response:</strong> Distinguishes <em>Event</em> (observable occurrence), <em>Incident</em> (adverse event threatening CIA), and <em>Personal Data Breach</em> (<code>ISO 27000</code>, <code>GDPR Art. 4(12)</code>, <code>RK Law 94-V</code>). Uses <code>Risk = Likelihood × Impact</code>, a 5-step process (<code>ISO 27005:2022</code>), a 3×3 matrix, 4 treatments (Modify, Avoid, Share, Retain), Residual Risk, Risk Register, and <strong>DPIA (GDPR Art. 35–36)</strong>. IR follows <strong>NIST SP 800-61 Rev. 3 (2025)</strong>, <code>ISO 27035-1:2023</code>, and <code>SANS PICERL</code> (6 stages: Prepare, Detect, Contain, Eradicate, Recover, Learn) across 4 severity levels with KPIs (MTTD, MTTR, % fixed). Case studies: <strong>Equifax (2017)</strong>, <strong>Maersk NotPetya (2017)</strong>, and <strong>Uber (2016 cover-up)</strong>.</p>' +
              '<p><strong>L13 Part 1 — Vulnerability Assessment & Prioritization:</strong> Distinguishes zero-day vs n-day, Assessment vs Pentest vs Vulnerability Management. The 5-step VM lifecycle is <strong>Discover → Prioritise → Remediate → Verify (most skipped step!) → Report</strong> (<code>NIST SP 800-40 Rev.4</code>, <code>ISO 27001 A.8.8</code>, <code>NIST SP 800-53 RA-5/SI-2</code>). Covers SAST/DAST/SCA, 4 scan choices (Auth/Unauth, Ext/Int, Agent/Agentless, Passive/Active + <strong>Rule Zero: obtain written authorization</strong>), and tools (Nmap, OpenVAS, Nessus/Qualys, ZAP/Burp, Trivy/Dependabot, Prowler/ScoutSuite). <strong>CVSS v4.0</strong> introduces Base, Threat, Environmental, and Supplemental groups (<code>CVSS-B/BT/BE/BTE</code>) and splits Impact into Vulnerable (<code>VC/VI/VA</code>) vs Subsequent system (<code>SC/SI/SA</code>) plus Attack Requirements (<code>AT</code>). True risk prioritization combines <strong>CVSS + EPSS + CISA KEV + Asset Context</strong> (<code>BOD 26-04</code>) with SLAs: <strong>3d KEV internet-facing, 15d Critical, 30d High, 90d Medium</strong>.</p>' +
              '<p><strong>L13 Part 2 & 3 — Data Security & Corporate Governance:</strong> 6-stage data lifecycle (Create → Store → Use → Share → Archive → Destroy; <code>NIST SP 800-88</code>); 4 classification levels (Public, Internal, Confidential, Restricted — set by Data Owner, <code>ISO 27001 A.5.12/13</code>); 3 states + <strong>Confidential Computing</strong> (Intel SGX/TDX, AMD SEV); KMS/HSM &amp; envelope encryption; <strong>3-2-1-1-0 Backup Rule</strong> (3 copies, 2 media types, 1 offsite, 1 immutable/air-gapped, 0 recovery errors); and <strong>STRIDE</strong> threat modeling (Spoofing, Tampering, Repudiation, Information Disclosure, DoS, Elevation of Privilege). Corporate security applies PDCA, the <strong>Three Lines Model (IIA 2020)</strong> (1st: management/IT ops; 2nd: CISO/risk/compliance; 3rd: independent internal audit), the <strong>Policy → Standard → Procedure → Guideline</strong> hierarchy, BIA (<strong>RPO, RTO, MTD</strong> with mandatory rule <strong><code>RTO &lt; MTD</code></strong>), Hot/Warm/Cold DR sites, 4 test levels (Checklist → Tabletop → Simulation → Full interruption), human-factor stats (<strong>62% of breaches involve people</strong>: malicious, negligent, compromised), and the <strong>Equifax 2017</strong> deep dive (<code>CVE-2017-5638</code>, 76 days undetected, 147M affected, $575M+ settlement, $1.38B+ total cost).</p>',
          ru: '<p><strong>L12 — Управление рисками и реагирование (IR):</strong> Различает событие (Event), инцидент (Incident) и утечку ПДн (<code>ISO 27000</code>, <code>GDPR ст. 4(12)</code>, <code>Закон РК 94-V</code>). Оценка риска: <code>Риск = Вероятность × Ущерб</code>, 5 шагов (<code>ISO 27005:2022</code>), матрица 3×3, 4 стратегии (Modify, Avoid, Share, Retain), остаточный риск и <strong>DPIA (GDPR ст. 35–36)</strong>. Фреймворки IR: <strong>NIST SP 800-61 Rev. 3 (2025)</strong>, <code>ISO 27035-1:2023</code>, <code>SANS PICERL</code> (6 этапов: подготовка, обнаружение, сдерживание, искоренение, восстановление, извлечение уроков), метрики MTTD/MTTR и кейсы <strong>Equifax (2017)</strong>, <strong>Maersk NotPetya (2017)</strong>, <strong>Uber (2016)</strong>.</p>' +
              '<p><strong>L13 (Часть 1) — Оценка уязвимостей:</strong> 5 этапов VM: <strong>Discover → Prioritise → Remediate → Verify (чаще всего пропускают!) → Report</strong>. Инструменты: SAST/DAST/SCA, Nmap, OpenVAS, Nessus/Qualys, ZAP/Burp, Trivy/Dependabot, Prowler/ScoutSuite; «Правило ноль» (письменное разрешение перед активным сканом). <strong>CVSS v4.0</strong> (группы Base, Threat, Environmental, Supplemental; векторы <code>AT</code>, <code>VC/VI/VA</code>, <code>SC/SI/SA</code>) объединяется с <strong>EPSS + CISA KEV + контекстом актива</strong> (<code>BOD 26-04</code>) и SLA: <strong>3 дня (KEV в интернете), 15 дней (Critical), 30 дней (High), 90 дней (Medium)</strong>.</p>' +
              '<p><strong>L13 (Части 2 и 3) — Защита данных и корпоративная безопасность:</strong> 6 этапов жизненного цикла данных (<code>NIST SP 800-88</code>), 4 уровня классификации (Public, Internal, Confidential, Restricted), <strong>Confidential Computing</strong> (Intel SGX/TDX, AMD SEV), <strong>правило резервного копирования 3-2-1-1-0</strong> (3 копии, 2 носителя, 1 вне офиса, 1 неизменяемая/air-gapped, 0 ошибок при проверке восстановления) и модель угроз <strong>STRIDE</strong>. В корпоративной ИБ: <strong>Модель трёх линий (IIA 2020)</strong>, иерархия <strong>Policy → Standard → Procedure → Guideline</strong>, BIA (<strong>RPO, RTO, MTD</strong> при строгом правиле <strong><code>RTO &lt; MTD</code></strong>), площадки Hot/Warm/Cold, 4 уровня учений, человеческий фактор (<strong>62% утечек</strong>) и разбор <strong>Equifax 2017</strong> (<code>CVE-2017-5638</code>, 76 дней незамеченной, 147 млн пострадавших, $1,38+ млрд общих потерь).</p>',
          table: {
            captionEn: 'Mandatory Breach Notification Deadlines & STRIDE Reference (L12–L13)',
            captionRu: 'Обязательные сроки уведомления об инцидентах и таблица STRIDE (L12–L13)',
            headersEn: ['Regulation / Framework', 'Authority / Scope', 'Deadline / Rule'],
            headersRu: ['Закон / стандарт', 'Орган / область', 'Срок / правило'],
            rows: [
              ['RK Law 94-V (Personal Data)', 'Authorized body in RK (plus 2026 Rules: eGov/SMS to subjects)', 'Within 1 working day from discovery'],
              ['RK Law 418-V (Informatization)', 'KZ-CERT, NCC IS (National Coordination Center), Operational IS centers', 'Within 3 hours for critical/IS incidents to NCC IS / KZ-CERT'],
              ['GDPR Art. 33 & Art. 34', 'Supervisory authority (Art. 33) & affected individuals (Art. 34)', '72 hours to regulator; without undue delay to individuals'],
              ['EU NIS2 Art. 23', 'CSIRT / Competent authority for essential & important entities', '24h early warning → 72h incident notification → 1 month final report'],
              ['STRIDE: S / T / R', 'Spoofing / Tampering / Repudiation', 'Violates AuthN / Integrity / Non-repudiation'],
              ['STRIDE: I / D / E', 'Information Disclosure / Denial of Service / Elevation of Privilege', 'Violates Confidentiality / Availability / Authorization']
            ]
          },
          hook: {
            en: 'Notifications: RK 94-V = 1 working day; RK 418-V = 3 hours; GDPR = 72h; NIS2 = 24h / 72h / 1 month. Backup rule 3-2-1-1-0: the second "1" is 1 immutable/offline copy, and "0" is 0 recovery test errors!',
            ru: 'Сроки уведомлений: РК 94-V = 1 рабочий день; РК 418-V = 3 часа; GDPR = 72 ч; NIS2 = 24 ч / 72 ч / 1 мес. Правило 3-2-1-1-0: вторая «1» — 1 неизменяемая/офлайн-копия, «0» — ноль ошибок при тесте восстановления!'
          }
        }
      ],
      quiz: [
        {
          qEn: 'Under the Law of the RK "On National Security" (Lecture 1), what are the foreign ownership caps (20%, 10%, 49%) and how many national security threats are defined?',
          qRu: 'Согласно Закону РК «О национальной безопасности» (Лекция 1), к чему относятся ограничения иностранного участия 20%, 10%, 49% и сколько угроз нацбезопасности определено в законе?',
          aEn: 'The law defines 19 national security threats and imposes foreign ownership limits of 20% in mass media, 10% threshold restrictions on certain strategic assets without special approval, and 49% in telecom operators owning national/backbone networks.',
          aRu: 'Закон определяет 19 угроз национальной безопасности и ограничивает иностранное участие: 20% в СМИ, 10% — порог ограничения/согласования в отдельных стратегических активах и 49% — в операторах магистральных сетей связи.'
        },
        {
          qEn: 'Why is the "Verify" step highlighted in Lecture 13 as critical in the 5-step Vulnerability Management lifecycle, and what four factors drive modern prioritization under BOD 26-04?',
          qRu: 'Почему шаг «Verify» (Проверка) в Лекции 13 выделен как самый пропускаемый в 5-этапном цикле управления уязвимостями и какие 4 фактора формируют современную приоритизацию (BOD 26-04)?',
          aEn: 'In Discover → Prioritise → Remediate → Verify → Report, Verify is the most frequently skipped step, leaving patches unconfirmed or broken. Modern prioritization combines CVSS v4.0 + EPSS (exploit probability) + CISA KEV (known exploited) + Asset Context (SLAs: 3d KEV internet-facing, 15d Critical, 30d High, 90d Medium).',
          aRu: 'В цикле Discover → Prioritise → Remediate → Verify → Report шаг Verify чаще всего пропускают, из-за чего патчи остаются неприменёнными. Приоритизация объединяет CVSS v4.0 + EPSS + CISA KEV + контекст актива (SLA: 3 дня для KEV в интернете, 15 дней Critical, 30 High, 90 Medium).'
        },
        {
          qEn: 'What are NIST FIPS 203, 204, and 205, and what are the NIST IR 8547 transition years (Lecture 8)?',
          qRu: 'Что стандартизируют NIST FIPS 203, 204 и 205 и какие пороговые годы установлены в NIST IR 8547 (Лекция 8)?',
          aEn: 'FIPS 203 = ML-KEM (post-quantum key encapsulation), FIPS 204 = ML-DSA (primary lattice digital signature), FIPS 205 = SLH-DSA (stateless hash-based signature). NIST IR 8547 deprecates classical RSA/ECC after 2030 and disallows them after 2035.',
          aRu: 'FIPS 203 = ML-KEM (инкапсуляция ключей), FIPS 204 = ML-DSA (решёточная ЭЦП), FIPS 205 = SLH-DSA (хеш-подпись). По NIST IR 8547 классические RSA/ECC признаются устаревшими (deprecated) после 2030 года и запрещаются (disallowed) после 2035 года.'
        },
        {
          qEn: 'How does the Lumma infostealer (L10) bypass 2FA, and what does NIST SP 800-63B-4 (L11) change about password policies?',
          qRu: 'Как инфостилер Lumma (L10) обходит 2FA и что меняет стандарт NIST SP 800-63B-4 (L11) в политиках паролей?',
          aEn: 'Lumma steals active browser session cookies after login, allowing attackers to impersonate authenticated sessions without triggering 2FA. NIST SP 800-63B-4 (Aug 2025) requires >=15 chars for single-factor passwords, bans forced complexity rules and 60–90 day periodic rotation, requires breach-list checks, and allows pasting.',
          aRu: 'Lumma крадёт активные сессионные cookie из браузера уже после входа, позволяя перехватить сессию без повторного прохождения 2FA. NIST SP 800-63B-4 требует от 15 символов без MFA, запрещает обязательные правила сложности и ротацию каждые 60–90 дней, обязывает проверять утечки и разрешать вставку (paste).'
        },
        {
          qEn: 'Compare the mandatory breach notification windows under RK Law 94-V, RK Law 418-V, GDPR Art. 33, and EU NIS2 Art. 23 (Lecture 12).',
          qRu: 'Сравните обязательные сроки уведомления об инцидентах по Закону РК 94-V, Закону РК 418-V, GDPR ст. 33 и директиве NIS2 ст. 23 (Лекция 12).',
          aEn: 'RK Law 94-V requires notifying the authorized body within 1 working day (plus 2026 eGov/SMS notice to subjects); RK Law 418-V requires reporting IS incidents to NCC IS / KZ-CERT within 3 hours; GDPR Art. 33 requires 72 hours; NIS2 Art. 23 sets 24h early warning, 72h incident notification, and 1 month final report.',
          aRu: 'Закон РК 94-V — 1 рабочий день (и уведомление граждан через eGov/SMS по правилам 2026 г.); Закон РК 418-V — в течение 3 часов в НКЦ ИБ / KZ-CERT; GDPR ст. 33 — 72 часа; NIS2 ст. 23 — 24 ч раннее предупреждение, 72 ч уведомление об инциденте, 1 мес. итоговый отчёт.'
        }
      ]
    },

    {
      id: 'ref-logic',
      part: 'part7',
      code: 'EXAM',
      lectures: ['L1', 'L12', 'L13'],
      titleEn: 'Exam Logic Map, Distractor Traps & Oral Defense Q&A',
      titleRu: 'Карта логики экзамена, типовые ловушки и вопросы к защите',
      summaryEn: 'Master exam strategy synthesizing the Cybersecurity Final Logic Map, recurring Cisco exam-bank traps, high-speed Keyword-to-Answer lookup tables, and structured bilingual Oral Defense Q&A ("Вопросы к защите CyberEss", Modules 14–21).',
      summaryRu: 'Экзаменационная стратегия на основе карты логики финала, разбор типовых ловушек тестового банка Cisco, экспресс-таблица «Ключевое слово → Ответ» и структурированные готовые ответы к устной защите по модулям 14–21.',
      tags: ['exam-logic', 'distractor-traps', 'keyword-map', 'oral-defense', 'acl', 'zpf', 'pki', 'siem'],
      sections: [
        {
          id: 'ref-log-1',
          num: 'R2.1',
          titleEn: 'How Exam Questions & Distractors Are Built (5-Step Rule & 4 Trap Patterns)',
          titleRu: 'Как устроены вопросы экзамена и 4 типовые ловушки дистракторов',
          en: '<p>Every multiple-choice question in the Cisco Cybersecurity Essentials final exam follows a predictable pattern: <strong>Keyword in the stem → One core concept → The option that describes that concept modestly</strong>. Understand the concept\'s <em>single job</em> and you can solve any rewording.</p>' +
              '<h4>5-Step Elimination Algorithm</h4>' +
              '<ol>' +
              '<li><strong>Find the keyword</strong> in the stem (e.g., <code>IDS</code>, <code>whitelist</code>, <code>black-box</code>, <code>X.509</code>).</li>' +
              '<li><strong>Recall its ONE primary job</strong> (IDS = detects; Firewall = filters; NAT = hides internal IPs; VPN = encrypts tunnel).</li>' +
              '<li><strong>Kill the absolutes:</strong> eliminate options with <em>"completely", "all", "always", "eliminates the need", "replace entirely"</em>.</li>' +
              '<li><strong>Kill the "wrong tool" distractors:</strong> eliminate options describing a different tool (e.g., "NAT encrypts traffic" — encryption is VPN/HTTPS/WPA).</li>' +
              '<li><strong>Pick the modest option:</strong> look for words like <em>"limits", "reduces", "helps", "minimizes"</em>.</li>' +
              '</ol>' +
              '<h4>Two Memorized Key Exceptions & Cisco Bank Quirks</h4>' +
              '<ul>' +
              '<li><strong>Exception 1 (Wi-Fi Principle):</strong> Main principle to secure Wi-Fi → <em>"make attacks less profitable… and <u>completely</u> block unauthorized access"</em>.</li>' +
              '<li><strong>Exception 2 (Pentest Risk):</strong> Consequences of a pentest → <em>"Permanently damaging system components and causing data loss"</em>.</li>' +
              '<li><strong>Cisco Bank Quirks:</strong> (a) Antivirus software is classified as a <strong>recovery control</strong> in the Cisco exam bank; (b) <strong>New York Stock Exchange</strong> is the key\'s answer for where a five-nines (99.999%) environment may be cost-prohibitive; (c) Disabling SSID broadcast forces clients to configure the SSID manually (it does <em>not</em> free RF bandwidth); (d) On an outside interface, <strong>stop inbound ICMP <code>echo</code></strong> but <strong>permit inbound <code>echo-reply</code></strong> and <code>source quench</code>; (e) <strong>Indirect evidence</strong> cannot prove a fact on its own.</li>' +
              '</ul>',
          ru: '<p>Каждый тестовый вопрос финала Cisco Cybersecurity Essentials строится по единой логике: <strong>ключевое слово в вопросе → одно понятие → вариант, который скромно описывает его главную функцию</strong>. Поняв суть инструмента, вы решите любую формулировку.</p>' +
              '<h4>Алгоритм отсева неправильных вариантов за 5 шагов</h4>' +
              '<ol>' +
              '<li><strong>Найдите ключевое слово</strong> в вопросе (<code>IDS</code>, <code>whitelist</code>, <code>black-box</code>, <code>X.509</code>).</li>' +
              '<li><strong>Вспомните его ОДНУ главную функцию</strong> (IDS = обнаруживает; Firewall = фильтрует; VPN = шифрует туннель).</li>' +
              '<li><strong>Вычеркните абсолютные слова:</strong> <em>«completely», «all», «always», «eliminates the need», «replace entirely»</em>.</li>' +
              '<li><strong>Вычеркните «чужой инструмент»:</strong> например, «NAT шифрует трафик» (шифруют только VPN/HTTPS/WPA).</li>' +
              '<li><strong>Выберите скромную формулировку:</strong> <em>«limits», «reduces», «helps», «minimizes»</em>.</li>' +
              '</ol>' +
              '<h4>Два исключения ключа и особенности тестового банка Cisco</h4>' +
              '<ul>' +
              '<li><strong>Исключение 1 (принцип защиты Wi-Fi):</strong> <em>«make attacks less profitable… and <u>completely</u> block unauthorized access»</em>.</li>' +
              '<li><strong>Исключение 2 (последствия пентеста):</strong> <em>«Permanently damaging system components and causing data loss»</em>.</li>' +
              '<li><strong>Нюансы банка Cisco:</strong> (a) Антивирус в тесте классифицируется как <strong>recovery control</strong>; (b) в вопросе про дороговизну «пяти девяток» (99,999%) верный вариант ключа — <strong>New York Stock Exchange</strong>; (c) отключение рассылки SSID лишь заставляет вводить имя сети вручную (не освобождает полосу RF); (d) на внешнем интерфейсе блокируют входящий ICMP <code>echo</code>, но пропускают <code>echo-reply</code> и <code>source quench</code>; (e) <strong>косвенное доказательство (indirect evidence)</strong> само по себе факт не доказывает.</li>' +
              '</ul>',
          table: {
            captionEn: '4 Classic Exam Distractor Patterns & Why They Are Wrong',
            captionRu: '4 классические ловушки экзаменационных вариантов и почему они неверны',
            headersEn: ['Distractor Pattern', 'Wrong Example', 'Why Wrong / Real Rule'],
            headersRu: ['Тип ловушки', 'Неверный пример', 'Почему неверно / реальное правило'],
            rows: [
              ['1. Same topic / wrong mechanism (Swapped tool)', '"IDS filters traffic" or "Proxy translates IP addresses"', 'Firewall filters traffic; NAT translates IPs; IDS only monitors & alerts.'],
              ['2. Swapped definition / fake encryption', '"NAT/proxy encrypts all traffic" or "Digital signature encrypts the file"', 'Only VPN/HTTPS/WPA encrypt. Digital signature gives authenticity, integrity & non-repudiation — NOT confidentiality.'],
              ['3. Plausible non-existent rule / speed myth', '"MFA simplifies login & boosts speed" or "Scanner patches all holes automatically"', 'Security tools exist for protection, not speed. Scanners only compare configs against a DB and cannot auto-patch everything.'],
              ['4. Absolute words & "No longer needed"', '"Completely prevents all attacks" or "VPN eliminates need for firewalls"', 'No control is 100%; security is defense-in-depth (layered), so one tool never replaces all others.']
            ]
          },
          hook: {
            en: 'Rule of thumb on exam day: when in doubt, kill "completely / all / speed / eliminates firewalls" and pick the modest verb ("reduces / limits / helps").',
            ru: 'Золотое правило теста: вычеркните «completely / all / speed / eliminates firewalls» и выберите скромный глагол («reduces / limits / helps»).'
          }
        },
        {
          id: 'ref-log-2',
          num: 'R2.2',
          titleEn: 'Network Defense, Whitelist vs Blacklist & Network Management',
          titleRu: 'Сетевая защита, Whitelist против Blacklist и управление сетью',
          en: '<p><strong>Whitelist vs Blacklist:</strong> A <strong>Whitelist</strong> permits <em>only</em> explicitly pre-approved items and blocks everything else — this is <strong>stronger</strong> security. A <strong>Blacklist</strong> allows everything <em>except</em> known blocked items — weaker because unknown/new threats pass through.</p>' +
              '<p><strong>Network Management Architecture:</strong> A <strong>Network Management Platform (NMP)</strong> is a centralized platform to manage and automate network tasks, but traditional NMPs are considered <strong>outdated</strong> because modern management is <strong>holistic — focused on business processes</strong> rather than isolated devices. Management tools fall into <strong>3 categories</strong>: NMP + vendor (hardware) apps + third-party tools. Comparing architectures, a <strong>3-tier model</strong> outperforms basic manager-agent setups by <strong>distributing responsibilities across nodes</strong>. In corporate networks, network administration has evolved into part of <strong>overall systems management</strong>.</p>',
          ru: '<p><strong>Белый список (Whitelist) против чёрного (Blacklist):</strong> <strong>Whitelist</strong> пропускает <em>только</em> заранее одобренных («только своих») — это <strong>более надёжная</strong> защита. <strong>Blacklist</strong> пускает всех, кроме известных запрещённых — слабее, так как пропускает неизвестные угрозы.</p>' +
              '<p><strong>Управление сетью:</strong> <strong>NMP (Network Management Platform)</strong> — централизованная платформа для управления и автоматизации, однако классические NMP считаются <strong>устаревшими</strong>, так как современный подход <strong>целостный (holistic) — ориентирован на бизнес-процессы</strong>, а не отдельные устройства. Выделяют <strong>3 категории</strong> инструментов: NMP + приложения вендоров (оборудования) + сторонние инструменты. <strong>Трёхуровневая модель (3-tier)</strong> в отличие от «менеджер–агент» <strong>распределяет</strong> обязанности между узлами. В корпоративных сетях сетевое администрирование стало частью <strong>общего управления системами</strong>.</p>',
          table: {
            captionEn: 'Network Security Tools: One True Job vs Common Exam Traps',
            captionRu: 'Сетевые инструменты: одна верная функция против частых ловушек',
            headersEn: ['Tool / Concept', 'Its ONE Job (Correct Answer)', 'NOT Its Job (Trap)'],
            headersRu: ['Инструмент / понятие', 'Его ОДНА функция (верный ответ)', 'НЕ его функция (ловушка)'],
            rows: [
              ['Firewall', 'Filters inbound/outbound traffic by predefined rules', '"Completely prevents all", "encrypts", "detects behaviour"'],
              ['IDS', 'Continuously monitors for suspicious behaviour & alerts', '"Filters", "encrypts", "authenticates users"'],
              ['NAT', 'Fewer public IPs → harder to identify specific targets', '"Encrypts", "better than VPN"'],
              ['Proxy', 'Centralized control & monitoring of outgoing traffic', '"Encrypts", "translates IPs" (that is NAT), "speed"'],
              ['VPN', 'Secure tunnel encrypting traffic over public network', '"Eliminates firewalls", "cheaper"'],
              ['Segmentation', 'Limits damage of a breach to one segment', '"Simplifies troubleshooting", "no firewalls needed"'],
              ['Central logging', 'Record suspicious activity → identify & investigate', 'Does not block attacks by itself'],
              ['Time source (NTP)', 'Real-time log correlation + forensic investigation', '"Productivity", "speed"'],
              ['Least privilege', 'Assign minimum rights needed for the job', '"Same rights for all"']
            ]
          }
        },
        {
          id: 'ref-log-3',
          num: 'R2.3',
          titleEn: 'Wi-Fi Security, Client-Side & Web Application Comparisons',
          titleRu: 'Безопасность Wi-Fi, клиентской части и веб-приложений',
          en: '<p><strong>Wi-Fi Core Logic:</strong> Wi-Fi works like a <strong>hub</strong> — it broadcasts frames into the air so anyone nearby can listen. Therefore, the goal is to make an attack cost more than it is worth. Direct protections are <strong>encryption + MAC filtering</strong> (remember: hiding the SSID is <em>not</em> protection and does not save bandwidth); indirect protections are deploying <strong>more lower-power APs</strong> and disabling unused AP features. In <strong>passive mode</strong>, an AP broadcasts beacon frames containing the SSID. <strong>Enhanced Open (OWE)</strong> is defined in <strong>IETF RFC 8110</strong>.</p>' +
              '<p><strong>Client-Side & Web Security Core Logic:</strong> The user\'s browser is a client device the organization <strong>does not control</strong>, yet it processes <strong>PII</strong>. Both <strong>XSS</strong> (injected via input fields/comments) and <strong>Malvertising</strong> (injected via ads) <strong>inject malicious code into legitimate websites</strong> and can hit users even on otherwise <strong>secure</strong> sites; the best defense is <strong>server-side measures + user awareness</strong>. Third-party scripts may introduce vulnerabilities; protecting first-party JS ensures proper feature functionality; storing sensitive data in easily accessible meta fields is strictly discouraged; and <strong>OWASP / NIST</strong> frameworks identify and rank common flaws. Web apps are targeted because they store sensitive customer data, facing two primary threat categories: <strong>DoS attacks and data breaches</strong>. Beyond a <strong>WAF</strong> (which detects/blocks app vulnerability exploits and scans traffic for malware signatures), use <strong>IDS + network segmentation</strong>.</p>',
          ru: '<p><strong>Логика безопасности Wi-Fi:</strong> Wi-Fi работает как <strong>концентратор (hub)</strong> — вещает всем вокруг. Прямая защита: <strong>шифрование + MAC-фильтрация</strong> (скрытие SSID — не защита). Косвенная защита: <strong>больше точек доступа</strong> с пониженной мощностью и отключение лишних функций. В <strong>пассивном режиме</strong> точка доступа сама рассылает маячки (beacons) с SSID. <strong>Enhanced Open (OWE)</strong> описан в стандарте <strong>IETF RFC 8110</strong>.</p>' +
              '<p><strong>Логика клиентской и веб-безопасности:</strong> Браузер пользователя компания <strong>не контролирует</strong>, но через него проходят <strong>персональные данные (PII)</strong>. И <strong>XSS</strong> (поля ввода/комментарии), и <strong>малвертайзинг</strong> (реклама) <strong>внедряют вредоносный код в легитимные сайты</strong> и срабатывают даже на защищённых ресурсах; лучшая защита — <strong>меры на стороне сервера + обучение пользователей</strong>. Сторонние скрипты несут уязвимости; нельзя хранить чувствительные данные в доступных метаполях; защита нужна с обеих сторон (клиент + сервер). Веб-приложения атакуют ради клиентских данных; две категории угроз — <strong>DoS и утечки данных</strong>; помимо <strong>WAF</strong> применяются <strong>IDS и сегментация сети</strong>.</p>',
          table: {
            captionEn: 'Wi-Fi Features & Web/Client Facts Quick Matrix',
            captionRu: 'Матрица функций Wi-Fi и фактов о веб/клиентской безопасности',
            headersEn: ['Feature / Concept', 'Exact Meaning (Exam Answer)', 'Key Detail / Mnemonic'],
            headersRu: ['Функция / понятие', 'Точное значение (ответ экзамена)', 'Деталь / мнемоника'],
            rows: [
              ['Client Steering', 'Moves compatible wireless devices to 5 GHz', 'Steering = band (5 GHz)'],
              ['Auto-Healing', 'Adjusts AP transmit power to optimize coverage', 'Healing = power'],
              ['Auto-Scaling', 'Neighbouring APs boost signal to cover white spots', 'Scaling = neighbours'],
              ['Rogue AP hunting', 'Detects unauthorized / fake access points', 'Prevents Evil Twin'],
              ['4-way handshake', 'Establishes secure connection with encryption keys', 'Used in WPA2/WPA3'],
              ['XSS vs Malvertising', 'Both inject malicious code into legitimate websites', 'Defend with server-side controls + user awareness'],
              ['WAF (v1 / v2)', 'Blocks app-vuln attacks & inspects traffic for malware signatures', 'Pair with IDS + network segmentation']
            ]
          },
          hook: {
            en: 'Wi-Fi Mnemonic: Steering = Band (5 GHz), Healing = Power, Scaling = Neighbours. OWE = RFC 8110.',
            ru: 'Мнемоника Wi-Fi: Steering = диапазон (5 ГГц), Healing = мощность, Scaling = соседи. OWE = RFC 8110.'
          }
        },
        {
          id: 'ref-log-4',
          num: 'R2.4',
          titleEn: 'Mobile Security, Penetration Testing & Vulnerability Assessment',
          titleRu: 'Мобильная безопасность, тестирование на проникновение и оценка уязвимостей',
          en: '<p><strong>Mobile Security Core Logic:</strong> Three weak links exist: <strong>the app</strong> (insecure code, deeplink bugs), <strong>the channel</strong> (MitM via untrusted Wi-Fi/charging stations or tricking users into installing a <strong>fake certificate</strong> to steal credentials), and <strong>the server</strong> (mobile backends are generally <em>less susceptible to business logic bugs</em> than web apps). Malicious apps are rare in official stores, but still possible, and can also arrive via links, USB, or auto-updates. Number-one practice for <strong>developers</strong>: <strong>SDL + regular security testing</strong>; for <strong>users</strong>: <strong>update OS and apps</strong>.</p>' +
              '<p><strong>Penetration Testing Core Logic:</strong> A pentest is a <strong>legal, permitted imitation of a real hacker</strong> to expose weaknesses. Its four sequential stages are: <strong>1. Planning (FIRST stage: scope &amp; requirements) → 2. Scanning → 3. Exploitation → 4. Reporting (methods + recommendations)</strong>. Testing client applications is specifically called <strong>Client-Side Penetration Testing</strong>; simulating human manipulation is <strong>Social Engineering</strong>.</p>' +
              '<p><strong>Scanners vs Pentesters:</strong> Vulnerability scanners compare configurations against a database of best practices; automated tools require less expertise and yield faster results, but <strong>miss newly discovered vulnerabilities not yet in the database</strong>. Claiming a scanner can <em>"identify and patch ALL holes automatically"</em> is a false statement, not a scanner limitation!</p>',
          ru: '<p><strong>Логика мобильной безопасности:</strong> Три слабых звена — <strong>приложение</strong> (ошибки в обработке deeplink), <strong>канал связи</strong> (перехват данных по чужому Wi-Fi/зарядке, MitM через <strong>поддельный сертификат</strong>) и <strong>сервер</strong> (меньше подвержен ошибкам бизнес-логики, чем веб-приложения). Вредоносные приложения в официальных магазинах редки, но возможны; установка также идёт по ссылкам, через USB и автообновления. Практика №1 для <strong>разработчика</strong> — <strong>SDL + регулярное тестирование</strong>; для <strong>пользователя</strong> — <strong>обновлять ОС и приложения</strong>.</p>' +
              '<p><strong>Логика пентеста:</strong> Пентест — это <strong>легальная, санкционированная имитация реального хакера</strong>. Четыре этапа: <strong>1. Планирование (ПЕРВЫЙ этап: границы и требования) → 2. Сканирование → 3. Эксплуатация → 4. Отчётность</strong>. Сканер только находит уязвимости (сравнивает с базой лучших практик); автоматизация быстрее и требует меньше опыта, но <strong>пропускает новые уязвимости, которых ещё нет в базе</strong>. Утверждение, что сканер «сам находит и патчит ВСЕ дыры», — ложь, а не ограничение.</p>',
          table: {
            captionEn: 'Black-Box vs White-Box & Pentest vs Vulnerability Assessment',
            captionRu: 'Чёрный vs белый ящик и пентест vs оценка уязвимостей',
            headersEn: ['Comparison', 'Option A', 'Option B'],
            headersRu: ['Сравнение', 'Вариант А', 'Вариант Б'],
            rows: [
              ['Black-box vs White-box (Knowledge)', 'Black-box: almost no prior knowledge', 'White-box: full internal access & info'],
              ['Black-box vs White-box (Pros & Cons)', 'Realistic, but MAY MISS VULNS (limited info & time)', 'MORE COMPREHENSIVE, though less realistic'],
              ['Pentest vs Vuln Assessment (Action)', 'Pentest: EXPLOITS weaknesses like an attacker', 'Vulnerability Assessment: IDENTIFIES & ranks weaknesses'],
              ['Pentest vs Hacker', 'Both exploit systems, but pentester HAS PERMISSION', 'Hacker acts without authorization']
            ]
          },
          trap: {
            en: 'Remember Exception #2 from the key: for the consequences of a pentest, the test bank marks "Permanently damaging system components and causing data loss". Also, the FIRST stage of a pentest is Planning (scope/requirements), NOT scanning.',
            ru: 'Запомните Исключение №2 из ключа: последствием пентеста в банке ответов считается «Permanently damaging system components and causing data loss». И первый этап пентеста — всегда Planning (планирование и границы), а не сканирование.'
          }
        },
        {
          id: 'ref-log-5',
          num: 'R2.5',
          titleEn: 'AuthN/AuthZ, Access Control & Risk Treatment / Control Categories',
          titleRu: 'Аутентификация/авторизация, контроль доступа, обработка рисков и виды контролей',
          en: '<p><strong>AuthN → AuthZ → Access Control:</strong> <strong>Authentication</strong> answers <em>"Who are you?"</em> (passwords, PINs, smart cards, biometrics); <strong>Authorization</strong> answers <em>"What may you do?"</em> (a set of attributes describing user access rights); <strong>Access Control</strong> enforces it. <strong>MFA</strong> combines independent factors — <strong>Knowledge</strong> (password), <strong>Possession</strong> (token/smart card), <strong>Inherence</strong> (fingerprint; biometric accuracy is compared via the <strong>Crossover Error Rate, CER</strong>, where FAR = FRR) — to add an <strong>additional layer of security</strong> (never "simplifies" or "improves speed"). Revoking compromised credentials is a <strong>prompt action to minimize damage</strong>.</p>' +
              '<p><strong>Access Control Models & Violations:</strong> <strong>Horizontal access control</strong> restricts access by individual user rights — a violation occurs when a user opens <strong>another user\'s account with the same privileges</strong>. <strong>Vertical access control</strong> separates privilege levels — a violation lets a regular user run admin functions (privilege escalation). <strong>Role-Based Access Control (RBAC / nondiscretionary)</strong> <strong>simplifies user management</strong> via predefined roles (client provides user ID, attributes, roles). In <strong>DAC</strong>, the object owner decides access; in <strong>MAC</strong>, strict security labels enforce access.</p>' +
              '<p><strong>Risk Management & Security Controls:</strong> Because risk can never be zero, the ultimate goal is to <strong>minimize damage and impact</strong>. Risk analysis characterizes <strong>severity and likelihood</strong> (qualitative = color/rating charts; quantitative = <code>ALE = SLE × ARO</code>). Mitigation reduces likelihood or impact (does not eliminate risk); controls lower probability by <strong>making vulnerabilities harder to exploit</strong>. The main challenge is the <strong>constant evolution of threats</strong>. Security audits are often neglected because they are <strong>seen as less important</strong>, yet they are vital to <strong>find hidden vulnerabilities</strong>.</p>',
          ru: '<p><strong>AuthN → AuthZ → Контроль доступа:</strong> <strong>Аутентификация</strong> — «кто ты?» (пароли, смарт-карты, биометрия); <strong>Авторизация</strong> — «что тебе можно?» (набор атрибутов прав доступа); <strong>Контроль доступа</strong> — применение этих правил. <strong>MFA</strong> сочетает разные факторы (<strong>знание</strong> — пароль, <strong>владение</strong> — токен, <strong>биология/свойство</strong> — отпечаток; точность биометрии сравнивают по <strong>CER</strong>, где FAR = FRR) и добавляет <strong>дополнительный уровень защиты</strong>. Отзыв скомпрометированных учётных данных — <strong>быстрая мера для минимизации ущерба</strong>.</p>' +
              '<p><strong>Модели и нарушения доступа:</strong> <strong>Горизонтальное нарушение</strong> — пользователь открывает <strong>чужой аккаунт того же уровня привилегий</strong>. <strong>Вертикальное нарушение</strong> — обычный пользователь получает функции администратора (повышение привилегий). <strong>Ролевой доступ (RBAC)</strong> <strong>упрощает управление</strong> через заранее заданные роли (клиент передаёт ID, атрибуты и роли). В <strong>DAC</strong> доступ решает владелец объекта.</p>' +
              '<p><strong>Риски и контроли:</strong> Риск нельзя свести к нулю, поэтому главная цель — <strong>минимизировать ущерб</strong>. Анализ риска оценивает <strong>тяжесть и вероятность</strong> (качественный — цвета/уровни; количественный — <code>ALE = SLE × ARO</code>). Снижение риска усложняет эксплуатацию уязвимостей. Аудит часто недооценивают, считая менее важным, хотя именно он находит <strong>скрытые уязвимости</strong>.</p>',
          table: {
            captionEn: '4 Risk Treatment Options (E-R-S-A) & Control Categories',
            captionRu: '4 стратегии обработки риска (E-R-S-A) и категории контролей',
            headersEn: ['Category', 'Option / Control Type', 'Exact Meaning & Trap Warning'],
            headersRu: ['Категория', 'Вариант / тип контроля', 'Точное значение и ловушка'],
            rows: [
              ['Risk Treatment (E)', 'Eliminate (Avoid)', 'Remove the cause / stop risky activity (Trap: "Ignore")'],
              ['Risk Treatment (R)', 'Reduce (Mitigate)', 'Lower likelihood or impact (e.g., patching, MFA)'],
              ['Risk Treatment (S)', 'Share (Transfer)', 'Shift financial impact (outsourcing, cyber insurance)'],
              ['Risk Treatment (A)', 'Accept (Retain)', 'Acknowledge and live with the residual risk'],
              ['Control: Detective vs Forensic', 'Detective / Forensic', 'Detective = identify suspicious activity; Forensic = collect evidence'],
              ['4 Control Categories', 'Preventive, Detective, Corrective, Audit', 'Preventive stops (doors, offsite backups); Corrective restores; Cisco bank: AV = Recovery']
            ]
          },
          hook: {
            en: 'Risk Treatment Mnemonic: E-R-S-A (Eliminate, Reduce, Share, Accept). Horizontal = same level, different user. Vertical = higher (admin) level.',
            ru: 'Мнемоника рисков: E-R-S-A (Eliminate, Reduce, Share, Accept). Горизонтальное нарушение = свой уровень, чужой аккаунт; вертикальное = прыжок на уровень админа.'
          }
        },
        {
          id: 'ref-log-6',
          num: 'R2.6',
          titleEn: 'High-Speed Keyword → Answer Lookup (Final 10-Minute Review)',
          titleRu: 'Экспресс-шпаргалка «Ключевое слово → Ответ» (повторение за 10 минут)',
          en: '<p>Use this rapid-scan lookup table right before the exam. When you spot the trigger keyword in the stem, immediately match it to the verified answer concept from the Logic Map and Cisco exam key.</p>',
          ru: '<p>Экспресс-таблица для финального повторения перед экзаменом: увидели ключевое слово в вопросе — сразу сопоставили с проверенным ответом из карты логики и ключа Cisco.</p>',
          table: {
            captionEn: 'High-Speed Exam Keyword → Verified Answer Table',
            captionRu: 'Быстрая таблица: Ключевое слово в вопросе → Верный ответ',
            headersEn: ['If You See Keyword…', 'Choose Answer Concept (EN)', 'Перевод / подсказка (RU)'],
            headersRu: ['Если видите слово…', 'Выбирайте ответ (EN)', 'Подсказка (RU)'],
            rows: [
              ['NAT', 'Fewer public IPs, harder to target specific hosts', 'Меньше публичных IP → труднее выбрать цель'],
              ['IDS', 'Continuously monitors suspicious behaviour & alerts', 'Следит за подозрительным поведением и шлёт алерты'],
              ['Proxy', 'Centralized control & monitoring of outgoing traffic', 'Централизованный контроль исходящего трафика'],
              ['VPN', 'Encrypted tunnel over public network', 'Зашифрованный туннель через открытую сеть'],
              ['Whitelist', 'Only pre-approved allowed (stronger than blacklist)', 'Разрешены только заранее одобренные (надёжнее)'],
              ['Segmentation / VLAN', 'Limits breach damage to one segment', 'Ограничивает ущерб одним сегментом'],
              ['Time source (NTP)', 'Real-time log correlation + forensics', 'Синхронизация времени для корреляции логов и расследований'],
              ['Hub analogy (Wi-Fi)', 'Wi-Fi broadcasts to everyone nearby', 'Wi-Fi вещает всем в радиусе действия'],
              ['RFC 8110', 'Enhanced Open (OWE)', 'Стандарт открытого шифрованного Wi-Fi (OWE)'],
              ['5 GHz', 'Client Steering', 'Перевод клиентов на диапазон 5 ГГц'],
              ['Third-party scripts', 'May introduce vulnerabilities', 'Сторонние скрипты могут вносить уязвимости'],
              ['OWASP / NIST', 'Identify & rank common flaws', 'Выявляют и ранжируют типовые ошибки'],
              ['XSS / Malvertising', 'Inject malicious code into trusted/legitimate sites', 'Внедряют вредоносный код в доверенные сайты'],
              ['Deeplinks (mobile)', 'Bugs in code handling deeplinks', 'Ошибки в коде обработки диплинков'],
              ['MitM mobile', 'Trick user into installing fake certificate', 'Установка поддельного сертификата'],
              ['Black-box / White-box', 'Black-box: may miss vulns; White-box: more comprehensive', 'Black-box может пропустить; White-box полнее'],
              ['Pentest first stage', 'Planning & scope (requirements)', 'Планирование и определение границ'],
              ['Horizontal violation', 'Opens another user\'s account with same privileges', 'Чужой аккаунт с теми же правами'],
              ['Risk treatment', 'Eliminate, Reduce, Share, Accept (E-R-S-A)', 'Устранить, снизить, передать, принять'],
              ['Control categories', 'Preventive, Detective, Corrective, Audit', 'Превентивные, детективные, корректирующие, аудит'],
              ['X.509 / PKI', 'Digital certificates binding public key to owner', 'Цифровые сертификаты, связывающие ключ с владельцем'],
              ['Salt / HMAC', 'Salt = unique password hashes vs rainbow tables; HMAC = keyed integrity/auth', 'Соль — от радужных таблиц; HMAC — хеш с ключом'],
              ['NetFlow vs PCAP', 'NetFlow = session metadata (5-tuple); PCAP = full packet payload', 'NetFlow — метаданные потоков; PCAP — полное содержимое'],
              ['Security Onion first stop', 'Sguil (alert triage console); FN = missed attack (worst)', 'Sguil — первая консоль для алертов; FN — пропуск атаки'],
              ['BIA 4 metrics', 'RPO, RTO, MTTR, MTBF', '4 ключевые метрики анализа влияния на бизнес']
            ]
          }
        },
        {
          id: 'ref-log-7',
          num: 'R2.7',
          titleEn: 'Oral Defense ("Вопросы к защите CyberEss", Modules 14–21)',
          titleRu: 'Вопросы к устной защите CyberEss (модули 14–21): готовые формулировки',
          en: '<p>This section summarizes the complete bilingual oral defense guide for <strong>Modules 14–21</strong>, giving you crisp, instructor-ready answers and warning you about common follow-up traps.</p>' +
              '<ul>' +
              '<li><strong>ACL (M14):</strong> Ordered list of <code>permit</code>/<code>deny</code> rules filtering router traffic by IP, protocol, and port. Evaluated <strong>top-down, first-match wins</strong>, ending with invisible <strong>implicit deny</strong> (so at least one <code>permit</code> is required). Follows the <strong>3P rule</strong>: max 1 ACL <em>Per protocol, Per direction, Per interface</em> (up to 4 ACLs per interface: IPv4 in/out, IPv6 in/out). <strong>Standard ACLs</strong> (1–99, 1300–1999) check source IP only → place <strong>near destination</strong>. <strong>Extended ACLs</strong> (100–199, 2000–2699) check src/dst/proto/port → place <strong>near source</strong>. Wildcard mask: <code>0</code> = check, <code>1</code> = ignore (<code>host</code> = <code>0.0.0.0</code>, <code>any</code> = <code>0.0.0.0 255.255.255.255</code>). <code>remark</code> is a human comment ignored by the router.</li>' +
              '<li><strong>Firewall &amp; ZPF/ZBF (M15–M16):</strong> Architectures: Private-Public (2-zone), DMZ (3-zone isolating public servers), ZPF (multi-zone), Layered defense. Types: Packet filtering (stateless ACL), Stateful, Application gateway (proxy), NGFW (app-aware + IPS + URL), Host-based. <strong>ZPF</strong> groups interfaces into zones and applies <strong>unidirectional inter-zone policies</strong>: same-zone = free; inter-zone = denied by default; <code>self</code> zone = permitted by default. Actions: <strong>Inspect</strong> (stateful, auto-permits return traffic), <strong>Drop</strong> (default), <strong>Pass</strong> (stateless one-way, requires manual return rule). ZPF setup order: create zones → <code>class-map</code> → <code>policy-map</code> → <code>zone-pair</code> → assign interfaces.</li>' +
              '<li><strong>Cloud &amp; Crypto (M17–M18):</strong> Cloud models (IaaS/PaaS/SaaS) + <strong>Shared Responsibility</strong> (provider secures infra; customer always owns data, accounts, IAM). Hash (one-way fixed fingerprint; SHA-256 vs broken MD5/SHA-1) + <strong>Salt</strong> (defeats rainbow tables). Symmetric (AES, fast) vs Asymmetric (RSA/ECC: encrypt for Bob with <strong>Bob\'s public key</strong>; sign with <strong>your private key</strong>). Digital signature = hash encrypted with sender\'s private key → gives <strong>Authenticity, Integrity, Non-repudiation</strong> (NOT confidentiality!). PKI (CA, RA, CRL/OCSP, Root → Intermediate → Leaf). Diffie-Hellman shares a symmetric secret over an open channel (paint analogy). Data hiding (Steganography LSB, social stego, obfuscation, data masking) hides the <em>existence</em> of data; HTTPS (443) encrypts HTTP inside TLS, blinding passive IDS unless decrypted.</li>' +
              '<li><strong>SOC Data, Syslog, SIEM &amp; Security Onion (M19–M21):</strong> 5 data types: Alert (Snort), Session (NetFlow 5-tuple / Zeek — metadata, no payload), Transaction (HTTP requests/replies), Full Packet Capture (PCAP / <code>tcpdump</code>), Statistical (baseline). <strong>Syslog</strong> (UDP 514 + NTP): PRI (Facility + Severity <code>0 Emergency .. 7 Debugging</code>; lower number = more severe, e.g., <code>%LINK-3-UPDOWN</code>), Header, MSG. <strong>SIEM</strong> collects, normalizes, and correlates logs (Splunk, ELK, QRadar; SOAR automates response). <strong>Security Onion</strong> bundles Snort/Suricata, Zeek, Wireshark/NetworkMiner, Sguil/Squert/Kibana. Alert matrix: TP, FP, TN, <strong>FN (most dangerous — missed attack)</strong>. <strong>IDS</strong> monitors a copy (no latency, cannot block); <strong>IPS</strong> sits inline (blocks attacks, adds latency/FP drop risk).</li>' +
              '</ul>',
          ru: '<p>Полная сводка вопросов и готовых фраз к устной защите по <strong>модулям 14–21</strong> с указанием мест, на которых преподаватели чаще всего ловят студентов.</p>' +
              '<ul>' +
              '<li><strong>ACL (M14):</strong> Упорядоченный список правил <code>permit</code>/<code>deny</code> на интерфейсе роутера. Проверка <strong>сверху вниз до первого совпадения</strong>, в конце невидимый <strong>implicit deny</strong> (нужна хотя бы одна строка <code>permit</code>). <strong>Правило 3P:</strong> 1 ACL на протокол, направление, интерфейс (максимум 4: IPv4 in/out, IPv6 in/out). <strong>Standard</strong> (1–99, 1300–1999) смотрит только IP отправителя → ставим <strong>ближе к получателю</strong>. <strong>Extended</strong> (100–199, 2000–2699) смотрит src/dst/протокол/порт → ставим <strong>ближе к источнику</strong>. Wildcard: <code>0</code> — проверять, <code>1</code> — неважно (<code>host</code> = <code>0.0.0.0</code>, <code>any</code> = <code>0.0.0.0 255.255.255.255</code>). <code>remark</code> — комментарий только для администратора.</li>' +
              '<li><strong>Firewall и ZBF/ZPF (M15–M16):</strong> Архитектуры: 2-зонная, с DMZ (для публичных серверов), многозонная ZPF, эшелонированная (Layered). Типы: stateless (ACL), stateful, proxy, NGFW, host-based. В <strong>ZPF</strong>: внутри зоны трафик свободен, между зонами запрещён, <code>self</code>-зона разрешена, политика <strong>односторонняя</strong>. Действия: <strong>Inspect</strong> (stateful, помнит сессию), <strong>Drop</strong> (по умолчанию), <strong>Pass</strong> (в одну сторону без отслеживания). Порядок настройки: зоны → <code>class-map</code> → <code>policy-map</code> → <code>zone-pair</code> → привязка интерфейсов.</li>' +
              '<li><strong>Облако и криптография (M17–M18):</strong> IaaS/PaaS/SaaS и <strong>Shared Responsibility</strong> (за данные и доступы всегда отвечает клиент). Хэш (односторонний отпечаток; SHA-256 vs устаревшие MD5/SHA-1) + <strong>Salt</strong> (против rainbow tables). Шифрование для Боба — <strong>публичным ключом Боба</strong>; подпись — <strong>своим приватным ключом</strong>. Цифровая подпись даёт <strong>подлинность, целостность и неотказуемость</strong>, но <strong>НЕ конфиденциальность</strong>! PKI (CA, RA, CRL/OCSP), Diffie-Hellman (аналогия с красками). Сокрытие данных (стеганография LSB, обфускация, маскирование) прячет сам факт наличия сообщения; HTTPS (443) шифрует трафик, скрывая его от пассивного IDS.</li>' +
              '<li><strong>Данные мониторинга, Syslog, SIEM и Security Onion (M19–M21):</strong> 5 типов данных: Alert, Session (NetFlow 5-tuple — кто с кем, но не о чём), Transaction, Full Packet Capture (PCAP / <code>tcpdump</code> — что именно сказали), Statistical. <strong>Syslog</strong> (UDP 514 + NTP): PRI (Facility + Severity <code>0..7</code>, чем меньше число, тем серьёзнее: <code>%LINK-3-UPDOWN</code> — уровень 3 Error), Header, MSG. <strong>SIEM</strong> собирает, нормализует и коррелирует логи (+ SOAR для автоматизации). <strong>Security Onion</strong> объединяет Snort/Suricata, Zeek, Wireshark, Sguil/Kibana. Матрица алертов: TP, FP, TN, <strong>FN (самый опасный — пропустили атаку)</strong>. <strong>IDS</strong> на копии трафика; <strong>IPS</strong> в разрыве (inline).</li>' +
              '</ul>',
          table: {
            captionEn: 'Oral Defense "One-Sentence Say-It" & Instructor Trap Summary (M14–M21)',
            captionRu: 'Шпаргалка к защите: готовая фраза для ответа и на чём ловят (M14–M21)',
            headersEn: ['Defense Topic', 'One-Sentence Oral Answer', 'Instructor Follow-Up Trap'],
            headersRu: ['Тема защиты', 'Готовая фраза для ответа', 'На чём часто ловят'],
            rows: [
              ['ACL Logic & 3P', 'Ordered permit/deny list evaluated top-down; 1 ACL per protocol, direction, interface (max 4).', 'Adding specific deny AFTER general permit (general rule eats it).'],
              ['Standard vs Extended ACL', 'Standard checks source IP (place near destination); Extended checks src/dst/proto/port (place near source).', 'Swapping placement: putting Standard near source blocks legitimate traffic to other destinations.'],
              ['ZBF Inspect vs Pass', 'Inspect is stateful (auto-allows return traffic); Pass is stateless one-way.', 'Assuming INSIDE->OUTSIDE policy automatically opens OUTSIDE->INSIDE.'],
              ['Digital Signature', 'Hash of message encrypted with sender\'s private key; gives authenticity, integrity, non-repudiation.', 'Saying a digital signature encrypts the document for confidentiality (it does NOT!).'],
              ['NetFlow vs PCAP', 'NetFlow records session metadata (who talked to whom); PCAP captures full packet payload (what they said).', 'Claiming NetFlow saves packet contents or decrypts HTTPS.'],
              ['Syslog Severity & NTP', 'Severity 0 (Emergency) is highest, 7 (Debugging) is lowest; NTP is mandatory to correlate logs.', 'Thinking level 7 is more critical than level 0, or forgetting NTP.'],
              ['Alerts: FN vs FP', 'True/False = system right/wrong; Positive/Negative = alert fired/not fired; FN = missed attack.', 'Confusing False Positive (annoying noise) with False Negative (most dangerous missed attack).']
            ]
          },
          trap: {
            en: 'Two classic oral defense pitfalls: (1) ZBF does NOT replace ACLs completely — ACLs are frequently used inside ZBF class-maps to match traffic! (2) Hiding data (steganography/obfuscation) hides existence, whereas encryption hides meaning.',
            ru: 'Два любимых вопроса на защите: (1) ZBF НЕ заменяет ACL полностью — ACL часто используется внутри ZBF (в class-map) для описания трафика; (2) сокрытие данных прячет сам факт сообщения, а шифрование прячет его смысл.'
          }
        }
      ],
      quiz: [
        {
          qEn: 'Which statement represents an absolute distractor trap that you should eliminate—and what are the two memorized exceptions to that rule in the exam key?',
          qRu: 'Какую формулировку-ловушку нужно сразу вычеркнуть по алгоритму логики экзамена и какие два исключения из этого правила есть в ключе?',
          aEn: 'Eliminate options with absolute claims like "completely prevents all attacks" or "eliminates the need for firewalls". The two key exceptions to memorize are: (1) Main Wi-Fi principle ("...and completely block unauthorized access") and (2) Pentest consequences ("Permanently damaging system components and causing data loss").',
          aRu: 'Вычеркиваем абсолюты вроде «completely prevents all attacks» или «eliminates the need for firewalls». Два исключения ключа: (1) главный принцип Wi-Fi («...and completely block unauthorized access») и (2) последствия пентеста («Permanently damaging system components and causing data loss»).'
        },
        {
          qEn: 'Why is a Horizontal access control violation distinct from a Vertical violation, and what does RBAC simplify?',
          qRu: 'Чем горизонтальное нарушение доступа отличается от вертикального и что упрощает модель RBAC?',
          aEn: 'A Horizontal violation occurs when a user accesses another user\'s account with the SAME privilege level; a Vertical violation occurs when a regular user gains higher/admin functions. RBAC (Role-Based Access Control) simplifies user management via predefined roles (client provides user ID, attributes, and roles).',
          aRu: 'При горизонтальном нарушении пользователь попадает в чужой аккаунт с ТЕМ ЖЕ уровнем прав; при вертикальном — получает более высокие права (админа). RBAC упрощает управление пользователями через заданные роли.'
        },
        {
          qEn: 'Explain the Wi-Fi mnemonic "Steering = band, Healing = power, Scaling = neighbours" and state which RFC defines Enhanced Open (OWE).',
          qRu: 'Раскройте мнемонику Wi-Fi «Steering = диапазон, Healing = мощность, Scaling = соседи» и назовите RFC для Enhanced Open (OWE).',
          aEn: 'Client Steering moves capable devices to 5 GHz; Auto-Healing adjusts AP transmit power to optimize coverage; Auto-Scaling has neighbouring APs boost signal to cover white spots. Enhanced Open (OWE) is defined in IETF RFC 8110.',
          aRu: 'Client Steering переводит устройства на 5 ГГц; Auto-Healing регулирует мощность самой точки доступа; Auto-Scaling заставляет соседние точки усилить сигнал для закрытия «белых пятен». OWE описан в IETF RFC 8110.'
        },
        {
          qEn: 'During an oral defense, the instructor asks: "If Alice digitally signs a contract for Bob, which key does she use, what 3 security properties are achieved, and is the contract confidential?"',
          qRu: 'На защите преподаватель спрашивает: «Алиса подписывает контракт цифровой подписью для Боба. Какой ключ она использует, какие 3 свойства это даёт и становится ли документ конфиденциальным?»',
          aEn: 'Alice hashes the contract and encrypts the hash with HER OWN private key (Bob verifies with Alice\'s public key). This provides Authenticity, Integrity, and Non-repudiation — it does NOT provide confidentiality.',
          aRu: 'Алиса вычисляет хэш и шифрует его СВОИМ приватным ключом (Боб проверяет её публичным ключом). Это даёт подлинность, целостность и неотказуемость, но НЕ конфиденциальность — сам документ не шифруется.'
        },
        {
          qEn: 'An administrator tries to add a deny rule for host 172.16.0.1 to an ACL that already has "10 permit 172.16.0.0 0.0.255.255" and gets an error. Why, and what sequence number fixes it?',
          qRu: 'Администратор пытается добавить запрет для хоста 172.16.0.1 в ACL, где уже есть строка «10 permit 172.16.0.0 0.0.255.255», и получает ошибку. Почему и какой порядковый номер это исправит?',
          aEn: 'ACLs are processed top-down on a first-match basis. Because 172.16.0.1 falls inside the broader rule at sequence 10, placing a deny after 10 would never be reached. Manually add the deny ACE with a smaller sequence number (such as 5) so it is evaluated first.',
          aRu: 'ACL проверяется сверху вниз до первого совпадения. Поскольку 172.16.0.1 входит в общую сеть правила 10, нужно вручную добавить строку deny с меньшим номером (например, 5), чтобы она сработала раньше.'
        },
        {
          qEn: 'Compare ZBF actions Inspect, Pass, and Drop, and explain why False Negative is more dangerous than False Positive in SOC alerts.',
          qRu: 'Сравните действия ZBF Inspect, Pass и Drop, и объясните, почему False Negative опаснее False Positive в алертах SOC.',
          aEn: 'Inspect is stateful (tracks sessions and automatically permits return traffic); Pass is stateless one-way forwarding (return traffic must be permitted separately); Drop blocks traffic (default). In SOC alerts, False Negative means an actual attack occurred with no alert (silent breach), whereas False Positive is only a false alarm wasting analyst time.',
          aRu: 'Inspect — stateful (запоминает сессию и сам пускает ответ); Pass — stateless в одну сторону; Drop — отбрасывает (по умолчанию). False Negative опаснее всего, потому что атака идёт, а система молчит; False Positive — лишь ложная тревога.'
        }
      ]
    }
  );
})();
