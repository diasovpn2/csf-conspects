(function () {
  'use strict';
  window.CSF_TOPICS = window.CSF_TOPICS || [];

  window.CSF_TOPICS.push(
    // =========================================================================
    // M25 — PROFILING, CVSS, AND VULNERABILITY ASSESSMENT
    // =========================================================================
    {
      id: 'm25',
      part: 'part5',
      code: 'M25',
      lectures: ['L5', 'L7', 'L10', 'L13'],
      titleEn: 'Profiling, CVSS, and Vulnerability Assessment',
      titleRu: 'Профилирование, CVSS и оценка уязвимостей',
      summaryEn: 'Spotting anomalies requires first knowing what normal looks like through network and server baselines, while fixing vulnerabilities at scale demands standardized naming (CVE, CWE, NVD, CPE) and risk-driven scoring. This module details network/server profiling and anomaly detection, compares CVSS v3.1 with the four-group CVSS v4.0 specification, introduces modern prioritization combining CVSS + EPSS + CISA KEV + asset context (BOD 26-04), details NISTIR 8011 Vol. 2 asset management, Cisco Meraki Systems Manager MDM, and Puppet/Chef/Ansible/SaltStack configuration tools, and covers patching blockers, KPIs, and the 2017 Equifax breach.',
      summaryRu: 'Чтобы заметить аномалию, нужно сначала зафиксировать норму с помощью сетевого и серверного baseline, а массовое закрытие уязвимостей требует единой идентификации (CVE, CWE, NVD, CPE) и приоритизации по риску. Модуль подробно разбирает профилирование сети и серверов, сравнение CVSS v3.1 и CVSS v4.0 (4 группы метрик и векторная строка), современную приоритизацию CVSS + EPSS + CISA KEV + контекст актива (BOD 26-04), управление активами (NISTIR 8011 Vol. 2), MDM (Cisco Meraki Systems Manager), инструменты конфигурации (Puppet, Chef, Ansible, SaltStack), SLA/KPI, барьеры патчинга и кейс Equifax 2017 года.',
      tags: ['profiling', 'baseline', 'nba', 'cve', 'cwe', 'nvd', 'cpe', 'cvss-v3', 'cvss-v4', 'epss', 'cisa-kev', 'bod-26-04', 'nistir-8011', 'meraki', 'ansible', 'puppet', 'patch-management', 'equifax'],
      sections: [
        {
          id: 'm25-1',
          num: '25.1',
          titleEn: 'Network & Server Profiling and Anomaly Detection',
          titleRu: 'Профилирование сети и серверов, обнаружение аномалий (NBA)',
          en: '<p>Unexplained deviations from normal operations are prime indicators of compromise. Defenders therefore build a statistical <strong>baseline</strong> over an extended period (capturing daily/seasonal cycles) using tools like <strong>NetFlow</strong> and <strong>Wireshark</strong>. <strong>Sliding window anomaly detection</strong> keeps the baseline current by retaining the most representative time window (including scheduled backup spikes) while deleting outdated data (such as decommissioned servers):</p>' +
              '<ul>' +
              '<li><strong>4 Network Profile Elements:</strong> <em>Session duration</em> (flow start to termination), <em>Total throughput</em> (data volume over a period), <em>Ports used</em> (listening TCP/UDP processes), and <em>Critical asset address space</em> (IPs/locations of key systems). Compromise signs include unusual WAN spikes, connections to obscure servers or dynamic DNS, unexpected ports, strange AAA/Cisco ISE logins, and surging <strong>client-to-client traffic</strong> (indicating lateral malware spread).</li>' +
              '<li><strong>4 Server Profile Elements:</strong> Starting from the server\'s intended function, its security baseline defines <em>Listening ports</em>, <em>Logged-in users and accounts</em>, <em>Service accounts</em>, and <em>Software environment</em> (permitted tasks/processes).</li>' +
              '<li><strong>Network Behavior Analysis (NBA):</strong> Uses Big Data, statistics, and ML across three detection styles: <em>Statistical</em> (metrics vs baseline), <em>Behavioral</em> (ML + known attack behaviors like worm scanning), and <em>Rule-based</em> (decoded packets vs predefined attack patterns). Cisco illustrates router flow sampling via the <strong>X/Y/Z/N algorithm</strong>: every <code>X</code> minutes, sample <code>1 in Y</code> flows for <code>Z</code> seconds; if flows &gt; <code>N</code>, raise an alarm.</li>' +
              '</ul>',
          ru: '<p>Необъяснимые отклонения от нормы часто сигнализируют о компрометации. Поэтому с помощью <strong>NetFlow</strong> и <strong>Wireshark</strong> за длительный период строят статистический <strong>baseline</strong>. Метод <strong>sliding window anomaly detection</strong> поддерживает его актуальность, сохраняя репрезентативное окно (включая плановые всплески от бэкапов) и удаляя устаревшие данные:</p>' +
              '<ul>' +
              '<li><strong>4 элемента профиля сети:</strong> <em>Session duration</em> (длительность потока), <em>Total throughput</em> (объём трафика за период), <em>Ports used</em> (используемые порты) и <em>Critical asset address space</em> (адреса критичных активов). Признаки взлома: ночная загрузка WAN, запросы к малоизвестным серверам и dynamic DNS, необычные порты, странные входы в AAA/Cisco ISE и рост трафика <strong>клиент ↔ клиент</strong> (латеральное распространение malware).</li>' +
              '<li><strong>4 элемента профиля сервера:</strong> исходя из функции сервера фиксируются <em>Listening ports</em>, <em>Logged-in users and accounts</em>, <em>Service accounts</em> и <em>Software environment</em> (разрешённые процессы и ПО).</li>' +
              '<li><strong>Network Behavior Analysis (NBA):</strong> анализ больших данных и ML тремя способами: <em>статистический</em> (сравнение с baseline), <em>поведенческий</em> (ML и модели атак вроде сканирования червями) и <em>rule-based</em> (шаблоны пакетов). В курсе приведён алгоритм роутера <strong>X/Y/Z/N</strong>: каждые <code>X</code> минут брать выборку <code>1 из Y</code> потоков в течение <code>Z</code> секунд; если потоков &gt; <code>N</code> — тревога.</li>' +
              '</ul>',
          table: {
            captionEn: 'Network Profile vs Server Profile Elements',
            captionRu: 'Элементы профиля сети и профиля сервера',
            headersEn: ['Network Profile (4 Elements)', 'Server Profile (4 Elements)'],
            headersRu: ['Профиль сети (4 элемента)', 'Профиль сервера (4 элемента)'],
            rows: [
              ['Session duration', 'Listening ports (allowed TCP/UDP daemons)'],
              ['Total throughput', 'Logged-in users and accounts'],
              ['Ports used', 'Service accounts'],
              ['Critical asset address space', 'Software environment (permitted processes/apps)']
            ]
          },
          trap: {
            en: 'Do NOT mix up Network Profile elements (session duration, throughput, ports used, critical address space) with Server Profile elements (listening ports, logged-in users, service accounts, software environment). Client-to-client traffic spikes indicate lateral movement.',
            ru: 'Не путайте элементы профиля сети (длительность сессии, пропускная способность, порты, адреса критичных активов) с профилем сервера (слушающие порты, пользователи, сервисные аккаунты, программная среда). Рост трафика клиент-клиент указывает на lateral movement.'
          }
        },
        {
          id: 'm25-2',
          num: '25.2',
          titleEn: 'Vulnerability Ecosystem: Zero-Day vs N-Day, CVE, CWE, NVD & CPE',
          titleRu: 'Экосистема уязвимостей: Zero-Day vs N-Day, CVE, CWE, NVD и CPE',
          en: '<p>Lecture 13 distinguishes <strong>zero-day</strong> vulnerabilities (unknown to the vendor, no patch available, zero days of protection) from <strong>n-day</strong> vulnerabilities (publicly disclosed with a patch or workaround available—the vast majority of real breaches still exploit unpatched n-days). Four interlocking standards identify and track them:</p>' +
              '<ul>' +
              '<li><strong>CVE (Common Vulnerabilities and Exposures — MITRE):</strong> A dictionary of unique standardized identifiers (e.g., <code>CVE-2017-5638</code>) for specific publicly known vulnerabilities so tools, logs, and advisories speak the same language.</li>' +
              '<li><strong>CWE (Common Weakness Enumeration — MITRE):</strong> A catalog classifying the underlying <em>root-cause software or hardware weakness types</em> (e.g., <code>CWE-89</code> SQL Injection, <code>CWE-79</code> XSS, <code>CWE-787</code> Out-of-bounds Write) rather than individual product bugs.</li>' +
              '<li><strong>NVD (National Vulnerability Database — NIST):</strong> The US government repository that takes MITRE\'s CVE identifiers and enriches them with CVSS severity scores, technical impact details, remediation links, and affected product lists.</li>' +
              '<li><strong>CPE (Common Platform Enumeration — NIST):</strong> A structured naming syntax (<code>cpe:2.3:a:vendor:product:version:...</code>) identifying exact affected OS, hardware, and software versions so scanners can match assets to NVD records automatically.</li>' +
              '</ul>',
          ru: '<p>Лекция 13 разделяет <strong>zero-day</strong> уязвимости (неизвестны вендору, патча ещё нет) и <strong>n-day</strong> уязвимости (публично раскрыты, патч уже существует — именно непропатченные n-day вызывают подавляющее большинство взломов). Для их учёта работают четыре взаимосвязанных стандарта:</p>' +
              '<ul>' +
              '<li><strong>CVE (Common Vulnerabilities and Exposures — MITRE):</strong> словарь уникальных идентификаторов конкретных публичных уязвимостей (например, <code>CVE-2017-5638</code>), чтобы сканеры, логи и бюллетени ссылались на одну и ту же проблему.</li>' +
              '<li><strong>CWE (Common Weakness Enumeration — MITRE):</strong> классификатор <em>корневых классов ошибок</em> в коде и архитектуре (например, <code>CWE-89</code> — SQL-инъекция, <code>CWE-79</code> — XSS), а не конкретных багов.</li>' +
              '<li><strong>NVD (National Vulnerability Database — NIST):</strong> национальная база США, которая берёт CVE-записи и добавляет к ним оценки CVSS, технические детали, ссылки на патчи и затронутые продукты.</li>' +
              '<li><strong>CPE (Common Platform Enumeration — NIST):</strong> стандартизированный формат именования версий ОС, ПО и оборудования (<code>cpe:2.3:a:vendor:product:version:...</code>), позволяющий сканерам автоматически сопоставлять активы с базой NVD.</li>' +
              '</ul>',
          table: {
            captionEn: 'CVE vs CWE vs NVD vs CPE vs CVSS Custodians',
            captionRu: 'Сравнение CVE, CWE, NVD, CPE и CVSS',
            headersEn: ['Standard', 'Custodian', 'What It Defines', 'Example'],
            headersRu: ['Стандарт', 'Хранитель', 'Что описывает', 'Пример'],
            rows: [
              ['CVE', 'MITRE', 'Unique ID for a specific public vulnerability', 'CVE-2021-44228 (Log4Shell)'],
              ['CWE', 'MITRE', 'Category of underlying code/design weakness', 'CWE-89 (SQL Injection)'],
              ['NVD', 'NIST', 'Enriched database: CVE + CVSS + CPE + fixes', 'NVD record for Log4Shell'],
              ['CPE', 'NIST', 'Machine-readable affected product/version name', 'cpe:2.3:a:apache:log4j:2.14.1'],
              ['CVSS', 'FIRST', '0–10 severity score & vector string', 'CVSS:3.1/AV:N/AC:L/... -> 10.0']
            ]
          },
          trap: {
            en: 'Keep the custodians straight: MITRE = CVE & CWE; NIST = NVD & CPE; FIRST = CVSS. CVE names the specific bug; CWE names the class of weakness.',
            ru: 'Не путайте хранителей: MITRE — CVE и CWE; NIST — NVD и CPE; FIRST — CVSS. CVE называет конкретную уязвимость, а CWE — тип программной ошибки.'
          },
          hook: {
            en: 'CVE = License plate (MITRE); CWE = Engine defect class (MITRE); CPE = Car make & model string (NIST); NVD = Full police dossier (NIST); CVSS = Danger score 0–10 (FIRST).',
            ru: 'CVE — номерной знак (MITRE), CWE — класс поломки (MITRE), CPE — модель/версия авто (NIST), NVD — полное досье (NIST), CVSS — шкала опасности 0–10 (FIRST).'
          }
        },
        {
          id: 'm25-3',
          num: '25.3',
          titleEn: 'CVSS v3.1 Architecture, Metrics & Vector String',
          titleRu: 'Архитектура CVSS v3.1, группы метрик и Vector String',
          en: '<p>The <strong>Common Vulnerability Scoring System (CVSS)</strong>, maintained by <strong>FIRST</strong> (v3.1 released June 2019), is an open, vendor-neutral 0.0–10.0 severity scale: <strong>0.0</strong> (None), <strong>0.1–3.9</strong> (Low), <strong>4.0–6.9</strong> (Medium), <strong>7.0–8.9</strong> (High), <strong>9.0–10.0</strong> (Critical). Per Cisco course guidance, any vulnerability scoring <strong>above 3.9</strong> should be remediated.</p>' +
              '<p>CVSS v3.1 uses three metric groups (Base must be scored first):</p>' +
              '<ul>' +
              '<li><strong>Base (constant across time &amp; environments, set by vendor):</strong> Exploitability metrics—<strong>Attack Vector (AV)</strong> [<code>N</code> Network, <code>A</code> Adjacent, <code>L</code> Local, <code>P</code> Physical; more remote = higher score], <strong>Attack Complexity (AC)</strong> [<code>L</code> Low, <code>H</code> High], <strong>Privileges Required (PR)</strong> [<code>N</code> None, <code>L</code> Low, <code>H</code> High], <strong>User Interaction (UI)</strong> [<code>N</code> None, <code>R</code> Required], and <strong>Scope (S)</strong> [<code>U</code> Unchanged, <code>C</code> Changed—whether exploit crosses from one security <em>authority</em> like a VM/sandbox to another]—plus Impact metrics (<strong>Confidentiality, Integrity, Availability</strong> [<code>H</code>/<code>L</code>/<code>N</code>]).</li>' +
              '<li><strong>Temporal (changes over time, same across orgs, set by vendor):</strong> Exploit Code Maturity, Remediation Level (official fix availability), and Report Confidence. Scores often drop once patches exist.</li>' +
              '<li><strong>Environmental (org-specific, optionally set by end user):</strong> Modified Base Metrics plus C/I/A Security Requirements tailored to local asset criticality.</li>' +
              '</ul>' +
              '<p>A <strong>vector string</strong> encodes choices compactly (note: in Cisco\'s M25 screenshot the vector shows <code>A:N</code> yielding <strong>3.8 Low</strong>, whereas its accompanying table lists Availability Low <code>A:L</code> yielding <strong>4.7 Medium</strong>).</p>',
          ru: '<p><strong>CVSS (Common Vulnerability Scoring System)</strong> под управлением <strong>FIRST</strong> (версия 3.1 — июнь 2019) — открытая вендор-нейтральная шкала серьёзности от 0.0 до 10.0: <strong>0.0</strong> (None), <strong>0.1–3.9</strong> (Low), <strong>4.0–6.9</strong> (Medium), <strong>7.0–8.9</strong> (High), <strong>9.0–10.0</strong> (Critical). По материалам курса Cisco, закрывать нужно любую уязвимость с оценкой <strong>выше 3.9</strong>.</p>' +
              '<p>В CVSS v3.1 три группы метрик (группа Base заполняется первой обязательно):</p>' +
              '<ul>' +
              '<li><strong>Base (не меняется со временем и между средами, задаётся вендором):</strong> метрики эксплуатируемости — <strong>Attack Vector (AV)</strong> [<code>N</code> Network, <code>A</code> Adjacent, <code>L</code> Local, <code>P</code> Physical; чем удалённее — тем выше балл], <strong>Attack Complexity (AC)</strong> [<code>L</code>/<code>H</code>], <strong>Privileges Required (PR)</strong> [<code>N</code>/<code>L</code>/<code>H</code>], <strong>User Interaction (UI)</strong> [<code>N</code>/<code>R</code>] и <strong>Scope (S)</strong> [<code>U</code> Unchanged, <code>C</code> Changed — выход за пределы исходной <em>authority</em>, например побег из песочницы/ВМ] — и метрики ущерба (<strong>Confidentiality, Integrity, Availability</strong> [<code>H</code>/<code>L</code>/<code>N</code>]).</li>' +
              '<li><strong>Temporal (меняется со временем, одинакова для всех, задаётся вендором):</strong> Exploit Code Maturity (зрелость эксплойта), Remediation Level (наличие патча), Report Confidence.</li>' +
              '<li><strong>Environmental (зависит от конкретной организации, задаётся пользователем):</strong> Modified Base Metrics и требования к C/I/A для конкретного актива.</li>' +
              '</ul>' +
              '<p>Выборы записываются в компактную <strong>vector string</strong> (в курсе Cisco на скриншоте указан вектор с <code>A:N</code>, дающий <strong>3.8 Low</strong>, а в таблице под ним — Availability Low <code>A:L</code>, дающий <strong>4.7 Medium</strong>).</p>',
          trap: {
            en: 'Scope (S) and User Interaction (UI) are EXPLOITABILITY metrics, NOT impact metrics. Remediation Level belongs to Temporal; C/I/A Requirements belong to Environmental (distinct from C/I/A Impact in Base). Remote Network (AV:N) scores highest, Physical (AV:P) scores lowest.',
            ru: 'Scope (S) и User Interaction (UI) относятся к Exploitability, а НЕ к Impact. Remediation Level — это Temporal, а C/I/A Requirement — Environmental (не путать с C/I/A Impact в Base). Самый опасный вектор — Network (AV:N).'
          },
          hook: {
            en: 'Base = DNA (never changes); Temporal = Age (patches/cures appear over time); Environmental = Your house (how critical it is to YOU). AV severity order: Network > Adjacent > Local > Physical.',
            ru: 'Base — ДНК уязвимости; Temporal — её возраст (со временем появляется «лекарство»); Environmental — твой дом (важность именно у тебя). AV от опасного к безопасному: Network → Adjacent → Local → Physical.'
          }
        },
        {
          id: 'm25-4',
          num: '25.4',
          titleEn: 'CVSS v4.0 Upgrade: 4 Metric Groups & New Vector Syntax',
          titleRu: 'Эволюция CVSS v4.0: 4 группы метрик и новый вектор',
          en: '<p>Lecture 13 covers <strong>CVSS v4.0</strong> (released by FIRST), which modernizes scoring granularity and separates impacted systems cleanly into <strong>four metric groups</strong>:</p>' +
              '<ul>' +
              '<li><strong>1. Base:</strong> Intrinsic flaw properties. Replaces v3\'s single <em>Scope</em> metric with separate <strong>Vulnerable System Impact</strong> (<code>VC</code>, <code>VI</code>, <code>VA</code>) and <strong>Subsequent System Impact</strong> (<code>SC</code>, <code>SI</code>, <code>SA</code>), adds <strong>Attack Requirements (<code>AT</code>: None/Present)</strong> alongside Attack Complexity (<code>AC</code>) to capture deployment-specific preconditions, and refines User Interaction (<code>UI</code>) into <em>None (N), Passive (P), or Active (A)</em>.</li>' +
              '<li><strong>2. Threat (replaces Temporal):</strong> Streamlined to <strong>Exploit Maturity (<code>E</code>)</strong> (Attacked / PoC / Unreported / Not Defined), removing Remediation Level and Report Confidence.</li>' +
              '<li><strong>3. Environmental:</strong> Modified Base metrics plus C/I/A security requirements for the organization\'s specific deployment.</li>' +
              '<li><strong>4. Supplemental (new non-scoring context):</strong> Descriptive metadata that does NOT change the numeric 0–10 score but informs operations—<em>Safety (<code>S</code>), Automatable (<code>AU</code>), Recovery (<code>R</code>), Value Density (<code>V</code>), Vulnerability Response Effort (<code>RE</code>), and Provider Urgency (<code>U</code>)</em>.</li>' +
              '</ul>' +
              '<p>CVSS v4.0 enforces explicit score nomenclature showing which groups were evaluated: <code>CVSS-B</code> (Base only), <code>CVSS-BT</code> (Base + Threat), <code>CVSS-BE</code> (Base + Environmental), and <code>CVSS-BTE</code> (Base + Threat + Environmental).</p>',
          ru: '<p>Лекция 13 детально рассматривает новый стандарт <strong>CVSS v4.0</strong>, который повышает точность оценки и вводит <strong>четыре группы метрик</strong>:</p>' +
              '<ul>' +
              '<li><strong>1. Base:</strong> базовые свойства. Вместо одной метрики <em>Scope</em> разделяет ущерб для <strong>уязвимой системы</strong> (<code>VC</code>, <code>VI</code>, <code>VA</code>) и <strong>последующих систем</strong> (<code>SC</code>, <code>SI</code>, <code>SA</code>), добавляет метрику <strong>Attack Requirements (<code>AT</code>: None/Present)</strong> рядом с <code>AC</code>, а также детализирует User Interaction (<code>UI</code>: <em>None / Passive / Active</em>).</li>' +
              '<li><strong>2. Threat (заменяет Temporal):</strong> сфокусирована на реальной угрозе через <strong>Exploit Maturity (<code>E</code>)</strong> (Attacked / PoC / Unreported), без прежних Remediation Level и Report Confidence.</li>' +
              '<li><strong>3. Environmental:</strong> модифицированные базовые метрики и требования к C/I/A в инфраструктуре конкретной организации.</li>' +
              '<li><strong>4. Supplemental (новая группа без влияния на балл):</strong> контекстные атрибуты для принятия решений — <em>Safety (<code>S</code>), Automatable (<code>AU</code>), Recovery (<code>R</code>), Value Density (<code>V</code>), Vulnerability Response Effort (<code>RE</code>), Provider Urgency (<code>U</code>)</em>.</li>' +
              '</ul>' +
              '<p>В CVSS v4.0 введена строгая номенклатура оценок по использованным группам: <code>CVSS-B</code> (только Base), <code>CVSS-BT</code> (Base + Threat), <code>CVSS-BE</code> (Base + Environmental) и <code>CVSS-BTE</code> (Base + Threat + Environmental).</p>',
          table: {
            captionEn: 'CVSS v3.1 vs CVSS v4.0 Key Differences',
            captionRu: 'Ключевые отличия CVSS v3.1 от CVSS v4.0',
            headersEn: ['Feature', 'CVSS v3.1', 'CVSS v4.0'],
            headersRu: ['Параметр', 'CVSS v3.1', 'CVSS v4.0'],
            rows: [
              ['Metric Groups', '3 (Base, Temporal, Environmental)', '4 (Base, Threat, Environmental, Supplemental)'],
              ['Impact / Scope Model', 'Scope (U/C) + single C/I/A', 'Removed Scope; VC/VI/VA (Vulnerable) + SC/SI/SA (Subsequent)'],
              ['Preconditions & UI', 'AC (L/H), UI (N/R)', 'AC + AT (Attack Requirements N/P); UI (N/P/A)'],
              ['Time/Threat Metric', 'Temporal (E, RL, RC)', 'Threat (Exploit Maturity E only)'],
              ['Score Nomenclature', 'Generic CVSS score', 'Explicit CVSS-B, CVSS-BT, CVSS-BE, CVSS-BTE']
            ]
          },
          code: {
            label: 'CVSS v3.1 vs CVSS v4.0 Vector Strings & NBA Rule',
            content: '# CVSS v3.1 Course Example (3.8 Low with A:N; 4.7 Medium with A:L)\n' +
                     'CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:U/C:L/I:L/A:N\n\n' +
                     '# CVSS v4.0 Vector Example (AT + VC/VI/VA + SC/SI/SA + Threat E)\n' +
                     'CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:A\n\n' +
                     '# Router NBA Sampling Algorithm (X=5, Y=100, Z=30, N=500)\n' +
                     'Every 5 min -> sample 1/100 flows during second 30 -> if flows > 500 -> ALERT'
          },
          trap: {
            en: 'CVSS v4.0 does NOT have "Scope (S)" or "Temporal"—Scope became VC/VI/VA + SC/SI/SA, Temporal became Threat, and Supplemental metrics NEVER change the numerical 0–10 score.',
            ru: 'В CVSS v4.0 НЕТ метрик «Scope (S)» и группы «Temporal»: Scope заменён на VC/VI/VA + SC/SI/SA, Temporal переименован в Threat, а метрики Supplemental НЕ меняют числовой балл 0–10.'
          }
        },
        {
          id: 'm25-5',
          num: '25.5',
          titleEn: 'Modern Prioritization: CVSS + EPSS + CISA KEV + Asset Context (BOD 26-04)',
          titleRu: 'Современная приоритизация: CVSS + EPSS + CISA KEV + контекст актива (BOD 26-04)',
          en: '<p>Relying on CVSS Base Score alone overwhelms patching teams: thousands of CVEs score High or Critical, yet only ~5% of published CVEs are ever exploited in the wild. Lecture 13 teaches a <strong>four-pillar risk-based prioritization model</strong>:</p>' +
              '<ol>' +
              '<li><strong>CVSS (Severity):</strong> Measures technical worst-case impact and exploitability mechanics (0–10).</li>' +
              '<li><strong>EPSS (Exploit Prediction Scoring System):</strong> Data-driven model maintained by FIRST assigning a <strong>0%–100% (0–1) probability</strong> that a CVE will be exploited in the wild within the next <strong>30 days</strong>.</li>' +
              '<li><strong>CISA KEV (Known Exploited Vulnerabilities):</strong> Authoritative catalog of CVEs confirmed to be actively exploited by threat actors. Under US federal binding directives (<strong>BOD 22-01</strong> and updated edge-infrastructure directives such as <strong>BOD 26-04</strong>), KEV vulnerabilities carry mandatory short remediation deadlines.</li>' +
              '<li><strong>Asset &amp; Exposure Context:</strong> Is the asset internet-facing or air-gapped? Does it hold Restricted PII/keys? Are compensating controls (WAF, network segmentation, MFA) blocking the attack vector?</li>' +
              '</ol>' +
              '<p>This drives tiered <strong>Remediation SLAs</strong> (Lecture 13): <strong>3 days</strong> for internet-facing CISA KEV flaws, <strong>15 days</strong> for Critical, <strong>30 days</strong> for High, and <strong>90 days</strong> for Medium vulnerabilities.</p>',
          ru: '<p>Опора только на базовый балл CVSS парализует ИТ-команды: тысячи CVE имеют статус High/Critical, хотя реально эксплуатируются лишь около 5%. Лекция 13 задаёт <strong>четырёхкомпонентную модель приоритизации</strong>:</p>' +
              '<ol>' +
              '<li><strong>CVSS (Серьёзность):</strong> оценивает технический масштаб последствий и механику эксплуатации (0–10).</li>' +
              '<li><strong>EPSS (Exploit Prediction Scoring System):</strong> статистическая модель от FIRST, предсказывающая <strong>вероятность (0–100%)</strong> реальной эксплуатации CVE в ближайшие <strong>30 дней</strong>.</li>' +
              '<li><strong>CISA KEV (Known Exploited Vulnerabilities):</strong> каталог уязвимостей с подтверждённой активной эксплуатацией. Федеральные директивы США (<strong>BOD 22-01</strong> и актуальные требования для периметра уровня <strong>BOD 26-04</strong>) обязывают закрывать KEV в сжатые сроки.</li>' +
              '<li><strong>Контекст актива (Asset Context):</strong> доступен ли сервер из интернета, хранит ли критичные данные (Restricted) и есть ли компенсирующие контроли (WAF, сегментация, MFA).</li>' +
              '</ol>' +
              '<p>На основе этих сигналов устанавливаются целевые <strong>SLA на устранение</strong> (лекция 13): <strong>3 дня</strong> для интернет-доступных уязвимостей из CISA KEV, <strong>15 дней</strong> для Critical, <strong>30 дней</strong> для High и <strong>90 дней</strong> для Medium.</p>',
          table: {
            captionEn: 'Four Prioritization Signals & Standard Remediation SLAs (L13)',
            captionRu: 'Четыре сигнала приоритизации и целевые SLA (лекция 13)',
            headersEn: ['Priority Tier / Signal', 'Meaning / Metric', 'Target Remediation SLA'],
            headersRu: ['Уровень / Сигнал', 'Значение / Метрика', 'Целевой SLA закрытия'],
            rows: [
              ['Internet-facing CISA KEV', 'Confirmed active exploitation on exposed perimeter (BOD 26-04)', '3 days'],
              ['Critical (CVSS 9.0–10.0 / High EPSS)', 'Severe impact, high likelihood of exploit', '15 days'],
              ['High (CVSS 7.0–8.9)', 'Significant risk to core confidentiality/availability', '30 days'],
              ['Medium (CVSS 4.0–6.9)', 'Moderate risk; schedule in regular patch window', '90 days']
            ]
          },
          trap: {
            en: 'CVSS measures SEVERITY, NOT probability of exploitation—EPSS measures 30-day exploitation probability, and CISA KEV confirms active real-world exploitation. A CVSS 7.5 flaw in CISA KEV on an internet-facing server outranks a CVSS 9.8 flaw on an isolated offline host.',
            ru: 'CVSS измеряет СЕРЬЁЗНОСТЬ, а не вероятность атаки — вероятность за 30 дней оценивает EPSS, а факт реальных атак подтверждает CISA KEV. Уязвимость CVSS 7.5 из CISA KEV на внешнем сервере приоритетнее, чем CVSS 9.8 на изолированном стенде.'
          }
        },
        {
          id: 'm25-6',
          num: '25.6',
          titleEn: 'Asset, MDM & Configuration Management (NISTIR 8011 Vol. 2, Meraki, Puppet/Chef/Ansible/SaltStack)',
          titleRu: 'Управление активами, MDM и конфигурациями (NISTIR 8011 Vol. 2, Meraki, Puppet/Chef/Ansible/SaltStack)',
          en: '<p>You cannot assess or patch assets you do not know exist or cannot control consistently. Module 25 builds vulnerability hygiene on three automated control planes:</p>' +
              '<ul>' +
              '<li><strong>Asset Management (NISTIR 8011 Vol. 2):</strong> Defines a continuous 5-step Hardware Asset Management (HWAM) &amp; Software Asset Management (SWAM) loop: (1) <strong>Automated discovery</strong> of actual network/endpoint state → (2) <strong>Articulate desired state</strong> (approved hardware/software baseline) → (3) <strong>Identify non-compliant or unauthorized assets</strong> (rogue devices, shadow IT, unapproved software) → (4) <strong>Remediate or formally accept risk</strong> → (5) <strong>Repeat continuously</strong> via automated sensors rather than annual spreadsheets.</li>' +
              '<li><strong>Mobile Device Management (MDM — e.g., Cisco Meraki Systems Manager):</strong> Treats every mobile and BYOD endpoint as <em>untrusted</em> until enrolled and hardened. MDM enforces mandatory passcodes/biometrics, full-disk encryption, OS/app version compliance, Wi-Fi/VPN profiles, containerization separating corporate and personal data, and instant <strong>remote lock or selective/full wipe</strong> if lost or compromised.</li>' +
              '<li><strong>Configuration Management (NIST SP 800-128) &amp; Automation Tools:</strong> Reduces attack surface through hardened <strong>golden baseline OS images</strong>, disabling unnecessary ports/services/USB media, and preventing configuration drift across servers and clouds using four core DevOps/SecOps tools: <strong>Puppet</strong> (declarative Ruby-based DSL, master-agent pull model), <strong>Chef</strong> (imperative/procedural Ruby recipes &amp; cookbooks, agent pull), <strong>Ansible</strong> (agentless push over SSH/WinRM using human-readable YAML playbooks), and <strong>SaltStack</strong> (event-driven ZeroMQ bus supporting ultra-fast parallel minion agents or agentless Salt-SSH).</li>' +
              '</ul>',
          ru: '<p>Невозможно оценивать и патчить активы, о которых организация не знает или чьи настройки постоянно «уплывают». Модуль 25 опирается на три автоматизированных контура управления:</p>' +
              '<ul>' +
              '<li><strong>Управление активами (NISTIR 8011 Vol. 2):</strong> задаёт непрерывный 5-шаговый цикл автоматизированного учёта (HWAM/SWAM): (1) <strong>обнаружение фактического состояния</strong> → (2) <strong>описание эталонного (желаемого) состояния</strong> → (3) <strong>выявление несоответствий и неавторизованных активов</strong> (теневое ИТ, чужие устройства) → (4) <strong>устранение или документированное принятие риска</strong> → (5) <strong>непрерывное повторение</strong>.</li>' +
              '<li><strong>MDM (например, Cisco Meraki Systems Manager):</strong> считает любое мобильное и BYOD-устройство <em>недоверенным</em> до прохождения регистрации и проверок. MDM принудительно включает шифрование диска, сложный PIN/биометрию, профили VPN/Wi-Fi, проверку версий ОС, разделение рабочих и личных данных, а также <strong>удалённую блокировку или стирание (remote wipe)</strong> при утере.</li>' +
              '<li><strong>Управление конфигурациями (NIST SP 800-128) и средства автоматизации:</strong> сужает поверхность атаки за счёт эталонных <strong>golden images</strong>, отключения лишних портов и носителей и борьбы с дрейфом настроек через четыре ключевых инструмента: <strong>Puppet</strong> (декларативный DSL на Ruby, модель pull с агентом), <strong>Chef</strong> (процедурные рецепты/cookbooks на Ruby, агент pull), <strong>Ansible</strong> (безагентная модель push по SSH/WinRM с YAML-плейбуками) и <strong>SaltStack</strong> (событийная шина ZeroMQ для сверхбыстрого параллельного управления с агентами или по SSH).</li>' +
              '</ul>',
          table: {
            captionEn: 'Enterprise Configuration Management Tools (M25)',
            captionRu: 'Сравнение инструментов управления конфигурациями (M25)',
            headersEn: ['Tool', 'Architecture / Agent', 'Language / Style', 'Primary Strength'],
            headersRu: ['Инструмент', 'Архитектура / Агент', 'Язык / Подход', 'Главное преимущество'],
            rows: [
              ['Puppet', 'Agent-based (Pull)', 'Ruby-based DSL (Declarative)', 'Mature state enforcement & drift remediation'],
              ['Chef', 'Agent-based (Pull)', 'Ruby recipes / cookbooks (Procedural)', 'Dev-centric complex application automation'],
              ['Ansible', 'Agentless (Push over SSH/WinRM)', 'YAML playbooks (Simple/Declarative)', 'Zero client footprint; fast onboarding'],
              ['SaltStack', 'ZeroMQ Agents or Salt-SSH', 'YAML / Python (Event-driven)', 'High-speed parallel execution & reactive automation']
            ]
          },
          trap: {
            en: 'Ansible is AGENTLESS (push via SSH/WinRM using YAML), whereas Puppet and Chef traditionally require agents on managed nodes. NISTIR 8011 Vol. 2 requires CONTINUOUS automated asset discovery, not one-time manual audits.',
            ru: 'Ansible работает БЕЗ АГЕНТОВ (push по SSH/WinRM на YAML), тогда как Puppet и Chef используют агентов на узлах. NISTIR 8011 Vol. 2 требует НЕПРЕРЫВНОГО автоматизированного учёта активов, а не разовых таблиц Excel.'
          }
        },
        {
          id: 'm25-7',
          num: '25.7',
          titleEn: 'Patch Management Techniques, KPIs, Patching Blockers & Equifax 2017 Case Study',
          titleRu: 'Методы патчинга, KPI, барьеры и кейс Equifax (2017)',
          en: '<p><strong>Patch Management</strong> (explicitly mandated by compliance laws such as <strong>SOX</strong> and <strong>HIPAA</strong>) follows a five-step lifecycle: identify missing patches → acquire from trusted vendor → test on an isolated <strong>caching device</strong> (staging) → deploy → verify remediation (tools: SolarWinds, LANDesk, Microsoft SCCM). Organizations choose among three scanning/patching architectures:</p>' +
              '<ul>' +
              '<li><strong>Agent-Based:</strong> Lightweight local agent reports inventory/patch status continuously—<strong>preferred for roaming mobile devices and laptops</strong> even off-VPN.</li>' +
              '<li><strong>Agentless Scanning:</strong> Scanner probes hosts over the network; zero endpoint footprint, but <strong>misses roaming devices</strong> outside scanned network segments or blocked by host firewalls.</li>' +
              '<li><strong>Passive Network Monitoring:</strong> Sniffs wire traffic to infer OS/app versions; zero impact on legacy/OT gear, but sees only software that advertises banners or headers in network traffic.</li>' +
              '</ul>' +
              '<p><strong>KPIs, Blockers &amp; Case Study (L10, L13):</strong> Teams track Mean Time to Remediate (MTTR), % SLA compliance, overdue critical counts, and scan coverage. Common patching blockers include legacy/EOL software (e.g., Windows 10 EOL Oct 2025), 24/7 uptime demands, shadow IT, and fear of breaking production (illustrated by the <strong>July 2024 CrowdStrike BSOD</strong> outage from an untested kernel update). Yet failing to patch is catastrophic—as proven by the <strong>2017 Equifax Breach</strong>: attackers exploited Apache Struts <code>CVE-2017-5638</code> (patch released two months earlier, March 2017), remained undetected for <strong>76 days</strong> because an expired TLS certificate blinded IDS inspection and poor asset inventory missed the portal, exfiltrated records of <strong>147 million people</strong>, and caused <strong>$575M+ in FTC settlements</strong> and <strong>$1.38B+ total cost</strong>.</p>',
          ru: '<p><strong>Управление патчами (Patch Management)</strong> — прямое требование стандартов вроде <strong>SOX</strong> и <strong>HIPAA</strong> — проходит 5 шагов: выявление → получение от вендора → проверка на тестовом <strong>caching device</strong> → развёртывание → верификация (SolarWinds, LANDesk, Microsoft SCCM). Используются три подхода:</p>' +
              '<ul>' +
              '<li><strong>Agent-based:</strong> локальный агент сам отчитывается о патчах — <strong>лучший выбор для мобильных и удалённых ноутбуков</strong> вне офиса.</li>' +
              '<li><strong>Agentless:</strong> сканирование по сети без агента — пропускает устройства вне корпоративных сегментов или за локальными файрволами.</li>' +
              '<li><strong>Passive monitoring:</strong> анализ трафика без нагрузки на узел, но видит только приложения, раскрывающие версии в сетевых заголовках.</li>' +
              '</ul>' +
              '<p><strong>KPI, барьеры и кейс Equifax (L10, L13):</strong> ключевые метрики — MTTR, % соблюдения SLA, число просроченных критичных уязвимостей и охват сканированием. Патчинг тормозят устаревшие/EOL-системы (Windows 10 EOL в окт. 2025), требования 24/7, теневое ИТ и страх сбоев в продакшене (пример — массовые BSOD от обновления <strong>CrowdStrike в июле 2024</strong>). Отказ от системного патчинга иллюстрирует <strong>взлом Equifax (2017)</strong>: злоумышленники проэксплуатировали <code>CVE-2017-5638</code> в Apache Struts (патч вышел за два месяца до атаки), оставались незамеченными <strong>76 дней</strong> из-за просроченного TLS-сертификата на системе инспекции и пробелов в инвентаризации активов; утекли данные <strong>147 млн человек</strong>, штрафы составили <strong>$575M+</strong>, а совокупный ущерб — <strong>$1.38B+</strong>.</p>',
          trap: {
            en: 'Agent-based patching is PREFERRED for mobile devices; agentless scanning FAILS on roaming devices outside scanned network segments. Vendor patches must first pass evaluation/testing on a caching device before production rollout.',
            ru: 'Для мобильных устройств ЛУЧШЕ всего подходит agent-based патчинг; agentless не видит устройства вне корпоративных сегментов. Патчи вендоров сначала тестируются на caching device.'
          },
          hook: {
            en: 'Patching = Vaccinations: Agent-based (personal traveling doctor), Agentless (ward rounds missing anyone outside), Passive (listening for coughs in the hallway). Equifax = forgot one Struts server + expired cert = 76 days blind, 147M leaked.',
            ru: 'Патчинг как прививки: agent-based (личный врач), agentless (обход палат), passive (слушать кашель в коридоре). Кейс Equifax: не учли сервер Struts + просрочили сертификат мониторинга = 76 дней слепоты и 147 млн жертв.'
          }
        }
      ],
      quiz: [
        {
          qEn: 'Which four elements belong to a Network Profile, and what does an unexpected surge in client-to-client traffic indicate?',
          qRu: 'Какие четыре элемента входят в Network Profile и на что указывает резкий рост трафика клиент-клиент?',
          aEn: 'Session duration, total throughput, ports used, and critical asset address space. Increased client-to-client traffic typically indicates lateral spread of malware (such as worms) inside the network.',
          aRu: 'Session duration, total throughput, ports used и critical asset address space. Рост трафика между клиентами обычно указывает на горизонтальное распространение вредоносного ПО (lateral movement).'
        },
        {
          qEn: 'Compare CVE, CWE, NVD, and CPE, and name the maintaining organization for each.',
          qRu: 'Сравните CVE, CWE, NVD и CPE и назовите организации, которые их поддерживают.',
          aEn: 'MITRE maintains CVE (unique IDs for specific vulnerabilities) and CWE (categories of underlying software/hardware weaknesses). NIST maintains NVD (database adding CVSS scores and technical details to CVEs) and CPE (standardized naming for affected products/versions). FIRST maintains CVSS.',
          aRu: 'MITRE ведёт CVE (идентификаторы конкретных уязвимостей) и CWE (классы корневых ошибок). NIST ведёт NVD (база с оценками CVSS и деталями) и CPE (стандартизированные имена продуктов и версий). FIRST отвечает за CVSS.'
        },
        {
          qEn: 'What are the four metric groups in CVSS v4.0, and how did the Scope metric from CVSS v3.1 change in v4.0?',
          qRu: 'Назовите четыре группы метрик в CVSS v4.0 и объясните, как изменилась метрика Scope из CVSS v3.1.',
          aEn: 'The four groups in CVSS v4.0 are Base, Threat (replacing Temporal), Environmental, and Supplemental (non-scoring context). Scope was removed and replaced by separate impact metrics for the Vulnerable System (VC/VI/VA) and Subsequent Systems (SC/SI/SA), plus Attack Requirements (AT).',
          aRu: 'Четыре группы CVSS v4.0: Base, Threat (вместо Temporal), Environmental и Supplemental (не влияет на числовой балл). Метрика Scope заменена на раздельные оценки ущерба для уязвимой системы (VC/VI/VA) и последующих систем (SC/SI/SA), а также добавлена метрика Attack Requirements (AT).'
        },
        {
          qEn: 'Why is CVSS alone insufficient for vulnerability prioritization, and how do EPSS, CISA KEV, and asset context improve remediation SLAs?',
          qRu: 'Почему одного балла CVSS недостаточно для приоритизации и как EPSS, CISA KEV и контекст актива улучшают SLA?',
          aEn: 'CVSS only measures severity, and only ~5% of CVEs are ever exploited. Combining CVSS with EPSS (30-day exploitation probability), CISA KEV (confirmed active exploits, BOD 26-04), and asset exposure/criticality enables tiered SLAs such as 3 days for internet-facing KEV flaws and 15 days for Critical.',
          aRu: 'CVSS отражает только серьёзность, тогда как реально эксплуатируются лишь ~5% CVE. Связка CVSS + EPSS (вероятность эксплуатации за 30 дней) + CISA KEV (подтверждённые атаки, BOD 26-04) + контекст актива позволяет задать строгие SLA (3 дня для внешнего KEV, 15 дней для Critical).'
        },
        {
          qEn: 'How do NISTIR 8011 Vol. 2, Cisco Meraki Systems Manager, and Ansible differ from Puppet/Chef in securing enterprise endpoints and servers?',
          qRu: 'Какую роль играют NISTIR 8011 Vol. 2, Cisco Meraki Systems Manager и чем Ansible отличается от Puppet и Chef?',
          aEn: 'NISTIR 8011 Vol. 2 defines a continuous automated 5-step asset management cycle (discover actual state, define desired state, flag unauthorized assets, remediate/accept, repeat). Cisco Meraki Systems Manager is an MDM enforcing policies and remote wipe on untrusted mobile/BYOD endpoints. In configuration management, Ansible is agentless (YAML over SSH/WinRM push), whereas Puppet and Chef use agents (pull) with Ruby DSL/recipes.',
          aRu: 'NISTIR 8011 Vol. 2 описывает непрерывный 5-шаговый цикл учёта активов. Cisco Meraki Systems Manager — решение MDM для контроля и удалённого стирания мобильных/BYOD-устройств. В управлении конфигурациями Ansible работает без агентов (YAML push по SSH/WinRM), а Puppet и Chef используют агентов (pull) на базе Ruby.'
        },
        {
          qEn: 'What root failures caused the 2017 Equifax breach, and which patch management technique is preferred for roaming mobile laptops?',
          qRu: 'Какие системные ошибки привели к утечке Equifax в 2017 году и какая техника патчинга предпочтительна для мобильных устройств?',
          aEn: 'Equifax failed to patch a known n-day Apache Struts flaw (CVE-2017-5638) due to poor asset inventory/change control, and an expired TLS certificate blinded network inspection for 76 days (147M victims, $1.38B+ cost). Agent-based patching is preferred for mobile devices because agents report and update regardless of network location.',
          aRu: 'Equifax не закрыл известную n-day уязвимость Apache Struts (CVE-2017-5638) из-за пробелов в учёте активов, а просроченный TLS-сертификат на системе инспекции скрывал взлом 76 дней (147 млн жертв, ущерб $1.38B+). Для мобильных устройств предпочтителен agent-based патчинг.'
        }
      ]
    },

    // =========================================================================
    // M26 — RISK MANAGEMENT AND SECURITY CONTROLS
    // =========================================================================
    {
      id: 'm26',
      part: 'part5',
      code: 'M26',
      lectures: ['L5', 'L7', 'L12', 'L13'],
      titleEn: 'Risk Management and Security Controls',
      titleRu: 'Управление рисками и меры защиты (Security Controls)',
      summaryEn: 'Risk cannot be eliminated entirely—it must be measured, balanced against countermeasure cost, and managed to an acceptable level. This module covers core risk terminology, negligence vs due care vs due diligence, quantitative (SLE/ARO/ALE) and qualitative (risk matrix/heat map) assessment, the four risk treatment strategies and risk register, Business Impact Analysis (RPO/RTO/MTD) with BCP/DRP site tiers and the 3-2-1-1-0 backup rule, the 3×6 security control taxonomy including the distinction between Detective and Forensic controls, and STRIDE threat modeling.',
      summaryRu: 'Риск невозможно свести к нулю — его измеряют, сопоставляют со стоимостью защиты и снижают до приемлемого уровня. Модуль охватывает базовую терминологию, уровни negligence / due care / due diligence, количественный (SLE/ARO/ALE) и качественный (матрица рисков / heat map) анализ, четыре стратегии обработки риска и реестр рисков, BIA (RPO/RTO/MTD), BCP/DRP с резервными площадками и правилом 3-2-1-1-0, матрицу контролей 3×6 с различием Detective и Forensic контролей и моделирование угроз STRIDE.',
      tags: ['risk-management', 'due-care', 'due-diligence', 'sle', 'aro', 'ale', 'risk-matrix', 'risk-treatment', 'risk-register', 'bia', 'rpo', 'rto', 'mtd', 'bcp', 'drp', '3-2-1-1-0', 'controls', 'detective-vs-forensic', 'stride'],
      sections: [
        {
          id: 'm26-1',
          num: '26.1',
          titleEn: 'Core Risk Concepts, Risk Equation & Negligence vs Due Care vs Due Diligence',
          titleRu: 'Базовые понятия риска, формула и уровни Negligence / Due Care / Due Diligence',
          en: '<p>Risk management is the formal process of weighing the impact of a threat against the cost of controls to bring risk down to an <strong>acceptable level</strong>. A golden financial rule applies: <strong>a countermeasure must never cost more than the asset it protects</strong>.</p>' +
              '<ul>' +
              '<li><strong>Core Elements:</strong> An <strong>Asset</strong> is anything of value; a <strong>Vulnerability</strong> is a weakness; a <strong>Threat</strong> is the potential that a threat actor/event exploits a vulnerability via a <strong>Threat Vector</strong> (path); <strong>Impact</strong> is the resulting loss of assets or service disruption.</li>' +
              '<li><strong>Risk Equations:</strong> <code>Risk = Likelihood × Impact</code> (Lecture 12) and conceptually <code>Threat × Vulnerability × Impact</code>—if any factor is zero, risk is zero. Matching threats to vulnerabilities (<strong>T-V pairing</strong> per NIST SP 800-30) establishes the organization\'s <strong>inherent risk profile</strong> before controls.</li>' +
              '<li><strong>Three Risk Posture Levels (26.1.1):</strong> <strong>Negligence</strong> (no controls or actions → very high/catastrophic risk); <strong>Due Care</strong> (taking reasonable basic steps → lowers risk, though risk remains); <strong>Due Diligence</strong> (implementing comprehensive, ongoing layered controls and verifying them → brings risk to an <em>acceptable</em> level).</li>' +
              '</ul>',
          ru: '<p>Управление рисками — формальный процесс сопоставления ущерба от угрозы со стоимостью мер защиты для снижения риска до <strong>приемлемого уровня</strong>. Главный экономический принцип: <strong>контрмера не должна стоить дороже защищаемого актива</strong>.</p>' +
              '<ul>' +
              '<li><strong>Базовые элементы:</strong> <strong>Asset (актив)</strong> — всё ценное; <strong>Vulnerability (уязвимость)</strong> — слабое место; <strong>Threat (угроза)</strong> — вероятность эксплуатации слабости через <strong>Threat Vector</strong> (путь атаки); <strong>Impact (ущерб)</strong> — потери активов или простой сервисов.</li>' +
              '<li><strong>Формула риска:</strong> <code>Risk = Likelihood × Impact</code> (лекция 12) и <code>Threat × Vulnerability × Impact</code> — если любой множитель равен нулю, риска нет. Сопоставление угроз и уязвимостей (<strong>T-V pairing</strong> по NIST SP 800-30) формирует <strong>inherent risk profile</strong> до внедрения мер защиты.</li>' +
              '<li><strong>Три уровня отношения к риску (26.1.1):</strong> <strong>Negligence (халатность)</strong> — отсутствие контролей, высокий/катастрофический риск; <strong>Due Care</strong> — разумные базовые шаги снижают риск; <strong>Due Diligence</strong> — системные многоуровневые контроли и их регулярная проверка выводят риск на <em>приемлемый</em> уровень.</li>' +
              '</ul>',
          table: {
            captionEn: 'Risk Posture Levels: Negligence vs Due Care vs Due Diligence',
            captionRu: 'Уровни зрелости защиты: Negligence, Due Care и Due Diligence',
            headersEn: ['Behavior Level', 'Resulting Risk', 'Definition & Construction Site Analogy'],
            headersRu: ['Уровень поведения', 'Итоговый риск', 'Суть и аналогия со стройкой'],
            rows: [
              ['Negligence', 'High / Catastrophic', 'No actions or controls; walking under a crane with no sign or helmet'],
              ['Due Care', 'Lower Risk', 'Reasonable basic precautions; putting up a warning sign and helmets'],
              ['Due Diligence', 'Acceptable Risk', 'Comprehensive, verified controls; helmets + fences + cones + flagman']
            ]
          },
          trap: {
            en: 'Due CARE yields "lower risk"; Due DILIGENCE (with multiple verified controls) yields "acceptable risk." Risk can NEVER be reduced to zero.',
            ru: 'Due CARE даёт «сниженный риск» (lower risk), а Due DILIGENCE с комплексом проверенных контролей — «приемлемый риск» (acceptable risk). Полностью до нуля риск убрать нельзя.'
          }
        },
        {
          id: 'm26-2',
          num: '26.2',
          titleEn: 'Risk Management Process, Threat Sources & Risk Register',
          titleRu: 'Процесс управления рисками, источники угроз и реестр рисков (Risk Register)',
          en: '<p>Module 26 organizes the Risk Management Process into four continuous stages—closely aligned with ISO/IEC 27005:2022 &amp; ISO 27001:2022 (5 steps: Identify → Analyze → Evaluate → Treat → Monitor, Lecture 12):</p>' +
              '<ol>' +
              '<li><strong>Frame the Risk:</strong> Define scope, context, risk tolerance, and identify threats across processes, attacks, service disruptions, reputation, legal liability, and IP loss.</li>' +
              '<li><strong>Assess the Risk:</strong> Determine threat likelihood and impact using quantitative or qualitative methods.</li>' +
              '<li><strong>Respond to the Risk:</strong> Rank risks and select a treatment plan (Eliminate/Avoid, Mitigate/Reduce, Transfer/Share, Accept/Retain).</li>' +
              '<li><strong>Monitor the Risk:</strong> Continuously verify whether controls reduced risk as intended, watch accepted risks closely, and maintain a living <strong>Risk Register</strong> (software/database recording each risk, owner, inherent/residual score, control, and response strategy).</li>' +
              '</ol>' +
              '<p>Threat sources (internal or external) fall into four categories: <strong>Adversarial</strong> (hackers, APTs, insiders), <strong>Accidental</strong> (unintentional human errors, e.g., admin deleting a DB), <strong>Structural</strong> (hardware/software failures like a dead disk), and <strong>Environmental</strong> (natural or human-caused disasters like fires or floods).</p>',
          ru: '<p>Модуль 26 описывает процесс управления рисками в четырёх этапах, которые напрямую согласуются с 5 шагами ISO/IEC 27005:2022 / ISO 27001:2022 (идентификация → анализ → оценка → обработка → мониторинг, лекция 12):</p>' +
              '<ol>' +
              '<li><strong>Frame the Risk:</strong> определение контекста, допустимого риска (risk tolerance) и выявление угроз (потеря процессов, атаки, сбои, репутация, юридическая ответственность, утечка ИС).</li>' +
              '<li><strong>Assess the Risk:</strong> оценка вероятности и ущерба количественным или качественным методом.</li>' +
              '<li><strong>Respond to the Risk:</strong> ранжирование угроз и выбор стратегии ответа (исключить, снизить, передать, принять).</li>' +
              '<li><strong>Monitor the Risk:</strong> постоянный пересмотр эффективности контролей, контроль принятых рисков и ведение <strong>Risk Register (реестра рисков)</strong> с владельцами, оценками и планами.</li>' +
              '</ol>' +
              '<p>Источники угроз (внутренние и внешние) делятся на четыре типа: <strong>Adversarial</strong> (хакеры, APT, инсайдеры), <strong>Accidental</strong> (непреднамеренные ошибки персонала), <strong>Structural</strong> (отказы железа и ПО, например выход диска из строя) и <strong>Environmental</strong> (природные и техногенные катастрофы — пожары, наводнения).</p>',
          hook: {
            en: 'Process: Frame -> Assess -> Respond -> Monitor ("Find, Weigh, Act, Watch"). Threat sources = AASE ("Adversarial, Accidental, Structural, Environmental" — Hacker, Klutz, Hardware, Weather).',
            ru: 'Этапы: Frame → Assess → Respond → Monitor («Найди, Взвесь, Действуй, Следи»). Источники угроз AASE: Хакер, Растяпа, Железо, Погода.'
          }
        },
        {
          id: 'm26-3',
          num: '26.3',
          titleEn: 'Quantitative (SLE/ARO/ALE) vs Qualitative (3×3 & 4×5 Matrix) Risk Analysis',
          titleRu: 'Количественный (SLE/ARO/ALE) и качественный (матрицы 3×3 и 4×5) анализ риска',
          en: '<p>Risk assessment uses two complementary approaches:</p>' +
              '<ul>' +
              '<li><strong>Quantitative Analysis (Money &amp; Numbers):</strong> Calculates exact annual financial exposure using five terms: <strong>Asset Value (AV)</strong> (replacement cost or revenue value), <strong>Exposure Factor (EF)</strong> (subjective % of asset lost to a threat; total loss = 1.0 or 100%), <strong>Single Loss Expectancy (<code>SLE = AV × EF</code>)</strong> (cost of one incident), <strong>Annualized Rate of Occurrence (ARO)</strong> (frequency per year—<em>can exceed 100% / 1.0</em> if it happens multiple times annually), and <strong>Annualized Loss Expectancy (<code>ALE = SLE × ARO</code>)</strong>. Course example: $15,000 file server, total loss (EF = 1.0) → SLE = $15,000; ARO = 15% (0.15) → ALE = $2,250/year. Management should not spend more than the ALE reduction per year on a control.</li>' +
              '<li><strong>Qualitative Analysis (Scenarios &amp; Matrices):</strong> Ranks likelihood against impact using expert judgment and color-coded <strong>Risk Matrices / Heat Maps</strong>. Lecture 12 uses a compact <strong>3×3 matrix</strong> (Low/Medium/High × Low/Medium/High → scores 1–9), while Module 26 uses a <strong>4×5 matrix</strong> (Impact 1–4 × Likelihood 1–5: e.g., a <em>Likely [4]</em> server failure with <em>Marginal [2]</em> impact scores <code>4 × 2 = 8</code>, yellow zone).</li>' +
              '</ul>',
          ru: '<p>Оценка рисков проводится двумя взаимодополняющими способами:</p>' +
              '<ul>' +
              '<li><strong>Количественный анализ (в деньгах):</strong> опирается на пять величин: <strong>Asset Value (AV)</strong> (стоимость актива), <strong>Exposure Factor (EF)</strong> (субъективный % ущерба от одного события; полная потеря = 1.0), <strong>Single Loss Expectancy (<code>SLE = AV × EF</code>)</strong> (ущерб от одного инцидента), <strong>Annualized Rate of Occurrence (ARO)</strong> (частота в год — <em>может быть больше 100%</em>, если сбой бывает чаще раза в год) и <strong>Annualized Loss Expectancy (<code>ALE = SLE × ARO</code>)</strong>. Пример курса: сервер $15,000, полная потеря (EF = 1.0) → SLE = $15,000; ARO = 15% → ALE = $2,250/год. Защита экономически оправдана, только если её годовая стоимость не превышает снижение ALE.</li>' +
              '<li><strong>Качественный анализ (сценарии и шкалы):</strong> использует экспертные оценки и цветную <strong>матрицу рисков (risk heat map)</strong>. В лекции 12 применяется матрица <strong>3×3</strong> (Низкий/Средний/Высокий × Низкий/Средний/Высокий), а в модуле 26 — матрица <strong>4×5</strong> (Impact 1–4 × Likelihood 1–5: например, вероятный отказ сервера <em>Likely [4]</em> с умеренным ущербом <em>Marginal [2]</em> даёт <code>4 × 2 = 8</code> в жёлтой зоне).</li>' +
              '</ul>',
          code: {
            label: 'Quantitative Risk Formulas & Cost-Benefit Rule',
            content: 'SLE = Asset Value (AV) * Exposure Factor (EF)\n' +
                     'ALE = SLE * Annualized Rate of Occurrence (ARO)\n\n' +
                     'Course Example:\n' +
                     '  AV = $15,000, EF = 1.0 (100%), ARO = 0.15 (15%/yr)\n' +
                     '  SLE = $15,000 * 1.0  = $15,000 per incident\n' +
                     '  ALE = $15,000 * 0.15 = $2,250 per year\n\n' +
                     'Control Justification:\n' +
                     '  Net Benefit = (ALE_before - ALE_after) - Annual_Control_Cost\n' +
                     '  Justified only when Annual_Control_Cost <= (ALE_before - ALE_after)'
          },
          trap: {
            en: 'ARO CAN exceed 100% (1.0) if an event occurs multiple times per year (e.g., 3 phishing incidents/year -> ARO = 3.0). EF is subjective and capped at 1.0 (100%). Never confuse SLE (single event) with ALE (annualized).',
            ru: 'ARO МОЖЕТ превышать 100% (1.0), если событие случается несколько раз в год (например, 3 раза в год → ARO = 3.0). EF субъективен и ограничен 1.0 (100%). Не путайте SLE (одно событие) и ALE (за год).'
          },
          hook: {
            en: 'Quantitative = Accountant (counts dollars); Qualitative = Doctor (judges severity on a traffic-light heat map). S = Single (once), A = Annual (per year).',
            ru: 'Quantitative — бухгалтер (считает деньги); Qualitative — терапевт (оценивает по светофору heat map). SLE — один раз (Single), ALE — за год (Annual).'
          }
        },
        {
          id: 'm26-4',
          num: '26.4',
          titleEn: 'Four Risk Treatment Options, Residual Risk & Risk Register',
          titleRu: 'Четыре стратегии обработки риска (Treatment) и остаточный риск',
          en: '<p>Once risks are assessed, management selects one of four response strategies (note how Cisco M25, Cisco M26, and ISO 27005/L12 use parallel synonyms for the same four options):</p>' +
              '<ul>' +
              '<li><strong>Modify / Mitigate / Reduce:</strong> Implement technical, administrative, or physical controls (patching, MFA, firewalls, training) to lower likelihood and/or impact to an acceptable level.</li>' +
              '<li><strong>Avoid / Eliminate:</strong> Discontinue the risky business activity, feature, or data collection entirely because risk outweighs benefit (e.g., not storing raw card numbers).</li>' +
              '<li><strong>Share / Transfer:</strong> Shift part of the financial or operational consequence to a third party—such as buying cyber insurance or outsourcing monitoring to an MSSP / SECaaS CSIRT (legal accountability often remains).</li>' +
              '<li><strong>Retain / Accept:</strong> Formally acknowledge and accept the risk when impact is low, controls cost more than the ALE, or the risk is too dramatic to mitigate practically. Accepted risks must be documented in the Risk Register and monitored continuously.</li>' +
              '</ul>' +
              '<p><strong>Residual Risk</strong> is the risk remaining <em>after</em> security controls have been applied (<code>Inherent Risk − Controls = Residual Risk</code>); management must sign off that residual risk falls within organizational risk appetite.</p>',
          ru: '<p>После оценки риска руководство выбирает одну из четырёх стратегий обработки (обратите внимание на синонимы в модулях M25, M26 и стандарте ISO/лекции 12):</p>' +
              '<ul>' +
              '<li><strong>Modify / Mitigate / Reduce (Снижение / Модификация):</strong> внедрение контролей (патчи, MFA, файрвол, обучение) для уменьшения вероятности или ущерба до приемлемого уровня.</li>' +
              '<li><strong>Avoid / Eliminate (Избежание / Исключение):</strong> полный отказ от рискованной деятельности или хранения опасных данных (например, отказ от хранения номеров карт).</li>' +
              '<li><strong>Share / Transfer (Передача / Разделение):</strong> переложение части финансовых или операционных последствий на третью сторону — киберстраховка или аутсорсинг SOC/MSSP (юридическая ответственность при этом часто остаётся).</li>' +
              '<li><strong>Retain / Accept (Принятие / Удержание):</strong> осознанное принятие риска, когда ущерб мал, защита дороже ALE или риск невозможно снизить. Принятый риск обязательно фиксируется в Risk Register и мониторится.</li>' +
              '</ul>' +
              '<p><strong>Residual Risk (остаточный риск)</strong> — риск, остающийся <em>после</em> внедрения мер защиты (<code>Исходный риск − Контроли = Остаточный риск</code>); он должен укладываться в риск-аппетит организации.</p>',
          table: {
            captionEn: 'Risk Treatment Terminology Across M25, M26 & ISO/L12',
            captionRu: 'Соответствие терминов обработки риска в M25, M26 и ISO (L12)',
            headersEn: ['ISO / L12 Term', 'M25 Term', 'M26 Term', 'Practical Example'],
            headersRu: ['Термин ISO / L12', 'Термин M25', 'Термин M26', 'Практический пример'],
            rows: [
              ['Modify', 'Reduction', 'Mitigate', 'Patching servers, enforcing FIDO2 MFA, deploying WAF'],
              ['Avoid', 'Avoidance', 'Eliminate', 'Shutting down legacy service or not collecting PII'],
              ['Share', 'Sharing', 'Transfer', 'Purchasing cyber insurance or hiring an MSSP'],
              ['Retain', 'Retention', 'Accept', 'Accepting minor risk when control cost exceeds ALE']
            ]
          },
          trap: {
            en: 'Buying cyber insurance or outsourcing SOC is ALWAYS Share/Transfer (NOT Mitigate/Reduce). Residual risk is what remains AFTER controls, whereas inherent risk is BEFORE controls.',
            ru: 'Покупка киберстраховки и аутсорсинг SOC — это ВСЕГДА Share/Transfer (передача риска), а не снижение. Residual risk — риск ПОСЛЕ внедрения контролей, Inherent risk — ДО контролей.'
          },
          hook: {
            en: 'Car analogy: Sell the car (Avoid/Eliminate), wear seatbelt & airbags (Modify/Mitigate), buy insurance (Share/Transfer), ignore a tiny bumper scratch (Retain/Accept).',
            ru: 'Аналогия с машиной: продать авто (Avoid), пристегнуться и поставить подушки (Mitigate), купить страховку (Transfer), не красить мелкую царапину (Accept).'
          }
        },
        {
          id: 'm26-5',
          num: '26.5',
          titleEn: 'Business Impact Analysis (BIA: RPO, RTO, MTD), BCP/DRP, Recovery Sites & 3-2-1-1-0',
          titleRu: 'Анализ влияния на бизнес (BIA: RPO, RTO, MTD), BCP/DRP, площадки и правило 3-2-1-1-0',
          en: '<p>Resilience planning prepares organizations for structural, environmental, or cyber disasters. A <strong>Business Continuity Plan (BCP)</strong> is broader than a <strong>Disaster Recovery Plan (DRP)</strong>: DRP restores IT systems, while BCP keeps core business processes running (even by relocating staff/operations elsewhere while the primary site is rebuilt). Every BCP begins with a <strong>Business Impact Analysis (BIA)</strong> defining critical recovery targets (M27.5 &amp; L13):</p>' +
              '<ul>' +
              '<li><strong>RPO (Recovery Point Objective):</strong> Maximum tolerable <em>data loss measured in time</em>—determines backup/replication frequency (Note: M27\'s slide page mistakenly puts an MTTF-style asset lifespan definition under RPO; always know RPO = max tolerable data loss!).</li>' +
              '<li><strong>RTO (Recovery Time Objective):</strong> Maximum tolerable <em>downtime</em> to restore a system or process after disruption.</li>' +
              '<li><strong>MTD (Maximum Tolerable Downtime):</strong> Absolute time limit beyond which outage causes irreversible business or regulatory harm. Golden rule (L13): <strong><code>RTO &lt; MTD</code></strong>.</li>' +
              '<li><strong>MTTR &amp; MTBF:</strong> Mean Time To Repair vs Mean Time Between Failures.</li>' +
              '</ul>' +
              '<p>Organizations choose recovery sites by cost vs speed: <strong>Hot site</strong> (fully equipped, live synced data, minutes–hours), <strong>Warm site</strong> (hardware/network ready, backups loaded in days), and <strong>Cold site</strong> (empty space with power/cooling, weeks to equip). Plans are validated across four progressive test levels (L13/M27): <em>Checklist review → Tabletop discussion → Simulation/Functional test → Full interruption / Operational exercise</em>. Backups follow the <strong>3-2-1-1-0 Rule</strong> (L13): <strong>3</strong> copies of data, on <strong>2</strong> different media types, <strong>1</strong> offsite copy, <strong>1</strong> offline/air-gapped/immutable copy (against ransomware), and <strong>0</strong> errors on regular restore tests.</p>',
          ru: '<p>Планирование устойчивости готовит бизнес к сбоям, катастрофам и шифровальщикам. <strong>BCP (Business Continuity Plan)</strong> шире, чем <strong>DRP (Disaster Recovery Plan)</strong>: DRP восстанавливает ИТ-инфраструктуру, а BCP обеспечивает продолжение критичных бизнес-процессов (включая перенос работы на другую площадку). BCP начинается с <strong>BIA (Business Impact Analysis)</strong> и метрик восстановления (M27.5 и лекция 13):</p>' +
              '<ul>' +
              '<li><strong>RPO (Recovery Point Objective):</strong> максимально допустимая <em>потеря данных во времени</em> — задаёт частоту бэкапов (внимание: на одной из страниц M27 под RPO ошибочно указано определение MTTF; корректно RPO = допустимая потеря данных).</li>' +
              '<li><strong>RTO (Recovery Time Objective):</strong> максимально допустимое <em>время простоя</em> до восстановления работы системы.</li>' +
              '<li><strong>MTD (Maximum Tolerable Downtime):</strong> предельно допустимое время простоя, после которого бизнес несёт необратимый ущерб. Обязательное правило (L13): <strong><code>RTO &lt; MTD</code></strong>.</li>' +
              '<li><strong>MTTR и MTBF:</strong> среднее время ремонта и среднее время наработки на отказ.</li>' +
              '</ul>' +
              '<p>Резервные площадки: <strong>Hot site</strong> (всё оборудование и данные готовы, запуск за минуты–часы), <strong>Warm site</strong> (часть железа и каналы есть, восстановление за дни), <strong>Cold site</strong> (только помещение с электричеством/охлаждением, недели). Планы тестируют на 4 уровнях: <em>Checklist → Tabletop (обсуждение) → Simulation/Functional → Full interruption / Operational</em>. Надёжные бэкапы строятся по правилу <strong>3-2-1-1-0</strong> (лекция 13): <strong>3</strong> копии, <strong>2</strong> разных носителя, <strong>1</strong> копия вне площадки (offsite), <strong>1</strong> автономная/неизменяемая копия (air-gapped/immutable против ransomware) и <strong>0</strong> ошибок при тестовом восстановлении.</p>',
          table: {
            captionEn: 'BIA Recovery Metrics & Alternate Recovery Sites',
            captionRu: 'Метрики BIA и типы резервных площадок',
            headersEn: ['Metric / Site', 'Definition / Readiness', 'Key Rule / Recovery Speed'],
            headersRu: ['Метрика / Площадка', 'Определение / Готовность', 'Ключевое правило / Скорость'],
            rows: [
              ['RPO', 'Max tolerable data loss (backup age)', 'Requires backup interval <= RPO'],
              ['RTO', 'Max tolerable downtime after outage', 'Must satisfy RTO < MTD'],
              ['MTD', 'Hard outage limit before existential harm', 'Sets outer ceiling for RTO + workarounds'],
              ['Hot Site', 'Full live hardware, software & synced data', 'Minutes to hours (highest cost)'],
              ['Warm Site', 'Partial equipment & connectivity; needs backup restore', 'Days (balanced cost/speed)'],
              ['Cold Site', 'Empty shell with power, HVAC, floor space only', 'Weeks (lowest cost)']
            ]
          },
          trap: {
            en: 'RPO = data loss (backup frequency); RTO = downtime (recovery speed); RTO MUST be less than MTD. Tabletop exercises do NOT invoke systems (discussion only), whereas Operational / Full-interruption tests actually cut over or interrupt services.',
            ru: 'RPO — потеря данных (частота бэкапов); RTO — время простоя (скорость восстановления); всегда должно выполняться RTO < MTD. Tabletop-учения ничего не запускают (только обсуждение за столом), а Operational прерывают реальные сервисы.'
          },
          hook: {
            en: 'RPO = "how much recent work you can afford to Forget"; RTO = "how long you can afford to Stay Down"; 3-2-1-1-0 = 3 copies, 2 media, 1 offsite, 1 immutable/offline, 0 restore errors.',
            ru: 'RPO — «сколько работы не жалко забыть»; RTO — «сколько можно лежать без сознания». Правило 3-2-1-1-0: 3 копии, 2 носителя, 1 за пределами офиса, 1 офлайн/неизменяемая, 0 ошибок проверки.'
          }
        },
        {
          id: 'm26-6',
          num: '26.6',
          titleEn: 'Security Controls Taxonomy (3×6 Matrix) & Detective vs. Forensic Controls',
          titleRu: 'Классификация мер защиты (матрица 3×6): Detective против Forensic контролей',
          en: '<p>Security controls are classified along two axes—<strong>Category (Nature)</strong> and <strong>Function (Purpose)</strong>—so every safeguard carries both a category and a function (e.g., a firewall blocking a port is <em>Technical + Preventive</em>):</p>' +
              '<ul>' +
              '<li><strong>3 Categories:</strong> <strong>Administrative</strong> (policies, procedures, training, background checks—governing human behavior), <strong>Technical / Logical</strong> (hardware/software—firewalls, encryption, MFA, IDS, AV), and <strong>Physical</strong> (fences, locks, mantraps, guards, cameras—physically separating threats from assets).</li>' +
              '<li><strong>6 Functional Types (26.3.2):</strong> <strong>Preventive</strong> (blocks unauthorized actions before they occur: user privileges, firewall, VPN encryption), <strong>Deterrent</strong> (discourages attackers psychologically, cannot physically stop them: warning signs, login banners, visible cameras), <strong>Detective</strong> (discovers breaches during/after occurrence: IDS, motion sensors, server-room cameras, AV detection, logs), <strong>Corrective</strong> (restores CIA after threat: AV quarantine/removal, mantraps, policies), <strong>Recovery</strong> (advanced restoration of resources/capabilities: cloud backups, RAID, server clustering, database shadowing), and <strong>Compensative / Compensating</strong> (substitutes for or bolsters an infeasible control—e.g., barking motion spotlight when no guard dog is available, or WAF/MFA when a legacy app cannot be patched immediately).</li>' +
              '</ul>' +
              '<p><strong>Detective vs. Forensic Controls (Lecture 13 Distinction):</strong> Although both operate around and after an incident, their goals differ sharply. <strong>Detective controls</strong> focus on <em>real-time or near-real-time alerting and visibility</em> so responders notice an active breach quickly (SIEM alerts, IDS signatures, FIM notifications, motion sensors). <strong>Forensic / Investigative controls</strong> focus on <em>tamper-evident evidence preservation, post-mortem timeline reconstruction, attribution, and legal admissibility</em> after an incident has occurred (WORM/cryptographically signed audit trails, full packet captures <code>pcap</code>, hardware write-blocked disk clones, volatile RAM dumps, and chain-of-custody logs).</p>',
          ru: '<p>Меры защиты (Security Controls) классифицируются по двум осям — <strong>категория (природа)</strong> и <strong>функция (назначение)</strong>; каждый контроль обладает обоими свойствами (например, файрвол — <em>Technical + Preventive</em>):</p>' +
              '<ul>' +
              '<li><strong>3 категории:</strong> <strong>Administrative</strong> (политики, обучение, проверки при найме), <strong>Technical / Logical</strong> (железо и ПО: файрволы, шифрование, MFA, IDS) и <strong>Physical</strong> (заборы, замки, шлюзы mantrap, охрана, камеры).</li>' +
              '<li><strong>6 функциональных типов (26.3.2):</strong> <strong>Preventive</strong> (не допускает атаку: права доступа, файрвол, VPN), <strong>Deterrent</strong> (отпугивает, но не останавливает силой: баннеры, таблички, видимые камеры), <strong>Detective</strong> (обнаруживает факт нарушения: IDS, датчики движения, камеры в серверной, антивирус), <strong>Corrective</strong> (возвращает систему в состояние CIA: удаление вируса, откат настроек), <strong>Recovery</strong> (глубокое восстановление сервисов: облачные бэкапы, кластеры, теневые копии БД) и <strong>Compensative</strong> (заменяет невозможный контроль: прожектор с лаем вместо собаки, или WAF/MFA для непатчащегося старого ПО).</li>' +
              '</ul>' +
              '<p><strong>Различие между Detective и Forensic контролями (лекция 13):</strong> хотя оба работают в момент и после инцидента, их задачи разные. <strong>Detective-контроли</strong> обеспечивают <em>оперативное обнаружение и тревогу (alerting)</em> для быстрого реагирования (алерты SIEM, сигнатуры IDS, датчики движения). <strong>Forensic-контроли (криминалистические)</strong> обеспечивают <em>неизменяемое сохранение улик, реконструкцию хронологии, атрибуцию и юридическую допустимость</em> для расследования и суда (подписанные/WORM-логи, полные <code>pcap</code>, побитовые образы через write blocker, дампы RAM и журналы chain of custody).</p>',
          table: {
            captionEn: 'Detective vs Forensic Controls Comparison (M26 / L13)',
            captionRu: 'Сравнение Detective и Forensic контролей (M26 / лекция 13)',
            headersEn: ['Dimension', 'Detective Controls', 'Forensic / Investigative Controls'],
            headersRu: ['Критерий', 'Detective-контроли', 'Forensic-контроли'],
            rows: [
              ['Primary Goal', 'Identify & alert on ongoing/recent incidents fast', 'Preserve tamper-proof evidence & reconstruct root cause'],
              ['Timing', 'During or immediately after occurrence', 'Post-incident investigation & legal/regulatory inquiry'],
              ['Typical Artifacts', 'IDS/SIEM alerts, AV detections, server-room CCTV, FIM alerts', 'WORM/signed logs, full pcap, RAM dumps, write-blocked disk images'],
              ['Key Requirement', 'Low false negatives, low MTTD', 'Hash integrity (SHA-256) & documented Chain of Custody']
            ]
          },
          trap: {
            en: 'Deterrent controls (warning banners, signs) CANNOT stop an attacker completely—Preventive controls block them. Detective controls alert on breaches, whereas Forensic controls preserve unaltered, court-admissible evidence. In Activity 26.3.4: privileges, policy, VPN = Preventive; server-room cameras and AV = Detective; cloud backups = Recovery.',
            ru: 'Deterrent-контроли (баннеры, таблички) только отпугивают, а Preventive останавливают атаку. Detective сигнализируют о нарушении, а Forensic сохраняют неизменяемые улики для расследования и суда. В задании 26.3.4: права, политика, VPN = Preventive; камеры в серверной и антивирус = Detective; облачные бэкапы = Recovery.'
          },
          hook: {
            en: 'House controls: Lock (Preventive), Beware-of-Dog sign (Deterrent), Burglar Alarm (Detective), Police Crime-Scene Tape & Fingerprint Kit (Forensic), New window glass (Corrective), Insurance/Backups (Recovery), Barking spotlight with no dog (Compensative).',
            ru: 'На примере дома: замок (Preventive), табличка «Злая собака» (Deterrent), сигнализация (Detective), чемодан эксперта-криминалиста (Forensic), новое стекло (Corrective), бэкапы/страховка (Recovery), датчик с лаем без собаки (Compensative).'
          }
        },
        {
          id: 'm26-7',
          num: '26.7',
          titleEn: 'STRIDE Threat Modeling & Defense-in-Depth Control Mapping',
          titleRu: 'Моделирование угроз STRIDE и подбор мер защиты (Defense-in-Depth)',
          en: '<p><strong>STRIDE Threat Modeling (Lecture 13)</strong> is a structured secure-design methodology used before code or infrastructure ships to systematically enumerate what can go wrong, which security property each threat violates, and which preventive, detective, and forensic controls mitigate it:</p>' +
              '<ul>' +
              '<li><strong>S — Spoofing:</strong> Impersonating another user, host, or process (violates <em>Authentication</em>) → mitigate with FIDO2/MFA, mutual TLS, strong IAM.</li>' +
              '<li><strong>T — Tampering:</strong> Maliciously modifying data in transit, at rest, or in code (violates <em>Integrity</em>) → mitigate with AEAD/HMAC, code signing, Tripwire FIM, input validation.</li>' +
              '<li><strong>R — Repudiation:</strong> Denying having performed an action due to weak auditability (violates <em>Non-repudiation</em>) → mitigate with digital signatures (EDS), centralized immutable SIEM logging, timestamps.</li>' +
              '<li><strong>I — Information Disclosure:</strong> Exposing data to unauthorized actors (violates <em>Confidentiality</em>) → mitigate with AES-256 at rest, TLS 1.3 in transit, DLP, strict RBAC.</li>' +
              '<li><strong>D — Denial of Service:</strong> Exhausting compute, bandwidth, or state resources (violates <em>Availability</em>) → mitigate with rate limiting, CDN/DDoS scrubbing, auto-scaling, 3-2-1-1-0 backups.</li>' +
              '<li><strong>E — Elevation of Privilege:</strong> Gaining unauthorized admin/root capabilities (violates <em>Authorization</em>) → mitigate with least privilege, RBAC/ABAC, sandboxing, patch management.</li>' +
              '</ul>',
          ru: '<p><strong>Моделирование угроз STRIDE (лекция 13)</strong> — методика системного анализа угроз ещё на этапе проектирования архитектуры, позволяющая связать каждую категорию атак с нарушаемым свойством безопасности и конкретными контролями:</p>' +
              '<ul>' +
              '<li><strong>S — Spoofing (Подмена):</strong> выдача себя за другого пользователя или узел (нарушает <em>аутентификацию</em>) → FIDO2/MFA, взаимный TLS, строгий IAM.</li>' +
              '<li><strong>T — Tampering (Модификация):</strong> несанкционированное изменение данных или кода (нарушает <em>целостность</em>) → AEAD/HMAC, цифровые подписи, контроль целостности файлов (FIM).</li>' +
              '<li><strong>R — Repudiation (Отказ от авторства):</strong> отрицание совершённого действия (нарушает <em>неотказуемость</em>) → ЭЦП, централизованные неизменяемые логи SIEM.</li>' +
              '<li><strong>I — Information Disclosure (Раскрытие информации):</strong> утечка данных (нарушает <em>конфиденциальность</em>) → AES-256, TLS 1.3, DLP, RBAC.</li>' +
              '<li><strong>D — Denial of Service (Отказ в обслуживании):</strong> исчерпание ресурсов/каналов (нарушает <em>доступность</em>) → rate limiting, CDN/анти-DDoS, резервирование, бэкапы 3-2-1-1-0.</li>' +
              '<li><strong>E — Elevation of Privilege (Повышение привилегий):</strong> захват прав администратора (нарушает <em>авторизацию</em>) → принцип наименьших привилегий, RBAC/ABAC, песочницы, патчинг.</li>' +
              '</ul>',
          table: {
            captionEn: 'STRIDE Threat Model & Functional Control Mapping',
            captionRu: 'Матрица угроз STRIDE и соответствующие меры защиты',
            headersEn: ['STRIDE Threat', 'Violated Security Property', 'Primary Security Controls'],
            headersRu: ['Угроза STRIDE', 'Нарушаемое свойство', 'Основные меры защиты'],
            rows: [
              ['Spoofing', 'Authentication', 'FIDO2/MFA, TLS certificates, strong IAM'],
              ['Tampering', 'Integrity', 'HMAC/AEAD, digital signatures, file integrity (Tripwire)'],
              ['Repudiation', 'Non-repudiation', 'Signed audit logs, SIEM retention, EDS'],
              ['Information Disclosure', 'Confidentiality', 'AES-256 at rest, TLS 1.3 in transit, DLP, RBAC'],
              ['Denial of Service', 'Availability', 'Redundancy, rate limiting, CDN/DDoS scrubbing, backups'],
              ['Elevation of Privilege', 'Authorization', 'Least privilege, RBAC/ABAC, input validation, sandboxing']
            ]
          },
          trap: {
            en: 'Spoofing violates AUTHENTICATION, whereas Elevation of Privilege violates AUTHORIZATION. Repudiation specifically breaks NON-REPUDIATION (solved by signed logs/EDS, not encryption alone).',
            ru: 'Spoofing нарушает АУТЕНТИФИКАЦИЮ, а Elevation of Privilege — АВТОРИЗАЦИЮ. Repudiation нарушает НЕОТКАЗУЕМОСТЬ (лечится подписанными логами и ЭЦП, а не просто шифрованием).'
          }
        }
      ],
      quiz: [
        {
          qEn: 'A file server has an Asset Value of $40,000, a threat causes a 25% loss (EF = 0.25), and it occurs twice a year (ARO = 200%). Calculate SLE, ALE, and decide whether a $15,000/yr control that cuts ARO to 0.5 is cost-effective.',
          qRu: 'Сервер стоит $40,000 (AV), угроза уничтожает 25% стоимости (EF = 0.25) и случается дважды в год (ARO = 200%). Рассчитайте SLE, ALE и определите, окупается ли защита за $15,000/год, снижающая ARO до 0.5.',
          aEn: 'SLE = $40,000 × 0.25 = $10,000. Initial ALE = $10,000 × 2.0 = $20,000/yr. New ALE = $10,000 × 0.5 = $5,000/yr. Risk reduction = $15,000/yr, which equals the $15,000/yr control cost (break-even; net benefit $0).',
          aRu: 'SLE = $40,000 × 0.25 = $10,000. Исходный ALE = $10,000 × 2.0 = $20,000/год. Новый ALE = $10,000 × 0.5 = $5,000/год. Снижение ущерба = $15,000/год, что ровно равно стоимости защиты (точка безубыточности).'
        },
        {
          qEn: 'Contrast Negligence, Due Care, and Due Diligence in terms of resulting risk level.',
          qRu: 'Чем различаются Negligence, Due Care и Due Diligence с точки зрения итогового уровня риска?',
          aEn: 'Negligence takes no controls and leaves very high/catastrophic risk; Due Care takes reasonable steps to achieve lower risk; Due Diligence implements multiple verified controls to reach an acceptable risk level.',
          aRu: 'Negligence (бездействие) оставляет высокий/катастрофический риск; Due Care (разумная забота) снижает риск; Due Diligence (должная осмотрительность с комплексом проверяемых контролей) доводит риск до приемлемого уровня.'
        },
        {
          qEn: 'Explain the relationship between RPO, RTO, and MTD, and state the 3-2-1-1-0 backup rule.',
          qRu: 'Объясните связь между RPO, RTO и MTD и сформулируйте правило резервного копирования 3-2-1-1-0.',
          aEn: 'RPO is the maximum tolerable data loss measured in time (backup frequency), RTO is the maximum tolerable downtime to restore systems, and MTD is the hard outage ceiling before irreversible harm (RTO must be < MTD). 3-2-1-1-0 means 3 copies, 2 media types, 1 offsite, 1 offline/immutable, and 0 restore test errors.',
          aRu: 'RPO — допустимая потеря данных во времени (частота бэкапов), RTO — допустимое время простоя, MTD — предельно допустимый простой до необратимого ущерба (всегда RTO < MTD). 3-2-1-1-0: 3 копии, 2 типа носителей, 1 копия вне офиса, 1 офлайн/неизменяемая копия и 0 ошибок при проверке восстановления.'
        },
        {
          qEn: 'Classify each safeguard by category and function: (a) a login warning banner, (b) a cloud backup regime, (c) a firewall blocking Telnet, (d) server-room CCTV cameras, (e) deploying a WAF in front of an unpatchable legacy app.',
          qRu: 'Определите категорию и функцию каждой меры: (а) предупреждающий баннер при входе, (б) облачные бэкапы, (в) файрвол, блокирующий Telnet, (г) камеры в серверной, (д) установка WAF перед старым приложением без патчей.',
          aEn: '(a) Administrative/Technical + Deterrent; (b) Technical + Recovery; (c) Technical + Preventive; (d) Physical + Detective; (e) Technical + Compensating (Compensative).',
          aRu: '(а) Административный/Технический + Deterrent; (б) Технический + Recovery; (в) Технический + Preventive; (г) Физический + Detective; (д) Технический + Compensating (компенсирующий).'
        },
        {
          qEn: 'How do Detective controls differ from Forensic / Investigative controls in purpose, timing, and technical artifacts?',
          qRu: 'Чем отличаются Detective-контроли от Forensic-контролей по цели, моменту действия и артефактам?',
          aEn: 'Detective controls aim to spot ongoing or recent breaches quickly via real-time alerts (IDS, SIEM rules, AV alerts, motion sensors) to lower MTTD. Forensic controls aim to preserve tamper-proof, court-admissible evidence and reconstruct root cause after an incident (WORM/signed logs, full pcap, live RAM dumps, write-blocked disk images, chain-of-custody records).',
          aRu: 'Detective-контроли предназначены для быстрого выявления и оповещения об атаке (алерты IDS, SIEM, антивирус, датчики движения) для снижения MTTD. Forensic-контроли обеспечивают неизменяемую сохранность улик и реконструкцию причин для расследования и суда (подписанные/WORM-логи, полные pcap, дампы RAM, посекторные образы через write blocker и chain of custody).'
        },
        {
          qEn: 'In STRIDE threat modeling, which security properties are violated by Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, and Elevation of Privilege?',
          qRu: 'Какие свойства безопасности нарушает каждая из шести угроз модели STRIDE?',
          aEn: 'Spoofing -> Authentication; Tampering -> Integrity; Repudiation -> Non-repudiation; Information Disclosure -> Confidentiality; Denial of Service -> Availability; Elevation of Privilege -> Authorization.',
          aRu: 'Spoofing → аутентификация; Tampering → целостность; Repudiation → неотказуемость; Information Disclosure → конфиденциальность; Denial of Service → доступность; Elevation of Privilege → авторизация.'
        }
      ]
    },

    // =========================================================================
    // M27 — DIGITAL FORENSICS AND INCIDENT ANALYSIS AND RESPONSE
    // =========================================================================
    {
      id: 'm27',
      part: 'part5',
      code: 'M27',
      lectures: ['L2', 'L3', 'L6', 'L7', 'L12'],
      titleEn: 'Digital Forensics and Incident Analysis and Response',
      titleRu: 'Цифровая криминалистика, анализ и реагирование на инциденты',
      summaryEn: 'When prevention fails, defenders must preserve volatile evidence cleanly, map adversary behavior, contain threats without triggering destructive payloads, and restore operations. This module covers digital forensics (NIST SP 800-86, RFC 3227 Order of Volatility, live RAM vs static disk acquisition, logical vs physical mobile extraction, chain of custody, evidence types), the 7-stage Cyber Kill Chain, the 4-vertex Diamond Model, NIST SP 800-61 Rev.2/Rev.3 and SANS PICERL incident response lifecycles, the VERIS incident reporting schema (4 A\'s), CSIRT/KZ-CERT/NCC IS governance, MTTD/MTTR KPIs, and the Maersk NotPetya and Uber 2016 case studies.',
      summaryRu: 'Когда превентивная защита пройдена, команда должна корректно извлечь летучие улики, восстановить цепочку атаки, сдержать угрозу и восстановить работу бизнеса. Модуль охватывает цифровую криминалистику (NIST SP 800-86, порядок летучести RFC 3227, Live RAM против Static disk, логическое и физическое извлечение с мобильных устройств, chain of custody, типы улик), 7 шагов Cyber Kill Chain, модель Diamond, циклы реагирования NIST SP 800-61 Rev.2/Rev.3 и SANS PICERL, схему отчётности VERIS (4 A), взаимодействие с CSIRT/KZ-CERT/НКЦИБ, метрики MTTD/MTTR и кейсы Maersk NotPetya и Uber (2016).',
      tags: ['forensics', 'rfc-3227', 'volatility', 'chain-of-custody', 'live-acquisition', 'mobile-forensics', 'kill-chain', 'diamond-model', 'nist-800-61', 'sans-picerl', 'veris', 'csirt', 'kz-cert', 'ncc-is', 'maersk', 'uber', 'mttd', 'mttr'],
      sections: [
        {
          id: 'm27-1',
          num: '27.1',
          titleEn: 'Digital Forensics Process (NIST SP 800-86) & Order of Volatility (RFC 3227)',
          titleRu: 'Процесс цифровой криминалистики (NIST SP 800-86) и порядок летучести (RFC 3227)',
          en: '<p><strong>Digital forensics</strong> is the recovery and investigation of digital evidence (IOCs across disks, volatile RAM, pcaps, and logs) for incident analysis, attribution, and legal proceedings. Lecture 12 distinguishes three levels of events: an <strong>Event</strong> (observable occurrence), an <strong>Incident</strong> (event compromising CIA or policies—ISO 27000), and a <strong>Personal Data Breach</strong> (accidental or unlawful destruction, loss, alteration, or unauthorized disclosure of personal data—GDPR Art. 4(12), RK Law 94-V). Investigations may be <em>private</em> (internal policy breach) or <em>public</em> (involving law enforcement); destroying evidence during a regulatory inquiry can incur criminal penalties.</p>' +
              '<p><strong>NIST SP 800-86</strong> defines a four-phase forensic workflow turning <em>Media → Data → Information → Evidence</em>: <strong>Collection</strong> (identify and acquire without altering) → <strong>Examination</strong> (extract, decompress, decrypt relevant data) → <strong>Analysis</strong> (correlate sources, timelines, people, events) → <strong>Reporting</strong> (impartial report with alternative explanations, limitations, and recommendations).</p>' +
              '<p>Because RAM disappears on power-off and routine processes overwrite memory, <strong>IETF RFC 3227</strong> mandates collecting evidence from <strong>most volatile to least volatile</strong>: (1) CPU registers and caches → (2) routing tables, ARP cache, process table, kernel statistics, RAM → (3) temporary file systems → (4) non-volatile fixed/removable media → (5) remote logging and monitoring data → (6) physical interconnections and topologies → (7) archival media and backups.</p>',
          ru: '<p><strong>Цифровая криминалистика (Digital Forensics)</strong> — восстановление и исследование цифровых данных (IOC на дисках, в RAM, pcap и логах) для расследования и атрибуции. Лекция 12 чётко различает: <strong>Событие (Event)</strong> — наблюдаемое явление в системе; <strong>Инцидент (Incident)</strong> — событие, нарушающее CIA или политики (ISO 27000); <strong>Утечка ПДн (Personal Data Breach)</strong> — случайное или незаконное уничтожение, утрата, изменение или раскрытие ПДн (GDPR ст. 4(12), Закон РК 94-V). Расследования бывают <em>частными</em> (внутреннее нарушение) и <em>публичными</em> (с участием полиции); уничтожение улик грозит уголовной ответственностью.</p>' +
              '<p>Стандарт <strong>NIST SP 800-86</strong> задаёт 4 фазы превращения <em>Носителя → Данных → Информации → Доказательств</em>: <strong>Collection</strong> (сбор без повреждений) → <strong>Examination</strong> (извлечение, расшифровка, фильтрация) → <strong>Analysis</strong> (корреляция источников и восстановление хронологии) → <strong>Reporting</strong> (беспристрастный отчёт с ограничениями и альтернативными версиями).</p>' +
              '<p>Поскольку содержимое ОЗУ исчезает при выключении питания, <strong>IETF RFC 3227</strong> требует собирать улики <strong>от самых изменчивых к самым стабильным</strong>: (1) регистры и кэши CPU → (2) таблицы маршрутизации, ARP-кэш, процессы, статистика ядра, RAM → (3) временные ФС → (4) диски и флешки → (5) удалённые логи → (6) физическая топология → (7) архивные ленты и бэкапы.</p>',
          table: {
            captionEn: 'IETF RFC 3227 Order of Volatility & NIST SP 800-86 Phases',
            captionRu: 'Порядок сбора улик по RFC 3227 и фазы NIST SP 800-86',
            headersEn: ['RFC 3227 Priority', 'Evidence Source', 'Why This Order?'],
            headersRu: ['Приоритет RFC 3227', 'Источник улик', 'Причина приоритета'],
            rows: [
              ['1 (Most volatile)', 'Memory registers, CPU caches', 'Change within nanoseconds'],
              ['2', 'Routing table, ARP cache, process table, kernel stats, RAM', 'Lost immediately on power-off; overwritten by OS'],
              ['3', 'Temporary file systems (swap, /tmp)', 'Cleared on system reboot'],
              ['4', 'Non-volatile fixed & removable disks', 'Survives power-off; imaged via write blocker'],
              ['5', 'Remote logging & monitoring data', 'Stored separately on SIEM/log servers'],
              ['6', 'Physical interconnections & topologies', 'Rarely change during incident'],
              ['7 (Least volatile)', 'Archival media, tape, offline backups', 'Most stable long-term records']
            ]
          },
          trap: {
            en: 'NEVER immediately power off or unplug a compromised machine before capturing volatile memory (RAM)—unplugging can both wipe RAM and trigger ransomware dead-man switches. RFC 3227 = Order of Volatility; NIST 800-86 = Forensic process; NIST 800-61 = Incident Response.',
            ru: 'НИКОГДА не выключайте компьютер из розетки до снятия дампа RAM — потеряете память, а вредоносное ПО может заметить потерю CnC и зашифровать/стереть диск. RFC 3227 — порядок сбора; NIST 800-86 — форензика; NIST 800-61 — реагирование.'
          },
          hook: {
            en: 'Ice cream -> Cheese -> Canned food: rescue what melts fastest first (registers/RAM), then hard drives, then canned backups. NIST 800-86: Media -> Data -> Information -> Evidence.',
            ru: 'Мороженое → сыр → консервы: сначала спасаем то, что тает мгновенно (регистры/RAM), затем диски, и в конце архивы. NIST 800-86: Собрал → Отобрал → Разобрал → Доложил.'
          }
        },
        {
          id: 'm27-2',
          num: '27.2',
          titleEn: 'Acquisition Techniques, Mobile Forensics, Chain of Custody & Evidence Types',
          titleRu: 'Методы извлечения (Live/Static, Mobile), Chain of Custody и типы улик',
          en: '<p>Forensic integrity requires working exclusively on verified copies while preserving originals untouched (Lectures 6 &amp; 7, M27):</p>' +
              '<ul>' +
              '<li><strong>Live Acquisition (RAM &amp; Running State):</strong> Captures volatile memory, active network sockets, running processes, and in-memory encryption keys (e.g., BitLocker/VeraCrypt keys) from a live system using trusted forensic tools before shutdown.</li>' +
              '<li><strong>Static Acquisition (Sector-by-Sector Disk Imaging):</strong> Creates a bit-for-bit clone of non-volatile storage through a hardware/software <strong>write blocker</strong> so not a single byte on the suspect disk is altered. Cryptographic hashes (<strong>SHA-256 / MD5</strong>) computed before and after prove exact integrity.</li>' +
              '<li><strong>Mobile Forensics (Lecture 6):</strong> <strong>Logical extraction</strong> reads accessible OS backups, APIs, contacts, SMS, and app data without bypassing OS protections; <strong>Physical extraction</strong> performs a bit-for-bit dump of flash memory (often via bootloader/exploit/chip-off) to recover deleted files and unallocated space (tools: <strong>Cellebrite, MobSF, Frida, Drozer</strong>).</li>' +
              '<li><strong>Chain of Custody &amp; Evidence Types:</strong> For court admissibility, the <strong>chain of custody</strong> records where evidence was seized and stored, device identifiers (serial, MAC, hostname, IP), and every handler\'s name, date, and time of transfer. Evidence types include: <strong>Best Evidence</strong> (original unaltered artifact, e.g., original seized drive/exact primary log), <strong>Direct Evidence</strong> (proves a fact directly without inference), <strong>Indirect / Circumstantial Evidence</strong> (supports a hypothesis when combined with other facts), and <strong>Corroborative / Corroborating Evidence</strong> (confirms an assertion from best/primary evidence). Retention depends on <em>prosecution</em>, <em>data type</em> (email ~90 days, non-litigated IR data 3+ years), and <em>cost</em>.</li>' +
              '</ul>',
          ru: '<p>Юридическая значимость расследования требует сохранения неизменности оригиналов и работы только с проверенными копиями (лекции 6, 7 и M27):</p>' +
              '<ul>' +
              '<li><strong>Live Acquisition (снятие RAM на работающей системе):</strong> дамп оперативной памяти, активных соединений, процессов и ключей шифрования из ОЗУ до выключения узла.</li>' +
              '<li><strong>Static Acquisition (посекторное клонирование дисков):</strong> побитовая копия носителя через аппаратный/программный <strong>блокиратор записи (write blocker)</strong> с проверкой совпадения криптографических хешей (<strong>SHA-256 / MD5</strong>) оригинала и образа.</li>' +
              '<li><strong>Мобильная форензика (лекция 6):</strong> <strong>логическое извлечение (Logical)</strong> считывает доступные через ОС/бэкап файлы, SMS и контакты; <strong>физическое извлечение (Physical)</strong> делает побитовый дамп флеш-памяти, позволяя восстановить удалённые данные (инструменты: <strong>Cellebrite, MobSF, Frida, Drozer</strong>).</li>' +
              '<li><strong>Chain of Custody и типы улик:</strong> журнал <strong>chain of custody (цепочка сохранности)</strong> фиксирует место изъятия и хранения, серийный номер/MAC/IP, а также каждого человека, дату и время передачи улики. Типы улик: <strong>Best Evidence</strong> (оригинал в исходном состоянии), <strong>Direct Evidence</strong> (прямое доказательство факта), <strong>Indirect / Circumstantial</strong> (косвенные факты, доказывающие гипотезу в совокупности) и <strong>Corroborating</strong> (подтверждающие основную улику). Сроки хранения зависят от <em>судебных дел</em>, <em>типа данных</em> (почта ~90 дней, инциденты 3+ года) и <em>стоимости</em>.</li>' +
              '</ul>',
          code: {
            label: 'Forensic Acquisition & Integrity Verification Workflow (L7 / M27)',
            content: '1. Live Acquisition (RAM first, per RFC 3227): capture memory image + active netstat/processes\n' +
                     '2. Static Acquisition (Disk): attach Hardware Write Blocker -> bit-for-bit dd/FTK clone\n' +
                     '3. Hash Verification: sha256sum original == sha256sum forensic_image.dd\n' +
                     '4. Chain of Custody Log: Item ID, Serial/MAC/IP, Collector, Timestamp, Seal #, Transfer Signatures'
          },
          trap: {
            en: 'Analysts ALWAYS investigate the verified bit-for-bit copy, NEVER the original suspect disk. Logical mobile extraction cannot recover unallocated deleted flash sectors—only Physical extraction can.',
            ru: 'Аналитик ВСЕГДА работает с побитовой копией, а НЕ с оригинальным диском. Логическое извлечение со смартфона не восстанавливает удалённые сектора — для этого нужно физическое извлечение.'
          }
        },
        {
          id: 'm27-3',
          num: '27.3',
          titleEn: 'Cyber Kill Chain (Lockheed Martin, 7 Stages)',
          titleRu: 'Модель Cyber Kill Chain (Lockheed Martin, 7 этапов)',
          en: '<p>Developed by <strong>Lockheed Martin</strong>, the <strong>Cyber Kill Chain</strong> models seven sequential stages an adversary must execute to achieve objectives. Defenders do not need to catch every stage—breaking the chain at <em>any</em> stage defeats the attack (the earlier, the lower the damage and intelligence leaked), whereas the attacker wins only by completing <strong>Stage 7</strong>:</p>' +
              '<ol>' +
              '<li><strong>Reconnaissance:</strong> Harvesting emails, social media profiling (L2 social engineering), scanning internet-facing IPs/ports. <em>SOC Defense:</em> Web log alerts, recon playbooks, prioritizing protection of targeted staff/tech.</li>' +
              '<li><strong>Weaponization:</strong> Pairing malware/backdoor with a lure document (e.g., <code>.xlsm</code>/<code>.hta</code>, typosquatted domain) or zero-day exploit. <em>SOC Defense:</em> Updated IDS rules, malware analysis, artifact retention.</li>' +
              '<li><strong>Delivery:</strong> Transmitting payload via phishing email, USB baiting ("Traffic apple", L2), compromised websites, or direct web server attacks. <em>SOC Defense:</em> Email/web filtering, blocking delivery paths, log collection.</li>' +
              '<li><strong>Exploitation:</strong> Triggering vulnerability in software, hardware, or human user to execute shellcode. <em>SOC Defense:</em> Awareness training, secure coding, patching, endpoint hardening.</li>' +
              '<li><strong>Installation:</strong> Planting persistent access—webshells, Windows services, AutoRun keys, timestomping. <em>SOC Defense:</em> HIPS blocking install paths, privilege restriction, endpoint auditing.</li>' +
              '<li><strong>Command &amp; Control (CnC / C2):</strong> Establishing two-way outbound channel (HTTP/HTTPS, DNS, DDNS, remote tools like AnyDesk/TeamViewer). <em>SOC Defense:</em> <strong>"Last chance" to block</strong>—isolate suspicious DNS/DDNS, block egress proxies.</li>' +
              '<li><strong>Actions on Objectives:</strong> Credential harvesting, privilege escalation, internal recon, lateral movement, data exfiltration, or destruction/ransomware. <em>SOC Defense:</em> IR playbooks, exfiltration detection, packet capture, endpoint forensics.</li>' +
              '</ol>',
          ru: '<p>Модель <strong>Cyber Kill Chain</strong> от <strong>Lockheed Martin</strong> описывает 7 последовательных шагов атаки. Защитнику достаточно прервать цепь на <em>любом</em> этапе (чем раньше — тем меньше ущерб), тогда как атакующий добивается успеха, только пройдя <strong>7-й шаг</strong>:</p>' +
              '<ol>' +
              '<li><strong>Reconnaissance (Разведка):</strong> сбор email, поиск сотрудников в соцсетях, сканирование портов. <em>Защита SOC:</em> алерты по логам веба, плейбуки выявления разведки.</li>' +
              '<li><strong>Weaponization (Вооружение):</strong> сборка payload и приманки (<code>.xlsm</code>, <code>.hta</code>, эксплойт). <em>Защита SOC:</em> обновление сигнатур IDS, анализ артефактов.</li>' +
              '<li><strong>Delivery (Доставка):</strong> фишинговое письмо, USB-приманка (лекция 2), взломанный сайт, прямой удар по серверу. <em>Защита SOC:</em> фильтрация почты и веба, блокировка доставки.</li>' +
              '<li><strong>Exploitation (Эксплуатация):</strong> срабатывание кода на уязвимости ПО или ошибке человека. <em>Защита SOC:</em> обучение персонала, патчи, hardening хостов.</li>' +
              '<li><strong>Installation (Установка):</strong> закрепление — webshell, сервисы, ключи AutoRun, подделка меток времени (timestomping). <em>Защита SOC:</em> HIPS, аудит конечных точек.</li>' +
              '<li><strong>Command &amp; Control (CnC / Управление):</strong> двусторонний канал управления (веб, DNS/DDNS, злоупотребление AnyDesk/TeamViewer). <em>Защита SOC:</em> <strong>«последний шанс»</strong> оборвать связь на DNS/прокси.</li>' +
              '<li><strong>Actions on Objectives (Достижение цели):</strong> кража учётных данных, повышение прав, lateral movement, вынос данных (exfiltration) или уничтожение. <em>Защита SOC:</em> плейбуки реагирования, pcap, форензика.</li>' +
              '</ol>',
          table: {
            captionEn: 'Cyber Kill Chain: Adversary Actions vs SOC Defenses',
            captionRu: '7 этапов Cyber Kill Chain: тактики атакующего и защита SOC',
            headersEn: ['# & Stage', 'Adversary Tactic', 'Primary SOC / Defense Action'],
            headersRu: ['№ и Этап', 'Действие атакующего', 'Защита SOC'],
            rows: [
              ['1. Reconnaissance', 'Harvest emails, OSINT, port/IP scanning', 'Detect intent via web/search alerts; harden targeted assets'],
              ['2. Weaponization', 'Couple payload + backdoor into lure/weaponizer', 'Update IDS rules; analyze malware artifacts & campaigns'],
              ['3. Delivery', 'Phishing email, USB drop, compromised site', 'Block delivery via email/web gateways; retain transit logs'],
              ['4. Exploitation', 'Execute shellcode on software/human flaw', 'Patching, awareness training, secure SDLC, endpoint hardening'],
              ['5. Installation', 'Webshell, AutoRun keys, timestomping', 'HIPS blocking install paths; audit suspicious files'],
              ['6. Command & Control', 'Two-way C2 over HTTP, DNS/DDNS', 'Last chance to block: DNS isolation, egress proxy blocks'],
              ['7. Actions on Objectives', 'Escalation, lateral movement, exfiltration, wipe', 'IR playbooks, detect exfiltration, endpoint/pcap forensics']
            ]
          },
          trap: {
            en: 'Webshells, AutoRun keys, and timestomping belong to INSTALLATION (Step 5), NOT Exploitation. Data exfiltration and lateral movement occur in ACTIONS ON OBJECTIVES (Step 7). CnC (Step 6) is considered the "last chance" to sever attacker control before objectives.',
            ru: 'Webshell, AutoRun и подделка времени файлов — это этап INSTALLATION (шаг 5), а не Exploitation. Вынос данных и lateral movement происходят на этапе ACTIONS ON OBJECTIVES (шаг 7). Этап CnC (шаг 6) — «последний шанс» перерезать связь с атакующим.'
          },
          hook: {
            en: '"Real Warriors Don\'t Eat In Cheap Apartments" = Recon, Weaponization, Delivery, Exploitation, Installation, C2, Actions. Bank heist: case the bank, craft the tool, smuggle it in, crack the lock, stash a spare key, radio outside, empty the vault.',
            ru: 'Мнемоника R-W-D-E-I-C-A и ограбление банка: изучил банк (Recon) → собрал отмычку (Weaponization) → пронёс внутрь (Delivery) → вскрыл замок (Exploitation) → сделал дубликат ключа (Installation) → держишь связь по рации (CnC, последний шанс перерезать!) → выносишь деньги (Actions).'
          }
        },
        {
          id: 'm27-4',
          num: '27.4',
          titleEn: 'Diamond Model of Intrusion Analysis & Activity Threads',
          titleRu: 'Модель ромба (Diamond Model) и цепочки активности (Activity Threads)',
          en: '<p>While the Cyber Kill Chain models attack progression across time, the <strong>Diamond Model of Intrusion Analysis</strong> describes a single time-bound intrusion event through four core vertices and their relationships:</p>' +
              '<ul>' +
              '<li><strong>Adversary:</strong> Parties responsible for the intrusion.</li>' +
              '<li><strong>Capability:</strong> Tools, malware, or techniques used to exploit the target.</li>' +
              '<li><strong>Infrastructure:</strong> Network paths, domains, IP addresses, or email relays used to deliver capability and maintain CnC.</li>' +
              '<li><strong>Victim:</strong> The targeted organization, host, or person (who may later become part of the adversary\'s infrastructure against future victims).</li>' +
              '</ul>' +
              '<p>Six <strong>meta-features</strong> extend the diamond: <em>Timestamp, Phase</em> (Kill Chain step), <em>Result</em> (C/I/A impact), <em>Direction</em>, <em>Methodology</em> (e.g., phishing, SYN flood), and <em>Resources</em> (funds, credentials, hardware, knowledge). Analysts use <strong>pivoting</strong> to move from corner to corner during an investigation—for example: <em>Victim</em> spots malware (→ <em>Capability</em>) → extracts C2 domain and resolves IP (→ <em>Infrastructure</em>) → firewall logs show other infected hosts (→ <em>more Victims</em>) → IP registration reveals the attacker (→ <em>Adversary</em>). Chaining multiple diamond events vertically across Kill Chain phases and horizontally to new victims forms an <strong>Activity Thread</strong> (as in Cisco\'s <em>Gadgets Inc.</em> DoD-adapted case).</p>',
          ru: '<p>Если Kill Chain описывает развитие атаки во времени, то <strong>Diamond Model of Intrusion Analysis</strong> моделирует отдельное событие вторжения через четыре вершины ромба и связи между ними:</p>' +
              '<ul>' +
              '<li><strong>Adversary (Противник):</strong> лицо или группировка, стоящая за атакой.</li>' +
              '<li><strong>Capability (Возможности):</strong> инструмент, вредоносное ПО или техника эксплуатации.</li>' +
              '<li><strong>Infrastructure (Инфраструктура):</strong> сетевые пути, домены, IP-адреса и почта для доставки и поддержки CnC.</li>' +
              '<li><strong>Victim (Жертва):</strong> цель атаки (в дальнейшем взломанная жертва может стать частью инфраструктуры для атаки на следующую цель).</li>' +
              '</ul>' +
              '<p>Модель дополняют шесть <strong>meta-features</strong>: <em>Timestamp, Phase</em> (шаг Kill Chain), <em>Result</em> (ущерб C/I/A), <em>Direction, Methodology</em> и <em>Resources</em> (деньги, доступы, знания). При расследовании аналитик делает <strong>pivot (переход по вершинам)</strong>: жертва (<em>Victim</em>) находит вирус (→ <em>Capability</em>) → в коде домен и IP C2 (→ <em>Infrastructure</em>) → логи показывают других заражённых (→ <em>другие Victim</em>) → данные о владельце IP выводят на атакующего (→ <em>Adversary</em>). Последовательность событий образует <strong>Activity Thread</strong>, накладываемый вертикально на Kill Chain и горизонтально на новые цели (пример <em>Gadgets Inc.</em>).</p>',
          hook: {
            en: 'Diamond = "Who? With what? Through what? Against whom?" Six meta-features = "Toy Pandas Run Down My Road" (Timestamp, Phase, Result, Direction, Methodology, Resources). Pivoting = pulling the thread from malware to domain to IP to other victims to owner.',
            ru: 'Ромб: «Кто? Чем? Через что? Кого?». 6 мета-признаков: Время, Фаза, Результат, Направление, Метод, Ресурсы. Pivot — «тяни за ниточку»: вирус → домен → IP → другие жертвы → хозяин.'
          }
        },
        {
          id: 'm27-5',
          num: '27.5',
          titleEn: 'Incident Response Frameworks: NIST SP 800-61 (Rev.2 & Rev.3) & SANS PICERL',
          titleRu: 'Фреймворки реагирования: NIST SP 800-61 (Rev.2 и Rev.3) и SANS PICERL',
          en: '<p>Incident response aims to limit damage, assess impact, and restore operations. An organization first builds a <strong>CSIRC</strong> (Computer Security Incident Response Capability) backed by a <em>Policy</em> (authority, scope, severity tiers), <em>Plan</em> (mission, management approval, metrics), and <em>Procedures / SOPs</em> (step-by-step checklists reducing human error under stress), coordinating 8 stakeholders (Management, Information Assurance [firewall rules], IT Support, Legal, Public Affairs, HR, BCP Planners, Physical Security). In CMMC, the Incident Response domain spans Levels 2–5 (from NIST plans at Level 2 to 24/7 SOC and automated forensics at Levels 4–5).</p>' +
              '<p>Two industry-standard IR lifecycles align closely (M27 &amp; Lecture 12):</p>' +
              '<ul>' +
              '<li><strong>NIST SP 800-61 Rev.2 (4 Self-Reinforcing Phases):</strong> (1) <strong>Preparation</strong> (create/train CSIRT, assemble a portable <strong>Jump Kit</strong>, baselines, critical file hashes, clean OS images), (2) <strong>Detection &amp; Analysis</strong> (<em>hardest phase</em>; distinguish <strong>Precursor</strong> [sign an attack <em>may</em> occur, e.g., port scan in logs] vs <strong>Indicator</strong> [sign it <em>has occurred / is occurring</em>, e.g., infected host, IDS alert]; perform scoping and notify CIO/legal/US-CERT), (3) <strong>Containment, Eradication &amp; Recovery</strong> (pre-planned containment without wiping RAM or triggering malware kill-switches; preserve chain of custody; secondary attacker ID via VERIS/IPs; eradicate malware &amp; compromised accounts, patch flaws, restore from clean backups, reset passwords), and (4) <strong>Post-Incident Activity</strong> (lessons-learned meeting → <em>lessons-based hardening</em>, actionable metrics, evidence retention).</li>' +
              '<li><strong>NIST SP 800-61 Rev.3 (2025):</strong> Updates incident handling to align directly with the 6 functions of <strong>NIST CSF 2.0</strong> (<em>Govern, Identify, Protect, Detect, Respond, Recover</em>).</li>' +
              '<li><strong>SANS PICERL (6 Phases):</strong> Breaks NIST\'s middle stages explicitly into <strong>P</strong>reparation → <strong>I</strong>dentification → <strong>C</strong>ontainment → <strong>E</strong>radication → <strong>R</strong>ecovery → <strong>L</strong>essons Learned.</li>' +
              '</ul>' +
              '<p>Lecture 3 &amp; 12 also outline a practical 3-step traffic/breach response workflow: (1) protocol/traffic/host-based anomaly analysis → (2) breach scoping &amp; impact analysis → (3) remediation prioritization across 4 incident severity tiers.</p>',
          ru: '<p>Реагирование на инциденты ограничивает и оценивает ущерб и восстанавливает сервисы. Сначала формируют <strong>CSIRC</strong> на базе <em>Политики</em> (полномочия, приоритеты), <em>Плана</em> (миссия, метрики, одобрение руководства) и <em>Процедур / SOP</em> (чек-листы для снижения ошибок под стрессом), вовлекая 8 участников (Руководство, IA [правила файрвола], ИТ-поддержка, Юристы, PR, HR, BCP-плановики, Физбезопасность). В CMMC домен IR охватывает уровни 2–5.</p>' +
              '<p>Два ключевых цикла реагирования полностью согласованы между собой (M27 и лекция 12):</p>' +
              '<ul>' +
              '<li><strong>NIST SP 800-61 Rev.2 (4 самообучающихся этапа):</strong> (1) <strong>Preparation</strong> (подготовка CSIRT, переносной <strong>Jump Kit</strong>, baseline, хеши эталонных файлов, чистые образы ОС), (2) <strong>Detection &amp; Analysis</strong> (<em>самая сложная фаза</em>; различать <strong>Precursor</strong> [признак будущей атаки — ответ на port scan в логах] и <strong>Indicator</strong> [атака уже идёт/произошла — заражённый хост, алерт IDS]; оценка масштаба scoping и уведомления), (3) <strong>Containment, Eradication &amp; Recovery</strong> (сдерживание без поспешного выдёргивания кабеля, сохранение улик по chain of custody, удаление вредоносов и взломанных учёток, патчинг, восстановление из чистых бэкапов, смена паролей) и (4) <strong>Post-Incident Activity</strong> (разбор «lessons learned» → <em>lessons-based hardening</em>, метрики и хранение улик).</li>' +
              '<li><strong>NIST SP 800-61 Rev.3 (2025):</strong> гармонизирует реагирование на инциденты с 6 функциями <strong>NIST CSF 2.0</strong> (<em>Govern, Identify, Protect, Detect, Respond, Recover</em>).</li>' +
              '<li><strong>SANS PICERL (6 фаз):</strong> явно разделяет средние этапы: <strong>P</strong>reparation → <strong>I</strong>dentification → <strong>C</strong>ontainment → <strong>E</strong>radication → <strong>R</strong>ecovery → <strong>L</strong>essons Learned.</li>' +
              '</ul>' +
              '<p>В лекциях 3 и 12 также применяется практический 3-шаговый цикл: (1) анализ трафика/протоколов/хостов → (2) анализ масштаба утечки (breach analysis) → (3) приоритизация мер по 4 уровням критичности.</p>',
          table: {
            captionEn: 'NIST SP 800-61 Rev.2 vs SANS PICERL Alignment',
            captionRu: 'Сопоставление этапов NIST SP 800-61 и SANS PICERL',
            headersEn: ['NIST 800-61r2 (4 Phases)', 'SANS PICERL (6 Phases)', 'Key Activities'],
            headersRu: ['NIST 800-61r2 (4 фазы)', 'SANS PICERL (6 фаз)', 'Ключевые действия'],
            rows: [
              ['1. Preparation', '1. Preparation', 'CSIRT, policies/SOPs, Jump Kit, file hashes, baselines'],
              ['2. Detection & Analysis', '2. Identification', 'Precursors vs indicators, profiling, scoping, notification'],
              ['3. Containment, Eradication & Recovery', '3. Containment / 4. Eradication / 5. Recovery', 'Isolate host, preserve chain of custody, wipe malware, patch, restore clean backups, reset creds'],
              ['4. Post-Incident Activity', '6. Lessons Learned', 'Post-mortem review, lessons-based hardening, KPIs, evidence retention']
            ]
          },
          trap: {
            en: 'Detection is considered the HARDEST phase (some breaches go unnoticed for months). A port scan entry or new CVE is a PRECURSOR (future threat); an IDS alert or infected host is an INDICATOR (active/past event). Attacker attribution is SECONDARY to containment and recovery.',
            ru: 'Detection (обнаружение) считается САМОЙ ТРУДНОЙ фазой. Ответ на сканирование портов или новая уязвимость — это PRECURSOR (угроза в будущем); заражение или алерт IDS — INDICATOR (уже случилось). Атрибуция атакующего вторична по отношению к сдерживанию и восстановлению.'
          },
          hook: {
            en: 'Precursor = dark clouds (rain might come); Indicator = wet street (rain already fell). Fire station cycle: Prepare (Jump Kit) -> Detect -> Put out fire (Contain/Eradicate/Recover) -> Debrief (Lessons Learned).',
            ru: 'Precursor — тучи (дождь возможен), Indicator — мокрый асфальт (дождь уже был). Цикл пожарных: Готовься (Jump Kit) → Найди → Потуши (Contain/Eradicate/Recover) → Разбери выезд (Lessons Learned).'
          }
        },
        {
          id: 'm27-6',
          num: '27.6',
          titleEn: 'VERIS Schema (4 A\'s) & Standardized Incident Recording',
          titleRu: 'Схема VERIS (4 A) и стандартизированный учёт инцидентов',
          en: '<p>To measure security trends, compare incidents across industries, and share breach lessons without exposing sensitive details, Module 27 highlights <strong>VERIS (Vocabulary for Event Recording and Incident Sharing)</strong>—an open JSON-based incident schema originally developed by Verizon and powering the annual Data Breach Investigations Report (DBIR).</p>' +
              '<p>VERIS structures every security incident around five core sections, anchored by the <strong>4 A\'s of Incident Description</strong>:</p>' +
              '<ul>' +
              '<li><strong>1. Actor (<em>Who</em> caused the incident?):</strong> <em>External</em> (organized crime, nation-state, activist), <em>Internal</em> (employee, admin, executive), or <em>Partner</em> (vendor, supplier).</li>' +
              '<li><strong>2. Action (<em>What</em> did they do?):</strong> Seven standardized threat action categories—<em>Malware, Hacking, Social, Misuse, Physical, Error,</em> and <em>Environmental</em>.</li>' +
              '<li><strong>3. Asset (<em>Which</em> resources were compromised?):</strong> <em>Server, Network, User Device, Media, People,</em> or <em>Kiosk/Public Terminal</em>.</li>' +
              '<li><strong>4. Attribute (<em>How</em> was security impacted?):</strong> Maps damage to core properties—<em>Confidentiality / Possession, Integrity / Authenticity,</em> and <em>Availability / Utility</em>.</li>' +
              '</ul>' +
              '<p>Beyond the 4 A\'s, a complete VERIS record captures <strong>Incident Tracking &amp; Victim Demographics</strong> (industry, size), <strong>Discovery &amp; Response Timelines</strong> (how long until compromise, exfiltration, discovery, containment), and <strong>Impact Assessment</strong> (records breached, financial cost)—turning raw incident tickets into actionable executive and community metrics.</p>',
          ru: '<p>Для накопления объективной статистики, поиска системных причин и обмена опытом между организациями модуль 27 использует <strong>VERIS (Vocabulary for Event Recording and Incident Sharing)</strong> — открытую JSON-схему описания инцидентов от компании Verizon, лежащую в основе ежегодных отчётов DBIR.</p>' +
              '<p>Ядром описания инцидента в VERIS выступают <strong>«4 A»</strong>:</p>' +
              '<ul>' +
              '<li><strong>1. Actor (<em>Кто</em> совершил?):</strong> <em>External</em> (внешний злоумышленник, APT), <em>Internal</em> (сотрудник, админ) или <em>Partner</em> (подрядчик).</li>' +
              '<li><strong>2. Action (<em>Что</em> сделал?):</strong> семь стандартных категорий действий — <em>Malware, Hacking, Social, Misuse, Physical, Error</em> и <em>Environmental</em>.</li>' +
              '<li><strong>3. Asset (<em>Какой</em> актив пострадал?):</strong> <em>Server, Network, User Device, Media, People</em> или <em>Kiosk/Terminal</em>.</li>' +
              '<li><strong>4. Attribute (<em>Какое</em> свойство нарушено?):</strong> <em>Confidentiality / Possession, Integrity / Authenticity</em> и <em>Availability / Utility</em>.</li>' +
              '</ul>' +
              '<p>Помимо 4 A, запись VERIS включает <strong>метаданные жертвы</strong> (отрасль, размер), <strong>хронологию обнаружения и сдерживания</strong> (MTTD/MTTR) и <strong>оценку ущерба</strong> (число утекших записей, финансовые потери), превращая разрозненные тикеты в сопоставимую аналитику.</p>',
          table: {
            captionEn: 'VERIS Schema: The 4 A\'s of Incident Classification',
            captionRu: 'Схема VERIS: четыре ключевые оси («4 A»)',
            headersEn: ['VERIS Pillar', 'Question Answered', 'Standard Enumerated Values'],
            headersRu: ['Ось VERIS', 'На какой вопрос отвечает', 'Стандартные категории'],
            rows: [
              ['Actor', 'Who caused the incident?', 'External, Internal, Partner'],
              ['Action', 'What threat action occurred?', 'Malware, Hacking, Social, Misuse, Physical, Error, Environmental'],
              ['Asset', 'Which assets were affected?', 'Server, Network, User Device, Media, People, Kiosk/Terminal'],
              ['Attribute', 'How was the asset impacted?', 'Confidentiality, Integrity/Authenticity, Availability/Utility']
            ]
          },
          code: {
            label: 'Simplified VERIS 4-A JSON Incident Record Concept',
            content: '{\n' +
                     '  "incident_id": "INC-2026-0412",\n' +
                     '  "actor":     { "external": { "variety": ["Organized crime"] } },\n' +
                     '  "action":    { "hacking":  { "variety": ["Exploit vuln"], "cve": "CVE-2017-5638" } },\n' +
                     '  "asset":     { "assets":   [{ "variety": "S - Web application" }] },\n' +
                     '  "attribute": { "confidentiality": { "data_disclosure": "Yes", "data_total": 147000000 } }\n' +
                     '}'
          },
          trap: {
            en: 'VERIS uses the 4 A\'s (Actor, Action, Asset, Attribute) for structured INCIDENT RECORDING and metrics—do NOT confuse it with STIX/TAXII (automated threat indicator sharing) or Diamond Model (Adversary, Capability, Infrastructure, Victim).',
            ru: 'VERIS описывает инцидент через 4 A (Actor, Action, Asset, Attribute) для СТРУКТУРИРОВАННОГО УЧЁТА и метрик — не путайте её со STIX/TAXII (обмен индикаторами угроз) и с Diamond Model (Adversary, Capability, Infrastructure, Victim).'
          }
        },
        {
          id: 'm27-7',
          num: '27.7',
          titleEn: 'CSIRT/SOC Ecosystem (KZ-CERT & NCC IS), KPIs & Maersk / Uber Case Studies',
          titleRu: 'Экосистема CSIRT/SOC (KZ-CERT и НКЦИБ), метрики MTTD/MTTR и кейсы Maersk / Uber',
          en: '<p>Incident response teams operate across multiple organizational models: <strong>Internal CSIRT</strong>, <strong>National CSIRT</strong> (such as US-CERT or Kazakhstan\'s <strong>KZ-CERT</strong>), <strong>Coordination Centers</strong> (such as Kazakhstan\'s <strong>NCC IS</strong> — National Coordination Center for Information Security, plus Operational IS Centers under RK Law No. 418-V with a 3-hour reporting window for critical infrastructure), <strong>Analysis Centers</strong>, <strong>Vendor Teams</strong>, and <strong>MSSPs</strong>.</p>' +
              '<p>Organizations measure SOC/CSIRT performance using actionable KPIs (Lecture 12 &amp; M27): <strong>MTTD (Mean Time to Detect)</strong>, <strong>MTTR (Mean Time to Respond / Recover)</strong>, % of incidents resolved within SLA, and incident counts broken down by attack vector/type (noting that fewer reported incidents may reflect better defense—or worse detection!). Objective metrics compare logs against policies, while subjective metrics gather team and system-owner assessments.</p>' +
              '<p>Two landmark real-world case studies from Lecture 12 illustrate why preparation, clean offline backups, and honest breach reporting matter:</p>' +
              '<ul>' +
              '<li><strong>Maersk &amp; NotPetya (2017):</strong> Malware disguised inside a trojanized update to Ukrainian accounting software (M.E.Doc) spread rapidly via SMB (<code>EternalBlue</code>) and credential dumping (<code>Mimikatz</code>). Within minutes it wiped <strong>49,000 laptops</strong> and <strong>4,000 servers</strong> globally, inflicting <strong>~$300M</strong> in losses. Maersk only rebuilt its global Active Directory because a single domain controller in Ghana had been offline during a power outage—proving the necessity of air-gapped/offline backups and segmentation.</li>' +
              '<li><strong>Uber Data Breach Cover-Up (2016):</strong> Attackers used hardcoded AWS credentials found in a private GitHub repository to steal data on <strong>57 million users and drivers</strong> from an S3 bucket. Instead of notifying regulators and victims, Uber\'s leadership paid attackers <strong>$100,000</strong> disguised as a bug-bounty payout in exchange for silence and concealed the breach for over a year—resulting in a <strong>$148M settlement</strong> and a historic criminal conviction for the former CISO for obstruction and failure to report.</li>' +
              '</ul>',
          ru: '<p>Команды реагирования действуют в разных форматах: <strong>внутренний CSIRT</strong>, <strong>национальный CSIRT</strong> (US-CERT, казахстанский <strong>KZ-CERT</strong>), <strong>координационный центр</strong> (в РК — <strong>НКЦИБ / NCC IS</strong> и отраслевые ОЦОИБ по Закону 418-V со сроком передачи сведений 3 часа), <strong>аналитический центр</strong>, <strong>команда вендора</strong> и <strong>MSSP</strong>.</p>' +
              '<p>Эффективность SOC/CSIRT измеряется практическими KPI (лекция 12 и M27): <strong>MTTD (Mean Time to Detect)</strong> — среднее время обнаружения, <strong>MTTR (Mean Time to Respond / Recover)</strong> — среднее время реагирования/восстановления, % устранённых в срок инцидентов и статистика по типам угроз (падение числа инцидентов не всегда означает успех — иногда атаки просто перестали замечать).</p>' +
              '<p>Два показательных кейса из лекции 12 раскрывают цену неготовности и сокрытия инцидентов:</p>' +
              '<ul>' +
              '<li><strong>Maersk и NotPetya (2017):</strong> вирус-вайпер проник через скомпрометированное обновление бухгалтерской программы M.E.Doc и мгновенно распространился по сети через SMB (<code>EternalBlue</code>) и кражу паролей (<code>Mimikatz</code>). За считанные минуты были уничтожены <strong>49 000 ноутбуков</strong> и <strong>4 000 серверов</strong> (ущерб <strong>~$300 млн</strong>). Компанию спас единственный контроллер домена в Гане, который оказался выключен из-за перебоя электричества — яркий урок важности автономных бэкапов и сегментации.</li>' +
              '<li><strong>Сокрытие утечки Uber (2016):</strong> атакующие нашли учётные данные AWS в репозитории GitHub и скачали из S3 данные <strong>57 млн пользователей и водителей</strong>. Вместо уведомления регуляторов руководство Uber выплатило злоумышленникам <strong>$100 000</strong> под видом bug bounty за молчание и скрывало инцидент более года. Итог: штраф <strong>$148 млн</strong> и уголовный приговор бывшему CISO за воспрепятствование правосудию и сокрытие утечки.</li>' +
              '</ul>',
          table: {
            captionEn: 'Incident Response Case Studies & Core KPIs',
            captionRu: 'Разбор инцидентов Maersk / Uber и ключевые KPI реагирования',
            headersEn: ['Case / Metric', 'Root Cause / Formula', 'Key Takeaway'],
            headersRu: ['Кейс / Метрика', 'Причина / Смысл', 'Главный вывод'],
            rows: [
              ['Maersk (NotPetya, 2017)', 'Trojanized M.E.Doc update + EternalBlue + Mimikatz', '49k laptops & 4k servers wiped (~$300M); saved by 1 offline DC in Ghana'],
              ['Uber Cover-Up (2016)', 'AWS creds in GitHub -> 57M S3 records stolen; $100k hush payout', 'Concealing breach led to $148M fine & CISO criminal conviction'],
              ['MTTD', 'Mean Time to Detect (breach start -> alert)', 'Measures visibility, SIEM/NBA tuning, and sensor coverage'],
              ['MTTR', 'Mean Time to Respond / Recover (detect -> contain/restore)', 'Measures playbook automation (SOAR), Jump Kits, and recovery speed']
            ]
          },
          trap: {
            en: 'A drop in recorded incident counts does NOT automatically prove security improved—it may mean detection blind spots (false negatives). Paying attackers silently via a fake "bug bounty" violates mandatory breach notification laws (as in Uber 2016).',
            ru: 'Снижение числа зафиксированных инцидентов НЕ всегда означает улучшение защиты — возможно, система просто перестала обнаруживать атаки. Тайная выплата выкупа под видом «bug bounty» нарушает законы об обязательном уведомлении об утечках (кейс Uber).'
          }
        }
      ],
      quiz: [
        {
          qEn: 'List the IETF RFC 3227 Order of Volatility from most volatile to least volatile, and explain why live RAM acquisition happens before disk imaging.',
          qRu: 'Перечислите порядок сбора улик по IETF RFC 3227 от самых изменчивых к самым стабильным и объясните, почему дамп RAM снимают до клонирования диска.',
          aEn: '1. CPU registers/caches -> 2. Routing table, ARP cache, process table, kernel stats, RAM -> 3. Temporary file systems -> 4. Non-volatile fixed/removable disks -> 5. Remote logging -> 6. Physical topologies -> 7. Archival backups. RAM is lost immediately upon power-off and continuously overwritten, whereas disks retain data after shutdown.',
          aRu: '1. Регистры и кэши CPU → 2. Таблицы маршрутизации, ARP-кэш, процессы, RAM → 3. Временные ФС → 4. Диски и съёмные носители → 5. Удалённые логи → 6. Топология сети → 7. Архивные бэкапы. RAM полностью стирается при отключении питания, тогда как данные на диске сохраняются.'
        },
        {
          qEn: 'How do Live Acquisition vs Static Acquisition and Logical vs Physical mobile extraction differ, and what is the purpose of Chain of Custody?',
          qRu: 'Чем отличаются Live Acquisition от Static Acquisition и логическое извлечение от физического на мобильных устройствах, и зачем нужен Chain of Custody?',
          aEn: 'Live acquisition captures volatile RAM and running state; Static acquisition creates a bit-for-bit sector clone of a disk via a write blocker verified by cryptographic hashes. Logical mobile extraction reads OS/backup files, while Physical extraction dumps raw flash memory to recover deleted data. Chain of Custody documents every handler, location, identifier, and timestamp so evidence remains admissible in court.',
          aRu: 'Live acquisition снимает летучую RAM и состояние запущенной ОС; Static acquisition делает побитовую копию диска через write blocker со сверкой хешей. Логическое извлечение на телефоне читает файлы на уровне ОС/бэкапа, а физическое снимает сырой дамп флеш-памяти (включая удалённые данные). Chain of Custody фиксирует каждую передачу улики (кто, где, когда, ID устройства) для суда.'
        },
        {
          qEn: 'Name the 7 stages of Lockheed Martin\'s Cyber Kill Chain, identify which stage involves webshells/AutoRun keys, and explain why Command & Control (CnC) is called the "last chance."',
          qRu: 'Назовите 7 этапов Cyber Kill Chain, укажите, к какому этапу относятся webshell и ключи AutoRun, и почему Command & Control называют «последним шансом».',
          aEn: '1. Reconnaissance, 2. Weaponization, 3. Delivery, 4. Exploitation, 5. Installation, 6. Command & Control, 7. Actions on Objectives. Webshells, AutoRun keys, and timestomping occur during Installation (Step 5). Severing CnC (Step 6) is the last chance to cut off the attacker\'s remote control before data exfiltration or destruction in Step 7.',
          aRu: '1. Reconnaissance, 2. Weaponization, 3. Delivery, 4. Exploitation, 5. Installation, 6. Command & Control, 7. Actions on Objectives. Webshell, AutoRun и timestomping относятся к Installation (шаг 5). Блокировка CnC (шаг 6) — последний шанс отрезать управление до кражи или уничтожения данных на шаге 7.'
        },
        {
          qEn: 'What are the four vertices of the Diamond Model, and how do analysts use "pivoting" during an investigation?',
          qRu: 'Какие четыре вершины входят в Diamond Model и как аналитики применяют «pivoting» в расследовании?',
          aEn: 'The four vertices are Adversary, Capability, Infrastructure, and Victim. Analysts pivot from one vertex to the next—for example, moving from an infected Victim to the malware Capability, extracting its C2 Infrastructure domain/IP, finding other Victims in firewall logs, and tracing IP ownership to the Adversary.',
          aRu: 'Четыре вершины: Adversary, Capability, Infrastructure и Victim. Аналитики переходят (pivot) от одной вершины к другой: от заражённой жертвы (Victim) → к вредоносному ПО (Capability) → к домену/IP C2 (Infrastructure) → к новым жертвам по логам → к владельцу IP (Adversary).'
        },
        {
          qEn: 'Compare NIST SP 800-61 Rev.2 with SANS PICERL, and distinguish a Precursor from an Indicator.',
          qRu: 'Сравните фазы NIST SP 800-61 Rev.2 и SANS PICERL и объясните разницу между Precursor и Indicator.',
          aEn: 'NIST 800-61r2 has 4 phases (Preparation -> Detection & Analysis -> Containment, Eradication & Recovery -> Post-Incident Activity), while SANS PICERL splits them into 6 (Preparation, Identification, Containment, Eradication, Recovery, Lessons Learned). A Precursor signals an incident MAY occur in the future (e.g., port scan logs), whereas an Indicator shows an incident HAS occurred or is happening now (e.g., IDS alert or infected host).',
          aRu: 'NIST 800-61r2 состоит из 4 фаз (Preparation → Detection & Analysis → Containment, Eradication & Recovery → Post-Incident Activity), а SANS PICERL — из 6 (Preparation, Identification, Containment, Eradication, Recovery, Lessons Learned). Precursor предупреждает о возможной будущей атаке (логи сканирования портов), а Indicator фиксирует уже идущий или состоявшийся инцидент (алерт IDS, заражение хоста).'
        },
        {
          qEn: 'What is the VERIS schema, and what are the "4 A\'s" used to classify every incident in VERIS?',
          qRu: 'Что такое схема VERIS и какие «4 A» используются в ней для описания инцидента?',
          aEn: 'VERIS (Vocabulary for Event Recording and Incident Sharing) is an open JSON schema (used by the Verizon DBIR) for consistent incident recording and sharing. Its 4 A\'s are Actor (External, Internal, Partner), Action (Malware, Hacking, Social, Misuse, Physical, Error, Environmental), Asset (Server, Network, User Device, Media, People, Kiosk), and Attribute (Confidentiality, Integrity, Availability).',
          aRu: 'VERIS (Vocabulary for Event Recording and Incident Sharing) — открытая JSON-схема (используется в отчётах Verizon DBIR) для единообразного учёта и обмена данными об инцидентах. Её «4 A»: Actor (External/Internal/Partner), Action (Malware/Hacking/Social/Misuse/Physical/Error/Environmental), Asset (Server/Network/User Device/Media/People/Kiosk) и Attribute (Confidentiality/Integrity/Availability).'
        },
        {
          qEn: 'What critical resilience lesson emerged from the 2017 Maersk NotPetya attack, and what compliance lesson emerged from the 2016 Uber breach?',
          qRu: 'Какой главный урок устойчивости дал инцидент Maersk NotPetya (2017) и какой урок комплаенса дал кейс Uber (2016)?',
          aEn: 'Maersk lost 49,000 laptops and 4,000 servers in minutes and survived only because one offline domain controller in Ghana preserved Active Directory—proving the vital need for offline/air-gapped backups and network segmentation. Uber paid attackers $100k as a fake bug bounty to hide a 57M-record S3 breach for over a year, leading to a $148M fine and criminal conviction of its CISO—proving mandatory breach disclosure cannot be bypassed.',
          aRu: 'Maersk потеряла 49 000 ноутбуков и 4 000 серверов за минуты и восстановила Active Directory лишь благодаря одному отключённому от сети контроллеру в Гане — урок критической важности автономных бэкапов и сегментации. В кейсе Uber тайная выплата $100 тыс. хакерам за сокрытие утечки 57 млн записей закончилась штрафом $148 млн и уголовным приговором CISO за несообщение об инциденте.'
        }
      ]
    }
  );
})();
