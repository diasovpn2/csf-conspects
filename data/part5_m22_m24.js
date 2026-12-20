(function () {
  'use strict';

  window.CSF_TOPICS = window.CSF_TOPICS || [];

  window.CSF_TOPICS.push(
    // =========================================================================
    // M22: Governance and Compliance
    // =========================================================================
    {
      id: 'm22',
      part: 'part5',
      code: 'M22',
      lectures: ['L01', 'L07', 'L11', 'L12', 'L13'],
      titleEn: 'Governance and Compliance',
      titleRu: 'Управление безопасностью (Governance), политики, этика, законы и стандарты',
      summaryEn: 'Comprehensive textbook coverage of IT security governance vs. management, Board accountability and the IIA Three Lines Model (2020), information security regimes (L01), data governance roles (Owner, Custodian, Trustee/Steward, Controller, Processor, DPO, Users) and 4 classification tiers across the 6-stage NIST 800-88 lifecycle, the 4-tier policy pyramid and 9 Cisco policy types plus AUP/BYOD/NDA/SLA and HR Joiner-Mover-Leaver controls, cybersecurity ethics (Utilitarian, Rights, Common Good), Ten Commandments of Computer Ethics and RFC 1087, 3 cybercrime categories, US federal and industry laws (FISMA, HIPAA, GLBA, SOX, FERPA, COPPA, CIPA, ECPA, CFAA, DMCA, PCI DSS v4.0, CA SB 1386), international and Kazakhstan laws (GDPR, NIS2, Budapest Convention, EPIC, RK Laws 94-V, 418-V, National Security 20%/10%/49%, State Secrets), ISO/IEC 27000 12 domains, 27001 vs. 27002, SOA, McCumber Cube, PDCA, and frameworks (NICE 7 categories, CIS Controls, CSA CCM, SOC 2 Type I/II, CMMC).',
      summaryRu: 'Исчерпывающий учебный конспект по управлению информационной безопасностью (IT security governance vs. management), подотчётности совета директоров и модели трёх линий защиты IIA (2020), трём уровням режима ИБ (L01), ролям Data Governance (Owner, Custodian, Trustee/Steward, Controller, Processor, DPO, пользователи), 4 уровням классификации и 6 этапам жизненного цикла данных (NIST 800-88), пирамиде документов (Policy -> Standard -> Procedure -> Guideline), 9 типам политик Cisco, соглашениям AUP/BYOD/NDA/SLA и кадровой безопасности (Joiner-Mover-Leaver), этике (утилитаризм, подход прав, общее благо), 10 заповедям компьютерной этики и RFC 1087, 3 категориям киберпреступлений, законам США (FISMA, HIPAA, GLBA, SOX, FERPA, COPPA, CIPA, ECPA, CFAA, DMCA, PCI DSS v4.0, CA SB 1386), международному праву и законодательству РК (GDPR, NIS2, Будапештская конвенция, EPIC, законы РК 94-V, 418-V, «О нацбезопасности» 20%/10%/49%, «О госсекретах»), ISO/IEC 27000 (12 доменов, 27001 и 27002, SOA, куб Маккамбера, PDCA), а также фреймворкам NICE (7 категорий), CIS Controls, CSA CCM, SOC 2 и CMMC.',
      tags: ['governance', 'three-lines', 'data-classification', 'policy-hierarchy', 'ethics', 'cybercrime', 'fisma', 'gdpr', 'nis2', 'rk-law-94v', 'rk-law-418v', 'iso-27000', 'nice', 'cis-controls', 'csa-ccm', 'soc2', 'cmmc'],
      sections: [
        {
          id: 'm22-1',
          num: '22.1',
          titleEn: 'Governance vs. Management, Board Accountability, & Three Lines Model',
          titleRu: 'Governance против Management, подотчётность руководства и модель трёх линий (IIA 2020)',
          en: '<p><strong>IT security governance</strong> determines <em>who is authorized to make decisions</em> about cybersecurity risks within an organization. Rather than configuring technical tools directly, governance establishes <strong>accountability</strong> and <strong>oversight</strong> so that risks are mitigated to an acceptable level, cybersecurity strategy remains aligned with business objectives, and operations comply with legal and regulatory mandates. By contrast, <strong>IT security management</strong> defines, selects, implements, and operates the specific technical and administrative controls required to reduce those risks.</p>' +
            '<p>At the executive and board level (KBTU Lecture 13 &amp; ISO/IEC 27001 Clause/Control <strong>A.5.2</strong>), organizational accountability is structured through the <strong>IIA Three Lines Model (2020)</strong> (formerly the Three Lines of Defense), reporting upward to the <strong>Governing Body (Board of Directors)</strong>:</p>' +
            '<ul>' +
            '<li><strong>Governing Body (Board of Directors):</strong> Holds ultimate accountability to stakeholders; defines risk appetite, approves corporate security charters, allocates budgets, and receives independent assurance.</li>' +
            '<li><strong>First Line (Operational &amp; IT Management):</strong> Owns and manages operational risks day-to-day—provisioning systems, applying patches, configuring firewalls, managing backups, and executing security controls.</li>' +
            '<li><strong>Second Line (Risk, Security &amp; Compliance / CISO):</strong> Sets security policies, standards, and risk frameworks; advises and supports the first line; monitors policy adherence, risk registers, and regulatory compliance.</li>' +
            '<li><strong>Third Line (Internal Audit):</strong> Provides independent, objective assurance and evaluation directly to the Board that governance, risk management, and internal controls operate effectively without management interference.</li>' +
            '</ul>' +
            '<p>From a foundational architecture perspective (KBTU Lecture 1), an organization\'s information security regime operates across <strong>three reinforcing levels</strong>: (1) <strong>Legislative</strong> (national laws, state regulations, contractual statutes), (2) <strong>Administrative</strong> (internal policies, organizational orders, standards, staff training), and (3) <strong>Software-Hardware</strong> (technical controls such as encryption, firewalls, IDS/IPS, and access control). Lecture 1 also distinguishes <strong>Information Security (IS)</strong>—protecting information across <em>all</em> media including paper and speech—from <strong>Cybersecurity (CS)</strong>, the digital cyberspace subset; further separating <strong>Static Integrity</strong> (data unchanged at rest) from <strong>Dynamic Integrity</strong> (data consistent during processing/transactions) and emphasizing the <strong>time factor of Availability</strong> (maximum tolerable downtime).</p>',
          ru: '<p><strong>IT security governance (управление ИБ)</strong> определяет, <em>кто именно уполномочен принимать решения</em> о киберрисках в организации. Оно обеспечивает <strong>подотчётность (accountability)</strong> и <strong>надзор (oversight)</strong>, гарантируя, что риски снижены до приемлемого уровня, стратегия безопасности согласована с целями бизнеса, а деятельность соответствует законам и регуляторам. Напротив, <strong>IT security management (менеджмент ИБ)</strong> выбирает, определяет и внедряет конкретные технические и административные контроли для снижения рисков.</p>' +
            '<p>На уровне совета директоров (лекция 13 КБТУ и контроль <strong>ISO/IEC 27001 A.5.2</strong>) ответственность распределяется по <strong>модели трёх линий (IIA Three Lines Model, 2020)</strong>:</p>' +
            '<ul>' +
            '<li><strong>Руководящий орган (Совет директоров / Governing Body):</strong> несёт итоговую ответственность перед стейкхолдерами, утверждает риск-аппетит, бюджет ИБ и стратегию.</li>' +
            '<li><strong>Первая линия (Операционный и ИТ-менеджмент):</strong> владеет рисками в повседневной работе — настраивает системы, устанавливает патчи, управляет правами и резервным копированием.</li>' +
            '<li><strong>Вторая линия (ИБ, риск-менеджмент и комплаенс / CISO):</strong> разрабатывает политики и стандарты, консультирует первую линию, контролирует соответствие требованиям и ведёт реестр рисков.</li>' +
            '<li><strong>Третья линия (Внутренний аудит):</strong> предоставляет совету директоров независимую и объективную оценку эффективности контролей и всей системы управления, не подчиняясь операционным руководителям.</li>' +
            '</ul>' +
            '<p>Согласно лекции 1 КБТУ, режим информационной безопасности строится на <strong>трёх уровнях</strong>: <strong>законодательном</strong> (законы и НПА), <strong>административном</strong> (политики, приказы, обучение) и <strong>программно-аппаратном</strong> (технические средства защиты). Там же разграничиваются <strong>ИБ</strong> (защита информации в любой форме, включая бумажную и устную) и <strong>КБ</strong> (защита цифровых систем в киберпространстве), <strong>статическая целостность</strong> (неизменность при хранении) и <strong>динамическая целостность</strong> (корректность при обработке), а также <strong>фактор времени</strong> для доступности.</p>',
          table: {
            captionEn: 'Governance vs. Management, Three Lines Model (IIA 2020), and Three Security Regime Levels',
            captionRu: 'Сравнение Governance и Management, модель трёх линий IIA и уровни режима защиты',
            headersEn: ['Layer / Role', 'Core Mandate', 'Concrete Responsibilities & Examples'],
            headersRu: ['Уровень / Роль', 'Основной мандат', 'Конкретные обязанности и примеры'],
            rows: [
              ['IT Security Governance (Board)', 'Decides WHO makes risk decisions; oversight', 'Sets risk appetite, approves security strategy, ensures business & legal alignment'],
              ['IT Security Management (CISO / IT)', 'Defines & implements security controls', 'Selects firewalls, configures IAM/MFA, runs patching & vulnerability programs'],
              ['1st Line (Business & IT Ops)', 'Owns day-to-day operational risk', 'Administers servers, deploys updates, enforces ACLs, executes backups'],
              ['2nd Line (Security / Risk / Compliance)', 'Policy setting, advisory & risk monitoring', 'Authors policies/standards, performs risk assessments, tracks compliance SLAs'],
              ['3rd Line (Internal Audit)', 'Independent assurance to Governing Body', 'Audits ISMS controls (ISO 27001), verifies separation of duties objectively'],
              ['3 Regime Levels (L01)', 'Legislative -> Administrative -> SW/HW', 'RK laws -> Internal AUP & orders -> AES encryption, firewalls & SIEM']
            ]
          },
          trap: {
            en: 'Exam Trap: Governance NEVER configures firewalls, applies patches, or writes router ACLs—that is management and 1st-line operations. Governance provides oversight, accountability, and risk decision authority. Also note: Internal Audit (3rd Line) must remain independent of management.',
            ru: 'Ловушка экзамена: Governance НЕ настраивает файрволы и НЕ ставит патчи — это задача management и 1-й линии. Governance отвечает за надзор (oversight), подотчётность и распределение полномочий. Внутренний аудит (3-я линия) обязан быть независимым от менеджмента.'
          },
          hook: {
            en: 'Memory Hook: Governance = Board of Directors ("who decides and oversees"); Management = Foreman ("which controls to build"). Three Lines: 1st operates controls, 2nd writes rules & monitors, 3rd audits independently.',
            ru: 'Крючок: Governance — совет директоров («кто решает и проверяет»); Management — прораб («какие контроли ставим»). Три линии: 1-я крутит гайки, 2-я пишет правила и следит, 3-я проводит независимый аудит.'
          }
        },
        {
          id: 'm22-2',
          num: '22.2',
          titleEn: 'Data Governance Roles & Four Data Classification Tiers',
          titleRu: 'Роли в Data Governance, 4 уровня классификации и жизненный цикл данных',
          en: '<p><strong>Data governance</strong> applies governance authority specifically to information assets—determining who is authorized to make decisions about data across the <strong>6-stage Data Lifecycle</strong> (KBTU Lecture 13 &amp; <strong>NIST SP 800-88</strong>): <em>Create → Store → Use → Share → Archive → Destroy</em> (secure sanitization/shredding). Clear role separation prevents both security blind spots and conflicts of interest:</p>' +
            '<ul>' +
            '<li><strong>Data Owner:</strong> Usually a senior business manager or department head accountable for a dataset; determines business value, assigns the <strong>classification level</strong> (ISO 27001 <strong>A.5.12 / A.5.13</strong>), approves access permissions, and sets retention rules (e.g., VP of Sales owning the CRM database).</li>' +
            '<li><strong>Data Custodian:</strong> Technical specialist (system, network, or database administrator) responsible for <em>storing and protecting</em> data according to the Data Owner\'s rules—implementing backups, encryption, access control lists (ACLs), and patch hygiene.</li>' +
            '<li><strong>Data Steward / Data Trustee:</strong> Ensures <strong>data quality</strong>, accuracy, standardized metadata/formats, and day-to-day policy compliance. In fiduciary or legal contexts, a <em>Data Trustee</em> holds legal stewardship over records managed on behalf of beneficiaries or third parties.</li>' +
            '<li><strong>Data Controller (GDPR):</strong> Legal organization that determines the <em>purposes ("why") and means ("how")</em> of processing personal data; bears primary regulatory accountability.</li>' +
            '<li><strong>Data Processor (GDPR):</strong> External service provider that processes personal data strictly <em>on behalf of</em> and under the documented instructions of the controller (e.g., cloud hosting provider, payroll firm, email campaign vendor).</li>' +
            '<li><strong>Data Protection Officer (DPO):</strong> Independent privacy specialist overseeing compliance with data protection statutes, advising on DPIAs, and liaising with supervisory authorities.</li>' +
            '<li><strong>End Users (Data Consumers):</strong> Authorized employees or contractors who access and handle data in daily work and must follow AUP, clean-desk, and classification labeling rules.</li>' +
            '</ul>' +
            '<p>Under Lecture 13 and ISO 27001 A.5.12/13, the Data Owner classifies organizational records into <strong>four standard tiers</strong>: (1) <strong>Public</strong> (press releases, public marketing pages—no confidentiality harm if disclosed), (2) <strong>Internal</strong> (org charts, internal wikis, memos—for employees only), (3) <strong>Confidential</strong> (customer lists, source code, contracts, financial forecasts—material harm if leaked), and (4) <strong>Restricted</strong> (PII, payment cards, health records/PHI, cryptographic private keys, state/trade secrets—severe legal/financial damage if exposed).</p>',
          ru: '<p><strong>Data governance</strong> определяет, кто уполномочен принимать решения о данных на всех <strong>6 этапах их жизненного цикла</strong> (лекция 13 КБТУ и <strong>NIST SP 800-88</strong>): <em>Создание → Хранение → Использование → Передача → Архивация → Уничтожение</em> (гарантированное стирание). Чёткое разграничение ролей устраняет пробелы в ответственности:</p>' +
            '<ul>' +
            '<li><strong>Data Owner (Владелец данных):</strong> руководитель бизнес-подразделения, несущий ответственность за массив данных; оценивает его ценность, присваивает <strong>уровень классификации</strong> (ISO 27001 <strong>A.5.12 / A.5.13</strong>), согласует выдачу доступа и сроки хранения (например, директор по продажам — владелец базы CRM).</li>' +
            '<li><strong>Data Custodian (Хранитель данных):</strong> ИТ- или БД-администратор, который <em>технически хранит и защищает</em> данные по правилам владельца: настраивает резервное копирование, шифрование и права доступа.</li>' +
            '<li><strong>Data Steward / Data Trustee (Распорядитель / Поверенный):</strong> отвечает за <strong>качество</strong>, точность, единые форматы метаданных и соблюдение политик; в правовом контексте <em>Data Trustee</em> выступает доверительным управляющим данными в интересах бенефициаров.</li>' +
            '<li><strong>Data Controller (Контролёр, GDPR):</strong> организация, определяющая <em>цели («зачем») и способы («как»)</em> обработки персональных данных и отвечающая перед регулятором.</li>' +
            '<li><strong>Data Processor (Обработчик, GDPR):</strong> подрядчик, обрабатывающий ПДн строго <em>по поручению</em> контролёра (облачный провайдер, расчётный центр, сервис рассылок).</li>' +
            '<li><strong>Data Protection Officer (DPO):</strong> независимый специалист по защите данных, контролирующий соблюдение законов о приватности, сопровождающий DPIA и взаимодействующий с регулятором.</li>' +
            '<li><strong>Пользователи (Users):</strong> сотрудники и подрядчики, работающие с данными по правилам AUP и маркировки.</li>' +
            '</ul>' +
            '<p>По лекции 13 и ISO 27001 A.5.12/13 владелец назначает один из <strong>четырёх уровней классификации</strong>: <strong>Public</strong> (публичные — пресс-релизы, сайт), <strong>Internal</strong> (внутренние — оргструктура, внутренняя вики), <strong>Confidential</strong> (конфиденциальные — клиентские базы, исходный код, финансы) и <strong>Restricted</strong> (строго ограниченные — ПДн, банковские карты, медкарта, криптоключи, госсекреты).</p>',
          table: {
            captionEn: 'Data Governance Roles & Four Data Classification Tiers',
            captionRu: 'Роли в Data Governance и 4 уровня классификации данных',
            headersEn: ['Role / Classification Tier', 'Primary Responsibility / Sensitivity', 'Concrete Example & Safeguards'],
            headersRu: ['Роль / Уровень', 'Главная обязанность / Критичность', 'Практический пример и меры защиты'],
            rows: [
              ['Data Owner', 'Accountable for dataset; sets classification & access', 'VP of HR owning employee personnel records'],
              ['Data Custodian', 'Technical protection: backups, encryption, ACLs', 'DBA managing AES-256 TDE & immutable backups'],
              ['Data Steward / Trustee', 'Data quality, consistency, metadata & fiduciary care', 'Data lead enforcing unified schema & policy rules'],
              ['Data Controller (GDPR)', 'Determines purposes & means of personal data processing', 'Online retailer collecting EU customer orders'],
              ['Data Processor (GDPR)', 'Processes personal data strictly on controller orders', 'Cloud SaaS or external payroll vendor'],
              ['DPO', 'Oversees privacy compliance & liaises with regulator', 'Independent privacy officer reviewing DPIAs'],
              ['Tier 1: Public', 'No confidentiality harm upon public release', 'Marketing brochures, press releases (integrity still matters)'],
              ['Tier 2: Internal', 'For authorized staff; moderate internal impact', 'Internal directories, intranet wikis, operational memos'],
              ['Tier 3: Confidential', 'Material business/competitive harm if leaked', 'Source code, M&A drafts, customer lists (encryption + RBAC)'],
              ['Tier 4: Restricted', 'Severe legal, regulatory, or financial damage', 'PII, PCI cardholder data, PHI, private keys (MFA + HSM + DLP)']
            ]
          },
          trap: {
            en: 'Exam Trap: "Who performs backups and configures encryption?" -> Data Custodian, NOT Data Owner. The Data Owner is accountable and decides classification/access; the Custodian executes technical storage and protection. Similarly, Controller decides "why & how"; Processor only processes on behalf of the Controller.',
            ru: 'Ловушка экзамена: вопрос «кто делает бэкапы и настраивает шифрование?» -> Data Custodian (хранитель), а не Data Owner. Владелец отвечает и решает, кому дать доступ и какой уровень классификации присвоить; хранитель технически защищает. Контролёр решает «зачем и как», обработчик лишь исполняет.'
          },
          hook: {
            en: 'Memory Hook: Bank vault analogy — Owner = money owner; Controller = decides spending; Processor = hired accountant; Custodian = vault & guard; Steward = auditor checking numbers; DPO = privacy lawyer. Tiers: P-I-C-R (Public, Internal, Confidential, Restricted).',
            ru: 'Крючок: Банк — Owner (хозяин денег), Controller (решает, на что тратить), Processor (бухгалтер по найму), Custodian (сейф и охранник), Steward (ревизор качества), DPO (юрист по приватности). Уровни: Public -> Internal -> Confidential -> Restricted.'
          }
        },
        {
          id: 'm22-3',
          num: '22.3',
          titleEn: 'Policy Hierarchy, Core Policies, Agreements (BYOD/NDA/SLA) & HR Security',
          titleRu: 'Иерархия политик, ключевые политики, соглашения (BYOD/NDA/SLA) и кадровая безопасность (HR)',
          en: '<p>Security governance translates executive intent into action through a four-tier <strong>Policy Hierarchy</strong> (Lecture 13):</p>' +
            '<ol>' +
            '<li><strong>Policy (Mandatory, High-Level):</strong> States the organization\'s vision, goals, scope, and responsibilities ("what and why"). Per Cisco M22 (22.1.3), a cybersecurity policy serves <strong>five functions</strong>: (1) demonstrates organizational commitment to security, (2) sets behavioral standards and asset protection rules, (3) ensures consistency in acquiring, using, and maintaining systems/software/hardware, (4) defines legal consequences of violations, and (5) gives the security team senior management backing. Policies must be clear, thorough, and known by all employees.</li>' +
            '<li><strong>Standard (Mandatory, Specific):</strong> Quantifiable technical baselines enforcing policy (e.g., "VPN must use TLS 1.3 or AES-256 IPsec with FIDO2 MFA").</li>' +
            '<li><strong>Procedure / SOP (Mandatory, Step-by-Step):</strong> Exact sequential instructions for consistent execution (e.g., "6 steps to onboard a new VPN user").</li>' +
            '<li><strong>Guideline (Recommended, Optional):</strong> Best-practice guidance providing flexibility where strict rules are not mandated (e.g., "prefer a password manager or passkeys").</li>' +
            '</ol>' +
            '<p>Cisco Module 22 (22.1.3–22.1.4) highlights three concrete policy examples—an overarching <strong>Cybersecurity Policy</strong>, a <strong>Firewall Policy</strong> (allowed inbound/outbound traffic and rule-change governance), and an <strong>Email and Internet Acceptable Use Policy</strong>—alongside <strong>nine core security policy types</strong>: (1) <em>Identification and Authentication</em>, (2) <em>Password</em>, (3) <em>Acceptable Use (AUP)</em>, (4) <em>Remote Access</em>, (5) <em>Network Maintenance</em> (OS/app patching), (6) <em>Incident Handling</em>, (7) <em>Data</em> (collection, classification, storage, sharing, retention, disposal), (8) <em>Credential</em> (issuing, managing, revoking accounts/keys/certs/tokens), and (9) <em>Organizational</em> (roles, change management, onboarding/offboarding). Supporting agreements include <strong>BYOD (Bring Your Own Device)</strong> policies (MDM enrollment, containerization, remote wipe consent), <strong>NDA (Non-Disclosure Agreement)</strong> protecting trade secrets, and <strong>SLA (Service Level Agreement)</strong> setting uptime/MTTR/patch commitments.</p>' +
            '<p><strong>HR Security &amp; User Domain Countermeasures (22.1.7, L11, L13):</strong> Because people are involved in <strong>62% of breaches</strong> (Lecture 13: malicious insiders, negligent staff, or compromised accounts), HR and IT enforce pre-employment <strong>background checks</strong>, signed AUP/NDAs, ongoing <strong>security awareness training</strong>, and strict <strong>Joiner-Mover-Leaver</strong> lifecycle controls (provisioning least privilege on Day 1, auditing role changes on transfer, and revoking all tokens/accounts immediately on termination). In Activity 22.1.7 (@Apollo), user-domain threats map to specific controls: phishing clicks -> <em>security awareness training</em>; project managers viewing all client data -> <em>enforce user access controls</em>; designers downloading unauthorized software -> <em>enable IDS/IPS monitoring</em>; remote staff streaming movies over VPN -> <em>track and monitor abnormal employee behavior</em>. Note also Lecture 11\'s <strong>NIST SP 800-63B-4 (Aug 2025)</strong> password policy update: requires &gt;=15 characters for single-factor passwords (&gt;=8 with MFA), <em>bans</em> forced composition rules and 60–90 day periodic rotation, allows paste, and checks against breached-password lists.</p>',
          ru: '<p>Намерения руководства превращаются в повседневные действия через четырёхуровневую <strong>пирамиду документов</strong> (лекция 13):</p>' +
            '<ol>' +
            '<li><strong>Policy (Политика — обязательна, верхний уровень):</strong> задаёт видение, цели, охват и обязанности («что и зачем»). По модулю 22 (22.1.3) политика выполняет <strong>пять функций</strong>: (1) показывает приверженность ИБ, (2) задаёт стандарты поведения и защиты активов, (3) обеспечивает единообразие закупки, использования и обслуживания систем/ПО/оборудования, (4) определяет юридические последствия нарушений, (5) даёт команде безопасности поддержку высшего руководства.</li>' +
            '<li><strong>Standard (Стандарт — обязателен, конкретен):</strong> измеримые технические требования для выполнения политики (например, «VPN обязан использовать AES-256 и FIDO2 MFA»).</li>' +
            '<li><strong>Procedure / SOP (Процедура — обязательна, пошагово):</strong> пошаговая инструкция (например, «6 шагов подключения к корпоративному VPN»).</li>' +
            '<li><strong>Guideline (Рекомендация — необязательна):</strong> совет и лучшая практика («используйте менеджер паролей»).</li>' +
            '</ol>' +
            '<p>Модуль 22 приводит три базовых примера (<strong>Cybersecurity Policy</strong>, <strong>Firewall Policy</strong> и <strong>Email/Internet AUP</strong>) и <strong>девять типов политик безопасности</strong>: (1) <em>Identification &amp; Authentication</em>, (2) <em>Password</em>, (3) <em>Acceptable Use (AUP)</em>, (4) <em>Remote Access</em>, (5) <em>Network Maintenance</em> (обновление ОС и ПО), (6) <em>Incident Handling</em>, (7) <em>Data</em> (сбор, классификация, хранение, передача, сроки, уничтожение), (8) <em>Credential</em> (выдача и отзыв аккаунтов, ключей, сертификатов, токенов) и (9) <em>Organizational</em> (роли, управление изменениями, приём/увольнение). Важные соглашения: <strong>BYOD</strong> (правила личных устройств, MDM и удалённое стирание), <strong>NDA</strong> (неразглашение) и <strong>SLA</strong> (обязательства по доступности и срокам реакции).</p>' +
            '<p><strong>Кадровая безопасность (HR) и угрозы User Domain (22.1.7, L11, L13):</strong> поскольку человеческий фактор фигурирует в <strong>62% инцидентов</strong> (злоумышленники, халатность, скомпрометированные учётки), применяют <strong>проверку кандидатов (background checks)</strong>, подписание AUP/NDA, регулярное <strong>обучение (security awareness)</strong> и процесс <strong>Joiner-Mover-Leaver</strong> (минимальные права при найме, пересмотр при переводе, мгновенный отзыв доступов при увольнении). В задании 22.1.7 (@Apollo): клики по фишингу -> <em>security awareness training</em>; менеджеры видят лишние данные клиентов -> <em>enforce user access controls</em>; скачивание нелицензионного ПО -> <em>IDS/IPS monitoring</em>; просмотр фильмов через VPN -> <em>track and monitor abnormal employee behavior</em>. Дополнительно по лекции 11 стандарт <strong>NIST SP 800-63B-4 (авг. 2025)</strong> требует от 15 символов без MFA, <em>запрещает</em> обязательную сложность и смену раз в 60–90 дней, разрешает вставку (paste) и проверяет пароли по базам утечек.</p>',
          table: {
            captionEn: 'Document Pyramid, Supporting Agreements & Cisco 9 Policy Types',
            captionRu: 'Пирамида документов, соглашения и 9 типов политик Cisco M22',
            headersEn: ['Document / Policy', 'Mandatory?', 'Purpose & Key Content'],
            headersRu: ['Документ / Политика', 'Обязателен?', 'Назначение и ключевое содержание'],
            rows: [
              ['Policy', 'Yes (high-level)', 'Management intent, scope, commitment, legal consequences'],
              ['Standard', 'Yes (specific)', 'Measurable technical baselines (e.g., AES-256, >=15-char passwords)'],
              ['Procedure (SOP)', 'Yes (step-by-step)', 'Sequential execution instructions for staff/admins'],
              ['Guideline', 'No (advisory)', 'Recommended best practices; flexible guidance'],
              ['Identification & Auth / Credential', 'Yes', 'Who gets access, how identity is verified, issuing/revoking tokens/keys'],
              ['AUP / Password / Remote Access', 'Yes', 'Permissible resource use (signed), password rules, VPN requirements'],
              ['Network Maint. / Incident / Data / Org', 'Yes', 'OS/app patching, IR handling, data lifecycle/retention, JML & change rules'],
              ['BYOD / NDA / SLA', 'Yes (contract/policy)', 'Personal device MDM & wipe / Confidentiality / Uptime & remediation targets']
            ]
          },
          trap: {
            en: 'Exam Trap: Guidelines are NEVER mandatory—they are advisory recommendations. Also watch the Legacy vs. Modern Password Policy trap: older Cisco test items mention "enforce complexity and periodic password changes", whereas Lecture 11 (NIST SP 800-63B-4, Aug 2025) explicitly BANS complexity rules and 60–90 day rotation in favor of >=15-char length and breach checks.',
            ru: 'Ловушка экзамена: Guideline (рекомендация) НИКОГДА не обязателен. Учитывайте также конфликт старого теста Cisco и нового стандарта NIST SP 800-63B-4 (L11): в классическом банке Cisco встречается «сложность и периодическая смена», но современный NIST запрещает принудительную сложность и ротацию каждые 60–90 дней, требуя длину от 15 символов без MFA.'
          },
          hook: {
            en: 'Memory Hook: Pyramid = Constitution (Policy), Building Code (Standard), Pilot Checklist (Procedure), Friendly Tip (Guideline). User Domain: Doesn\'t know -> Train; Sees too much -> Restrict; Downloads junk -> IDS/IPS; Acts odd -> Behavior monitor.',
            ru: 'Крючок: Пирамида — Конституция (Policy) -> ГОСТ (Standard) -> Инструкция пилота (Procedure) -> Совет (Guideline). User Domain: не знает — учи; видит лишнее — закрой права; тащит софт — IDS/IPS; чудит в VPN — следи за поведением.'
          }
        },
        {
          id: 'm22-4',
          num: '22.4',
          titleEn: 'Cybersecurity Ethics, Ten Commandments (RFC 1087 Context) & Cybercrime',
          titleRu: 'Этика специалиста по ИБ, 10 заповедей (контекст RFC 1087) и категории киберпреступлений',
          en: '<p>Because cybersecurity professionals hold privileged access to systems and personal records, technical skill must be anchored in <strong>ethics</strong>—the "inner voice" distinguishing right from wrong alongside legal mandates and organizational interests. Module 22 (22.2.2) presents <strong>three classical ethical perspectives</strong>:</p>' +
            '<ul>' +
            '<li><strong>Utilitarian Approach (Jeremy Bentham &amp; John Stuart Mill, 19th century):</strong> Focuses on <em>consequences</em>—the ethical choice is the one maximizing the <strong>greatest good for the greatest number of people</strong>.</li>' +
            '<li><strong>Rights Approach:</strong> Holds that individuals possess fundamental moral rights—specifically to <strong>truth, privacy, safety, and fair application of the law</strong>—that cannot be violated by another person\'s decision.</li>' +
            '<li><strong>Common Good Approach:</strong> Defines ethical actions as those advancing shared community values and benefiting the entire society or ecosystem.</li>' +
            '</ul>' +
            '<p>The <strong>Computer Ethics Institute</strong> (Washington, DC) authored the <strong>Ten Commandments of Computer Ethics</strong> (echoing early internet stewardship principles such as <strong>IETF RFC 1087</strong>, <em>"Ethics and the Internet"</em>, which condemned unauthorized access, wasted resources, and compromised integrity as unethical): (1) not use a computer to harm others, (2) not interfere with others\' computer work, (3) not snoop in others\' files, (4) not use a computer to steal, (5) not bear false witness, (6) not copy/use proprietary software without paying, (7) not use others\' computer resources without authorization or compensation, (8) not appropriate others\' intellectual output, (9) think about the social consequences of the program/system you design, and (10) use a computer with consideration and respect for fellow humans.</p>' +
            '<p><strong>Cybercrime (22.2.5)</strong> grows exponentially—and faster than legislatures can draft laws—because automated attack tools require little expertise. Cisco classifies cybercrime into <strong>three categories</strong>:</p>' +
            '<ul>' +
            '<li><strong>Computer-targeted:</strong> The computer or network itself is the target (malware, hacking, DoS/DDoS).</li>' +
            '<li><strong>Computer-assisted:</strong> The computer is the tool used to commit a crime (financial theft, wire fraud, phishing scams).</li>' +
            '<li><strong>Computer-incidental:</strong> The computer was NOT the target or weapon, but incidentally stores information related to a crime (e.g., a PC holding illegally downloaded videos).</li>' +
            '</ul>' +
            '<p>Key organizations combating cybercrime include <strong>FBI IC3</strong> (Internet Crime Complaint Center), <strong>InfraGard</strong> (FBI + private sector alliance), and <strong>SIIA</strong> (Software and Information Industry Association, fighting piracy). Internationally (22.2.12), the <strong>Budapest Convention on Cybercrime</strong>—the first international treaty on internet crimes, ratified by <strong>65 states</strong>—addresses copyright infringement, computer-related fraud, child pornography, and network security violations, while <strong>EPIC</strong> (Electronic Privacy Information Center, a Washington DC nonprofit research center) promotes global privacy and open government.</p>',
          ru: '<p>Специалист по кибербезопасности имеет доступ к чужим данным и критичным системам, поэтому должен руководствоваться не только законом, но и <strong>этикой</strong> — «внутренним голосом», отличающим правильное от недопустимого. Модуль 22 (22.2.2) выделяет <strong>три этических подхода</strong>:</p>' +
            '<ul>' +
            '<li><strong>Утилитарный подход (Иеремия Бентам и Джон Стюарт Милль, XIX век):</strong> важны <em>последствия</em> — этичен поступок, дающий <strong>наибольшее благо для наибольшего числа людей</strong>.</li>' +
            '<li><strong>Подход прав (Rights approach):</strong> у каждого человека есть базовые права — на <strong>правду, приватность, безопасность и справедливое применение закона</strong>, которые нельзя нарушать.</li>' +
            '<li><strong>Подход общего блага (Common good):</strong> этично то, что служит общим ценностям и приносит пользу всему сообществу.</li>' +
            '</ul>' +
            '<p><strong>Computer Ethics Institute</strong> (Вашингтон) создал <strong>10 заповедей компьютерной этики</strong> (в русле базовых норм интернета, закреплённых ещё в <strong>RFC 1087 «Ethics and the Internet»</strong> против несанкционированного доступа, растраты ресурсов и подрыва целостности): (1) не вредить людям, (2) не мешать чужой работе, (3) не заглядывать в чужие файлы, (4) не воровать, (5) не лжесвидетельствовать, (6) не копировать/использовать неоплаченное ПО, (7) не пользоваться чужими ресурсами без разрешения, (8) не присваивать чужой интеллектуальный труд, (9) думать о социальных последствиях создаваемых систем и (10) относиться к людям с уважением.</p>' +
            '<p><strong>Киберпреступность (22.2.5)</strong> растёт экспоненциально и быстрее законов, так как готовые инструменты атак доступны без глубоких знаний. Выделяют <strong>три категории</strong>:</p>' +
            '<ul>' +
            '<li><strong>Computer-targeted:</strong> компьютер является <em>целью</em> (вредоносное ПО, взлом, DoS).</li>' +
            '<li><strong>Computer-assisted:</strong> компьютер является <em>орудием</em> преступления (кража денег, мошенничество).</li>' +
            '<li><strong>Computer-incidental:</strong> компьютер <em>случайно хранит</em> сведения о преступлении, не будучи ни целью, ни инструментом (например, хранит нелегально скачанные видео).</li>' +
            '</ul>' +
            '<p>Противодействие ведут <strong>FBI IC3</strong>, <strong>InfraGard</strong> (ФБР + частный сектор) и <strong>SIIA</strong> (борьба с пиратством ПО). На международном уровне (22.2.12) действует <strong>Будапештская конвенция о киберпреступности</strong> — первый международный договор (ратифицирован <strong>65 государствами</strong>) по вопросам авторских прав, компьютерного мошенничества, детской порнографии и сетевой безопасности, а некоммерческий центр <strong>EPIC</strong> (Вашингтон) отстаивает приватность и открытость государства.</p>',
          table: {
            captionEn: 'Ethical Frameworks, Ten Commandments Summary & Cybercrime Categories',
            captionRu: 'Этические подходы, 10 заповедей и 3 категории киберпреступлений',
            headersEn: ['Category / Concept', 'Core Rule / Definition', 'Example / Institution'],
            headersRu: ['Категория / Понятие', 'Ключевое правило / Суть', 'Пример / Организация'],
            rows: [
              ['Utilitarian Ethics', 'Greatest good for the greatest number (consequences)', 'Bentham & Mill (19th c.); emergency patch downtime'],
              ['Rights Approach', 'Protects truth, privacy, safety & fair law', 'Refusing illegal employee monitoring'],
              ['Common Good Approach', 'Advances welfare of the whole community', 'Publicly sharing zero-day indicators'],
              ['10 Commandments (#1–8)', 'Do NOT harm, interfere, snoop, steal, lie, pirate, trespass, plagiarize', 'Computer Ethics Institute (Washington, DC) / RFC 1087'],
              ['10 Commandments (#9–10)', 'Think of social consequences; act with respect', 'Evaluating AI/system privacy impact before launch'],
              ['Computer-targeted Crime', 'Computer/network is the direct target', 'Ransomware, server intrusion, DDoS'],
              ['Computer-assisted Crime', 'Computer is the weapon/tool for traditional crime', 'Phishing wire fraud, identity theft'],
              ['Computer-incidental Crime', 'Computer merely stores incidental evidence', 'PC storing pirated media or criminal logs']
            ]
          },
          trap: {
            en: 'Exam Trap: "Greatest good for the greatest number" is Utilitarian ethics (Bentham & Mill), NOT Common Good. The Ten Commandments were created by the Computer Ethics Institute (not NIST or ISO). EPIC is a Washington nonprofit research center, NOT a government agency. Computer-incidental means the PC was NOT used to commit the crime—it just holds files related to it.',
            ru: 'Ловушка экзамена: «наибольшее благо для наибольшего числа людей» — это утилитарная этика (Бентам и Милль), а не Common Good. 10 заповедей создал Computer Ethics Institute (не NIST и не ISO). EPIC — некоммерческий центр в Вашингтоне, а не госорган. Computer-incidental — компьютер не использовался для совершения преступления, а только хранит данные.'
          },
          hook: {
            en: 'Memory Hook: Computer in crime = Victim (targeted), Weapon (assisted), Witness (incidental). 10 Commandments = 8 "Thou shalt nots" + "Think" + "Respect". Budapest Convention = First treaty, 65 states.',
            ru: 'Крючок: Компьютер в преступлении — Жертва (targeted), Оружие (assisted) или Свидетель (incidental). 10 заповедей — 8 «не», потом «думай» и «уважай». Будапештская конвенция — первый договор, 65 стран.'
          }
        },
        {
          id: 'm22-5',
          num: '22.5',
          titleEn: 'US & Industry Compliance Laws (FISMA, HIPAA, GLBA, SOX, FERPA, COPPA, PCI DSS)',
          titleRu: 'Законы США и отраслевые стандарты (FISMA, HIPAA, GLBA, SOX, FERPA, COPPA, PCI DSS)',
          en: '<p>In the United States (22.2.6–22.2.11), cybersecurity legislation arises from <strong>three primary sources of law</strong>: (1) <strong>Statutory law</strong> (bills enacted by the US Congress), (2) <strong>Administrative law</strong> (regulations and fines issued by federal agencies such as the FCC and FTC), and (3) <strong>Common law</strong> (court rulings and legal precedent).</p>' +
            '<p>Key US federal statutes, privacy laws, and industry standards tested in Module 22 include:</p>' +
            '<ul>' +
            '<li><strong>FISMA (Federal Information Security Management Act, 2002):</strong> Requires every US federal agency to run a <strong>7-element information security program</strong>: (1) risk assessments, (2) <strong>annual inventory</strong> of IT systems, (3) policies and procedures to reduce risk, (4) security awareness training, (5) testing and evaluation of all IT controls, (6) incident response procedures, and (7) continuity of operations plan.</li>' +
            '<li><strong>HIPAA (Health Insurance Portability and Accountability Act):</strong> Protects patient medical/Protected Health Information (PHI); requires notifying affected patients of breaches—and notifying the <strong>media</strong> if more than <strong>500 residents</strong> in a state/jurisdiction are affected.</li>' +
            '<li><strong>GLBA (Gramm-Leach-Bliley Act, 1999):</strong> Requires financial institutions to protect customer personal financial data, disclose sharing practices, and provide opt-out rights.</li>' +
            '<li><strong>SOX (Sarbanes-Oxley Act, 2002):</strong> Passed after Enron and WorldCom scandals; mandates accurate corporate financial reporting, strict internal IT/audit controls, record retention, and personal CEO/CFO certification liability for public companies.</li>' +
            '<li><strong>FERPA, COPPA &amp; CIPA:</strong> <strong>FERPA</strong> protects student education records (requires parental consent for minors under 18 before releasing records to third parties); <strong>COPPA</strong> requires verifiable parental consent before collecting online data from <strong>children under 13</strong>; <strong>CIPA</strong> (Children\'s Internet Protection Act) mandates internet content filtering in schools and public libraries receiving E-rate funds.</li>' +
            '<li><strong>ECPA (1986) &amp; CFAA (1986):</strong> The <em>Electronic Communications Privacy Act</em> protects email, calls, and stored electronic communications from unlawful interception/access; the <em>Computer Fraud and Abuse Act</em> criminalizes unauthorized access to protected computers ("hacking").</li>' +
            '<li><strong>DMCA (Digital Millennium Copyright Act):</strong> Criminalizes circumvention of digital rights management (DRM) and governs online copyright takedowns (safe harbor).</li>' +
            '<li><strong>California SB 1386 &amp; CalOPPA:</strong> California SB 1386 was the pioneering US state <strong>data breach notification law</strong> requiring organizations to notify residents whose unencrypted personal data was compromised; CalOPPA mandates commercial websites collecting PII to post a clear <strong>Privacy Policy</strong> (Activity 22.2.13 also highlights <strong>PIA — Privacy Impact Assessment</strong> to identify the best way to meet data protection obligations).</li>' +
            '<li><strong>PCI DSS (v4.0) &amp; Crypto Controls:</strong> PCI DSS is a mandatory <em>industry standard (NOT a law)</em> enforced by payment card brands with 12 requirements for securing cardholder data. Cryptography export/import laws (e.g., US Dept. of Commerce export controls) restrict strong encryption transfers across certain borders.</li>' +
            '</ul>',
          ru: '<p>В США право в сфере кибербезопасности опирается на <strong>три источника</strong> (22.2.6): (1) <strong>Statutory law</strong> — законы, принятые Конгрессом; (2) <strong>Administrative law</strong> — нормы и штрафы федеральных агентств (FCC, FTC); (3) <strong>Common law</strong> — судебные решения и прецеденты.</p>' +
            '<p>Ключевые законы и стандарты США, входящие в экзамен:</p>' +
            '<ul>' +
            '<li><strong>FISMA (2002):</strong> обязывает федеральные агентства США вести программу ИБ из <strong>7 элементов</strong>: (1) оценка рисков, (2) <strong>ежегодная инвентаризация</strong> ИТ-систем, (3) политики и процедуры снижения риска, (4) обучение сотрудников, (5) тестирование и оценка всех контролей, (6) процедуры реагирования на инциденты, (7) план непрерывности работы.</li>' +
            '<li><strong>HIPAA:</strong> защита медицинских данных пациентов (PHI); при утечке свыше <strong>500 человек</strong> в штате обязательно уведомлять ещё и <strong>СМИ</strong>.</li>' +
            '<li><strong>GLBA (1999):</strong> обязывает финансовые организации защищать персональные данные клиентов, раскрывать правила их передачи и предоставлять право отказа (opt-out).</li>' +
            '<li><strong>SOX (Sarbanes-Oxley, 2002):</strong> принят после скандалов Enron и WorldCom; требует точности финансовой отчётности публичных компаний, внутренних ИТ-контролей, хранения записей и личной ответственности CEO/CFO.</li>' +
            '<li><strong>FERPA, COPPA и CIPA:</strong> <strong>FERPA</strong> защищает учебные записи студентов (требует согласия родителей для лиц до 18 лет); <strong>COPPA</strong> запрещает сбор данных детей <strong>младше 13 лет</strong> в интернете без согласия родителей; <strong>CIPA</strong> требует фильтрации контента в школах и библиотеках.</li>' +
            '<li><strong>ECPA (1986) и CFAA (1986):</strong> ECPA защищает электронные коммуникации (почта, звонки, хранимые данные) от незаконного перехвата; CFAA криминализирует несанкционированный доступ к компьютерам (взлом).</li>' +
            '<li><strong>DMCA:</strong> закон о защите авторских прав в цифровой среде и запрете обхода DRM.</li>' +
            '<li><strong>California SB 1386 и CalOPPA:</strong> SB 1386 — первый в США закон штата об обязательном <strong>уведомлении граждан об утечке</strong> незашифрованных ПДн; CalOPPA требует от коммерческих сайтов публиковать <strong>Privacy Policy</strong>. В задании 22.2.13 также выделен процесс <strong>PIA (Privacy Impact Assessment)</strong> — поиск лучшего способа выполнения обязательств по защите данных.</li>' +
            '<li><strong>PCI DSS (v4.0) и контроль криптографии:</strong> PCI DSS — <em>отраслевой стандарт платёжных систем (НЕ закон)</em> из 12 требований защиты данных карт; правила экспорта/импорта криптографии (Минторг США и др.) ограничивают трансграничное перемещение стойкого шифрования.</li>' +
            '</ul>',
          table: {
            captionEn: 'US Federal, State & Industry Cybersecurity Laws Summary',
            captionRu: 'Сводная таблица законов США и отраслевых стандартов',
            headersEn: ['Law / Standard', 'Target Sector / Scope', 'Core Mandate & Exam Cue'],
            headersRu: ['Закон / Стандарт', 'Сфера действия', 'Ключевое требование и подсказка'],
            rows: [
              ['FISMA (2002)', 'US Federal Agencies', '7-element security program; ANNUAL IT system inventory'],
              ['HIPAA', 'Healthcare (PHI)', 'Protect medical records; >500 affected -> notify media'],
              ['GLBA (1999)', 'Financial Institutions', 'Safeguard customer financial data, disclose sharing, opt-out'],
              ['SOX (2002)', 'Public Corporations', 'Financial reporting integrity, internal IT controls, CEO/CFO sign-off'],
              ['FERPA', 'Education Institutions', 'Student education records; parental consent for minors (<18)'],
              ['COPPA', 'Online Services / Kids', 'Parental consent BEFORE collecting data from children UNDER 13'],
              ['CIPA', 'Schools & Libraries', 'Mandatory internet content filtering for E-rate funding'],
              ['ECPA / CFAA (1986)', 'All Electronic Comms / PCs', 'ECPA = anti-wiretap/interception; CFAA = anti-hacking/unauthorized access'],
              ['DMCA', 'Digital Copyright', 'Prohibits DRM circumvention & governs takedowns'],
              ['CA SB 1386 / CalOPPA', 'California Residents / Sites', 'First US breach-notification law / Mandatory website privacy policy'],
              ['PCI DSS v4.0', 'Payment Card Merchants', 'INDUSTRY STANDARD (not a law); 12 cardholder data requirements']
            ]
          },
          trap: {
            en: 'Exam Trap: PCI DSS is an industry standard, NEVER a law. Watch the ages: COPPA = children UNDER 13 online; FERPA = student records (under 18 parental consent in Activity 22.2.13). SOX covers public company financial reporting (not banks—banks are GLBA). FISMA IT inventory is ANNUAL.',
            ru: 'Ловушка экзамена: PCI DSS — отраслевой стандарт, а НЕ закон. Различайте возраст: COPPA — дети до 13 лет в интернете; FERPA — учебные записи (в задании 22.2.13 фигурирует согласие родителей для учеников до 18 лет). SOX — отчётность публичных компаний, а банки — это GLBA. Инвентаризация по FISMA — ежегодная.'
          },
          hook: {
            en: 'Memory Hook: GLBA = Gold (banks); SOX = Stock (public reporting); PCI = Pay Card; FERPA = For students; COPPA = Children <13; CIPA = Censoring school net; ECPA = E-mail/calls; CFAA = Fraud/Hacking (both 1986); SB 1386 = State Breach law.',
            ru: 'Крючок: GLBA — деньги/банки; SOX — биржа/отчёты; PCI — карты; FERPA — студенты; COPPA — дети <13; CIPA — фильтр в школах; ECPA — переписка; CFAA — взлом (оба 1986); SB 1386 — калифорнийский закон об утечках.'
          }
        },
        {
          id: 'm22-6',
          num: '22.6',
          titleEn: 'International & Kazakhstan Legislation (GDPR, NIS2, RK Laws 94-V, 418-V & NatSec)',
          titleRu: 'Международное право и законодательство РК (GDPR, NIS2, законы РК № 94-V, № 418-V, Нацбезопасность)',
          en: '<p>Because cybercrime crosses borders, global and national privacy and critical infrastructure frameworks enforce strict breach reporting timelines and sovereignty rules (KBTU Lectures 1, 8, 12, 13):</p>' +
            '<ul>' +
            '<li><strong>EU GDPR (General Data Protection Regulation):</strong> Protects personal data of EU residents extraterritorially. <strong>Art. 4(12)</strong> defines a personal data breach (accidental or unlawful destruction, loss, alteration, unauthorized disclosure, or access). <strong>Art. 33</strong> mandates notifying the supervisory authority within <strong>72 hours</strong> of awareness; <strong>Art. 34</strong> requires notifying affected individuals without undue delay when high risk exists. <strong>Art. 35–36</strong> mandate a <strong>DPIA (Data Protection Impact Assessment)</strong>—and prior regulator consultation if high residual risk remains—before risky processing. Maximum administrative fines reach <strong>€20 million or 4% of global annual turnover</strong> (whichever is higher).</li>' +
            '<li><strong>EU NIS2 Directive (Art. 23):</strong> Governs cybersecurity for essential and important sectors via a staged reporting clock: <strong>24 hours</strong> (early warning) → <strong>72 hours</strong> (formal incident assessment) → <strong>1 month</strong> (final detailed report).</li>' +
            '<li><strong>RK Law No. 94-V "On Personal Data and Their Protection" (Kazakhstan):</strong> Establishes personal data collection/consent principles, <strong>Art. 12</strong> mandatory protection duties and <strong>data localization</strong> (storing personal data databases on servers within the territory of the Republic of Kazakhstan), and mandatory breach notification to the authorized body within <strong>1 working day</strong> of discovery. Under the <strong>2026 Rules</strong> (Lecture 12), operators must also notify affected citizens directly via <strong>eGov / SMS</strong>.</li>' +
            '<li><strong>RK Law No. 418-V "On Informatization" (Kazakhstan):</strong> Establishes the national cybersecurity architecture—<strong>KZ-CERT</strong>, the National Coordination Center for Information Security (<strong>NCC IS / НКЦ ИБ</strong>), and Operational Information Security Centers (<strong>OIBs / ОЦОИБ</strong>)—mandating incident notification for critical infrastructure (КВОИКИ) and state systems within <strong>3 hours</strong>.</li>' +
            '<li><strong>RK Law "On National Security" &amp; "On State Secrets" (Lecture 1 &amp; Lecture 8):</strong> Defines <strong>19 threats to national security</strong> (including information and critical infrastructure threats) and enforces strict <strong>foreign ownership caps</strong> in strategic media/telecom sectors: <strong>20%</strong> (mass media ownership/voting cap), <strong>10%</strong> (threshold restrictions in certain strategic holdings without special authorization), and <strong>49%</strong> (foreign equity cap in telecom operators owning national/backbone lines). The Law <strong>"On State Secrets"</strong> regulates secrecy classification, clearances, and certified cryptography, while legally binding electronic signatures in RK rely on <strong>EDS issued by the National Certification Center (NCC of RK / НУЦ РК)</strong>.</li>' +
            '</ul>',
          ru: '<p>Трансграничный характер атак и утечек привёл к появлению жёстких международных и национальных регуляций (лекции 1, 8, 12, 13 КБТУ):</p>' +
            '<ul>' +
            '<li><strong>EU GDPR (Общий регламент по защите данных ЕС):</strong> действует экстерриториально для ПДн резидентов ЕС. <strong>Ст. 4(12)</strong> определяет утечку ПДн (уничтожение, потеря, изменение, несанкционированное раскрытие или доступ). <strong>Ст. 33</strong> требует уведомить надзорный орган в течение <strong>72 часов</strong>; <strong>Ст. 34</strong> — уведомить субъектов данных без неоправданной задержки при высоком риске. <strong>Ст. 35–36</strong> обязывают проводить <strong>DPIA</strong> (оценку влияния на защиту данных) и консультироваться с регулятором при высоком остаточном риске. Максимальные штрафы — до <strong>€20 млн или 4% мирового годового оборота</strong>.</li>' +
            '<li><strong>Директива ЕС NIS2 (ст. 23):</strong> вводит поэтапную отчётность об инцидентах для критических и важных отраслей: <strong>24 часа</strong> (раннее предупреждение) → <strong>72 часа</strong> (оценка инцидента) → <strong>1 месяц</strong> (итоговый отчёт).</li>' +
            '<li><strong>Закон РК № 94-V «О персональных данных и их защите»:</strong> регулирует согласие и обработку ПДн, в <strong>ст. 12</strong> закрепляет меры защиты и <strong>локализацию баз ПДн</strong> на территории Республики Казахстан, а также обязанность уведомить уполномоченный орган об утечке в течение <strong>1 рабочего дня</strong>. По <strong>Правилам 2026 года</strong> (лекция 12) обязательно также оповещение граждан через <strong>eGov / SMS</strong>.</li>' +
            '<li><strong>Закон РК № 418-V «Об информатизации»:</strong> определяет работу <strong>KZ-CERT</strong>, <strong>НКЦИБ (NCC IS)</strong> и оперативных центров ИБ (<strong>ОЦОИБ</strong>), устанавливая жёсткий срок уведомления об инцидентах на критической инфраструктуре (КВОИКИ) и госсистемах — <strong>3 часа</strong>.</li>' +
            '<li><strong>Закон РК «О национальной безопасности» и «О государственных секретах» (L1, L8):</strong> фиксирует <strong>19 угроз национальной безопасности</strong> и ограничения на иностранное участие: <strong>20%</strong> (в СМИ), <strong>10%</strong> (порог ограничений в отдельных стратегических активах без спецразрешения) и <strong>49%</strong> (в операторах магистральных сетей связи). Закон <strong>«О государственных секретах»</strong> задаёт грифы секретности, допуск и применение сертифицированной криптографии, а юридически значимая подпись в РК обеспечивается <strong>ЭЦП от НУЦ РК (NCC RK)</strong>.</li>' +
            '</ul>',
          table: {
            captionEn: 'GDPR, NIS2 & Kazakhstan Cybersecurity / Privacy Legal Matrix',
            captionRu: 'Матрица требований GDPR, NIS2 и законодательства Республики Казахстан',
            headersEn: ['Legislation / Article', 'Jurisdiction & Scope', 'Key Thresholds, Timelines & Caps'],
            headersRu: ['Закон / Статья', 'Юрисдикция и охват', 'Ключевые сроки, лимиты и штрафы'],
            rows: [
              ['GDPR Art. 4(12) / 33 / 34', 'EU Personal Data (Global reach)', '72h to supervisory authority; undue delay to individuals; fines up to €20M or 4%'],
              ['GDPR Art. 35–36', 'High-risk personal data processing', 'Mandatory DPIA before processing; prior consultation if residual risk stays high'],
              ['EU NIS2 Art. 23', 'Essential & important EU entities', '24h early warning -> 72h incident assessment -> 1 month final report'],
              ['RK Law No. 94-V (Art. 12)', 'Personal data in Kazakhstan', 'Data localization in RK; 1 working day breach notice; 2026 eGov/SMS citizen alert'],
              ['RK Law No. 418-V', 'Informatization & КВОИКИ (KZ)', 'KZ-CERT, NCC IS, OIBs; 3-hour critical incident reporting'],
              ['RK Law on National Security', 'Strategic information & telecom (KZ)', '19 national security threats; foreign ownership caps: 20% media / 10% threshold / 49% telecom'],
              ['RK Law on State Secrets', 'Classified state info (KZ)', 'Secrecy levels, personnel clearances, certified crypto; EDS via NCC RK']
            ]
          },
          trap: {
            en: 'Exam Trap: Do not mix up the three notification clocks: RK Law 418-V (NCC IS / KZ-CERT / OIB) = 3 hours; EU NIS2 early warning = 24 hours; RK Law 94-V (Personal Data body) = 1 working day; GDPR Art. 33 = 72 hours. Also memorize RK foreign ownership caps exactly: 20% (media), 10% (strategic threshold), 49% (backbone telecom).',
            ru: 'Ловушка экзамена: не путайте таймеры уведомлений: Закон РК 418-V (НКЦИБ / KZ-CERT / ОЦОИБ) = 3 часа; раннее предупреждение NIS2 = 24 часа; Закон РК 94-V (уполномоченный орган по ПДн) = 1 рабочий день; GDPR ст. 33 = 72 часа. Лимиты иностранного участия в РК: 20% (СМИ), 10% (порог), 49% (магистральные сети связи).'
          },
          hook: {
            en: 'Memory Hook: Notification ladder = 3h (KZ 418-V) -> 24h (NIS2) -> 1 working day (KZ 94-V + 2026 SMS) -> 72h (GDPR Art. 33) -> 1 month (NIS2 final). GDPR fine = 20M EUR or 4%. RK caps = 20 / 10 / 49.',
            ru: 'Крючок: Лестница сроков — 3 часа (РК 418-V) -> 24 часа (NIS2) -> 1 рабочий день (РК 94-V + SMS 2026) -> 72 часа (GDPR ст. 33) -> 1 месяц (финал NIS2). Штраф GDPR — €20 млн или 4%. Лимиты РК — 20 / 10 / 49.'
          }
        },
        {
          id: 'm22-7',
          num: '22.7',
          titleEn: 'ISO/IEC 27000 Family: 12 Domains, 27001/27002, SOA, McCumber Cube & PDCA',
          titleRu: 'Серия ISO/IEC 27000: 12 доменов, 27001 и 27002, SOA, куб Маккамбера и цикл PDCA',
          en: '<p>The <strong>ISO/IEC 27000 series</strong>—published jointly by ISO and IEC (note: Cisco 22.3.1 contains a typo "ICO", the real body is <strong>IEC</strong>)—sets out comprehensive best practices for an <strong>ISMS (Information Security Management System)</strong>, defined as <em>all administrative, technical, and operational controls</em> addressing information security. Unlike the layered OSI model, Cisco presents ISO/IEC 27000 as a <strong>12-domain peer model</strong> where every domain relates directly to the others:</p>' +
            '<ol>' +
            '<li><strong>Risk assessment</strong> (identify &amp; evaluate risks)</li>' +
            '<li><strong>Security policy</strong> (management direction &amp; support)</li>' +
            '<li><strong>Organization of information security</strong> (roles &amp; governance)</li>' +
            '<li><strong>Asset management</strong> (inventory &amp; classification)</li>' +
            '<li><strong>Human resources security</strong> (pre-hire, during employment, termination)</li>' +
            '<li><strong>Physical and environmental security</strong> (facility perimeters &amp; hardware protection)</li>' +
            '<li><strong>Communications and operations management</strong> (network &amp; system operational controls)</li>' +
            '<li><strong>Information systems acquisition, development, and maintenance</strong> (secure SDLC &amp; procurement)</li>' +
            '<li><strong>Access control</strong> (restricting logical access to systems and data)</li>' +
            '<li><strong>Information security incident management</strong> (detecting, reporting &amp; responding)</li>' +
            '<li><strong>Business continuity management</strong> (resilience &amp; disaster recovery)</li>' +
            '<li><strong>Compliance</strong> (adherence to laws, regulations &amp; audits)</li>' +
            '</ol>' +
            '<p><strong>ISO 27001 vs. ISO 27002 (22.3.2–22.3.4):</strong> <strong>ISO/IEC 27001</strong> specifies mandatory high-level <strong>control objectives</strong> (<strong>WHAT</strong> must be achieved), serving as the auditable checklist for formal <strong>ISO 27001 certification</strong> that builds partner confidence. <strong>ISO/IEC 27002</strong> defines <strong>controls</strong> (<strong>HOW</strong> to achieve objectives)—guidelines for implementing, maintaining, and improving controls. Controls are <strong>not mandatory</strong> (multiple ways may satisfy an objective), and they must be strictly <strong>vendor-neutral</strong> (never endorsing a specific brand). For example, the objective "control access to networks via appropriate authentication" can be met by the control "strong passwords of 8+ mixed characters." In Activity 22.3.4: preventing unauthorized access -> <em>access control policy</em>; preventing software vulnerability exploitation -> <em>employee software installation rules</em>; consistent incident management -> <em>employees report observed/suspected weaknesses</em>; preventing data theft/loss -> <em>clean desk policy</em>.</p>' +
            '<p><strong>SOA, McCumber Cube &amp; PDCA (22.3.5–22.3.8, L13):</strong> Because ISO 27000 is universal, organizations tailor it by creating a <strong>Statement of Applicability (SOA)</strong> aligned with their <strong>CIA</strong> priorities (Confidentiality, Integrity, Availability). ISO controls cover the <strong>3×3×3 = 27-cell McCumber Cube</strong>: CIA goals × <strong>3 States of Data</strong> (<em>in transit</em> → network security team; <em>in process</em> → programmers &amp; data entry analysts; <em>at rest</em> → hardware support specialists) × <strong>3 Safeguards</strong> (<em>people, technology, policy</em>—where senior management writes policy and IT professionals implement/configure systems). Finally, Lecture 13 notes that corporate ISMS governance operates on the continuous <strong>PDCA cycle</strong> (<em>Plan → Do → Check → Act</em>).</p>',
          ru: '<p>Серия стандартов <strong>ISO/IEC 27000</strong> (разработана ISO и IEC; в тексте курса 22.3.1 встречается опечатка «ICO», правильно — <strong>IEC</strong>) задаёт требования к <strong>ISMS (СУИБ)</strong> — совокупности всех <em>административных, технических и операционных контролей</em> организации. В отличие от слоистой модели OSI, в курсе это <strong>peer-модель из 12 независимых доменов</strong>, где каждый домен напрямую связан с остальными:</p>' +
            '<ol>' +
            '<li><strong>Risk assessment</strong> (выявление и оценка рисков)</li>' +
            '<li><strong>Security policy</strong> (политика ИБ от руководства)</li>' +
            '<li><strong>Organization of information security</strong> (роли и распределение ответственности)</li>' +
            '<li><strong>Asset management</strong> (инвентаризация и классификация активов)</li>' +
            '<li><strong>Human resources security</strong> (найм, работа и увольнение персонала)</li>' +
            '<li><strong>Physical and environmental security</strong> (защита помещений и оборудования)</li>' +
            '<li><strong>Communications and operations management</strong> (операционные контроли сетей и систем)</li>' +
            '<li><strong>Information systems acquisition, development, and maintenance</strong> (безопасность при закупке и разработке)</li>' +
            '<li><strong>Access control</strong> (ограничение доступа к системам и данным)</li>' +
            '<li><strong>Information security incident management</strong> (обработка инцидентов ИБ)</li>' +
            '<li><strong>Business continuity management</strong> (непрерывность бизнеса и восстановление)</li>' +
            '<li><strong>Compliance</strong> (соответствие законам и аудит)</li>' +
            '</ol>' +
            '<p><strong>ISO 27001 против ISO 27002 (22.3.2–22.3.4):</strong> <strong>ISO/IEC 27001</strong> задаёт высокоуровневые <strong>control objectives</strong> (<strong>ЧТО</strong> нужно достичь — чек-лист для аудита и <strong>сертификации</strong>). <strong>ISO/IEC 27002</strong> описывает <strong>controls</strong> (<strong>КАК</strong> достичь — руководство по внедрению и улучшению). Контроли <strong>не являются обязательными</strong> (достичь цели можно разными путями) и обязаны быть <strong>нейтральными к вендорам</strong> (без рекламы брендов). В задании 22.3.4: предотвращение несанкционированного доступа -> <em>политика контроля доступа</em>; защита от уязвимостей ПО -> <em>правила установки ПО сотрудниками</em>; единый подход к инцидентам -> <em>обязанность сообщать о слабостях</em>; защита от кражи/утраты бумаг -> <em>политика чистого стола (clean desk)</em>.</p>' +
            '<p><strong>SOA, куб Маккамбера и PDCA (22.3.5–22.3.8, L13):</strong> чтобы адаптировать универсальный стандарт, организация составляет <strong>Statement of Applicability (SOA)</strong> под свои приоритеты <strong>CIA</strong>. Контроли охватывают <strong>куб 3×3×3 (McCumber Cube)</strong>: цели CIA × <strong>3 состояния данных</strong> (<em>in transit</em> — команда сетевой безопасности; <em>in process</em> — программисты и операторы ввода; <em>at rest</em> — специалисты поддержки оборудования) × <strong>3 вида защит (safeguards)</strong> (<em>люди, технологии, политики</em> — руководство пишет политику, а ИТ-специалисты внедряют её). По лекции 13 СУИБ развивается по непрерывному циклу <strong>PDCA</strong> (<em>Plan → Do → Check → Act</em>).</p>',
          table: {
            captionEn: 'Activity 22.3.4 Control Mapping & McCumber Cube Ownership',
            captionRu: 'Сопоставление контролей (Activity 22.3.4) и ответственность по кубу Маккамбера',
            headersEn: ['Control Objective / Data State', 'Mapped ISO Control / Responsible Team', 'Key Rule / Justification'],
            headersRu: ['Цель контроля / Состояние данных', 'Контроль ISO / Ответственная команда', 'Ключевое правило'],
            rows: [
              ['Prevent unauthorized access to systems/apps', 'Restrict access per access control policy', 'Least privilege & formal authorization'],
              ['Prevent exploitation of software flaws', 'Rules for employee software installation', 'Blocks shadow IT & unapproved binaries'],
              ['Consistent incident management approach', 'Employees must report observed weaknesses', 'Early detection from human sensors'],
              ['Prevent loss/theft/compromise of data', 'Implement a clean desk policy', 'Protects physical printouts & unlocked media'],
              ['Data In Transit', 'Network Security Team', 'TLS/IPsec tunnels, firewall filtering, encrypted links'],
              ['Data In Process', 'Programmers & Data Entry Analysts', 'Input validation, memory safety, Confidential Computing'],
              ['Data At Rest', 'Hardware Support Specialists / Admins', 'Full-disk/DB encryption, physical locks, backups']
            ]
          },
          code: {
            label: 'ISO 27000 SOA, McCumber Cube (27 Cells) & PDCA Cycle',
            content: 'ISO 27001 (Control Objectives: WHAT / Auditable / Certifiable)\n' +
                     'ISO 27002 (Controls: HOW / Optional Guidelines / Vendor-Neutral)\n' +
                     'SOA (Statement of Applicability): Tailors ISO domains & controls to CIA priorities\n\n' +
                     'McCumber Cube (3 x 3 x 3 = 27 cells):\n' +
                     '  Axis 1 (Security Goals) : Confidentiality | Integrity | Availability\n' +
                     '  Axis 2 (Data States)    : In Transit (netsec) | In Process (devs) | At Rest (hardware)\n' +
                     '  Axis 3 (Safeguards)     : People | Technology | Policy (mgmt sets policy; IT deploys)\n\n' +
                     'Continuous Improvement Loop: Plan -> Do -> Check -> Act (PDCA)'
          },
          trap: {
            en: 'Exam Trap: Organizations certify against ISO 27001, NOT ISO 27002. Controls in 27002 are optional and MUST be vendor-neutral (never endorse a brand). Also note: ISO 27000 has 12 domains in Cisco M22 (do not confuse with CSA CCM\'s 17 domains), and it is a peer model (domains), unlike the layered OSI model.',
            ru: 'Ловушка экзамена: сертифицируются по ISO 27001, а НЕ по 27002. Контроли в 27002 необязательны и строго вендор-нейтральны. У ISO 27000 по курсу 12 доменов (у CSA CCM — 17), и это peer-модель без иерархии слоёв в отличие от OSI.'
          },
          hook: {
            en: 'Memory Hook: 27001 = "One goal" (WHAT, cert on the wall); 27002 = "Step two" (HOW recipe, no brand names). Cube = WHY (CIA) x WHERE (transit/process/rest) x WITH WHAT (people/tech/policy). SOA = your tailored menu.',
            ru: 'Крючок: 27001 — «одна цель» (ЧТО, сертификат на стене); 27002 — «второй шаг» (КАК, рецепт без брендов). Куб — ЗАЧЕМ (CIA) × ГДЕ (transit/process/rest) × ЧЕМ (люди/техника/политики). SOA — индивидуальное меню контролей.'
          }
        },
        {
          id: 'm22-8',
          num: '22.8',
          titleEn: 'Workforce & Compliance Frameworks: NICE, CIS Controls, CSA CCM, SOC 2, CMMC & Roles',
          titleRu: 'Кадровые и комплаенс-фреймворки: NICE, CIS Controls, CSA CCM, SOC 2, CMMC и роли в ИБ',
          en: '<p>Beyond ISO/IEC 27000, organizations rely on specialized workforce, priority-control, cloud, and third-party assurance frameworks:</p>' +
            '<ul>' +
            '<li><strong>NICE Cybersecurity Workforce Framework (NIST):</strong> Helps organizations recruit, train, and structure cybersecurity talent by organizing work into <strong>7 categories</strong> with defined job roles, responsibilities, and skills: (1) <strong>Operate and Maintain</strong> (support/administer IT systems), (2) <strong>Protect and Defend</strong> (identify, analyze, mitigate internal threats), (3) <strong>Investigate</strong> (investigate cyber events/crimes), (4) <strong>Collect and Operate</strong> (denial/deception operations &amp; cyber intel collection), (5) <strong>Analyze</strong> (review &amp; evaluate incoming info for intelligence value), (6) <strong>Oversee and Govern</strong> (leadership, management, advocacy), and (7) <strong>Securely Provision</strong> (conceptualize, design, build secure IT systems).</li>' +
            '<li><strong>CIS Critical Security Controls (Center for Internet Security):</strong> A prioritized set of defensive actions grounded in real-world attack data, grouped into three <strong>Implementation Groups (IG)</strong> matching organizational resources: <strong>IG1</strong> (small orgs with limited IT expertise—essential cyber hygiene), <strong>IG2</strong> (mid-size orgs with dedicated IT teams and sensitive data), and <strong>IG3</strong> (large enterprises with security experts defending against advanced threats).</li>' +
            '<li><strong>CSA Cloud Controls Matrix (CCM):</strong> Developed by the <strong>Cloud Security Alliance (CSA)</strong> for cloud customers and providers; maps cloud-specific controls to leading standards across <strong>197 control objectives in 17 domains</strong> (governance/risk, HR, mobile security, etc.), serving as the <strong>de facto standard</strong> for cloud security assurance and compliance.</li>' +
            '<li><strong>SSAE 18 SOC 2 Audit (AICPA):</strong> Independent CPA examination proving to clients that a service provider\'s controls meet the <strong>5 Trust Services Criteria</strong> (<em>Security, Availability, Processing Integrity, Confidentiality, Privacy</em>). <strong>Type I</strong> evaluates control <em>design at a specific point in time</em>; <strong>Type II</strong> tests <em>operating effectiveness over an extended period</em> (typically 6–12 months).</li>' +
            '<li><strong>CMMC (Cybersecurity Maturity Model Certification):</strong> Mandatory certification for <strong>US Department of Defense (DoD)</strong> supply-chain contractors. Per the Cisco course curriculum, CMMC spans <strong>5 maturity levels and 17 domains</strong> (note: real-world CMMC 2.0 later consolidated to 3 levels, so answer 5 levels on Cisco exams).</li>' +
            '<li><strong>Cybersecurity Job Roles (Activity 22.3.14 &amp; L05):</strong> <strong>Security Analyst</strong> (monitors tools, investigates events, applies patches), <strong>Security Engineer</strong> (designs new solutions, configures firewalls/tools, implements policies), and <strong>Penetration Tester</strong> (runs vulnerability tests, performs social engineering, recommends improvements). Compare also L05: <strong>Network Engineer</strong> (designs/architects network) vs. <strong>Network Administrator</strong> (operates, monitors, patches daily).</li>' +
            '</ul>',
          ru: '<p>Помимо ISO/IEC 27000 организации используют специализированные стандарты по кадрам, приоритетным мерам, облачной безопасности и внешнему аудиту:</p>' +
            '<ul>' +
            '<li><strong>NICE Cybersecurity Workforce Framework (NIST):</strong> помогает нанимать и оценивать кадры ИБ, разделяя всю деятельность на <strong>7 категорий</strong> с ролями и навыками: (1) <strong>Operate and Maintain</strong> (поддержка и администрирование систем), (2) <strong>Protect and Defend</strong> (выявление и нейтрализация угроз), (3) <strong>Investigate</strong> (расследование инцидентов и киберпреступлений), (4) <strong>Collect and Operate</strong> (сбор информации и спецоперации), (5) <strong>Analyze</strong> (оценка поступающей информации для разведки), (6) <strong>Oversee and Govern</strong> (руководство и управление ИБ) и (7) <strong>Securely Provision</strong> (проектирование и создание безопасных систем).</li>' +
            '<li><strong>CIS Critical Security Controls (Center for Internet Security):</strong> приоритизированный список защитных мер на базе реальных атак, разделённый на три группы внедрения: <strong>IG1</strong> (малый бизнес, базовая кибергигиена), <strong>IG2</strong> (средние компании со штатом ИТ) и <strong>IG3</strong> (крупные организации с ИБ-экспертами против сложных атак).</li>' +
            '<li><strong>CSA Cloud Controls Matrix (CCM):</strong> матрица от <strong>Cloud Security Alliance</strong> — <strong>197 целей контроля в 17 доменах</strong> (управление, риски, HR, мобильная ИБ и др.), де-факто стандарт оценки облачных провайдеров.</li>' +
            '<li><strong>Аудит SSAE 18 SOC 2 (AICPA):</strong> независимая проверка CPA-аудитором по <strong>5 критериям доверия (Trust Services Criteria)</strong>: <em>Security, Availability, Processing Integrity, Confidentiality, Privacy</em>. <strong>Type I</strong> проверяет корректность <em>дизайна контролей на конкретную дату</em>; <strong>Type II</strong> — <em>эффективность их работы за период</em> (обычно 6–12 месяцев).</li>' +
            '<li><strong>CMMC (Cybersecurity Maturity Model Certification):</strong> обязательная сертификация подрядчиков <strong>Минобороны США (DoD)</strong>; в курсе Cisco описывается как <strong>5 уровней зрелости и 17 доменов</strong> (на практике в CMMC 2.0 число уровней сократили до 3, но в экзамене Cisco ожидается 5).</li>' +
            '<li><strong>Роли в ИБ (Activity 22.3.14 и L05):</strong> <strong>Security Analyst</strong> (мониторинг, расследование событий, патчи), <strong>Security Engineer</strong> (проектирование решений, настройка файрволов, внедрение политик), <strong>Penetration Tester</strong> (тесты уязвимостей, социнженерия, рекомендации); в L05 — <strong>Network Engineer</strong> (проектирует сеть) против <strong>Network Administrator</strong> (поддерживает и патчит).</li>' +
            '</ul>',
          table: {
            captionEn: 'NICE 7 Categories, CIS Groups, CSA CCM, SOC 2, CMMC & Job Roles',
            captionRu: '7 категорий NICE, группы CIS, CSA CCM, SOC 2, CMMC и роли специалистов',
            headersEn: ['Framework / Role', 'Author / Scope', 'Key Structure / Exam Fact'],
            headersRu: ['Фреймворк / Роль', 'Автор / Область', 'Структура / Факт для экзамена'],
            rows: [
              ['NICE Workforce Framework', 'NIST', '7 categories (Operate, Protect, Investigate, Collect, Analyze, Oversee, Provision)'],
              ['CIS Controls (IG1 / IG2 / IG3)', 'Center for Internet Security', 'Prioritized controls scaled to org resources (small / mid / large)'],
              ['CSA CCM', 'Cloud Security Alliance', '197 control objectives in 17 domains; de facto cloud standard'],
              ['SSAE 18 SOC 2', 'AICPA (Independent CPA)', '5 Trust Criteria; Type I (point-in-time design) vs Type II (period effectiveness)'],
              ['CMMC', 'US DoD', '5 maturity levels & 17 domains (per Cisco course) for defense contractors'],
              ['Security Analyst / Engineer / Pentester', 'Org Security Team', 'Analyst monitors & patches; Engineer builds & configures; Pentester attacks & advises']
            ]
          },
          trap: {
            en: 'Exam Trap: Do NOT confuse the NICE Workforce Framework (NIST, 7 job categories) with the NIST Cybersecurity Framework (5 core functions: Identify, Protect, Detect, Respond, Recover). CSA CCM has 17 domains and 197 objectives (ISO 27000 has 12 domains). Answer 5 levels for CMMC on Cisco CyberEss exams.',
            ru: 'Ловушка экзамена: НЕ путайте NICE Workforce Framework (NIST, 7 категорий профессий) с NIST Cybersecurity Framework (5 функций: Identify, Protect, Detect, Respond, Recover). У CSA CCM 17 доменов и 197 целей (у ISO — 12 доменов). В тестах Cisco для CMMC указывайте 5 уровней зрелости.'
          },
          hook: {
            en: 'Memory Hook: NICE = Army (7 units: logistics, guards, detectives, scouts, analysts, generals, builders). CIS = House / Building / Campus (IG1–IG3). CCM = 197 in 17. SOC 2 Type I = Photo; Type II = Video. CMMC = Pentagon pass.',
            ru: 'Крючок: NICE — армия из 7 родов войск; CIS — домик, дом, квартал (IG1–IG3); CCM — 197 в 17; SOC 2 Type I — фото, Type II — видео; CMMC — пропуск в Пентагон.'
          }
        }
      ],
      quiz: [
        {
          qEn: 'How does IT security governance differ from IT security management, and what distinct roles do the 1st, 2nd, and 3rd lines play in the IIA Three Lines Model (2020)?',
          qRu: 'Чем IT security governance отличается от IT security management и какие роли выполняют 1-я, 2-я и 3-я линии в модели IIA Three Lines Model (2020)?',
          aEn: 'Governance determines who is authorized to make cybersecurity risk decisions and provides accountability and oversight aligned with business objectives and laws, whereas management defines and implements controls. In the Three Lines Model: 1st Line (IT/ops management) owns and operates controls daily; 2nd Line (CISO/risk/compliance) sets policies and monitors risk; 3rd Line (Internal Audit) gives independent assurance to the Board.',
          aRu: 'Governance определяет, кто уполномочен принимать решения о киберрисках, и обеспечивает подотчётность и надзор, а management выбирает и внедряет контроли. В модели трёх линий: 1-я (ИТ и операционный менеджмент) ежедневно исполняет контроли; 2-я (CISO/риски/комплаенс) пишет политики и следит за соответствием; 3-я (внутренний аудит) даёт независимую оценку совету директоров.'
        },
        {
          qEn: 'Distinguish Data Owner, Data Custodian, Data Steward, Data Controller, and Data Processor, and list the four standard data classification tiers.',
          qRu: 'Разграничьте роли Data Owner, Data Custodian, Data Steward, Data Controller и Data Processor и назовите 4 стандартных уровня классификации данных.',
          aEn: 'The Data Owner is accountable for a dataset and sets classification/access rules; Data Custodian technically protects data (backups, encryption, ACLs); Data Steward ensures data quality and metadata consistency; Data Controller (GDPR) decides the purposes and means of personal data processing; Data Processor processes data strictly on the controller\'s behalf. Four tiers: Public, Internal, Confidential, Restricted.',
          aRu: 'Data Owner отвечает за массив данных и назначает классификацию/доступ; Data Custodian технически защищает данные (бэкапы, шифрование, права); Data Steward следит за качеством и форматами; Data Controller (GDPR) определяет цели и способы обработки; Data Processor обрабатывает данные по поручению контролёра. Четыре уровня: Public, Internal, Confidential, Restricted.'
        },
        {
          qEn: 'Explain the four-tier policy hierarchy (Policy -> Standard -> Procedure -> Guideline) and state which level is non-mandatory.',
          qRu: 'Объясните 4 уровня пирамиды документов (Policy -> Standard -> Procedure -> Guideline) и укажите, какой уровень является необязательным.',
          aEn: 'Policy is high-level and mandatory ("what and why"); Standard sets mandatory specific technical baselines; Procedure (SOP) gives mandatory step-by-step instructions; Guideline offers optional, recommended best-practice advice (non-mandatory).',
          aRu: 'Policy — обязательный документ верхнего уровня («что и зачем»); Standard — обязательные конкретные технические требования; Procedure (SOP) — обязательная пошаговая инструкция; Guideline — необязательная рекомендация (лучшая практика).'
        },
        {
          qEn: 'Compare the three ethical perspectives (Utilitarian, Rights, Common Good) and the three categories of cybercrime.',
          qRu: 'Сравните три этических подхода (утилитарный, подход прав, общее благо) и три категории киберпреступлений.',
          aEn: 'Utilitarian ethics (Bentham & Mill) judges consequences ("greatest good for the greatest number"); Rights approach protects fundamental rights (truth, privacy, safety, fair law); Common Good benefits the whole community. Cybercrime is computer-targeted (PC is the victim, e.g., DoS/malware), computer-assisted (PC is the tool, e.g., fraud), or computer-incidental (PC only stores evidence, e.g., pirated videos).',
          aRu: 'Утилитаризм (Бентам и Милль) оценивает последствия («наибольшее благо для большинства»); подход прав защищает базовые права (правда, приватность, безопасность, справедливый закон); общее благо служит всему сообществу. Категории киберпреступлений: computer-targeted (компьютер — цель), computer-assisted (компьютер — орудие), computer-incidental (компьютер лишь хранит улики).'
        },
        {
          qEn: 'Identify which US law or standard applies to each scenario: (a) federal agency annual IT inventory, (b) online data collection from children under 13, (c) student education records, (d) public company financial controls, (e) cardholder data protection, (f) >500-patient medical breach.',
          qRu: 'Определите применимый закон или стандарт США для каждого сценария: (а) ежегодная инвентаризация ИТ-систем федерального агентства, (б) сбор данных детей младше 13 лет, (в) учебные записи студентов, (г) финансовая отчётность публичной компании, (д) защита платёжных карт, (е) утечка медкарт свыше 500 человек.',
          aEn: '(a) FISMA (2002), (b) COPPA, (c) FERPA, (d) SOX (Sarbanes-Oxley), (e) PCI DSS (industry standard, NOT a law), (f) HIPAA (requires media notification when >500 residents are affected).',
          aRu: '(а) FISMA (2002), (б) COPPA, (в) FERPA, (г) SOX (Сарбейнса-Оксли), (д) PCI DSS (отраслевой стандарт, НЕ закон), (е) HIPAA (обязательно уведомление СМИ при >500 пострадавших).'
        },
        {
          qEn: 'State the breach notification deadlines and key limits under GDPR (Art. 33–36), EU NIS2 (Art. 23), RK Law No. 94-V, RK Law No. 418-V, and the RK Law on National Security.',
          qRu: 'Назовите сроки уведомления об инцидентах и ключевые ограничения по GDPR (ст. 33–36), EU NIS2 (ст. 23), Закону РК № 94-V, Закону РК № 418-V и Закону РК «О национальной безопасности».',
          aEn: 'GDPR Art. 33 = 72h to supervisory authority (DPIA under Art. 35–36; fines up to €20M / 4%); NIS2 Art. 23 = 24h early warning / 72h assessment / 1-month final report; RK Law 94-V = Art. 12 data localization + 1 working day breach notice + 2026 eGov/SMS notice; RK Law 418-V = 3h to KZ-CERT/NCC IS/OIB; RK National Security Law = 19 threats and foreign ownership caps of 20% (media), 10% (strategic threshold), and 49% (backbone telecom).',
          aRu: 'GDPR ст. 33 = 72 часа регулятору (DPIA по ст. 35–36; штрафы до €20 млн или 4%); NIS2 ст. 23 = 24 ч / 72 ч / 1 мес.; Закон РК 94-V = ст. 12 локализация ПДн + 1 рабочий день на уведомление + оповещение через eGov/SMS (2026); Закон РК 418-V = 3 часа в KZ-CERT/НКЦИБ/ОЦОИБ; Закон РК «О нацбезопасности» = 19 угроз и лимиты иностранного участия 20% (СМИ), 10% (порог) и 49% (магистральные сети связи).'
        },
        {
          qEn: 'How do ISO/IEC 27001, ISO/IEC 27002, Statement of Applicability (SOA), and the McCumber Cube work together?',
          qRu: 'Как связаны между собой ISO/IEC 27001, ISO/IEC 27002, Statement of Applicability (SOA) и куб Маккамбера?',
          aEn: 'ISO 27001 defines mandatory control objectives (WHAT to achieve; basis for ISMS audit certification), whereas ISO 27002 provides optional, vendor-neutral controls (HOW to achieve them). The SOA tailors which of the 12 domains and controls apply to the organization\'s CIA priorities across the McCumber Cube (CIA x 3 data states [in transit/in process/at rest] x 3 safeguards [people/technology/policy]).',
          aRu: 'ISO 27001 задаёт цели контроля (ЧТО достичь — основа для сертификации СУИБ), а ISO 27002 — необязательные вендор-нейтральные контроли (КАК достичь). В SOA фиксируют выбранные из 12 доменов меры под приоритеты CIA и все 27 ячеек куба Маккамбера (CIA × 3 состояния данных × люди/технологии/политики).'
        },
        {
          qEn: 'Compare the NICE Workforce Framework, CIS Controls, CSA CCM, SOC 2 (Type I vs Type II), and CMMC.',
          qRu: 'Сравните NICE Workforce Framework, CIS Controls, CSA CCM, SOC 2 (Type I и Type II) и CMMC.',
          aEn: 'NICE (NIST) organizes cybersecurity jobs into 7 categories (incl. Analyze, Oversee & Govern); CIS Controls prioritize defenses by org size (IG1, IG2, IG3); CSA CCM maps 197 cloud control objectives across 17 domains; SOC 2 audits 5 Trust Services Criteria (Type I = design at a point in time; Type II = operating effectiveness over 6–12 months); CMMC certifies DoD contractors (5 maturity levels & 17 domains in Cisco CyberEss).',
          aRu: 'NICE (NIST) делит профессии ИБ на 7 категорий; CIS Controls приоритизируют защиту по группам IG1/IG2/IG3; CSA CCM содержит 197 целей контроля в 17 облачных доменах; SOC 2 проверяет 5 критериев доверия (Type I — дизайн на дату, Type II — работа за 6–12 мес.); CMMC сертифицирует подрядчиков Пентагона (по курсу Cisco — 5 уровней и 17 доменов).'
        }
      ]
    },

    // =========================================================================
    // M23: Network Security Testing
    // =========================================================================
    {
      id: 'm23',
      part: 'part5',
      code: 'M23',
      lectures: ['L05', 'L06', 'L07', 'L13'],
      titleEn: 'Network Security Testing',
      titleRu: 'Оценка и тестирование безопасности сети',
      summaryEn: 'Exhaustive textbook coverage of risk analysis vs. vulnerability assessment vs. penetration testing vs. security audit vs. Security Test and Evaluation (ST&E) and operations security (L05 monthly auditing, L07 7 DB properties x 3 levels), the 5-step Vulnerability Management lifecycle (Discover -> Prioritise -> Remediate -> Verify [most skipped!] -> Report) with NIST SP 800-40r4, ISO 27001 A.8.8, NIST 800-53 RA-5/SI-2, CIS Control 7, BOD 26-04 prioritization (CVSS + EPSS + CISA KEV + Asset Context) and SLAs (3d/15d/30d/90d), penetration testing models (Black/Gray/White Box), Red/Blue/White/Purple teams, Rules of Engagement (Rule Zero), 4 Cisco pentest phases, scan architecture choices and TP/FP/TN/FN matrix, SAST/DAST/IAST/SCA/CSPM and mobile testing (MobSF, Frida, Drozer), packet sniffing, CLI diagnostics (ipconfig, ping, arp, tracert, nslookup, netstat, nbtstat, nmap, netcat, hping), testing tools (OpenVAS, Nessus, Qualys, ZAP, Burp, Metasploit, sqlmap, Trivy, Prowler, Nikto, Aircrack-ng, Tripwire, L0phtCrack), and SIEM/SOAR/UEBA + FCAPS.',
      summaryRu: 'Исчерпывающий конспект по оценке и тестированию безопасности сети: разграничение анализа рисков, оценки уязвимостей, пентеста, аудита и ST&E (ежемесячный аудит в L05, 7 свойств БД на 3 уровнях в L07), 5-шаговый цикл Vulnerability Management (Discover -> Prioritise -> Remediate -> Verify [самый пропускаемый!] -> Report), стандарты NIST SP 800-40r4 / ISO 27001 A.8.8 / RA-5 / SI-2 / CIS Control 7 / BOD 26-04 (CVSS + EPSS + KEV) и SLA (3/15/30/90 дн.), методологии пентеста (Black/Gray/White Box), команды Red/Blue/White/Purple, Rules of Engagement («Правило ноль»), 4 фазы пентеста, параметры сканирования и матрица TP/FP/TN/FN, SAST/DAST/IAST/SCA/CSPM и мобильный пентест (MobSF, Frida, Drozer), сниффинг и CLI-утилиты (ipconfig, ping, arp, tracert, nslookup, netstat, nbtstat, nmap, netcat, hping), инструменты аудита (OpenVAS, Nessus, Qualys, ZAP, Burp, Metasploit, sqlmap, Trivy, Prowler, Nikto, Aircrack-ng, Tripwire, L0phtCrack), а также SIEM, SOAR, UEBA и FCAPS.',
      tags: ['st&e', 'vulnerability-management', 'vm-lifecycle', 'pentest', 'roe', 'red-blue-purple', 'black-white-gray-box', 'sast-dast-sca', 'iast', 'cspm', 'nmap', 'openvas', 'nessus', 'burp-suite', 'metasploit', 'trivy', 'siem', 'soar', 'fcaps'],
      sections: [
        {
          id: 'm23-1',
          num: '23.1',
          titleEn: 'Risk Analysis vs. Vulnerability Assessment vs. Pentest vs. Audit vs. ST&E',
          titleRu: 'Анализ рисков, оценка уязвимостей, пентест, аудит и ST&E (Operations Security)',
          en: '<p><strong>Operations security (23.2.1)</strong> covers the day-to-day practices required to deploy and maintain a secure network—beginning during planning and design (analyzing architectures, identifying risks, adapting designs) and continuing as ongoing operational maintenance. Staff conducting security testing need mastery of <strong>seven core areas</strong>: operating systems, basic programming, networking protocols (TCP/IP), network vulnerabilities and mitigation, device hardening, firewalls, and IPSs.</p>' +
            '<p>Once a network is fully operational, organizations conduct an <strong>ST&amp;E (Security Test and Evaluation)</strong>—examining protective controls on the live network—with <strong>three explicit objectives</strong>: (1) uncover design, implementation, and operational flaws that could violate security policy; (2) determine the adequacy of security mechanisms, assurances, and device properties; and (3) assess consistency between system documentation and real implementation. Tests run during deployment, periodically (KBTU Lecture 5 specifies network auditing <strong>at least once a month</strong>), and after every change (more frequently for critical systems).</p>' +
            '<p>Module 23 and Lecture 13 distinguish five related assurance disciplines:</p>' +
            '<ul>' +
            '<li><strong>Risk Analysis:</strong> Evaluates threat-vulnerability pairs alongside likelihood, business asset value, and financial/operational impact (quantitative ALE or qualitative matrices) to decide treatment.</li>' +
            '<li><strong>Vulnerability Assessment / Scanning:</strong> Automated inspection looking for <strong>5 targets</strong> (default/common passwords, missing patches, open ports, OS/software misconfigurations, active IPs including unexpected rogue devices) and performing <strong>6 functions</strong> (compliance auditing, patch/update checking, misconfig detection, mobile/wireless support, malware tracking, sensitive data discovery) without exploiting targets (e.g., Nessus, Retina, Core Impact, GFI LANguard, OpenVAS).</li>' +
            '<li><strong>Penetration Testing (Pentest):</strong> Authorized simulated cyberattack actively <em>exploiting</em> weaknesses to measure real-world breach feasibility and business damage.</li>' +
            '<li><strong>Security Audit:</strong> Systematic, evidence-based verification of policies, logs, and configurations against internal standards or external compliance rules (ISO 27001, PCI DSS, SOC 2).</li>' +
            '<li><strong>Vulnerability Management (VM):</strong> Continuous, closed-loop lifecycle program combining discovery, prioritization, remediation, verification, and KPI reporting.</li>' +
            '</ul>' +
            '<p>In database and application evaluations (Lecture 7), testing validates <strong>7 properties</strong> (Authentication, Authorization, Accounting + Confidentiality, Integrity, Availability + Sustainability) across <strong>3 architectural levels</strong> (business logic, access layer, and user interface) using the <em>Protect → Test → Investigate → Improve</em> loop.</p>',
          ru: '<p><strong>Operations security (23.2.1)</strong> — повседневные практики безопасного развёртывания и сопровождения систем, начинающиеся ещё на этапе проектирования (анализ архитектуры и рисков) и продолжающиеся как постоянное обслуживание. Тестировщику сети необходимы знания в <strong>семи областях</strong>: ОС, основы программирования, сетевые протоколы (TCP/IP), уязвимости и их устранение, hardening устройств, файрволы и IPS.</p>' +
            '<p>Когда сеть полностью введена в эксплуатацию, проводят <strong>ST&amp;E (Security Test and Evaluation)</strong> с <strong>тремя целями</strong>: (1) выявить недостатки дизайна, внедрения и эксплуатации, нарушающие политику ИБ; (2) оценить достаточность защитных механизмов и свойств устройств; (3) проверить соответствие документации реальным настройкам. Проверки выполняются при внедрении, регулярно (в лекции 5 указана частота сетевого аудита <strong>не реже раза в месяц</strong>) и после каждого изменения.</p>' +
            '<p>Модуль 23 и лекция 13 чётко разграничивают пять смежных практик:</p>' +
            '<ul>' +
            '<li><strong>Анализ рисков (Risk Analysis):</strong> оценивает пары «угроза–уязвимость», вероятность и ущерб для бизнеса (количественно по ALE или качественно).</li>' +
            '<li><strong>Оценка уязвимостей (Vulnerability Assessment):</strong> автоматизированный поиск <strong>5 объектов</strong> (пароли по умолчанию/простые, пропущенные патчи, открытые порты, ошибки настройки ОС/ПО, активные IP включая нежданные устройства) и <strong>6 функций</strong> (комплаенс-аудит, патчи, ошибки конфигурации, поддержка мобильных/беспроводных устройств, трекинг malware, поиск чувствительных данных) без активного взлома (Nessus, Retina, Core Impact, GFI LANguard, OpenVAS).</li>' +
            '<li><strong>Пентест (Penetration Testing):</strong> санкционированная атака с <em>реальной эксплуатацией</em> уязвимостей для доказательства практического ущерба.</li>' +
            '<li><strong>Аудит безопасности (Security Audit):</strong> формальная проверка соответствия систем политикам, логам и стандартам (ISO 27001, PCI DSS, SOC 2).</li>' +
            '<li><strong>Управление уязвимостями (VM):</strong> непрерывный замкнутый цикл обнаружения, приоритизации, исправления, верификации и отчётности.</li>' +
            '</ul>' +
            '<p>При аудите баз данных и приложений (лекция 7) проверяют <strong>7 свойств</strong> (AAA + CIA + устойчивость/Sustainability) на <strong>3 уровнях</strong> (бизнес-логика, уровень доступа, UI) по циклу <em>Protect → Test → Investigate → Improve</em>.</p>',
          table: {
            captionEn: 'Comparison: Risk Analysis, Vulnerability Assessment, Pentest, Audit & ST&E',
            captionRu: 'Сравнение анализа рисков, оценки уязвимостей, пентеста, аудита и ST&E',
            headersEn: ['Practice', 'Primary Question Answered', 'Exploits Flaws?', 'Cadence & Standards'],
            headersRu: ['Практика', 'Главный вопрос', 'Эксплуатирует?', 'Периодичность и стандарты'],
            rows: [
              ['Risk Analysis', 'How likely and costly is a threat-vuln loss?', 'No (modeling)', 'Ongoing / major changes (ISO 27005)'],
              ['Vulnerability Assessment', 'What known weaknesses & misconfigs exist?', 'No (identifies only)', 'Weekly / monthly (NIST 800-40r4, RA-5)'],
              ['Penetration Testing', 'Can an attacker breach us and reach crown jewels?', 'Yes (authorized PoC)', 'Annual / major release (PTES, RoE)'],
              ['Security Audit', 'Do controls and records comply with policy/law?', 'No (evidence review)', 'Monthly / annual (ISO 27001, SOC 2)'],
              ['ST&E', 'Do deployed operational controls match docs & policy?', 'Limited safe tests', 'Post-deployment & after changes']
            ]
          },
          trap: {
            en: 'Exam Trap: A vulnerability scanner ONLY identifies and prioritizes potential weaknesses—it does NOT prove exploitability or steal data (that is penetration testing). Unexpected active IP addresses (such as a rogue AP or unauthorized laptop) are also a vulnerability scanner finding.',
            ru: 'Ловушка экзамена: сканер уязвимостей только НАХОДИТ и приоритизирует слабые места, но не взламывает систему (это делает пентест). Неожиданные активные IP-адреса в сети (например, rogue AP или чужой ноутбук) — также находка сканера.'
          },
          hook: {
            en: 'Memory Hook: Scanner = car inspection checklist ("PAPOA": Passwords, Patches, Ports, Misconfigs, Active IPs). Pentest = hired thief testing if the car can be stolen. ST&E = pre-flight check of the finished plane ("Holes, Adequacy, Docs").',
            ru: 'Крючок: Сканер — техосмотр авто («ПАПОА»: Пароли, Апдейты, Порты, Ошибки настройки, Активные IP). Пентест — нанятый угонщик. ST&E — предполётная проверка готового самолёта («Дыры, Достаточно ли, Документы»).'
          }
        },
        {
          id: 'm23-2',
          num: '23.2',
          titleEn: 'Vulnerability Management Lifecycle, Prioritization (BOD 26-04) & SLAs',
          titleRu: 'Жизненный цикл Vulnerability Management, приоритизация (BOD 26-04) и SLA',
          en: '<p>Proactive <strong>Vulnerability Management (VM)</strong> is governed by <strong>NIST SP 800-40 Rev.4</strong>, <strong>ISO/IEC 27001 A.8.8</strong>, <strong>NIST SP 800-53 (RA-5 / SI-2)</strong>, and <strong>CIS Control 7</strong> (7 operational steps in L05, reinforced by the <strong>Netwrix 5-step change-control methodology</strong>). While classic NIST models outline six stages (<em>Discover → Prioritize Assets → Assess → Report → Remediate → Verify</em>), Lecture 13 distills the operational loop into five mandatory phases:</p>' +
            '<ol>' +
            '<li><strong>Discover:</strong> Maintain a complete asset inventory (on-prem, cloud, containers, endpoints) and run scheduled authenticated/unauthenticated scans to detect missing patches and misconfigurations.</li>' +
            '<li><strong>Prioritise:</strong> Never rely on raw CVSS Base scores alone! Modern prioritization (including CISA <strong>BOD 26-04</strong> principles) fuses four signals: <strong>CVSS v4.0</strong> (technical severity) + <strong>EPSS</strong> (Exploit Prediction Scoring System—statistical probability of exploitation in the next 30 days) + <strong>CISA KEV</strong> (Known Exploited Vulnerabilities catalog—confirmed active exploitation) + <strong>Asset Context</strong> (internet-facing vs. isolated, critical data tier).</li>' +
            '<li><strong>Remediate:</strong> Apply vendor patches, harden configurations, deploy virtual patching/WAF rules, or isolate/decommission legacy systems under strict change management.</li>' +
            '<li><strong>Verify:</strong> Re-scan and audit to confirm the fix actually eliminated the vulnerability without breaking production. <em>Per Lecture 13, Verify is the single most skipped step in real organizations</em>—leaving "patched" tickets open due to missed reboots or configuration drift.</li>' +
            '<li><strong>Report:</strong> Track SLA compliance, Mean Time to Remediate (MTTR), exception approvals, and risk reduction KPIs for executives and auditors.</li>' +
            '</ol>' +
            '<p>Standard enterprise remediation <strong>SLAs</strong> from Lecture 13 enforce strict windows: <strong>3 days</strong> for internet-facing CISA KEV vulnerabilities, <strong>15 days</strong> for Critical, <strong>30 days</strong> for High, and <strong>90 days</strong> for Medium findings.</p>',
          ru: '<p>Проактивное <strong>управление уязвимостями (Vulnerability Management)</strong> регламентируется стандартами <strong>NIST SP 800-40 Rev.4</strong>, <strong>ISO/IEC 27001 A.8.8</strong>, <strong>NIST SP 800-53 (RA-5 / SI-2)</strong> и <strong>CIS Control 7</strong> (7 шагов в лекции 5 + 5-шаговый контроль изменений <strong>Netwrix</strong>). В лекции 13 операционный цикл сведён к пяти обязательным этапам (в NIST также выделяют отдельный шаг <em>Assess</em>):</p>' +
            '<ol>' +
            '<li><strong>Discover (Обнаружение):</strong> полная инвентаризация активов (серверы, облако, контейнеры, ПК) и регулярное сканирование.</li>' +
            '<li><strong>Prioritise (Приоритизация):</strong> отказ от опоры только на базовый балл CVSS! Современная приоритизация (с учётом директивы <strong>BOD 26-04</strong>) объединяет 4 фактора: <strong>CVSS v4.0</strong> (техническая тяжесть) + <strong>EPSS</strong> (вероятность эксплуатации в ближайшие 30 дней) + <strong>CISA KEV</strong> (каталог уязвимостей с подтверждённой эксплуатацией в дикой природе) + <strong>контекст актива</strong> (доступен из интернета или изолирован, ценность данных).</li>' +
            '<li><strong>Remediate (Устранение):</strong> установка патчей, исправление конфигураций, виртуальный патчинг на WAF или изоляция устаревших систем через контроль изменений.</li>' +
            '<li><strong>Verify (Верификация):</strong> повторное сканирование для подтверждения реального закрытия уязвимости. <em>По лекции 13 именно шаг Verify компании пропускают чаще всего</em>, закрывая тикеты до перезагрузки сервера или при откате настроек.</li>' +
            '<li><strong>Report (Отчётность):</strong> публикация KPI (MTTR, процент соблюдения SLA, остаточный риск) для руководства и аудиторов.</li>' +
            '</ol>' +
            '<p>Типовые <strong>SLA на устранение</strong> из лекции 13: <strong>3 дня</strong> — уязвимости из CISA KEV на внешнем периметре; <strong>15 дней</strong> — Critical; <strong>30 дней</strong> — High; <strong>90 дней</strong> — Medium.</p>',
          table: {
            captionEn: '5-Step VM Lifecycle, Frameworks & Standard Remediation SLAs (L13)',
            captionRu: '5 этапов цикла VM, стандарты и целевые SLA устранения (L13)',
            headersEn: ['VM Step / Priority Tier', 'Action / Signal Formula', 'Key Standard / Remediation SLA'],
            headersRu: ['Этап VM / Приоритет', 'Действие / Критерий', 'Стандарт / Срок SLA'],
            rows: [
              ['1. Discover', 'Inventory assets + run baseline/vuln scans', 'ISO 27001 A.8.8 / NIST 800-53 RA-5'],
              ['2. Prioritise', 'CVSS v4.0 + EPSS + CISA KEV + Asset Context', 'CISA BOD 26-04 / Risk-based triage'],
              ['3. Remediate', 'Patch, harden config, virtual patch, or isolate', 'NIST 800-53 SI-2 / Netwrix 5-step change'],
              ['4. Verify (Most Skipped!)', 'Follow-up re-scan to prove fix took effect', 'Prevents phantom patching & config drift'],
              ['5. Report', 'Measure MTTR, SLA %, open aging vulns', 'NIST SP 800-40 Rev.4 / CIS Control 7'],
              ['SLA: KEV (Internet-Facing)', 'Confirmed active exploit on exposed asset', '3 days'],
              ['SLA: Critical / High / Medium', 'Severity-tiered remediation windows', '15 days (Crit) / 30 days (High) / 90 days (Med)']
            ]
          },
          code: {
            label: 'Modern Vulnerability Prioritization Formula & SLA Ladder (L13)',
            content: 'True Remediation Priority = CVSS v4.0 (Impact & Exploitability)\n' +
                     '                          + EPSS     (30-day exploitation probability)\n' +
                     '                          + CISA KEV (Confirmed active exploitation)\n' +
                     '                          + Context  (Internet exposure + Data tier)\n\n' +
                     'Remediation SLAs:  Internet KEV = 3d | Critical = 15d | High = 30d | Medium = 90d'
          },
          trap: {
            en: 'Exam Trap: "Verify" is the most commonly skipped step in real-world Vulnerability Management. Also, patching purely by CVSS score wastes resources—a CVSS 9.8 flaw on an air-gapped printer matters far less than a CVSS 7.5 flaw in CISA KEV on an internet-facing VPN gateway.',
            ru: 'Ловушка экзамена: этап Verify (контрольное пересканирование) пропускают на практике чаще всего. Кроме того, приоритизация только по CVSS неэффективна: уязвимость 7.5 из каталога CISA KEV на внешнем VPN опаснее, чем 9.8 в изолированной тестовой подсети.'
          },
          hook: {
            en: 'Memory Hook: D-P-R-V-R ("Discover, Prioritise, Remediate, Verify, Report") = dental checkup: X-ray all teeth, pick urgent cavities, drill & fill, take a confirmation X-ray (Verify!), and file the chart. SLAs: 3-15-30-90.',
            ru: 'Крючок: D-P-R-V-R как визит к стоматологу — осмотр, выбор срочного, лечение, контрольный снимок (Verify!) и запись в карту. Сроки SLA легко запомнить: 3 – 15 – 30 – 90 дней.'
          }
        },
        {
          id: 'm23-3',
          num: '23.3',
          titleEn: 'Penetration Testing Methodologies, Box Models, RoE & Exercise Teams',
          titleRu: 'Методологии пентеста: Black/Gray/White Box, Rules of Engagement, фазы и команды',
          en: '<p><strong>Penetration testing (23.4.1)</strong> is an ethical hacking technique that simulates real malicious attacks—with the target organization\'s <strong>explicit written permission ("Rule Zero" in Lecture 13)</strong>—to discover and fix vulnerabilities before criminals exploit them. Unlike vulnerability testing (which only identifies potential flaws), a pentest actually exploits websites, networks, or servers.</p>' +
            '<p>Testing depth depends on three knowledge levels:</p>' +
            '<ul>' +
            '<li><strong>Black Box:</strong> Tester has <em>zero</em> prior knowledge of the environment. Least time-consuming and least expensive; emulates a regular user or external opportunistic hacker (may miss deep flaws due to limited scope/time).</li>' +
            '<li><strong>Gray Box:</strong> Tester has <em>limited</em> knowledge (partially known environment, e.g., test credentials or subnet map). Balances realism and efficiency.</li>' +
            '<li><strong>White Box:</strong> Tester has <em>full</em> knowledge (known environment: source code, network diagrams, configs). Most time-consuming, most expensive, and most comprehensive; emulates an insider or an attacker who finished thorough recon.</li>' +
            '</ul>' +
            '<p><strong>Four Phases of a Manual Pentest (Cisco 23.4.2)</strong> (which map cleanly to the 5-step industry sequence <em>Reconnaissance → Scanning → Gaining Access → Maintaining Access → Covering Tracks &amp; Reporting</em>):</p>' +
            '<ol>' +
            '<li><strong>Planning (FIRST stage):</strong> Agree on scope, boundaries, emergency contacts, and signed <strong>Rules of Engagement (RoE)</strong>. Without RoE, testing is illegal.</li>' +
            '<li><strong>Discovery:</strong> Perform <em>passive reconnaissance (footprinting / OSINT)</em> without touching target servers (company site, social media, leaked passwords on dark web) and <em>active reconnaissance</em> (port scanning, service probes) that interacts directly with systems.</li>' +
            '<li><strong>Attack:</strong> Exploit findings to <em>gain access</em>, perform <em>privilege escalation</em>, move deeper via <em>lateral movement / pivoting</em> through multiple systems, establish <em>persistence</em> (tools or backdoor if authorized), and <em>clean up</em> test artifacts.</li>' +
            '<li><strong>Reporting:</strong> Deliver detailed documentation listing vulnerabilities discovered, exact methods/actions taken, business impact, and remediation guidance. (Without a report, a pentest has no defensive value.)</li>' +
            '</ol>' +
            '<p>Longer adversarial exercises involve four color-coded teams (23.4.3): <strong>Red Team</strong> (covert adversary attacking stealthily), <strong>Blue Team</strong> (internal defenders detecting and stopping attacks), <strong>White Team</strong> (neutral referee—less technical, versed in governance &amp; compliance—setting goals, rules, and oversight), and <strong>Purple Team</strong> (Red and Blue collaborating directly to uncover blind spots and tune controls).</p>',
          ru: '<p><strong>Тестирование на проникновение (пентест, 23.4.1)</strong> — метод этичного хакинга, имитирующий реальную атаку злоумышленника с <strong>письменного разрешения организации («Правило ноль» из лекции 13)</strong>. В отличие от сканирования уязвимостей, пентест реально эксплуатирует уязвимости для оценки устойчивости к настоящему взлому.</p>' +
            '<p>По объёму исходной информации выделяют три модели:</p>' +
            '<ul>' +
            '<li><strong>Black Box («чёрный ящик»):</strong> ноль знаний о системе. Самый быстрый и дешёвый способ; имитирует внешнего хакера или обычного пользователя (но может пропустить глубокие баги).</li>' +
            '<li><strong>Gray Box («серый ящик»):</strong> ограниченные знания (partially known environment — например, логин обычного пользователя). Баланс стоимости и глубины.</li>' +
            '<li><strong>White Box («белый ящик»):</strong> полные знания (исходный код, схемы сети, конфигурации). Самый долгий, дорогой и всеобъемлющий тест; имитирует инсайдера или атакующего после глубокой разведки.</li>' +
            '</ul>' +
            '<p><strong>Четыре фазы пентеста по Cisco (23.4.2)</strong> (соответствующие 5-шаговой классике <em>Разведка → Сканирование → Получение доступа → Закрепление → Заметание следов и отчёт</em>):</p>' +
            '<ol>' +
            '<li><strong>Planning (ПЕРВЫЙ этап):</strong> определение границ (scope), требований и подписание <strong>Rules of Engagement (RoE)</strong>. Без письменного разрешения пентест незаконен.</li>' +
            '<li><strong>Discovery:</strong> <em>пассивная разведка (footprinting / OSINT)</em> без контакта с целью (сайт, соцсети, утечки в даркнете) и <em>активная разведка</em> (сканирование портов), оставляющая следы в логах.</li>' +
            '<li><strong>Attack:</strong> вход в систему (gain access), повышение привилегий (privilege escalation), горизонтальное перемещение (lateral movement / pivot), закрепление (persistence / backdoor при разрешении в RoE) и зачистка следов (clean up).</li>' +
            '<li><strong>Reporting:</strong> итоговый отчёт со списком уязвимостей, применёнными методами, результатами и рекомендациями по устранению.</li>' +
            '</ol>' +
            '<p>В расширенных киберучениях участвуют четыре команды (23.4.3): <strong>Red Team</strong> (скрытый атакующий), <strong>Blue Team</strong> (защитники), <strong>White Team</strong> (нейтральный судья, знающий governance и compliance — задаёт цели и правила), и <strong>Purple Team</strong> (совместная работа Red и Blue для улучшения защиты).</p>',
          table: {
            captionEn: 'Box Models, Cisco 4 Pentest Phases & Exercise Teams',
            captionRu: 'Модели тестирования, 4 фазы пентеста и команды киберучений',
            headersEn: ['Category', 'Item', 'Key Exam Characteristics'],
            headersRu: ['Категория', 'Элемент', 'Ключевые характеристики для экзамена'],
            rows: [
              ['Knowledge Model', 'Black Box', 'No prior knowledge; cheapest & fastest; regular user/outsider'],
              ['Knowledge Model', 'Gray Box', 'Limited knowledge (partially known environment); balanced cost'],
              ['Knowledge Model', 'White Box', 'Full knowledge; most expensive & comprehensive; emulates insider'],
              ['Phase 1', 'Planning', 'FIRST stage; scope, requirements & signed Rules of Engagement (RoE)'],
              ['Phase 2', 'Discovery', 'Passive footprinting/OSINT (site, social media) + Active port scanning'],
              ['Phase 3', 'Attack', 'Gain access, privilege escalation, lateral movement/pivot, persistence, clean up'],
              ['Phase 4', 'Reporting', 'Vulnerabilities, methods used, impact & remediation recommendations'],
              ['Teams', 'Red / Blue / White / Purple', 'Red attacks / Blue defends / White referees (governance) / Purple collaborates']
            ]
          },
          trap: {
            en: 'Exam Traps: (1) Planning is ALWAYS the first stage of a pentest (never scanning). (2) White Box is the MOST expensive/time-consuming and emulates an insider; Black Box is cheapest. (3) Footprinting is passive recon in the Discovery phase. (4) Cisco Bank Quirk: for negative consequences of a pentest, the exam key states "Permanently damaging system components and causing data loss."',
            ru: 'Ловушки экзамена: (1) Первый этап пентеста — всегда Planning, а не сканирование. (2) White Box — самый дорогой и долгий вариант (инсайдер); Black Box — самый дешёвый. (3) Footprinting относится к фазе Discovery. (4) Особенность ключа Cisco: последствием пентеста названо «Permanently damaging system components and causing data loss».'
          },
          hook: {
            en: 'Memory Hook: Box transparency — Black (opaque, cheap outsider), Gray (frosted), White (clear glass, expensive insider). Phases: P-D-A-R (Plan, Discover, Attack, Report) = legal bank heist. Teams: Football — Red attacks, Blue defends, White is the referee, Red + Blue = Purple.',
            ru: 'Крючок: Прозрачность коробки — чёрная (ничего не видно, дёшево), белая (видно всё, дорого, инсайдер). Фазы P-D-A-R — легальное ограбление банка. Команды: красные атакуют, синие защищаются, белый — судья, фиолетовый = красный + синий.'
          }
        },
        {
          id: 'm23-4',
          num: '23.4',
          titleEn: 'Scan Types, Architectural Choices, 7 Network Tests & TP/FP/TN/FN Matrix',
          titleRu: 'Типы сканирования, 4 архитектурных выбора, 7 сетевых тестов и матрица TP/FP/TN/FN',
          en: '<p>Cisco Module 23 (23.1.2) classifies vulnerability scanners by target into <strong>three categories</strong>—<strong>Network scanners</strong> (probe hosts for open ports, enumerate users/groups, detect known network flaws), <strong>Application scanners</strong> (read source code from the inside <em>without running</em> the app), and <strong>Web application scanners</strong> (test live web apps)—while Lecture 13 expands this to <strong>six assessment domains</strong>: Network, Host, Application, Database, Wireless, and Cloud. Selecting a scanner involves evaluating four metrics: <strong>accuracy, reliability, scalability, and reporting</strong> (software-based or cloud-based).</p>' +
            '<p>Every scanning strategy requires four architectural trade-offs:</p>' +
            '<ul>' +
            '<li><strong>Authenticated (Credentialed) vs. Unauthenticated (Non-credentialed):</strong> Credentialed scans log in using valid usernames/passwords to read exact OS patch levels, registry keys, and software versions—returning far more detail and <strong>fewer false positives and false negatives</strong>. Non-credentialed scans probe externally without login, offering an outsider\'s view with less intrusion.</li>' +
            '<li><strong>External vs. Internal:</strong> External scans map internet-facing exposure; internal scans uncover lateral attack paths, weak internal passwords, and unpatched endpoints behind perimeter firewalls.</li>' +
            '<li><strong>Agent-based vs. Agentless:</strong> Endpoint agents report continuously even for roaming laptops and mobile devices; agentless network scanners leave zero host footprint but miss offline systems.</li>' +
            '<li><strong>Passive vs. Active (Non-intrusive vs. Intrusive):</strong> Passive monitoring listens silently to traffic (safe for fragile OT/ICS, but limited to visible protocols). Active scans send probes: <strong>non-intrusive</strong> scans avoid harm, whereas <strong>intrusive</strong> scans attempt exploitation and <em>may crash production targets</em> (schedule during maintenance windows).</li>' +
            '</ul>' +
            '<p>Cisco 23.2.3 also defines <strong>seven network security tests</strong> (alongside legacy <em>wardialing</em>—dialing phone ranges for modems—and <em>wardriving</em>—driving around hunting Wi-Fi): (1) <strong>Penetration testing</strong> (may include physical access &amp; social engineering), (2) <strong>Network scanning</strong> (pings, listening TCP ports, shares/users/groups), (3) <strong>Vulnerability scanning</strong> (misconfigs, blank/default passwords, DoS targets), (4) <strong>Password cracking</strong> (detects weak passwords), (5) <strong>Log review</strong> (filtering software spotting anomalies in security logs), (6) <strong>Integrity checkers</strong> (file-system/login change detection like Tripwire), and (7) <strong>Virus detection</strong> (antimalware).</p>' +
            '<p>Scanner accuracy is evaluated using the 2×2 confusion matrix: <strong>True Positive (TP)</strong> (real flaw reported), <strong>True Negative (TN)</strong> (clean system cleared), <strong>False Positive (FP)</strong> (false alarm on non-existent flaw), and <strong>False Negative (FN)</strong> (missed real vulnerability—<em>most dangerous</em> because the flaw stays exposed).</p>',
          ru: '<p>Модуль 23 (23.1.2) делит сканеры на <strong>три категории</strong>: <strong>Network</strong> (открытые порты, пользователи/группы, известные сетевые уязвимости), <strong>Application</strong> (читают исходный код изнутри <em>без запуска</em> приложения) и <strong>Web application</strong> (проверяют веб-приложения). В лекции 13 добавлены <strong>шесть типов оценок</strong>: сетевая, хостовая, приложений, БД, беспроводная и облачная. При выборе сканера оценивают 4 критерия: <strong>accuracy, reliability, scalability, reporting</strong> (software-based или cloud-based).</p>' +
            '<p>Стратегия сканирования строится на четырёх выборах:</p>' +
            '<ul>' +
            '<li><strong>Авторизованное (Credentialed) против Неавторизованного (Non-credentialed):</strong> credentialed-скан входит с логином и паролем, видит реальные версии ПО и патчи, поэтому даёт <strong>меньше false positives и false negatives</strong>. Non-credentialed показывает взгляд постороннего снаружи.</li>' +
            '<li><strong>Внешнее (External) против Внутреннего (Internal):</strong> внешнее оценивает периметр из интернета; внутреннее ищет пути горизонтального перемещения внутри сети.</li>' +
            '<li><strong>Агентское (Agent-based) против Безагентского (Agentless):</strong> агенты видят даже удалённые ноутбуки и смартфоны; безагентское не нагружает хосты, но не видит офлайн-устройства.</li>' +
            '<li><strong>Пассивное против Активного (Non-intrusive против Intrusive):</strong> пассивное слушает трафик без вмешательства (безопасно для OT/ICS); активное бывает <strong>non-intrusive</strong> (безопасным) и <strong>intrusive</strong> (пытается эксплуатировать уязвимость и <em>может уронить сервер</em> — запускают в окно обслуживания).</li>' +
            '</ul>' +
            '<p>В разделе 23.2.3 перечислены <strong>семь сетевых тестов</strong> (плюс устаревшие <em>wardialing</em> — обзвон модемов и <em>wardriving</em> — поиск Wi-Fi с машины): (1) <strong>Penetration testing</strong> (включая физическое проникновение и социнженерию), (2) <strong>Network scanning</strong>, (3) <strong>Vulnerability scanning</strong> (ошибки настройки, пустые/стандартные пароли, цели DoS), (4) <strong>Password cracking</strong> (слабые пароли), (5) <strong>Log review</strong> (поиск аномалий в логах), (6) <strong>Integrity checkers</strong> (изменения файлов, например Tripwire) и (7) <strong>Virus detection</strong>.</p>' +
            '<p>Матрица точности: <strong>TP</strong> (нашёл реальную уязвимость), <strong>TN</strong> (чистая система без тревоги), <strong>FP</strong> (ложная тревога), <strong>FN</strong> (пропустил реальную дыру — <em>самый опасный исход</em>).</p>',
          table: {
            captionEn: 'Four Scan Choices & Scanner Accuracy Matrix (TP / FP / TN / FN)',
            captionRu: 'Четыре выбора сканирования и матрица точности (TP / FP / TN / FN)',
            headersEn: ['Scan Axis / Outcome', 'Option A / Condition', 'Option B / Result'],
            headersRu: ['Ось выбора / Исход', 'Вариант А / Реальность', 'Вариант Б / Отчёт сканера'],
            rows: [
              ['Auth Axis', 'Credentialed: logs in, inspects OS/patches -> fewer FP & FN', 'Non-credentialed: external outsider view, relies on banners'],
              ['Vantage Axis', 'External: internet-facing perimeter exposure', 'Internal: internal lateral movement & workstation flaws'],
              ['Deployment Axis', 'Agent-based: tracks roaming laptops/mobile endpoints', 'Agentless: zero host footprint, misses offline systems'],
              ['Impact Axis', 'Passive / Non-intrusive: safe for prod & OT/ICS', 'Active / Intrusive: tries exploit, MAY CRASH target'],
              ['True Positive (TP)', 'Vulnerability EXISTS', 'Scanner REPORTS vulnerability (accurate detection)'],
              ['False Negative (FN)', 'Vulnerability EXISTS', 'Scanner reports NOTHING (WORST: missed real flaw!)'],
              ['False Positive (FP)', 'No vulnerability', 'Scanner REPORTS vulnerability (false alarm wastes time)'],
              ['True Negative (TN)', 'No vulnerability', 'Scanner reports NOTHING (clean system)']
            ]
          },
          trap: {
            en: 'Exam Traps: (1) Fewer false positives AND false negatives come from CREDENTIALED scans (NOT intrusive scans). (2) Cisco\'s "application scanner" reads source code WITHOUT running the app. (3) "Blank/default passwords, misconfigs, DoS targets" -> vulnerability scanning; "weak passwords" -> password cracking; "file changes" -> integrity checker.',
            ru: 'Ловушки экзамена: (1) Меньше FP и FN даёт CREDENTIALED-скан (а не intrusive). (2) В терминологии Cisco «application scanner» читает исходный код БЕЗ запуска. (3) «Пустые/стандартные пароли, ошибки настройки, цели DoS» -> vulnerability scanning; «слабые пароли» -> password cracking; «изменения файлов» -> integrity checker.'
          },
          hook: {
            en: 'Memory Hook: House inspection — Non-credentialed = peeking through windows from the street; Credentialed = handed the keys; Intrusive = prying every door with a crowbar. 7 tests = P-S-V-P-L-I-V (Pen, Scan, Vuln, Password, Log, Integrity, Virus).',
            ru: 'Крючок: Осмотр дома — non-credentialed (смотреть в окна с улицы), credentialed (дали ключи), intrusive (проверять двери ломом). 7 тестов: П-С-У-П-Л-Ц-В (Пентест, Скан сети, Уязвимости, Пароли, Логи, Целостность, Вирусы).'
          }
        },
        {
          id: 'm23-5',
          num: '23.5',
          titleEn: 'Application, Container, Cloud & Mobile Security Testing (SAST, DAST, SCA, IAST, CSPM)',
          titleRu: 'Тестирование кода, контейнеров, облака и мобильных приложений (SAST, DAST, SCA, IAST, CSPM)',
          en: '<p>Modern DevSecOps pipelines and mobile/cloud ecosystems (Lecture 13, Lecture 6, Lecture 7) extend traditional network scanning with specialized application and platform testing methods:</p>' +
            '<ul>' +
            '<li><strong>SAST (Static Application Security Testing):</strong> White-box inspection of source code, bytecode, or binaries <em>without executing the application</em> (matching Cisco M23\'s "application scanner"). Catches SQLi sinks, XSS, buffer overflows, and hardcoded secrets early in CI/CD (e.g., <code>Semgrep</code>, <code>SonarQube</code>, <code>CodeQL</code>).</li>' +
            '<li><strong>DAST (Dynamic Application Security Testing):</strong> Black-box testing of a <em>running</em> web application or API from the outside by sending crafted HTTP requests (matching Cisco\'s "web application scanner"). Uncovers runtime auth bypasses, SQL/NoSQL injection, CSRF, and broken access control (e.g., <strong>OWASP ZAP, Burp Suite, sqlmap, Nikto</strong>).</li>' +
            '<li><strong>IAST (Interactive Application Security Testing):</strong> Hybrid instrumentation running <em>inside</em> the application runtime (via an agent/sensor) during functional or DAST tests—combining live HTTP inputs with exact source-code line tracing to minimize false positives.</li>' +
            '<li><strong>SCA (Software Composition Analysis):</strong> Scans open-source dependencies (<code>package.json</code>, <code>pom.xml</code>, <code>requirements.txt</code>) and container images/SBOMs for known third-party CVEs and risky licenses—vital after supply-chain incidents like <code>XZ Utils</code> and <code>npm</code> hijacks (e.g., <strong>Trivy, GitHub Dependabot</strong>).</li>' +
            '<li><strong>CSPM (Cloud Security Posture Management):</strong> Audits cloud control-plane APIs (AWS, Azure, GCP) for public storage buckets, unencrypted volumes, missing MFA, and overly permissive IAM policies (e.g., <strong>Prowler, ScoutSuite</strong>).</li>' +
            '<li><strong>Mobile &amp; Database Security Testing (L06 &amp; L07):</strong> Mobile pentesting combines static/dynamic tools—<strong>MobSF</strong> (automated APK/IPA analyzer), <strong>Frida</strong> (runtime hooking/instrumentation), and <strong>Drozer</strong> (Android IPC/intent/exported component auditing)—alongside forensic <strong>Cellebrite</strong> (Logical vs. Physical extraction). Database defense/testing uses <strong>sqlmap</strong> alongside DAM/auditing platforms (<strong>IBM Guardium, Imperva, Oracle Data Safe</strong>).</li>' +
            '</ul>',
          ru: '<p>Современный DevSecOps, а также мобильная и облачная среды (лекции 13, 6 и 7) дополняют сетевые сканы специализированными методиками тестирования:</p>' +
            '<ul>' +
            '<li><strong>SAST (Static Application Security Testing):</strong> анализ исходного кода или бинарников по методу white-box <em>без запуска программы</em> (в Cisco соответствует «application scanner»). Находит инъекции и захардкоженные пароли на раннем этапе SDLC (<code>Semgrep</code>, <code>SonarQube</code>, <code>CodeQL</code>).</li>' +
            '<li><strong>DAST (Dynamic Application Security Testing):</strong> тестирование <em>работающего</em> веб-приложения или API снаружи (black-box) через вредоносные HTTP-запросы («web application scanner» в Cisco). Выявляет SQLi, XSS, ошибки сессий и контроля доступа (<strong>OWASP ZAP, Burp Suite, sqlmap, Nikto</strong>).</li>' +
            '<li><strong>IAST (Interactive Application Security Testing):</strong> интерактивный анализ с агентом <em>внутри</em> запущенного приложения во время тестов — соединяет трассировку кода и реальные запросы, резко снижая число ложных срабатываний.</li>' +
            '<li><strong>SCA (Software Composition Analysis):</strong> проверка сторонних библиотек, манифестов зависимостей и контейнерных образов на известные CVE (n-day) и лицензионные риски (<strong>Trivy, GitHub Dependabot</strong>).</li>' +
            '<li><strong>CSPM (Cloud Security Posture Management):</strong> аудит облачных конфигураций AWS/Azure/GCP: открытые S3-бакеты, избыточные права IAM, отсутствие шифрования и MFA (<strong>Prowler, ScoutSuite</strong>).</li>' +
            '<li><strong>Мобильное и БД-тестирование (L06, L07):</strong> мобильный пентест опирается на <strong>MobSF</strong> (статический и динамический разбор APK/IPA), <strong>Frida</strong> (перехват вызовов в реальном времени) и <strong>Drozer</strong> (аудит Android IPC/intents), а в криминалистике — <strong>Cellebrite</strong> (логическое vs физическое извлечение). Базы данных проверяют через <strong>sqlmap</strong> и защищают средствами DAM (<strong>IBM Guardium, Imperva, Oracle Data Safe</strong>).</li>' +
            '</ul>',
          table: {
            captionEn: 'SAST vs. DAST vs. IAST vs. SCA vs. CSPM vs. Mobile Testing',
            captionRu: 'Сравнение SAST, DAST, IAST, SCA, CSPM и мобильного тестирования',
            headersEn: ['Method', 'Target & Execution Mode', 'Strengths / Findings', 'Representative Tools'],
            headersRu: ['Метод', 'Объект и режим запуска', 'Сильные стороны / Находки', 'Инструменты'],
            rows: [
              ['SAST', 'Source code / bytecode (NOT running)', 'Finds code flaws & hardcoded secrets early in SDLC', 'SonarQube, Semgrep, CodeQL'],
              ['DAST', 'Running web app / API (black-box)', 'Finds runtime SQLi, XSS, auth & config flaws', 'OWASP ZAP, Burp Suite, sqlmap, Nikto'],
              ['IAST', 'Running app with internal sensor', 'Pinpoints exact vulnerable line + minimal FPs', 'Contrast, Seeker'],
              ['SCA', 'OSS dependencies & container images', 'Detects vulnerable 3rd-party libraries (CVEs)', 'Trivy, Dependabot, Snyk'],
              ['CSPM', 'Cloud control-plane APIs & IAM', 'Finds public buckets, open SG ports, root no MFA', 'Prowler, ScoutSuite'],
              ['Mobile Pentest', 'Android APK / iOS IPA & runtime', 'Insecure storage, exported intents, SSL pinning bypass', 'MobSF, Frida, Drozer']
            ]
          },
          trap: {
            en: 'Exam Trap: SAST reads code WITHOUT running it (Cisco: "application scanner"); DAST attacks a RUNNING web app externally (Cisco: "web application scanner"); SCA checks THIRD-PARTY dependencies and containers—not custom code logic.',
            ru: 'Ловушка экзамена: SAST читает код БЕЗ запуска (в Cisco — «application scanner»); DAST тестирует РАБОТАЮЩЕЕ приложение снаружи («web application scanner»); SCA проверяет СТОРОННИЕ библиотеки и контейнеры, а не логику вашего кода.'
          },
          hook: {
            en: 'Memory Hook: SAST = Blueprint inspector (code at rest); DAST = Mystery shopper attacking the open store (running app); IAST = Store employee watching the shopper from inside; SCA = Checking if supplier bricks contain asbestos (dependencies).',
            ru: 'Крючок: SAST — проверка чертежей до стройки; DAST — тайный покупатель атакует открытый магазин; IAST — датчик внутри работающего магазина; SCA — проверка чужих кирпичей/библиотек на брак.'
          }
        },
        {
          id: 'm23-6',
          num: '23.6',
          titleEn: 'Packet Analyzers (Sniffing) & Built-in CLI Diagnostic Utilities',
          titleRu: 'Анализаторы пакетов (Sniffing) и встроенные консольные утилиты диагностики',
          en: '<p>A <strong>packet analyzer (packet sniffer)</strong> (23.4.5–23.4.6) intercepts and logs network traffic for both legitimate diagnostics and malicious eavesdropping. Cisco defines <strong>five legitimate functions</strong> of packet analyzers: (1) network problem analysis, (2) detection of intrusion attempts, (3) isolation of exploited systems, (4) traffic logging, and (5) detection of network misuse.</p>' +
            '<p><strong>Sniffing</strong> acts like electronic eavesdropping—examining all frames/packets passing through a Network Interface Card (NIC) even when not addressed to that host (promiscuous mode). Sniffers can capture all traffic or filter for a specific protocol, service, or string (such as a plaintext login or password), and active sniffers can even modify packets in transit. Defending internal networks against unauthorized sniffers relies on <strong>physical security</strong> (preventing rogue hardware/plug-ins) and <strong>encryption</strong> (TLS/IPsec). Key sniffing tools in Cisco M23: <strong>Wireshark</strong> (GUI analyzer), <strong>tcpdump</strong> (CLI capture—printed as "PCPdump" on an older slide), <strong>Ettercap</strong> (LAN MitM attacks), <strong>Kismet</strong> (wireless discovery/sniffing), <strong>ngrep</strong> (grep-style string search inside packets), <strong>ntop</strong> (traffic statistics), and <strong>EtherApe</strong> (graphical traffic map).</p>' +
            '<p>Module 23 (23.1.3) also specifies <strong>ten foundational CLI utilities</strong> (seven built-in OS diagnostics + three auditing/scanning tools):</p>' +
            '<ul>' +
            '<li><strong><code>ipconfig</code> (Mac/Linux: <code>ifconfig</code> / <code>ip a</code>):</strong> Displays TCP/IP interface settings (IP address, subnet mask, default gateway, DNS, MAC).</li>' +
            '<li><strong><code>ping</code>:</strong> Sends ICMP Echo Requests to test host reachability and round-trip route.</li>' +
            '<li><strong><code>arp</code>:</strong> Displays/modifies the IP-to-MAC resolution cache; fast way to find a local device\'s MAC address.</li>' +
            '<li><strong><code>tracert</code> (Mac/Linux: <code>traceroute</code>):</strong> Traces the hop-by-hop path to a destination to pinpoint where packets stall.</li>' +
            '<li><strong><code>nslookup</code> (Mac/Linux: <code>dig</code>):</strong> Queries DNS servers to resolve records and troubleshoot DNS issues.</li>' +
            '<li><strong><code>netstat</code>:</strong> Lists <strong>listening ports and active TCP/UDP connections on the local computer</strong>.</li>' +
            '<li><strong><code>nbtstat</code> (Windows only):</strong> Troubleshoots NetBIOS over TCP/IP name resolution issues.</li>' +
            '<li><strong><code>nmap</code>, <code>netcat</code> (<code>nc</code>), and <code>hping</code> (<code>hping3</code>):</strong> The auditing trio—host/OS/service mapping (<code>nmap</code>), TCP/UDP reading/writing, port scanning, <strong>banner grabbing</strong> &amp; file copying (<code>nc</code>), and custom packet assembly for port scans, path discovery, <strong>OS fingerprinting</strong>, and <strong>firewall testing</strong> (<code>hping</code>).</li>' +
            '</ul>',
          ru: '<p><strong>Анализатор пакетов (packet sniffer)</strong> (23.4.5–23.4.6) перехватывает и записывает сетевой трафик как для диагностики, так и для скрытого перехвата данных. Cisco выделяет <strong>пять функций</strong>: (1) анализ проблем сети, (2) обнаружение попыток вторжения, (3) изоляция скомпрометированных систем, (4) логирование трафика и (5) выявление злоупотреблений сетью.</p>' +
            '<p><strong>Sniffing</strong> — «подслушивание» всего трафика, проходящего через сетевую карту (NIC), даже не адресованного данному узлу. Можно перехватывать весь поток или искать конкретный протокол, сервис или строку (логин, пароль), а некоторые снифферы способны изменять трафик на лету. Защита от чужих снифферов — <strong>физическая безопасность</strong> (не пустить устройство в сеть) и <strong>шифрование</strong>. Семь инструментов курса: <strong>Wireshark</strong> (GUI), <strong>tcpdump</strong> (CLI; на слайде опечатка «PCPdump»), <strong>Ettercap</strong> (MitM в локальной сети), <strong>Kismet</strong> (Wi-Fi), <strong>ngrep</strong> (поиск строк в пакетах как grep), <strong>ntop</strong> (статистика трафика) и <strong>EtherApe</strong> (графическая карта потоков).</p>' +
            '<p>Раздел 23.1.3 охватывает <strong>десять консольных утилит</strong> (7 встроенных диагностических + 3 для аудита):</p>' +
            '<ul>' +
            '<li><strong><code>ipconfig</code> (Mac/Linux: <code>ifconfig</code> / <code>ip a</code>):</strong> параметры TCP/IP (IP, маска, шлюз, DNS, MAC).</li>' +
            '<li><strong><code>ping</code>:</strong> ICMP-проверка доступности узла.</li>' +
            '<li><strong><code>arp</code>:</strong> таблица соответствия IP ↔ MAC в локальном сегменте.</li>' +
            '<li><strong><code>tracert</code> (Mac/Linux: <code>traceroute</code>):</strong> трассировка маршрута по хопам.</li>' +
            '<li><strong><code>nslookup</code> (Mac/Linux: <code>dig</code>):</strong> запросы и диагностика DNS.</li>' +
            '<li><strong><code>netstat</code>:</strong> <strong>открытые (слушающие) порты и активные соединения локального ПК</strong>.</li>' +
            '<li><strong><code>nbtstat</code> (только Windows):</strong> диагностика разрешения имён NetBIOS.</li>' +
            '<li><strong><code>nmap</code>, <code>netcat</code> (<code>nc</code>), <code>hping</code> (<code>hping3</code>):</strong> тройка аудита — карта сети, порты и ОС (<code>nmap</code>), чтение/запись TCP/UDP, <strong>banner grabbing</strong> и копирование файлов (<code>nc</code>), а также сборка пакетов, path discovery, <strong>OS fingerprinting</strong> и <strong>тестирование файрвола</strong> (<code>hping</code>).</li>' +
            '</ul>',
          table: {
            captionEn: 'Built-in Diagnostic Utilities & Packet Sniffing Tools',
            captionRu: 'Встроенные CLI-утилиты и анализаторы пакетов (снифферы)',
            headersEn: ['Tool (Win / Linux)', 'Category', 'Exact Purpose & Exam Cue'],
            headersRu: ['Утилита (Win / Linux)', 'Категория', 'Точное назначение и подсказка'],
            rows: [
              ['ipconfig / ifconfig', 'OS Diagnostic', 'Shows IP, subnet mask, gateway, DNS & MAC'],
              ['ping / arp', 'OS Diagnostic', 'ICMP reachability test / IP-to-MAC table'],
              ['tracert / traceroute', 'OS Diagnostic', 'Traces hop-by-hop route to find drops'],
              ['nslookup / dig', 'OS Diagnostic', 'Queries DNS servers & troubleshoots DNS'],
              ['netstat / nbtstat', 'OS Diagnostic', 'Local listening ports & active sockets / Windows NetBIOS'],
              ['netcat (nc) / hping3', 'Audit CLI', 'Banner grabbing & file copy (nc) / Packet crafting & firewall test (hping)'],
              ['Wireshark / tcpdump', 'Packet Sniffer', 'GUI deep packet inspector / CLI packet capture'],
              ['Ettercap / Kismet', 'Packet Sniffer', 'LAN MitM interception / Wireless network sniffer'],
              ['ngrep / ntop / EtherApe', 'Packet Sniffer', 'String grep in packets / Traffic stats / Visual traffic map']
            ]
          },
          code: {
            label: 'Diagnostic, Sniffing & Banner-Grabbing CLI Reference',
            content: 'ipconfig /all                    # Windows adapter TCP/IP details (Linux: ip a / ifconfig)\n' +
                     'netstat -ano                     # Local listening ports, active connections & PIDs\n' +
                     'arp -a                           # View local IP-to-MAC ARP table\n' +
                     'nslookup example.com             # Linux: dig example.com\n' +
                     'nc -nv 192.168.1.10 22           # Netcat banner grabbing on SSH port 22\n' +
                     'hping3 -S -p 80 -c 3 192.168.1.10  # Send 3 SYN packets to test firewall port 80\n' +
                     'tcpdump -i eth0 -w capture.pcap port 443  # Capture HTTPS packets to PCAP'
          },
          trap: {
            en: 'Exam Traps: "Check listening ports on THIS computer" -> netstat (NOT nmap—nmap scans remote hosts). "Banner grabbing or file copying" -> netcat. "Firewall testing, OS fingerprinting, path discovery" -> hping. Defending against internal sniffers -> physical security + encryption.',
            ru: 'Ловушки экзамена: «Какие порты слушает ЭТОТ компьютер» -> netstat (НЕ nmap — nmap сканирует чужие хосты по сети). «Banner grabbing и передача файлов» -> netcat. «Тест файрвола, OS fingerprinting, path discovery» -> hping. Защита от чужих снифферов в локалке -> физическая безопасность и шифрование.'
          },
          hook: {
            en: 'Memory Hook: "Who am I & where am I going" = ipconfig, ping, arp, tracert, nslookup, netstat, nbtstat. Hacker trio N-N-H: Nmap (map), Netcat (Swiss army knife/banners), hping (packet crafter). Sniffer = stethoscope (doctor heals, spy eavesdrops).',
            ru: 'Крючок: «Кто я и куда иду» (ipconfig, ping, arp, tracert, nslookup, netstat, nbtstat) + тройка N-N-H: Nmap (карта), Netcat (швейцарский нож), hping (конструктор пакетов). Сниффер — стетоскоп: врач лечит, шпион подслушивает.'
          }
        },
        {
          id: 'm23-7',
          num: '23.7',
          titleEn: 'Complete Network, Vulnerability, Web, Cloud & Password Testing Toolkit',
          titleRu: 'Полный инструментарий тестирования: сеть, уязвимости, веб, облако и пароли',
          en: '<p>Cisco Module 23 (23.3.1) highlights <strong>eight classic network testing tools</strong>—demonstrating each tool category—while Lectures 6, 7, and 13 integrate modern open-source and enterprise scanners used by practitioners today:</p>' +
            '<ul>' +
            '<li><strong>Port &amp; Network Scanners:</strong> <strong>Nmap / Zenmap</strong> (host discovery, classic/stealth TCP &amp; UDP scans, service version &amp; remote OS identification; Zenmap is the GUI) and <strong>SuperScan</strong> (Windows-only port scanner with whois, ping, traceroute requiring administrator rights).</li>' +
            '<li><strong>Vulnerability Scanners:</strong> <strong>Nessus</strong> (remote access, misconfigs, TCP/IP DoS checks), <strong>OpenVAS (Greenbone)</strong> (open-source full-featured vulnerability scanner), <strong>Qualys</strong> (cloud-based VM/compliance platform), <strong>GFI LANguard</strong>, <strong>Retina</strong>, and <strong>Core Impact</strong>.</li>' +
            '<li><strong>Web &amp; Database Testing:</strong> <strong>OWASP ZAP</strong> &amp; <strong>Burp Suite</strong> (intercepting HTTP proxies and DAST scanners for SQLi/XSS/auth flaws), <strong>Nikto</strong> (open-source web server misconfiguration &amp; outdated CGI/header scanner), and <strong>sqlmap</strong> (automated SQL injection detection &amp; exploitation).</li>' +
            '<li><strong>Exploitation &amp; Password Auditing:</strong> <strong>Metasploit Framework</strong> (vulnerability database, pentest exploitation, and <em>IDS signature development</em>) and password auditors <strong>L0phtCrack</strong> (note zero in "L0pht"), <strong>John the Ripper</strong>, <strong>Hashcat</strong> (GPU hash cracking), and <strong>THC Hydra</strong> (online brute-forcing).</li>' +
            '<li><strong>Integrity, Containers, Cloud &amp; Wireless:</strong> <strong>Tripwire</strong> (validates IT configurations against internal policies, compliance standards &amp; best practices; file integrity monitoring), <strong>Trivy &amp; Dependabot</strong> (SCA for containers &amp; dependencies), <strong>Prowler &amp; ScoutSuite</strong> (AWS/Azure/GCP CSPM auditing), and <strong>Aircrack-ng</strong> (Wi-Fi WEP/WPA/WPA2 auditing suite, alongside <code>airodump-ng</code> from L04).</li>' +
            '</ul>',
          ru: '<p>Раздел 23.3.1 называет <strong>восемь базовых инструментов</strong>, иллюстрирующих основные классы ПО, а лекции 6, 7 и 13 дополняют их современным стеком пентестера и DevSecOps-инженера:</p>' +
            '<ul>' +
            '<li><strong>Сканеры сети и портов:</strong> <strong>Nmap / Zenmap</strong> (поиск хостов, классические и stealth-сканы TCP/UDP, версии сервисов и ОС; Zenmap — графическая оболочка) и <strong>SuperScan</strong> (Windows-сканер портов с whois, ping, traceroute, требующий прав администратора).</li>' +
            '<li><strong>Сканеры уязвимостей:</strong> <strong>Nessus</strong> (удалённый доступ, ошибки настроек, DoS на стек TCP/IP), <strong>OpenVAS (Greenbone)</strong> (open-source сканер), <strong>Qualys</strong> (облачная платформа VM), <strong>GFI LANguard</strong>, <strong>Retina</strong> и <strong>Core Impact</strong>.</li>' +
            '<li><strong>Веб-приложения и БД:</strong> <strong>OWASP ZAP</strong> и <strong>Burp Suite</strong> (перехватывающие HTTP-прокси и DAST-сканеры), <strong>Nikto</strong> (сканер устаревшего ПО и ошибок веб-сервера) и <strong>sqlmap</strong> (автоматическая проверка и эксплуатация SQL-инъекций).</li>' +
            '<li><strong>Эксплуатация и аудит паролей:</strong> <strong>Metasploit</strong> (информация об уязвимостях, пентест и <em>разработка сигнатур IDS</em>), а также утилиты аудита паролей <strong>L0phtCrack</strong> (пишется с нулём), <strong>John the Ripper</strong>, <strong>Hashcat</strong> и <strong>THC Hydra</strong>.</li>' +
            '<li><strong>Целостность, контейнеры, облако и Wi-Fi:</strong> <strong>Tripwire</strong> (сверка конфигураций с политиками и стандартами compliance), <strong>Trivy и Dependabot</strong> (SCA для контейнеров и библиотек), <strong>Prowler и ScoutSuite</strong> (облачный аудит CSPM) и <strong>Aircrack-ng</strong> (аудит беспроводных сетей).</li>' +
            '</ul>',
          table: {
            captionEn: 'Complete Security Testing & Auditing Toolkit Reference',
            captionRu: 'Сводный справочник инструментов тестирования безопасности',
            headersEn: ['Tool', 'Domain / Category', 'Key Capabilities & Exam Notes'],
            headersRu: ['Инструмент', 'Категория', 'Ключевые возможности и заметки'],
            rows: [
              ['Nmap / Zenmap', 'Port / Network Scanner', 'Host discovery, TCP/UDP & stealth scans, -sV versions, -O OS ID'],
              ['SuperScan', 'Windows Port Scanner', 'TCP/UDP ports + whois/ping/traceroute; needs Windows admin rights'],
              ['OpenVAS / Nessus / Qualys / GFI LANguard', 'Vulnerability Scanners', 'Unauthenticated & credentialed CVE/patch/misconfig audits'],
              ['Tripwire', 'Config & Integrity (FIM)', 'Validates IT configs against policies, compliance & best practices'],
              ['L0phtCrack / Hashcat / John / Hydra', 'Password Auditing', 'Audits & recovers weak password hashes (offline) or logins (online)'],
              ['Metasploit', 'Exploitation Framework', 'Exploits vulnerabilities in pentests & aids IDS signature development'],
              ['OWASP ZAP / Burp Suite / Nikto / sqlmap', 'Web & DB Testing (DAST)', 'HTTP intercepting proxies, web server flaws, automated SQLi testing'],
              ['Trivy / Dependabot', 'SCA / Container Scan', 'Finds vulnerable OSS packages & container image CVEs'],
              ['Prowler / ScoutSuite', 'Cloud Posture (CSPM)', 'Audits AWS/Azure/GCP IAM, S3, logging & CIS benchmarks'],
              ['Aircrack-ng / Kismet', 'Wireless Auditing', 'Captures 802.11 handshakes, detects hidden SSIDs & tests WPA keys']
            ]
          },
          code: {
            label: 'Complete Testing CLI Reference (Network, Vuln, Web, Container, Cloud, Wireless)',
            content: '# 1. Network Discovery & Service/OS Fingerprinting (Nmap)\n' +
                     'nmap -sn 10.0.0.0/24                 # Ping sweep for live hosts\n' +
                     'nmap -sS -sV -O -p- 10.0.0.15        # SYN stealth scan, all ports, versions, OS\n' +
                     'nmap -D RND:5 10.0.0.15              # Decoy scan mixing real IP with 5 decoys\n\n' +
                     '# 2. Web, SQLi & Vulnerability Auditing\n' +
                     'nikto -h https://target.local        # Web server misconfig & outdated software scan\n' +
                     'zap-cli quick-scan https://target.local  # OWASP ZAP automated DAST scan\n' +
                     'sqlmap -u "https://target.local/item?id=1" --batch --dbs  # Automated SQLi audit\n' +
                     'gvm-cli socket --xml "<get_tasks/>"  # OpenVAS / Greenbone task automation\n\n' +
                     '# 3. Containers, Cloud (CSPM) & Wireless\n' +
                     'trivy image myapp:1.0 --severity HIGH,CRITICAL  # Container/SCA CVE scan\n' +
                     'prowler aws -c cis_level1_aws        # Cloud CIS posture check\n' +
                     'aircrack-ng -w wordlist.txt capture-01.cap      # Audit WPA2-PSK handshake strength'
          },
          trap: {
            en: 'Exam Traps: Password auditing/recovery -> L0phtCrack (with a zero). Configuration & compliance validation -> Tripwire. Developing IDS signatures + pentesting -> Metasploit. Windows port scanner needing admin rights -> SuperScan.',
            ru: 'Ловушки экзамена: аудит и восстановление паролей -> L0phtCrack (с нулём). Проверка конфигураций и соответствия политикам -> Tripwire. Пентест и разработка сигнатур IDS -> Metasploit. Windows-сканер портов, требующий прав администратора -> SuperScan.'
          },
          hook: {
            en: 'Memory Hook: Nmap = Network map; Tripwire = tripwire for config tampering; L0phtCrack = cracks passwords; Metasploit = exploit kit + IDS signatures; SuperScan = Windows admin port tool; Trivy = Container/SCA; Prowler = Cloud prowl.',
            ru: 'Крючок: Nmap — карта, Tripwire — растяжка на изменение конфигов, L0phtCrack — взлом паролей, Metasploit — эксплойты и сигнатуры IDS, SuperScan — порты под Windows, Trivy — контейнеры, Prowler — облако.'
          }
        },
        {
          id: 'm23-8',
          num: '23.8',
          titleEn: 'Security Automation (SIEM, SOAR, UEBA) & Secure Network Admin (FCAPS)',
          titleRu: 'Автоматизация (SIEM, SOAR, UEBA) и администрирование защищённой сети (FCAPS)',
          en: '<p>Enterprise monitoring ties testing outputs to centralized visibility and automated response (23.1.4, 23.1.5, 23.3.4 &amp; Lecture 5):</p>' +
            '<ul>' +
            '<li><strong>SIEM (Security Information and Event Management):</strong> Evolved from combining <strong>SIM</strong> (long-term log storage/reporting) and <strong>SEM</strong> (real-time event monitoring). It uses log collectors to aggregate logs from security devices, network gear, servers, and apps; reduces event noise; detects norm deviations; alerts analysts; and can instruct controls to halt attacks. Module 23 defines <strong>four SIEM goals</strong>: (1) identify internal and external threats, (2) monitor activity and resource usage, (3) conduct compliance reporting for audits, and (4) <strong>support</strong> incident response. Module 23.3.4 defines <strong>four SIEM functions</strong>: <strong>Correlation</strong> (linking logs across disparate systems), <strong>Aggregation</strong> (consolidating duplicate records), <strong>Forensic analysis</strong> (enterprise-wide log search), and <strong>Retention</strong> (real-time &amp; long-term summaries). SIEM enriches events with <strong>User</strong> (name, auth status, location, group, quarantine), <strong>Device</strong> (vendor, model, OS, MAC, connection), and <strong>Posture</strong> (policy compliance, AV version, OS patches, MDM) context; advanced SIEMs include <strong>UEBA (User and Entity Behavior Analytics)</strong>. Deployed as software, paired with <strong>Cisco ISE</strong>, or as a managed service—cost-effective only with <strong>millions of events per day</strong>.</li>' +
            '<li><strong>SOAR (Security Orchestration, Automation, and Response):</strong> Collects threat intelligence from multiple sources and <strong>responds automatically to low-level security events without human intervention</strong> via playbooks (can integrate directly into a SIEM). Cisco defines <strong>three SOAR capabilities</strong>: (1) threat and vulnerability management, (2) <strong>security incident response</strong>, and (3) <strong>security operations automation</strong>.</li>' +
            '<li><strong>Secure Network Administration (Lecture 5):</strong> Built on the ISO <strong>FCAPS</strong> model (<strong>F</strong>ault/Failure, <strong>C</strong>onfiguration, <strong>A</strong>ccounting, <strong>P</strong>erformance, <strong>S</strong>ecurity) and SNMP-based Network Management Platforms (NMPs). Defenses include automated <strong>TCP RESET</strong> active response to terminate malicious sessions, configuration/security auditing <strong>at least once a month</strong>, and addressing four device monitoring challenges (agent overhead, encrypted/blind traffic, alert overload, and clock drift).</li>' +
            '</ul>',
          ru: '<p>Корпоративный мониторинг объединяет результаты тестирования с централизованным сбором логов и автоматизацией (23.1.4, 23.1.5, 23.3.4 и лекция 5):</p>' +
            '<ul>' +
            '<li><strong>SIEM (Security Information and Event Management):</strong> возник из слияния <strong>SIM</strong> и <strong>SEM</strong>. Через log collectors собирает логи устройств, серверов и приложений, снижает объём шума, выявляет отклонения, поднимает алерты и может давать команды другим средствам защиты. <strong>Четыре цели SIEM</strong>: (1) выявление внутренних и внешних угроз, (2) мониторинг активности и ресурсов, (3) отчёты о соответствии (compliance) для аудитов, (4) <strong>поддержка</strong> реагирования на инциденты. <strong>Четыре функции в M23 (23.3.4)</strong>: <strong>Correlation</strong> (связывание событий из разных систем), <strong>Aggregation</strong> (объединение дублей), <strong>Forensic analysis</strong> (поиск по логам всей компании) и <strong>Retention</strong> (реальное время и долгосрочные сводки). SIEM даёт контекст о <strong>пользователе</strong> (имя, аутентификация, группа, карантин), <strong>устройстве</strong> (модель, ОС, MAC) и <strong>posture</strong> (патчи, антивирус, MDM); продвинутые SIEM включают <strong>UEBA</strong>. Окупается только при <strong>миллионах событий в день</strong> (внедряется как ПО, вместе с <strong>Cisco ISE</strong> или как managed service).</li>' +
            '<li><strong>SOAR (Security Orchestration, Automation, and Response):</strong> собирает данные об угрозах из разных источников и <strong>сам реагирует на мелкие инциденты без человека</strong> по плейбукам (может встраиваться в SIEM). <strong>Три возможности SOAR</strong>: (1) управление угрозами и уязвимостями, (2) <strong>реагирование на инциденты</strong> и (3) <strong>автоматизация операций ИБ</strong>.</li>' +
            '<li><strong>Администрирование защищённой сети (лекция 5):</strong> опирается на модель ISO <strong>FCAPS</strong> (<strong>F</strong>ault — сбои, <strong>C</strong>onfiguration — конфигурация, <strong>A</strong>ccounting — учёт, <strong>P</strong>erformance — производительность, <strong>S</strong>ecurity — безопасность) и SNMP. Включает активный сброс вредоносных сессий через <strong>TCP RESET</strong>, регулярный аудит <strong>не реже раза в месяц</strong> и учёт 4 проблем мониторинга (нагрузка агентов, шифрованный трафик, перегрузка алертами, рассинхронизация времени).</li>' +
            '</ul>',
          table: {
            captionEn: 'Activity 23.1.5 SIEM vs. SOAR Mapping & ISO FCAPS Model (L05)',
            captionRu: 'Ответы задания 23.1.5 (SIEM против SOAR) и модель ISO FCAPS (L05)',
            headersEn: ['Objective / FCAPS Letter', 'Classification / Meaning', 'Key Distinction'],
            headersRu: ['Задача / Буква FCAPS', 'Ответ / Расшифровка', 'Ключевое отличие'],
            rows: [
              ['Identify internal & external threats', 'SIEM', 'Detection & visibility across log collectors'],
              ['Monitor activity & resource usage', 'SIEM', 'User, device & posture tracking + UEBA'],
              ['Conduct compliance reporting for audits', 'SIEM', 'Long-term retention & audit summaries'],
              ['Support incident response', 'SIEM', 'Key cue: "SUPPORT" human-led IR'],
              ['Manage threats & vulnerabilities', 'SOAR', 'Orchestrated threat enrichment & triage'],
              ['Respond to security incidents', 'SOAR', 'Key cue: "RESPOND TO" automatically without humans'],
              ['Automate security operations', 'SOAR', 'Playbook-driven automated containment'],
              ['FCAPS (L05)', 'Fault, Config, Accounting, Performance, Security', '5 ISO network management pillars + monthly audits']
            ]
          },
          trap: {
            en: 'Exam Traps: (1) In Activity 23.1.5: "SUPPORT incident response" = SIEM; "RESPOND to security incidents" = SOAR. (2) Module 23 lists FOUR SIEM functions (correlation, aggregation, forensic analysis, retention), whereas M20 lists six—answer according to M23 when tested on M23. (3) SIEM is only cost-effective at MILLIONS of events per day.',
            ru: 'Ловушки экзамена: (1) В задании 23.1.5: «support incident response» -> SIEM, «respond to incidents» -> SOAR. (2) В M23 названы 4 функции SIEM (correlation, aggregation, forensic analysis, retention). (3) SIEM экономически оправдан только при миллионах событий в день.'
          },
          hook: {
            en: 'Memory Hook: SIEM = CCTV & control desk (watches, correlates, alarms, supports humans). SOAR = Robot guard (locks doors on minor alarms by itself). 4 M23 SIEM functions = "C-A-F-R" (Correlation, Aggregation, Forensics, Retention).',
            ru: 'Крючок: SIEM — пульт охраны с камерами (видит, сводит, отчитывается, помогает людям); SOAR — робот-охранник (сам закрывает двери по мелким тревогам). 4 функции M23 — «КАФР» (Корреляция, Агрегация, Форензика, Retention).'
          }
        }
      ],
      quiz: [
        {
          qEn: 'How do a Vulnerability Assessment, a Penetration Test, a Security Audit, and an ST&E differ in objective and execution?',
          qRu: 'Чем отличаются цели и порядок проведения оценки уязвимостей, пентеста, аудита безопасности и ST&E?',
          aEn: 'Vulnerability assessment scans for and prioritizes weaknesses without exploiting them; Penetration testing actively exploits flaws (with written permission) to prove real-world impact; Security audit checks evidence and compliance against policies/standards; ST&E (Security Test & Evaluation) evaluates deployed protective measures on a fully operational network for design/operational flaws, adequacy, and documentation consistency.',
          aRu: 'Оценка уязвимостей ищет и приоритизирует слабые места без взлома; пентест с письменного разрешения реально эксплуатирует уязвимости для оценки ущерба; аудит проверяет соответствие политикам и стандартам; ST&E оценивает защитные меры в действующей сети (ошибки дизайна/эксплуатации, достаточность защиты, совпадение с документацией).'
        },
        {
          qEn: 'Walk through the 5-step Vulnerability Management lifecycle (L13), explain why "Verify" is critical, and state the 4 prioritization factors and standard SLAs.',
          qRu: 'Перечислите 5 шагов цикла Vulnerability Management (L13), объясните важность шага Verify и назовите 4 фактора приоритизации и целевые SLA.',
          aEn: 'Steps: Discover -> Prioritise -> Remediate -> Verify -> Report (NIST 800-40r4, ISO 27001 A.8.8, RA-5/SI-2). Verify (follow-up re-scanning) is the most frequently skipped step, leaving unapplied patches open. Prioritization combines CVSS v4.0 + EPSS + CISA KEV + Asset Context (SLAs: 3d internet KEV, 15d Critical, 30d High, 90d Medium).',
          aRu: 'Этапы: Discover -> Prioritise -> Remediate -> Verify -> Report. Verify (повторное сканирование) пропускают чаще всего, из-за чего патчи остаются неприменёнными. Приоритизация объединяет CVSS v4.0 + EPSS + CISA KEV + контекст актива (SLA: 3 дня KEV в интернете, 15 дней Critical, 30 High, 90 Medium).'
        },
        {
          qEn: 'Compare Black-Box, Gray-Box, and White-Box penetration testing, list the four phases in order, and define the Red, Blue, White, and Purple teams.',
          qRu: 'Сравните Black-Box, Gray-Box и White-Box пентесты, назовите по порядку 4 фазы и опишите роли команд Red, Blue, White и Purple.',
          aEn: 'Black-Box (no knowledge, cheapest/fastest, external attacker); Gray-Box (limited knowledge); White-Box (full knowledge, most expensive/thorough, emulates insider). Phases: 1. Planning (RoE / Rule Zero) -> 2. Discovery (passive footprinting + active scanning) -> 3. Attack (access, privilege escalation, lateral movement/pivot, persistence, clean up) -> 4. Reporting. Teams: Red attacks, Blue defends, White is neutral referee (governance/compliance), Purple = Red + Blue collaborating.',
          aRu: 'Black-Box (без знаний, самый дешёвый, внешний хакер); Gray-Box (частичные знания); White-Box (полные знания, самый дорогой, инсайдер). Фазы: 1. Planning (RoE / Правило ноль) -> 2. Discovery (пассивный footprinting + активный скан) -> 3. Attack (доступ, повышение прав, пивотинг, persistence, очистка) -> 4. Reporting. Команды: Red атакует, Blue защищается, White — судья, Purple — совместная работа Red и Blue.'
        },
        {
          qEn: 'Why do credentialed scans yield fewer false positives and false negatives than non-credentialed scans, and why is a False Negative worse than a False Positive?',
          qRu: 'Почему авторизованное (credentialed) сканирование даёт меньше false positives и false negatives и почему False Negative опаснее False Positive?',
          aEn: 'Credentialed scans log into systems to read exact installed software versions, OS patches, and configs rather than guessing from external network banners. A False Negative means a real vulnerability exists that the scanner missed, leaving the system exposed to silent attack, whereas a False Positive only wastes analyst review time.',
          aRu: 'Credentialed-скан входит в систему с логином и видит точные версии ПО, патчи и настройки вместо угадывания по баннерам. False Negative означает, что реальная уязвимость осталась незамеченной и открытой для атаки, тогда как False Positive лишь тратит время аналитика.'
        },
        {
          qEn: 'Differentiate SAST, DAST, IAST, SCA, CSPM, and mobile testing tools (MobSF, Frida, Drozer).',
          qRu: 'Разграничьте SAST, DAST, IAST, SCA, CSPM и инструменты мобильного тестирования (MobSF, Frida, Drozer).',
          aEn: 'SAST inspects static source code without running it (Cisco: application scanner); DAST attacks a running web app/API externally (ZAP, Burp, sqlmap); IAST uses an internal runtime sensor; SCA scans 3rd-party dependencies and containers (Trivy, Dependabot); CSPM audits cloud IAM/storage configs (Prowler, ScoutSuite); Mobile pentesting uses MobSF (static/dynamic APK/IPA), Frida (runtime hooking), and Drozer (Android IPC audit).',
          aRu: 'SAST анализирует исходный код без запуска (в Cisco — application scanner); DAST проверяет работающее веб-приложение снаружи (ZAP, Burp, sqlmap); IAST использует сенсор внутри приложения; SCA ищет CVE в сторонних библиотеках и контейнерах (Trivy, Dependabot); CSPM проверяет облако (Prowler, ScoutSuite); мобильный пентест — MobSF, Frida и Drozer.'
        },
        {
          qEn: 'Assign the right tool to each task: (a) local listening ports, (b) banner grabbing, (c) custom SYN firewall testing, (d) Windows port scan with admin rights, (e) config compliance validation, (f) password auditing, (g) IDS signature dev & exploitation, (h) string grep inside packets.',
          qRu: 'Подберите инструмент для каждой задачи: (а) локальные открытые порты, (б) banner grabbing, (в) тест файрвола кастомным SYN-пакетом, (г) Windows-сканер портов, (д) сверка конфигураций с политикой, (е) аудит паролей, (ж) разработка сигнатур IDS и эксплойты, (з) поиск строк в пакетах.',
          aEn: '(a) netstat, (b) netcat (nc), (c) hping / hping3, (d) SuperScan, (e) Tripwire, (f) L0phtCrack (or John/Hashcat), (g) Metasploit, (h) ngrep.',
          aRu: '(а) netstat, (б) netcat (nc), (в) hping / hping3, (г) SuperScan, (д) Tripwire, (е) L0phtCrack (или John/Hashcat), (ж) Metasploit, (з) ngrep.'
        },
        {
          qEn: 'Explain the four M23 SIEM functions, when a SIEM is cost-effective, how SOAR differs from SIEM, and what FCAPS stands for (L05).',
          qRu: 'Назовите 4 функции SIEM по M23, условие окупаемости SIEM, отличие SOAR от SIEM и расшифровку FCAPS (L05).',
          aEn: 'M23 SIEM functions: Correlation, Aggregation, Forensic analysis, Retention (plus User/Device/Posture context & UEBA); cost-effective only at millions of events/day. SIEM supports incident response and compliance; SOAR automates operations and responds directly to low-level incidents without humans. FCAPS = Fault, Configuration, Accounting, Performance, Security (with monthly auditing in L05).',
          aRu: 'Четыре функции SIEM по M23: Correlation, Aggregation, Forensic analysis, Retention; окупается при миллионах событий в день. SIEM поддерживает реагирование, а SOAR сам автоматически реагирует на мелкие инциденты. FCAPS = Fault, Configuration, Accounting, Performance, Security (при аудите минимум раз в месяц в L05).'
        }
      ]
    },

    // =========================================================================
    // M24: Threat Intelligence
    // =========================================================================
    {
      id: 'm24',
      part: 'part5',
      code: 'M24',
      lectures: [],
      titleEn: 'Threat Intelligence',
      titleRu: 'Разведка киберугроз (Threat Intelligence)',
      summaryEn: 'Exhaustive textbook coverage of Cyber Threat Intelligence (CTI) purpose, strategic/operational/tactical/technical tiers, analyst continuous learning and Cisco Annual & Mid-Year Cybersecurity Reports plus Talos blogs/80+ podcasts, commercial and government feeds (Cisco Talos rule sets for Snort.org/ClamAV/SpamCop, FireEye/Mandiant Helix SIEM+SOAR and signature-less zero-day stateful engine, DHS AIS real-time US govt-private sharing), OSINT sources, Threat Intelligence Platforms (TIP) aggregating disparate feeds, low- vs. high-interaction honeypots/honeynets isolated in the cloud, Indicators of Compromise (IoC) vs. Indicators of Attack (IoA) vs. TTPs vs. Reputation feeds, machine-readable exchange standards (STIX, TAXII over HTTPS, CybOX, OpenIOC, MISP, MITRE CVE), threat sharing communities (ISACs incl. FS-ISAC/H-ISAC/MS-ISAC, FIRST, SANS Internet Storm Center/NewsBites/@RISK/Reading Room, MITRE, CIS, (ISC)², SecurityNewsWire), MITRE ATT&CK Tactics/Techniques/Pyramid of Pain, and Static vs. Dynamic Sandbox malware analysis (Cisco Threat Grid).',
      summaryRu: 'Исчерпывающий конспект по разведке киберугроз (Threat Intelligence / CTI): цели и уровни CTI (стратегический, операционный, тактический, технический), постоянное обучение аналитика, отчёты Cisco (Annual и Mid-Year Cybersecurity Reports), блоги и 80+ подкастов Talos, коммерческие и государственные сервисы (Cisco Talos с правилами Snort.org/ClamAV/SpamCop, FireEye/Mandiant с облачной платформой Helix и бессигнатурным движком против zero-day, бесплатный обмен DHS AIS/CISA), источники OSINT, платформы агрегации TIP, низко- и высокоинтерактивные ханипоты (honeypots/honeynets) в облачной изоляции, различия между IoC (реактивные улики), IoA (поведение атаки в реальном времени), TTP и Reputation-фидами, стандарты обмена (STIX, TAXII поверх HTTPS, CybOX, OpenIOC, MISP, словарь CVE от MITRE), сообщества (ISAC включая MS-ISAC, FIRST, SANS — ISC/NewsBites/@RISK/Reading Room, MITRE, CIS, (ISC)², SecurityNewsWire), матрица MITRE ATT&CK и «пирамида боли», а также статический и динамический анализ вредоносного ПО в песочницах (Cisco Threat Grid).',
      tags: ['threat-intel', 'cti', 'talos', 'fireeye', 'mandiant', 'dhs-ais', 'osint', 'tip', 'honeypot', 'ioc', 'ioa', 'ttp', 'stix', 'taxii', 'cybox', 'openioc', 'misp', 'cve', 'isac', 'first', 'sans', 'mitre-attack', 'pyramid-of-pain', 'malware-sandbox'],
      sections: [
        {
          id: 'm24-1',
          num: '24.1',
          titleEn: 'Threat Intelligence Purpose, CTI Tiers & Cisco Threat Reports',
          titleRu: 'Цели Threat Intelligence, уровни CTI и отчёты/блоги Cisco',
          en: '<p>No single organization observes every emerging exploit or threat campaign alone. <strong>Cyber Threat Intelligence (CTI)</strong> turns raw global threat telemetry into actionable knowledge about adversaries, their motives, capabilities, and indicators. Because network security has a steep learning curve and threats evolve daily, Cisco Module 24 (24.1.1) stresses <strong>two core duties</strong> for every security professional: (1) <strong>keep abreast of the latest threats</strong> (via real-time threat feeds, advisories, blogs, and podcasts) and (2) <strong>continue to upgrade skills</strong> (via training courses, workshops, and conferences).</p>' +
            '<p>CTI operates across four complementary consumption levels: <strong>Strategic</strong> (executive trends, geopolitical/business risk), <strong>Operational</strong> (upcoming campaigns, threat-actor intent for SOC managers), <strong>Tactical</strong> (adversary TTPs and MITRE ATT&amp;CK mappings for defenders/hunters), and <strong>Technical</strong> (machine-readable IoCs—hashes, C2 IPs, firewall/IDS rules pushed directly to security appliances).</p>' +
            '<p>Crucially (24.2.1), threat intelligence services share vulnerabilities, indicators, and mitigation rules not only with human analysts, but <strong>automatically with subscribed security devices</strong>—pushing updated firewall rules, IPS signatures, and blocklists in real time. To keep practitioners informed (24.1.2–24.1.3), Cisco publishes the <strong>Annual Cybersecurity Report</strong> and <strong>Mid-Year Cybersecurity Report</strong> (detailing security preparedness, top vulnerabilities, and factors driving adware, spam, and ransomware growth), alongside expert/Talos blogs (with email alerts) and <strong>80+ Cisco Talos podcasts</strong>.</p>',
          ru: '<p>Ни одна компания в одиночку не способна увидеть все новые атаки в мире. <strong>Разведка киберугроз (Cyber Threat Intelligence, CTI)</strong> превращает глобальные наблюдения за атаками в структурированные знания о злоумышленниках, их инструментах и способах защиты. Модуль 24 (24.1.1) формулирует <strong>два обязательных правила</strong> профессионала: (1) <strong>следить за свежими угрозами</strong> (real-time фиды, сайты, блоги, подкасты) и (2) <strong>постоянно повышать квалификацию</strong> (курсы, воркшопы, конференции).</p>' +
            '<p>В практике выделяют четыре уровня CTI: <strong>стратегический</strong> (тренды и риски для руководства), <strong>операционный</strong> (детали готовящихся кампаний для руководителей SOC), <strong>тактический</strong> (TTP атакующих и матрица MITRE ATT&amp;CK для аналитиков и threat hunters) и <strong>технический</strong> (машиночитаемые IoC — хеши, IP, правила IDS, загружаемые в средства защиты).</p>' +
            '<p>Важнейшая особенность сервисов CTI (24.2.1): они рассылают уязвимости, индикаторы и меры защиты не только людям, но и <strong>напрямую подписанным устройствам безопасности</strong> (правила файрвола, IPS и блокировки). Для аналитиков Cisco выпускает <strong>Annual</strong> и <strong>Mid-Year Cybersecurity Reports</strong> (уровень готовности, ключевые уязвимости, рост атак через adware и спам), ведёт блоги экспертов с email-уведомлениями и публикует <strong>более 80 подкастов Talos</strong> (24.1.2–24.1.3).</p>',
          table: {
            captionEn: 'Four Tiers of Cyber Threat Intelligence (CTI) & Cisco Publications',
            captionRu: 'Четыре уровня разведки угроз (CTI) и публикации Cisco',
            headersEn: ['CTI Tier / Resource', 'Target Audience', 'Content & Actionability'],
            headersRu: ['Уровень CTI / Ресурс', 'Аудитория', 'Содержание и применение'],
            rows: [
              ['Strategic CTI', 'CISO / Board / Executives', 'Long-term risk trends, geopolitical & sector threat shifts'],
              ['Operational CTI', 'SOC Managers / IR Leads', 'Active campaign infrastructure, timing & targeted sectors'],
              ['Tactical CTI', 'Threat Hunters / Architects', 'Adversary TTPs, MITRE ATT&CK patterns, detection logic'],
              ['Technical CTI', 'Firewalls, IDS, SIEM, Endpoints', 'Automated IoC feeds (bad IPs, domains, file hashes, Snort rules)'],
              ['Cisco Annual / Mid-Year Reports', 'All Security Staff', 'Preparedness benchmarks, top CVEs, adware/spam/attack vectors'],
              ['Cisco & Talos Blogs / Podcasts', 'Analysts & Engineers', 'Rapid threat research, mitigation advice, 80+ Talos podcasts']
            ]
          },
          trap: {
            en: 'Exam Trap: Threat intelligence feeds are NOT just for human reading—modern CTI services automatically distribute firewall rules and IOCs directly to subscribed security devices.',
            ru: 'Ловушка экзамена: сервисы Threat Intelligence предназначены не только для чтения аналитиками — они автоматически доставляют правила файрвола и IoC напрямую подписанным устройствам безопасности.'
          },
          hook: {
            en: 'Memory Hook: Two rules of a security pro = "Read the news (current threats) + Upgrade your skills." Cisco Reports = twice-yearly weather forecast (Annual + Mid-Year); Blogs/Podcasts = daily car radio (80+ Talos episodes).',
            ru: 'Крючок: Два правила профи — «читай новости об угрозах + учись дальше». Отчёты Cisco — прогноз погоды раз в полгода (Annual + Mid-Year); блоги и подкасты Talos (80+) — ежедневное радио в машине.'
          }
        },
        {
          id: 'm24-2',
          num: '24.2',
          titleEn: 'Threat Intelligence Providers: Cisco Talos, FireEye/Mandiant & DHS AIS / CISA',
          titleRu: 'Провайдеры Threat Intelligence: Cisco Talos, FireEye/Mandiant и DHS AIS / CISA',
          en: '<p>Module 24 (24.2.1–24.2.3) profiles three flagship threat intelligence ecosystems representing commercial, behavioral/incident-driven, and government-private feeds:</p>' +
            '<ul>' +
            '<li><strong>Cisco Talos:</strong> One of the world\'s largest commercial threat intelligence teams, staffed by researchers, analysts, and engineers. Talos monitors active, existing, and emerging threats to protect Cisco enterprise products in real time; provides free software, services, and an IP/domain <strong>Reputation Lookup</strong> portal; and maintains the official incident detection rule sets for <strong>Snort.org</strong> (network IDS), <strong>ClamAV</strong> (open-source antivirus), and <strong>SpamCop</strong> (antispam blocking).</li>' +
            '<li><strong>FireEye (Mandiant):</strong> Combines a <strong>three-pronged approach</strong>—<em>security intelligence + security expertise + technology</em>. Its cloud-hosted <strong>Helix Security Platform</strong> unifies SIEM and SOAR with behavioral analysis backed by the global <strong>Mandiant</strong> threat intelligence network. FireEye Security Systems block web, email, and file-share malware that evades traditional signatures by using a <strong>signature-less engine with stateful attack analysis</strong> to catch <strong>zero-day threats</strong> across every stage of the attack lifecycle.</li>' +
            '<li><strong>DHS Automated Indicator Sharing (AIS) / CISA:</strong> A <strong>free</strong> service offered by the U.S. Department of Homeland Security (now operated under CISA) enabling <strong>real-time automated exchange</strong> of cyber threat indicators (such as malicious IP addresses and phishing sender addresses) between the US federal government and the private sector—creating a collective defense ecosystem where one member\'s detection protects all subscribers immediately.</li>' +
            '</ul>',
          ru: '<p>Разделы 24.2.1–24.2.3 подробно рассматривают три ключевых сервиса разведки угроз (коммерческий, бессигнатурный и государственно-частный):</p>' +
            '<ul>' +
            '<li><strong>Cisco Talos:</strong> одна из крупнейших коммерческих команд Threat Intelligence (исследователи, аналитики, инженеры). Защищает продукты Cisco в реальном времени, предоставляет бесплатный сервис проверки репутации IP/доменов (<strong>Reputation Lookup</strong>) и поддерживает официальные наборы правил обнаружения для <strong>Snort.org</strong> (IDS), <strong>ClamAV</strong> (антивирус) и <strong>SpamCop</strong> (антиспам).</li>' +
            '<li><strong>FireEye (Mandiant):</strong> строится на <strong>трёхстороннем подходе</strong> (<em>разведка угроз + экспертиза + технологии</em>). Облачная платформа <strong>Helix</strong> объединяет SIEM и SOAR с поведенческим анализом и глобальной сетью разведки <strong>Mandiant</strong>. Система FireEye защищает веб, почту и файловые хранилища с помощью <strong>бессигнатурного движка (signature-less) со stateful-анализом атак</strong>, перехватывающего <strong>zero-day угрозы</strong> на всех этапах атаки.</li>' +
            '<li><strong>DHS Automated Indicator Sharing (AIS) / CISA:</strong> <strong>бесплатный</strong> сервис Министерства внутренней безопасности США (DHS / CISA) для обмена индикаторами угроз <strong>в реальном времени</strong> (вредоносные IP, адреса отправителей фишинга) между федеральным правительством и частным бизнесом.</li>' +
            '</ul>',
          table: {
            captionEn: 'Comparison of Commercial, Behavioral & Government Threat Feeds',
            captionRu: 'Сравнение коммерческих и государственных сервисов разведки угроз',
            headersEn: ['Provider / Service', 'Model & Key Platform', 'Signature Contributions & Exam Cues'],
            headersRu: ['Провайдер / Сервис', 'Модель и платформа', 'Ключевой вклад и подсказки экзамена'],
            rows: [
              ['Cisco Talos', 'Commercial TI + Free tools', 'Maintains Snort.org, ClamAV & SpamCop rules; IP/Domain Reputation Lookup'],
              ['FireEye / Mandiant', '3-pronged (Intel + Expertise + Tech)', 'Helix cloud SIEM+SOAR; signature-less stateful engine detects zero-days'],
              ['DHS AIS (CISA)', 'Free US Govt <-> Private Sector feed', 'Real-time automated exchange of malicious IPs & phishing senders']
            ]
          },
          trap: {
            en: 'Exam Traps: (1) Official detection rules for Snort.org, ClamAV, and SpamCop are maintained by Cisco Talos. (2) Zero-day threats have no known signature yet, so detecting them requires a signature-less behavioral/stateful engine (FireEye). (3) DHS AIS is FREE and connects US federal agencies with the private sector in real time.',
            ru: 'Ловушки экзамена: (1) Правила для Snort.org, ClamAV и SpamCop ведёт именно Cisco Talos. (2) Для zero-day ещё нет сигнатур, поэтому нужен бессигнатурный (signature-less) stateful-движок (как у FireEye). (3) DHS AIS — бесплатный сервис обмена в реальном времени между правительством США и частным сектором.'
          },
          hook: {
            en: 'Memory Hook: Talos = Bronze giant guarding Crete ("Snort, Clam, Spam"). FireEye = Fiery eye seeing zero-days without signatures; Helix = DNA double-helix of SIEM + SOAR. AIS = Free DHS all-points bulletin.',
            ru: 'Крючок: Talos — бронзовый страж («Снорт, Клам, Спам»). FireEye — огненный глаз, видящий zero-day без сигнатур, а Helix — спираль ДНК из SIEM и SOAR. AIS — бесплатная государственная ориентировка от DHS.'
          }
        },
        {
          id: 'm24-3',
          num: '24.3',
          titleEn: 'OSINT, Threat Intelligence Platforms (TIP) & Honeypots / Honeynets',
          titleRu: 'OSINT, платформы Threat Intelligence (TIP) и ханипоты (Honeypots / Honeynets)',
          en: '<p><strong>OSINT (Open-Source Intelligence)</strong> gathers actionable threat context passively from public sources without touching target infrastructure: WHOIS/DNS registries, Certificate Transparency logs, Shodan/Censys exposure scans, social media, dark-web leak forums, vendor security advisories, <strong>SecurityNewsWire</strong>, and the <strong>SANS Reading Room</strong>.</p>' +
            '<p>Because organizations subscribe to dozens of commercial, open-source, and government feeds—each using different schemas and generating overwhelming data volumes—a <strong>Threat Intelligence Platform (TIP)</strong> (24.2.6) centralizes multi-source threat collection into one console. Its <strong>most important value</strong> is normalizing, deduplicating, and <em>presenting threat intelligence in a comprehensible and usable format</em> for analysts, SIEMs, and SOAR playbooks. Subscribers also contribute back by automatically sharing sanitized intrusion telemetry.</p>' +
            '<p><strong>Honeypots and Honeynets</strong> are decoy servers or entire simulated decoy networks deployed to lure attackers, record their tools, payloads, and commands, and feed fresh indicators to TIP subscribers:</p>' +
            '<ul>' +
            '<li><strong>Low-Interaction Honeypots:</strong> Emulate only specific network ports or service banners (e.g., fake SSH/HTTP). Easy to deploy and low risk, but gather shallower interaction data.</li>' +
            '<li><strong>High-Interaction Honeypots / Honeynets:</strong> Expose real operating systems, applications, and multi-host networks so attackers execute full post-exploitation chains. Captures rich TTPs and zero-day payloads, but carries high compromise risk if breached.</li>' +
            '<li><strong>Mandatory Deployment Rule (24.2.6):</strong> Because hosting a honeypot intentionally invites active hackers and poses an inherent risk, deploy honeypots <strong>in the cloud, completely isolated from corporate production networks</strong>.</li>' +
            '</ul>',
          ru: '<p><strong>OSINT (разведка по открытым источникам)</strong> пассивно собирает сведения из публичных данных без контакта с целью: записи WHOIS/DNS, журналы Certificate Transparency, соцсети, утечки в даркнете, бюллетени вендоров, портал <strong>SecurityNewsWire</strong> и библиотека <strong>SANS Reading Room</strong>.</p>' +
            '<p>Поскольку фидов угроз очень много и каждый использует свой формат, применяют <strong>TIP (Threat Intelligence Platform)</strong> (24.2.6). Платформа собирает данные из всех источников в одном месте и, <strong>что самое важное</strong>, нормализует и <em>показывает их в понятном и пригодном для работы виде</em>. Организации также могут автоматически делиться своими данными о вторжениях для улучшения общих баз.</p>' +
            '<p><strong>Honeypot и Honeynet</strong> — приманки (одиночный сервер или целая фальшивая сеть), созданные для привлечения атакующих и сбора новых IOC/TTP для подписчиков TIP:</p>' +
            '<ul>' +
            '<li><strong>Низкоинтерактивные (Low-interaction):</strong> имитируют лишь отдельные порты и баннеры сервисов. Просты и безопасны, но собирают меньше деталей.</li>' +
            '<li><strong>Высокоинтерактивные (High-interaction / Honeynets):</strong> содержат реальные ОС и приложения, позволяя детально изучать инструменты и поведение атакующих, но несут повышенный риск при взломе.</li>' +
            '<li><strong>Главное правило размещения (24.2.6):</strong> сам факт работы ханипота несёт риск привлечения злоумышленников, поэтому его нужно размещать <strong>в облаке, изолированно от производственной сети</strong>.</li>' +
            '</ul>',
          table: {
            captionEn: 'TIP Functions & Low- vs. High-Interaction Honeypots',
            captionRu: 'Функции TIP и сравнение низко- и высокоинтерактивных ханипотов',
            headersEn: ['Component', 'Architecture / Behavior', 'Benefits & Isolation Rule'],
            headersRu: ['Компонент', 'Устройство / Поведение', 'Преимущества и правило изоляции'],
            rows: [
              ['TIP (Threat Intel Platform)', 'Aggregates multi-format feeds -> deduplicates -> scores', 'Turns overwhelming raw feeds into usable analyst/SIEM actions'],
              ['Low-Interaction Honeypot', 'Emulated ports/services (no real OS shell)', 'Low maintenance & low escape risk; captures scans & basic probes'],
              ['High-Interaction Honeypot / Honeynet', 'Real OS/apps/network lured to real attackers', 'Captures full TTPs, malware & zero-days; MUST isolate in cloud']
            ]
          },
          trap: {
            en: 'Exam Trap: A TIP\'s primary value is NOT merely collecting raw data—it is aggregating disparate formats AND presenting them in a comprehensible, usable way. Never host a honeypot inside your production LAN; always isolate it in the cloud.',
            ru: 'Ловушка экзамена: главная ценность TIP — не просто собрать максимум данных, а агрегировать разные форматы и представить их в понятном и пригодном для действий виде. Ханипот нельзя ставить в производственную сеть — его изолируют в облаке.'
          },
          hook: {
            en: 'Memory Hook: TIP = News aggregator turning 20 foreign papers into one clean morning brief. Honeypot = Jar of honey for the bear—always keep the honey jar outside in the cloud, never inside your house (production).',
            ru: 'Крючок: TIP — агрегатор новостей, переводящий 20 разных лент в одну понятную сводку. Honeypot — горшочек мёда для медведя: держи его в облаке, подальше от своего дома (production).'
          }
        },
        {
          id: 'm24-4',
          num: '24.4',
          titleEn: 'Indicators of Compromise (IoC) vs. Indicators of Attack (IoA), TTPs & Reputation Feeds',
          titleRu: 'IoC против IoA, тактики/техники (TTP) и репутационные фиды',
          en: '<p>Module 24 (24.2.6) classifies CTI payloads into <strong>three core data types</strong>—<strong>IOCs</strong>, <strong>TTPs</strong>, and <strong>Reputation</strong>—while modern SOC operations pair static IoCs with proactive <strong>IoAs</strong>:</p>' +
            '<ul>' +
            '<li><strong>Indicators of Compromise (IoC):</strong> <em>Reactive forensic artifacts</em> proving that a system <strong>has already been compromised</strong>. Examples include malicious IP addresses, C2 domains, cryptographic file hashes (MD5/SHA-256), registry Run-key persistence entries, mutex names, and phishing sender addresses. While vital for blocking known bad infrastructure, attackers can rotate hashes and IPs in seconds.</li>' +
            '<li><strong>Indicators of Attack (IoA):</strong> <em>Proactive real-time behavioral signals</em> capturing an adversary\'s active intent and execution steps <strong>while an attack is happening</strong>, independent of specific malware hashes or IPs (e.g., <code>winword.exe</code> spawning obfuscated <code>powershell.exe</code>, LSASS memory credential dumping, or anomalous Kerberoasting).</li>' +
            '<li><strong>TTPs (Tools, Techniques, and Procedures):</strong> Strategic and tactical descriptions of <em>how</em> an adversary conducts operations end-to-end (e.g., spear-phishing → malicious macro → Cobalt Strike → lateral SMB movement → exfiltration).</li>' +
            '<li><strong>Reputation Feeds:</strong> Continuously scored trust lists for internet IP addresses, autonomous systems, URLs, and domains (such as <strong>Cisco Talos Reputation Lookup</strong>), enabling firewalls and email gateways to drop known malicious sources before payloads arrive.</li>' +
            '</ul>',
          ru: '<p>Модуль 24 (24.2.6) выделяет <strong>три главных типа данных Threat Intelligence</strong> — <strong>IOC</strong>, <strong>TTP</strong> и <strong>Reputation</strong>, а в современном SOC их обязательно дополняют концепцией <strong>IoA</strong>:</p>' +
            '<ul>' +
            '<li><strong>IoC (Indicator of Compromise — индикатор компрометации):</strong> <em>реактивные форензик-улики</em>, доказывающие, что система <strong>уже взломана</strong> (вредоносный IP, домен C2, хеш файла MD5/SHA-256, ключ автозапуска в реестре, адрес отправителя фишинга). Атакующий легко меняет IP и хеш перекомпиляцией.</li>' +
            '<li><strong>IoA (Indicator of Attack — индикатор атаки):</strong> <em>проактивный признак поведения и намерений</em> атакующего <strong>прямо сейчас в ходе атаки</strong>, не зависящий от конкретного хеша (например, <code>winword.exe</code> запускает обфусцированный <code>powershell.exe</code>, дамп памяти LSASS или массовый перебор SMB).</li>' +
            '<li><strong>TTP (Tools, Techniques, and Procedures):</strong> описание того, <em>как именно</em> действует преступник на всех этапах (инструменты, техники и порядок действий).</li>' +
            '<li><strong>Reputation Feeds (Репутационные фиды):</strong> оценки благонадёжности IP-адресов и доменов в интернете (например, <strong>Talos Reputation Lookup</strong>) для превентивной блокировки на периметре.</li>' +
            '</ul>',
          table: {
            captionEn: 'IoC vs. IoA vs. TTP vs. Reputation Data Comparison',
            captionRu: 'Сравнение IoC, IoA, TTP и Reputation',
            headersEn: ['Intelligence Type', 'Time Focus', 'What It Measures', 'Concrete Examples'],
            headersRu: ['Тип данных', 'Временной фокус', 'Что фиксирует', 'Примеры'],
            rows: [
              ['IoC (Compromise)', 'Reactive ("already happened")', 'Static forensic artifacts of intrusion', 'C2 IP, malicious domain, SHA-256 hash, phishing sender'],
              ['IoA (Attack)', 'Real-time ("happening now")', 'Adversary behavior & execution intent', 'Word -> PowerShell, LSASS dump, pass-the-hash'],
              ['TTP', 'End-to-end tradecraft', 'Tools, Techniques & Procedures', 'Spear-phishing -> macro -> Mimikatz -> Rclone exfil'],
              ['Reputation', 'Preventive perimeter check', 'Risk score of IPs, URLs & domains', 'Talos Reputation Lookup blocklist / spam score']
            ]
          },
          trap: {
            en: 'Exam Trap: Distinguish IoC (static evidence AFTER compromise—IP, domain, hash) from IoA (behavioral evidence DURING an active attack). In Cisco M24.2.6, the three named TI data types are specifically: IOC, TTP, and Reputation.',
            ru: 'Ловушка экзамена: IoC — статические следы ПОСЛЕ компрометации (IP, домен, хеш), а IoA — живое поведение ВО ВРЕМЯ текущей атаки. В вопросах по M24.2.6 три главных типа данных TI — это IOC, TTP и Reputation.'
          },
          hook: {
            en: 'Memory Hook: Three TI data types = Evidence (IoC: fingerprints left behind), Handwriting (TTP: how the thief works), and Police Record (Reputation). IoA = catching the burglar live on security cameras mid-break-in.',
            ru: 'Крючок: Три типа данных TI — Улики (IoC), Почерк преступника (TTP) и Досье (Reputation). А IoA — это увидеть грабителя на камерах прямо в момент взлома.'
          }
        },
        {
          id: 'm24-5',
          num: '24.5',
          titleEn: 'Threat Sharing Standards & Formats: STIX, TAXII, CybOX, OpenIOC, MISP & CVE',
          titleRu: 'Стандарты и форматы обмена угрозами: STIX, TAXII, CybOX, OpenIOC, MISP и CVE',
          en: '<p>To exchange <strong>cyber threat intelligence (CTI)</strong> automatically, consistently, and in a machine-readable format across heterogeneous vendor platforms (24.2.4–24.2.5), defenders use open standards:</p>' +
            '<ul>' +
            '<li><strong>STIX (Structured Threat Information Expression):</strong> A standardized language and specification defining <strong>WHAT</strong> threat information looks like—threat actors, campaigns, TTPs, indicators, and relationships (serialized in JSON in STIX 2.x).</li>' +
            '<li><strong>TAXII (Trusted Automated Exchange of Indicator Information):</strong> An <strong>application-layer transport protocol</strong> carrying CTI securely <strong>over HTTPS</strong> (<strong>HOW</strong> intelligence is delivered across servers and clients), purpose-built to support STIX.</li>' +
            '<li><strong>CybOX (Cyber Observable eXpression):</strong> A standardized schema for specifying, capturing, and communicating observable events and properties of network and host operations (IP sockets, files, HTTP sessions). CybOX has now been <strong>incorporated directly into STIX</strong>.</li>' +
            '<li><strong>OpenIOC:</strong> An extensible open XML schema originally created by Mandiant to describe technical host and network artifacts (IOCs) identifying known threats and malware families.</li>' +
            '<li><strong>MISP (Malware Information Sharing Platform):</strong> An open-source platform for sharing newly discovered IOCs, supported by the <strong>European Union</strong> and used by <strong>6,000+ organizations</strong>; automates IOC exchange using STIX and other formats.</li>' +
            '<li><strong>CVE (Common Vulnerabilities and Exposures):</strong> A catalog of publicly known security flaws created and maintained by the <strong>MITRE Corporation</strong> with US government sponsorship. It serves as a <strong>dictionary of common names</strong> (unique <em>CVE Identifiers</em> like <code>CVE-2021-44228</code>) so scanners, vendors, and analysts reference the exact same vulnerability.</li>' +
            '</ul>',
          ru: '<p>Для автоматического, единообразного и машиночитаемого обмена <strong>разведкой угроз (CTI)</strong> между разными платформами (24.2.4–24.2.5) разработаны открытые стандарты:</p>' +
            '<ul>' +
            '<li><strong>STIX (Structured Threat Information Expression):</strong> структурированный язык/формат спецификаций для описания угроз — <strong>ЧТО</strong> передаём (группировки, кампании, TTP, индикаторы, связи; в STIX 2.x используется JSON).</li>' +
            '<li><strong>TAXII (Trusted Automated Exchange of Indicator Information):</strong> <strong>протокол прикладного уровня</strong> для передачи CTI <strong>поверх HTTPS</strong> — <strong>КАК</strong> доставляем; создан специально для STIX.</li>' +
            '<li><strong>CybOX (Cyber Observable eXpression):</strong> стандартизированная схема описания наблюдаемых событий и свойств сетевых/хостовых операций (файлы, сокеты, процессы); <strong>вошла внутрь STIX</strong>.</li>' +
            '<li><strong>OpenIOC:</strong> открытая расширяемая XML-схема от Mandiant для формального описания технических признаков компрометации и семейств вредоносного ПО.</li>' +
            '<li><strong>MISP (Malware Information Sharing Platform):</strong> open-source платформа обмена IOC, поддерживаемая <strong>Евросоюзом</strong> и используемая <strong>6000+ организациями</strong>, с автоматическим экспортом в STIX.</li>' +
            '<li><strong>CVE (Common Vulnerabilities and Exposures):</strong> каталог известных уязвимостей, созданный и поддерживаемый корпорацией <strong>MITRE</strong> при поддержке правительства США. Это <strong>словарь общих имён</strong> (уникальных <em>CVE Identifiers</em>, например <code>CVE-2021-44228</code>), чтобы сканер, вендор и аналитик говорили об одной и той же дыре.</li>' +
            '</ul>',
          table: {
            captionEn: 'CTI Sharing Standards, Formats & Naming Dictionaries',
            captionRu: 'Стандарты обмена разведкой угроз и словари уязвимостей',
            headersEn: ['Standard / Platform', 'Full Name', 'Role & Technical Cue'],
            headersRu: ['Стандарт / Платформа', 'Полное название', 'Роль и техническая подсказка'],
            rows: [
              ['STIX', 'Structured Threat Information Expression', 'Format/language ("WHAT"); JSON in 2.x; includes CybOX'],
              ['TAXII', 'Trusted Automated Exchange of Indicator Info', 'Application-layer protocol over HTTPS ("HOW") for STIX'],
              ['CybOX', 'Cyber Observable eXpression', 'Schema for observable network/host events; merged into STIX'],
              ['OpenIOC', 'Open Indicators of Compromise', 'Mandiant extensible XML schema for IOCs'],
              ['MISP', 'Malware Information Sharing Platform', 'EU-backed open-source IOC platform (6,000+ orgs, exports STIX)'],
              ['CVE', 'Common Vulnerabilities and Exposures', 'Dictionary of unique vulnerability IDs maintained by MITRE']
            ]
          },
          code: {
            label: 'STIX 2.1 JSON Indicator Example, TAXII Flow & CVE Anatomy',
            content: 'CVE Identifier:  CVE - 2021 - 44228   (Log4Shell)\n' +
                     '                  |     |       +-- sequential ID\n' +
                     '                  |     +---------- year assigned\n' +
                     '                  +---------------- MITRE-maintained prefix\n\n' +
                     'STIX 2.1 JSON Indicator + TAXII Transport over HTTPS:\n' +
                     '{\n' +
                     '  "type": "indicator",\n' +
                     '  "spec_version": "2.1",\n' +
                     '  "name": "Malicious C2 IP",\n' +
                     '  "pattern": "[ipv4-addr:value = \'198.51.100.42\']",\n' +
                     '  "pattern_type": "stix"\n' +
                     '}\n' +
                     '-- Delivered via TAXII 2.1 HTTPS GET/POST -> [TIP / SIEM / Firewall]'
          },
          trap: {
            en: 'Exam Traps: Application-layer protocol over HTTPS = TAXII (NOT STIX). Threat description format = STIX. Schema incorporated into STIX = CybOX. Open-source EU IOC platform = MISP. Vulnerability dictionary = CVE (maintained by MITRE, NOT SANS or NIST—NIST runs NVD).',
            ru: 'Ловушки экзамена: протокол прикладного уровня поверх HTTPS = TAXII (НЕ STIX). Формат описания угроз = STIX. Схема, вошедшая в STIX = CybOX. Open-source платформа обмена IOC из ЕС = MISP. Словарь уязвимостей = CVE (ведёт MITRE, а NVD с баллами CVSS — NIST).'
          },
          hook: {
            en: 'Memory Hook: STIX is the letter; TAXII is the taxi delivering it over HTTPS; CybOX is the form box folded inside the letter; MISP is the shared post office; CVE is the license plate issued by MITRE.',
            ru: 'Крючок: STIX — письмо; TAXII — такси, везущее письмо по трассе HTTPS; CybOX — бланк, вшитый в письмо; MISP — общий почтамт; CVE — номерной знак уязвимости от «ГАИ» MITRE.'
          }
        },
        {
          id: 'm24-6',
          num: '24.6',
          titleEn: 'Threat Sharing Communities & Organizations: ISACs, FIRST, SANS, MITRE, CIS & (ISC)²',
          titleRu: 'Сообщества обмена угрозами: ISAC, FIRST, SANS, MITRE, CIS, (ISC)² и SecurityNewsWire',
          en: '<p>Collective defense depends on trusted peer communities and non-profit research bodies (24.1.1):</p>' +
            '<ul>' +
            '<li><strong>ISACs (Information Sharing and Analysis Centers):</strong> Trusted industry-sector hubs where member peers share vulnerabilities, incidents, and indicators safely (e.g., <strong>FS-ISAC</strong> for financial services, <strong>H-ISAC</strong> for healthcare, and <strong>MS-ISAC</strong> [Multi-State ISAC], operated by <strong>CIS</strong> to serve US state, local, tribal, and territorial [<strong>SLTT</strong>] governments with 24/7 threat warnings, vulnerability identification, and incident response).</li>' +
            '<li><strong>FIRST (Forum of Incident Response and Security Teams):</strong> Global alliance uniting government, commercial, and academic incident response teams (CSIRTs/CERTs, alongside national centers like US-CERT and Kazakhstan\'s <strong>KZ-CERT</strong>) to exchange threat intel, prevent incidents, and coordinate rapid response—and also serves as the custodian of the CVSS standard.</li>' +
            '<li><strong>SANS Institute (SysAdmin, Audit, Network, Security):</strong> Offers largely free resources vital to practitioners: the <strong>Internet Storm Center (ISC)</strong> (global internet early-warning system), <strong>NewsBites</strong> (weekly cybersecurity news digest), <strong>@RISK</strong> (weekly digest of newly discovered attack vectors and vulnerabilities with active exploits), flash security alerts, the <strong>Reading Room</strong> (1,200+ white papers), and professional training courses.</li>' +
            '<li><strong>MITRE:</strong> Non-profit organization maintaining the <strong>CVE</strong> dictionary and the <strong>MITRE ATT&amp;CK</strong> adversarial knowledge base.</li>' +
            '<li><strong>CIS (Center for Internet Security):</strong> Develops the CIS Critical Security Controls and Benchmarks and operates <strong>MS-ISAC</strong> for SLTT governments.</li>' +
            '<li><strong>(ISC)² &amp; SecurityNewsWire:</strong> <strong>(ISC)²</strong> provides vendor-neutral training, certifications (CISSP), and career services to 75,000+ security pros across 135+ countries; <strong>SecurityNewsWire</strong> is a dedicated portal aggregating breaking alerts, exploits, and vulnerability news.</li>' +
            '</ul>',
          ru: '<p>Коллективная кибербезопасность держится на доверенных отраслевых сообществах и некоммерческих исследовательских центрах (24.1.1):</p>' +
            '<ul>' +
            '<li><strong>ISAC (Information Sharing and Analysis Centers):</strong> отраслевые центры доверенного обмена информацией об угрозах (<strong>FS-ISAC</strong> — финансовый сектор, <strong>H-ISAC</strong> — здравоохранение, а также <strong>MS-ISAC</strong> на базе <strong>CIS</strong> для госорганов США уровня <strong>SLTT</strong> — предупреждения 24/7, поиск уязвимостей и реагирование на инциденты).</li>' +
            '<li><strong>FIRST (Forum of Incident Response and Security Teams):</strong> международное объединение команд реагирования (CSIRT/CERT, наряду с национальными центрами вроде <strong>KZ-CERT</strong>) госсектора, бизнеса и образования для быстрого обмена данными и координации (также хранитель стандарта CVSS).</li>' +
            '<li><strong>SANS Institute:</strong> предоставляет почти бесплатные ключевые ресурсы — <strong>Internet Storm Center (ISC)</strong> (система раннего предупреждения), <strong>NewsBites</strong> (еженедельный дайджест новостей), <strong>@RISK</strong> (еженедельный обзор новых векторов атак и уязвимостей с активными эксплойтами), flash-алерты, <strong>Reading Room</strong> (1200+ исследований) и курсы.</li>' +
            '<li><strong>MITRE:</strong> некоммерческая корпорация, ведущая словарь <strong>CVE</strong> и матрицу <strong>MITRE ATT&amp;CK</strong>.</li>' +
            '<li><strong>CIS (Center for Internet Security):</strong> создатель CIS Controls / Benchmarks и оператор <strong>MS-ISAC</strong>.</li>' +
            '<li><strong>(ISC)² и SecurityNewsWire:</strong> <strong>(ISC)²</strong> — вендор-нейтральное обучение и сертификации (CISSP) для 75 000+ специалистов в 135+ странах; <strong>SecurityNewsWire</strong> — новостной портал алертов, эксплойтов и уязвимостей.</li>' +
            '</ul>',
          table: {
            captionEn: 'Cybersecurity Threat Sharing Communities & Exam Cue Map',
            captionRu: 'Сообщества Threat Intelligence и экзаменационные ключевые слова',
            headersEn: ['Organization', 'Flagship Programs / Services', 'Exact Exam Matching Cue'],
            headersRu: ['Организация', 'Ключевые программы / сервисы', 'Точная подсказка для экзамена'],
            rows: [
              ['SANS Institute', 'Internet Storm Center, NewsBites, @RISK, Reading Room', '@RISK = weekly attack vectors & active exploits; NewsBites = weekly news; ISC = early warning'],
              ['MITRE', 'CVE list & MITRE ATT&CK', 'Maintains CVE dictionary (US govt-sponsored)'],
              ['FIRST', 'Global CSIRT alliance + CVSS custodian', 'Brings govt, commercial & edu incident response teams together'],
              ['CIS / MS-ISAC', 'CIS Controls + MS-ISAC 24/7 monitoring', 'Protects state, local, tribal & territorial (SLTT) govts'],
              ['FS-ISAC / H-ISAC', 'Sector-specific peer sharing hubs', 'Finance / Healthcare threat intelligence exchange'],
              ['(ISC)²', 'CISSP, vendor-neutral education & careers', '75,000+ professionals in 135+ countries'],
              ['SecurityNewsWire', 'Threat & vulnerability news portal', 'Aggregates latest alerts, exploits & vulnerabilities']
            ]
          },
          trap: {
            en: 'Exam Traps: Distinguish SANS publications carefully—@RISK = weekly new attack vectors & exploited vulnerabilities; NewsBites = weekly news digest; Internet Storm Center = early warning system. MS-ISAC belongs to CIS (NOT FIRST), and CVE is maintained by MITRE (NOT SANS).',
            ru: 'Ловушки экзамена: чётко различайте ресурсы SANS: @RISK — еженедельные новые векторы атак и активные эксплойты; NewsBites — еженедельный дайджест новостей; Internet Storm Center — система раннего предупреждения. MS-ISAC относится к CIS (а не к FIRST), а CVE ведёт MITRE.'
          },
          hook: {
            en: 'Memory Hook: SANS = School & Newspaper (ISC, NewsBites, @RISK, Reading Room). MITRE = CVE Dictionary. FIRST = First Responders Alliance. CIS = Protecting Governments (MS-ISAC). (ISC)² = Diplomas (CISSP). SecurityNewsWire = Breaking News Feed.',
            ru: 'Крючок: SANS — «школа и газета»; MITRE — «словарь CVE»; FIRST — «первые на месте» (союз CSIRT); CIS — «защита госорганов» (MS-ISAC); (ISC)² — «дипломы»; SecurityNewsWire — «лента новостей».'
          }
        },
        {
          id: 'm24-7',
          num: '24.7',
          titleEn: 'MITRE ATT&CK Framework (Tactics, Techniques, Procedures) & Pyramid of Pain',
          titleRu: 'Фреймворк MITRE ATT&CK (тактики, техники, процедуры) и «Пирамида боли»',
          en: '<p><strong>MITRE ATT&amp;CK</strong> (<em>Adversarial Tactics, Techniques, and Common Knowledge</em>) is the global, open-access knowledge base documenting real-world adversary behavior across enterprise, mobile, and ICS environments. Unlike linear kill chains, ATT&amp;CK organizes post-compromise and pre-compromise tradecraft into a living matrix:</p>' +
            '<ul>' +
            '<li><strong>Tactics ("Why" — 14 Enterprise Stages):</strong> The attacker\'s tactical objective at each step: <em>Reconnaissance, Resource Development, Initial Access, Execution, Persistence, Privilege Escalation, Defense Evasion, Credential Access, Discovery, Lateral Movement, Collection, Command &amp; Control, Exfiltration, and Impact</em>.</li>' +
            '<li><strong>Techniques &amp; Sub-techniques ("How"):</strong> The concrete method used to achieve a tactic (e.g., <code>T1566</code> Phishing → <code>T1566.001</code> Spearphishing Attachment; <code>T1059.001</code> PowerShell; <code>T1003.001</code> LSASS Memory).</li>' +
            '<li><strong>Procedures:</strong> The exact real-world implementation, tool flags, and command lines used by a specific threat group (e.g., APT29 or Midnight Blizzard).</li>' +
            '</ul>' +
            '<p>In threat intelligence defense, David Bianco\'s <strong>Pyramid of Pain</strong> explains why ATT&amp;CK matters: from bottom to top—<em>Hash Values (Trivial) → IP Addresses (Easy) → Domain Names (Simple) → Network/Host Artifacts (Annoying) → Tools (Challenging) → <strong>TTPs (Tough!)</strong></em>. Blocking hashes or IPs (IoCs) forces attackers to spend seconds recompiling or switching VPS hosts, whereas detecting and disrupting <strong>TTPs</strong> at the apex forces adversaries to rewrite their entire playbook.</p>',
          ru: '<p><strong>MITRE ATT&amp;CK</strong> (<em>Adversarial Tactics, Techniques, and Common Knowledge</em>) — глобальная база знаний о реальном поведении киберпреступников (для корпоративных сетей, мобильных платформ и АСУ ТП/ICS). Матрица структурирует действия злоумышленника на три уровня:</p>' +
            '<ul>' +
            '<li><strong>Тактики («Зачем» — 14 этапов Enterprise):</strong> цель атакующего на конкретном шаге — <em>Reconnaissance (разведка), Resource Development (подготовка ресурсов), Initial Access (первичный доступ), Execution (выполнение), Persistence (закрепление), Privilege Escalation (повышение привилегий), Defense Evasion (обход защиты), Credential Access (доступ к учётным данным), Discovery (исследование среды), Lateral Movement (горизонтальное перемещение), Collection (сбор), Command &amp; Control (управление), Exfiltration (вывод данных) и Impact (воздействие/ущерб)</em>.</li>' +
            '<li><strong>Техники и субтехники («Как»):</strong> конкретные способы реализации тактики (например, <code>T1566.001</code> вложение в целевом фишинге, <code>T1059.001</code> PowerShell, <code>T1003.001</code> дамп LSASS).</li>' +
            '<li><strong>Процедуры:</strong> точные команды, утилиты и параметры конкретной группировки (например, APT29 или Midnight Blizzard).</li>' +
            '</ul>' +
            '<p>Значимость ATT&amp;CK наглядно показывает <strong>«Пирамида боли» (Pyramid of Pain)</strong> от простого к самому болезненному для атакующего: <em>Хеши (легко сменить) → IP-адреса → Домены → Сетевые/хостовые артефакты → Инструменты → <strong>TTP (сложнее всего изменить!)</strong></em>. Блокируя TTP, защитник делает старую методику группировки нерабочей.</p>',
          table: {
            captionEn: 'Pyramid of Pain & Key MITRE ATT&CK Tactics',
            captionRu: '«Пирамида боли» и ключевые тактики MITRE ATT&CK',
            headersEn: ['Pyramid Level (Bottom -> Top)', 'Defender Cost / Difficulty for Attacker', 'ATT&CK / Detection Mapping'],
            headersRu: ['Уровень пирамиды (снизу вверх)', 'Боль для атакующего при блокировке', 'Связь с ATT&CK / Детектом'],
            rows: [
              ['1. Hash Values (SHA-256/MD5)', 'Trivial (change 1 byte -> new hash)', 'Static IoC blocklists / YARA file hashes'],
              ['2. IP Addresses', 'Easy (spin up new VPS/proxy)', 'Firewall & Talos IP reputation feeds'],
              ['3. Domain Names', 'Simple (register new lookalike domain)', 'DNS sinkholing & threat feeds'],
              ['4. Network / Host Artifacts', 'Annoying (change URI, User-Agent, mutex)', 'Snort/Suricata rules, Zeek & registry rules'],
              ['5. Tools', 'Challenging (rebuild/replace toolset)', 'Detection of Mimikatz, Cobalt Strike, Sliver'],
              ['6. TTPs (Apex)', 'Tough! (must relearn & rebuild playbook)', 'MITRE ATT&CK behavioral analytics / IoA rules']
            ]
          },
          trap: {
            en: 'Exam Trap: Tactics describe WHY an attacker takes an action (e.g., Persistence, Exfiltration); Techniques describe HOW (e.g., Registry Run Keys). Do not confuse hash/IP blocklists (bottom of the Pyramid of Pain) with TTPs (apex of the Pyramid).',
            ru: 'Ловушка экзамена: Тактика (Tactic) отвечает на вопрос ЗАЧЕМ (например, закрепление или эксфильтрация), а Техника (Technique) — КАК именно (например, ключ автозагрузки). Не путайте списки хешей и IP (основание «пирамиды боли») с TTP (вершина пирамиды).'
          },
          hook: {
            en: 'Memory Hook: ATT&CK = Tactic ("Why") + Technique ("How") + Procedure ("Exact command"). Pyramid of Pain: Changing a hash takes 1 second; changing TTPs hurts the attacker most.',
            ru: 'Крючок: ATT&CK = Тактика («зачем») + Техника («как») + Процедура («точная команда»). Пирамида боли: хеш меняется за секунду, а перестроить TTP больнее всего.'
          }
        },
        {
          id: 'm24-8',
          num: '24.8',
          titleEn: 'Malware Analysis & Automated Sandboxing (Static vs. Dynamic & Cisco Threat Grid)',
          titleRu: 'Анализ вредоносного ПО и песочницы (Static vs. Dynamic Analysis, Threat Grid)',
          en: '<p>When threat feeds, email gateways, or EDR agents flag suspicious attachments (such as weaponized <code>.xlsm</code> or <code>.hta</code> files from Lecture 2) or unknown executables, analysts combine <strong>static</strong> and <strong>dynamic</strong> malware analysis to extract IoCs, understand TTPs, and catch zero-day payloads:</p>' +
            '<ul>' +
            '<li><strong>Static Malware Analysis:</strong> Inspects a binary or script <em>without executing it</em>—safe, fast, and ideal for initial triage. Analysts compute cryptographic hashes (SHA-256), extract readable ASCII/Unicode strings (hardcoded URLs, C2 IPs, commands), inspect PE/ELF headers and imported APIs (e.g., <code>VirtualAlloc</code>, <code>WriteProcessMemory</code>), deobfuscate VBA macros or PowerShell scripts, and scan with <strong>YARA rules</strong>. Limitation: heavily packed, encrypted, or polymorphic malware hides its payload until runtime.</li>' +
            '<li><strong>Dynamic Analysis &amp; Sandboxing:</strong> Safely executes the suspect file inside an isolated, instrumented virtual environment (<strong>Sandbox</strong>—such as <strong>Cisco Secure Malware Analytics / Threat Grid</strong>, ANY.RUN, or Cuckoo) to observe live behavioral indicators: spawned child processes, file drops, registry/scheduled-task persistence, mutex creation, API hooks, and DNS/HTTP C2 callbacks. Behavioral sandboxing defeats obfuscation and reveals zero-day threats (much like FireEye\'s signature-less analysis). Limitation: evasive malware checks for VM artifacts, low CPU counts, or mouse inactivity and sleeps before detonating.</li>' +
            '</ul>',
          ru: '<p>Когда почтовый шлюз, EDR или фид перехватывает подозрительный файл (например, вложения <code>.xlsm</code> или <code>.hta</code> из лекции 2), аналитики применяют два взаимодополняющих метода анализа:</p>' +
            '<ul>' +
            '<li><strong>Статический анализ (Static Analysis):</strong> исследование образца <em>без запуска кода</em> — быстро и безопасно. Включает подсчёт хеша (SHA-256), поиск строк (URL, C2-адреса, команды), изучение заголовков PE/ELF и импортируемых функций ОС (<code>VirtualAlloc</code>, <code>WriteProcessMemory</code>), деобфускацию макросов/скриптов и проверку правилами <strong>YARA</strong>. Ограничение: упаковщики (packers) и шифрование скрывают логику до момента запуска.</li>' +
            '<li><strong>Динамический анализ и песочницы (Dynamic Analysis / Sandboxing):</strong> безопасный запуск образца в изолированной контролируемой виртуальной среде (<strong>Sandbox</strong> — например, <strong>Cisco Secure Malware Analytics / Threat Grid</strong>, ANY.RUN, Cuckoo) для фиксации реального поведения: дерево процессов, созданные файлы, изменения реестра, мьютексы, сетевые запросы и обращения к C2. Помогает выявлять упакованные и zero-day угрозы. Ограничение: продвинутый софт проверяет признаки ВМ или ждёт активности пользователя/таймера.</li>' +
            '</ul>',
          table: {
            captionEn: 'Static Analysis vs. Dynamic Sandboxing Comparison',
            captionRu: 'Сравнение статического анализа и динамической песочницы',
            headersEn: ['Dimension', 'Static Malware Analysis', 'Dynamic Analysis (Sandbox)'],
            headersRu: ['Критерий', 'Статический анализ', 'Динамический анализ (Sandbox)'],
            rows: [
              ['Code Execution?', 'NO (inspects file at rest)', 'YES (detonates inside isolated VM)'],
              ['Primary Artifacts', 'SHA-256 hash, strings, PE imports, macros, YARA hits', 'Process trees, registry keys, dropped payloads, C2 traffic'],
              ['Strength vs. Zero-Days', 'Weak if packed/obfuscated/unknown hash', 'Strong: observes live runtime behavior & unpacked payloads'],
              ['Primary Limitation', 'Defeated by packing, encryption & obfuscation', 'Evasive malware may detect VM / sandbox & stay dormant']
            ]
          },
          code: {
            label: 'Static Triage Commands & YARA Behavioral Rule Example',
            content: '# Static Triage (NO execution)\n' +
                     'sha256sum suspect.exe                     # Compute unique IoC hash\n' +
                     'strings -n 6 suspect.exe | grep -i http  # Extract embedded C2 URLs\n\n' +
                     '# Sample YARA Rule for Suspicious Macro / PowerShell Loader\n' +
                     'rule Suspicious_Office_PS_Dropper {\n' +
                     '  strings:\n' +
                     '    $a = "AutoOpen" nocase\n' +
                     '    $b = "powershell -enc" nocase\n' +
                     '  condition:\n' +
                     '    $a and $b\n' +
                     '}'
          },
          trap: {
            en: 'Exam Trap: Static analysis NEVER executes the malware sample; dynamic analysis executes it inside an isolated sandbox. Remember that advanced malware uses anti-sandbox checks (sleep timers, checking VM MACs/mouse activity) to evade dynamic detection.',
            ru: 'Ловушка экзамена: статический анализ НИКОГДА не запускает образец; динамический запускает его в изолированной песочнице. Помните про анти-песочничные техники вредоносов (проверка ВМ, ожидание кликов мыши, долгий sleep).'
          },
          hook: {
            en: 'Memory Hook: Static = X-raying a locked suitcase at the airport without opening it; Dynamic Sandbox = opening the suitcase inside an armored blast chamber to watch what jumps out.',
            ru: 'Крючок: Статический анализ — просветить закрытый чемодан рентгеном в аэропорту; Динамическая песочница — открыть чемодан внутри бронированной взрывной камеры и посмотреть, что произойдёт.'
          }
        }
      ],
      quiz: [
        {
          qEn: 'Which detection rule sets does Cisco Talos maintain, and how does FireEye detect zero-day threats that bypass signature defenses?',
          qRu: 'Какие наборы правил обнаружения поддерживает Cisco Talos и как FireEye выявляет zero-day угрозы без сигнатур?',
          aEn: 'Cisco Talos maintains official incident detection rule sets for Snort.org (IDS), ClamAV (antivirus), and SpamCop (antispam), alongside real-time product feeds and IP/domain Reputation Lookup. FireEye uses a signature-less engine with stateful attack analysis across web, email, and file shares (backed by Helix cloud SIEM/SOAR and Mandiant intelligence).',
          aRu: 'Cisco Talos ведёт наборы правил для Snort.org (IDS), ClamAV (антивирус) и SpamCop (антиспам), а также сервис Reputation Lookup. FireEye применяет бессигнатурный (signature-less) движок со stateful-анализом атак в связке с облачной платформой Helix (SIEM+SOAR) и разведкой Mandiant.'
        },
        {
          qEn: 'What is DHS Automated Indicator Sharing (AIS), and where should an organization host a honeypot?',
          qRu: 'Что такое DHS Automated Indicator Sharing (AIS) и где следует размещать ханипот (honeypot)?',
          aEn: 'DHS AIS is a free US Department of Homeland Security service enabling real-time exchange of threat indicators (malicious IPs, phishing senders) between the federal government and the private sector. Honeypots should be hosted in the cloud, completely isolated from production networks, because attracting active attackers carries inherent risk.',
          aRu: 'DHS AIS — бесплатный сервис Министерства внутренней безопасности США для обмена индикаторами угроз в реальном времени между государством и частным сектором. Ханипоты размещают в облаке, полностью изолированно от производственной сети, так как они притягивают реальных атакующих.'
        },
        {
          qEn: 'What is the primary value of a Threat Intelligence Platform (TIP), and what are the three major CTI data types in Cisco Module 24?',
          qRu: 'В чём главная ценность Threat Intelligence Platform (TIP) и какие три типа данных CTI выделяет модуль 24?',
          aEn: 'Because feeds arrive in overwhelming volumes and disparate formats, a TIP centralizes threat data in one place and—most importantly—presents it in a comprehensible and usable format. The three data types are IOCs (Indicators of Compromise), TTPs (Tools, Techniques, and Procedures), and Reputation information for internet destinations/domains.',
          aRu: 'Главная ценность TIP — сбор данных из множества разноформатных источников в одном месте и представление их в понятном и пригодном для действий виде. Три типа данных: IOC (индикаторы компрометации), TTP (инструменты, техники, процедуры) и Reputation (репутация IP и доменов).'
        },
        {
          qEn: 'Contrast an Indicator of Compromise (IoC) with an Indicator of Attack (IoA), giving a concrete example of each.',
          qRu: 'Сравните Indicator of Compromise (IoC) и Indicator of Attack (IoA) с конкретным примером для каждого.',
          aEn: 'An IoC is reactive forensic evidence that a breach ALREADY occurred (e.g., a malicious SHA-256 hash, C2 IP, or phishing sender address). An IoA is a proactive real-time behavioral signal showing attacker intent DURING an active attack (e.g., Word spawning obfuscated PowerShell or LSASS credential dumping).',
          aRu: 'IoC — реактивная улика того, что взлом уже произошёл (хеш файла, IP-адрес C2, адрес фишинга). IoA — проактивный поведенческий признак атаки в реальном времени (запуск обфусцированного PowerShell из Word или дамп памяти LSASS).'
        },
        {
          qEn: 'Define the distinct roles of STIX, TAXII, CybOX, OpenIOC, MISP, and CVE.',
          qRu: 'Определите роли стандартов STIX, TAXII, CybOX, OpenIOC, MISP и CVE.',
          aEn: 'STIX is the structured language/specification for threat intelligence ("what"); TAXII is the application-layer transport protocol delivering CTI over HTTPS ("how"); CybOX is the schema for observable network/host events (now merged into STIX); OpenIOC is Mandiant\'s XML IOC schema; MISP is the EU-backed open-source IOC sharing platform (6,000+ orgs, exports STIX); CVE is the unique vulnerability naming dictionary maintained by MITRE.',
          aRu: 'STIX — формат/язык описания угроз («что»); TAXII — протокол прикладного уровня поверх HTTPS для доставки STIX («как»); CybOX — схема наблюдаемых событий, вошедшая в STIX; OpenIOC — XML-схема от Mandiant; MISP — открытая платформа обмена IOC от ЕС (6000+ организаций); CVE — словарь уникальных имён уязвимостей от MITRE.'
        },
        {
          qEn: 'Match each community or publication to its role: (a) @RISK, (b) NewsBites, (c) Internet Storm Center, (d) MS-ISAC, (e) FIRST, (f) (ISC)².',
          qRu: 'Соотнесите ресурс или организацию с её функцией: (а) @RISK, (б) NewsBites, (в) Internet Storm Center, (г) MS-ISAC, (д) FIRST, (е) (ISC)².',
          aEn: '(a) SANS weekly digest of new attack vectors and actively exploited flaws; (b) SANS weekly cybersecurity news digest; (c) SANS internet early warning system; (d) CIS 24/7 warning & IR center for SLTT governments; (e) Global alliance of CSIRT/incident response teams; (f) Vendor-neutral training & certification body (CISSP, 75,000+ pros).',
          aRu: '(а) Еженедельный обзор новых векторов атак и активных эксплойтов от SANS; (б) Еженедельный дайджест новостей SANS; (в) Система раннего предупреждения SANS; (г) Центр предупреждения 24/7 от CIS для госорганов SLTT; (д) Международный союз команд реагирования CSIRT; (е) Вендор-нейтральное обучение и сертификация (CISSP, 75 000+ специалистов).'
        },
        {
          qEn: 'How do MITRE ATT&CK Tactics/Techniques and the Pyramid of Pain guide defenders, and how do Static and Dynamic Malware Analysis work together?',
          qRu: 'Как матрица MITRE ATT&CK и «Пирамида боли» помогают защитникам и как дополняют друг друга статический и динамический анализ вредоносного ПО?',
          aEn: 'MITRE ATT&CK maps attacker Tactics ("why") and Techniques ("how"), targeting TTPs at the apex of the Pyramid of Pain—the hardest layer for adversaries to change (unlike hashes/IPs). Static analysis safely inspects files without running them (hashes, strings, PE headers, YARA), while dynamic sandboxing (e.g., Threat Grid) executes binaries in an isolated VM to reveal runtime behaviors, unpacked payloads, and C2 callbacks.',
          aRu: 'MITRE ATT&CK описывает тактики («зачем») и техники («как»), позволяя блокировать TTP на вершине «пирамиды боли» (их сложнее всего сменить, в отличие от хешей и IP). Статический анализ изучает файл без запуска (хеши, строки, заголовки, YARA), а динамическая песочница (Threat Grid) запускает образец в изолированной ВМ для фиксации реального поведения и C2-трафика.'
        }
      ]
    }
  );
})();
