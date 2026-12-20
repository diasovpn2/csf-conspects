(function () {
  'use strict';

  window.CSF_TOPICS = window.CSF_TOPICS || [];

  // =========================================================================
  // M11 — UNDERSTANDING DEFENSE
  // =========================================================================
  window.CSF_TOPICS.push({
    id: 'm11',
    part: 'part2',
    code: 'M11',
    lectures: ['L12'],
    titleEn: 'Understanding Defense',
    titleRu: 'Понимание защиты',
    summaryEn: 'Foundational cybersecurity defense architecture and governance: assets/vulnerabilities/threats, defense-in-depth (3 lines of defense, Security Onion vs Security Artichoke, 5 strategies), policy hierarchy (Company, Employee, Security, AUP, BYOD, NDA, SLA, Three Lines Model), 5-stage asset management lifecycle & classification, configuration management & baselines, audit vs access vs OS/app security logs & protocol analyzers, ISO 27005 risk management & DPIA, NIST SP 800-61r3 incident response & RK/GDPR/NIS2 breach reporting, BIA (RPO/RTO/MTD, Hot/Warm/Cold sites), and RK National Security thresholds & ISO FCAPS.',
    summaryRu: 'Фундаментальная архитектура и управление киберзащитой: активы, уязвимости и угрозы, эшелонированная оборона (3 линии защиты, Security Onion против Security Artichoke, 5 стратегий), иерархия политик (Company, Employee, Security, AUP, BYOD, NDA, SLA и модель трёх линий), 5 стадий жизненного цикла и классификация активов, управление конфигурацией и эталоны (baselines), журналы (audit, access, ОС и безопасности приложений) и анализаторы протоколов, управление рисками ISO 27005 и DPIA, реагирование по NIST SP 800-61r3 и сроки уведомления в РК/GDPR/NIS2, BIA (RPO/RTO/MTD, Hot/Warm/Cold), а также пороги нацбезопасности РК и ISO FCAPS.',
    tags: ['defense-in-depth', 'security-onion', 'security-artichoke', 'aup', 'byod', 'asset-lifecycle', 'baseline', 'audit-log', 'wireshark', 'risk-management', 'nist-800-61r3', 'rpo-rto-mtd', 'fcaps', 'rk-law'],
    sections: [
      {
        id: 'm11-1',
        num: '11.1',
        titleEn: 'Assets, Vulnerabilities, Threats, Risk & Threat Identification (e-Banking & Athena Learning)',
        titleRu: 'Активы, уязвимости, угрозы, риск и выявление угроз (кейсы e-Banking и Athena Learning)',
        en: '<p>Network and enterprise defense begins with three foundational concepts:</p>' +
          '<ul>' +
          '<li><strong>Asset:</strong> Anything of value to an organization that is worth protecting—servers, network infrastructure, endpoints, intellectual property, reputation, and above all <strong>data, which is the greatest asset</strong>.</li>' +
          '<li><strong>Vulnerability:</strong> An inherent weakness in a system, application, or its design that could be exploited by a threat actor (e.g., an unpatched OS, weak password policy, or flawed input validation).</li>' +
          '<li><strong>Threat:</strong> Any potential danger to an asset—external hackers, malicious insiders, malware, hardware failure, or natural disasters—acting through a <strong>threat actor</strong>.</li>' +
          '</ul>' +
          '<p><strong>Risk</strong> exists only where all three intersect: if there is no asset, nothing needs protection; if there is no vulnerability, there is no entry point; if there is no threat, nobody attempts exploitation (<code>Risk = Likelihood &times; Impact</code>). Notice the strict boundary: a vulnerability is an internal property of the system, whereas a threat comes as an external action or event exploiting it.</p>' +
          '<p><strong>Threat Identification &amp; Vulnerability Discovery:</strong> Defenders build a list of probable threats by asking three questions: (1) <em>What are the possible vulnerabilities?</em> (2) <em>Who might want to exploit them?</em> (3) <em>What are the consequences?</em> Crucially, identifying vulnerabilities requires deeply understanding the <strong>important applications in use</strong> and the <strong>hardware used by those applications</strong>—often requiring extensive research rather than simply counting devices or checking generic baselines.</p>' +
          '<p><strong>Athena Learning Lab Lesson:</strong> Athena Learning (offices in London and Singapore) handles student PII, payment records, SQL databases behind web portals, BYOD, and work-from-home staff. Dividing assets into <em>Information, Software, Physical,</em> and <em>Network</em> categories reveals that single safeguards (VPNs, encryption, patching, backups, NGFWs with DPI) mitigate multiple threats simultaneously—and that <strong>no single security solution is sufficient on its own</strong>.</p>',
        ru: '<p>Построение защиты начинается с трёх фундаментальных понятий:</p>' +
          '<ul>' +
          '<li><strong>Актив (Asset):</strong> всё, что представляет ценность для организации и требует защиты — серверы, сетевые устройства, рабочие станции, репутация и главный актив компании — <strong>данные</strong>.</li>' +
          '<li><strong>Уязвимость (Vulnerability):</strong> слабость самой системы или её архитектуры, которой может воспользоваться злоумышленник (непропатченная ОС, слабый пароль, отсутствие проверки ввода).</li>' +
          '<li><strong>Угроза (Threat):</strong> любая потенциальная опасность для актива (хакер, инсайдер, вредоносное ПО, пожар или отказ техники).</li>' +
          '</ul>' +
          '<p><strong>Риск</strong> возникает только при совпадении всех трёх факторов: нет актива — нечего защищать; нет уязвимости — нет точки входа; нет угрозы — некому атаковать (<code>Risk = Likelihood &times; Impact</code>). Уязвимость — это свойство самой системы, а угроза — действие или событие, использующее эту слабость.</p>' +
          '<p><strong>Выявление угроз и уязвимостей:</strong> Защитники отвечают на три вопроса: (1) <em>Какие в системе есть уязвимости?</em> (2) <em>Кто захочет ими воспользоваться?</em> (3) <em>Каковы последствия?</em> Для поиска уязвимостей критически важно изучить <strong>ключевые используемые приложения</strong> и <strong>аппаратное обеспечение, на котором они работают</strong> (а не просто пересчитать устройства).</p>' +
          '<p><strong>Кейс Athena Learning:</strong> Компания с офисами в Лондоне и Сингапуре хранит ПДн студентов и платёжные данные, держит SQL-базы за веб-порталами, разрешает BYOD и удалёнку. Разделение активов на 4 категории (<em>Данные, ПО, Физические активы, Сеть</em>) показывает: одни и те же меры (VPN, шифрование, патчи, NGFW с DPI) закрывают сразу множество угроз, но <strong>единого универсального решения не существует</strong>.</p>',
        table: {
          captionEn: 'Course e-Banking Threat Scenario & Athena Learning Mitigation Matrix',
          captionRu: 'Сценарии угроз e-Banking и матрица мер защиты (Athena Learning)',
          headersEn: ['Threat / Category', 'What Happens in Scenario', 'Primary Countermeasure'],
          headersRu: ['Угроза / категория', 'Суть сценария', 'Основная мера защиты'],
          rows: [
            ['Internal system compromise', 'External attacker pivots via exposed e-banking servers into internal LAN', 'DMZ segmentation, firewall, patching'],
            ['Stolen customer data (PII)', 'Theft of personal and financial records from SQL DBs', 'Encryption at rest/transit, access control'],
            ['Phony external transactions', 'Attacker alters web app code to impersonate legitimate customer', 'Input validation, WAF, code integrity'],
            ['Phony transactions (stolen card/PIN)', 'Identity theft using compromised customer credentials', 'MFA, anomaly/fraud detection'],
            ['Insider attack', 'Bank employee discovers design flaw and abuses privileges', 'Least privilege, separation of duties, audit logs'],
            ['Data input errors', 'User enters corrupted/malformed data breaking processing', 'Validation rules (size, range, check digit)'],
            ['Data center destruction / Rogue AP', 'Fire/disaster destroys facility; rogue AP intercepts Wi-Fi', 'Off-site backups/DRP; rogue AP detection + VPN']
          ]
        },
        trap: {
          en: 'Exam Trap: Defense-in-depth starts with identifying assets, vulnerabilities, and threats—NOT the attacker\'s location, number of devices, or past breaches. To identify vulnerabilities, you must understand important applications and their underlying hardware (not baselines).',
          ru: 'Ловушка экзамена: эшелонированная защита начинается с активов, уязвимостей и угроз — НЕ с геолокации атакующего или числа устройств. Чтобы найти уязвимости, нужно понимать важные приложения и железо, на котором они работают.'
        },
        hook: {
          en: 'House analogy: Asset = cash in the safe; Vulnerability = open window; Threat = burglar on the street. Risk exists only when all three meet.',
          ru: 'Аналогия с домом: Актив — деньги в сейфе, Уязвимость — открытое окно, Угроза — вор на улице. Риск появляется, только когда есть все три элемента.'
        }
      },
      {
        id: 'm11-2',
        num: '11.2',
        titleEn: 'Defense-in-Depth: 3 Lines of Defense, Security Onion vs Artichoke & 5 Strategies',
        titleRu: 'Эшелонированная защита: 3 линии обороны, Луковица против Артишока и 5 стратегий',
        en: '<p><strong>Defense-in-Depth</strong> places multiple coordinated layers of security at the network edge, inside the internal network, and on endpoints so that if one safeguard fails or is bypassed, remaining controls continue protecting the asset. Security controls do <em>not</em> work in isolation—they reinforce each other.</p>' +
          '<p><strong>Three Lines of Perimeter Defense:</strong></p>' +
          '<ol>' +
          '<li><strong>First Line — Edge Router (R1):</strong> sits at the ISP boundary, enforces basic allow/deny packet filtering rules, and forwards permitted inbound connections to the firewall.</li>' +
          '<li><strong>Second Line — Firewall:</strong> performs stateful connection inspection, blocks unsolicited inbound connections from outside while permitting inside-out sessions, and may serve as an <strong>authentication proxy</strong> validating remote users.</li>' +
          '<li><strong>Third Line — Internal Router (R2):</strong> performs final packet filtering before traffic reaches internal LAN subnets. Additional defensive rings include IPS, AMP (Advanced Malware Protection), web/email filtering, identity services, and NAC.</li>' +
          '</ol>' +
          '<p><strong>Security Onion vs. Security Artichoke:</strong></p>' +
          '<ul>' +
          '<li><strong>Security Onion (favors the defender):</strong> represents a classic, clearly defined perimeter. An attacker must peel away <em>every single protective layer in sequence</em> (firewall &rarr; IPS &rarr; content filtering &rarr; AAA &rarr; hardened devices) to reach the core data.</li>' +
          '<li><strong>Security Artichoke (favors the attacker):</strong> represents modern <strong>borderless networks</strong> (cloud apps, remote VPNs, mobile devices, IoT). Attackers do not peel every layer—they only pull off <em>certain outer "leaves"</em> (e.g., a compromised smartphone, weak password, SQL database, or buffer overflow) to strike the heart directly.</li>' +
          '</ul>' +
          '<p><strong>Five Defense-in-Depth Strategies:</strong> <strong>Layering</strong> (multiple stacked controls across network zones), <strong>Limiting</strong> (restricting access strictly to job needs), <strong>Diversity</strong> (using different vendors, technologies, and authentication mechanisms so a single exploit cannot bypass all layers), <strong>Obscurity</strong> (hiding OS versions, hardware models, and verbose error messages), and <strong>Simplicity</strong> (keeping internal administration simple and complexity facing outward, because overly complex systems are misconfigured).</p>',
        ru: '<p><strong>Эшелонированная оборона (Defense-in-Depth)</strong> выстраивает несколько согласованных рубежей защиты на границе сети, внутри неё и на конечных узлах, чтобы отказ одного средства не снижал эффективность остальных. Слои защиты работают <em>вместе</em>, а не изолированно.</p>' +
          '<p><strong>Три линии обороны периметра:</strong></p>' +
          '<ol>' +
          '<li><strong>1-я линия — Пограничный маршрутизатор (R1 / Edge Router):</strong> фильтрует пакеты по базовым правилам allow/deny и передаёт допустимые соединения межсетевому экрану.</li>' +
          '<li><strong>2-я линия — Межсетевой экран (Firewall):</strong> отслеживает состояние соединений, блокирует нежелательные входящие сессии снаружи внутрь, пропускает исходящие и может работать как <strong>прокси аутентификации</strong> для удалённых пользователей.</li>' +
          '<li><strong>3-я линия — Внутренний маршрутизатор (R2 / Internal Router):</strong> выполняет финальную фильтрацию перед попаданием трафика в ЛВС. Внутри также работают IPS, AMP, фильтрация веба и почты, сервисы идентификации и NAC.</li>' +
          '</ol>' +
          '<p><strong>«Луковица безопасности» (Security Onion) против «Артишока безопасности» (Security Artichoke):</strong></p>' +
          '<ul>' +
          '<li><strong>Луковица (выгодна защитнику):</strong> классический сетевой периметр — атакующему приходится пробивать <em>каждый слой последовательно</em> (файрвол &rarr; IPS &rarr; контент-фильтр &rarr; AAA &rarr; укреплённые хосты), чтобы добраться до данных.</li>' +
          '<li><strong>Артишок (выгоден атакующему):</strong> современные <strong>сети без границ (borderless networks)</strong> с облаками, VPN, смартфонами и IoT. Взломщику достаточно оторвать <em>отдельные «листья»</em> (например, взломать мобильное устройство, пароль или веб-приложение), минуя часть периметра.</li>' +
          '</ul>' +
          '<p><strong>Пять стратегий эшелонированной защиты:</strong> <strong>Layering</strong> (многослойность), <strong>Limiting</strong> (ограничение прав минимумом), <strong>Diversity</strong> (разнообразие вендоров и механизмов, чтобы одна техника не пробила всё), <strong>Obscurity</strong> (сокрытие ОС, версий и деталей ошибок) и <strong>Simplicity</strong> (просто изнутри, сложно снаружи — сложные системы часто ошибочно настраивают).</p>',
        table: {
          captionEn: 'Security Onion vs Artichoke & The 5 Defense Strategies',
          captionRu: 'Луковица против Артишока и 5 стратегий защиты',
          headersEn: ['Concept / Strategy', 'Definition & Course Example', 'Strategic Impact'],
          headersRu: ['Понятие / стратегия', 'Суть и пример из курса', 'Эффект для защиты'],
          rows: [
            ['Security Onion', 'Classic perimeter; attacker must peel EVERY layer sequentially', 'Benefits the defender'],
            ['Security Artichoke', 'Borderless network (cloud/mobile/IoT); attacker removes only SOME leaves', 'Benefits the attacker'],
            ['Layering', 'Secret docs on password-protected server inside locked building & electrified fence', 'Failure of one layer leaves others intact'],
            ['Limiting', 'Docs readable only in a monitored room by authorized staff', 'Reduces blast radius & insider misuse'],
            ['Diversity', 'Badge from vendor A + fingerprint scanner from vendor B', 'One bypass technique cannot defeat all layers'],
            ['Obscurity', 'Hide OS, equipment models, and detailed error messages', 'Denies reconnaissance details to attackers'],
            ['Simplicity', 'Simple inside for admins, complex outside for attackers', 'Prevents configuration mistakes (NOT fewer defenses)']
          ]
        },
        trap: {
          en: 'Exam Trap: Do NOT confuse the "Security Onion" perimeter analogy with the "Security Onion" Linux SOC distribution (M08/M21). Also, "Simplicity" does NOT mean deploying fewer safeguards—it means keeping configuration clean and manageable so admins do not misconfigure it.',
          ru: 'Ловушка экзамена: не путайте аналогию «луковицы» с дистрибутивом Security Onion для SOC (M08/M21). Стратегия Simplicity не означает «ставить меньше защит» — она про простоту администрирования без ошибок конфигурации.'
        },
        hook: {
          en: 'Onion = peel every ring from outside in. Artichoke = snap off just a few outer leaves (like a mobile phone) and reach the heart directly.',
          ru: 'Луковица — чистим кольцо за кольцом. Артишок — отрываем пару листьев сбоку (смартфон или IoT) и сразу добираемся до сердцевины.'
        }
      },
      {
        id: 'm11-3',
        num: '11.3',
        titleEn: 'Policy Hierarchy (Company, Employee, Security, AUP, BYOD, NDA, SLA) & Three Lines Model',
        titleRu: 'Иерархия политик (Company, Employee, Security, AUP, BYOD, NDA, SLA) и модель трёх линий',
        en: '<p><strong>Business Policies</strong> establish acceptable baselines so violations can be treated as potential breaches. Three distinct policy tiers govern organizations:</p>' +
          '<ul>' +
          '<li><strong>Company Policy:</strong> defines rules of conduct and responsibilities of employees and employers (behavior, attendance, dress code, workplace privacy).</li>' +
          '<li><strong>Employee Policy:</strong> written by HR covering salary, pay schedules, benefits, working hours, and vacations (signed upon hiring).</li>' +
          '<li><strong>Security Policy:</strong> defines security objectives, rules of user/admin behavior, system baselines, and legal consequences—backed by senior management. It encompasses six core sub-policies: <em>Identification &amp; Authentication</em>, <em>Password</em>, <em>Acceptable Use (AUP)</em>, <em>Remote Access</em>, <em>Network Maintenance</em> (OS/app updates), and <em>Incident Handling</em>.</li>' +
          '</ul>' +
          '<p><strong>AUP &amp; BYOD Governance:</strong> An <strong>Acceptable Use Policy (AUP)</strong> explicitly specifies permitted applications, websites, and network traffic; every employee must sign it and signed copies are retained. If users visit a new harmful site, the organization first updates the AUP and has everyone re-sign. A <strong>BYOD Policy</strong> decides in advance: program goals, eligible staff, supported devices, network access tiers, security personnel rights on personal devices, applicable regulations, and compromise safeguards. Daily BYOD best practices include unique passwords per device/account, manually turning off Wi-Fi/Bluetooth when unused, updates, backups, Find My Device with remote wipe, antivirus, and MDM.</p>' +
          '<p><strong>Document Hierarchy, Contracts &amp; Governance (L13):</strong> Policies sit atop <strong>Policy</strong> (<em>what</em> must be done) &rarr; <strong>Standard</strong> (mandatory technical/external norm) &rarr; <strong>Procedure</strong> (step-by-step <em>how</em>) &rarr; <strong>Guideline</strong> (optional best-practice recommendation). External legal instruments include <strong>NDAs (Non-Disclosure Agreements)</strong> binding staff/partners to secrecy, <strong>SLAs (Service Level Agreements)</strong> enforcing vendor/service uptime and response targets, and external <strong>Compliance Regulations</strong> (HIPAA, PCI DSS, GDPR, RK laws—legally binding liability rules that do <em>not</em> dictate which websites to block). Under the <strong>Three Lines Model</strong> (IIA 2020 / ISO 27001 A.5.2): <strong>Line 1</strong> = Operational/IT management owning daily controls; <strong>Line 2</strong> = InfoSec/Risk/Compliance oversight; <strong>Line 3</strong> = Independent Internal Audit.</p>',
        ru: '<p><strong>Бизнес-политики</strong> задают эталон допустимого поведения, нарушение которого сигнализирует о возможном инциденте. Различают три категории политик:</p>' +
          '<ul>' +
          '<li><strong>Политика компании (Company Policy):</strong> правила поведения и обязанности работников и работодателей (дисциплина, посещаемость, дресс-код, приватность).</li>' +
          '<li><strong>Кадровая политика (Employee Policy):</strong> составляется HR: зарплата, график выплат, льготы, рабочее время, отпуска.</li>' +
          '<li><strong>Политика безопасности (Security Policy):</strong> цели ИБ, правила поведения пользователей и админов, требования к системам и правовые последствия при поддержке руководства. Включает 6 блоков: <em>идентификация и аутентификация</em>, <em>пароли</em>, <em>политика допустимого использования (AUP)</em>, <em>удалённый доступ</em>, <em>обслуживание сети</em> и <em>обработка инцидентов</em>.</li>' +
          '</ul>' +
          '<p><strong>AUP и BYOD:</strong> <strong>AUP</strong> максимально конкретно перечисляет разрешённые приложения, сайты и типы трафика; каждый сотрудник подписывает её на весь срок работы. При появлении нового опасного сайта сначала обновляют AUP и переподписывают. <strong>BYOD-политика</strong> заранее определяет цели программы, список допущенных сотрудников/устройств, уровень доступа, права ИБ-персонала на личном устройстве, нормативы и план при взломе. Ежедневные практики BYOD: уникальные пароли, выключение Wi-Fi/Bluetooth, обновления, бэкапы, Find My Device с удалённым стиранием, антивирус и MDM.</p>' +
          '<p><strong>Иерархия документов, договоры и модель управления (L13):</strong> <strong>Политика (Policy — ЧТО)</strong> &rarr; <strong>Стандарт (Standard — обязательная норма)</strong> &rarr; <strong>Процедура (Procedure — пошагово КАК)</strong> &rarr; <strong>Руководство (Guideline — рекомендация)</strong>. Юридическую силу несут <strong>NDA</strong> (соглашение о неразглашении), <strong>SLA</strong> (соглашение об уровне сервиса/времени реакции) и внешнее <strong>Compliance</strong> (HIPAA, PCI DSS, GDPR, законы РК — задают ответственность, но не указывают, какие сайты блокировать). По <strong>модели трёх линий (Three Lines Model</strong>, IIA 2020): <strong>1-я линия</strong> — операционное управление и ИТ; <strong>2-я линия</strong> — служба ИБ, риски и комплаенс; <strong>3-я линия</strong> — независимый внутренний аудит.</p>',
        table: {
          captionEn: 'Governance Document Hierarchy & Policy Distinctions',
          captionRu: 'Иерархия нормативных документов и различие политик',
          headersEn: ['Document / Role', 'Author / Level', 'Purpose & Key Exam Cue'],
          headersRu: ['Документ / линия', 'Кто задаёт', 'Назначение и маркер экзамена'],
          rows: [
            ['Company Policy', 'Executive / Corporate', 'Rules of conduct & responsibilities of employees and employers'],
            ['Employee Policy', 'Human Resources (HR)', 'Salary, pay schedule, benefits, work hours, vacations'],
            ['Security Policy / AUP', 'InfoSec + Management', 'Security rules; AUP defines allowed apps, uses & traffic (signed)'],
            ['Policy vs Procedure', 'Policy = WHAT / Procedure = HOW', 'Policy: encrypt laptops; Procedure: step-by-step clicks to enable BitLocker'],
            ['NDA / SLA / Compliance', 'Legal / Vendor / Regulators', 'NDA = secrecy contract; SLA = uptime/response target; Compliance = binding law'],
            ['Three Lines Model (IIA)', '1st: Ops/IT, 2nd: InfoSec/Risk, 3rd: Audit', 'Separates control execution, risk oversight, and independent assurance']
          ]
        },
        trap: {
          en: 'Exam Trap: "Rules of conduct and responsibilities of employees and employers" = Company policy (NOT Security policy). "Salary and vacations" = Employee policy. BYOD distractors include "one password for all devices", "MAC filtering", and "disabling MDM".',
          ru: 'Ловушка экзамена: «правила поведения и обязанности работников и работодателей» — это Company policy. «Зарплата и отпуска» — Employee policy. В BYOD ловушками являются «единый пароль на все устройства», «MAC-фильтрация» и «отключение MDM».'
        },
        hook: {
          en: 'Company = how to behave; Employee = pay & holidays; Security/AUP = what traffic/apps are allowed. Policy says WHAT; Procedure says HOW.',
          ru: 'Company — как себя вести, Employee — зарплата и отпуск, Security/AUP — правила защиты и трафика. Политика говорит ЧТО, процедура — КАК.'
        }
      },
      {
        id: 'm11-4',
        num: '11.4',
        titleEn: 'Asset Management, Classification, Standardization & 5-Stage Asset Lifecycle',
        titleRu: 'Управление активами, классификация, стандартизация и 5 стадий жизненного цикла',
        en: '<p><strong>Asset Management</strong> is the ongoing process of inventorying all organizational assets (hardware, software, data, mobile staff, cloud, virtual systems) and implementing policies to protect them. It is critical for growing or merging organizations because it <strong>identifies the ever-increasing attack surface</strong>. An asset database tracks network devices, workstations, and their operating systems—never user passwords, groups, or financial purchase audit trails.</p>' +
          '<p><strong>Asset Classification (4 Steps):</strong> assigns resources into groups based on shared sensitivity so critical data receives the strongest safeguards (never treat all data identically):</p>' +
          '<ol>' +
          '<li><strong>Identification Category:</strong> information, software, physical assets, or services.</li>' +
          '<li><strong>Ownership:</strong> assign a formal Data/Asset Owner responsible for each asset (<code>ISO 27001 A.5.12/13</code>).</li>' +
          '<li><strong>Classification Criteria:</strong> evaluate confidentiality, business value, time sensitivity, access rights, and destruction rules.</li>' +
          '<li><strong>Classification Schema:</strong> apply consistent enterprise labeling (e.g., L13 tiers: <em>Public, Internal, Confidential, Restricted</em>).</li>' +
          '</ol>' +
          '<p><strong>Asset Standardization:</strong> selects specific approved hardware and software products across the company. Standardized hardware guarantees fast component replacement on failure, lowers required specialist expertise, and cuts maintenance and spare-parts inventory costs.</p>' +
          '<p><strong>Five-Stage Asset Lifecycle:</strong> (1) <strong>Procurement</strong> (justified purchase &amp; inventory registration) &rarr; (2) <strong>Deployment</strong> (assemble, inspect, test, affix <strong>barcodes/asset tags</strong>, move from stock to in-use) &rarr; (3) <strong>Utilization</strong> (<strong>the longest stage</strong>: ongoing monitoring, daily patch rollouts, software upgrades, license tracking, audits) &rarr; (4) <strong>Maintenance</strong> (modify or upgrade outdated hardware to extend useful life) &rarr; (5) <strong>Disposal</strong> (<strong>securely wipe ALL data</strong> per <code>NIST SP 800-88</code>, salvage parts, dispose hazardous components safely).</p>',
        ru: '<p><strong>Управление активами (Asset Management)</strong> — полная инвентаризация всех активов компании (включая мобильных сотрудников, облачные и виртуальные сервисы) и разработка политик их защиты. Для растущей или объединяющейся компании это критично, так как позволяет увидеть <strong>постоянно растущую поверхность атаки (attack surface)</strong>. В базе активов хранят сведения о сетевых устройствах, рабочих станциях и их ОС (но не пароли, группы или историю бухгалтерских закупок).</p>' +
          '<p><strong>Классификация активов (4 шага):</strong> распределяет ресурсы по группам важности, чтобы наиболее критичная информация получала самую строгую защиту:</p>' +
          '<ol>' +
          '<li><strong>Категория:</strong> информационные, программные, физические активы или сервисы.</li>' +
          '<li><strong>Владелец (Owner):</strong> назначение ответственного за каждый актив (<code>ISO 27001 A.5.12/13</code>).</li>' +
          '<li><strong>Критерии:</strong> конфиденциальность, ценность, актуальность во времени, права доступа, правила уничтожения.</li>' +
          '<li><strong>Единая схема (Schema):</strong> согласованная маркировка по всей организации (например, уровни L13: <em>Public, Internal, Confidential, Restricted</em>).</li>' +
          '</ol>' +
          '<p><strong>Стандартизация активов:</strong> выбор конкретных одобренных моделей оборудования и ПО. Стандартизированную деталь легко и быстро заменить при сбое, требуется меньше узкой экспертизы, а затраты на обслуживание и склад запчастей снижаются.</p>' +
          '<p><strong>Пять стадий жизненного цикла актива:</strong> (1) <strong>Procurement (Закупка)</strong> — покупка и запись в инвентарь &rarr; (2) <strong>Deployment (Ввод)</strong> — сборка, тест, наклейка <strong>штрихкодов/меток</strong>, перевод в работу &rarr; (3) <strong>Utilization (Использование)</strong> — <strong>самая долгая стадия</strong>: эксплуатация, раскатка патчей, лицензии, аудиты &rarr; (4) <strong>Maintenance (Обслуживание)</strong> — модернизация устаревшего железа для продления срока службы &rarr; (5) <strong>Disposal (Утилизация)</strong> — <strong>полное стирание всех данных</strong> (<code>NIST SP 800-88</code>), разбор и безопасная утилизация.</p>',
        table: {
          captionEn: 'Asset Lifecycle Stages vs Course Activity Examples',
          captionRu: 'Стадии жизненного цикла актива и экзаменационные примеры',
          headersEn: ['Lifecycle Stage', 'Primary Definition', 'Course Activity / Exam Example'],
          headersRu: ['Стадия', 'Определение', 'Пример из активности курса'],
          rows: [
            ['1. Procurement', 'Justified purchase and entry into inventory', 'Receiving a newly purchased batch of laptops'],
            ['2. Deployment', 'Inspect, test, apply barcode/tag, move to in-use', 'Attaching barcode asset tags to workstations'],
            ['3. Utilization', 'Longest stage: daily operation, patches, licenses, audits', 'Deploying routine OS/application security patches'],
            ['4. Maintenance', 'Modify or upgrade to extend asset lifespan', 'Upgrading RAM/SSD on aging hardware'],
            ['5. Disposal', 'Wipe ALL data, salvage parts, follow e-waste rules', 'Decommissioning & wiping a broken/obsolete server']
          ]
        },
        trap: {
          en: 'Exam Trap: Attaching barcodes happens in Deployment (NOT Procurement). Rolling out routine patches happens in Utilization, while upgrading aging hardware happens in Maintenance. Never "treat all data equally" when classifying catalogued data.',
          ru: 'Ловушка экзамена: наклейка штрихкодов — это Deployment (а не Procurement). Регулярные патчи — Utilization, а апгрейд устаревшего железа — Maintenance. Нельзя выбирать «обращаться со всеми данными одинаково» при классификации.'
        },
        hook: {
          en: 'Smartphone lifecycle: Buy (Procurement) -> Unbox & sticker (Deployment) -> Use for years & update (Utilization) -> Swap battery (Maintenance) -> Factory wipe & recycle (Disposal).',
          ru: 'Жизнь телефона: купил (Procurement) -> распаковал и наклеил метку (Deployment) -> пользуешься годами и ставишь патчи (Utilization) -> поменял батарею (Maintenance) -> стёр до нуля и сдал (Disposal).'
        }
      },
      {
        id: 'm11-5',
        num: '11.5',
        titleEn: 'Configuration Management, Baselines, Documentation & Change Audits',
        titleRu: 'Управление конфигурацией, эталоны (Baselines), документация и аудит изменений',
        en: '<p><strong>Configuration Management</strong> is the formal discipline of identifying, controlling, and auditing a system\'s implementation and any modifications made to its approved baseline; specifically, it governs the <strong>inventory and control of hardware and software configurations</strong>.</p>' +
          '<p>A <strong>Baseline Configuration</strong> is the documented, security-hardened set of standard settings that acts as the master template for building and auditing all similar systems (e.g., corporate Windows laptops or edge Cisco routers). To maintain an accurate baseline, organizations maintain supporting documentation: physical and logical <strong>network diagrams</strong>, <strong>cabling schematics</strong>, <strong>application specifications</strong>, <strong>device naming standards</strong>, and an <strong>IP addressing schema</strong>.</p>' +
          '<p><strong>Core OS Hardening Baseline Steps:</strong> (1) enable local/centralized logging and security auditing, (2) rename/replace default administrative accounts and passwords, (3) enforce strong account and lockout policies, and (4) restrict file-system access permissions per least privilege.</p>' +
          '<p><strong>Continuous Change Control (L5):</strong> Unapproved configuration drift opens silent backdoors. Organizations track deviations via automated diffing (e.g., <code>Netwrix Change Tracker</code> and the 5-step change-control methodology), continuously remediate flaws per <strong>CIS Control 7</strong>, and conduct formal configuration and security audits <strong>at least once a month</strong>.</p>',
        ru: '<p><strong>Управление конфигурацией (Configuration Management)</strong> — это выявление, контроль и аудит реализации системы и любых отклонений от утверждённого эталона; ключевая суть процесса — <strong>учёт и контроль конфигураций аппаратного и программного обеспечения</strong>.</p>' +
          '<p><strong>Базовая конфигурация (Baseline)</strong> — документированный эталонный набор настроек, по которому разворачивают и проверяют все однотипные системы. Его дополняет обязательная документация: логические и физические схемы сети, кабельные журналы, спецификации приложений, стандарты именования хостов и <strong>IP-схема</strong>.</p>' +
          '<p><strong>Шаги базового укрепления ОС:</strong> (1) включить логирование и аудит, (2) сменить стандартные имена и пароли учётных записей, (3) задать политики паролей и блокировки, (4) настроить права доступа на уровне файлов и папок.</p>' +
          '<p><strong>Непрерывный контроль изменений (L5):</strong> Несанкционированный дрейф настроек (configuration drift) создаёт скрытые дыры. Изменения отслеживают инструментами сравнения (например, <code>Netwrix Change Tracker</code>), уязвимости закрывают по <strong>CIS Control 7</strong>, а формальный аудит проводят <strong>не реже одного раза в месяц</strong>.</p>',
        code: {
          label: 'Cisco IOS & Windows Baseline Comparison / Export',
          content: '! Cisco IOS: compare running configuration against saved golden baseline\nR1# show archive config differences flash:baseline.cfg system:running-config\n+hostname R1-EDGE\n-snmp-server community public RO   ! unauthorized deviation flagged\n\n! Windows: export local security baseline template\nC:\\> secedit /export /cfg C:\\baseline.inf\nC:\\> secedit /analyze /db C:\\audit.sdb /cfg C:\\baseline.inf'
        },
        trap: {
          en: 'Exam Trap: "Deals with the inventory and control of hardware and software configurations" = Configuration Management (NOT Asset Management, Risk Management, or Vulnerability Management).',
          ru: 'Ловушка экзамена: «учёт и контроль аппаратных и программных конфигураций» — это Configuration Management, а не Asset Management и не Risk Management.'
        },
        hook: {
          en: 'Baseline = the master recipe card in a franchise kitchen; Configuration Management = checking that no chef secretly alters the ingredients.',
          ru: 'Baseline — эталонная технологическая карта шеф-повара; Configuration Management — регулярная проверка, что никто тайно не поменял рецепт.'
        }
      },
      {
        id: 'm11-6',
        num: '11.6',
        titleEn: 'Audit Logs vs Access Logs, OS vs App Security Logs & Protocol Analyzers',
        titleRu: 'Журналы Audit vs Access, логи ОС и приложений, управление логами и анализаторы протоколов',
        en: '<p>A <strong>log</strong> records system and network events sequentially as they occur, giving responders visibility into how an attack unfolded and which controls held or failed. <strong>Log Management</strong> requires formal procedures across five phases: <strong>Generate &rarr; Transmit &rarr; Store &rarr; Analyze &rarr; Dispose</strong>.</p>' +
          '<p><strong>Key Log Distinctions (Exam Tested):</strong></p>' +
          '<ul>' +
          '<li><strong>Audit Log vs. Access Log:</strong> An <strong>audit log</strong> records user authentication attempts (logons, failed logins, privilege checks); an <strong>access log</strong> records requests for specific files or web/data resources.</li>' +
          '<li><strong>Operating System Logs vs. Application Security Logs:</strong> <strong>OS logs</strong> are written by the operating system itself—tracking client requests, server responses (successful/failed logins), and usage metrics such as transaction counts and sizes. <strong>Application security logs</strong> are written by <em>security software</em> that detects malicious app behavior (e.g., alerting when Microsoft Word tries to connect to the Internet) and are used for auditing, trend analysis, and compliance evidence.</li>' +
          '</ul>' +
          '<p><strong>Protocol Analyzers (Packet Sniffers):</strong> intercept and log live wired and wireless traffic, capturing full frames and decoding header/payload fields for traffic logging, troubleshooting, detecting misuse/intrusions, and isolating exploited hosts. Major tools include <strong>Wireshark</strong> (GUI), <strong>tcpdump</strong> (CLI), <strong>Ettercap</strong> (LAN/MitM), <strong>Kismet</strong> (wireless), <strong>ngrep</strong> (packet grep), <strong>ntop</strong> (traffic statistics), and <strong>EtherApe</strong> (visual connection graph).</p>',
        ru: '<p><strong>Журнал событий (Log)</strong> последовательно фиксирует события по мере их возникновения, позволяя восстановить ход атаки и проверить работу защитных механизмов. <strong>Управление логами (Log Management)</strong> охватывает 5 стадий: <strong>Создание (Generate) &rarr; Передача (Transmit) &rarr; Хранение (Store) &rarr; Анализ (Analyze) &rarr; Уничтожение (Dispose)</strong>.</p>' +
          '<p><strong>Ключевые различия типов журналов:</strong></p>' +
          '<ul>' +
          '<li><strong>Audit log против Access log:</strong> <strong>Audit log</strong> фиксирует попытки аутентификации (входы/ошибки входа), а <strong>Access log</strong> — запросы к конкретным файлам и ресурсам.</li>' +
          '<li><strong>Журнал ОС против журнала безопасности приложения:</strong> <strong>OS log</strong> пишет сама операционная система (запросы клиентов, ответы сервера при входе, количество и объём транзакций). <strong>Application security log</strong> пишет <em>защитное ПО</em>, выявившее аномалию (например, Word пытается выйти в интернет), и применяется для аудита, анализа трендов и отчётности соответствия.</li>' +
          '</ul>' +
          '<p><strong>Анализаторы протоколов (снифферы пакетов):</strong> перехватывают и разбирают каждый пакет в проводных и беспроводных сетях для логирования трафика, поиска неисправностей, обнаружения вторжений и изоляции скомпрометированных узлов. Инструменты: <strong>Wireshark</strong> (графический), <strong>tcpdump</strong> (консольный), <strong>Ettercap</strong> (LAN/MitM), <strong>Kismet</strong> (Wi-Fi), <strong>ngrep</strong> (поиск по пакетам), <strong>ntop</strong> (статистика трафика) и <strong>EtherApe</strong> (граф соединений).</p>',
        table: {
          captionEn: 'Comparison of Log Types & Protocol Analyzer Tools',
          captionRu: 'Сравнение типов журналов и анализаторов протоколов',
          headersEn: ['Log / Tool', 'Generated By / Category', 'What It Captures / Primary Purpose'],
          headersRu: ['Журнал / инструмент', 'Кто создаёт / класс', 'Что фиксирует / назначение'],
          rows: [
            ['Audit Log', 'Auth subsystem / OS', 'User authentication attempts (success & failure)'],
            ['Access Log', 'File / Web service', 'Requests for specific files, URLs, or resources'],
            ['Operating System Log', 'Operating System', 'Logons + usage volume (number & size of transactions)'],
            ['Application Security Log', 'Security software', 'Malicious app actions (e.g., Word reaching Internet); compliance'],
            ['Wireshark / tcpdump', 'Protocol Analyzer', 'Packet capture & decoding (GUI / CLI); isolates exploited hosts'],
            ['Kismet / Ettercap / ngrep', 'Protocol Analyzer', 'Wi-Fi capture (Kismet), LAN MitM (Ettercap), regex match (ngrep)']
          ]
        },
        code: {
          label: 'Linux Audit/Access Log Triage & Packet Inspection (tcpdump / ngrep)',
          content: '$ sudo grep "Failed password" /var/log/auth.log | tail -2   # Audit log\nOct 15 03:12:40 secOps sshd[2210]: Failed password for root from 45.13.9.2\n$ tail -1 /var/log/nginx/access.log                            # Access log\n10.0.0.7 - - [15/Oct/2026:10:02:11] "GET /reports/q3.pdf HTTP/1.1" 200 51234\n$ sudo tcpdump -i enp0s3 -c 2 port 53                          # Protocol analyzer\n$ sudo ngrep -q "password" tcp port 23'
        },
        trap: {
          en: 'Exam Trap: Classify OS vs App Security logs by WHAT happened, not the app name—failed OS logins = OS log, while Word trying to reach the Internet = Application Security log. Tool in the protocol analyzer category = Wireshark (NOT SIEM, SPAN, or SNMP).',
          ru: 'Ловушка экзамена: различайте лог ОС и лог безопасности приложения по событию: неудачные входы в ОС — это OS log; попытка Word выйти в интернет — Application security log. Для сбора типов трафика в категории анализаторов протоколов выбирайте Wireshark (не SIEM, SPAN и не SNMP).'
        },
        hook: {
          en: 'Audit log = who knocked on the front door; Access log = which filing cabinets they opened. Protocol analyzer = microscope for network packets.',
          ru: 'Audit log — кто стучался в дверь; Access log — какие файлы открывали. Анализатор протоколов — микроскоп для сетевых пакетов.'
        }
      },
      {
        id: 'm11-7',
        num: '11.7',
        titleEn: 'Risk Management (ISO 27005:2022), Treatment Options (E-R-S-A) & DPIA (L12)',
        titleRu: 'Управление рисками (ISO 27005:2022), стратегии обработки (E-R-S-A) и DPIA (L12)',
        en: '<p><strong>Event vs. Incident vs. Personal Data Breach (L12):</strong> Under <code>ISO 27000</code>, <code>GDPR Art. 4(12)</code>, and <code>RK Law 94-V</code>, an <strong>Event</strong> is any observable occurrence in a system; an <strong>Incident</strong> is an adverse event that threatens confidentiality, integrity, availability, or violates security policy; and a <strong>Personal Data Breach</strong> is a security breach leading to accidental or unlawful destruction, loss, alteration, unauthorized disclosure of, or access to personal data.</p>' +
          '<p><strong>5-Step Risk Management Process (<code>ISO 27005:2022</code> / <code>ISO 27001:2022</code>):</strong> (1) Establish context &amp; risk acceptance criteria, (2) Identify assets, threats, vulnerabilities &amp; controls, (3) Analyze risk qualitatively (<code>Risk = Likelihood &times; Impact</code> on a 3&times;3 or 5&times;5 matrix) or quantitatively (<code>ALE = SLE &times; ARO</code>), (4) Evaluate &amp; prioritize against thresholds, and (5) Treat risk—recording every decision, Risk Owner, and remaining <strong>Residual Risk</strong> in a formal <strong>Risk Register</strong>.</p>' +
          '<p><strong>Four Risk Treatment Options:</strong> <strong>Modify / Reduce (Mitigate)</strong> by applying security controls; <strong>Avoid / Eliminate</strong> by stopping the risky activity; <strong>Share / Transfer</strong> via cyber insurance or outsourcing; and <strong>Retain / Accept</strong> when mitigation cost exceeds potential loss. Because risk can never be zero, the ultimate goal is minimizing impact and likelihood.</p>' +
          '<p><strong>IS Risk Assessment vs. DPIA (<code>GDPR Art. 35–36</code>):</strong> An IS Risk Assessment protects <em>organizational assets</em> (CIA), whereas a <strong>Data Protection Impact Assessment (DPIA)</strong> evaluates risks to the <em>rights and freedoms of natural persons</em> before high-risk PII processing (large-scale profiling, sensitive data, surveillance). Under Art. 36, if high residual risk cannot be mitigated, the controller must consult the supervisory authority beforehand.</p>',
        ru: '<p><strong>Событие, инцидент и утечка персональных данных (L12):</strong> Согласно <code>ISO 27000</code>, <code>GDPR Art. 4(12)</code> и <code>Закону РК № 94-V</code>, <strong>Событие (Event)</strong> — любой наблюдаемый факт в системе; <strong>Инцидент (Incident)</strong> — нежелательное событие, нарушающее конфиденциальность, целостность, доступность или политику ИБ; <strong>Утечка ПДн (Personal Data Breach)</strong> — нарушение защиты, ведущее к уничтожению, утрате, изменению или несанкционированному раскрытию/доступу к персональным данным.</p>' +
          '<p><strong>5 шагов управления рисками (<code>ISO 27005:2022</code> / <code>ISO 27001:2022</code>):</strong> (1) Определение контекста и критериев допустимости, (2) Идентификация активов, угроз и уязвимостей, (3) Качественный (<code>Risk = Likelihood &times; Impact</code>, матрица 3&times;3) или количественный (<code>ALE = SLE &times; ARO</code>) анализ, (4) Оценка и приоритизация, (5) Обработка риска с фиксацией владельца и <strong>остаточного риска (Residual Risk)</strong> в <strong>Реестре рисков (Risk Register)</strong>.</p>' +
          '<p><strong>Четыре стратегии обработки рисков:</strong> <strong>Modify / Reduce</strong> (снизить контролями), <strong>Avoid / Eliminate</strong> (избежать/отказаться от деятельности), <strong>Share / Transfer</strong> (передать через страхование или аутсорсинг) и <strong>Retain / Accept</strong> (принять остаточный риск). Абсолютного нуля риска не бывает — цель состоит в минимизации ущерба.</p>' +
          '<p><strong>Оценка рисков ИБ против DPIA (<code>GDPR Art. 35–36</code>):</strong> Оценка рисков ИБ защищает <em>активы компании</em>, тогда как <strong>DPIA (Оценка воздействия на защиту данных)</strong> оценивает риски для <em>прав и свобод субъектов ПДн</em> при высокорисковой обработке (профайлинг, биометрия, массовое наблюдение). По ст. 36, если высокий остаточный риск сохраняется, нужна предварительная консультация с регулятором.</p>',
        table: {
          captionEn: '4 Risk Treatment Options & IS Risk Assessment vs DPIA',
          captionRu: '4 стратегии обработки риска и сравнение оценки рисков ИБ с DPIA',
          headersEn: ['Strategy / Assessment', 'Action / Focus', 'Example / Standard'],
          headersRu: ['Стратегия / оценка', 'Действие / фокус', 'Пример / стандарт'],
          rows: [
            ['Modify / Reduce (Mitigate)', 'Lower likelihood or impact with controls', 'Deploy MFA, patching, encryption'],
            ['Avoid / Eliminate', 'Discontinue the risky activity/system', 'Shut down legacy unpatchable portal'],
            ['Share / Transfer', 'Shift financial burden to third party', 'Cyber insurance, managed cloud SLA'],
            ['Retain / Accept', 'Acknowledge residual risk formally', 'Risk Register sign-off by management'],
            ['IS Risk vs DPIA', 'IS = org assets (CIA); DPIA = human rights/PII', 'ISO 27005:2022 vs GDPR Art. 35–36']
          ]
        },
        trap: {
          en: 'Exam Trap: "Ignore risk" is NEVER a valid risk treatment option—only Avoid/Eliminate, Reduce/Modify, Share/Transfer, and Retain/Accept. Also, security controls reduce risk—they never eliminate 100% of risk completely.',
          ru: 'Ловушка экзамена: варианта «игнорировать риск» не существует (есть только Avoid, Reduce, Share, Accept). Контроли снижают риск, но никогда не сводят его к 100% нулю.'
        },
        hook: {
          en: 'E-R-S-A = Eliminate, Reduce, Share, Accept (or M-A-S-R in ISO 27005: Modify, Avoid, Share, Retain). Risk Register = the master ledger of every risk and its owner.',
          ru: 'E-R-S-A (Устранить, Снизить, Передать, Принять) или M-A-S-R в ISO 27005 (Modify, Avoid, Share, Retain). Реестр рисков — главная книга учёта всех угроз и их владельцев.'
        }
      },
      {
        id: 'm11-8',
        num: '11.8',
        titleEn: 'Incident Response (NIST SP 800-61r3, SANS PICERL) & Breach Notification Laws (L12)',
        titleRu: 'Реагирование на инциденты (NIST SP 800-61r3, SANS PICERL) и сроки уведомления об утечках (L12)',
        en: '<p>Modern Incident Response (IR) follows <strong><code>NIST SP 800-61 Rev. 3 (2025)</code></strong> (aligned with NIST CSF 2.0 Govern-Identify-Protect-Detect-Respond-Recover), <strong><code>ISO/IEC 27035-1:2023</code></strong>, and <strong><code>SANS PICERL</code></strong> across six operational stages:</p>' +
          '<ol>' +
          '<li><strong>Prepare:</strong> build CSIRT/SOC playbooks, contact trees, forensic jump kits, backups, and tabletop drills.</li>' +
          '<li><strong>Detect:</strong> triage alerts across <strong>4 severity levels</strong> (Low, Medium, High, Critical) using SIEM/EDR.</li>' +
          '<li><strong>Contain:</strong> isolate affected hosts/segments (short-term network isolation vs. long-term clean rebuild) without destroying volatile RAM evidence.</li>' +
          '<li><strong>Eradicate:</strong> remove malware, revoke compromised keys/accounts, and patch the root vulnerability.</li>' +
          '<li><strong>Recover:</strong> restore services from verified clean backups, monitor closely for re-infection.</li>' +
          '<li><strong>Learn (Post-Incident):</strong> conduct blameless lessons-learned review, update detections/policies, track KPIs (<strong>MTTD</strong>, <strong>MTTR</strong>, % findings fixed).</li>' +
          '</ol>' +
          '<p><strong>Mandatory Breach Notification Timelines (L12):</strong></p>' +
          '<ul>' +
          '<li><strong>Kazakhstan Law No. 94-V ("On Personal Data"):</strong> notify the authorized personal-data body within <strong>1 working day</strong> of breach discovery; under the <strong>2026 Notification Rules</strong>, affected citizens are notified via <strong>eGov / SMS</strong>.</li>' +
          '<li><strong>Kazakhstan Law No. 418-V ("On Informatization"):</strong> report cybersecurity/IS incidents to <strong>KZ-CERT / NCC IS (National Coordination Center for IS) / Operational IS Centers (OISC)</strong> within <strong>3 hours</strong>.</li>' +
          '<li><strong>EU GDPR:</strong> notify the supervisory authority within <strong>72 hours</strong> (Art. 33) and notify affected individuals <em>without undue delay</em> when high risk exists (Art. 34).</li>' +
          '<li><strong>EU NIS2 Directive (Art. 23):</strong> <strong>24 hours</strong> early warning &rarr; <strong>72 hours</strong> incident assessment &rarr; <strong>1 month</strong> final report.</li>' +
          '</ul>' +
          '<p><strong>Lessons from Major Cases (L12/L13):</strong> <strong>Equifax (2017)</strong> missed an Apache Struts patch (<code>CVE-2017-5638</code>), stayed breached <strong>76 days</strong> undetected (147M exposed, $1.38B+ cost); <strong>Maersk NotPetya (2017)</strong> lost all domain controllers globally except one offline DC in Ghana; <strong>Uber (2016)</strong> hid a 57M-record breach as a "bug bounty," leading to criminal obstruction charges.</p>',
        ru: '<p>Современное реагирование на инциденты (IR) опирается на <strong><code>NIST SP 800-61 Rev. 3 (2025)</code></strong>, <strong><code>ISO/IEC 27035-1:2023</code></strong> и <strong><code>SANS PICERL</code></strong> и включает 6 этапов:</p>' +
          '<ol>' +
          '<li><strong>Prepare (Подготовка):</strong> разработка плейбуков, списков контактов, наборов криминалистики, резервных копий и учений.</li>' +
          '<li><strong>Detect (Обнаружение):</strong> сбор и сортировка алертов по <strong>4 уровням критичности</strong> через SIEM/EDR.</li>' +
          '<li><strong>Contain (Сдерживание):</strong> изоляция заражённых узлов и сегментов (без уничтожения улик в ОЗУ).</li>' +
          '<li><strong>Eradicate (Искоренение):</strong> удаление вредоноса, отзыв скомпрометированных ключей и закрытие первопричины (уязвимости).</li>' +
          '<li><strong>Recover (Восстановление):</strong> возврат систем из чистых проверенных копий и усиленный мониторинг.</li>' +
          '<li><strong>Learn (Уроки):</strong> пост-инцидентный разбор, обновление правил защиты и расчёт KPI (<strong>MTTD</strong>, <strong>MTTR</strong>, % закрытых проблем).</li>' +
          '</ol>' +
          '<p><strong>Обязательные сроки уведомления об инцидентах и утечках (L12):</strong></p>' +
          '<ul>' +
          '<li><strong>Закон РК № 94-V («О персональных данных»):</strong> уведомление уполномоченного органа в течение <strong>1 рабочего дня</strong>; по <strong>Правилам 2026 года</strong> граждане уведомляются через <strong>eGov / SMS</strong>.</li>' +
          '<li><strong>Закон РК № 418-V («Об информатизации»):</strong> сообщение об инциденте ИБ в <strong>KZ-CERT / ГТС (НКЦ ИБ) / ОЦОИБ</strong> в течение <strong>3 часов</strong>.</li>' +
          '<li><strong>GDPR (ЕС):</strong> <strong>72 часа</strong> регулятору (ст. 33) и без неоправданной задержки субъектам ПДн при высоком риске (ст. 34).</li>' +
          '<li><strong>NIS2 (ЕС, ст. 23):</strong> <strong>24 часа</strong> раннее предупреждение &rarr; <strong>72 часа</strong> отчёт об инциденте &rarr; <strong>1 месяц</strong> финальный отчёт.</li>' +
          '</ul>' +
          '<p><strong>Кейсы провалов:</strong> <strong>Equifax (2017)</strong> не пропатчил <code>CVE-2017-5638</code> и 76 дней не замечал взлом (147 млн пострадавших, $1,38+ млрд потерь); <strong>Maersk NotPetya (2017)</strong> спасла одна отключённая копия контроллера домена в Гане; сокрытие утечки в <strong>Uber (2016)</strong> привело к уголовному приговору для CISO.</p>',
        table: {
          captionEn: 'Mandatory Breach Notification Deadlines (RK, GDPR, NIS2)',
          captionRu: 'Сроки обязательного уведомления об инцидентах (РК, GDPR, NIS2)',
          headersEn: ['Regulation', 'Recipient / Authority', 'Mandatory Deadline'],
          headersRu: ['Закон / директива', 'Кому направляется', 'Обязательный срок'],
          rows: [
            ['RK Law 94-V (Personal Data)', 'Authorized body (+ subjects via eGov/SMS per 2026 Rules)', '1 working day from discovery'],
            ['RK Law 418-V (Informatization)', 'KZ-CERT / NCC IS / Operational IS Centers', '3 hours for IS incidents'],
            ['GDPR Art. 33 & 34', 'Supervisory authority (Art. 33) / Individuals (Art. 34)', '72 hours / Without undue delay'],
            ['EU NIS2 Art. 23', 'CSIRT / Competent authority', '24h early warning -> 72h notice -> 1 mo final report']
          ]
        },
        trap: {
          en: 'Exam Trap: Do NOT mix up RK Law 94-V (1 working day for personal data breaches) and RK Law 418-V (3 hours to KZ-CERT/NCC IS for IS incidents), nor GDPR (72h) vs NIS2 (24h/72h/1mo).',
          ru: 'Ловушка экзамена: не путайте сроки РК: Закон 94-V (утечка ПДн) — 1 рабочий день, Закон 418-V (инцидент ИБ в KZ-CERT/НКЦ ИБ) — 3 часа. В ЕС: GDPR — 72 ч, NIS2 — 24 ч / 72 ч / 1 месяц.'
        },
        hook: {
          en: 'PICERL = Prepare, Identify/Detect, Contain, Eradicate, Recover, Lessons learned. Deadlines: 3h (RK 418-V) < 1 working day (RK 94-V) < 24h (NIS2) < 72h (GDPR).',
          ru: 'PICERL = Подготовка, Обнаружение, Сдерживание, Искоренение, Восстановление, Уроки. Сроки: 3 ч (418-V) < 1 р.д. (94-V) < 24 ч (NIS2) < 72 ч (GDPR).'
        }
      },
      {
        id: 'm11-9',
        num: '11.9',
        titleEn: 'Business Impact Analysis (RPO, RTO, MTD), BCP vs DRP & Recovery Sites (L13)',
        titleRu: 'Анализ влияния на бизнес (BIA: RPO, RTO, MTD), BCP/DRP и резервные площадки (L13)',
        en: '<p>A <strong>Business Impact Analysis (BIA)</strong> identifies mission-critical processes, maps dependencies, and defines recovery time/data thresholds:</p>' +
          '<ul>' +
          '<li><strong>RPO (Recovery Point Objective):</strong> maximum acceptable data loss measured backward in time from the outage (e.g., an RPO of 15 minutes mandates replication or snapshots at least every 15 minutes).</li>' +
          '<li><strong>RTO (Recovery Time Objective):</strong> maximum targeted duration to restore IT services and resume operations after a disruption.</li>' +
          '<li><strong>MTD (Maximum Tolerable Downtime):</strong> maximum total outage duration before the organization suffers irreversible financial, legal, or reputational damage. <strong>Mandatory engineering invariant: <code>RTO &lt; MTD</code></strong> (with <code>WRT</code> work recovery time fitting inside the remaining margin).</li>' +
          '</ul>' +
          '<p><strong>BCP vs. DRP &amp; Recovery Sites:</strong> A <strong>Business Continuity Plan (BCP)</strong> keeps overarching business operations running (staff relocation, manual fallback workflows, crisis communications), whereas a <strong>Disaster Recovery Plan (DRP)</strong> focuses technically on restoring IT infrastructure, servers, networks, and data. Alternate sites trade speed against cost: <strong>Hot Site</strong> (fully provisioned hardware, power, live data replication—minutes/hours recovery, highest cost), <strong>Warm Site</strong> (racks, cooling, servers/network ready, requires restoring data from backups—hours/days), and <strong>Cold Site</strong> (empty space with power/HVAC, no pre-installed IT hardware—weeks, lowest cost).</p>' +
          '<p><strong>Four Plan Testing Levels (escalating realism):</strong> <strong>Checklist Review</strong> &rarr; <strong>Tabletop Exercise</strong> (paper walkthrough) &rarr; <strong>Simulation Test</strong> (live partial failover) &rarr; <strong>Full Interruption Test</strong> (live cutover shutting down primary site).</p>',
        ru: '<p><strong>Анализ влияния на бизнес (BIA)</strong> выявляет критичные бизнес-процессы, их зависимости и задаёт целевые пороги восстановления:</p>' +
          '<ul>' +
          '<li><strong>RPO (Recovery Point Objective):</strong> максимально допустимый объём потери данных, отсчитываемый назад во времени (например, RPO = 15 минут требует бэкапов/репликации каждые 15 минут).</li>' +
          '<li><strong>RTO (Recovery Time Objective):</strong> целевое максимальное время восстановления работоспособности ИТ-сервиса после сбоя.</li>' +
          '<li><strong>MTD (Maximum Tolerable Downtime):</strong> предельно допустимый простой бизнеса, после которого наступает необратимый ущерб. <strong>Обязательное правило проектирования: <code>RTO &lt; MTD</code></strong>.</li>' +
          '</ul>' +
          '<p><strong>BCP против DRP и типы резервных площадок:</strong> <strong>BCP</strong> обеспечивает непрерывность всего бизнеса (персонал, офисы, обходные процессы), а <strong>DRP</strong> восстанавливает конкретную ИТ-инфраструктуру. Резервные площадки: <strong>Hot Site (горячая)</strong> — полностью готова с актуальной репликацией данных (быстрейший запуск, самая дорогая); <strong>Warm Site (тёплая)</strong> — есть стойки, каналы и серверы, но нужно загрузить данные из бэкапов; <strong>Cold Site (холодная)</strong> — пустое помещение с питанием и вентиляцией (долгое развёртывание, самая дешёвая).</p>' +
          '<p><strong>Четыре уровня тестирования планов:</strong> <strong>Checklist</strong> (сверка списков) &rarr; <strong>Tabletop</strong> (кабинетный разбор сценария) &rarr; <strong>Simulation</strong> (частичный тест переключения) &rarr; <strong>Full Interruption</strong> (полная остановка основной площадки с переводом нагрузки).</p>',
        table: {
          captionEn: 'Recovery Sites (Hot / Warm / Cold) & BIA Metrics Comparison',
          captionRu: 'Сравнение резервных площадок и метрик BIA',
          headersEn: ['Site / Metric', 'Readiness / Meaning', 'Recovery Speed & Cost'],
          headersRu: ['Площадка / метрика', 'Готовность / суть', 'Скорость и стоимость'],
          rows: [
            ['Hot Site', 'Full hardware, software & live replicated data ready', 'Fastest (minutes–hours); Highest cost'],
            ['Warm Site', 'Hardware & connectivity ready; data loaded from backups', 'Medium (hours–days); Moderate cost'],
            ['Cold Site', 'Empty facility with power/HVAC; no pre-installed IT', 'Slowest (days–weeks); Lowest cost'],
            ['RPO vs RTO vs MTD', 'RPO = max data loss; RTO = target IT restore; MTD = survival limit', 'Mandatory rule: RTO < MTD']
          ]
        },
        trap: {
          en: 'Exam Trap: RPO is about DATA loss (looking backward to the last backup); RTO is about TIME to restore service (looking forward). Never confuse Hot vs Warm sites: Warm already has hardware/power, just needs data/apps restored.',
          ru: 'Ловушка экзамена: RPO измеряет допустимую потерю ДАННЫХ (назад к копии), а RTO — время восстановления СЕРВИСА (вперёд). На Warm site оборудование уже стоит, не хватает лишь актуальных данных.'
        },
        hook: {
          en: 'RPO = Points to data loss; RTO = Time to restore; MTD = Max Total Downtime (RTO must stay strictly under MTD).',
          ru: 'RPO — «сколько данных Пропадёт», RTO — «сколько Течёт ремонт», MTD — «Максимум Терпимого простоя» (всегда RTO < MTD).'
        }
      },
      {
        id: 'm11-10',
        num: '11.10',
        titleEn: 'Kazakhstan National Security Thresholds (L1) & Network Admin FCAPS / CIS Control 7 (L5)',
        titleRu: 'Законодательство ИБ Казахстана (L1), модель ISO FCAPS и CIS Control 7 (L5)',
        en: '<p><strong>Information Security in Kazakhstan (L1):</strong> Under the Law of the RK <em>"On National Security"</em>, information security is an integral part of national security—protecting the national information space and constitutional rights of citizens, society, and the state. Strategic goals include preventing information dependency, expansion, blockade, and isolation of supreme state authorities; keeping communications operational during emergencies; and preventing secret leaks and mass consciousness manipulation. The <strong>Concept of IS</strong> lists <strong>19 national security threats</strong>.</p>' +
          '<p>Under the Law <em>"On State Secrets"</em>, a <strong>State Secret</strong> causes damage to <em>national security</em> if disclosed, whereas an <strong>Official Secret</strong> causes damage to <em>national interests or state agency interests</em>. Strict statutory ownership and control limits prohibit:</p>' +
          '<ul>' +
          '<li><strong>&gt; 20%:</strong> foreign ownership/participation in the owner of a Kazakhstan mass media outlet.</li>' +
          '<li><strong>&gt; 10%:</strong> acquiring more than 10% of voting shares of a long-distance or international telecom operator without authorized consent.</li>' +
          '<li><strong>&gt; 49%:</strong> foreign ownership in a telecom operator owning terrestrial lines without a Government decision.</li>' +
          '<li><strong>Foreign Control Center:</strong> operating or locating a national network management/control center abroad.</li>' +
          '</ul>' +
          '<p><strong>Network Administration &amp; ISO FCAPS (L5):</strong> Network administration maintains continuous operations across five international standard functions (<strong>FCAPS</strong>): <strong>F</strong>ault (detect/repair failures), <strong>C</strong>onfiguration (topology, addresses, OS configs), <strong>A</strong>ccounting (resource/device tracking), <strong>P</strong>erformance (metrics, capacity planning), and <strong>S</strong>ecurity (access control, integrity), managed via <strong>SNMP-based Network Management Platforms (NMPs)</strong>. Five iterative defense steps: (1) Know your network, (2) Identify &amp; remediate vulns (<strong>CIS Control 7</strong>, 7 steps), (3) Strengthen &amp; monitor (NAT, firewalls, VPN, IDS, central logs, whitelisting, proxy, least privilege, segmentation, common NTP time), (4) Automate response (IP block, <strong>TCP RESET</strong>), (5) Iterate with risk assessments, pentests, and <strong>audits at least once a month</strong>. Note: a <strong>Network Administrator</strong> operates/monitors day to day, while a <strong>Network Engineer</strong> designs architecture and manages lifecycle.</p>',
        ru: '<p><strong>Информационная безопасность в РК (L1):</strong> По Закону РК <em>«О национальной безопасности»</em> ИБ является составной частью национальной безопасности — защищённостью информпространства и прав человека, общества и государства. Цели: не допустить информационной зависимости, экспансии, блокады и изоляции высших органов власти; обеспечить связь в ЧС; пресечь утечки секретов и манипуляцию сознанием. В Концепции ИБ РК определены <strong>19 угроз</strong>.</p>' +
          '<p>По Закону <em>«О государственных секретах»</em> разглашение <strong>государственной тайны</strong> наносит ущерб <em>национальной безопасности</em>, а <strong>служебной тайны</strong> — <em>национальным интересам и интересам госорганов</em>. Законодательно запрещено:</p>' +
          '<ul>' +
          '<li><strong>Более 20%:</strong> иностранное участие во владельце СМИ в РК.</li>' +
          '<li><strong>Более 10%:</strong> приобретение голосующих акций оператора междугородней/международной связи без согласия уполномоченного органа.</li>' +
          '<li><strong>Более 49%:</strong> иностранное владение в операторе связи с наземными линиями без решения Правительства РК.</li>' +
          '<li><strong>Центр управления за рубежом:</strong> размещение центра управления сетью за пределами страны.</li>' +
          '</ul>' +
          '<p><strong>Администрирование сети и ISO FCAPS (L5):</strong> Пять функций управления сетью по стандарту ISO: <strong>Fault</strong> (сбои), <strong>Configuration</strong> (конфигурация), <strong>Accounting</strong> (учёт), <strong>Performance</strong> (производительность) и <strong>Security</strong> (безопасность), обычно через <strong>SNMP</strong> на платформе NMP. Пять шагов защиты сети: (1) Знать сеть (инвентарь), (2) Находить и закрывать уязвимости (<strong>CIS Control 7</strong>), (3) Усилить защиту и мониторить (NAT, файрволы, VPN, IDS, единое время NTP, whitelisting, прокси, сегментация), (4) Автоматизировать реакцию (блок IP, <strong>TCP RESET</strong>), (5) Повторять проверки с аудитом <strong>не реже одного раза в месяц</strong>. <strong>Сетевой администратор</strong> ведёт ежедневную эксплуатацию и защиту, а <strong>сетевой инженер</strong> проектирует архитектуру и её жизненный цикл.</p>',
        table: {
          captionEn: 'RK Ownership Limits, ISO FCAPS Functions & Admin vs Engineer',
          captionRu: 'Пороги собственности РК, функции FCAPS и отличие админа от инженера',
          headersEn: ['Topic / Category', 'Exact Threshold / Meaning', 'Key Exam Detail'],
          headersRu: ['Тема / категория', 'Точный порог / суть', 'Ключевая деталь экзамена'],
          rows: [
            ['RK Media Cap', '> 20% foreign ownership prohibited', 'Law "On National Security" (mass media owner)'],
            ['RK Long-Dist Shares', '> 10% voting shares without consent prohibited', 'Long-distance / international telecom operator'],
            ['RK Terrestrial Operator', '> 49% foreign ownership prohibited w/o Gov decision', 'Telecom operator with terrestrial lines; control center abroad banned'],
            ['ISO FCAPS', 'Fault, Configuration, Accounting, Performance, Security', 'NMP normally runs on SNMP (use SNMPv3 auth+priv)'],
            ['Net Admin vs Engineer', 'Admin = day-to-day ops/blocks; Engineer = design/lifecycle', 'Mandatory network audit frequency: at least once a month']
          ]
        },
        code: {
          label: 'Cisco IOS — Configuring SNMPv3 for Secure FCAPS Management',
          content: 'R1(config)# snmp-server group ADMIN v3 priv\nR1(config)# snmp-server user nms ADMIN v3 auth sha Str0ngAuth! priv aes 128 Str0ngPriv!\nR1(config)# snmp-server host 10.0.0.50 version 3 priv nms'
        },
        trap: {
          en: 'Exam Trap: State secret damages national security; Official secret damages national/agency interests. Also remember L5 traps: common NTP time source supports log forensics; proxy controls outbound traffic; whitelisting beats blacklisting; NAT hides internal IPs.',
          ru: 'Ловушка экзамена: гостайна — ущерб нацбезопасности, служебная тайна — ущерб нацинтересам/госорганам. По L5: единое время NTP нужно для анализа логов и криминалистики; прокси контролирует исходящий трафик; whitelist надёжнее blacklist.'
        },
        hook: {
          en: 'RK Three Numbers: 20% Media, 10% Voting Shares, 49% Terrestrial Operator. FCAPS = Fix, Configure, Account, Perform, Secure.',
          ru: 'Три числа РК: 20% СМИ, 10% акций, 49% наземного оператора. FCAPS = Сбои, Конфигурация, Учёт, Производительность, Безопасность.'
        }
      }
    ],
    quiz: [
      {
        qEn: 'Define Asset, Vulnerability, and Threat, and explain what you must understand in order to identify system vulnerabilities.',
        qRu: 'Дайте определения актива, уязвимости и угрозы, и объясните, что нужно знать для выявления уязвимостей системы.',
        aEn: 'An asset is anything of value warranting protection (data is the greatest asset); a vulnerability is a weakness in a system or its design; a threat is any potential danger to an asset. To identify vulnerabilities, defenders must understand the important applications in use and the underlying hardware used by those applications.',
        aRu: 'Актив — всё ценное, что нужно защищать (главный актив — данные); уязвимость — слабость системы или её дизайна; угроза — потенциальная опасность. Для выявления уязвимостей нужно понимать ключевые используемые приложения и аппаратную платформу, на которой они работают.'
      },
      {
        qEn: 'Name the three lines of perimeter defense and explain why the Security Artichoke analogy benefits the attacker.',
        qRu: 'Назовите три линии обороны периметра и объясните, почему модель Security Artichoke выгодна атакующему.',
        aEn: 'First line = edge router (R1), second = firewall (stateful inspection & auth proxy), third = internal router (R2). In the Security Artichoke (borderless networks with cloud, mobile, and IoT), an attacker does not have to peel every layer sequentially like an onion—they only remove certain outer leaves (e.g., a mobile device or password) to reach the core.',
        aRu: '1-я линия — пограничный маршрутизатор (R1), 2-я — межсетевой экран (состояние сессий и auth proxy), 3-я — внутренний маршрутизатор (R2). В «артишоке» (сети без границ: облака, мобильные устройства, IoT) атакующему достаточно оторвать отдельные внешние листья, минуя последовательный взлом всех колец «луковицы».'
      },
      {
        qEn: 'Distinguish Company Policy, Employee Policy, Security Policy, AUP, and Compliance Regulations.',
        qRu: 'Чем отличаются Company Policy, Employee Policy, Security Policy, AUP и Compliance?',
        aEn: 'Company policy sets rules of conduct and employee/employer responsibilities; Employee policy (HR) covers salary, pay schedules, benefits, and vacations; Security policy sets security objectives and system/behavior requirements; AUP explicitly lists allowed applications, uses, and traffic (signed by staff); Compliance consists of external legally binding laws (which do not specify which websites to block).',
        aRu: 'Company policy — правила поведения и обязанности сторон; Employee policy (HR) — зарплата, льготы и отпуска; Security policy — цели защиты и требования к системам; AUP — конкретный перечень допустимых программ, сайтов и трафика (подписывается); Compliance — обязательные внешние законы (не диктуют, какие сайты блокировать).'
      },
      {
        qEn: 'During which Asset Lifecycle stage are barcodes attached, which stage is longest (with patch rollouts), and what happens at Maintenance and Disposal?',
        qRu: 'На какой стадии жизненного цикла актива клеят штрихкоды, какая стадия самая долгая (с патчами) и что делают на Maintenance и Disposal?',
        aEn: 'Barcodes/tags are applied during Deployment; Utilization is the longest stage (daily operations, patches, licenses, audits); Maintenance upgrades/modifies hardware to extend life; Disposal securely wipes all data and recycles/disposes safely.',
        aRu: 'Штрихкоды клеят на стадии Deployment; Utilization — самая долгая стадия (эксплуатация, регулярные патчи, лицензии, аудиты); Maintenance — модернизация железа для продления срока службы; Disposal — полное безопасное стирание всех данных и утилизация.'
      },
      {
        qEn: 'Differentiate Audit Logs vs Access Logs, OS Logs vs Application Security Logs, and name the category of Wireshark.',
        qRu: 'В чём разница между Audit log и Access log, между журналом ОС и журналом безопасности приложения, и к какой категории относится Wireshark?',
        aEn: 'Audit logs track user authentication attempts; Access logs track requests for specific files. OS logs are written by the OS (logins, transaction counts/sizes); Application security logs are written by security software detecting malicious activity (e.g., Word reaching the Internet). Wireshark is a protocol analyzer (packet sniffer).',
        aRu: 'Audit log фиксирует попытки входа; Access log — запросы к конкретным файлам. Логи ОС пишет сама система (входы, объём транзакций), а логи безопасности приложений — защитное ПО (например, выход Word в интернет). Wireshark — анализатор протоколов (сниффер пакетов).'
      },
      {
        qEn: 'Compare the breach notification deadlines under RK Law 94-V, RK Law 418-V, GDPR Art. 33, and EU NIS2 Art. 23.',
        qRu: 'Сравните сроки уведомления об утечках и инцидентах по Законам РК № 94-V и № 418-V, GDPR ст. 33 и NIS2 ст. 23.',
        aEn: 'RK Law 94-V: 1 working day to the authorized body (plus 2026 Rules eGov/SMS notice to citizens); RK Law 418-V: 3 hours to KZ-CERT / NCC IS / Operational IS Centers; GDPR Art. 33: 72 hours; NIS2 Art. 23: 24h early warning, 72h incident assessment, and 1 month final report.',
        aRu: 'Закон РК 94-V — 1 рабочий день уполномоченному органу (и уведомление граждан через eGov/SMS по правилам 2026 г.); Закон РК 418-V — 3 часа в KZ-CERT / ГТС / ОЦОИБ; GDPR ст. 33 — 72 часа; NIS2 ст. 23 — 24 ч раннее предупреждение, 72 ч отчёт, 1 мес. финал.'
      },
      {
        qEn: 'Define RPO, RTO, and MTD, compare Hot/Warm/Cold DR sites, and state the three foreign ownership limits in RK legislation.',
        qRu: 'Дайте определения RPO, RTO и MTD, сравните площадки Hot/Warm/Cold и назовите три ограничения иностранного участия в законах РК.',
        aEn: 'RPO is maximum tolerable data loss; RTO is target IT recovery time; MTD is maximum tolerable downtime before irreparable harm (always RTO < MTD). Hot sites have live data/hardware ready fastest; Warm sites have hardware ready and restore backups; Cold sites are empty powered facilities. RK limits: >20% mass media owner, >10% voting shares of long-distance operator without consent, >49% terrestrial telecom operator without Government decision (plus control center abroad banned).',
        aRu: 'RPO — допустимая потеря данных, RTO — целевое время восстановления ИТ, MTD — предельный простой (всегда RTO < MTD). Hot site — готов с репликацией; Warm — есть железо, нужны бэкапы; Cold — пустое помещение. Пороги РК: >20% в СМИ, >10% голосующих акций оператора дальней связи без согласия, >49% в операторе с наземными линиями без решения Правительства (и запрет центра управления за рубежом).'
      }
    ]
  });

  // =========================================================================
  // M12 — SYSTEM AND NETWORK DEFENSE
  // =========================================================================
  window.CSF_TOPICS.push({
    id: 'm12',
    part: 'part2',
    code: 'M12',
    lectures: ['L05', 'L06', 'L10'],
    titleEn: 'System and Network Defense',
    titleRu: 'Защита систем и сетей',
    summaryEn: 'Comprehensive host, application, network, and physical defense controls: perimeter barriers/bollards/mantraps/CCTV/HVAC/badges & biometric errors (Type I/Type II/CER), Dev->Test->Stage->Prod lifecycle & secure coding/validation/code signing, service hardening (DHCP snooping, DNSSEC, ICMP, RIP, NTP) & secure protocol replacements (SSH, SCP, HTTPS, SNMPv3, S/MIME), VLAN & DMZ segmentation & East-West/North-South traffic, Cisco router/switch hardening CLI, Wi-Fi (WEP->WPA3, EAP, Mutual Auth) & mobile/MDM forensics, High Availability (Five Nines, N+1/2N/2N+1, RAID, STP, FHRP, UPS/Generators), SCADA/IoT/Aisuru/VoIP security, and deception technologies.',
    summaryRu: 'Комплексная защита физических объектов, приложений, систем и сетей: периметр (заборы, болларды, шлюзы, CCTV, HVAC, пропуска, ошибки биометрии Type I/Type II/CER), жизненный цикл ПО (Dev->Test->Stage->Prod), безопасный код, валидация и подпись кода, защита служб (DHCP snooping, DNSSEC, ICMP, RIP, NTP) и замена открытых протоколов (SSH, SCP, HTTPS, SNMPv3, S/MIME), сегментация VLAN и DMZ (East-West и North-South), CLI укрепления маршрутизаторов и коммутаторов Cisco, Wi-Fi (WEP->WPA3, EAP, взаимная аутентификация) и мобильная криминалистика/MDM, отказоустойчивость (5 девяток, N+1/2N/2N+1, RAID, STP, FHRP, ИБП/генераторы), защита SCADA, IoT (Aisuru) и VoIP, а также технологии приманок.',
    tags: ['physical-security', 'biometrics', 'staging', 'code-signing', 'dhcp-snooping', 'dnssec', 'ssh', 'smime', 'vlan', 'dmz', 'port-security', 'dai', 'wpa3', 'eap', 'five-nines', 'raid', 'stp', 'hsrp', 'scada', 'iot', 'honeypot'],
    sections: [
      {
        id: 'm12-1',
        num: '12.1',
        titleEn: 'Physical Security: Perimeter Barriers, HVAC, Surveillance, Access Badges & Biometric Errors',
        titleRu: 'Физическая безопасность: периметр, HVAC, наблюдение, пропуска и ошибки биометрии',
        en: '<p><strong>Physical Barriers &amp; Perimeter Fencing:</strong> Barriers form the outermost visible ring of defense (fences, gates, <strong>bollards</strong> and vehicle barriers stopping vehicle ramming, guard booths, and top-guard barbed wire—note an intruder can still throw a blanket over barbed wire). Fences must be checked regularly for erosion, animal burrows, or parked vehicles nearby. Crucial height benchmarks:</p>' +
          '<ul>' +
          '<li><strong>1 m (3–4 ft):</strong> deters only casual trespassers.</li>' +
          '<li><strong>2 m (6–7 ft):</strong> too high to climb easily for casual trespassers.</li>' +
          '<li><strong>2.5 m (8 ft):</strong> provides only a <em>limited delay</em> to a determined intruder (no fence height completely stops a determined attacker).</li>' +
          '</ul>' +
          '<p><strong>Access Badges, Surveillance &amp; HVAC:</strong> Electronic badge readers execute strictly in 5 steps: <strong>Swipe badge &rarr; Reader reads number &rarr; Send to computer &rarr; Computer decides &rarr; Transaction logged</strong>. Compare surveillance controls: <strong>Guards</strong> adapt flexibly in real time (high cost, human error), <strong>Video Surveillance (CCTV)</strong> records 24/7 with motion triggers and protects both <em>inside and outside</em> data centers cheaply, and passive <strong>RFID</strong> tracks hardware assets without line of sight (reading multiple tags simultaneously). <strong>HVAC</strong> regulates temperature, humidity, and airflow within hardware specs—note smart networked HVAC can weaken security if accessible by too many personnel.</p>' +
          '<p><strong>Biometrics &amp; Error Rates:</strong> Biometric controls use physiological (fingerprint, face, iris, retina, hand) or behavioral traits. <strong>Accuracy</strong> is the single most important evaluation factor: <strong>Type I Error (False Rejection Rate / FRR)</strong> denies a legitimate user (low security risk, but hurts retail/banking sales); <strong>Type II Error (False Acceptance Rate / FAR)</strong> admits an imposter—the <strong>most critical error for access control</strong>; <strong>CER (Crossover Error Rate)</strong> is where FRR equals FAR (lower CER = better system).</p>',
        ru: '<p><strong>Физические барьеры и ограждения периметра:</strong> Самый внешний рубеж защиты включает заборы, ворота, <strong>болларды (bollards)</strong> против тарана автомобилями, КПП и колючую проволоку сверху (через которую всё же можно перебросить одеяло). Заборы регулярно осматривают на подкопы, размывы и припаркованные рядом машины. Ключевые высоты:</p>' +
          '<ul>' +
          '<li><strong>1 м (3–4 фута):</strong> отпугивает лишь случайных прохожих.</li>' +
          '<li><strong>2 м (6–7 футов):</strong> слишком высок для случайного перелезания.</li>' +
          '<li><strong>2,5 м (8 футов):</strong> даёт лишь <em>ограниченную задержку</em> решительному нарушителю (ни одна высота полностью не «останавливает»).</li>' +
          '</ul>' +
          '<p><strong>Карты-пропуска, наблюдение и HVAC:</strong> Работа пропуска идёт строго в 5 шагов: <strong>Провести картой (Swipe) &rarr; Считать номер (Read) &rarr; Передать на компьютер (Send) &rarr; Принять решение (Decide) &rarr; Записать в лог (Log)</strong>. <strong>Охрана</strong> гибко решает на месте (дорого, ошибки людей), <strong>видеонаблюдение (CCTV)</strong> пишет 24/7 и эффективно защищает ЦОД как <em>снаружи, так и внутри</em>, а <strong>RFID</strong> отслеживает оборудование без прямой видимости. <strong>HVAC</strong> держит температуру, влажность и вентиляцию в допустимых пределах (умный HVAC опасен, если к нему имеет доступ лишний персонал).</p>' +
          '<p><strong>Биометрия и её ошибки:</strong> Главный фактор выбора биометрии — <strong>точность</strong>, измеряемая ошибками: <strong>Type I (ложный отказ / FRR)</strong> не пускает своего пользователя (убытки в сервисе); <strong>Type II (ложный допуск / FAR)</strong> пускает чужого — <strong>самая важная ошибка для контроля доступа</strong>; <strong>CER (Crossover Error Rate)</strong> — точка равенства обеих ошибок (чем ниже, тем точнее система).</p>',
        table: {
          captionEn: 'Perimeter Fence Heights, Surveillance & Biometric Error Matrix',
          captionRu: 'Матрица высот заборов, средств наблюдения и ошибок биометрии',
          headersEn: ['Control / Metric', 'Meaning / Specification', 'Exam Role / Caveat'],
          headersRu: ['Мера / метрика', 'Характеристика / суть', 'Экзаменационный акцент'],
          rows: [
            ['1 m / 2 m / 2.5 m fence', 'Casual deter / Too high for casual / Limited delay', 'No fence guarantees stopping a determined intruder; bollards stop cars'],
            ['Guards vs CCTV vs RFID', 'Adaptive (costly) / 24-7 inside & outside DC / Asset tracking', 'If attackers are inside & cameras fail: server badge, guard, fingerprint'],
            ['Badge Reader Order', 'Swipe -> Read -> Send -> Decide -> Log', 'Reader only reads; computer decides; logging is always last'],
            ['Type I Error (FRR)', 'False rejection of authorized user', 'Least critical for security, hurts business/UX'],
            ['Type II Error (FAR)', 'False acceptance of unauthorized imposter', 'MOST important biometric error for access control'],
            ['CER (Crossover Error Rate)', 'Point where Type I (FRR) == Type II (FAR)', 'Lower CER = higher biometric accuracy']
          ]
        },
        trap: {
          en: 'Exam Trap: "Falsely accepted as a legitimate user" = Type II error. Measure protecting BOTH inside and outside a data center = continuous video surveillance (CCTV). Vehicle ramming defense = bollards, not fences.',
          ru: 'Ловушка экзамена: «ложно принят как законный пользователь» — всегда Type II. Мера и внутри, и снаружи ЦОД — непрерывное видеонаблюдение. Против тарана машиной — болларды.'
        },
        hook: {
          en: 'Type I = guard locks out the CEO (annoying); Type II = guard lets in the burglar (catastrophic). Badge 5 steps: S-R-S-D-L.',
          ru: 'Type I — охранник не пустил директора (неловко). Type II — охранник пустил вора (катастрофа). Пропуск: Провел-Прочитал-Отправил-Решил-Записал.'
        }
      },
      {
        id: 'm12-2',
        num: '12.2',
        titleEn: 'Software Staging (Dev→Test→Stage→Prod), Secure Coding, Validation & Code Signing',
        titleRu: 'Среды разработки (Dev→Test→Stage→Prod), безопасный код, валидация и подпись кода',
        en: '<p><strong>Software Deployment Pipeline:</strong> Software progresses from <strong>Development</strong> (less restrictive, lower security, version control, sandboxes) &rarr; <strong>Test / QA</strong> (finds bugs where fixes are cheapest) &rarr; <strong>Staging</strong> (closely replicates production specifically to <strong>verify that software operates under required security settings</strong>) &rarr; <strong>Production</strong> (live environment). Software installation/updates and removal are termed <strong>provisioning</strong> and <strong>deprovisioning</strong> (often automated via self-service portals).</p>' +
          '<p><strong>Secure Coding &amp; OWASP Top 10:2025 (M12 &amp; L10):</strong></p>' +
          '<ul>' +
          '<li><strong>Normalization:</strong> converts input to its simplest canonical form so malicious payloads are detected and DB integrity holds.</li>' +
          '<li><strong>Stored Procedures:</strong> precompiled SQL inside the database—reduces traffic, speeds execution, and blocks SQL injection.</li>' +
          '<li><strong>Obfuscation &amp; Camouflage:</strong> obfuscation scrambles code/data with random characters and camouflage substitutes realistic fake data—both prevent <strong>reverse engineering</strong>.</li>' +
          '<li><strong>Code Reuse, SDKs &amp; Supply Chain:</strong> SDKs speed development and cut cost, but shared flawed libraries compromise many apps simultaneously—reflected in <strong>OWASP Top 10:2025</strong> (including Broken Access Control, Injection/XSS, Misconfiguration, and the new <strong>Software Supply Chain Failures</strong>, e.g., <strong>XZ Utils <code>CVE-2024-3094</code></strong>, <code>npm chalk/debug</code>, and <strong>Veracode 2025</strong> showing <strong>45% of GenAI code is flawed / 86% fails XSS</strong>).</li>' +
          '</ul>' +
          '<p><strong>Input Validation &amp; Integrity Verification:</strong> Validation enforces <strong>size, format, consistency, range,</strong> and <strong>check digit</strong> (e.g., ISBN-10 mod-11 check digit: <code>11 - (sum mod 11)</code>) <em>before</em> writing to a DB. After transmission or storage, an <strong>integrity check</strong> runs a one-way hash (<code>SHA-256</code>) to confirm a file was not modified in transit, whereas <strong>code signing</strong> digitally signs executables to validate the publisher and prove code authenticity. Always mark session cookies <strong>Secure</strong> (HTTPS-only).</p>',
        ru: '<p><strong>Конвейер сред ПО:</strong> Приложение проходит путь <strong>Development</strong> (менее строгая среда, контроль версий, песочницы) &rarr; <strong>Test / QA</strong> (поиск дефектов на самом дешёвом этапе) &rarr; <strong>Staging</strong> (точная копия production, где проверяют, что <strong>ПО работает с требуемыми настройками безопасности</strong>) &rarr; <strong>Production</strong> (боевая среда). Выдача/обновление и удаление ПО называются <strong>provisioning</strong> и <strong>deprovisioning</strong>.</p>' +
          '<p><strong>Техники безопасного кода и OWASP Top 10:2025 (M12 и L10):</strong></p>' +
          '<ul>' +
          '<li><strong>Нормализация (Normalization):</strong> приводит ввод к простейшей форме, раскрывая замаскированные атаки и сохраняя целостность БД.</li>' +
          '<li><strong>Хранимые процедуры (Stored Procedures):</strong> заранее скомпилированный SQL в базе (быстрее, меньше трафика, защита от инъекций).</li>' +
          '<li><strong>Обфускация и камуфляж:</strong> обфускация скрывает логику случайными символами, камуфляж подставляет правдоподобные фиктивные данные — оба защищают от <strong>обратной разработки (reverse engineering)</strong>.</li>' +
          '<li><strong>Повторное использование кода и SDK:</strong> экономят время и бюджет, но уязвимость в одной библиотеке ломает множество систем (отражено в <strong>OWASP Top 10:2025</strong> в категории <strong>Software Supply Chain Failures</strong>, инцидентах <strong>XZ Utils <code>CVE-2024-3094</code></strong>, <code>npm chalk/debug</code> и исследовании <strong>Veracode 2025</strong>: <strong>45% кода от ИИ содержат ошибки, 86% провалов по XSS</strong>).</li>' +
          '</ul>' +
          '<p><strong>Валидация ввода и проверка целостности:</strong> Правила валидации проверяют <strong>размер, формат, согласованность, диапазон</strong> и <strong>контрольную цифру (check digit</strong>, например ISBN) до записи в БД. После скачивания <strong>integrity check</strong> сверяет хеш (<code>SHA-256</code>), подтверждая отсутствие подмены в пути, а <strong>code signing</strong> (цифровая подпись кода) доказывает подлинность автора. Используйте <strong>secure cookies</strong> (передача только по HTTPS).</p>',
        code: {
          label: 'Stored Procedure, ISBN Check Digit Math & Code Integrity Commands',
          content: '-- SQL Stored Procedure (prevents SQL injection concatenation)\nCREATE PROCEDURE GetUser @name NVARCHAR(50)\nAS SELECT id, email FROM Users WHERE username = @name;\n\n# Python: ISBN-10 Check Digit for 158714373 -> weights 10..2\n>>> d = [1, 5, 8, 7, 1, 4, 3, 7, 3]\n>>> s = sum(x * w for x, w in zip(d, range(10, 1, -1)))  # s = 233\n>>> (11 - s % 11) % 11\n9\n\n# Integrity Check (Linux) & Code Signing Verification (Windows PowerShell)\n$ sha256sum app-2.1.iso\nPS C:\\> Get-AuthenticodeSignature .\\setup.exe'
        },
        trap: {
          en: 'Exam Trap: Verify software runs with required security settings -> Staging (NOT sandbox or production). Prevent reverse engineering -> Obfuscation. Confirm downloaded file unchanged -> Compare hash. Confirm software authentic from vendor -> Code signing.',
          ru: 'Ловушка экзамена: проверить настройки безопасности перед выпуском — Staging. Защита от reverse engineering — Obfuscation. Файл не изменён в пути — сравнить хеш. ПО подлинное от автора — Code signing.'
        },
        hook: {
          en: 'Staging = full dress rehearsal before opening night (Production). Hash = fingerprint of a file; Code Signing = wax seal of the publisher.',
          ru: 'Staging — генеральная репетиция в костюмах перед премьерой (Production). Хеш — отпечаток пальца файла; подпись кода — печать автора.'
        }
      },
      {
        id: 'm12-3',
        num: '12.3',
        titleEn: 'Service Hardening (DHCP Snooping, DNSSEC, ICMP, NTP) & Replacing Insecure Protocols',
        titleRu: 'Защита сетевых служб (DHCP Snooping, DNSSEC, ICMP, NTP) и безопасные протоколы',
        en: '<p>Attackers target exposed network services; therefore, organizations close all unnecessary ports (checking exposure defensively with port scanners) and cryptographically harden essential infrastructure protocols:</p>' +
          '<ul>' +
          '<li><strong>DHCP Snooping:</strong> configured on Layer 2 switches so only designated <code>trusted</code> uplink ports may send DHCP server offers/acks—defeating rogue DHCP servers and MITM/starvation attacks.</li>' +
          '<li><strong>DNSSEC:</strong> adds cryptographic digital signatures to DNS records (verified via <code>ad</code> Authenticated Data flag) to stop DNS spoofing and cache poisoning; pair with split-horizon DNS and restricted zone transfers.</li>' +
          '<li><strong>ICMP Filtering:</strong> filters inbound ICMP requests at the perimeter because ICMP enables host reconnaissance, Smurf/DoS amplification, and covert tunneling (note Cisco guidance: block inbound <code>echo</code>, allow <code>echo-reply</code>).</li>' +
          '<li><strong>RIP &amp; NTP Authentication:</strong> authenticates RIP updates (max 15 hops) against route poisoning and authenticates NTP time servers so attackers cannot falsify log/certificate timestamps.</li>' +
          '</ul>' +
          '<p><strong>Replacing Insecure Protocols:</strong> Every plaintext protocol must be replaced by an encrypted twin: <strong>Telnet (TCP 23) &rarr; SSH (TCP 22)</strong> (Wireshark Follow TCP Stream exposes Telnet passwords in plaintext, whereas SSH encrypts payloads—though session metadata/IPs stay visible); file transfers <strong>&rarr; SCP</strong> (over SSH) or <strong>FTPS</strong>; <strong>HTTP (80) &rarr; HTTPS/TLS (443)</strong> (TLS supersedes SSL; required for payment/card forms); <strong>SNMP v1/v2c &rarr; SNMPv3</strong>; <strong>POP3/IMAP &rarr; POP3S/IMAPS</strong>; and <strong>MIME &rarr; S/MIME</strong>, which signs and encrypts email and is the <strong>only protocol in this list providing Non-Repudiation</strong>.</p>',
        ru: '<p>Злоумышленники эксплуатируют открытые порты и службы, поэтому оставляют только необходимые сервисы и защищают базовую инфраструктуру:</p>' +
          '<ul>' +
          '<li><strong>DHCP Snooping:</strong> разрешает ответы DHCP-сервера только на доверенных (<code>trust</code>) портах коммутатора, блокируя поддельные DHCP-серверы.</li>' +
          '<li><strong>DNSSEC:</strong> защищает DNS цифровыми подписями (флаг <code>ad</code>), предотвращая подмену ответов; дополняется разделением внутреннего/внешнего DNS и ограничением zone transfer.</li>' +
          '<li><strong>Фильтрация ICMP:</strong> блокирует внешний ICMP-флуд, разведку и скрытые каналы (по Cisco: блокировать входящий <code>echo</code>, но пропускать <code>echo-reply</code>).</li>' +
          '<li><strong>Аутентификация RIP и NTP:</strong> защищает маршрутизацию (предел RIP — 15 хопов) и единое время для журналов и сертификатов.</li>' +
          '</ul>' +
          '<p><strong>Замена открытых протоколов защищёнными:</strong> <strong>Telnet (23) &rarr; SSH (22)</strong> (в Wireshark Follow TCP Stream пароли Telnet видны открытым текстом, а SSH шифрует содержимое, оставляя видимыми лишь факт сессии и IP); передача файлов <strong>&rarr; SCP</strong> (через SSH) или <strong>FTPS</strong>; <strong>HTTP (80) &rarr; HTTPS/TLS (443)</strong> (для банковских карт и форм входа); <strong>SNMP &rarr; SNMPv3</strong>; <strong>POP3/IMAP &rarr; TLS</strong>; <strong>MIME &rarr; S/MIME</strong> — подписывает и шифрует письма, <strong>единственный в списке обеспечивает неотказуемость (Non-Repudiation)</strong>.</p>',
        table: {
          captionEn: 'Insecure Protocols vs Secure Replacements & Service Defenses',
          captionRu: 'Таблица замены небезопасных протоколов и защиты служб',
          headersEn: ['Insecure / Service', 'Secure Replacement / Defense', 'Security Properties Added'],
          headersRu: ['Небезопасный / служба', 'Замена / защита', 'Что добавляет'],
          rows: [
            ['Telnet (TCP 23)', 'SSH (TCP 22)', 'Encrypted remote CLI (hides creds & commands)'],
            ['FTP (TCP 20/21)', 'SCP (over SSH) / FTPS', 'Confidential & authenticated file transfers'],
            ['HTTP (TCP 80)', 'HTTPS (TLS, TCP 443)', 'Web confidentiality & server auth (credit card forms)'],
            ['SNMP v1/v2c (UDP 161)', 'SNMPv3 (auth + priv)', 'SHA authentication + AES payload encryption'],
            ['POP3 (110) / IMAP (143)', 'POP3S (995) / IMAPS (993)', 'TLS-encrypted mail retrieval'],
            ['MIME', 'S/MIME', 'Authentication, integrity & NON-REPUDIATION'],
            ['DHCP / DNS / ICMP / NTP', 'DHCP Snooping / DNSSEC / Filter / Auth', 'Stops rogue DHCP, DNS spoof, recon/DoS, time skew']
          ]
        },
        code: {
          label: 'DHCP Snooping, DNSSEC Check & SSH/SCP Usage',
          content: 'Switch(config)# ip dhcp snooping\nSwitch(config)# ip dhcp snooping vlan 10\nSwitch(config)# interface g0/1\nSwitch(config-if)# ip dhcp snooping trust\n\n$ dig +dnssec cisco.com | grep flags    # look for "ad" (authenticated data)\n$ scp payments.csv lead@10.0.0.20:/home/lead/'
        },
        trap: {
          en: 'Exam Trap: Credit card data to a web server -> HTTPS. Payment file to a colleague -> SCP. Email non-repudiation -> S/MIME. Flexible remote access to Linux servers -> SSH. Remember: SSH hides payload, NOT the existence of the session or endpoint IPs.',
          ru: 'Ловушка экзамена: карты на веб-сервер -> HTTPS; платёжный файл коллеге -> SCP; неотказуемость почты -> S/MIME; гибкий удалённый вход -> SSH. SSH скрывает содержимое, но не сам факт сессии.'
        },
        hook: {
          en: 'File -> SCP, CLI login -> SSH, Web/Mail transport -> TLS, Email legal proof -> S/MIME.',
          ru: 'Файл -> SCP, вход в консоль -> SSH, веб/почта -> TLS, юридическая неотказуемость письма -> S/MIME.'
        }
      },
      {
        id: 'm12-4',
        num: '12.4',
        titleEn: 'Network Segmentation: VLANs, DMZ, Risk Zones & East-West vs North-South Traffic',
        titleRu: 'Сегментация сети: VLAN, DMZ, зоны риска и трафик East-West / North-South',
        en: '<p>In an unsegmented ("flat") network, compromising one workstation exposes every server in the LAN. <strong>Network Segmentation</strong> partitions infrastructure into isolated security zones:</p>' +
          '<ul>' +
          '<li><strong>VLAN (Virtual LAN):</strong> groups devices <em>logically</em> across switches regardless of physical cabling (unlike physical LANs). Each VLAN forms an independent <strong>broadcast domain</strong> and subnet. Switch-to-switch ports carrying multiple VLANs are <strong>trunks</strong>. The primary security purpose of VLANs is to <strong>separate user traffic</strong> (e.g., isolating HR, Finance, Guest, and IoT). Crucially, VLANs <strong>do NOT encrypt traffic</strong> and still require patching and monitoring.</li>' +
          '<li><strong>DMZ (Demilitarized Zone):</strong> a small buffer network between the untrusted Internet and trusted internal LAN housing public-facing servers (web, mail). External hosts reach DMZ servers while direct Internet-to-LAN access is blocked.</li>' +
          '<li><strong>Risk vs. Trust Zones:</strong> Risk increases strictly from <strong>LAN &rarr; Extranet &rarr; DMZ &rarr; Internet</strong>, while trust decreases in the exact reverse direction.</li>' +
          '<li><strong>Traffic Directions &amp; LAN Countermeasures:</strong> <strong>North-South</strong> traffic enters/exits the perimeter; <strong>East-West</strong> traffic flows laterally between internal servers/workloads (monitored by firewalls &amp; Zero Trust). LAN threat mappings: unauthorized system/data access &rarr; strict access policies; physical LAN access &rarr; lock wiring closets/rooms; data in transit &rarr; encryption; OS vulns &rarr; patch policy; rogue Wi-Fi users &rarr; wireless auth; probing/port scanning &rarr; post-configuration <strong>penetration testing</strong>.</li>' +
          '</ul>',
        ru: '<p>В плоской сети без границ заражение одного ноутбука открывает доступ ко всем серверам. <strong>Сегментация сети</strong> делит инфраструктуру на изолированные зоны:</p>' +
          '<ul>' +
          '<li><strong>VLAN (Виртуальная ЛВС):</strong> логически объединяет устройства на одном или нескольких коммутаторах; каждая VLAN — отдельный <strong>широковещательный домен</strong>. Главная цель VLAN — <strong>разделить трафик пользователей</strong> (бухгалтерия, HR, гости, IoT). Межкоммутаторные порты, несущие трафик многих VLAN, называются <strong>trunk</strong>. <em>Важно:</em> VLAN <strong>не шифрует трафик</strong>!</li>' +
          '<li><strong>DMZ (Демилитаризованная зона):</strong> буферная сеть между интернетом и внутренней ЛВС для публичных серверов (веб, почта). Внешние клиенты попадают в DMZ, но путь напрямую во внутреннюю сеть закрыт.</li>' +
          '<li><strong>Зоны риска и доверия:</strong> риск растёт по шкале <strong>LAN &lt; Extranet &lt; DMZ &lt; Internet</strong>, а доверие убывает в обратную сторону.</li>' +
          '<li><strong>Направления трафика и защита ЛВС:</strong> <strong>North-South</strong> — трафик через периметр (внутрь/наружу); <strong>East-West</strong> — горизонтальный трафик между серверами внутри ЦОД. Угрозы ЛВС: доступ к системам &rarr; политики доступа; физический доступ к ЛВС &rarr; закрыть коммутационные шкафы; данные в пути &rarr; шифрование; уязвимости ОС &rarr; политика патчей; сканирование портов &rarr; <strong>пентест после настройки</strong>.</li>' +
          '</ul>',
        table: {
          captionEn: 'Network Risk Zones & LAN Threat Countermeasures',
          captionRu: 'Зоны риска сети и меры противодействия угрозам ЛВС',
          headersEn: ['Zone / Threat', 'Risk / Trust Level or Countermeasure', 'Key Exam Cue'],
          headersRu: ['Зона / угроза', 'Уровень риска/доверия или контрмера', 'Экзаменационная подсказка'],
          rows: [
            ['LAN / Extranet / DMZ / Internet', 'Risk: Low -> Med-Low -> Med-High -> High', 'Trust moves in the opposite direction (LAN highest)'],
            ['Unauthorized system/data access', 'Strict access control policies & procedures', 'Logical access governance'],
            ['Unauthorized physical LAN access', 'Lock wiring closets and server rooms', 'Physical barrier for switches/cables'],
            ['Probing and port scanning', 'Post-configuration penetration tests', 'Verify exposed ports before attackers do'],
            ['East-West vs North-South', 'Server-to-server vs Perimeter in/out', 'Firewalls & Zero Trust inspect both directions']
          ]
        },
        code: {
          label: 'Cisco Switch — VLAN Segmentation & 802.1Q Trunk Configuration',
          content: 'Switch(config)# vlan 10\nSwitch(config-vlan)# name HR_FINANCE\nSwitch(config)# interface f0/5\nSwitch(config-if)# switchport mode access\nSwitch(config-if)# switchport access vlan 10\nSwitch(config)# interface g0/1\nSwitch(config-if)# switchport mode trunk\nSwitch# show vlan brief'
        },
        trap: {
          en: 'Exam Trap: Purpose of VLANs = separate user traffic (NOT encrypt traffic). Purpose of DMZ = let external hosts reach specific public servers while keeping the internal network safe. LAN access threat = lock wiring closets.',
          ru: 'Ловушка экзамена: цель VLAN — разделить трафик (не шифрование!). Цель DMZ — внешний доступ к нужным серверам при защите внутренней ЛВС. Физический доступ к ЛВС — закрыть шкафы и серверные.'
        },
        hook: {
          en: 'VLAN = glass office partitions (separates broadcast noise, does not encrypt voices). DMZ = office reception lobby (visitors allowed in lobby, barred from inner offices).',
          ru: 'VLAN — стеклянные перегородки в офисе (отделяют отделы, но не шифруют). DMZ — приёмная у входа (гости могут зайти на ресепшн, но не в кабинеты).'
        }
      },
      {
        id: 'm12-5',
        num: '12.5',
        titleEn: 'Cisco Router & Switch Hardening CLI (Passwords, VTY SSH, Port-Security, DHCP Snooping, DAI)',
        titleRu: 'Укрепление маршрутизаторов и коммутаторов Cisco (CLI: пароли, SSH, Port-Security, DAI)',
        en: '<p>Hardening Cisco IOS routers and Catalyst switches closes default management backdoors and Layer 2/Layer 3 spoofing vectors:</p>' +
          '<ul>' +
          '<li><strong>Router Privilege &amp; Brute-Force Defense:</strong> replace legacy <code>enable password</code> with <code>enable secret</code> (strong hash), run <code>service password-encryption</code> (obfuscates remaining cleartext passwords in config), enforce <code>security passwords min-length 10</code>, configure <code>login block-for 120 attempts 3 within 60</code> against SSH brute-force, set MOTD legal banner, and enable <code>secure boot-image</code> / <code>secure boot-config</code> (protects IOS resilience primary bootset).</li>' +
          '<li><strong>SSH-Only Management:</strong> generate RSA keys (<code>crypto key generate rsa modulus 2048</code>), enforce <code>ip ssh version 2</code>, configure <code>line vty 0 4</code> with <code>transport input ssh</code> (disabling Telnet), <code>login local</code>, and <code>exec-timeout 5 0</code>.</li>' +
          '<li><strong>Switch Layer 2 Hardening:</strong> shut down all unused access ports (<code>shutdown</code>) and move them to an unused parking VLAN; enable <strong>Port Security</strong> (<code>switchport port-security</code>, <code>maximum 2</code>, <code>mac-address sticky</code>, violation <code>restrict</code>/<code>shutdown</code>) to block CAM table overflow and unauthorized devices; enable <strong>DHCP Snooping</strong> (<code>ip dhcp snooping</code>) + <strong>Dynamic ARP Inspection (DAI)</strong> (<code>ip arp inspection vlan 10</code>) to validate ARP packets against the DHCP snooping binding database and defeat ARP spoofing/MitM.</li>' +
          '</ul>',
        ru: '<p>Укрепление (hardening) маршрутизаторов и коммутаторов Cisco закрывает каналы управления и атаки 2–3 уровней:</p>' +
          '<ul>' +
          '<li><strong>Пароли и защита от перебора на роутере:</strong> используйте <code>enable secret</code> (вместо слабого <code>enable password</code>), <code>service password-encryption</code>, <code>security passwords min-length 10</code>, блокировку подбора <code>login block-for 120 attempts 3 within 60</code>, баннер предупреждения и защиту загрузки <code>secure boot-image</code> / <code>secure boot-config</code>.</li>' +
          '<li><strong>Управление только по SSH:</strong> сгенерируйте ключи RSA (2048 бит), включите <code>ip ssh version 2</code>, на линиях <code>line vty 0 4</code> задайте <code>transport input ssh</code> (запрет Telnet), <code>login local</code> и <code>exec-timeout 5 0</code>.</li>' +
          '<li><strong>Защита коммутатора (L2):</strong> отключайте пустые порты (<code>shutdown</code>); включайте <strong>Port Security</strong> (<code>switchport port-security</code>, лимит MAC, <code>mac-address sticky</code>, действие <code>shutdown</code>/<code>restrict</code>) от переполнения CAM-таблицы; комбинируйте <strong>DHCP Snooping</strong> и <strong>DAI (Dynamic ARP Inspection)</strong> — DAI сверяет ARP-ответы с базой привязок DHCP Snooping и блокирует ARP-спуфинг.</li>' +
          '</ul>',
        code: {
          label: 'Complete Cisco Router & Switch Hardening CLI Reference',
          content: '! --- ROUTER HARDENING ---\nR1(config)# enable secret Str0ngAdm1n!\nR1(config)# service password-encryption\nR1(config)# security passwords min-length 10\nR1(config)# login block-for 120 attempts 3 within 60\nR1(config)# ip domain-name corp.local\nR1(config)# crypto key generate rsa modulus 2048\nR1(config)# ip ssh version 2\nR1(config)# username netadmin secret Adm1nP@ss!\nR1(config)# line vty 0 4\nR1(config-line)# login local\nR1(config-line)# transport input ssh\nR1(config-line)# exec-timeout 5 0\nR1(config)# secure boot-image\nR1(config)# secure boot-config\n\n! --- SWITCH L2 HARDENING (Port-Security + DHCP Snooping + DAI) ---\nSW1(config)# interface range f0/2 - 24\nSW1(config-if-range)# switchport mode access\nSW1(config-if-range)# switchport port-security\nSW1(config-if-range)# switchport port-security maximum 2\nSW1(config-if-range)# switchport port-security mac-address sticky\nSW1(config-if-range)# switchport port-security violation restrict\nSW1(config)# ip dhcp snooping\nSW1(config)# ip dhcp snooping vlan 10\nSW1(config)# ip arp inspection vlan 10\nSW1(config)# interface g0/1\nSW1(config-if)# ip dhcp snooping trust\nSW1(config-if)# ip arp inspection trust'
        },
        trap: {
          en: 'Exam Trap: "service password-encryption" uses weak reversible obfuscation (Type 7)—use "enable secret" (Type 5/8/9) for privileged access. Also, DAI relies directly on the DHCP Snooping binding table (trust uplinks for BOTH).',
          ru: 'Ловушка экзамена: service password-encryption даёт лишь слабое обратимое скрытие (Type 7) — для входа администратора обязателен enable secret. Для работы DAI (Dynamic ARP Inspection) нужна база DHCP Snooping, а доверенные аплинки помечаются trust в обоих механизмах.'
        },
        hook: {
          en: 'Router Hardening Checklist: Secret + Min-Length + Login-Block + SSHv2-only + Secure-Boot. Switch L2 Trio: Port-Security + DHCP Snooping + DAI.',
          ru: 'Чек-лист роутера: Secret + Min-Length + Login-Block + SSHv2 + Secure-Boot. Трио коммутатора: Port-Security + DHCP Snooping + DAI.'
        }
      },
      {
        id: 'm12-6',
        num: '12.6',
        titleEn: 'Wireless (WEP→WPA3, EAP, Mutual Auth) & Mobile/MDM Security + Forensics (L6)',
        titleRu: 'Безопасность Wi-Fi (WEP→WPA3, EAP, взаимная аутентификация) и мобильные устройства/MDM (L6)',
        en: '<p><strong>Wireless Security Evolution (M12 &amp; L4):</strong> <strong>WEP (1999)</strong> (RC4 64/128-bit, trivially cracked) &rarr; <strong>WPA (2003)</strong> (added MIC + TKIP key rotation, later AES) &rarr; <strong>WPA2 (2004/2006)</strong> (made <strong>AES + CCMP</strong> mandatory; affected by KRACK 2017) &rarr; <strong>WPA3 (2018)</strong> (SAE handshake, forward secrecy; 2025 downgrade/mesh vulns) &rarr; <strong>Enhanced Open (OWE, RFC 8110)</strong> &rarr; <strong>Wi-Fi 7</strong> (mandatory WPA3 on 6 GHz). Disable <strong>WPS</strong> (PIN brute-forceable).</p>' +
          '<p><strong>Router Hardening &amp; RF Design:</strong> Change default password, disable remote management, enforce WPA2/WPA3-AES on all radios, update firmware, isolate guest Wi-Fi, and deploy <strong>3 low-power APs instead of 1 high-power AP</strong> (L4) to keep RF inside physical walls (with Client Steering to 5 GHz, Auto-Healing, Seamless Roaming). <strong>Do NOT rely on hiding SSID</strong> (<code>airodump-ng</code> captures probes) or MAC filtering.</p>' +
          '<p><strong>Enterprise 802.1X / EAP &amp; Mutual Authentication:</strong> AP forwards credentials to a RADIUS server. <strong>EAP-TLS</strong> requires both client and server certificates (highest security, complex); <strong>PEAP</strong> and <strong>EAP-TTLS</strong> need only a server cert (medium); <strong>EAP-FAST</strong> needs no certificates (easy). <strong>Mutual authentication</strong> (client verifies AP &amp; AP verifies client) defeats <strong>Rogue AP / Evil Twin MitM</strong> attacks.</p>' +
          '<p><strong>Mobile Security &amp; Forensics (M12 &amp; L6):</strong> Mobile links: Cellular (5G/LTE), Wi-Fi, Bluetooth, <strong>NFC</strong> (contactless payments), <strong>IR</strong> (TV control), and <strong>USB</strong> (only wired method). <strong>Jailbreaking</strong> (Apple) and <strong>Rooting</strong> (Android) bypass OS sandboxes; <strong>Sideloading</strong> installs unapproved apps (least invasive). L6 highlights Smishing, repackaged <code>.apk</code> Trojans (<strong>Mamont/Creduz</strong>), public Wi-Fi MitM, Bluetooth <strong>BlueBugging</strong> &amp; <strong>BlueBorne</strong>, <strong>Pegasus zero-click iOS 18.4.1</strong>, and <strong>Triada/Keenadu</strong> firmware backdoors. <strong>MDM</strong> enforces containerization, content/app whitelisting, screen lock, biometrics, context-aware auth, geolocation (~5 m)/geofencing, remote wipe, and full encryption. <strong>Mobile Forensics (L6)</strong> contrasts <strong>Logical extraction</strong> (OS APIs) vs <strong>Physical extraction</strong> (raw flash dump recovering deleted artifacts) with chain of custody using <strong>MobSF, Cellebrite, Frida, and Drozer</strong>.</p>',
        ru: '<p><strong>Эволюция защиты Wi-Fi (M12 и L4):</strong> <strong>WEP (1999)</strong> (RC4 64/128 бит, легко ломается) &rarr; <strong>WPA (2003)</strong> (MIC и TKIP) &rarr; <strong>WPA2 (2004/2006)</strong> (обязательный <strong>AES + CCMP</strong>; уязвимость KRACK 2017) &rarr; <strong>WPA3 (2018)</strong> (обмен ключами SAE; уязвимости отката 2025) &rarr; <strong>Enhanced Open (OWE, RFC 8110)</strong> &rarr; <strong>Wi-Fi 7</strong> (обязательный WPA3 на 6 ГГц). Отключайте <strong>WPS</strong> (подбор PIN).</p>' +
          '<p><strong>Укрепление роутера и дизайн RF:</strong> Смените пароль по умолчанию, отключите удалённое управление, включите WPA2/WPA3-AES на всех диапазонах, обновите прошивку, изолируйте гостевую сеть и используйте <strong>3 слабые AP вместо 1 мощной</strong> (L4), ограничивая радиосигнал стенами офиса. Скрытие SSID (раскрывается в <code>airodump-ng</code>) и MAC-фильтрация защитой не являются.</p>' +
          '<p><strong>Корпоративный Wi-Fi (802.1X / EAP) и взаимная аутентификация:</strong> <strong>EAP-TLS</strong> требует сертификаты и клиента, и сервера (максимум защиты, сложно); <strong>PEAP</strong> и <strong>EAP-TTLS</strong> — только сертификат сервера; <strong>EAP-FAST</strong> — без сертификатов. <strong>Взаимная аутентификация</strong> (проверка в обе стороны) предотвращает атаки <strong>MitM через поддельные точки (Rogue AP / Evil Twin)</strong>.</p>' +
          '<p><strong>Мобильные устройства, MDM и криминалистика (M12 и L6):</strong> Каналы связи: сотовая связь, Wi-Fi, Bluetooth, <strong>NFC</strong> (бесконтактная оплата), <strong>ИК (IR)</strong> (пульт ТВ), <strong>USB</strong> (единственный проводной). <strong>Jailbreak</strong> (Apple) и <strong>Rooting</strong> (Android) снимают ограничения ОС; <strong>Sideloading</strong> — установка сторонних приложений (наименее навязчив). В L6 разобраны smishing, переупакованные <code>.apk</code> (<strong>Mamont/Creduz</strong>), Bluetooth <strong>BlueBugging / BlueBorne</strong>, zero-click <strong>Pegasus на iOS 18.4.1</strong>, заводские бэкдоры <strong>Triada/Keenadu</strong>. <strong>MDM</strong> обеспечивает контейнеризацию, белые списки приложений, блокировку экрана, контекстную аутентификацию, геолокацию (~5 м)/геозоны и удалённое стирание (remote wipe). Криминалистика (L6): <strong>Logical extraction</strong> против <strong>Physical extraction</strong> и инструменты <strong>MobSF, Cellebrite, Frida, Drozer</strong>.</p>',
        table: {
          captionEn: 'EAP Variants, Wi-Fi Standards & Mobile Compromise Comparison',
          captionRu: 'Сравнение типов EAP, стандартов Wi-Fi и способов обхода мобильной ОС',
          headersEn: ['Protocol / Term', 'Certificates / Encryption', 'Security & Exam Notes'],
          headersRu: ['Протокол / термин', 'Сертификаты / шифрование', 'Безопасность и заметки экзамена'],
          rows: [
            ['WEP / WPA / WPA2 / WPA3', 'RC4 / TKIP / AES-CCMP / AES-SAE', 'Why WPA2 > WPA: mandatory AES (replaced TKIP)'],
            ['EAP-TLS', 'Client cert + Server cert', 'Highest security, hardest to deploy'],
            ['PEAP / EAP-TTLS', 'Server cert only', 'Medium security & deployment effort'],
            ['EAP-FAST', 'No certificates required', 'Easiest to deploy, uses PAC'],
            ['Mutual Authentication', 'Client verifies AP & AP verifies client', 'Prevents Man-in-the-Middle from Rogue APs'],
            ['Jailbreak / Root / Sideload', 'iOS / Android / Any', 'Sideloading unapproved apps is least invasive']
          ]
        },
        trap: {
          en: 'Exam Trap: Why is WPA2 better than WPA? Mandatory use of AES (AES replaced TKIP, not vice versa). What stops MitM from Rogue AP? Mutual authentication. Contactless payment = NFC. Remote wipe erases lost phone; geolocation finds it.',
          ru: 'Ловушка экзамена: почему WPA2 лучше WPA — обязательный AES. Что предотвращает MitM через Rogue AP — взаимная аутентификация. Бесконтактная оплата — NFC. Скрытие SSID не защищает сеть.'
        },
        hook: {
          en: 'EAP Certs Ladder: TLS = Two certs (Client+Server), PEAP/TTLS = One (Server), FAST = Zero certs. Mutual auth = both courier and recipient show ID.',
          ru: 'Сертификаты EAP: TLS = Два (клиент+сервер), PEAP/TTLS = Один (сервер), FAST = Ноль. Взаимная аутентификация — паспорта показывают оба.'
        }
      },
      {
        id: 'm12-7',
        num: '12.7',
        titleEn: 'High Availability: Five Nines (99.999%), N+1/2N/2N+1, RAID (0/1/5/6/10), STP & FHRP',
        titleRu: 'Высокая доступность: «пять девяток», N+1/2N/2N+1, RAID (0/1/5/6/10), STP и FHRP',
        en: '<p><strong>High Availability (HA)</strong> minimizes downtime through three mandatory design principles: (1) eliminate <strong>Single Points of Failure (SPOF)</strong> (an unmirrored router, single ISP link, single switch cable, single PSU, single DB server, single facility, or even an <em>irreplaceable IT specialist</em>), (2) provide <strong>reliable crossover</strong>, and (3) <strong>detect failures immediately</strong> with automated recovery. <strong>Five Nines (99.999%)</strong> availability allows <strong>less than 5.26 minutes of downtime per year</strong> (vs. 99.99% &asymp; 52 minutes/year), achieved via standardized hardware, clustering, and shared components.</p>' +
          '<p><strong>Redundancy Architectures:</strong> <strong>N+1</strong> adds one hot spare for every component type (survives 1 failure; <em>not</em> fully redundant); <strong>2N</strong> doubles the entire active path (survives full path failure at 2&times; cost); <strong>2N+1</strong> provides full active duplication plus an extra spare during maintenance.</p>' +
          '<p><strong>RAID Storage Redundancy:</strong> spreads data across multiple drives (hardware controller or OS software). Remember: <strong>RAID protects against disk failure, NOT accidental deletion or ransomware (never replaces backups)</strong>.</p>' +
          '<ul>' +
          '<li><strong>RAID 0 (Striping, min 2 disks):</strong> maximum speed, <strong>zero fault tolerance</strong>.</li>' +
          '<li><strong>RAID 1 (Mirroring, min 2 disks):</strong> duplicates all data across disks; survives 1 disk failure (minimum disks for fault tolerance).</li>' +
          '<li><strong>RAID 5 (Striping + Distributed Parity, min 3 disks):</strong> balances read/write speed and capacity; survives 1 disk loss.</li>' +
          '<li><strong>RAID 6 (Double Parity, min 4 disks):</strong> survives 2 simultaneous disk failures.</li>' +
          '<li><strong>RAID 10 (Mirrored + Striped, min 4 disks):</strong> high performance + survives 1 disk per mirror pair.</li>' +
          '</ul>' +
          '<p><strong>Layer 2 &amp; Layer 3 Network Redundancy:</strong> <strong>STP / RSTP (Spanning Tree Protocol)</strong> provides redundant switch links without Layer 2 broadcast storms/loops by blocking alternate paths and unblocking them upon link failure. First-Hop Redundancy Protocols (<strong>HSRP, VRRP, GLBP</strong>) pair routers behind one shared <strong>Virtual IP</strong> default gateway so end hosts experience seamless failover.</p>',
        ru: '<p><strong>Высокая доступность (HA)</strong> исключает простои за счёт трёх принципов: (1) устранение <strong>единых точек отказа (SPOF)</strong> (единственный роутер, один канал ISP, один кабель, один БП, одна БД, одно здание или даже <em>один незаменимый сотрудник</em>), (2) надёжное <strong>переключение (crossover)</strong> и (3) <strong>мгновенное обнаружение сбоев</strong>. <strong>«Пять девяток» (99,999%)</strong> означают <strong>менее 5,26 минут простоя в год</strong> (99,99% — ~52 минуты) за счёт стандартизации, кластеризации и общих компонентов.</p>' +
          '<p><strong>Схемы резервирования:</strong> <strong>N+1</strong> даёт 1 горячий запас на каждый тип компонента (переживает 1 отказ, <em>не является</em> полным резервированием); <strong>2N</strong> полностью дублирует весь тракт (вдвое дороже); <strong>2N+1</strong> — полное дублирование плюс дополнительный резерв на время ремонта.</p>' +
          '<p><strong>Уровни RAID:</strong> распределяют данные по дискам (аппаратный контроллер или ОС). <em>Важно:</em> <strong>RAID спасает от поломки диска, но НЕ заменяет резервные копии при удалении или шифровальщике</strong>.</p>' +
          '<ul>' +
          '<li><strong>RAID 0 (Striping, мин. 2 диска):</strong> максимальная скорость, <strong>отказоустойчивость = 0</strong>.</li>' +
          '<li><strong>RAID 1 (Mirroring, мин. 2 диска):</strong> полное зеркало; минимум дисков для отказоустойчивости (переживает 1 диск).</li>' +
          '<li><strong>RAID 5 (Striping + Parity, мин. 3 диска):</strong> чередование с распределённой чётностью; переживает отказ 1 диска.</li>' +
          '<li><strong>RAID 6 (Двойная чётность, мин. 4 диска):</strong> переживает одновременный отказ 2 дисков.</li>' +
          '<li><strong>RAID 10 (Mirror + Stripe, мин. 4 диска):</strong> высокая скорость и надёжность (до 1 диска в каждой зеркальной паре).</li>' +
          '</ul>' +
          '<p><strong>Сетевое резервирование L2 и L3:</strong> Протокол <strong>STP / RSTP</strong> позволяет прокладывать избыточные кабели между коммутаторами без петель Layer 2 (блокируя лишние пути и открывая их при аварии). Протоколы <strong>HSRP, VRRP, GLBP</strong> объединяют маршрутизаторы за общим <strong>виртуальным IP-шлюзом</strong>.</p>',
        table: {
          captionEn: 'RAID Levels (0/1/5/6/10) & N+1 vs 2N Redundancy Matrix',
          captionRu: 'Сводная таблица уровней RAID и схем резервирования N+1 / 2N',
          headersEn: ['Technology / Level', 'Min Disks / Setup', 'Fault Tolerance & Primary Tradeoff'],
          headersRu: ['Технология / уровень', 'Мин. дисков / схема', 'Отказоустойчивость и особенность'],
          rows: [
            ['RAID 0 (Striping)', '2', '0 disks (fast, NO fault tolerance)'],
            ['RAID 1 (Mirroring)', '2', '1 disk (minimum disks for fault tolerance; 50% capacity)'],
            ['RAID 5 (Striping + Parity)', '3', '1 disk (balanced speed & cost; write slower than 0/1)'],
            ['RAID 6 (Double Parity)', '4', '2 disks (large arrays/archives; higher parity overhead)'],
            ['RAID 10 (Mirror + Stripe)', '4', '1 per mirror pair (fastest fault-tolerant DB option)'],
            ['N+1 vs 2N vs 2N+1', '1 spare vs 2x full vs 2x+1', 'N+1 survives 1 failure; 2N survives full path loss']
          ]
        },
        code: {
          label: 'Linux RAID 5 (mdadm) & Cisco HSRP / STP Verification',
          content: '$ sudo mdadm --create /dev/md0 --level=5 --raid-devices=3 /dev/sdb /dev/sdc /dev/sdd\n$ cat /proc/mdstat\nmd0 : active raid5 sdd[3] sdc[1] sdb[0]\n\nR1(config-if)# standby 1 ip 192.0.2.100     ! Virtual gateway IP (HSRP)\nR1(config-if)# standby 1 priority 110\nR1(config-if)# standby 1 preempt\nSwitch# show spanning-tree                    ! Gi0/2 Altn BLK prevents L2 loop'
        },
        trap: {
          en: 'Exam Trap: Striping with parity on 3 disks = RAID 5. Fault tolerance with fewest disks = RAID 1. Five nines = <5.26 min/yr (note Cisco bank quirk: NYSE is the answer for where 99.999% may be cost-prohibitive). Switch redundancy without L2 loops = STP.',
          ru: 'Ловушка экзамена: чередование с чётностью на 3 дисках — RAID 5; минимальное число дисков для отказоустойчивости — RAID 1. «Пять девяток» — <5,26 мин/год. Коммутаторы без петель L2 — STP.'
        },
        hook: {
          en: 'RAID 0 = zero safety; RAID 1 = 1 mirror copy; RAID 5 = 3+ disks with parity; N+1 = 4 wheels + 1 spare tire.',
          ru: 'RAID 0 — ноль защиты; RAID 1 — одно зеркало; RAID 5 — от 3 дисков с чётностью; N+1 — 4 колеса и запаска.'
        }
      },
      {
        id: 'm12-8',
        num: '12.8',
        titleEn: 'Resilient Design, Replication, Backups & Power/Environmental Protection (UPS, Generators)',
        titleRu: 'Устойчивый дизайн, репликация, правила бэкапов и защита электропитания (ИБП/генераторы)',
        en: '<p><strong>Resilient Design &amp; HA Clustering:</strong> Resiliency builds networks and apps that tolerate component failures and cyberattacks using fault-tolerant hardware, HA clusters (identical servers sharing storage simultaneously), and verified backup/restore procedures (note higher availability increases cost). Cisco IOS resilience secures the active boot image and running config via <code>secure boot-image</code> and <code>secure boot-config</code>.</p>' +
          '<p><strong>Location Replication &amp; 4 Backup Rules:</strong> Replication options vary by RPO and bandwidth: <strong>Synchronous</strong> (real-time, zero data loss, high bandwidth, short site distance), <strong>Asynchronous</strong> (near real-time, lower bandwidth, supports distant sites), and <strong>Point-in-Time</strong> (periodic scheduled snapshots, lowest bandwidth). Four mandatory backup rules: (1) <strong>Frequency</strong> (weekly/monthly full + frequent partial backups—too many partials slow recovery), (2) <strong>Storage</strong> (rotate off-site per <strong>3-2-1-1-0 rule</strong>, L13), (3) <strong>Security</strong> (encrypt and password-protect backups), and (4) <strong>Validation</strong> (test restores regularly—an untested backup is merely an assumption!).</p>' +
          '<p><strong>Power Threats, UPS &amp; Generators:</strong> Data centers draw dual utility feeds from separate substations with power conditioning. Distinguish the 6 voltage anomalies: excess voltage = momentary <strong>Spike</strong> / prolonged <strong>Surge</strong>; low voltage = momentary <strong>Sag (Dip)</strong> / prolonged <strong>Brownout</strong>; total loss = momentary <strong>Fault</strong> / prolonged <strong>Blackout</strong>. A <strong>UPS (Uninterruptible Power Supply)</strong> bridges brief drops so servers perform a <strong>graceful shutdown</strong> (not all-day operation), while fuel <strong>Generators</strong> sustain long blackouts (accounting for heavy motor <em>inrush current</em> at startup).</p>',
        ru: '<p><strong>Устойчивый дизайн (Resilient Design) и кластеры HA:</strong> Проектирование сетей и приложений, способных пережить сбои и атаки (отказоустойчивое железо, HA-кластеры с общим хранилищем, резервные копии и планы восстановления). В Cisco IOS команды <code>secure boot-image</code> и <code>secure boot-config</code> защищают образ ОС и конфигурацию от удаления.</p>' +
          '<p><strong>Репликация площадок и 4 правила бэкапов:</strong> <strong>Синхронная (Synchronous)</strong> — в реальном времени (высокая полоса, близкие площадки); <strong>Асинхронная (Asynchronous)</strong> — почти в реальном времени (меньше полоса, дальние площадки); <strong>Point-in-Time</strong> — периодические снимки. Четыре правила бэкапов: (1) <strong>Частота</strong> (полный раз в неделю/месяц + частые частичные), (2) <strong>Хранение</strong> (ротация вне площадки, правило <strong>3-2-1-1-0</strong> из L13), (3) <strong>Защита</strong> (пароль и шифрование), (4) <strong>Проверка</strong> (обязательный тестовый откат — непроверенный бэкап является лишь предположением).</p>' +
          '<p><strong>Проблемы питания, ИБП и генераторы:</strong> ЦОД запитывают от двух независимых подстанций со стабилизацией. Шесть проблем напряжения: избыток — краткий <strong>Spike</strong> / долгий <strong>Surge</strong>; нехватка — краткий <strong>Sag (Dip)</strong> / долгий <strong>Brownout</strong>; отсутствие — краткий <strong>Fault</strong> / долгий <strong>Blackout</strong>. <strong>ИБП (UPS)</strong> даёт время на <strong>корректное завершение работы</strong> (не для работы весь день), а при длительном отключении запускаются <strong>генераторы</strong> (с учётом пускового тока <em>inrush current</em>).</p>',
        table: {
          captionEn: 'Power Anomalies Matrix & Location Replication Modes',
          captionRu: 'Матрица проблем электропитания и режимов репликации',
          headersEn: ['Condition / Replication', 'Momentary / Real-Time', 'Prolonged / Delayed'],
          headersRu: ['Состояние / репликация', 'Кратковременно / сразу', 'Длительно / с задержкой'],
          rows: [
            ['Too much voltage', 'Spike', 'Surge'],
            ['Too little voltage', 'Sag (Dip)', 'Brownout'],
            ['Total loss of power', 'Fault', 'Blackout'],
            ['Site replication modes', 'Synchronous (real-time, high BW, close)', 'Asynchronous (near RT, distant) / Point-in-time']
          ]
        },
        trap: {
          en: 'Exam Trap: Course exam question asks for the three power problems -> Spike, Brownout, Blackout ("flicker", "spark", "glow" are distractors). Also, UPS is for graceful shutdown (not running all day).',
          ru: 'Ловушка экзамена: три проблемы питания в тесте — Spike, Brownout, Blackout («flicker», «spark» — ловушки). ИБП (UPS) нужен для корректного выключения, а не для работы целый день.'
        },
        hook: {
          en: 'Short problems = Spike / Sag / Fault; Long problems = Surge / Brownout / Blackout. Untested backup = no backup.',
          ru: 'Короткие сбои — Spike / Sag / Fault; длинные — Surge / Brownout / Blackout. Непроверенная копия — не копия.'
        }
      },
      {
        id: 'm12-9',
        num: '12.9',
        titleEn: 'SCADA/ICS Isolation, IoT/Embedded Systems (Aisuru Botnet) & VoIP Hardening',
        titleRu: 'Изоляция SCADA/ICS, защита IoT и встроенных систем (ботнет Aisuru) и VoIP',
        en: '<p><strong>SCADA &amp; Industrial Control Systems (ICS):</strong> monitor and control critical infrastructure (power plants, water treatment, pipelines, manufacturing). Legacy SCADA/OT systems were built <strong>without network connectivity or cybersecurity controls</strong> and cannot be rebooted or patched on a standard IT cadence without risking physical or city-wide outages. <strong>Stuxnet</strong> proved malware can physically destroy industrial centrifuges. Mandatory defense: <strong>air-gap or strictly separate/isolate the SCADA network from the corporate LAN and Internet</strong> (Purdue model segmentation, unidirectional gateways).</p>' +
          '<p><strong>IoT &amp; Embedded Systems (M12 &amp; L10):</strong> Embedded devices—SoCs (Raspberry Pi, Arduino), FPGAs, <strong>RTOS</strong> (real-time OS optimizing deterministic latency over throughput; vulnerable to code injection, DoS, and <em>priority inversion</em>), and <strong>Zigbee</strong> WPANs—suffer from poor authentication, hardcoded default credentials, unpatchable firmware ("implied trust"), and exposure on <strong>Shodan</strong>. They also face <strong>side-channel attacks</strong> including <strong>timing attacks</strong> (measuring execution time differences), power, electromagnetic, and acoustic leakage. Unsecured IoT fuels record DDoS botnets such as <strong>Aisuru (31.4 Tbps, Dec 2025, L3/L10)</strong>. <strong>First mandatory steps before connecting an IoT device:</strong> change default administrator credentials, update firmware, and isolate on a separate VLAN.</p>' +
          '<p><strong>VoIP Security:</strong> VoIP is only as reliable and secure as the underlying IP network. Countermeasures: <strong>encrypt voice packets</strong> (SRTP/TLS) to stop eavesdropping; protect gateways/switches with <strong>SSH</strong>; change default passwords; deploy <strong>IDS</strong> against ARP poisoning; enforce strong authentication against <em>registration spoofing, proxy impersonating,</em> and <em>call hijacking</em>; and use <strong>VoIP-aware firewalls</strong>.</p>',
        ru: '<p><strong>SCADA и АСУ ТП (ICS):</strong> управляют критической инфраструктурой (энергетика, вода, заводы). Системы SCADA проектировались <strong>без расчёта на подключение к сетям</strong> и не допускают частых перезагрузок для патчей. Червь <strong>Stuxnet</strong> доказал, что кибератака может физически разрушать оборудование. Главная защита — <strong>изолировать (отделить / air-gap) сеть SCADA от корпоративной ЛВС и интернета</strong> (модель Purdue).</p>' +
          '<p><strong>IoT и встроенные системы (M12 и L10):</strong> Устройства интернета вещей, SoC (Raspberry Pi, Arduino), FPGA, <strong>RTOS</strong> (операционные системы реального времени; риски — внедрение кода, DoS, <em>priority inversion</em>) и <strong>Zigbee</strong> часто имеют слабую аутентификацию, заводские пароли, отсутствие патчей («подразумеваемое доверие») и легко находятся через <strong>Shodan</strong>. Они уязвимы к <strong>атакам по побочным каналам (side-channel)</strong> — включая <strong>timing attacks</strong> (анализ задержек ответа), утечки питания, ЭМ-излучения и звука. Взломанный IoT формирует гигантские ботнеты вроде <strong>Aisuru (31,4 Тбит/с, декабрь 2025, L3/L10)</strong>. <strong>Первые шаги перед подключением IoT:</strong> сменить учётные данные администратора по умолчанию, обновить прошивку и вынести в изолированный VLAN.</p>' +
          '<p><strong>Защита VoIP:</strong> Безопасность IP-телефонии зависит от сети: <strong>шифруйте голосовые пакеты</strong> от прослушивания, закрывайте шлюзы по <strong>SSH</strong>, меняйте стандартные пароли, ставьте <strong>IDS</strong> от ARP-спуфинга, внедряйте сильную аутентификацию против подмены регистрации (<em>registration spoofing</em>) и перехвата звонков (<em>call hijacking</em>), а также <strong>VoIP-файрволы</strong>.</p>',
        table: {
          captionEn: 'OT/SCADA, IoT/Embedded & VoIP Threat-to-Defense Mapping',
          captionRu: 'Сопоставление угроз и мер защиты для SCADA, IoT и VoIP',
          headersEn: ['Domain', 'Primary Vulnerability / Attack', 'Required Countermeasure'],
          headersRu: ['Домен', 'Главная уязвимость / атака', 'Обязательная мера защиты'],
          rows: [
            ['SCADA / ICS', 'Designed offline; Stuxnet-style physical sabotage', 'Separate SCADA/OT network from LAN (Purdue/air-gap)'],
            ['IoT Devices (Aisuru)', 'Default passwords, unpatched firmware, Shodan', 'Change default admin creds FIRST, update firmware, VLAN'],
            ['Embedded / SoC / RTOS', 'Poor auth, no patches, timing & side-channel leaks', 'Constant-time crypto, hardware shielding, isolation'],
            ['VoIP Telephony', 'Eavesdropping, ARP poison, registration spoofing', 'Encrypt voice packets, SSH gateways, IDS, VoIP firewall']
          ]
        },
        trap: {
          en: 'Exam Trap: First action before connecting an IoT device -> change default administrator credentials. Main embedded system vulnerability -> poor authentication and no patching. Protect VoIP from eavesdropping -> encrypt voice packets.',
          ru: 'Ловушка экзамена: первый шаг перед подключением IoT — сменить учётные данные администратора по умолчанию. Главная слабость встроенных систем — плохая аутентификация и отсутствие патчей. Защита VoIP от прослушивания — шифрование голосовых пакетов.'
        },
        hook: {
          en: 'If it cannot be patched (SCADA/ICS), isolate it from the LAN. For IoT: Default Passwords Off -> Firmware Up -> Separate VLAN.',
          ru: 'Если систему нельзя патчить (SCADA/ICS) — изолируй её от ЛВС. Для IoT правило: сменил пароль по умолчанию -> обновил прошивку -> вынес в отдельный VLAN.'
        }
      },
      {
        id: 'm12-10',
        num: '12.10',
        titleEn: 'Deception Technologies: Honeypots, Honeynets, Honeyfiles & DNS Sinkholes',
        titleRu: 'Технологии обмана и приманки: Honeypot, Honeynet, Honeyfile и DNS Sinkhole',
        en: '<p><strong>Deception Technologies</strong> add a synthetic decoy layer inside or at the perimeter of a network to <strong>distract attackers</strong> away from production assets, provide <strong>high-fidelity early warning</strong> (because legitimate employees have zero business touching decoys), and safely observe attacker tools, tactics, and procedures (TTPs).</p>' +
          '<ul>' +
          '<li><strong>Honeypot:</strong> a single decoy host or service configured to attract attackers, waste their time, and log every interaction.</li>' +
          '<li><strong>Honeynet:</strong> an entire network of interconnected honeypots emulating realistic enterprise infrastructure (servers, workstations, routers).</li>' +
          '<li><strong>Honeyfile:</strong> a realistic dummy file (e.g., <code>passwords.xlsx</code> or <code>salaries_2026.csv</code>) placed on a share so any read/copy attempt fires an immediate breach alert.</li>' +
          '<li><strong>DNS Sinkhole:</strong> an internal DNS defense that prevents resolution of known malicious hostnames/C2 domains by returning a controlled sinkhole IP—protecting internal users on <em>outbound</em> requests while flagging infected hosts.</li>' +
          '</ul>',
        ru: '<p><strong>Технологии обмана (Deception Technologies)</strong> создают ложный защитный слой, чтобы <strong>отвлечь злоумышленников</strong> от боевых систем, дать <strong>раннее предупреждение</strong> о вторжении (обычные сотрудники не обращаются к приманкам) и изучить методы атакующих.</p>' +
          '<ul>' +
          '<li><strong>Honeypot:</strong> одна система-приманка, имитирующая реальный сервер или сервис для фиксации действий хакера.</li>' +
          '<li><strong>Honeynet:</strong> целая сеть взаимосвязанных приманок, имитирующая корпоративный сегмент.</li>' +
          '<li><strong>Honeyfile:</strong> файл-приманка (например, <code>passwords.xlsx</code>), открытие или копирование которого мгновенно генерирует тревогу.</li>' +
          '<li><strong>DNS Sinkhole:</strong> блокирует разрешение известных вредоносных доменов (C2) для внутренних пользователей, перенаправляя запросы на безопасный «сливной» адрес и выявляя заражённые ПК.</li>' +
          '</ul>',
        table: {
          captionEn: 'Deception Technologies Comparison',
          captionRu: 'Сравнение технологий приманок (Deception)',
          headersEn: ['Tool', 'Scope / Form', 'Traffic Direction & Primary Value'],
          headersRu: ['Инструмент', 'Масштаб / форма', 'Направление и главная польза'],
          rows: [
            ['Honeypot', 'Single decoy system', 'Inbound/Lateral: lures attackers & logs TTPs'],
            ['Honeynet', 'Collection of interconnected honeypots', 'Inbound/Lateral: simulates whole enterprise segment'],
            ['Honeyfile', 'Dummy credential/financial file', 'Internal/Lateral: instant zero-noise insider/ransomware alert'],
            ['DNS Sinkhole', 'Internal DNS resolver blocklist', 'Outbound: stops users/malware resolving C2 domains']
          ]
        },
        trap: {
          en: 'Exam Trap: Distinguish direction—a Honeypot observes attackers coming IN (or moving laterally), whereas a DNS Sinkhole protects internal users going OUT by blocking malicious domain resolution.',
          ru: 'Ловушка экзамена: Honeypot ловит атакующих на входе/внутри сети, а DNS Sinkhole защищает своих пользователей на выходе, не давая разрешить вредоносный домен.'
        },
        hook: {
          en: 'Honeypot = fake safe; Honeynet = fake bank branch; Honeyfile = marked bill inside the drawer; DNS Sinkhole = blackhole phonebook blocking scam numbers.',
          ru: 'Honeypot — фальшивый сейф, Honeynet — фальшивый филиал, Honeyfile — меченая купюра, DNS Sinkhole — чёрный список номеров в телефонной книге.'
        }
      }
    ],
    quiz: [
      {
        qEn: 'Which biometric error is most dangerous for access control, and what is the strict 5-step execution order of a badge reader?',
        qRu: 'Какая ошибка биометрии наиболее опасна для контроля доступа и в каком строгом порядке работает считыватель карт-пропусков?',
        aEn: 'Type II error (False Acceptance Rate / FAR—admitting an unauthorized imposter) is most critical for access control. Badge reader order: Swipe badge -> Read number -> Send to computer -> Computer decides -> Transaction logged.',
        aRu: 'Наиболее критична ошибка Type II (ложный допуск постороннего — FAR). Порядок пропуска: провести картой (Swipe) -> считать номер (Read) -> отправить компьютеру (Send) -> принять решение (Decide) -> записать в лог (Log).'
      },
      {
        qEn: 'In the software deployment pipeline, what is the purpose of Staging, and what distinguishes Obfuscation, Input Validation, Integrity Checksums, and Code Signing?',
        qRu: 'Зачем нужна среда Staging, и чем отличаются обфускация, валидация ввода, проверка хеш-суммы и цифровая подпись кода (code signing)?',
        aEn: 'Staging mirrors production to verify software runs under required security settings. Obfuscation scrambles code/data to prevent reverse engineering; Input validation checks size/format/range/check digit before DB entry; Integrity checksums (SHA-256) confirm a file was not modified in transit; Code signing verifies the publisher\'s authenticity and code integrity.',
        aRu: 'Staging имитирует production для проверки работы с нужными настройками безопасности. Обфускация мешает обратной разработке; валидация проверяет ввод до записи в БД; сверка хеша доказывает, что файл не изменили в пути; code signing подтверждает подлинность автора.'
      },
      {
        qEn: 'Which secure protocols replace Telnet, HTTP, FTP, SNMP, and MIME, and which one uniquely provides non-repudiation?',
        qRu: 'Какие защищённые протоколы заменяют Telnet, HTTP, FTP, SNMP и MIME, и какой из них обеспечивает неотказуемость?',
        aEn: 'Telnet -> SSH (22), HTTP -> HTTPS/TLS (443), FTP -> FTPS or SCP (over SSH), SNMP -> SNMPv3, MIME -> S/MIME. S/MIME digitally signs and encrypts email, uniquely providing non-repudiation.',
        aRu: 'Telnet -> SSH, HTTP -> HTTPS/TLS, FTP -> FTPS или SCP (поверх SSH), SNMP -> SNMPv3, MIME -> S/MIME. Именно S/MIME обеспечивает неотказуемость (non-repudiation).'
      },
      {
        qEn: 'What are the exact purposes of VLANs, DMZ, DHCP Snooping, and Dynamic ARP Inspection (DAI)?',
        qRu: 'Каково точное назначение VLAN, DMZ, DHCP Snooping и Dynamic ARP Inspection (DAI)?',
        aEn: 'VLANs separate user traffic logically across broadcast domains (without encrypting it). A DMZ lets external hosts reach specific public servers (web/mail) while protecting the internal LAN. DHCP Snooping blocks rogue DHCP servers via trusted uplinks, and DAI validates ARP packets against the DHCP snooping binding table to stop ARP poisoning.',
        aRu: 'VLAN разделяет трафик пользователей на логические широковещательные домены (не шифруя его). DMZ даёт внешний доступ к публичным серверам, защищая внутреннюю ЛВС. DHCP Snooping блокирует поддельные DHCP-серверы, а DAI проверяет ARP-пакеты по таблице DHCP Snooping против ARP-спуфинга.'
      },
      {
        qEn: 'Compare EAP-TLS, PEAP/EAP-TTLS, and EAP-FAST, and explain how mutual authentication defeats Rogue AP attacks.',
        qRu: 'Сравните EAP-TLS, PEAP/EAP-TTLS и EAP-FAST, и объясните, как взаимная аутентификация защищает от Rogue AP.',
        aEn: 'EAP-TLS requires both client and server certificates (highest security); PEAP and EAP-TTLS require only a server certificate; EAP-FAST requires no certificates. Mutual authentication forces both the AP and client to verify each other\'s identity, preventing clients from connecting to rogue/evil-twin APs in MitM attacks.',
        aRu: 'EAP-TLS требует сертификаты клиента и сервера (самый надёжный); PEAP и EAP-TTLS — только сертификат сервера; EAP-FAST — без сертификатов. Взаимная аутентификация проверяет и клиента, и точку доступа, предотвращая MitM через поддельную Rogue AP.'
      },
      {
        qEn: 'How much annual downtime does Five Nines (99.999%) permit, compare RAID 0/1/5/6/10, and name the three exam power problems.',
        qRu: 'Сколько простоя в год допускают «пять девяток» (99,999%), сравните RAID 0/1/5/6/10 и назовите три проблемы питания из теста.',
        aEn: 'Five Nines (99.999%) permits under 5.26 minutes of downtime per year. RAID 0 = striping with zero protection; RAID 1 = mirroring (min 2 disks); RAID 5 = striping with parity (min 3); RAID 6 = double parity (min 4); RAID 10 = mirror + stripe (min 4). The three exam power problems are Spike, Brownout, and Blackout.',
        aRu: '«Пять девяток» (99,999%) — менее 5,26 минуты в год. RAID 0 — чередование без защиты; RAID 1 — зеркало (от 2 дисков); RAID 5 — чередование с чётностью (от 3); RAID 6 — двойная чётность (от 4); RAID 10 — зеркало + чередование (от 4). Три проблемы питания — Spike, Brownout, Blackout.'
      },
      {
        qEn: 'How do you defend SCADA/ICS networks, what are the mandatory first steps for IoT devices, and how do a Honeypot and DNS Sinkhole differ?',
        qRu: 'Как защищают сети SCADA/ICS, что делают в первую очередь с IoT-устройствами и чем отличается Honeypot от DNS Sinkhole?',
        aEn: 'Separate/isolate the SCADA network from the corporate LAN and Internet. Before connecting IoT devices, change default administrator credentials, update firmware, and isolate them in a VLAN. A Honeypot lures and logs inbound attackers on a decoy host, whereas a DNS Sinkhole blocks internal hosts outbound from resolving malicious C2 domains.',
        aRu: 'Сеть SCADA отделяют от корпоративной ЛВС и интернета. Для IoT сначала меняют пароли администратора по умолчанию, обновляют прошивку и изолируют в отдельный VLAN. Honeypot приманивает и изучает атакующих на ложном сервере, а DNS Sinkhole блокирует разрешение вредных доменов для своих пользователей на выходе.'
      }
    ]
  });

  // =========================================================================
  // M13 — ACCESS CONTROL
  // =========================================================================
  window.CSF_TOPICS.push({
    id: 'm13',
    part: 'part2',
    code: 'M13',
    lectures: ['L01', 'L07', 'L08', 'L09', 'L11'],
    titleEn: 'Access Control',
    titleRu: 'Контроль доступа',
    summaryEn: 'End-to-end Identity and Access Management (IAM): Physical/Logical/Administrative control families (mantraps, clipping levels), strict IAAA / AAA sequence & Windows NTFS/Share/Linux permissions, 5 authentication factors, Access Control Models (DAC, MAC, RBAC, ABAC, Rule-Based, TAC) & Horizontal vs Vertical violations, Zero Trust 3 pillars & 802.1X NAC, 2FA/MFA strength ladder & real bypasses (SIM swap, MFA fatigue Uber 2022, AiTM, Snowflake, Change Healthcare), Biometrics (FAR/FRR/CER), Passkeys (FIDO2), SSO/OAuth & egov.kz, NIST SP 800-63B-4 (>=15 chars) vs legacy secpol.msc & salted Argon2, auth protocols (PAP, CHAP, Kerberos, HMAC), Local vs Server AAA (TACACS+ TCP 49 vs RADIUS UDP 1812/1813), and Joiner-Mover-Leaver ("Dead souls", Midnight Blizzard, Marks & Spencer).',
    summaryRu: 'Полный цикл управления идентификацией и доступом (IAM): три семейства контролей (физический, логический, административный; mantrap и clipping level), строгий порядок IAAA / AAA и права Windows NTFS/Share/Linux, 5 факторов аутентификации, модели доступа (DAC, MAC, RBAC, ABAC, Rule-Based, TAC) и горизонтальные/вертикальные нарушения, 3 столпа Zero Trust и NAC 802.1X, лестница стойкости 2FA/MFA и реальные обходы (SIM-своп, MFA-усталость Uber 2022, AiTM, Snowflake, Change Healthcare), биометрия (FAR/FRR/CER), Passkeys FIDO2, SSO/OAuth и egov.kz, правила паролей NIST SP 800-63B-4 (от 15 символов) против secpol.msc и солёного Argon2, протоколы PAP/CHAP/Kerberos/HMAC, локальная против серверной AAA (TACACS+ TCP 49 и RADIUS UDP 1812/1813), типы аккаунтов, Joiner-Mover-Leaver, «мёртвые души», Midnight Blizzard и Marks & Spencer.',
    tags: ['aaa', 'iaaa', 'mantrap', 'clipping-level', 'ntfs', 'mfa', 'fido2', 'passkeys', 'nist-800-63b-4', 'dac', 'mac', 'rbac', 'abac', 'zero-trust', 'nac', 'kerberos', 'hmac', 'tacacs', 'radius', 'joiner-mover-leaver'],
    sections: [
      {
        id: 'm13-1',
        num: '13.1',
        titleEn: 'Three Access Control Families (Physical, Logical, Administrative), Mantraps & Clipping Levels',
        titleRu: 'Три семейства контроля доступа, тамбур-шлюз (Mantrap) и порог срабатывания (Clipping Level)',
        en: '<p>Every access control safeguard falls into one of three distinct families:</p>' +
          '<ul>' +
          '<li><strong>Physical Controls:</strong> tangible barriers preventing direct physical contact with rooms or systems—security guards, fences, door locks, swipe cards at facility entrances, motion detectors, alarms, CCTV cameras, laptop cable locks, guard dogs, and <strong>mantraps</strong>.</li>' +
          '<li><strong>Logical (Technical) Controls:</strong> hardware and software mechanisms regulating computer and network access—encryption, smart cards, passwords, <strong>biometrics</strong>, Access Control Lists (ACLs), authentication protocols, <strong>firewalls</strong>, routers, <strong>IDS</strong>, and <strong>clipping levels</strong>.</li>' +
          '<li><strong>Administrative Controls:</strong> policies, procedures, and governance focused on people and business practices—hiring workflows, background checks, data classification, <strong>security awareness training</strong>, staff evaluations, and the <strong>AAA framework</strong> as an organizational accountability control.</li>' +
          '</ul>' +
          '<p><strong>Mantrap (Two Mandatory Functions):</strong> A mantrap is a two-door security airlock where the second door opens only after the first closes and verifies one occupant. It performs <em>both</em> functions: (1) <strong>staggers entry one person at a time</strong> (defeating tailgating/piggybacking) and (2) <strong>traps unwanted or unauthorized intruders</strong>.</p>' +
          '<p><strong>Clipping Level (Logical Control):</strong> sets the baseline threshold of tolerated user mistakes before triggering a security alert or account lockout (e.g., 3 wrong passwords = normal human typo; 30 failed attempts = automated alert/flag).</p>',
        ru: '<p>Все средства контроля доступа делятся на три семейства:</p>' +
          '<ul>' +
          '<li><strong>Физические (Physical):</strong> реальные преграды против физического контакта — охрана, заборы, замки, пропускные карты на входе в здание, датчики движения, сигнализация, камеры, замки для ноутбуков, служебные собаки и <strong>тамбур-ловушка (mantrap)</strong>.</li>' +
          '<li><strong>Логические / технические (Logical):</strong> программные и аппаратные механизмы — шифрование, смарт-карты, пароли, <strong>биометрия</strong>, списки ACL, протоколы аутентификации, <strong>файрволы</strong>, маршрутизаторы, <strong>IDS</strong> и <strong>пороги срабатывания (clipping levels)</strong>.</li>' +
          '<li><strong>Административные (Administrative):</strong> политики и процедуры, связанные с людьми и процессами — найм, проверка биографии, классификация данных, <strong>обучение осведомлённости в ИБ</strong>, оценки персонала и система <strong>AAA</strong> как управленческий механизм.</li>' +
          '</ul>' +
          '<p><strong>Mantrap (две обязательные функции):</strong> двухдверный шлюз, где вторая дверь открывается только после закрытия первой. Он решает две задачи: (1) <strong>пропускает людей строго по одному</strong> (против прохода «за спиной» / tailgating) и (2) <strong>задерживает (блокирует) постороннего внутри шлюза</strong>.</p>' +
          '<p><strong>Clipping Level (логический контроль):</strong> допустимое число ошибок до срабатывания тревоги (например, 3 ошибки пароля — норма, 30 подряд — сигнал об атаке перебором).</p>',
        table: {
          captionEn: 'Three Access Control Families — Exam Categorization',
          captionRu: 'Три семейства контроля доступа для экзамена',
          headersEn: ['Control Family', 'Core Focus', 'Verified Exam Examples'],
          headersRu: ['Семейство', 'Основной фокус', 'Точные примеры из теста'],
          rows: [
            ['Physical', 'Tangible barriers & physical contact', 'Guards, fences, locks, mantraps, swipe cards at doors, CCTV'],
            ['Logical (Technical)', 'Hardware & software access enforcement', 'Biometrics, firewalls, IDS, passwords, encryption, ACLs, clipping levels'],
            ['Administrative', 'Policies, procedures & personnel', 'Hiring, background checks, security awareness training, policies, AAA']
          ]
        },
        trap: {
          en: 'Exam Trap: Security awareness training = Administrative control (NOT logical). Biometrics, firewalls, IDS, clipping levels = Logical controls. Swipe cards at building doors = Physical. Mantraps perform TWO functions (stagger flow + trap intruders)—options listing only one are incomplete.',
          ru: 'Ловушка экзамена: обучение осведомлённости — административный контроль. Биометрия, файрвол, IDS, clipping level — логический. У mantrap две задачи (пропуск по одному + задержание чужого).'
        },
        hook: {
          en: 'Physical = lock on the door; Logical = password/firewall on the computer; Administrative = HR & policy rule deciding who gets a key.',
          ru: 'Физический — замок на двери; логический — пароль и файрвол; административный — регламент, кому вообще можно выдать ключ.'
        }
      },
      {
        id: 'm13-2',
        num: '13.2',
        titleEn: 'Mandatory IAAA / AAA Sequence & Windows NTFS/Share vs Linux Permissions',
        titleRu: 'Строгий порядок IAAA / AAA и права доступа в Windows (NTFS/Share) и Linux (chmod)',
        en: '<p><strong>Mandatory IAAA / AAA Sequence:</strong> Access decisions execute in an unbreakable order—granting rights before proving identity would hand privileges to imposters:</p>' +
          '<ol>' +
          '<li><strong>Identification:</strong> claiming an identity with a unique, non-secret identifier (e.g., username <code>jenny</code>).</li>' +
          '<li><strong>Authentication ("Who are you?"):</strong> proving that claim (password, token, FIDO key, biometric).</li>' +
          '<li><strong>Authorization ("What may you do?"):</strong> automatically enforcing allowed resources and actions (<code>read, copy, edit, create, delete</code>) via group membership and authority-level policies. <em>Note:</em> Authentication can succeed while Authorization denies access!</li>' +
          '<li><strong>Accounting ("What did you do?") &amp; Accountability:</strong> real-time logging of accessed resources, duration (e.g., <em>"used SSH for 15 minutes"</em>), and modifications across <strong>6 AAA accounting types</strong> (<em>Network, Connection, EXEC, System, Command, Resource</em>). <strong>Accountability</strong> binds every recorded action back to a specific human, supported by data retention, media disposal, and compliance.</li>' +
          '</ol>' +
          '<p><strong>Windows NTFS &amp; Share Permissions:</strong> NTFS levels rank <code>Full Control &gt; Modify &gt; Read &amp; Execute &gt; Write &gt; Read</code> (+ <code>List Folder</code>). Explicit <strong>Deny overrides ALL Allow permissions</strong>, even for Administrators. New or copied files inherit parent folder permissions; <strong>ONLY moving a file within the SAME NTFS volume preserves its original permissions</strong> (moving across volumes = copy + delete, so it inherits destination permissions). When accessing shared folders over SMB, Windows enforces the <strong>most restrictive intersection</strong> of NTFS and Share permissions.</p>' +
          '<p><strong>Linux Lab (AuthN vs AuthZ):</strong> <code>groupadd</code> / <code>adduser</code> / <code>usermod -G</code> create identities in <code>/etc/passwd</code> (<code>x</code> pointer) and SHA-512 (<code>$6$</code>) hashes in <code>/etc/shadow</code>; <code>chmod</code> enforces authorization (on directories, <code>x</code> grants <code>cd</code> entry; <code>chmod 705</code> = <code>rwx---r-x</code>).</p>',
        ru: '<p><strong>Строгий порядок IAAA / AAA:</strong> Порядок этапов нарушать нельзя — выдача прав до проверки личности отдаст ресурсы самозванцу:</p>' +
          '<ol>' +
          '<li><strong>Идентификация (Identification):</strong> заявление личности через уникальный несекретный логин (например, <code>jenny</code>).</li>' +
          '<li><strong>Аутентификация (Authentication — «Кто ты?»):</strong> доказательство личности (пароль, токен, отпечаток, Passkey).</li>' +
          '<li><strong>Авторизация (Authorization — «Что тебе можно?»):</strong> автоматическое определение допустимых ресурсов и операций (чтение, правка, удаление, только SSH) по группам и должности. <em>Аутентификация может пройти, но авторизация откажет в доступе!</em></li>' +
          '<li><strong>Учёт (Accounting — «Что ты делал?») и Подотчётность (Accountability):</strong> регистрация действий, изменений и длительности сессии (<em>«пользовался SSH 15 минут»</em>) в рамках <strong>6 типов учёта</strong> (<em>Network, Connection, EXEC, System, Command, Resource</em>), привязывающая события к конкретному человеку.</li>' +
          '</ol>' +
          '<p><strong>Права в Windows (NTFS и Share):</strong> Уровни NTFS: <code>Full Control &gt; Modify &gt; Read &amp; Execute &gt; Write &gt; Read</code>. Явный запрет <strong>Deny перекрывает все разрешения</strong> (даже у администраторов). При копировании или переносе на другой том файл наследует права новой папки; <strong>только перемещение на ТОМ ЖЕ томе NTFS сохраняет исходные права</strong>. При доступе по сети действует <strong>самое строгое пересечение</strong> прав Share и NTFS.</p>' +
          '<p><strong>Лабораторная работа Linux:</strong> <code>groupadd</code> / <code>adduser</code> / <code>usermod -G</code> настраивают учётку (<code>/etc/passwd</code> и хеш <code>$6$</code> SHA-512 в <code>/etc/shadow</code>), а <code>chmod</code> задаёт авторизацию (бит <code>x</code> на папке нужен для входа <code>cd</code>; <code>705</code> = <code>rwx---r-x</code>).</p>',
        table: {
          captionEn: 'IAAA Credit Card Analogy, AAA Accounting Types & NTFS Rules',
          captionRu: 'Аналогия с картой, 6 типов учёта AAA и правила наследования NTFS',
          headersEn: ['Phase / Accounting / OS Rule', 'Exact Meaning', 'Course / Exam Example'],
          headersRu: ['Этап / учёт / правило ОС', 'Точное значение', 'Пример из курса / экзамена'],
          rows: [
            ['Identification vs Authentication', 'Claim of identity vs Proof of identity', 'Username (jenny) vs Password / Fingerprint'],
            ['Authorization vs Accounting', 'Allowed ops/time vs Recorded usage/duration', '"SSH only" (AuthZ) vs "SSH for 15 min" (Accounting)'],
            ['6 AAA Accounting Types', 'Network, Connection, EXEC, System, Command, Resource', 'PPP bytes, outbound SSH, shell, reboots, CLI cmds, start/stop'],
            ['Windows Read & Execute', 'View and run files without editing/creating', 'Allows reading reports without Modify/Write rights'],
            ['NTFS Move vs Copy', 'Move same volume preserves; Move diff / Copy inherits', 'Explicit DENY always overrides every Allow']
          ]
        },
        code: {
          label: 'Linux User/Group/Permissions (chmod) & Windows NTFS (icacls)',
          content: '# Linux: Authentication (/etc/shadow) & Authorization (chmod)\n$ sudo groupadd HR && sudo adduser jenny && sudo usermod -G HR jenny\n$ sudo grep jenny /etc/shadow\njenny:$6$Qx...hash...:19645:0:99999:7:::\n$ sudo chmod o-x /home/joe            # symbolic mode: remove enter for others\n$ sudo chmod 705 /home/joe            # octal mode: drwx---r-x\n\n# Windows: NTFS Permissions & Explicit Deny\nC:\\> icacls D:\\Reports\nD:\\Reports BUILTIN\\Administrators:(OI)(CI)(F)\n           CORP\\Sales:(OI)(CI)(RX)    # Read and execute\nC:\\> icacls D:\\Reports /deny CORP\\Intern:(R)'
        },
        trap: {
          en: 'Exam Trap: "Can access server XYZ using SSH only" = Authorization. "Accessed server XYZ for 15 minutes" = Accounting (duration always means accounting!). Viewing documents without editing/creating/deleting = Read and execute. The 3 AAA services are Authentication, Authorization, Accounting (NOT access, availability, repudiation).',
          ru: 'Ловушка экзамена: «доступ только по SSH» — Authorization; «пользовался 15 минут» — Accounting (длительность всегда означает учёт). Смотреть без правки/создания — Read and execute.'
        },
        hook: {
          en: 'Credit Card AAA: Who can use the card (AuthN) -> Spending limit (AuthZ) -> Monthly itemized bill (Accounting). Strict order: I -> A -> A -> A.',
          ru: 'Карта AAA: Кто владелец (AuthN) -> Лимит трат (AuthZ) -> Выписка транзакций (Accounting). Порядок I -> A -> A -> A нерушим.'
        }
      },
      {
        id: 'm13-3',
        num: '13.3',
        titleEn: 'Five Authentication Factors & The MFA Composition Rule',
        titleRu: 'Пять факторов аутентификации и правило комбинирования MFA',
        en: '<p>Classic Cisco defines three authentication categories, which modern IAM (L11) expands to <strong>five factors</strong>:</p>' +
          '<ol>' +
          '<li><strong>Something You Know (Knowledge):</strong> passwords, passphrases, PINs, secret answers.</li>' +
          '<li><strong>Something You Have (Possession):</strong> smart cards, hardware FIDO2 keys, OTP key fobs, registered smartphones.</li>' +
          '<li><strong>Something You Are (Inherence / Physiological Biometrics):</strong> fingerprints, facial scan, iris, retina, hand geometry, ear shape, DNA.</li>' +
          '<li><strong>Somewhere You Are (Location, L11 &amp; M12):</strong> IP geolocation, GPS (~5 m), trusted networks, <strong>geofencing</strong> (triggers action when crossing a virtual perimeter—distinct from <em>geotagging</em> photo coordinates).</li>' +
          '<li><strong>Something You Do (Behavioral Biometrics, L11):</strong> typing rhythm/keystroke dynamics, gait, touchscreen gestures, voice cadence, signature dynamics.</li>' +
          '</ol>' +
          '<p><strong>Strict MFA Rule:</strong> Multi-Factor Authentication requires proofs from <strong>at least two DIFFERENT categories</strong>—not two items from the same category. A password + PIN is still single-factor (both are knowledge). A bank card + PIN is true 2FA. If an employee loses a hardware fob, they must authenticate using proofs spanning remaining distinct categories (e.g., fingerprint + PIN + replacement fob = all three classic categories).</p>',
        ru: '<p>Классическая схема Cisco выделяет три категории факторов, а современная лекционная программа (L11) расширяет их до <strong>пяти факторов аутентификации</strong>:</p>' +
          '<ol>' +
          '<li><strong>То, что вы знаете (Knowledge):</strong> пароль, парольная фраза, PIN-код.</li>' +
          '<li><strong>То, что вы имеете (Possession):</strong> смарт-карта, аппаратный ключ FIDO2, брелок OTP, смартфон.</li>' +
          '<li><strong>То, кем вы являетесь (Inherence / физиологическая биометрия):</strong> отпечаток пальца, лицо, радужка, сетчатка, геометрия ладони, ухо, ДНК.</li>' +
          '<li><strong>То, где вы находитесь (Location, L11 и M12):</strong> геолокация (GPS ~5 м), доверенная подсеть, <strong>геозоны (geofencing</strong> — действие при пересечении границы; не путать с <em>geotagging</em>).</li>' +
          '<li><strong>То, что вы делаете (Behavior, L11):</strong> ритм набора текста, походка, жесты, голос, динамика подписи.</li>' +
          '</ol>' +
          '<p><strong>Железное правило MFA:</strong> Многофакторная аутентификация считает <em>разные категории</em>, а не количество предметов. Пароль + PIN — это НЕ MFA (оба «что знаешь»). Смарт-карта + брелок без пароля/биометрии тоже слабы (оба можно украсть вместе). При потере брелока бухгалтеру понадобится комбинация из разных категорий (например, отпечаток + PIN + брелок).</p>',
        table: {
          captionEn: 'The 5 Authentication Factors & MFA Validation Rules',
          captionRu: 'Пять факторов аутентификации и проверка корректности MFA',
          headersEn: ['Factor Category', 'Examples', 'Primary Weakness / Rule'],
          headersRu: ['Категория фактора', 'Примеры', 'Главная слабость / правило'],
          rows: [
            ['1. Know (Knowledge)', 'Password, passphrase, PIN', 'Can be guessed, phished, or leaked'],
            ['2. Have (Possession)', 'Smart card, FIDO key, key fob, phone', 'Can be lost or stolen physically'],
            ['3. Are (Inherence)', 'Fingerprint, face, iris, retina, DNA', 'Cannot be rotated if template leaks'],
            ['4. Somewhere (Location)', 'GPS (~5 m), geofencing, trusted IP', 'GPS/IP spoofing if used alone'],
            ['5. Do (Behavior)', 'Keystroke dynamics, gait, voice, gestures', 'Environmental variance (noise, injury)'],
            ['Valid MFA Test', 'Must span >= 2 DIFFERENT categories', 'Password + PIN = FAIL (1 category); Card + PIN = PASS (2FA)']
          ]
        },
        trap: {
          en: 'Exam Trap: Password + PIN is NEVER MFA (both belong to "something you know"). Smart card + key fob without PIN/biometric can both be stolen in one wallet. Also distinguish Geofencing (action on crossing boundary) vs Geolocation (locating a device) vs Geotagging (embedding coordinates in media).',
          ru: 'Ловушка экзамена: пароль + PIN — НЕ многофакторная аутентификация. Смарт-карта + брелок без пароля/биометрии уязвимы при краже одного кошелька. Различайте Geofencing (граница), Geolocation (поиск) и Geotagging (координаты в фото).'
        },
        hook: {
          en: 'Know + Have + Are + Where + Do = 5 fingers of IAM. Count CATEGORIES, not objects!',
          ru: 'Знаю + Имею + Являюсь + Нахожусь + Делаю = 5 факторов. В MFA считаем КАТЕГОРИИ, а не число предметов!'
        }
      },
      {
        id: 'm13-4',
        num: '13.4',
        titleEn: 'Access Control Models (DAC, MAC, RBAC, ABAC, Rule-Based, TAC) & Horizontal vs Vertical Access',
        titleRu: 'Модели контроля доступа (DAC, MAC, RBAC, ABAC, Rule-Based, TAC) и горизонтальный/вертикальный доступ',
        en: '<p>Six formal models dictate how authorization policies evaluate access requests:</p>' +
          '<ul>' +
          '<li><strong>DAC (Discretionary Access Control):</strong> the resource <em>owner</em> sets permissions via ACLs—the <strong>least restrictive</strong> model because authorized recipients can pass access onward.</li>' +
          '<li><strong>MAC (Mandatory Access Control):</strong> the OS/system strictly matches object <em>security labels</em> against user <em>clearance levels</em>—the <strong>strictest</strong> model (military/classified networks); users cannot override it.</li>' +
          '<li><strong>Role-Based (RBAC / Non-Discretionary Access Control):</strong> permissions bind to job roles and responsibilities rather than individuals, simplifying management as staff join or leave.</li>' +
          '<li><strong>Rule-Based Access Control:</strong> security administrators define global ACL conditions (e.g., blocking payroll access after hours/weekends, filtering by IP/protocol); users cannot alter rules.</li>' +
          '<li><strong>ABAC (Attribute-Based Access Control):</strong> dynamically evaluates attributes of all three entities—<strong>Subject + Object + Environment</strong> (e.g., role + file sensitivity + time of day/device posture).</li>' +
          '<li><strong>Time-Based Access Control (TAC):</strong> restricts access strictly by time of day and day of week.</li>' +
          '</ul>' +
          '<p><strong>Least Privilege, Horizontal vs. Vertical Access Control:</strong> <strong>Least privilege</strong> grants only the minimum access required for a task. <strong>Horizontal access control</strong> separates peers at the <em>same</em> privilege tier (a violation lets Alice view Bob\'s account/records at the same role level). <strong>Vertical access control</strong> separates privilege tiers (a violation lets a normal user execute admin functions = <strong>privilege escalation</strong>).</p>',
        ru: '<p>Шесть моделей контроля доступа определяют, кто и по каким правилам разрешает операции:</p>' +
          '<ul>' +
          '<li><strong>DAC (Дискреционный / избирательный):</strong> права назначает <em>владелец</em> ресурса через ACL — <strong>наименее строгая</strong> модель (получивший доступ может передать его дальше).</li>' +
          '<li><strong>MAC (Мандатный / принудительный):</strong> система жёстко сверяет <em>гриф секретности (label)</em> объекта и <em>допуск (clearance)</em> субъекта — <strong>самая строгая</strong> модель (военные/гостайна), изменить права владелец не может.</li>' +
          '<li><strong>Ролевой (RBAC / Non-Discretionary):</strong> права выдаются не человеку лично, а должности (роли), что резко упрощает администрирование.</li>' +
          '<li><strong>По правилам (Rule-Based):</strong> безопасники задают глобальные правила ACL (например, запрет доступа к зарплатной базе в нерабочее время), пользователи менять их не могут.</li>' +
          '<li><strong>Атрибутный (ABAC):</strong> решение принимается на основе свойств <strong>Субъекта + Объекта + Среды</strong> (роль, тип данных, время, геолокация, статус устройства).</li>' +
          '<li><strong>По времени (TAC):</strong> доступ ограничен исключительно часами и днями недели.</li>' +
          '</ul>' +
          '<p><strong>Наименьшие привилегии и горизонтальный/вертикальный доступ:</strong> <strong>Least privilege</strong> выдаёт только необходимый минимум прав. <strong>Горизонтальное нарушение</strong> — доступ к чужому аккаунту <em>того же</em> уровня прав (например, IDOR). <strong>Вертикальное нарушение</strong> — захват функций более высокого/административного уровня (<strong>повышение привилегий — privilege escalation</strong>).</p>',
        table: {
          captionEn: '6 Access Control Models & Apollo Course Scenarios',
          captionRu: '6 моделей контроля доступа и сценарии курса Apollo',
          headersEn: ['Model', 'Decision Authority', 'Course Scenario / Exam Keywords'],
          headersRu: ['Модель', 'Кто/что решает', 'Сценарий курса / ключевые слова'],
          rows: [
            ['DAC', 'Resource Owner', 'Finance manager grants team lead access; least restrictive, ACL'],
            ['MAC', 'System (Labels + Clearance)', 'Classified report readable only by cleared executives; strictest'],
            ['Role-Based (RBAC)', 'Job Role / Responsibilities', 'Only HR managers see contracts; alias: non-discretionary'],
            ['Rule-Based', 'Security Admin Conditions', 'No payroll DB access after hours/weekends; global ACL rules'],
            ['ABAC', 'Subject + Object + Environment', 'Evaluates all 3 attribute sets (incl. time as environment)'],
            ['TAC (Time-Based)', 'Time of day & day of week', 'Permits login strictly 08:00–18:00 Mon–Fri']
          ]
        },
        trap: {
          en: 'Exam Trap: Note "RBAC" can mean either Role-Based or Rule-Based—check context! If a question describes job roles and "Role-based" is missing from choices, select "Non-discretionary". If attributes of subject, object, and environment (including time) are mentioned, choose ABAC (NOT TAC).',
          ru: 'Ловушка экзамена: аббревиатурой RBAC обозначают и Role-Based, и Rule-Based. Если речь про должности, а варианта Role-based нет — выбирайте Non-discretionary. Если упомянуты субъект + объект + среда — это ABAC (а не TAC).'
        },
        hook: {
          en: 'DAC = Owner shares keys; MAC = Military clearance tags; Role = Job badge; Rule = Guard post orders; ABAC = Subject+Object+Environment; TAC = Clock only. Horizontal = same floor, neighbor\'s room; Vertical = sneaking up to the penthouse.',
          ru: 'DAC — хозяин делится ключами; MAC — военный гриф; Role — должность; Rule — устав; ABAC — три группы свойств; TAC — только часы. Горизонтальный взлом — чужая квартира на том же этаже; вертикальный — прорыв на этаж директора.'
        }
      },
      {
        id: 'm13-5',
        num: '13.5',
        titleEn: 'Zero Trust Architecture (3 Pillars) & Network Access Control (NAC / 802.1X)',
        titleRu: 'Архитектура Zero Trust (3 столпа) и контроль доступа к сети (NAC / 802.1X)',
        en: '<p><strong>Zero Trust ("Never Trust, Always Verify"):</strong> Legacy perimeter models implicitly trusted anyone already inside the LAN. Zero Trust abolishes implicit trust: <strong>every access decision point acts as a micro-perimeter</strong>, forcing users and services to re-authenticate repeatedly across resources even after passing initial login. This stops unauthorized access, limits breach blast radius, and blocks attacker <strong>lateral movement</strong>.</p>' +
          '<p><strong>Three Pillars of Zero Trust:</strong></p>' +
          '<ul>' +
          '<li><strong>Workforce:</strong> verifies human employees, contractors, and partners (strong MFA, SSO, least privilege).</li>' +
          '<li><strong>Workloads:</strong> protects applications, <strong>APIs, microservices, and containers</strong> communicating with databases or cloud backends.</li>' +
          '<li><strong>Workplace:</strong> secures physical and endpoint infrastructure—laptops, BYOD, servers, printers, and IoT devices.</li>' +
          '</ul>' +
          '<p><strong>NAC (Network Access Control) &amp; IEEE 802.1X:</strong> Because BYOD and IoT dramatically expand the attack surface beyond manual checking, <strong>NAC</strong> automatically evaluates every endpoint <em>before</em> permitting network entry (checking user role, device type, OS version, patches, antivirus) and handles guests via portals. Non-compliant devices are <strong>blocked, isolated in quarantine, or remediated</strong>. On wired/wireless ports, <strong>IEEE 802.1X</strong> enforces NAC across three roles: <em>Supplicant</em> (client) &rarr; <em>Authenticator</em> (switch/AP) &rarr; <em>Authentication Server</em> (RADIUS).</p>',
        ru: '<p><strong>Zero Trust («Никому не доверяй, всегда проверяй»):</strong> Старая модель считала всех внутри периметра своими. Zero Trust отменяет безусловное доверие: <strong>периметром становится каждая точка принятия решения о доступе</strong>, поэтому даже после входа пользователь и сервисы проходят повторную аутентификацию при обращении к следующим ресурсам. Это пресекает горизонтальное перемещение (lateral movement) атакующих.</p>' +
          '<p><strong>Три столпа Zero Trust:</strong></p>' +
          '<ul>' +
          '<li><strong>Workforce (Персонал):</strong> люди — сотрудники, подрядчики, их учётные записи и MFA.</li>' +
          '<li><strong>Workloads (Нагрузки):</strong> приложения, <strong>API, микросервисы и контейнеры</strong>, обращающиеся к базам и другим сервисам.</li>' +
          '<li><strong>Workplace (Рабочее место):</strong> устройства — ноутбуки, BYOD, серверы, принтеры и IoT.</li>' +
          '</ul>' +
          '<p><strong>NAC (Network Access Control) и стандарт 802.1X:</strong> Массовый BYOD и IoT нельзя проверить вручную, поэтому <strong>NAC</strong> автоматически проверяет устройство <em>до подключения к сети</em> (тип пользователя, тип устройства, ОС, патчи, антивирус), выдаёт гостевой доступ через портал и <strong>блокирует, изолирует в карантин или исправляет</strong> несоответствующие узлы. Технически контроль порта реализует <strong>802.1X</strong> (клиент Supplicant &rarr; коммутатор/точка Authenticator &rarr; сервер RADIUS).</p>',
        table: {
          captionEn: 'Zero Trust Three Pillars & NAC vs IDS Distinction',
          captionRu: 'Три столпа Zero Trust и отличие NAC от IDS',
          headersEn: ['Concept / Pillar', 'Scope / Entities Protected', 'Exam Scenario Trigger'],
          headersRu: ['Концепция / столп', 'Область защиты', 'Триггер в экзаменационном вопросе'],
          rows: [
            ['Workforce Pillar', 'Employees, identities, admins', 'Verify human user & role before SaaS/app access'],
            ['Workloads Pillar', 'Apps, APIs, microservices, containers', 'An API or container accessing a database'],
            ['Workplace Pillar', 'Laptops, servers, printers, IoT', 'Endpoints & physical office devices joining LAN'],
            ['NAC vs IDS', 'NAC = pre-admission compliance check; IDS = live traffic alerts', 'Evaluate BYOD compliance BEFORE network entry = NAC']
          ]
        },
        trap: {
          en: 'Exam Trap: An API or container querying a database = Workloads pillar (NOT Workforce or Workplace). Checking a BYOD laptop for compliance before letting it onto the network = NAC (NOT IDS, which only inspects traffic already flowing).',
          ru: 'Ловушка экзамена: обращение API или контейнера к БД — это столп Workloads (не Workforce и не Workplace). Проверка BYOD-устройства до входа в сеть — это NAC (не IDS).'
        },
        hook: {
          en: 'Zero Trust = security guard checking ID at EVERY interior office door, not just the street entrance. 3 W\'s: Workforce (Who), Workloads (Apps/APIs), Workplace (Hardware).',
          ru: 'Zero Trust — охрана проверяет пропуск на КАЖДОЙ двери внутри здания, а не только на вахте. Три W: Workforce (люди), Workloads (API/приложения), Workplace (железо).'
        }
      },
      {
        id: 'm13-6',
        num: '13.6',
        titleEn: '2FA / MFA Strength Ladder & Real-World Bypasses (SIM Swap, Uber 2022, AiTM, Snowflake)',
        titleRu: 'Лестница стойкости 2FA / MFA и реальные обходы (SIM-своп, Uber 2022, AiTM, Snowflake)',
        en: '<p>Not all Multi-Factor Authentication methods offer equal protection against modern phishing and social engineering. Lecture 11 ranks MFA controls on a strict <strong>Strength Ladder (strongest to weakest)</strong>:</p>' +
          '<ol>' +
          '<li><strong>Hardware Security Key / Passkey (FIDO2 / WebAuthn):</strong> cryptographically binds the authentication signature to the exact domain origin—<strong>phishing-resistant</strong>.</li>' +
          '<li><strong>Number-Matching Push Notification:</strong> requires typing the numeric challenge shown on the login screen, defeating blind approvals.</li>' +
          '<li><strong>TOTP Authenticator App (30-second rotating code):</strong> immune to telecom SIM swapping, but still vulnerable to real-time <strong>AiTM (Adversary-in-the-Middle)</strong> phishing proxies.</li>' +
          '<li><strong>Standard Approve/Deny Push:</strong> vulnerable to <strong>MFA Fatigue (Push Bombing)</strong>.</li>' +
          '<li><strong>SMS / Voice Call OTP:</strong> weakest factor—vulnerable to <strong>SIM swapping</strong>, SS7 interception, and carrier social engineering.</li>' +
          '</ol>' +
          '<p><strong>Real-World MFA Bypasses &amp; Breaches (L10 &amp; L11):</strong></p>' +
          '<ul>' +
          '<li><strong>Uber (2022):</strong> an attacker bought stolen contractor credentials, bombarded the contractor with <strong>MFA fatigue push notifications</strong> for over an hour, and texted via WhatsApp pretending to be IT support until the contractor tapped "Approve."</li>' +
          '<li><strong>AiTM Proxies &amp; Infostealers (<code>Lumma</code>, L10):</strong> AiTM proxies relay login + MFA in real time to steal the resulting authenticated <strong>session cookie</strong>; infostealers like <code>Lumma</code> steal active browser session cookies directly from endpoints—<strong>completely bypassing 2FA</strong> without needing the second factor again.</li>' +
          '<li><strong>Change Healthcare (2024) &amp; Snowflake (2024):</strong> both catastrophic breaches resulted from internet-facing portals and customer accounts <strong>lacking MFA</strong> altogether, letting attackers log in directly with stolen/infostealer passwords.</li>' +
          '</ul>',
        ru: '<p>Разные методы двухфакторной аутентификации (2FA/MFA) сильно отличаются по устойчивости к атакам. В лекции 11 приведена <strong>лестница стойкости (от самого надёжного к слабому)</strong>:</p>' +
          '<ol>' +
          '<li><strong>Аппаратный ключ / Passkey (FIDO2 / WebAuthn):</strong> криптографически привязан к домену сайта — <strong>неуязвим для фишинга</strong>.</li>' +
          '<li><strong>Push с вводом числа (Number-matching):</strong> пользователь должен ввести цифры с экрана входа, что исключает случайное подтверждение.</li>' +
          '<li><strong>TOTP-приложение (30-секундный код):</strong> защищено от подмены SIM, но перехватывается через фишинговый прокси <strong>AiTM</strong>.</li>' +
          '<li><strong>Обычный Push (Разрешить/Отклонить):</strong> уязвим к <strong>MFA-усталости (Push bombing)</strong>.</li>' +
          '<li><strong>SMS / голосовой код OTP:</strong> самый слабый вариант — <strong>SIM-своппинг</strong>, перехват SS7 и обман оператора связи.</li>' +
          '</ol>' +
          '<p><strong>Реальные инциденты обхода и отсутствия MFA (L10 и L11):</strong></p>' +
          '<ul>' +
          '<li><strong>Uber (2022):</strong> взломщик с купленным паролем подрядчика засыпал его телефон push-запросами (<strong>MFA fatigue</strong>) и написал в WhatsApp от имени ИТ-поддержки — подрядчик нажал «Approve», открыв всю сеть.</li>' +
          '<li><strong>AiTM-прокси и инфостилеры (<code>Lumma</code>, L10):</strong> перехватывают или воруют готовые <strong>сессионные cookie</strong> из браузера после успешного входа, что позволяет <strong>полностью обойти 2FA</strong>.</li>' +
          '<li><strong>Change Healthcare (2024) и Snowflake (2024):</strong> масштабнейшие утечки произошли из-за <strong>отсутствия обязательной MFA</strong> на портале Citrix и клиентских аккаунтах, куда хакеры вошли по утекшим паролям.</li>' +
          '</ul>',
        table: {
          captionEn: '2FA/MFA Strength Ladder & Real-World Compromise Vectors (L11)',
          captionRu: 'Рейтинг методов 2FA/MFA и реальные векторы обхода (L11)',
          headersEn: ['Tier / Method', 'Phishing / Fatigue Resistance', 'Known Bypass / Case Study'],
          headersRu: ['Уровень / метод', 'Стойкость к фишингу/усталости', 'Способ обхода / кейс'],
          rows: [
            ['1. FIDO2 Hardware Key / Passkey', 'Phishing-resistant (origin-bound)', 'Post-login session cookie theft (Lumma) only'],
            ['2. Number-Matching Push', 'Resists MFA fatigue', 'AiTM reverse proxy / session hijacking'],
            ['3. TOTP 30-sec App', 'Resists SIM swap', 'Phishable via AiTM reverse proxy'],
            ['4. Standard Approve/Deny Push', 'Vulnerable to fatigue', 'Push bombing / MFA Fatigue (Uber 2022)'],
            ['5. SMS / Voice OTP', 'Weakest', 'SIM swap, telecom social engineering; No MFA = Change Healthcare & Snowflake 2024']
          ]
        },
        trap: {
          en: 'Exam Trap: SMS OTP is NOT phishing- or SIM-swap-resistant, and standard TOTP codes CAN be phished by AiTM proxies. Only FIDO2/Passkeys are truly phishing-resistant at login—and even then, endpoint malware stealing session cookies (Lumma) must be stopped by EDR/device hygiene.',
          ru: 'Ловушка экзамена: SMS и обычный TOTP-код перехватываются фишингом (AiTM), а обычный Push ломается атакой MFA fatigue (Uber 2022). Устойчивы к фишингу только FIDO2/Passkeys, но после входа куки нужно защищать от стилеров (Lumma).'
        },
        hook: {
          en: 'MFA Ladder: Key/Passkey > Number Push > TOTP > Simple Push > SMS. Uber 2022 = Push Bombing; Snowflake/Change Healthcare 2024 = Zero MFA.',
          ru: 'Лестница: Ключ/Passkey > Push с числом > TOTP > Обычный Push > SMS. Uber 2022 = бомбёжка Push; Snowflake/Change Healthcare 2024 = забыли включить MFA.'
        }
      },
      {
        id: 'm13-7',
        num: '13.7',
        titleEn: 'Biometrics, Passkeys (FIDO2), SSO, Federated Identity/OAuth & egov.kz (L11)',
        titleRu: 'Биометрия, Passkeys (FIDO2), SSO, федеративная идентификация/OAuth и egov.kz (L11)',
        en: '<p><strong>Biometric Template Protection (L11):</strong> Biometrics require a reader, digitization software, and stored reference templates—balancing <strong>FRR (Type I)</strong> vs. <strong>FAR (Type II)</strong> via the <strong>CER</strong>. Crucially, unlike passwords, a leaked fingerprint or face cannot be changed; modern devices therefore store biometric templates strictly inside isolated hardware such as Apple\'s <strong>Secure Enclave</strong> or Android\'s TEE rather than transmitting raw templates to central servers.</p>' +
          '<p><strong>Passkeys (FIDO2 / WebAuthn, L11):</strong> replace shared secrets with asymmetric public-key challenge-response cryptography. The private key stays inside the user\'s hardware/device (unlocked locally by biometric/PIN); the server stores only the public key and sends a random challenge signed exclusively for the authentic domain origin—defeating phishing and credential leaks.</p>' +
          '<p><strong>SSO, Federated Identity, OAuth, Password Vaults &amp; KBA:</strong></p>' +
          '<ul>' +
          '<li><strong>Single Sign-On (SSO):</strong> authenticates a user once with a single credential set across multiple linked applications.</li>' +
          '<li><strong>Federated Identity Management / OAuth:</strong> enables multiple independent enterprises to accept credentials from an external Identity Provider (IdP, e.g., Google, Microsoft, Facebook) for web SSO. <em>Risk:</em> widens attack scope via a <strong>cascading effect</strong> (one breached IdP compromises every linked site); mitigate by tying logins to authorized corporate devices + MFA.</li>' +
          '<li><strong>Password Vault:</strong> stores <em>many different</em> credentials encrypted behind one master password (unlike SSO, accounts still have separate passwords).</li>' +
          '<li><strong>KBA (Knowledge-Based Authentication):</strong> resets forgotten passwords using personal questions (weak against OSINT/social leaks).</li>' +
          '</ul>' +
          '<p><strong>Kazakhstan e-Government Auth (<code>egov.kz</code>, L11):</strong> supports four authentication flows: (1) <strong>QR code via eGov Mobile</strong>, (2) <strong>EDS (ЭЦП from NCC RK / НУЦ РК) + SMS</strong>, (3) <strong>IIN/ID + password</strong>, and (4) <strong>Digital ID facial biometrics</strong>.</p>',
        ru: '<p><strong>Безопасность биометрии (L11):</strong> В отличие от пароля, отпечаток пальца или лицо нельзя «перевыпустить» при утечке базы. Поэтому современные смартфоны и ноутбуки хранят биометрические шаблоны локально в изолированном аппаратном чипе (<strong>Secure Enclave</strong> / TEE), не отправляя их на сервер, а точность настраивают по балансу <strong>FRR (Type I)</strong> и <strong>FAR (Type II)</strong> относительно точки <strong>CER</strong>.</p>' +
          '<p><strong>Passkeys (FIDO2 / WebAuthn, L11):</strong> заменяют пароли асимметричной криптографией. Приватный ключ никогда не покидает устройство пользователя (разблокируется локально отпечатком/лицом/PIN), а сервер проверяет подпись случайного вызова (challenge-response), привязанную строго к подлинному домену сайта — фишинг и утечка баз паролей бессильны.</p>' +
          '<p><strong>SSO, федеративная идентификация, OAuth, Password Vault и KBA:</strong></p>' +
          '<ul>' +
          '<li><strong>SSO (Single Sign-On):</strong> единый вход с одним набором учётных данных сразу в несколько приложений.</li>' +
          '<li><strong>Федеративная идентификация и OAuth:</strong> разные компании доверяют внешнему провайдеру идентификации (IdP: Google, Microsoft и др.). <em>Риск:</em> <strong>каскадный эффект (cascading effect)</strong> — взлом одного IdP открывает все связанные сайты; защита — привязка входа к авторизованному устройству и MFA.</li>' +
          '<li><strong>Менеджер паролей (Password Vault):</strong> хранит <em>много разных</em> паролей под одним мастер-паролем.</li>' +
          '<li><strong>KBA (Knowledge-Based Authentication):</strong> сброс забытого пароля по личным контрольным вопросам.</li>' +
          '</ul>' +
          '<p><strong>Аутентификация на портале <code>egov.kz</code> (L11):</strong> реализует 4 способа входа: (1) <strong>QR через eGov Mobile</strong>, (2) <strong>ЭЦП (НУЦ РК) + SMS</strong>, (3) <strong>ИИН + пароль</strong> и (4) <strong>биометрия Digital ID</strong>.</p>',
        table: {
          captionEn: 'Modern Identity Technologies: SSO vs Federation vs Vault vs Passkeys',
          captionRu: 'Сравнение современных технологий входа: SSO, Федерация, Менеджер паролей и Passkeys',
          headersEn: ['Technology', 'Core Mechanism', 'Key Benefit & Risk / Mitigation'],
          headersRu: ['Технология', 'Механизм работы', 'Преимущество и риск / защита'],
          rows: [
            ['Passkeys (FIDO2)', 'Device private key + origin-bound challenge', 'Phishing- & breach-proof; unlocked locally via Secure Enclave'],
            ['SSO', '1 credential across multiple internal apps', 'Convenience & central revocation'],
            ['Federated Identity / OAuth', 'Cross-enterprise IdP trust ("Sign in with Google")', 'Risk: cascading effect -> tie to authorized device'],
            ['Password Vault', 'Encrypted store of MANY unique passwords', 'Needs 1 strong master password + MFA'],
            ['KBA / egov.kz', 'Reset questions / QR, EDS+SMS, ID+pass, Biometrics', 'KBA weak vs OSINT; egov.kz uses NCC RK EDS & Digital ID']
          ]
        },
        trap: {
          en: 'Exam Trap: SSO uses ONE credential across apps; a Password Vault stores MANY different credentials behind one master password. Federated identity widens risk via a cascading effect—mitigate by tying login to an authorized device.',
          ru: 'Ловушка экзамена: SSO использует ОДНУ учётку для многих систем, а Password Vault хранит МНОГО разных паролей под одним мастер-паролем. Главный риск федеративной идентификации — каскадный эффект (защита — привязка к авторизованному устройству).'
        },
        hook: {
          en: 'Passkey = cryptographic proof tied to the exact URL; Vault = keyring holding 100 unique keys; Federation = master key opening partner buildings (cascading risk!).',
          ru: 'Passkey — криптоподпись с привязкой к точному домену; Vault — связка со 100 разными ключами; Федерация — пропуск в разные компании (риск каскада).'
        }
      },
      {
        id: 'm13-8',
        num: '13.8',
        titleEn: 'Credential Attacks, NIST SP 800-63B-4 (>=15 Chars) vs Legacy secpol.msc & Salted Argon2',
        titleRu: 'Атаки на пароли, стандарт NIST SP 800-63B-4 (>=15 символов) против secpol.msc и солёный Argon2',
        en: '<p><strong>Password &amp; Credential Attacks (L11):</strong> Attackers target passwords via <strong>Brute Force</strong>, <strong>Dictionary attacks</strong>, <strong>Credential Stuffing</strong> (reusing leaked password pairs across sites—exemplified by the <strong>16 billion credential compilation leak in June 2025</strong>), and <strong>Password Spraying</strong> (testing 1–2 common passwords like <code>Winter2025!</code> across thousands of accounts to avoid account lockouts).</p>' +
          '<p><strong>Modern Standard: NIST SP 800-63B-4 (August 2025, L11):</strong> overturns outdated password myths:</p>' +
          '<ul>' +
          '<li><strong>Length over complexity:</strong> require <strong>&ge; 15 characters</strong> for single-factor passwords (&ge; 8 when paired with MFA; support at least 64 characters).</li>' +
          '<li><strong>BANS composition rules:</strong> forbid mandatory uppercase/digit/special-character rules (which force predictable substitutions like <code>P@ssword1!</code>).</li>' +
          '<li><strong>BANS periodic 60–90 day rotation:</strong> rotate passwords <em>only</em> upon evidence or suspicion of compromise.</li>' +
          '<li><strong>Mandatory breach checks &amp; paste support:</strong> screen chosen passwords against known breached-password corpuses and <strong>allow pasting</strong> so users can use password managers.</li>' +
          '</ul>' +
          '<p><strong>Legacy Cisco / Windows <code>secpol.msc</code> Policy (Exam Context):</strong> In an Active Directory domain, Domain Controller Group Policy applies at logon; outside a domain, configure <strong>Local Security Policy (<code>secpol.msc</code></strong>, absent in Home edition). Course baseline example: Max password age <strong>90 days</strong>, Min age <strong>1 day</strong>, Min length <strong>8</strong>, Complexity <strong>3 of 4</strong>, History <strong>24</strong>, Account lockout <strong>5 failed attempts for 30 minutes</strong> (Audit Policy writes the Security Log).</p>' +
          '<p><strong>Secure Password Storage (L8 &amp; L11):</strong> Never store plaintext or fast hashes (MD5/SHA-1/raw SHA-256). Combine a unique per-user random <strong>salt</strong> (defeating precomputed rainbow tables) with a slow, memory-hard KDF—<strong>Argon2id</strong> (recommended), <code>bcrypt</code>, or <code>scrypt</code> (Hive Systems 2025).</p>',
        ru: '<p><strong>Атаки на учётные данные (L11):</strong> <strong>Brute Force</strong> (полный перебор), <strong>Dictionary</strong> (по словарю), <strong>Credential Stuffing</strong> (подстановка утекших пар логин/пароль на другие сайты — масштаб показала <strong>утечка 16 млрд записей в июне 2025 года</strong>) и <strong>Password Spraying</strong> (проверка 1–2 частых паролей по тысячам учёток в обход блокировки).</p>' +
          '<p><strong>Современный стандарт: NIST SP 800-63B-4 (август 2025, L11):</strong> радикально пересмотрел устаревшие советы:</p>' +
          '<ul>' +
          '<li><strong>Длина важнее сложности:</strong> минимум <strong>15 символов</strong> без MFA (и от 8 символов с MFA; поддержка до 64+ символов).</li>' +
          '<li><strong>ЗАПРЕЩАЕТ принудительные правила состава:</strong> не требовать обязательных заглавных, цифр и спецсимволов (это порождает предсказуемые пароли вида <code>P@ssword1!</code>).</li>' +
          '<li><strong>ЗАПРЕЩАЕТ периодическую смену каждые 60–90 дней:</strong> менять пароль нужно <em>только</em> при признаках компрометации.</li>' +
          '<li><strong>Проверка по базам утечек и разрешение вставки:</strong> запрещать пароли из публичных сливов и <strong>разрешать Ctrl+V</strong> для менеджеров паролей.</li>' +
          '</ul>' +
          '<p><strong>Классика Windows <code>secpol.msc</code> (контекст экзамена Cisco):</strong> В домене действуют политики контроллера домена (DC); на автономном ПК (кроме Home) настройки задают в <strong>Local Security Policy (<code>secpol.msc</code>)</strong>: макс. срок <strong>90 дней</strong>, мин. срок <strong>1 день</strong>, длина <strong>8</strong>, сложность <strong>3 из 4</strong>, история <strong>24</strong>, блокировка <strong>после 5 ошибок на 30 минут</strong>.</p>' +
          '<p><strong>Хранение паролей в БД (L8 и L11):</strong> Обязательно добавляйте случайную уникальную <strong>соль (salt)</strong> (против радужных таблиц) и используйте медленные KDF с высокой нагрузкой на память — <strong>Argon2id</strong>, <code>bcrypt</code> или <code>scrypt</code>.</p>',
        table: {
          captionEn: 'Legacy Windows secpol.msc Baseline vs Modern NIST SP 800-63B-4 (2025)',
          captionRu: 'Сравнение классики Windows secpol.msc и современного стандарта NIST SP 800-63B-4',
          headersEn: ['Policy Rule', 'Legacy Course / secpol.msc Example', 'Modern NIST SP 800-63B-4 (Aug 2025)'],
          headersRu: ['Параметр политики', 'Пример курса / secpol.msc', 'Современный NIST SP 800-63B-4 (2025)'],
          rows: [
            ['Minimum Length', '8 characters (admin passwords rotated 30/60d)', '>= 15 chars single-factor (>= 8 chars with MFA)'],
            ['Composition Complexity', '3 of 4 character classes', 'BANNED (no forced uppercase/digits/specials)'],
            ['Periodic Rotation', 'Max age 90 days (users) / 30–60d (admins)', 'BANNED (rotate ONLY on compromise)'],
            ['History / Breach Check', 'Remember 24 passwords', 'Screen against known breached password lists + allow paste'],
            ['Storage / Lockout', '5 attempts -> 30 min lockout (secpol.msc)', 'Unique random salt + slow memory-hard Argon2id/bcrypt']
          ]
        },
        code: {
          label: 'Windows Local Security Policy (secpol.msc / net accounts) & Salted Argon2 Concept',
          content: 'C:\\> secpol.msc\nC:\\> net accounts\nMinimum password length:              8\nMaximum password age (days):          90\nLength of password history maintained: 24\nLockout threshold:                    5\nLockout duration (minutes):           30\n\n# Modern KDF Storage Format (Argon2id = algorithm + params + random salt + hash)\n$argon2id$v=19$m=65536,t=3,p=4$c29tZXNhbHQ$RdescudvJCsgt3ub+b+dWRWJTmaaJObG'
        },
        trap: {
          en: 'Exam Trap: For a non-domain Windows PC password & lockout rule -> Local Security Policy (secpol.msc). Watch the NIST 800-63B-4 distinction: Cisco legacy questions still mention 8 chars/30-60-90d rotation, whereas L11 explicitly tests NIST 800-63B-4 (>=15 chars, bans composition & periodic rotation).',
          ru: 'Ловушка экзамена: политика паролей на ПК вне домена — secpol.msc. Различайте контекст: в старом тесте Cisco встречаются 8 символов и ротация 30/60/90 дней, а на вопросах по L11 стандарт NIST SP 800-63B-4 требует >=15 символов и запрещает принудительную сложность и регулярную смену.'
        },
        hook: {
          en: 'Stuffing = leaked pairs stuffed into other sites; Spraying = 1 common password sprayed across 1,000 usernames. NIST 2025: 15+ chars, Paste YES, Rotation NO.',
          ru: 'Stuffing — подстановка утекших пар, Spraying — «опрыскивание» тысяч аккаунтов одним частым паролем. NIST 2025: от 15 знаков, Ctrl+V — да, принудительной смене — нет.'
        }
      },
      {
        id: 'm13-9',
        num: '13.9',
        titleEn: 'Authentication Protocols (PAP, CHAP, MS-CHAP, Kerberos) & HMAC Integrity',
        titleRu: 'Протоколы аутентификации (PAP, CHAP, MS-CHAP, Kerberos) и криптография HMAC',
        en: '<p>Different network authentication protocols vary sharply in credential protection and replay resistance:</p>' +
          '<ul>' +
          '<li><strong>Basic Auth &amp; PAP (Password Authentication Protocol):</strong> sends usernames and passwords across the wire in <strong>plaintext</strong> (legacy; never use unencrypted).</li>' +
          '<li><strong>CHAP (Challenge-Handshake Authentication Protocol):</strong> authenticates via a three-way challenge-response using a one-way hash and <strong>periodically re-verifies</strong> the client during the active session to block session hijacking. (Microsoft\'s <strong>MS-CHAP/MS-CHAPv2</strong> adaptations support Windows clients but require TLS/PEAP tunneling due to cryptographic weaknesses).</li>' +
          '<li><strong>EAP &amp; 802.1X:</strong> EAP encapsulates hashed/tunneled authentication inside 802.1X toward a RADIUS server (only the server requires a certificate in PEAP/EAP-TTLS).</li>' +
          '<li><strong>Kerberos:</strong> default Windows Active Directory protocol providing <strong>mutual authentication</strong> via short-lived, <strong>timestamped tickets</strong> (preventing replay attacks—requires synchronized NTP clocks!). Workflow: Client &rarr; <strong>AS</strong> (Authentication Service issues <strong>TGT</strong> Ticket-Granting Ticket) &rarr; <strong>TGS</strong> (Ticket-Granting Service issues service ticket) &rarr; Target Server.</li>' +
          '</ul>' +
          '<p><strong>HMAC (Hash-based Message Authentication Code):</strong> Plain hashing detects accidental bit flips, but an attacker performing MitM can alter a message and recompute a valid plain hash. <strong>HMAC</strong> hashes the message combined with a <strong>shared secret key</strong> (<code>HMAC = H(key, message)</code>; use SHA-256+, not legacy MD5/SHA-1). The receiver looks up the user\'s secret key, recomputes the HMAC, and compares—simultaneously proving <strong>integrity AND data-origin authenticity</strong>. Used heavily in <strong>IPsec</strong> and Cisco routing update authentication (OSPF/EIGRP/RIP).</p>',
        ru: '<p>Сетевые протоколы аутентификации принципиально отличаются по стойкости к перехвату и повторному воспроизведению (replay):</p>' +
          '<ul>' +
          '<li><strong>Basic Auth и PAP:</strong> передают имя и пароль по сети <strong>открытым текстом</strong> (критически небезопасно).</li>' +
          '<li><strong>CHAP (Challenge-Handshake Authentication Protocol):</strong> проверяет клиента через трёхэтапный запрос-ответ с односторонним хешем и <strong>периодически перепроверяет</strong> сессию в процессе работы. (Варианты Windows <strong>MS-CHAP/v2</strong> без внешнего туннеля PEAP/TLS считаются устаревшими).</li>' +
          '<li><strong>EAP и 802.1X:</strong> передача аутентификации к серверу RADIUS (в PEAP сертификат нужен только серверу).</li>' +
          '<li><strong>Kerberos:</strong> стандартный протокол Active Directory с <strong>взаимной аутентификацией</strong> и <strong>временными билетами с отметкой времени</strong> (защита от replay-атак; критична синхронизация NTP!). Цепочка: Клиент &rarr; <strong>AS</strong> (выдаёт билет <strong>TGT</strong>) &rarr; <strong>TGS</strong> (выдаёт сервисный билет) &rarr; Целевой сервер.</li>' +
          '</ul>' +
          '<p><strong>HMAC (Hash-based Message Authentication Code):</strong> Обычный хеш ловит лишь случайные сбои (в атаке MitM злоумышленник просто пересчитает хеш подменённого текста). <strong>HMAC</strong> объединяет сообщение с <strong>секретным ключом</strong> (рекомендуется SHA-256 и выше). Сервер вычисляет HMAC по своему ключу и сравнивает — это одновременно доказывает <strong>целостность и подлинность источника</strong> (применяется в <strong>IPsec</strong> и аутентификации маршрутизации Cisco OSPF/RIP).</p>',
        table: {
          captionEn: 'Authentication Protocols & HMAC Integrity Comparison',
          captionRu: 'Сравнение протоколов аутентификации и HMAC',
          headersEn: ['Protocol', 'Mechanism / Encryption', 'Key Exam Property'],
          headersRu: ['Протокол', 'Механизм / защита', 'Ключевое свойство для экзамена'],
          rows: [
            ['PAP', 'Cleartext username/password', 'Transmits credentials in plaintext (insecure)'],
            ['CHAP', 'One-way hash challenge-response', 'Periodically re-verifies client during session'],
            ['Kerberos', 'Symmetric KDC (AS -> TGT -> TGS -> Ticket)', 'Mutual authentication + expiring timestamped tickets'],
            ['HMAC', 'Hash(message + shared secret key)', 'Used by IPsec & routing updates for integrity + authenticity']
          ]
        },
        code: {
          label: 'HMAC Generation (OpenSSL) & Cisco OSPF Keyed-Hash Authentication',
          content: '$ echo -n "msg" | openssl dgst -sha256 -hmac s3cretK3y\nSHA2-256(stdin)= 9b1b...e4a0\n\n! Cisco Router: keyed hash authentication for OSPF routing updates\nR1(config-router)# area 0 authentication message-digest\nR1(config-if)# ip ospf message-digest-key 1 md5 Str0ngK3y'
        },
        trap: {
          en: 'Exam Trap: IPsec needing integrity + packet origin authenticity with SHA-1/SHA-256 = HMAC (NOT plain SHA hashing, which cannot stop deliberate MitM modification). Kerberos tickets have timestamps and expire—so NTP clock sync is critical.',
          ru: 'Ловушка экзамена: для IPsec (целостность + подлинность источника с SHA-1/SHA-256) используется HMAC, а не обычный хеш (обычный хеш атакующий просто пересчитает). В Kerberos билеты истекают по времени (важен NTP).'
        },
        hook: {
          en: 'PAP = Plaintext; CHAP = Challenge-Hash periodic recheck; Kerberos = Theme-park wrist tickets that expire; HMAC = Hash + Secret Key.',
          ru: 'PAP — открытый текст; CHAP — перепроверка с хешем; Kerberos — временные билеты с отметкой времени; HMAC — хеш + секретный ключ.'
        }
      },
      {
        id: 'm13-10',
        num: '13.10',
        titleEn: 'Local vs Server-Based AAA, TACACS+ (TCP 49) vs RADIUS (UDP 1812/1813) & Packet Tracer CLI',
        titleRu: 'Локальная vs серверная AAA, TACACS+ (TCP 49) против RADIUS (UDP 1812/1813) и CLI',
        en: '<p><strong>Local (Self-Contained) AAA vs. Server-Based (Centralized) AAA:</strong></p>' +
          '<ul>' +
          '<li><strong>Local AAA:</strong> stores usernames and secrets directly in the router\'s local database and operates in <strong>3 steps</strong>. Suitable only for small networks—its <strong>biggest problem is that it does not scale well</strong> (admins must manually maintain accounts on every device).</li>' +
          '<li><strong>Server-Based AAA:</strong> routes all requests across <strong>4 steps</strong> to a dedicated central AAA server (often backed by <strong>Active Directory or LDAP</strong>), making it the preferred architecture for medium and large enterprises and regulatory log retention.</li>' +
          '</ul>' +
          '<p><strong>TACACS+ vs. RADIUS (High-Yield Exam Comparison):</strong> Both use a shared secret key and transport protocol to authenticate devices, yet differ fundamentally:</p>' +
          '<ul>' +
          '<li><strong>TACACS+:</strong> <strong>separates</strong> Authentication, Authorization, and Accounting; predominantly Cisco; runs over <strong>TCP port 49</strong>; <strong>encrypts the ENTIRE packet body</strong> (highest confidentiality); supports <strong>bidirectional CHAP</strong> and granular <strong>per-user router command authorization</strong>; offers limited accounting. Best for <em>administrative device management</em>.</li>' +
          '<li><strong>RADIUS:</strong> <strong>combines</strong> Authentication and Authorization (simple accept/deny); open IETF RFC standard; runs over <strong>UDP ports 1812/1813</strong> (legacy 1645/1646); <strong>encrypts ONLY the password</strong>; supports unidirectional CHAP; offers <strong>extensive accounting</strong>; lacks per-command authorization. Best for <em>802.1X, Wi-Fi, VPN, and ISP user access</em>.</li>' +
          '</ul>' +
          '<p><strong>Packet Tracer AAA CLI Rule:</strong> Always create a backup local account, configure the server host and shared secret key (used between router and server, <em>never</em> typed by users), activate <code>aaa new-model</code>, define a method list (e.g., <code>aaa authentication login default group tacacs+ local</code>), and bind it to console/VTY lines. Crucially, the <code>local</code> fallback executes <strong>ONLY if the AAA server fails to respond</strong>—never when the server explicitly rejects a wrong password!</p>',
        ru: '<p><strong>Локальная (Local) против серверной (Server-Based) AAA:</strong></p>' +
          '<ul>' +
          '<li><strong>Локальная AAA:</strong> хранит учётные записи на самом маршрутизаторе (<strong>3 шага</strong>). Подходит только для малых сетей — её <strong>главная проблема: плохо масштабируется</strong> (приходится вручную править пароли на каждом устройстве).</li>' +
          '<li><strong>Серверная (централизованная) AAA:</strong> направляет запросы на центральный сервер AAA (<strong>4 шага</strong>), часто интегрированный с <strong>Active Directory или LDAP</strong> — предпочтительный стандарт для средних и крупных сетей.</li>' +
          '</ul>' +
          '<p><strong>TACACS+ против RADIUS (главная таблица экзамена):</strong></p>' +
          '<ul>' +
          '<li><strong>TACACS+:</strong> <strong>разделяет</strong> все три функции AAA; преимущественно Cisco; работает по <strong>TCP 49</strong>; <strong>шифрует ВСЁ тело пакета</strong>; поддерживает <strong>двунаправленный CHAP</strong> и <strong>авторизацию отдельных команд роутера по пользователю</strong>; учёт ограниченный. Оптимален для <em>управления админами сетевым оборудованием</em>.</li>' +
          '<li><strong>RADIUS:</strong> <strong>объединяет</strong> аутентификацию и авторизацию (простой ответ allow/deny); открытый стандарт RFC; использует <strong>UDP 1812/1813</strong> (устаревшие 1645/1646); <strong>шифрует ТОЛЬКО пароль</strong>; однонаправленный CHAP; обеспечивает <strong>обширный учёт (accounting)</strong>; нет авторизации команд. Стандарт для <em>802.1X, Wi-Fi и пользовательского доступа</em>.</li>' +
          '</ul>' +
          '<p><strong>Настройка в Packet Tracer:</strong> Сначала задаётся резервный локальный пользователь, адрес сервера и общий секретный ключ (ключ между роутером и сервером, пользователь его не вводит), включается <code>aaa new-model</code> и создаётся метод-лист <code>group tacacs+ local</code>. Важно: метод <code>local</code> срабатывает <strong>только если сервер недоступен</strong>, а не при неверном пароле!</p>',
        table: {
          captionEn: 'TACACS+ vs RADIUS & Local vs Server-Based AAA',
          captionRu: 'Сравнение TACACS+ и RADIUS, а также локальной и серверной AAA',
          headersEn: ['Feature / Attribute', 'TACACS+', 'RADIUS'],
          headersRu: ['Параметр', 'TACACS+', 'RADIUS'],
          rows: [
            ['AAA Functions', 'Separates AuthN, AuthZ, and Accounting', 'Combines AuthN + AuthZ (simple allow/deny)'],
            ['Standard / Vendor', 'Mostly Cisco', 'Open IETF RFC standard'],
            ['Transport & Ports', 'TCP port 49', 'UDP ports 1812/1813 (legacy 1645/1646)'],
            ['Packet Encryption', 'Encrypts the ENTIRE packet body', 'Encrypts ONLY the password'],
            ['CHAP Support', 'Bidirectional CHAP', 'Unidirectional CHAP'],
            ['Command Authorization', 'Yes — per-user router CLI commands', 'No'],
            ['Accounting Depth', 'Limited', 'Extensive (ideal for billing/Wi-Fi/802.1X)'],
            ['Shared with Both', 'Password encryption + transport protocol', 'Both need shared secret key & client entry on server']
          ]
        },
        code: {
          label: 'Cisco IOS Packet Tracer Lab — TACACS+ & RADIUS AAA Configuration',
          content: '! Create local backup user (used ONLY if AAA server is unreachable)\nR2(config)# username Admin2 secret admin2pa55\n\n! Configure TACACS+ Server & Enable AAA\nR2(config)# tacacs-server host 192.168.2.2\nR2(config)# tacacs-server key tacacspa55\nR2(config)# aaa new-model\nR2(config)# aaa authentication login default group tacacs+ local\nR2(config)# line console 0\nR2(config-line)# login authentication default\n\n! Alternative: RADIUS Configuration\nR3(config)# radius-server host 192.168.3.2\nR3(config)# radius-server key radiuspa55\nR3(config)# aaa new-model\nR3(config)# aaa authentication login default group radius local'
        },
        trap: {
          en: 'Exam Trap: Simple username/password network access (e.g., 802.1X/Wi-Fi) -> RADIUS. Encrypts entire packet body & TCP 49 -> TACACS+. Biggest issue with local AAA -> does not scale well. Fallback "local" runs ONLY if the server does not respond (not on bad password).',
          ru: 'Ловушка экзамена: простая аутентификация по имени/паролю — RADIUS. Шифрует всё тело и TCP 49 — TACACS+. Проблема локальной AAA — не масштабируется. Резерв local используется только при недоступности сервера.'
        },
        hook: {
          en: 'TACACS+ = Total packet encryption over TCP 49 (Think: T = Total / TCP / Three separate A\'s). RADIUS = Remote access UDP, password-only encryption, Rich accounting.',
          ru: 'TACACS+ — Тотальное шифрование, TCP 49, Три раздельных A. RADIUS — UDP, шифрует только пароль, Расширенный учёт.'
        }
      },
      {
        id: 'm13-11',
        num: '13.11',
        titleEn: 'Account Types, Privileged Hardening & Joiner-Mover-Leaver ("Dead Souls" & Real Cases)',
        titleRu: 'Типы учётных записей, защита привилегий, цикл Joiner-Mover-Leaver и «мёртвые души»',
        en: '<p><strong>Four Account Types (M13 &amp; L11):</strong></p>' +
          '<ul>' +
          '<li><strong>User (Standard) Accounts:</strong> for daily non-administrative work under least privilege.</li>' +
          '<li><strong>Privileged / Administrative Accounts:</strong> used <em>strictly</em> for administrative tasks—never for daily email or web browsing.</li>' +
          '<li><strong>Service Accounts:</strong> non-human identities enabling applications/services to interact with the OS; monitor closely for hardcoded passwords embedded inside scripts.</li>' +
          '<li><strong>Guest / Temporary Accounts:</strong> for short-term visitors with strict expiration (keep built-in Windows <code>Guest</code> and default <code>Administrator</code> disabled/replaced).</li>' +
          '</ul>' +
          '<p><strong>10 Rules to Protect Privileged Accounts:</strong> (1) identify and <em>reduce</em> the number of privileged accounts, (2) enforce least privilege, (3) immediately revoke access of leavers and movers, (4) disable inactive accounts, (5) eliminate shared admin accounts and non-expiring passwords, (6) use secure password storage (vault/PAM—never "only CIO knows" or "nobody knows"), (7) rotate privileged passwords every <strong>30 or 60 days</strong> (and script/service secrets too), (8) record privileged sessions, (9) alert on anomalous behavior, and (10) mandate <strong>MFA for all administrative access</strong>.</p>' +
          '<p><strong>Joiner-Mover-Leaver (JML) Lifecycle &amp; "Dead Souls" (L7, L11, L13):</strong> On <strong>Joiner</strong> onboarding, grant role-minimum access and register devices with the IdP. On <strong>Mover</strong> role transfer, immediately <em>revoke old department rights</em> when assigning new ones to prevent privilege creep. On <strong>Leaver</strong> offboarding, immediately disable accounts, revoke OAuth/VPN tokens, and wipe corporate containers. Failure creates <strong>"Dead Souls" (L7)</strong>—lingering active accounts of former staff in databases or Active Directory frequently exploited by attackers.</p>' +
          '<p><strong>Real-World Account Compromise Cases (L11):</strong> <strong>Microsoft Midnight Blizzard (2024)</strong> breached corporate executive email by compromising a legacy non-production test tenant account that <em>lacked MFA</em> and pivoting via OAuth app permissions. <strong>Marks &amp; Spencer (2025)</strong> suffered severe operational disruption after attackers used <strong>help-desk social engineering</strong> to trick support staff into resetting employee/privileged credentials and MFA.</p>',
        ru: '<p><strong>Четыре типа учётных записей (M13 и L11):</strong></p>' +
          '<ul>' +
          '<li><strong>Пользовательские (Standard User):</strong> для повседневной работы с минимальными правами.</li>' +
          '<li><strong>Привилегированные (Admin):</strong> используются <em>только</em> для администрирования, а не для почты и браузера.</li>' +
          '<li><strong>Сервисные (Service Accounts):</strong> для взаимодействия служб и приложений с ОС (опасность паролей, зашитых в скрипты).</li>' +
          '<li><strong>Гостевые (Guest):</strong> временный ограниченный доступ; встроенные <code>Guest</code> и стандартный <code>Administrator</code> отключают или заменяют.</li>' +
          '</ul>' +
          '<p><strong>10 мер защиты привилегированных учёток:</strong> сокращение числа таких аккаунтов; принцип наименьших привилегий; немедленный отзыв прав при переходе/увольнении; отключение неактивных аккаунтов; запрет общих админ-логинов и бессрочных паролей; безопасное хранилище паролей (PAM/сейф, а не «знает только CIO»); смена привилегированных паролей каждые <strong>30 или 60 дней</strong>; запись сессий; оповещения об аномалиях и обязательная <strong>MFA для любого админ-входа</strong>.</p>' +
          '<p><strong>Жизненный цикл Joiner-Mover-Leaver (JML) и «мёртвые души» (L7, L11, L13):</strong> При <strong>найме (Joiner)</strong> выдают минимум прав и регистрируют устройства. При <strong>переводе (Mover)</strong> старые права отдела удаляют сразу, не допуская накопления полномочий. При <strong>увольнении (Leaver)</strong> мгновенно блокируют логины, токены и корпоративные данные на устройствах. Незакрытые аккаунты бывших сотрудников в БД и AD образуют <strong>«мёртвые души» (L7)</strong> — лазейку для атак.</p>' +
          '<p><strong>Реальные кейсы компрометации аккаунтов (L11):</strong> В <strong>Microsoft Midnight Blizzard (2024)</strong> злоумышленники взломали старый тестовый аккаунт <em>без MFA</em> и через OAuth-приложение получили доступ к почте руководства. В <strong>Marks &amp; Spencer (2025)</strong> преступники с помощью <strong>социальной инженерии против службы техподдержки (help desk)</strong> добились сброса паролей и MFA сотрудников.</p>',
        table: {
          captionEn: 'Account Types, JML Lifecycle & Real-World IAM Breaches',
          captionRu: 'Типы учётных записей, цикл JML и реальные инциденты IAM',
          headersEn: ['Category / Case', 'Rule / Root Cause', 'Required Defense / Lesson'],
          headersRu: ['Категория / кейс', 'Правило / первопричина', 'Мера защиты / урок'],
          rows: [
            ['Standard / Privileged / Service / Guest', 'Daily work / Admin only / OS software / Temp', 'Never browse as admin; rotate privileged & script secrets 30–60d'],
            ['Joiner -> Mover -> Leaver', 'Provision min -> Revoke old -> Disable all', 'Prevents privilege creep and orphan "Dead Souls" (L7)'],
            ['Midnight Blizzard (2024)', 'Legacy test tenant account without MFA + OAuth pivot', 'Eliminate legacy accounts, enforce MFA everywhere, audit OAuth'],
            ['Marks & Spencer (2025)', 'Help-desk social engineering resetting MFA/creds', 'Strict identity verification for support desk password/MFA resets']
          ]
        },
        trap: {
          en: 'Exam Trap: Giving new hires extra rights or letting transferred employees keep old department rights violates Least Privilege. Valid privileged protection = secure password storage (NOT "only CIO knows" or "nobody knows") + reduce privileged accounts + MFA.',
          ru: 'Ловушка экзамена: сохранение старых прав при переводе на другую должность — нарушение принципа least privilege. Правильная защита привилегий: безопасное хранилище паролей (а не «знает только CIO»), сокращение числа админ-учёток и MFA.'
        },
        hook: {
          en: 'J-M-L = Join (minimum rights), Move (drop old rights!), Leave (kill access immediately so no Dead Souls haunt the DB).',
          ru: 'J-M-L: Пришёл (минимум прав), Перешёл (убери старые права!), Ушёл (удали аккаунт сразу, чтобы не плодить «мёртвых душ»).'
        }
      }
    ],
    quiz: [
      {
        qEn: 'Classify biometrics, firewalls, IDS, clipping levels, security awareness training, and mantraps into Physical, Logical, or Administrative controls—and name the two functions of a mantrap.',
        qRu: 'Распределите биометрию, файрволы, IDS, clipping level, обучение ИБ и mantrap по семействам контроля доступа и назовите две функции mantrap.',
        aEn: 'Biometrics, firewalls, IDS, and clipping levels are Logical controls; security awareness training is an Administrative control; mantraps are Physical controls. A mantrap (1) staggers entry one person at a time and (2) traps unwanted intruders.',
        aRu: 'Биометрия, файрволы, IDS и clipping level — логические контроли; обучение ИБ — административный; mantrap — физический. У mantrap две функции: пропускать строго по одному и задерживать постороннего.'
      },
      {
        qEn: 'Explain the strict IAAA / AAA sequence and identify which AAA function covers "access server XYZ via SSH only" vs "used SSH for 15 minutes".',
        qRu: 'Объясните строгий порядок IAAA / AAA и определите, какая функция отвечает за «доступ только по SSH», а какая — за «пользовался SSH 15 минут».',
        aEn: 'Order: Identification (non-secret claim like username) -> Authentication (proof) -> Authorization (allowed actions/resources) -> Accounting (logging usage). "SSH only" = Authorization; "used SSH for 15 minutes" = Accounting (duration always indicates accounting).',
        aRu: 'Порядок: Идентификация (несекретное имя) -> Аутентификация (доказательство) -> Авторизация (разрешённые операции) -> Учёт (лог действий). «Только по SSH» — Authorization; «15 минут» — Accounting.'
      },
      {
        qEn: 'List all 5 authentication factors, state why Password + PIN is NOT MFA, and rank the 2FA/MFA strength ladder from strongest to weakest.',
        qRu: 'Перечислите 5 факторов аутентификации, объясните почему Пароль + PIN — это не MFA, и выстройте лестницу стойкости 2FA от самого надёжного к слабому.',
        aEn: '5 factors: know, have, are, somewhere you are, something you do. Password + PIN fails MFA because both belong to "something you know" (MFA requires >=2 different categories). Strength ladder: FIDO2 Hardware Key/Passkey > Number-matching push > TOTP (30s) > Standard approve/deny push (Uber 2022 fatigue) > SMS/Voice OTP (SIM swap).',
        aRu: '5 факторов: знаю, имею, являюсь, нахожусь, делаю. Пароль + PIN — одна категория «знаю», поэтому это не MFA. Лестница стойкости: Аппаратный ключ/Passkey (FIDO2) > Push с числом > TOTP 30с > Обычный Push (усталость Uber 2022) > SMS/звонок (SIM-своп).'
      },
      {
        qEn: 'Compare DAC, MAC, RBAC (Non-Discretionary), ABAC, Rule-Based, and TAC, and contrast Horizontal vs Vertical access violations.',
        qRu: 'Сравните модели DAC, MAC, RBAC, ABAC, Rule-Based и TAC, а также горизонтальные и вертикальные нарушения доступа.',
        aEn: 'DAC: owner decides via ACL (least restrictive). MAC: system matches labels + clearance (strictest). Role-Based (non-discretionary): job role. Rule-Based: admin ACL conditions. ABAC: Subject + Object + Environment attributes. TAC: time/day only. Horizontal violation = accessing another user\'s account with same privileges; Vertical violation = normal user gaining admin privileges (privilege escalation).',
        aRu: 'DAC — решает владелец (наименее строгая); MAC — метки и допуск системы (самая строгая); Role-Based (non-discretionary) — должность; Rule-Based — условия безопасников; ABAC — атрибуты субъекта, объекта и среды; TAC — только время. Горизонтальное нарушение — чужой аккаунт того же уровня; вертикальное — повышение привилегий до администратора.'
      },
      {
        qEn: 'What are the 3 pillars of Zero Trust, how does NAC differ from IDS, and which Windows NTFS permission allows viewing/running without editing?',
        qRu: 'Назовите 3 столпа Zero Trust, чем NAC отличается от IDS и какое право NTFS разрешает просмотр и запуск без правки?',
        aEn: 'Zero Trust pillars: Workforce (people), Workloads (apps, APIs, containers), Workplace (devices, servers, IoT). NAC evaluates device compliance BEFORE admitting it to the network (block/isolate/remediate), whereas IDS monitors traffic already flowing. Windows "Read and execute" allows viewing and running without modifying or deleting; Deny overrides all.',
        aRu: 'Столпы Zero Trust: Workforce (люди), Workloads (API, приложения, контейнеры), Workplace (устройства, серверы, IoT). NAC проверяет соответствие устройства ДО подключения к сети, а IDS анализирует уже идущий трафик. Право NTFS «Read and execute» разрешает просмотр и запуск без редактирования.'
      },
      {
        qEn: 'Contrast NIST SP 800-63B-4 (Aug 2025) password guidelines with legacy secpol.msc rules, and explain why Passkeys are phishing-resistant.',
        qRu: 'Сравните современные правила паролей NIST SP 800-63B-4 (2025) со старыми правилами secpol.msc и объясните устойчивость Passkeys к фишингу.',
        aEn: 'NIST SP 800-63B-4 requires >=15 chars single-factor (>=8 with MFA), BANS composition rules and 60-90 day periodic rotation, checks breach lists, and allows paste. Legacy non-domain secpol.msc uses e.g. 90-day max age, 8 chars, 3-of-4 complexity, 24 history, 5-attempt/30-min lockout. Passkeys use FIDO2 asymmetric public keys bound strictly to the genuine origin domain, so fake sites cannot capture reusable secrets.',
        aRu: 'NIST SP 800-63B-4 требует >=15 символов без MFA (>=8 с MFA), ЗАПРЕЩАЕТ правила состава и ротацию каждые 60-90 дней, проверяет утечки и разрешает вставку. В secpol.msc (вне домена) классический пример: 90 дней, длина 8, 3 из 4, история 24, блок после 5 ошибок на 30 мин. Passkeys (FIDO2) привязаны криптографически к домену, делая фишинг бесполезным.'
      },
      {
        qEn: 'Compare TACACS+ and RADIUS across 5 dimensions, and explain what happens when "aaa authentication login default group tacacs+ local" is configured.',
        qRu: 'Сравните TACACS+ и RADIUS по 5 критериям и объясните работу строки «aaa authentication login default group tacacs+ local».',
        aEn: 'TACACS+ separates AAA, uses TCP 49, encrypts the entire packet body, supports per-user command authorization, and has limited accounting. RADIUS combines AuthN+AuthZ, uses UDP 1812/1813, encrypts only the password, lacks command authz, and offers extensive accounting. In the CLI command, the router tries TACACS+ first and falls back to the local user database ONLY if the TACACS+ server fails to respond.',
        aRu: 'TACACS+ разделяет функции AAA, работает по TCP 49, шифрует всё тело пакета, авторизует команды и имеет ограниченный учёт. RADIUS объединяет AuthN+AuthZ, работает по UDP 1812/1813, шифрует только пароль, но даёт обширный учёт. В команде метод local срабатывает ТОЛЬКО если сервер TACACS+ не отвечает.'
      },
      {
        qEn: 'What are "Dead Souls" in Joiner-Mover-Leaver management, and what lessons come from Microsoft Midnight Blizzard (2024) and Marks & Spencer (2025)?',
        qRu: 'Что такое «мёртвые души» в цикле Joiner-Mover-Leaver и какие уроки вынесены из атак на Microsoft Midnight Blizzard (2024) и Marks & Spencer (2025)?',
        aEn: '"Dead souls" are active accounts of former staff left unrevoked in databases/AD due to failed Leaver offboarding. Midnight Blizzard (2024) showed how a single legacy test account without MFA + OAuth permissions can compromise corporate email; Marks & Spencer (2025) proved help desks must enforce strict verification before resetting employee MFA or passwords.',
        aRu: '«Мёртвые души» — незаблокированные после увольнения учётные записи в БД или AD. Кейс Midnight Blizzard (2024) показал опасность забытого тестового аккаунта без MFA и избыточных прав OAuth, а атака на Marks & Spencer (2025) — необходимость строгой проверки личности службой поддержки перед сбросом паролей и MFA.'
      }
    ]
  });

})();
