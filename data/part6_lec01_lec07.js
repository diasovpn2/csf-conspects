(function () {
  'use strict';

  window.CSF_TOPICS = window.CSF_TOPICS || [];

  window.CSF_TOPICS.push(
    {
      id: 'lec01',
      part: 'part6',
      code: 'L01',
      lectures: ['L01'],
      titleEn: 'Lecture 1 — IS vs. CS Differences, CIA Triad & Legislation of the Republic of Kazakhstan',
      titleRu: 'Лекция 1 — Различия ИБ и КБ, триада CIA и обзор законодательства РК',
      summaryEn: 'Complete slide-by-slide conspect of KBTU Lecture 1 (38 slides, Prof. Assel K. Mukasheva): Information Security vs. Cybersecurity, society-scale IS challenges, Availability time factor, Static vs. Dynamic Integrity, Confidentiality interdependence, 3 security regime levels, Kazakhstan legislation (National Security Law 20%/10%/49% limits & 19 threats, Law No. 94-V on Personal Data, State vs. Official Secrets), and ITU-T X.800 (5 services × 8 mechanisms matrix, 3 administration areas, 5 continuity measures).',
      summaryRu: 'Полный послайдовый конспект лекции 1 КБТУ (38 слайдов, проф. А.К. Мукашева): различия информационной безопасности (ИБ) и кибербезопасности (КБ), фактор времени доступности, статическая и динамическая целостность, взаимозависимость CIA, 3 уровня формирования режима ИБ, законодательство РК (Закон «О национальной безопасности» с порогами 20%/10%/49% и 19 угрозами, Закон № 94-V о персональных данных, государственная и служебная тайна) и рекомендация ITU-T X.800 (матрица 5 сервисов × 8 механизмов, администрирование, 5 мер непрерывности).',
      tags: ['l01', 'is-vs-cs', 'cia-triad', 'static-dynamic-integrity', 'kazakhstan-law', 'law-94-v', 'state-secrets', 'itu-t-x800'],
      sections: [
        {
          id: 'lec01-1',
          num: '1.1',
          titleEn: 'IS vs. CS Differences, Information Society & Dynamic Response Mechanisms (Slides 1–6)',
          titleRu: 'Различия ИБ и КБ, информационное общество и механизмы генерации решений (Слайды 1–6)',
          en: '<p><strong>Information Security (IS)</strong> is defined as the protection of information and its supporting infrastructure from accidental or intentional impacts of a <em>natural or artificial</em> nature that may cause damage to the owners or users of information. Its organizational purpose is to safeguard intellectual property, customer data, trade secrets, proprietary information, and other valuable assets from unauthorized access, use, or disclosure. Crucially, IS is <strong>not limited solely to protection against unauthorized access</strong>—it is a fundamentally broader concept encompassing physical, legal, human, and natural threats across paper, verbal, and digital carriers.</p>' +
              '<p><strong>Cybersecurity (CS)</strong> is the process of protecting networks, systems, and data from unauthorized access, modification, and destruction. It acts as an umbrella term for related technical disciplines and technologies following a three-stage operational chain: <code>risk analysis → detection and response → defense</code>. Both fields overlap on three core points: (1) addressing data security threats from any source, (2) protecting data as it travels across networks or devices, and (3) hardening devices against hackers and unscrupulous actors. In summary, <strong>IS</strong> protects data and ensures CIA broadly, whereas <strong>CS</strong> specifically protects networks, systems, and digital data from cyber threats and attacks.</p>' +
              '<p><strong>Information Society &amp; Adaptation Imperative (Slides 2, 5–6):</strong> As modern society adopts mass automated processing, IS becomes a society-wide problem whose tasks differ significantly across categories of subjects. Because IT develops at an unprecedented pace, <em>static artifacts</em> (individual laws, training courses, or hardware/software products) quickly age; therefore, IS prioritizes <strong>mechanisms for generating new solutions</strong> capable of anticipating and countering emerging threats. <strong>Information protection</strong> is defined as the concrete set of measures aimed at ensuring information security.</p>',
          ru: '<p><strong>Информационная безопасность (ИБ, Information Security)</strong> — это защищённость информации и поддерживающей инфраструктуры от случайных или преднамеренных воздействий <em>естественного или искусственного характера</em>, которые могут нанести ущерб владельцам или пользователям информации. Цель ИБ в организации — защита интеллектуальной собственности, данных клиентов, коммерческой тайны, проприетарных сведений и ценных активов. Принципиально важно, что ИБ <strong>не сводится только к защите от несанкционированного доступа (НСД)</strong> — это существенно более широкое понятие, охватывающее любые носители и воздействия.</p>' +
              '<p><strong>Кибербезопасность (КБ, Cybersecurity)</strong> — процесс защиты сетей, систем и данных от несанкционированного доступа, изменения и уничтожения; зонтичный термин для технологий и дисциплин, работающих по цепочке: <code>анализ рисков → обнаружение и реагирование → защита</code>. Обе области сходятся в трёх пунктах: рассматривают угрозы данным из любых источников, защищают данные при передаче по сетям и устройствам и защищают сами устройства от атак злоумышленников. Итог: <strong>ИБ</strong> нацелена на защиту данных и обеспечение CIA в целом, а <strong>КБ</strong> — на защиту сетей, систем и цифровых данных от киберугроз и кибератак.</p>' +
              '<p><strong>Проблема информационного общества и динамика ИТ (Слайды 2, 5–6):</strong> Массовая автоматизация делает ИБ общественной проблемой, причём задачи для разных категорий субъектов сильно различаются. Поскольку ИТ развиваются беспрецедентно быстро, устаревают не столько отдельные решения (законы, курсы, ПАК), сколько важны <strong>механизмы генерации новых решений</strong>, позволяющие адекватно отвечать на угрозы и упреждать их. Под <strong>защитой информации</strong> понимается комплекс мер, направленных на обеспечение ИБ.</p>',
          table: {
            captionEn: 'Comparison of Information Security (IS) vs. Cybersecurity (CS)',
            captionRu: 'Сравнение информационной безопасности (ИБ) и кибербезопасности (КБ)',
            headersEn: ['Dimension', 'Information Security (IS)', 'Cybersecurity (CS)'],
            headersRu: ['Критерий', 'Информационная безопасность (ИБ)', 'Кибербезопасность (КБ)'],
            rows: [
              ['Scope', 'Information (digital, paper, human, physical) + supporting infrastructure', 'Networks, IT systems, and digital data in cyberspace'],
              ['Threat Sources', 'Accidental or intentional, natural (disasters) or artificial', 'Cyber threats, unauthorized digital access, modification, destruction'],
              ['Core Pipeline / Goal', 'Broad protection of CIA, legal rights, IP, and trade secrets', 'Risk analysis → Detection and response → Defense'],
              ['Relationship', 'Broader umbrella concept (not limited to NSD / unauthorized access)', 'Specialized digital/network subset within IS']
            ]
          },
          trap: {
            en: 'Exam Trap: Treating "Information Security" as identical to "protection against unauthorized access (NSD)" or limited only to computers. Slide 6 explicitly stresses IS is fundamentally broader and covers natural/accidental impacts and non-digital assets.',
            ru: 'Ловушка экзамена: считать ИБ синонимом защиты от НСД или ограничивать её только компьютерами. Слайд 6 подчёркивает, что ИБ принципиально шире и охватывает естественные, случайные воздействия и любые носители.'
          },
          hook: {
            en: 'Memory Hook: IS = Information + Infrastructure (Any carrier, Natural + Artificial). CS = Cyberspace (Risk → Detect/Respond → Defend).',
            ru: 'Крючок: ИБ = Информация + Инфраструктура (любые носители, природа + человек). КБ = Киберпространство (Анализ рисков → Обнаружение → Защита).'
          }
        },
        {
          id: 'lec01-2',
          num: '1.2',
          titleEn: 'CIA Triad Deep Dive: Availability (Time Factor), Static vs. Dynamic Integrity & Confidentiality (Slides 7–13)',
          titleRu: 'Триада CIA: фактор времени доступности, статическая/динамическая целостность и конфиденциальность (Слайды 7–13)',
          en: '<p>Information security relies on a systematic, integrated solution of three <strong>equivalent components</strong> (Slide 7): <strong>Confidentiality</strong>, <strong>Integrity</strong>, and <strong>Availability</strong> (Accessibility). Violating any one category undermines IS as a whole and can render the other two useless.</p>' +
              '<ul>' +
                '<li><strong>Availability (Accessibility, Slides 8–9):</strong> A guarantee that required information or an information service will be available to the user <em>within a certain time</em>. Prolonged inaccessibility harms management systems (production, transport) and public services (rail/airline ticket sales, banking, Internet access), causing both <strong>material and moral consequences</strong>. Crucially, the <strong>time factor</strong> determines meaning: receiving a pre-ordered airplane ticket after the flight departs—or yesterday’s weather forecast—loses all value even if the data arrives later.</li>' +
                '<li><strong>Integrity (Slide 10):</strong> A guarantee that information exists in its original form with no unauthorized changes during storage or transmission. Subdivided into two types: (1) <strong>Static integrity</strong>—invariability of information objects from their initial state fixed by the author/source; (2) <strong>Dynamic integrity</strong>—correct execution of complex actions with information flows (analyzing message streams to spot invalid messages, controlling transmission correctness, and confirming individual messages). Violation leads to <em>falsification</em>.</li>' +
                '<li><strong>Confidentiality (Slides 11–12):</strong> A guarantee that specific information (production technology, software products, employee profiles, and especially system passwords) is accessible only to the intended circle of persons. Violation leads to <em>disclosure</em>.</li>' +
              '</ul>' +
              '<p><strong>CIA Interdependence Example (Slide 12):</strong> Stealing a computer password (breach of <strong>Confidentiality</strong>) enables an attacker to lock the computer or destroy data (breach of <strong>Availability</strong>) or alter data in memory (breach of <strong>Integrity</strong>). Slide 11 diagrams mutual arrows linking <em>Information Availability</em>, <em>Integrity of Information</em>, and <em>Data Privacy</em>.</p>',
          ru: '<p>Обеспечение ИБ в большинстве случаев требует комплексного решения трёх <strong>равнозначных задач</strong> (Слайд 7): <strong>конфиденциальности</strong>, <strong>целостности</strong> и <strong>доступности</strong> информации. Нарушение любой одной категории ведёт к нарушению ИБ в целом и способно обесценить две остальные.</p>' +
              '<ul>' +
                '<li><strong>Доступность (Accessibility/Availability, Слайды 8–9):</strong> гарантия того, что требуемая информация или сервис будут доступны пользователю <em>в течение определённого времени</em>. Длительная недоступность систем управления (производство, транспорт) или массовых сервисов (продажа ж/д и авиабилетов, банкинг, доступ в Интернет) ведёт к <strong>материальным и моральным последствиям</strong>. Принципиален <strong>фактор времени</strong>: получение заказанного авиабилета после вылета самолёта или вчерашнего прогноза погоды полностью теряет смысл.</li>' +
                '<li><strong>Целостность (Integrity, Слайд 10):</strong> гарантия существования информации в исходном виде без несанкционированных изменений при хранении или передаче. Делится на два вида: (1) <strong>статическая целостность</strong> — неизменность информационных объектов относительно исходного состояния, заданного автором/источником; (2) <strong>динамическая целостность</strong> — корректное выполнение сложных действий с информационными потоками (анализ потока сообщений для выявления некорректных, контроль правильности передачи, подтверждение отдельных сообщений). Нарушение ведёт к <em>фальсификации</em>.</li>' +
                '<li><strong>Конфиденциальность (Confidentiality, Слайды 11–12):</strong> гарантия доступности информации (технологий производства, ПО, анкет сотрудников и обязательно паролей доступа) только кругу лиц, для которых она предназначена. Нарушение ведёт к <em>разглашению</em>.</li>' +
              '</ul>' +
              '<p><strong>Взаимосвязь компонентов (Слайд 12):</strong> Кража пароля от компьютера (нарушение <strong>конфиденциальности</strong>) позволяет злоумышленнику заблокировать систему и уничтожить файлы (нарушение <strong>доступности</strong>) либо подменить данные в памяти (нарушение <strong>целостности</strong>).</p>',
          table: {
            captionEn: 'CIA Components, Violation Outcomes & Subtypes (Slides 7–13)',
            captionRu: 'Компоненты CIA, последствия нарушений и подтипы (Слайды 7–13)',
            headersEn: ['Component', 'Core Guarantee', 'Violation Consequence', 'Lecture-Specific Detail'],
            headersRu: ['Компонент', 'Гарантия', 'Последствие нарушения', 'Специфика лекции'],
            rows: [
              ['Confidentiality', 'Available only to intended recipients', 'Disclosure of information', 'Includes trade tech, employee profiles, and system passwords'],
              ['Integrity', 'No unauthorized change in storage/transit', 'Falsification of information', 'Static (object unchanged) vs. Dynamic (validating message flows)'],
              ['Availability', 'Accessible to user within required timeframe', 'Denial of access (material & moral harm)', 'Time factor: late flight ticket or yesterday’s weather is worthless']
            ]
          },
          trap: {
            en: 'Exam Trap: Confusing Static vs. Dynamic Integrity. Static integrity checks stored/initial object immutability; Dynamic integrity governs message flows, error detection in transit, and per-message confirmation.',
            ru: 'Ловушка экзамена: путать статическую и динамическую целостность. Статическая — неизменность объекта от исходного состояния автора; динамическая — контроль потоков сообщений, выявление сбойных пакетов и подтверждение доставки.'
          },
          hook: {
            en: 'Memory Hook: "Ticket after takeoff = 0 Availability; Message-flow check = Dynamic Integrity; Stolen password cascades into all 3 CIA failures."',
            ru: 'Крючок: «Билет после вылета = нулевая доступность; контроль потока сообщений = динамическая целостность; кража пароля рушит все 3 угла CIA».'
          }
        },
        {
          id: 'lec01-3',
          num: '1.3',
          titleEn: 'Broad vs. Narrow IS Objectives & Three-Level Regime Formation (Slides 14–18)',
          titleRu: 'Задачи ИБ в широком/узком смысле и три уровня формирования режима ИБ (Слайды 14–18)',
          en: '<p>The lecture distinguishes <strong>broad societal objectives</strong> of IS (Slide 15) from <strong>narrow technical tasks</strong> (Slide 16):</p>' +
              '<ul>' +
                '<li><strong>Broad IS Objectives (4 pillars):</strong> (1) Protection of <em>state secrets</em> (confidential state-owned info) from unauthorized access, manipulation, and destruction; (2) Protection of <em>citizens’ rights</em> to own, dispose of, and manage their own information; (3) Protection of <em>entrepreneurs’ rights</em> during commercial activities; (4) Protection of <em>constitutional rights of citizens</em> to secrecy of correspondence, negotiations, and personal privacy.</li>' +
                '<li><strong>Narrow IS Tasks (2 pillars):</strong> A set of methods/means protecting information and its material carriers to ensure CIA, specifically protecting technical and software means of informatization against: (1) <em>erroneous personnel actions, technogenic impacts, and natural disasters</em>; and (2) <em>intentional impacts</em>.</li>' +
              '</ul>' +
              '<p><strong>Three Levels of IS Regime Formation (Slides 14, 17–18):</strong> The system of IS formation is multilevel and varies across countries depending on scientific potential, informatization penetration, industrial base, general culture, and behavioral norms:</p>' +
              '<ol>' +
                '<li><strong>Legislative-legal level:</strong> Legislative and regulatory acts establishing the legal status of subjects of information relations, subjects and objects of protection, and permissible protection methods, forms, and ways.</li>' +
                '<li><strong>Administrative (organizational) level:</strong> Mutually coordinated activities and technical-organizational measures implementing practical protection mechanisms during creation and operation of information protection systems.</li>' +
                '<li><strong>Software and hardware (program-technical) level:</strong> Divided into three concrete sublevels—<strong>physical</strong>, <strong>technical (hardware)</strong>, and <strong>program (software)</strong>.</li>' +
              '</ol>',
          ru: '<p>В лекции чётко разделены задачи ИБ <strong>в широком смысле</strong> (Слайд 15) и <strong>в узком смысле</strong> (Слайд 16):</p>' +
              '<ul>' +
                '<li><strong>Задачи ИБ в широком смысле (4 пункта):</strong> (1) защита <em>государственных секретов</em> (собственности государства) от НСД, манипуляций и уничтожения; (2) защита <em>прав граждан</em> владеть, распоряжаться и управлять принадлежащей им информацией; (3) защита <em>прав предпринимателей</em> в коммерческой деятельности; (4) защита <em>конституционных прав граждан</em> на тайну переписки, переговоров и личную неприкосновенность.</li>' +
                '<li><strong>Задачи ИБ в узком смысле (2 пункта):</strong> совокупность методов и средств защиты информации и её материальных носителей для обеспечения CIA — защита программно-технических средств информатизации от: (1) <em>ошибочных действий персонала, техногенных воздействий и стихийных бедствий</em>; (2) <em>преднамеренных воздействий</em>.</li>' +
              '</ul>' +
              '<p><strong>Три уровня формирования режима ИБ (Слайды 14, 17–18):</strong> Содержание режима ИБ зависит от научного потенциала страны, степени информатизации, промышленной базы, культуры и норм поведения и строится на трёх уровнях:</p>' +
              '<ol>' +
                '<li><strong>Законодательно-правовой уровень:</strong> законы и НПА, закрепляющие правовой статус субъектов информационных отношений, объектов и субъектов защиты, формы и способы защиты.</li>' +
                '<li><strong>Административный (организационный) уровень:</strong> взаимно согласованная деятельность и организационно-технические мероприятия, реализующие практические механизмы защиты при создании и эксплуатации СЗИ.</li>' +
                '<li><strong>Программно-технический уровень:</strong> включает три подуровня — <strong>физический</strong>, <strong>технический (аппаратный)</strong> и <strong>программный</strong>.</li>' +
              '</ol>',
          table: {
            captionEn: 'Three Levels of the Information Security Regime (Slide 18)',
            captionRu: 'Три уровня режима информационной безопасности (Слайд 18)',
            headersEn: ['Regime Level', 'Primary Function', 'Sublevels / Examples'],
            headersRu: ['Уровень режима ИБ', 'Основное назначение', 'Подуровни / примеры'],
            rows: [
              ['1. Legislative-legal', 'Define legal status of subjects, objects, methods, and liability', 'Constitution, National Security Law, Law 94-V, State Secrets Law'],
              ['2. Administrative (organizational)', 'Coordinate practical protection mechanisms in system lifecycle', 'Security policies, access procedures, audits, staff training'],
              ['3. Software and hardware', 'Technical enforcement of security controls', 'Three sublevels: Physical, Technical (hardware), Program (software)']
            ]
          },
          hook: {
            en: 'Memory Hook: Three regime levels = Law (rules) → Admin (people/process) → Tech (Physical + Hardware + Software).',
            ru: 'Крючок: Три уровня режима = Право (нормы) → Администрирование (организация) → ПАК (Физический + Аппаратный + Программный).'
          }
        },
        {
          id: 'lec01-4',
          num: '1.4',
          titleEn: 'RK Law "On National Security": 8 Duties & 8 Prohibitions (20% / 10% / 49% Limits) (Slides 19–25)',
          titleRu: 'Закон РК «О национальной безопасности»: 8 направлений и 8 запретов (пороги 20% / 10% / 49%) (Слайды 19–25)',
          en: '<p>In the Republic of Kazakhstan, information security is legally treated as an <strong>integral part of national security</strong>—a state of protection of RK’s information space and the rights/interests of citizens, society, and the state ensuring sustainable development and <strong>information independence</strong> (Slide 19).</p>' +
              '<p><strong>Eight Mandated State Actions under the Law "On National Security" (Slides 20–22):</strong> (1) prevent RK information dependence; (2) prevent information expansion and blockade by foreign states/orgs/individuals; (3) prevent information isolation of the President, Parliament, Government, and national security forces; (4) ensure uninterrupted, stable operation of communication networks including during special periods, natural/man-made emergencies, and quarantines; (5) detect, prevent, and suppress leakage/loss of state and other legally protected secrets; (6) prevent deliberate distortion/dissemination of inaccurate info harming public/individual consciousness; (7) maintain and develop protection of state electronic info resources, systems, and <em>critical objects of information and communication infrastructure</em>; (8) detect and disorganize hidden information influence on state decision-making.</p>' +
              '<p><strong>Eight Explicit Prohibitions Interfering with IS (Slides 23–25) — High-Yield Exam Numbers:</strong></p>' +
              '<ol>' +
                '<li>Distribution in RK of foreign printed/mass-media products undermining national security.</li>' +
                '<li>Disclosure of state secrets and other secrets protected by law.</li>' +
                '<li>Foreign individuals/legal entities or stateless persons directly/indirectly owning, using, disposing of, or managing <strong>more than 20%</strong> of shares/stakes/units in a legal entity owning a mass media outlet in RK.</li>' +
                '<li>Management or operation of <strong>trunk communication lines</strong> by foreigners, stateless persons, or foreign legal entities without establishing an RK legal entity.</li>' +
                '<li>Creation and operation on RK territory of communication networks whose <strong>control center is located outside RK</strong>.</li>' +
                '<li>Acquiring (individually or as a group) <strong>more than 10%</strong> of voting shares/units in an organization managing/operating a <strong>long-distance and/or international communication line</strong> without consent of both the authorized communications/info body and national security bodies.</li>' +
                '<li>Foreigners, stateless persons, and foreign legal entities directly/indirectly owning or managing in aggregate <strong>more than 49%</strong> of voting shares/units of a long-distance/international telecom operator owning <strong>terrestrial (cable, fiber-optic, radio-relay)</strong> lines without a positive <strong>Government of RK decision</strong> based on the authorized body’s conclusion and consent.</li>' +
                '<li>Commissioning communication networks that fail regulatory requirements for <strong>operational and investigative measures</strong>.</li>' +
              '</ol>',
          ru: '<p>В Республике Казахстан ИБ рассматривается как <strong>неотъемлемая часть национальной безопасности</strong> — состояние защищённости информационного пространства РК, прав и интересов человека, общества и государства, обеспечивающее устойчивое развитие и <strong>информационную независимость</strong> страны (Слайд 19).</p>' +
              '<p><strong>Восемь направлений обеспечения ИБ по Закону «О национальной безопасности» (Слайды 20–22):</strong> (1) предотвращение информационной зависимости РК; (2) недопущение информационной экспансии и блокады; (3) недопущение информационной изоляции Президента, Парламента, Правительства и сил нацбезопасности; (4) бесперебойная работа сетей связи в особые периоды, при ЧС и карантинах; (5) выявление и пресечение утечек госсекретов; (6) пресечение преднамеренного искажения информации во вред общественному/индивидуальному сознанию; (7) защита информресурсов и <em>критически важных объектов ИКТ-инфраструктуры</em>; (8) выявление и дезорганизация скрытого информационного воздействия на принятие гос. решений.</p>' +
              '<p><strong>Восемь прямых запретов (Слайды 23–25) — ключевые проценты для экзамена:</strong></p>' +
              '<ol>' +
                '<li>Распространение на территории РК продукции иностранных СМИ, подрывающей нацбезопасность.</li>' +
                '<li>Разглашение государственных и иных охраняемых законом тайн.</li>' +
                '<li>Владение/управление иностранцами, лицами без гражданства или иностранными юрлицами прямо или косвенно <strong>более 20%</strong> акций (долей, паёв) юрлица — собственника СМИ в РК.</li>' +
                '<li>Управление/эксплуатация <strong>магистральных линий связи</strong> иностранцами или иностранными юрлицами без создания юрлица на территории РК.</li>' +
                '<li>Создание и эксплуатация в РК сетей связи, <strong>центр управления которыми расположен за пределами РК</strong>.</li>' +
                '<li>Приобретение (самостоятельно или группой лиц) <strong>более 10%</strong> голосующих акций организации-оператора <strong>междугородной и/или международной связи</strong> без согласия уполномоченного органа и органов национальной безопасности.</li>' +
                '<li>Совокупное владение/управление иностранцами и иностранными юрлицами <strong>более 49%</strong> голосующих акций оператора междугородной/международной связи, владеющего <strong>наземными (кабельными, ВОЛС, радиорелейными)</strong> линиями связи, без положительного решения <strong>Правительства РК</strong> и согласия уполномоченного органа.</li>' +
                '<li>Ввод в эксплуатацию сетей связи, не соответствующих требованиям по обеспечению <strong>оперативно-розыскных мероприятий</strong>.</li>' +
              '</ol>',
          table: {
            captionEn: 'Kazakhstan Ownership & Control Thresholds in RK National Security Law (Slides 23–25)',
            captionRu: 'Пороговые ограничения владения и управления по Закону РК «О нацбезопасности»',
            headersEn: ['Threshold / Rule', 'Subject / Target Sector', 'Required Condition / Prohibition'],
            headersRu: ['Порог / правило', 'Сфера применения', 'Условие или запрет'],
            rows: [
              ['> 20% shares/stakes', 'Legal entity owning Mass Media (СМИ) in RK', 'Strictly prohibited for foreigners, stateless persons, and foreign legal entities'],
              ['> 10% voting shares', 'Long-distance / international telecom operator', 'Prohibited for any person/group without consent of authorized body + national security bodies'],
              ['> 49% aggregate voting shares', 'Long-distance / international operator with terrestrial (fiber/cable/radio-relay) lines', 'Prohibited for foreigners without positive Government of RK decision + authorized body consent'],
              ['0% (Mandatory RK entity & local center)', 'Trunk lines & communication network control centers', 'Cannot operate trunk lines without RK legal entity; control center cannot be outside RK']
            ]
          },
          trap: {
            en: 'Exam Trap: Mixing up the three percentages: 20% = foreign cap on RK mass media; 10% = acquisition threshold requiring regulator + national security consent in long-distance/intl telecom; 49% = aggregate foreign cap on terrestrial long-distance/intl telecom operators without Government approval.',
            ru: 'Ловушка экзамена: перепутать три порога: 20% — лимит для иностранцев в СМИ; 10% — покупка голосующих акций оператора дальней/международной связи без согласия регулятора и КНБ/органов нацбезопасности; 49% — совокупный иностранный порог для наземных линий (кабель/ВОЛС/РРЛ) без решения Правительства РК.'
          },
          hook: {
            en: 'Memory Hook: "10% = Ask Security, 20% = Media Cap, 49% = Terrestrial Telecom Cap (Gov decision)."',
            ru: 'Крючок: «10% — согласие нацбезопасности (связь), 20% — предел в СМИ, 49% — предел для иностранцев в наземной связи (решение Правительства)».'
          }
        },
        {
          id: 'lec01-5',
          num: '1.5',
          titleEn: 'RK Concept of IS, Law No. 94-V (Personal Data), 19 Threats & Law "On State Secrets" (Slides 26–31)',
          titleRu: 'Концепция ИБ РК, Закон № 94-V, 19 угроз ИБ и Закон «О государственных секретах» (Слайды 26–31)',
          en: '<p><strong>RK Concept of Information Security &amp; Law No. 94-V (Slide 26):</strong> Kazakhstan’s Concept of IS defines (1) main provisions of the state IS strategy, definitions, and terms; (2) analysis of current situation, state goals/objectives, and expected results; and (3) basic principles and general approaches to IS. Alongside it sits the <strong>Law of RK dated May 21, 2013 No. 94-V "On personal data and its protection"</strong>, which rests on the Constitution of RK and specifies that <em>if a ratified international treaty establishes different rules, the international treaty applies</em>.</p>' +
              '<p><strong>All 19 Threats to Information Security in RK Legislation (Slides 27–29):</strong></p>' +
              '<ol>' +
                '<li>Imperfection of the IS system and disruption of <strong>critical informatization objects</strong>.</li>' +
                '<li>Low level of production, introduction, and use of modern ICT failing society’s needs.</li>' +
                '<li>Dependence of RK on <strong>import of IT</strong>, informatization means, and info protection tools.</li>' +
                '<li>Growing information confrontation between world power centers and foreign struggle in info space.</li>' +
                '<li>Unconstructive policy of foreign states in global info monitoring, dissemination, and new IT.</li>' +
                '<li>Development of <strong>information manipulation technologies</strong>.</li>' +
                '<li>Destructive information impact on public consciousness and state institutions.</li>' +
                '<li>Dissemination of inaccurate or deliberately distorted info harming RK national interests.</li>' +
                '<li>Openness and vulnerability of the national information space to external influence.</li>' +
                '<li>Insufficient efficiency of information support of state policy.</li>' +
                '<li>Weak protection and low competitiveness of the national information space.</li>' +
                '<li>Inconsistency of national content quality with Kazakh society’s needs and world standards.</li>' +
                '<li>Growth of crime (including transnational) and extremist/terrorist activities using ICT.</li>' +
                '<li>Attempts of unauthorized access from outside to RK information resources.</li>' +
                '<li>Activities of foreign intelligence/special services and foreign political/economic structures against RK.</li>' +
                '<li>Violations of the <strong>secrecy mode</strong> with state secrets, plus deliberate illegal acts and unintentional errors with restricted info.</li>' +
                '<li>Insufficient development of legal regulation in the information sphere.</li>' +
                '<li>Natural disasters and catastrophes.</li>' +
                '<li>Unlawful actions of state structures violating legal rights/interests of individuals, legal entities, and the state.</li>' +
              '</ol>' +
              '<p><strong>Law "On State Secrets" (Slides 30–31):</strong> Establishes the legal regime for state secrets (both state and official secrets) across military, economic, scientific-technical, foreign-economic, foreign-policy, intelligence, counterintelligence, and operational-investigative activities. Crucially, the law distinguishes two tiers: <strong>State secret</strong> = information of military, economic, political, or other nature whose disclosure/loss damages the <em>national security of RK</em>; <strong>Official secret</strong> = separate data that may be included in a state secret, whose disclosure/loss damages <em>national interests of the state or interests of state bodies and organizations of RK</em>.</p>',
          ru: '<p><strong>Концепция ИБ РК и Закон № 94-V (Слайд 26):</strong> Концепция ИБ содержит: (1) основные положения госстратегии, определения и термины; (2) анализ текущей ситуации, цели, задачи и ожидаемые результаты; (3) базовые принципы и общие подходы к ИБ. <strong>Закон РК от 21 мая 2013 года № 94-V «О персональных данных и их защите»</strong> опирается на Конституцию РК и устанавливает приоритет: <em>если ратифицированным международным договором установлены иные правила, применяются правила международного договора</em>.</p>' +
              '<p><strong>Все 19 угроз ИБ по законодательству РК (Слайды 27–29):</strong></p>' +
              '<ol>' +
                '<li>Несовершенство системы ИБ и нарушение функционирования <strong>критически важных объектов информатизации</strong>.</li>' +
                '<li>Низкий уровень производства, внедрения и использования современных ИКТ.</li>' +
                '<li>Зависимость РК от <strong>импорта ИТ</strong>, средств информатизации и защиты информации.</li>' +
                '<li>Рост информационного противоборства мировых центров силы.</li>' +
                '<li>Неконструктивная политика иностранных государств в глобальном инфомониторинге.</li>' +
                '<li>Развитие технологий <strong>манипулирования информацией</strong>.</li>' +
                '<li>Возможность деструктивного воздействия на общественное сознание и госинституты.</li>' +
                '<li>Распространение недостоверной или преднамеренно искажённой информации.</li>' +
                '<li>Открытость и уязвимость национального информационного пространства извне.</li>' +
                '<li>Недостаточная эффективность информационного сопровождения госполитики.</li>' +
                '<li>Слабая защищённость и низкая конкурентоспособность национального инфопространства.</li>' +
                '<li>Несоответствие качества национального контента запросам общества и мировому уровню.</li>' +
                '<li>Рост преступности (вкл. транснациональную), экстремизма и терроризма с использованием ИКТ.</li>' +
                '<li>Попытки внешнего несанкционированного доступа к информресурсам РК.</li>' +
                '<li>Деятельность иностранных спецслужб, политических и экономических структур против интересов РК.</li>' +
                '<li>Нарушения <strong>режима секретности</strong> при работе с госсекретами, умышленные нарушения и неумышленные ошибки при работе с информацией ограниченного доступа.</li>' +
                '<li>Недостаточное развитие правового регулирования в инфосфере.</li>' +
                '<li>Стихийные бедствия и катастрофы.</li>' +
                '<li>Противоправные действия госструктур, нарушающие права граждан, юрлиц и государства.</li>' +
              '</ol>' +
              '<p><strong>Закон «О государственных секретах» (Слайды 30–31):</strong> Разделяет понятия: <strong>Государственная тайна</strong> — сведения военного, экономического, политического и иного характера, разглашение/утрата которых наносит ущерб <em>национальной безопасности РК</em>; <strong>Служебная тайна</strong> — сведения в виде отдельных данных, которые могут входить в состав гостайны и разглашение/утрата которых наносит ущерб <em>национальным интересам государства, интересам госорганов и организаций РК</em>.</p>',
          table: {
            captionEn: 'State Secret vs. Official Secret under RK Law "On State Secrets" (Slide 30)',
            captionRu: 'Государственная тайна vs Служебная тайна по Закону РК (Слайд 30)',
            headersEn: ['Category', 'Nature of Information', 'Damage Threshold upon Disclosure/Loss'],
            headersRu: ['Категория', 'Характер сведений', 'Масштаб ущерба при разглашении/утрате'],
            rows: [
              ['State Secrets (umbrella)', 'Protected state + official secrets in military, economic, scientific, foreign policy, intelligence, counterintelligence', 'General legal regime restricting dissemination under RK Law'],
              ['State Secret (государственная тайна)', 'Military, economic, political, and other strategic info', 'Causes or may cause damage to National Security of RK'],
              ['Official Secret (служебная тайна)', 'Separate data that may be included in a state secret', 'May cause damage to national interests or interests of RK state bodies and organizations']
            ]
          },
          trap: {
            en: 'Exam Trap: Under Law No. 94-V, domestic regulations do NOT override a ratified international treaty—ratified treaties take precedence. Also, "State Secret" damages RK National Security, whereas "Official Secret" is separate component data damaging state bodies/organizations or national interests.',
            ru: 'Ловушка экзамена: по Закону № 94-V международный договор, ратифицированный РК, имеет приоритет над внутренними нормами закона. Также различайте гостайну (ущерб нацбезопасности РК) и служебную тайну (отдельные данные, ущерб интересам госорганов/организаций).'
          }
        },
        {
          id: 'lec01-6',
          num: '1.6',
          titleEn: 'ITU-T X.800: 5 Security Services × 8 Mechanisms Matrix, Administration & 5 Continuity Measures (Slides 32–38)',
          titleRu: 'ITU-T X.800: матрица 5 сервисов × 8 механизмов, администрирование и 5 мер непрерывности (Слайды 32–38)',
          en: '<p><strong>Five Security Services in Computing Networks (Slide 32):</strong></p>' +
              '<ol>' +
                '<li><strong>Authentication:</strong> Authenticates communication partners (one-way, e.g., client to server, or two-way/mutual—at connection setup and periodically during a session) and data source.</li>' +
                '<li><strong>Access Control:</strong> Protects against unauthorized use of network-accessible resources.</li>' +
                '<li><strong>Data Confidentiality:</strong> Protects against unauthorized acquisition of information; includes <em>Traffic Confidentiality</em> (protecting info inferred by analyzing network traffic flows) and selective/electoral field privacy.</li>' +
                '<li><strong>Data Integrity:</strong> Subdivided by connection-oriented vs. connectionless mode, full data vs. selective fields, and whether <em>recovery</em> is provided on integrity violation.</li>' +
                '<li><strong>Non-repudiation (Indefensibility / impossibility to refuse performed actions):</strong> Two subtypes—non-repudiation with <em>data source authentication</em> (proof of origin) and non-repudiation with <em>delivery confirmation</em>.</li>' +
              '</ol>' +
              '<p><strong>ITU-T X.800 Security Administration (Slides 34–35):</strong> Distributes administration across <strong>three areas</strong>: (1) <em>Administration of the IS as a whole</em> (keeping security policy current, interacting with admin services, event response, auditing, secure recovery); (2) <em>Administration of security services</em> (defining protected objects, mechanism selection rules, combining mechanisms, coordinating admins); (3) <em>Administration of security mechanisms</em> (<strong>7 tasks</strong>: cryptographic key generation/distribution, encryption parameter synchronization, access control lists/passwords, authentication credentials, traffic augmentation rules [frequency/size], routing management [trusted paths], and notarization management).</p>' +
              '<p><strong>Five Continuity &amp; Availability Measures (Slide 36):</strong> (1) introducing redundancy (redundant equipment, spare communication channels); (2) reconfiguration tools to isolate/replace failed or attacked nodes/channels; (3) dispersed network management with <strong>no single point of failure (SPOF)</strong>; (4) failure neutralization (detection, impact assessment, recovery); (5) separation of subnets and isolation of user groups.</p>',
          ru: '<p><strong>Пять сервисов безопасности в вычислительных сетях по ITU-T X.800 (Слайд 32):</strong></p>' +
              '<ol>' +
                '<li><strong>Аутентификация (Authentication):</strong> проверка подлинности партнёров по взаимодействию (односторонняя или взаимная при установке соединения и периодически в сеансе) и аутентификация источника данных.</li>' +
                '<li><strong>Контроль доступа (Access Control):</strong> защита от несанкционированного использования сетевых ресурсов.</li>' +
                '<li><strong>Конфиденциальность данных (Data Confidentiality):</strong> защита от несанкционированного получения информации; отдельно выделяется <em>конфиденциальность трафика</em> (защита от анализа потоков) и выборочная (избирательная) конфиденциальность.</li>' +
                '<li><strong>Целостность данных (Data Integrity):</strong> различается по режиму (с установлением соединения или без него), охвату (все данные или отдельные поля) и наличию <em>восстановления</em> при нарушении.</li>' +
                '<li><strong>Неотказуемость (Non-repudiation):</strong> невозможность отказаться от совершённых действий — с подтверждением источника данных и с подтверждением доставки.</li>' +
              '</ol>' +
              '<p><strong>Администрирование безопасности по X.800 (Слайды 34–35):</strong> Распределяется по <strong>трём областям</strong>: (1) <em>администрирование ИС в целом</em> (актуализация политики ИБ, взаимодействие служб, реагирование, аудит, безопасное восстановление); (2) <em>администрирование сервисов безопасности</em> (выделение защищаемых объектов, правила выбора и комбинирования механизмов); (3) <em>администрирование механизмов безопасности</em> (<strong>7 задач</strong>: управление ключами, параметрами шифрования, списками контроля доступа, аутентификацией, дополнением трафика [частота/размер], маршрутизацией [доверенные пути] и нотаризацией).</p>' +
              '<p><strong>Пять мер обеспечения непрерывности работы (Слайд 36):</strong> (1) введение избыточности (резервное оборудование и каналы связи); (2) средства реконфигурации для изоляции/замены узлов и каналов; (3) децентрализованное (рассредоточенное) управление сетью без <strong>единой точки отказа (SPOF)</strong>; (4) средства нейтрализации сбоев (обнаружение, оценка последствий, восстановление); (5) разделение подсетей и изоляция групп пользователей.</p>',
          table: {
            captionEn: 'ITU-T X.800 Functions × Mechanisms Matrix (Slide 33: "+" used, "-" not used)',
            captionRu: 'Матрица сервисов и механизмов безопасности ITU-T X.800 (Слайд 33)',
            headersEn: ['Security Function', 'Encr.', 'Dig. Sig.', 'Access Ctrl', 'Integrity', 'Auth.', 'Traffic Pad.', 'Routing Ctrl', 'Notariz.'],
            headersRu: ['Функция безопасности', 'Шифр.', 'ЭЦП', 'Контр. дост.', 'Целостн.', 'Аутент.', 'Доп. траф.', 'Маршрут.', 'Нотариз.'],
            rows: [
              ['Partner Authentication', '+', '+', '-', '-', '+', '-', '-', '-'],
              ['Source Authentication', '+', '+', '-', '-', '-', '-', '-', '-'],
              ['Access Control', '-', '-', '+', '-', '-', '-', '-', '-'],
              ['Privacy (Confidentiality)', '+', '-', '+', '-', '-', '-', '+', '-'],
              ['Electoral (Selective) Privacy', '+', '-', '-', '-', '-', '-', '-', '-'],
              ['Traffic Privacy', '+', '-', '-', '-', '-', '+', '+', '-'],
              ['Connection Integrity', '+', '-', '-', '+', '-', '-', '-', '-'],
              ['Integrity Beyond Connection', '+', '+', '-', '+', '-', '-', '-', '-'],
              ['Indefensibility (Non-repudiation)', '-', '+', '-', '+', '-', '-', '-', '+']
            ]
          },
          trap: {
            en: 'Exam Trap (Slide 33 & Q3/Q4 on Slide 38): Traffic Privacy is provided by THREE mechanisms—Encryption, Traffic Supplementation (padding), and Routing Control (note slide 33 header misprints "Traffic supplement" twice, footnote clarifies "Routing Control"). Non-repudiation uses Electronic Signature, Integrity, and Notarization—NOT encryption.',
            ru: 'Ловушка экзамена (Слайд 33 и вопросы 3–4 на Слайде 38): конфиденциальность трафика обеспечивают ТРИ механизма — шифрование, дополнение трафика и управление маршрутизацией (в шапке таблицы слайда 33 опечатка, но сноска прямо называет Routing Control). Неотказуемость обеспечивают ЭЦП, контроль целостности и нотаризация (но НЕ шифрование).'
          },
          hook: {
            en: 'Memory Hook: "Traffic Privacy = Encrypt + Pad + Route. Non-repudiation = Sign + Integrity + Notarize."',
            ru: 'Крючок: «Тайна трафика = Шифр + Дополнение + Маршрут. Неотказуемость = ЭЦП + Целостность + Нотаризация».'
          }
        }
      ],
      quiz: [
        {
          qEn: 'How do Information Security (IS) and Cybersecurity (CS) differ according to Lecture 1, and what 3-step pipeline defines CS?',
          qRu: 'В чём различие между информационной безопасностью (ИБ) и кибербезопасностью (КБ) по лекции 1, и какая трёхэтапная цепочка описывает КБ?',
          aEn: 'IS is a broader concept protecting information (on any carrier) and its supporting infrastructure from accidental or intentional natural or artificial impacts, ensuring CIA and legal rights. CS is a focused umbrella for protecting digital networks, systems, and data from cyberattacks via: Risk analysis → Detection and response → Defense.',
          aRu: 'ИБ — более широкое понятие: защита информации (на любых носителях) и инфраструктуры от случайных/преднамеренных естественных или искусственных воздействий. КБ — защита сетей, систем и цифровых данных от кибератак по цепочке: анализ рисков → обнаружение и реагирование → защита.'
        },
        {
          qEn: 'Explain the time factor in Availability and distinguish Static vs. Dynamic Integrity.',
          qRu: 'Объясните фактор времени для доступности и различие между статической и динамической целостностью.',
          aEn: 'Availability guarantees access within a required timeframe; data arriving too late (e.g., an airline ticket after departure or yesterday’s weather forecast) loses all value. Static integrity guarantees an object remains unchanged from its author’s initial state, while Dynamic integrity governs correct handling of message flows (spotting bad messages, verifying transmission, confirming individual messages).',
          aRu: 'Доступность гарантирует получение сервиса в нужный срок (билет после вылета или вчерашний прогноз погоды бесполезны). Статическая целостность означает неизменность объекта от исходного состояния автора, а динамическая — корректную работу с потоками сообщений (выявление искажённых сообщений, контроль передачи, подтверждение).'
        },
        {
          qEn: 'State the three ownership percentage thresholds (20%, 10%, 49%) in Kazakhstan’s Law "On National Security" and the conflict rule in Law No. 94-V.',
          qRu: 'Назовите три процентных порога (20%, 10%, 49%) в Законе РК «О национальной безопасности» и правило коллизии в Законе № 94-V.',
          aEn: 'Foreigners/stateless persons cannot own/manage >20% of an RK mass media outlet; no person/group may acquire >10% voting shares in a long-distance/international telecom operator without regulator + national security consent; foreigners cannot aggregate >49% in a terrestrial (cable/fiber/radio-relay) long-distance/international operator without a positive RK Government decision + regulator consent. Under Law No. 94-V (May 21, 2013), ratified international treaties override conflicting domestic law.',
          aRu: 'Иностранцам запрещено владеть/управлять >20% в СМИ РК; нельзя приобретать >10% голосующих акций оператора дальней/международной связи без согласия уполномоченного органа и органов нацбезопасности; иностранцам запрещено суммарно владеть >49% наземного оператора (кабель/ВОЛС/РРЛ) без положительного решения Правительства РК. По Закону № 94-V (21.05.2013) ратифицированный международный договор имеет приоритет.'
        },
        {
          qEn: 'Under the RK Law "On State Secrets", what is the difference between a State Secret and an Official Secret?',
          qRu: 'В чём разница между государственной тайной и служебной тайной по Закону РК «О государственных секретах»?',
          aEn: 'A State Secret covers military, economic, political, or other information whose disclosure or loss causes or may cause damage to the national security of RK. An Official Secret consists of separate data that may be part of a state secret, whose disclosure/loss damages national interests or the interests of state bodies and organizations of RK.',
          aRu: 'Государственная тайна — сведения военного, экономического, политического и иного характера, утрата которых наносит ущерб нацбезопасности РК. Служебная тайна — отдельные данные, которые могут входить в гостайну, но их разглашение наносит ущерб национальным интересам или интересам госорганов и организаций РК.'
        },
        {
          qEn: 'Per ITU-T X.800, which mechanisms implement Traffic Privacy and Non-repudiation, and what are the 5 continuity measures?',
          qRu: 'Какие механизмы ITU-T X.800 обеспечивают конфиденциальность трафика и неотказуемость, и каковы 5 мер обеспечения непрерывности?',
          aEn: 'Traffic Privacy uses Encryption + Traffic Supplementation (padding) + Routing Control. Non-repudiation uses Electronic Signature + Data Integrity + Notarization. The 5 continuity measures are: (1) redundancy (spare gear/channels), (2) reconfiguration tools to isolate/replace failed nodes, (3) dispersed management with no single point of failure, (4) failure neutralization (detect, assess, recover), and (5) subnet separation and user group isolation.',
          aRu: 'Конфиденциальность трафика = шифрование + дополнение трафика + управление маршрутизацией. Неотказуемость = ЭЦП + контроль целостности + нотаризация. 5 мер непрерывности: (1) избыточность, (2) реконфигурация и замена узлов/каналов, (3) децентрализованное управление без единой точки отказа, (4) нейтрализация сбоев (обнаружение, оценка, восстановление), (5) разделение подсетей и изоляция групп пользователей.'
        }
      ]
    },
    {
      id: 'lec02',
      part: 'part6',
      code: 'L02',
      lectures: ['L02'],
      titleEn: 'Lecture 2 — Malware, Social Engineering Attacks & Modern Incident Investigation',
      titleRu: 'Лекция 2 — Вредоносное ПО, атаки социальной инженерии и расследование современных инцидентов',
      summaryEn: 'Complete slide-by-slide conspect of KBTU Lecture 2 (24 slides, Prof. Assel K. Mukasheva): social engineering definition & 4 actors, 4-stage SE lifecycle, dual-system brain psychology & 6 emotional triggers + reverse-SE guilt, 12 SE attack types, SmartFile infographic stats, typosquatting (.kz→.nz), .xlsm/.hta/Word NTLM/HTML image-link tricks, vishing combos, "Promotion in a cafe" pentest (77%/5%/18%), "Traffic apple" USB baiting, SmartFile MD5 incident response, AnyDesk/TeamViewer/ScreenConnect abuse, and Q1 2024 vs. Q1 2025 OT/ICS industrial incident charts.',
      summaryRu: 'Полный послайдовый конспект лекции 2 КБТУ (24 слайда, проф. А.К. Мукашева): определение и 4 категории субъектов СИ, 4 этапа атаки, психология принятия решений (разум vs инстинкты), 6 эмоций и 5 приёмов давления (вкл. вину в обратной СИ), 12 видов СИ-атак, инфографика SmartFile, тайпсквоттинг (.kz→.nz), вложения .xlsm/.hta/Word NTLM и ссылки под картинкой, вишинг-комбинации, пентест «Акция в кафе» (77%/5%/18%), USB-подброс «Транспортное яблоко», разбор SmartFile с MD5, злоупотребление AnyDesk/TeamViewer/ScreenConnect и инциденты АСУ ТП/OT за Q1 2024 и Q1 2025.',
      tags: ['l02', 'social-engineering', 'phishing', 'typosquatting', 'vishing', 'traffic-apple', 'anydesk', 'ot-ics-incidents'],
      sections: [
        {
          id: 'lec02-1',
          num: '2.1',
          titleEn: 'Social Engineering Fundamentals, 4 Practitioner Groups & 4-Stage Lifecycle (Slides 1–5)',
          titleRu: 'Основы социальной инженерии, 4 категории практиков и 4 этапа атаки (Слайды 1–5)',
          en: '<p><strong>Social Engineering (SE)</strong> is defined as a <em>managerial activity</em> relying heavily on human interaction to deceive people and force the destruction of their own defenses. Unlike conventional hacking, SE attacks can be completely <strong>non-technical</strong> and do not necessarily involve malware downloads or exploiting software bugs. Slide 2 illustrates a classic five-step compromise flow: (1) attacker conducts reconnaissance → (2) victim receives an email with a PDF supposedly from a hospital’s supplier → (3) opening the PDF executes malware → (4) malware harvests credentials and sensitive data → (5) stolen data is exfiltrated to a remote attacker.</p>' +
              '<p><strong>Who Uses SE Techniques? (Slide 3):</strong> Social engineers are not exclusively criminals—four groups apply SE methods: (1) <strong>Blackhat hackers</strong> (strong technical base + SE for self-interest), (2) <strong>Whitehat hackers / pentesters</strong> (authorized security testers), (3) <strong>Industrial spies</strong> (illegal competitor intelligence theft), and (4) <strong>Private investigators</strong> (legal information search for clients).</p>' +
              '<p><strong>Four Main SE Attack Stages &amp; Reconnaissance Targets (Slides 4–5):</strong></p>' +
              '<ol>' +
                '<li><strong>Gathering information about the target:</strong> Employee names/positions; corporate emails, mobile and internal phone numbers; internal org structure; computer network architecture; hardware/software used; internal terminology and jargon; competitors, partners, and clients.</li>' +
                '<li><strong>Preparing a scenario and attack tools:</strong> Pre-determining <em>6 parameters</em> (Slide 5): (1) whom to contact (using data people willingly post on social networks), (2) contact channel (in-person, phone, email), (3) persona/role to assume, (4) exact script, (5) trust-building method, and (6) target information or action requested.</li>' +
                '<li><strong>Establishing connections and gaining trust:</strong> Posing as a legitimate person to build rapport.</li>' +
                '<li><strong>Achieving the goal:</strong> Obtaining the target data or triggering the desired action.</li>' +
              '</ol>',
          ru: '<p><strong>Социальная инженерия (СИ)</strong> — это <em>управленческая деятельность</em>, основанная на человеческом взаимодействии и направленная на обман людей с целью принудить их самостоятельно разрушить собственные средства защиты. В отличие от классического взлома, атаки СИ могут быть полностью <strong>нетехническими</strong>. На Слайде 2 показана типовая 5-шаговая схема: (1) разведка → (2) письмо с PDF якобы от поставщика больницы → (3) открытие PDF запускает вредонос → (4) кража учётных данных → (5) отправка данных злоумышленнику.</p>' +
              '<p><strong>Кто применяет методы СИ (Слайд 3):</strong> социальный инженер не всегда преступник — техники используют 4 группы: (1) <strong>Blackhat-хакеры</strong> (сильная техбаза + СИ в корыстных целях), (2) <strong>Whitehat-хакеры / пентестеры</strong> (легальное тестирование систем), (3) <strong>промышленные шпионы</strong> (незаконная кража секретов у конкурентов) и (4) <strong>частные детективы</strong> (легальный поиск информации для заказчика).</p>' +
              '<p><strong>Четыре этапа атаки СИ и объекты разведки (Слайды 4–5):</strong></p>' +
              '<ol>' +
                '<li><strong>Сбор информации о цели:</strong> списки ФИО и должностей; e-mail, мобильные и внутренние телефоны; оргструктура; архитектура компьютерной сети; используемые ПАК и ПО; внутренний жаргон и терминология; сведения о конкурентах, партнёрах и клиентах.</li>' +
                '<li><strong>Подготовка сценария и средств атаки:</strong> заранее определяются <em>6 элементов</em> (Слайд 5): с кем общаться (по данным из соцсетей), канал связи (лично, звонок, почта), кем представиться, что говорить, как завоевать доверие и какое действие/данные запросить.</li>' +
                '<li><strong>Установление контакта и завоевание доверия:</strong> выдача себя за легитимное лицо.</li>' +
                '<li><strong>Достижение цели атаки:</strong> получение конфиденциальных сведений или выполнение вредоносного действия жертвой.</li>' +
              '</ol>',
          hook: {
            en: 'Memory Hook: 4 SE Stages = Gather Intel (7 items) → Build Scenario (6 choices) → Gain Trust → Harvest Goal.',
            ru: 'Крючок: 4 этапа СИ = Разведка (7 пунктов) → Сценарий (6 вопросов) → Доверие → Цель.'
          }
        },
        {
          id: 'lec02-2',
          num: '2.2',
          titleEn: 'Psychology of Influence: Reason vs. Instincts, 6 Emotions, 5 Pressure Tactics & 2020 Boom (Slides 6–7, 15–18)',
          titleRu: 'Психология влияния: разум vs инстинкты, 6 эмоций, 5 тактик давления и всплеск 2020 г. (Слайды 6–7, 15–18)',
          en: '<p><strong>Why SE Works — Brain Decision Model (Slide 15):</strong> Human decision-making splits into <strong>Mind</strong> (analytical part + automatic part) and <strong>Instincts</strong>. When instincts dominate, they suppress analytical reason, making victims vulnerable. Reason activates primarily when instincts conflict (e.g., self-preservation vs. altruism when rescuing someone in danger). As <strong>Kevin Mitnick</strong> observed (Slide 7): social engineers are <em>"charming, polite and simple — the social qualities needed to establish a quick connection and trust."</em> Every person who drops vigilance can become a victim if the right leverage is found.</p>' +
              '<p><strong>Six Exploited Emotions/Inclinations (Slide 6) &amp; Five Influence Tactics (Slide 16):</strong></p>' +
              '<ul>' +
                '<li><strong>6 Emotional Levers:</strong> <em>Vanity</em> (showing off to superiors on an "urgent management task"), <em>Cowardice</em> (fear of management reprimand pushing rash compliance), <em>Jealousy</em> (envy of colleagues’ pay causing oversharing), <em>Kindness</em> (altruism toward a "struggling colleague"), <em>Greed</em> (willingness to sell secrets for a price), and <em>Hurtfulness</em> (grudge/retaliation against supervisors).</li>' +
                '<li><strong>5 Specific Tactics (Slide 16):</strong> (1) <strong>Use of authority</strong> (invoking top management names); (2) <strong>Pity play</strong> (posing as a confused newcomer); (3) <strong>Threat</strong> (warnings of consequences for disobedience—fear suppresses reason); (4) <strong>Sympathy</strong> ("we work for the same community / same team / I’ll put in a good word"); (5) <strong>Guilt in Reverse Social Engineering</strong> (attacker answers a call pretending the caller caused an accident or spilled coffee, keeps the line open, and makes the innocent caller comply out of guilt).</li>' +
              '</ul>' +
              '<p><strong>Cybercrime Boom Context (Slides 17–18):</strong> Criminals appeal to two master feelings—<strong>fear and trust</strong>—and exploit chaos/uncertainty (driving the 2020 pandemic fraud surge, when attacks rose <strong>40%</strong> YoY and <strong>22 billion</strong> leaked records were added to the dark web). The SmartFile infographic notes a <strong>28%</strong> likelihood of a data breach within 2 years and a <strong>$3.8M</strong> average cost per breach.</p>',
          ru: '<p><strong>Почему работает СИ — модель мозга (Слайд 15):</strong> Система принятия решений делится на <strong>разум</strong> (аналитическая и автоматическая части) и <strong>инстинкты</strong>. Доминирование инстинктов подавляет разум, делая человека уязвимым; разум включается лишь при конфликте инстинктов (например, самосохранения и альтруизма). По словам <strong>Кевина Митника</strong> (Слайд 7), социальные инженеры «обаятельны, вежливы и просты — именно эти качества нужны для быстрого контакта и доверия».</p>' +
              '<p><strong>Шесть эксплуатируемых эмоций (Слайд 6) и пять тактик давления (Слайд 16):</strong></p>' +
              '<ul>' +
                '<li><strong>6 эмоций и склонностей:</strong> <em>Тщеславие</em> (желание выслужиться на «срочном поручении руководства»), <em>Трусость</em> (страх оказаться неправым перед начальством), <em>Зависть</em> (разговоры из-за доходов коллег), <em>Доброта</em> (альтруизм ради «коллеги в беде»), <em>Алчность</em> (готовность продать секреты за деньги) и <em>Обидчивость/мстительность</em> (обида на коллег или руководство).</li>' +
                '<li><strong>5 приёмов влияния (Слайд 16):</strong> (1) <strong>Авторитет</strong> (ссылка на топ-менеджмент); (2) <strong>Давление на жалость</strong> (образ новичка, просящего помощи); (3) <strong>Угроза</strong> (последствия неподчинения — страх подавляет разум); (4) <strong>Симпатия</strong> («мы в одной команде», «замолвлю словечко»); (5) <strong>Чувство вины в обратной СИ</strong> (атакующий делает вид, что звонящий стал причиной ЧП — например, пролитого кофе, не кладёт трубку, и невиновный человек из чувства вины выполняет просьбу).</li>' +
              '</ul>' +
              '<p><strong>Масштаб угрозы (Слайды 17–18):</strong> Преступники давят на два базовых чувства — <strong>страх и доверие</strong>, используя хаос и неопределённость (бум киберпреступности в 2020 году: рост атак на <strong>40%</strong> за год, +<strong>22 млрд</strong> записей в дарквебе, вероятность утечки за 2 года — <strong>28%</strong>, средняя стоимость утечки — <strong>$3,8 млн</strong>).</p>',
          trap: {
            en: 'Exam Trap: Misidentifying "Reverse Social Engineering" guilt manipulation—here the attacker does NOT initiate the request as an authority; instead, the victim calls/contacts first and the attacker stages an inconvenience (e.g., spilled coffee) to induce guilt and compliance.',
            ru: 'Ловушка экзамена: перепутать «обратную социальную инженерию» на чувстве вины — в ней жертва сама обращается к злоумышленнику, а тот инсценирует неприятность (пролитый кофе), вызывая чувство вины и подчинение.'
          }
        },
        {
          id: 'lec02-3',
          num: '2.3',
          titleEn: '12 Common SE Attack Types, SmartFile Taxonomy & Typosquatting (Slides 8–10, 14, 19–20)',
          titleRu: '12 видов атак СИ, таксономия SmartFile и тайпсквоттинг (Слайды 8–10, 14, 19–20)',
          en: '<p>Slide 14 enumerates <strong>The 12 Most Common Types of Social Engineering Attacks</strong>: (1) Phishing, (2) Spear phishing, (3) Whaling, (4) Smishing &amp; Vishing, (5) Baiting, (6) Piggybacking/Tailgating, (7) Pretexting, (8) Business Email Compromise (BEC), (9) Quid Pro Quo (e.g., tech support scams), (10) Honeytraps (romance scams), (11) Scareware, and (12) Watering hole attacks.</p>' +
              '<p><strong>Phishing &amp; Typosquatting Mechanics (Slides 8–9):</strong> Phishing steals credentials via fake sites delivered over email, social media, or messengers. Attackers spoof corporate or partner emails by swapping one inconspicuous interior character (<code>examplebank.kz → exanplebank.kz</code>) or altering the top-level domain zone (commonly replacing <code>.kz</code> with <code>.nz</code>). Slide 9 highlights real-world clues: an Amazon "Refund Notification" contains punctuation/spelling errors ("sytem error") and a mismatched hover URL, while a fake Netflix cancellation cites an iTunes cancellation prompt.</p>' +
              '<p><strong>SmartFile 3-Channel SE Infographic (Slides 19–20):</strong> Breaks SE into 3 tactic families and prevention metrics:</p>' +
              '<ul>' +
                '<li><strong>In-Person (8 tactics; 63% of breaches come from internal sources):</strong> Open Door (tailgating), The Cable Guy (fake service tech), Bar Hopping (buying drinks to extract secrets), Neuro-Linguistic Programming (NLP mirroring), Six Degrees of Separation (social connection pretext), Device Leave Behind (planted CD/USB), Open Access (borrowing user’s PC), Rogue Employee (malicious hire).</li>' +
                '<li><strong>Phone (4 tactics; 4,600,000 estimated phone attacks in 2013):</strong> Panic (fake support warning), Anger (fake executive demanding info), Donations (fake charity/political fund), Vishing (pre-recorded bank message).</li>' +
                '<li><strong>Digital (6 tactics; 77% of attacks are phishing):</strong> Pretexting, Phishing, Social Media Phishing, Reverse Engineering (attacker causes minor glitch then offers "fix"), Typosquatting, Friendly Emails (hacked friend’s account). <strong>The Good News: 90% of data breaches could have been prevented</strong> via IR team, security policies, employee training, BCM, CIO/CSO leadership, board involvement, and cyber insurance.</li>' +
              '</ul>',
          ru: '<p>На Слайде 14 перечислены <strong>12 самых распространённых типов СИ-атак</strong>: (1) фишинг, (2) целевой фишинг (Spear phishing), (3) уэйлинг (Whaling), (4) смишинг и вишинг, (5) приманка (Baiting), (6) проход «на хвосте» (Piggybacking/Tailgating), (7) претекстинг, (8) компрометация деловой почты (BEC), (9) услуга за услугу (Quid Pro Quo / лже-техподдержка), (10) романтические ловушки (Honeytraps), (11) пугающее ПО (Scareware) и (12) атака «водопой» (Watering hole).</p>' +
              '<p><strong>Фишинг и тайпсквоттинг (Слайды 8–9):</strong> Для обмана адресата атакующий меняет одну неприметную букву в середине домена (<code>examplebank.kz → exanplebank.kz</code>) или доменную зону (часто <code>.kz</code> заменяют на <code>.nz</code>). В реальных примерах (Amazon, Netflix) выдают опечатки («sytem error»), срочность возврата средств и несовпадение адреса при наведении на ссылку.</p>' +
              '<p><strong>Таксономия SmartFile (Слайды 19–20):</strong> Три канала атак: (1) <strong>Личные (In-Person, 63% утечек — внутренние источники):</strong> Open Door, Cable Guy, Bar Hopping, НЛП-подстройка, «шесть рукопожатий», подброс носителя, Open Access, инсайдер (Rogue Employee); (2) <strong>Телефонные (4,6 млн атак):</strong> паника, гнев «начальника», пожертвования, автоинформатор-вишинг; (3) <strong>Цифровые (77% атак — фишинг):</strong> претекстинг, фишинг в почте и соцсетях, обратная СИ, тайпсквоттинг и письма от взломанных друзей. <strong>90% утечек можно предотвратить</strong> с помощью команды IR, политик, обучения, BCM, CISO, участия совета директоров и киберстрахования.</p>',
          table: {
            captionEn: '12 Common Social Engineering Types (Slide 14) & Key Percentages',
            captionRu: '12 видов социальной инженерии (Слайд 14) и ключевые метрики',
            headersEn: ['Attack Type', 'Mechanism / Channel', 'Key Slide Detail'],
            headersRu: ['Тип атаки', 'Механизм / канал', 'Деталь из лекции'],
            rows: [
              ['Phishing / Spear Phishing / Whaling', 'Mass email vs. targeted org/exec impersonation', '77% of digital attacks are phishing; .kz→.nz typosquatting'],
              ['Smishing & Vishing', 'SMS text vs. voice phone call', 'Voice call often paired with phishing alert ("Arthur from security")'],
              ['Baiting / Device Leave Behind', 'Physical media ("Traffic apple" USB) or free lure', 'USB flash drives planted to auto-introduce software/HW bookmark'],
              ['Piggybacking / Tailgating ("Open Door")', 'Physical entry following authorized employee', '63% of breaches involve internal sources'],
              ['Pretexting / BEC / Quid Pro Quo', 'Fabricated scenario, executive invoice fraud, fake IT support', 'Reverse SE stages minor issue then offers "fix"'],
              ['Honeytraps / Scareware / Watering Hole', 'Romance scams, fake virus alerts, compromised industry websites', 'Exploit fear, greed, loneliness, or routine browsing habits']
            ]
          }
        },
        {
          id: 'lec02-4',
          num: '2.4',
          titleEn: 'Software/Hardware Bookmarks, Malicious Attachments, Vishing Combos & "Promotion in a Cafe" (Slides 10–14)',
          titleRu: 'Программно-аппаратные закладки, вредоносные вложения, вишинг и кейс «Акция в кафе» (Слайды 10–14)',
          en: '<p><strong>Software/Hardware Bookmarks &amp; "Traffic Apple" (Slide 10):</strong> Delivering a malicious payload and forcing execution often relies on corporate-looking emails or <strong>"traffic apple"</strong>—planting physical media (e.g., USB thumb drives) with malicious content. The <strong>Top 4 malicious attachment types</strong> are: (1) Excel files with macros (<code>.xlsm</code>), (2) Word files that silently send an <strong>NTLM hash</strong> to an attacker’s server, (3) <code>.hta</code> files for Internet Explorer, and (4) signed executable files (<code>.exe</code>). Less common dangerous extensions listed: <code>bat, com, scr, vb, vbe, vbs, js, jse, ps1, ps2, psc1, psc</code>.</p>' +
              '<p><strong>HTML Image-Wrapped Download Trick (Slide 11):</strong> Because macro documents attached directly may preview safely inside a browser, attackers instead embed a clickable <em>image</em> inside the email HTML (e.g., an Excel icon for <code>listok(1).xlsm</code> or a file-download icon for signed <code>Общие положения.exe</code>, 967 KB) that fetches the executable/macro file from a remote server so the victim downloads and opens it locally.</p>' +
              '<p><strong>Vishing + Phishing Combo (Slide 12) &amp; "Promotion in a Cafe" Pentest (Slides 13–14):</strong> When a company’s SOC warned staff about a phishing email, the pentester immediately phoned an employee pretending to be <em>"Arthur from security"</em>, referenced the real phishing warning, and instructed the employee to install "security software" from a link—resulting in immediate backdoor execution. In the <strong>"Promotion in a cafe"</strong> pentest (Slide 13–14), employees received an email banner offering a <strong>20% corporate discount</strong> at a nearby cafe; clicking led to a fake corporate domain login page that logged credentials before redirecting to the real cafe site. Outcome: <strong>77% ignored</strong> the email, <strong>5% clicked without entering data</strong>, and <strong>18% entered their corporate credentials</strong>.</p>',
          ru: '<p><strong>Программно-аппаратные закладки и «Транспортное яблоко» (Слайд 10):</strong> Для внедрения закладки используют корпоративные письма или <strong>«транспортное яблоко» (traffic apple)</strong> — подброс флешек/носителей с вредоносом. <strong>Топ-4 опасных вложений:</strong> (1) Excel с макросами (<code>.xlsm</code>), (2) Word-файлы, отправляющие <strong>NTLM-хеш</strong>, (3) файлы <code>.hta</code> для Internet Explorer и (4) подписанные исполняемые файлы (<code>.exe</code>). Менее частые: <code>bat, com, scr, vb, vbe, vbs, js, jse, ps1, ps2, psc1, psc</code>.</p>' +
              '<p><strong>Уловка с картинкой-ссылкой в HTML (Слайд 11):</strong> Чтобы вложение не открывалось в безопасном предпросмотре браузера, в письмо вставляют изображение (иконку <code>listok(1).xlsm</code> или кнопку скачивания <code>Общие положения.exe</code>, 967 КБ), обёрнутое в HTML-ссылку для скачивания с внешнего сервера.</p>' +
              '<p><strong>Комбинация с вишингом (Слайд 12) и кейс «Акция в кафе» (Слайды 13–14):</strong> Когда служба безопасности разослала сотрудникам предупреждение о фишинге, пентестер сразу позвонил сотруднику от имени <em>«Артура из безопасности»</em> и под предлогом установки защиты заставил запустить бэкдор. В учебном кейсе <strong>«Акция в кафе»</strong> рассылка со скидкой 20% вела на поддельную форму корпоративного входа (с последующим редиректом на настоящий сайт кафе): <strong>77%</strong> проигнорировали, <strong>5%</strong> перешли без ввода данных, а <strong>18% ввели корпоративные логин и пароль</strong>.</p>',
          code: {
            label: 'HTML Image-Link Payload Trick (Slide 11)',
            content: '<a href="site/files/download.php?id=1"><img src="excel_img"></a>\n\n<a href="site/Общие положения.exe"><img src="exe_img"></a>\n<p>Общие положения.exe 967 КБ</p>\n<a href="site/Общие положения.exe"><img src="dwnld"></a><img src="delete">'
          },
          trap: {
            en: 'Exam Trap: Remember why Word files appear in the Top 4 malicious attachments even without macros—they can automatically trigger SMB/UNC requests that leak the victim’s Windows NTLM password hash! Also memorize the exact cafe pentest split: 77% ignore / 5% click only / 18% enter credentials.',
            ru: 'Ловушка экзамена: Word-файлы в топе опасных вложений даже без макросов — они способны скрыто отправлять NTLM-хеш пользователя на сервер атакующего. Запомните точные цифры кейса «Акция в кафе»: 77% проигнорировали, 5% перешли без ввода, 18% ввели учётные данные.'
          }
        },
        {
          id: 'lec02-5',
          num: '2.5',
          titleEn: 'SmartFile MD5 Defense Flow, Malware Entry Routes (AnyDesk/TeamViewer) & Remediation (Slides 19–22)',
          titleRu: 'Кейс SmartFile с MD5, каналы проникновения ВПО (AnyDesk/TeamViewer) и реагирование (Слайды 19–22)',
          en: '<p><strong>Any Device Is a Target (Slide 19):</strong> Malware is not limited to Windows PCs; cybercriminals infect Macs, smartphones, DVRs, and surveillance cameras because more infected nodes yield higher profit.</p>' +
              '<p><strong>SmartFile Attack &amp; Defense Walkthrough (Slide 20):</strong> Note that <strong>40% of all breaches involve malware</strong>. In the scenario: (1) VP of Marketing Marcus receives a vishing call from "Sandra from YourBank" urging him to verify his account at a URL; (2) Marcus thinks he is safe because Sandra did not ask for his password, visits the site, and malware infects the corporate network to steal customer data, IP, and financial records. (3) Defense: Security Analyst Ray receives an automated after-hours alert, uses analytics to correlate the incoming phone # + geo-location, malicious domain, PDF download source, and the <strong>128-bit (16-byte / 32-hex-character) MD5 hash</strong> of the malware file; (4) within seconds Ray takes infected hosts offline, blocks the domain, flags the MD5 hash across the network even if phone/domain change, and briefs Marcus &amp; CIO Natalie, who adds network behavior analysis to standard security awareness.</p>' +
              '<p><strong>Six Main Malware Entry Routes (Slide 21):</strong> (1) phishing emails with malicious links/attachments; (2) apps from unreliable sources; (3) malicious/hacked websites mimicking brands like <code>Booking.com</code>; (4) social engineering tricking users into installing remote access software such as <strong>AnyDesk, TeamViewer, or ScreenConnect</strong>; (5) malicious links/files via social networks or messengers; (6) USB flash drives and external HDDs.</p>' +
              '<p><strong>Seven Signs of Infection &amp; Seven Remediation Steps (Slides 21–22):</strong> <em>Signs:</em> slow system / high CPU &amp; RAM, suspicious file downloads/deletions, unusual files/extensions, random browser redirects, pop-up ads, unusual screensaver or system crash, spikes in Internet traffic. <em>Response steps:</em> run full AV scan, remove suspicious downloads/apps, delete all files from the <code>Temp</code> folder, reset browser settings to default, clear browser cache/<code>Booking.com</code> cookies, reset all passwords (Extranet &amp; saved passwords), and report to the security team.</p>',
          ru: '<p><strong>Цель — любое устройство (Слайд 19):</strong> Вредоносное ПО заражает не только Windows, но и Mac, смартфоны, видеорегистраторы (DVR) и камеры наблюдения.</p>' +
              '<p><strong>Сценарий атаки и защиты SmartFile (Слайд 20):</strong> <strong>40% всех утечек связаны с ВПО</strong>. Атака: маркетинг-директору Маркусу звонит «Сандра из YourBank» и просит проверить аккаунт по ссылке; Маркус не вводит пароль, но сайт заражает корпоративную сеть. Защита: аналитик безопасности Рэй получает алерт о ночной активности, сопоставляет номер телефона и геолокацию, домен загрузки PDF и <strong>MD5-хеш файла (128 бит / 16 байт / 32 шестнадцатеричных символа)</strong>; за секунды отключает заражённые хосты, блокирует домен, ставит правило на MD5 и обновляет обучение персонала совместно с CIO Натали.</p>' +
              '<p><strong>Шесть основных путей проникновения ВПО (Слайд 21):</strong> (1) фишинговые письма; (2) ПО из ненадёжных источников; (3) поддельные или взломанные сайты (напр., имитация <code>Booking.com</code>); (4) установка через СИ программ удалённого доступа — <strong>AnyDesk, TeamViewer, ScreenConnect</strong>; (5) ссылки/файлы в соцсетях и мессенджерах; (6) USB-флешки и внешние диски.</p>' +
              '<p><strong>Семь признаков заражения и семь шагов реагирования (Слайды 21–22):</strong> <em>Признаки:</em> тормоза и рост нагрузки на CPU/RAM, подозрительные загрузки/удаления, странные файлы/расширения, редиректы браузера, всплывающая реклама, необычные заставки/краши, рост интернет-трафика. <em>Действия:</em> полное сканирование антивирусом, удаление подозрительных программ, очистка папки <code>Temp</code>, сброс браузера к настройкам по умолчанию, очистка кеша/cookies (<code>Booking.com</code>), смена всех паролей и уведомление команды ИБ.</p>'
        },
        {
          id: 'lec02-6',
          num: '2.6',
          titleEn: 'Industrial Cybersecurity (OT/ICS) Incidents: Q1 2024 vs. Q1 2025 Breakdown (Slides 23–24)',
          titleRu: 'Промышленные киберинциденты (АСУ ТП / OT): сравнение Q1 2024 и Q1 2025 (Слайды 23–24)',
          en: '<p>Slides 23–24 analyze major industrial/OT cybersecurity incidents confirmed publicly in <strong>Q1 2024</strong> versus <strong>Q1 2025</strong> (<strong>118 publicly confirmed incidents</strong> in Q1 2025). In both periods, <strong>Manufacturing</strong> dominates industrial victims (64.5% in Q1 2024; 52.5% in Q1 2025), while Q1 2025 reveals wider sector diversification including Construction &amp; Engineering (13.6%), Food &amp; Beverage (6.8%), and Electronics (6.8%).</p>' +
              '<p><strong>Notable Named Victims on Timeline Charts:</strong> <em>Q1 2024</em> includes Schneider Electric, Veolia, Hewlett Packard, Southern Water, Varta, ThyssenKrupp, Continental Aerospace, International Paper, Duvel Moortgat, and Radiant Logistics. <em>Q1 2025</em> includes Tata Technologies, Smiths Group, Eckert &amp; Ziegler SE / Isotope Products, Port of Ostend, SMC Corporation of America, Bavaria Sausage, and Fabricaciones Militares Sociedad del Estado.</p>',
          ru: '<p>На слайдах 23–24 приведена статистика публично подтверждённых промышленных киберинцидентов за <strong>1 квартал 2024 г.</strong> и <strong>1 квартал 2025 г.</strong> (в Q1 2025 зафиксировано <strong>118 подтверждённых инцидентов</strong>). В обоих периодах безусловный лидер — <strong>обрабатывающая промышленность (Manufacturing)</strong>: 64,5% в Q1 2024 и 52,5% в Q1 2025, причём к 2025 году атака расширилась на строительство и инжиниринг (13,6%), пищевую отрасль (6,8%) и электронику (6,8%).</p>' +
              '<p><strong>Примеры пострадавших компаний из таймлайнов:</strong> <em>Q1 2024</em> — Schneider Electric, Veolia, Hewlett Packard, Southern Water, Varta, ThyssenKrupp, Continental Aerospace, International Paper; <em>Q1 2025</em> — Tata Technologies, Smiths Group, Eckert &amp; Ziegler SE / Isotope Products, Port of Ostend, SMC Corporation of America и др.</p>',
          table: {
            captionEn: 'Industrial Cybersecurity Incidents by Sector: Q1 2024 vs. Q1 2025 (Slides 23–24)',
            captionRu: 'Распределение промышленных инцидентов по отраслям: Q1 2024 и Q1 2025',
            headersEn: ['Q1 2024 Sector', 'Q1 2024 Share', 'Q1 2025 Sector (118 incidents)', 'Q1 2025 Share'],
            headersRu: ['Отрасль (Q1 2024)', 'Доля Q1 2024', 'Отрасль (Q1 2025, 118 инцидентов)', 'Доля Q1 2025'],
            rows: [
              ['Manufacturing', '64.5%', 'Manufacturing', '52.5%'],
              ['Utility companies', '12.9%', 'Construction and engineering', '13.6%'],
              ['Transportation', '6.5%', 'Food and beverage / Electronics (each)', '6.8% / 6.8%'],
              ['Energy', '6.5%', 'Utility', '5.9%'],
              ['Mining', '6.5%', 'Logistics & transportation / Power & energy (each)', '4.2% / 4.2%'],
              ['Logistics', '3.2%', 'Automotive / Mining / Chemicals', '3.4% / 1.7% / 0.8%']
            ]
          },
          hook: {
            en: 'Memory Hook: Manufacturing is #1 in both years (>50%: 64.5% in Q1 2024 → 52.5% in Q1 2025, 118 total incidents).',
            ru: 'Крючок: Manufacturing — №1 в обоих годах (>50%: 64,5% в Q1 2024 и 52,5% в Q1 2025 из 118 инцидентов).'
          }
        }
      ],
      quiz: [
        {
          qEn: 'What are the 4 stages of a social engineering attack, and what 6 emotional levers/5 influence tactics do attackers exploit?',
          qRu: 'Каковы 4 этапа атаки социальной инженерии и какие 6 эмоций и 5 тактик давления используют злоумышленники?',
          aEn: 'Stages: (1) Gathering target info, (2) Preparing scenario & attack tools, (3) Establishing connection & gaining trust, (4) Achieving the goal. 6 levers: Vanity, Cowardice, Jealousy, Kindness, Greed, Hurtfulness. 5 tactics: Authority, Pity play (newcomer), Threat, Sympathy, and Guilt (reverse SE).',
          aRu: 'Этапы: (1) сбор информации о цели, (2) подготовка сценария и средств, (3) установление контакта и доверия, (4) достижение цели. 6 эмоций: тщеславие, трусость, зависть, доброта, алчность, обидчивость. 5 тактик: авторитет, жалость (новичок), угроза, симпатия, чувство вины (обратная СИ).'
        },
        {
          qEn: 'Name the Top 4 malicious attachment types from Slide 10 and explain the HTML image-wrapped link trick.',
          qRu: 'Назовите топ-4 опасных вложений со Слайда 10 и объясните приём со ссылкой под изображением.',
          aEn: 'Top 4: (1) Excel files with macros (.xlsm), (2) Word files sending NTLM hashes, (3) .hta files for Internet Explorer, (4) signed .exe files. Because directly attached macro files open in a restricted browser preview, attackers embed an image (e.g., an Excel or download icon) wrapped in an <a href="..."> tag so clicking downloads the payload directly.',
          aRu: 'Топ-4: (1) Excel с макросами (.xlsm), (2) Word, отправляющий NTLM-хеш, (3) .hta для IE, (4) подписанные .exe. Чтобы файл не открывался в безопасном предпросмотре браузера, его маскируют под картинку со ссылкой на скачивание.'
        },
        {
          qEn: 'What were the exact outcomes of the "Promotion in a cafe" pentest, and what is a "traffic apple"?',
          qRu: 'Каковы точные результаты пентеста «Акция в кафе» и что такое «транспортное яблоко»?',
          aEn: 'In "Promotion in a cafe" (20% discount phishing banner), 77% ignored the email, 5% clicked the link without entering credentials, and 18% entered their corporate domain credentials. A "traffic apple" is physical baiting—planting malicious USB flash drives or media for employees to plug in.',
          aRu: 'В кейсе «Акция в кафе» 77% проигнорировали письмо, 5% перешли по ссылке без ввода данных, 18% ввели корпоративные учётные данные. «Транспортное яблоко» — подброс заражённых флешек/носителей.'
        },
        {
          qEn: 'Which remote access programs are commonly abused via social engineering, and what 7 steps should follow a suspected malware infection?',
          qRu: 'Какие программы удалённого доступа часто устанавливают через СИ и какие 7 шагов нужно выполнить при подозрении на заражение?',
          aEn: 'Commonly abused tools: AnyDesk, TeamViewer, and ScreenConnect. Remediation steps: (1) full antivirus scan, (2) remove suspect downloads/apps, (3) delete all files in Temp, (4) reset browser defaults, (5) clear cookies/cache (e.g., Booking.com), (6) reset all passwords (Extranet & saved), (7) report to the security team.',
          aRu: 'AnyDesk, TeamViewer, ScreenConnect. 7 шагов: (1) полное сканирование антивирусом, (2) удаление подозрительных программ, (3) очистка папки Temp, (4) сброс настроек браузера, (5) очистка cookies, (6) смена всех паролей, (7) сообщение команде ИБ.'
        },
        {
          qEn: 'Compare the Q1 2024 and Q1 2025 industrial (OT/ICS) cybersecurity incident breakdowns.',
          qRu: 'Сравните распределение промышленных инцидентов (OT/ICS) в Q1 2024 и Q1 2025.',
          aEn: 'In both quarters Manufacturing ranked #1 (64.5% in Q1 2024; 52.5% of 118 confirmed incidents in Q1 2025). Q1 2024 also hit Utilities (12.9%), Transportation/Energy/Mining (6.5% each), and Logistics (3.2%), while Q1 2025 saw major shares in Construction & engineering (13.6%), Food & beverage (6.8%), Electronics (6.8%), and Utility (5.9%).',
          aRu: 'В обоих кварталах лидирует Manufacturing (64,5% в Q1 2024 и 52,5% из 118 инцидентов в Q1 2025). В Q1 2024 далее шли коммунальные компании (12,9%), транспорт/энергетика/добыча (по 6,5%) и логистика (3,2%); в Q1 2025 выросли строительство (13,6%), пищепром (6,8%) и электроника (6,8%).'
        }
      ]
    },
    {
      id: 'lec03',
      part: 'part6',
      code: 'L03',
      lectures: ['L03'],
      titleEn: 'Lecture 3 — Web Application Attacks & Network-Based (DDoS) Attacks',
      titleRu: 'Лекция 3 — Атаки на веб-приложения и сетевые атаки (DDoS)',
      summaryEn: 'Complete slide-by-slide conspect of KBTU Lecture 3 (19 slides, Prof. Assel K. Mukasheva): DoS vs. DDoS, botnet C&C architecture, Aisuru botnet 31.4 Tbps record (+700% in 14 months) & Akamai L7/API growth (+104%/+113%), L3/L4/L7 OSI classification, ICMP Flood & Smurf amplification, UDP Flood (10×–1,000×), TCP SYN Flood & SYN Cookies vs. TCP Connection Flood, HTTP Flood & business-logic defenses, HTTPS Flood (15× cost, THC-SSL-DoS), WordPress Pingback (<=400B), Full Browser Stack (FBS) & HTTPBot, SlowLoris & R.U.D.Y., DNS Flood, and 3-step traffic analysis framework.',
      summaryRu: 'Полный послайдовый конспект лекции 3 КБТУ (19 слайдов, проф. А.К. Мукашева): DoS и DDoS, ботнеты и C&C, рекорд ботнета Aisuru 31,4 Тбит/с (+700% за 14 мес.) и статистика Akamai (+104% L7 / +113% API), классификация по OSI L3/L4/L7, ICMP-флуд и атака Smurf, UDP-флуд (усиление 10×–1000×), SYN-флуд и SYN Cookies vs TCP Connection Flood, HTTP-флуд и атаки на бизнес-логику, HTTPS-флуд (нагрузка в 15×, THC-SSL-DoS), WordPress Pingback (<=400 Б), Full Browser Stack и HTTPBot, SlowLoris и R.U.D.Y., DNS-флуд и 3-этапная схема анализа трафика.',
      tags: ['l03', 'ddos', 'botnet', 'aisuru', 'syn-flood', 'syn-cookies', 'slowloris', 'rudy', 'thc-ssl-dos', 'dns-flood'],
      sections: [
        {
          id: 'lec03-1',
          num: '3.1',
          titleEn: 'DoS vs. DDoS, Botnet C&C Mechanics & 2024–2026 Record Growth (Slides 1–4, 19)',
          titleRu: 'DoS и DDoS, архитектура ботнетов C&C и рекорды 2024–2026 гг. (Слайды 1–4, 19)',
          en: '<p><strong>DoS (Denial of Service)</strong> is an attack aimed at denying service to a computer system so legitimate users cannot access resources or experience severe degradation. <strong>DDoS (Distributed DoS)</strong> achieves denial of service by exhausting computing/network resources of either the target system itself or <em>external dependencies</em> (transit communication operators, upstream data sources). Primary target sectors include Online Stores, Banks &amp; Fintech, Gaming Services, and Government Websites &amp; Media.</p>' +
              '<p><strong>How a Botnet Operates (Slide 3):</strong> Attackers rarely strike from one host; they build a <strong>botnet</strong>—compromised PCs, smartphones, "smart" cameras, speakers, and even IoT refrigerators ("bots") controlled remotely via a <strong>Command-and-Control (C&amp;C)</strong> server: <code>Attacker (C&amp;C) → Thousands of infected bots → Simultaneous "call" to victim → Overload &amp; malfunction</code>.</p>' +
              '<p><strong>2024–2026 Scale Surge (Slides 2, 3, 19):</strong> Peak DDoS volume jumped from <strong>3.8 Tbps (October 2024)</strong> to <strong>31.4 Tbps (December 2025)</strong>—an increase of over <strong>700% in 14 months</strong>—driven largely by the <strong>Aisuru botnet</strong>. According to Cloudflare and Arelion, this botnet sent up to <strong>1.7 billion commands in 3 days</strong> and generated roughly <strong>one-third of all global backbone DDoS traffic</strong> in late 2025–early 2026. Akamai telemetry confirms L7 attacks grew <strong>+104% over 2 years</strong>, while API attacks rose <strong>+113% over the past year</strong>.</p>',
          ru: '<p><strong>DoS (отказ в обслуживании)</strong> — атака на компьютерную систему, делающая её ресурсы недоступными или сильно затрудняющая работу легитимных пользователей. <strong>DDoS (распределённый DoS)</strong> реализует отказ в обслуживании за счёт исчерпания вычислительных ресурсов либо самой атакуемой системы, либо внешних зависимостей (транзитных операторов связи, источников данных). Главные мишени: интернет-магазины, банки и финтех, игровые сервисы, госсайты и СМИ.</p>' +
              '<p><strong>Как работает ботнет (Слайд 3):</strong> Хакеры используют сеть заражённых устройств — компьютеров, смартфонов, «умных» камер, колонок и даже холодильников (IoT), управляемых через <strong>сервер управления (C&amp;C)</strong>: <code>Атакующий (C&amp;C) → Тысячи ботов → Одновременный запрос к жертве → Перегрузка и сбой</code>.</p>' +
              '<p><strong>Взрывной рост в 2024–2026 гг. (Слайды 2, 3, 19):</strong> Рекордный объём DDoS вырос с <strong>3,8 Тбит/с (октябрь 2024)</strong> до <strong>31,4 Тбит/с (декабрь 2025)</strong> — рост более чем на <strong>700% за 14 месяцев</strong> благодаря ботнету <strong>Aisuru</strong>. По данным Cloudflare и Arelion, он рассылал до <strong>1,7 млрд команд за 3 дня</strong> и формировал около <strong>трети всего глобального DDoS-трафика</strong> на магистральных сетях. По данным Akamai, атаки уровня L7 выросли на <strong>+104% за 2 года</strong>, а атаки на API — на <strong>+113% за последний год</strong>.</p>',
          table: {
            captionEn: 'DDoS 2024–2026 Threat Metrics (Slides 2, 3, 13, 19)',
            captionRu: 'Ключевые показатели DDoS 2024–2026 (Слайды 2, 3, 13, 19)',
            headersEn: ['Metric', 'Value', 'Source / Context'],
            headersRu: ['Показатель', 'Значение', 'Источник / контекст'],
            rows: [
              ['Peak DDoS volume (Oct 2024 → Dec 2025)', '3.8 Tbps → 31.4 Tbps (+700% in 14 mo)', 'Aisuru botnet record (StationX / Slide 2, 19)'],
              ['Aisuru C&C command burst', '1.7 billion commands over 3 days (~1/3 global backbone DDoS)', 'Cloudflare and Arelion (Slide 3)'],
              ['Layer 7 attack growth', '+104% over 2 years', 'Akamai (Slide 13, 19)'],
              ['API attack growth', '+113% over the past year', 'Slide 13']
            ]
          },
          hook: {
            en: 'Memory Hook: Aisuru = 31.4 Tbps (Dec 2025, +700% from 3.8 Tbps); Akamai L7 = +104%, API = +113%.',
            ru: 'Крючок: Aisuru = 31,4 Тбит/с (дек. 2025, +700% от 3,8 Тбит/с); L7 = +104%, API = +113%.'
          }
        },
        {
          id: 'lec03-2',
          num: '3.2',
          titleEn: 'OSI Layer Taxonomy & L3 Network Attacks: ICMP Flood, Smurf & UDP Amplification (Slides 4–6)',
          titleRu: 'Классификация по OSI и атаки уровня L3: ICMP-флуд, Smurf и UDP-усиление (Слайды 4–6)',
          en: '<p>Slide 4 classifies DDoS attacks into three OSI tiers: (1) <strong>L3–L4 Network (Volume-based)</strong>—clogging the communication channel (ICMP flood, UDP flood); (2) <strong>L4 Transport (TCP Protocol)</strong>—exhausting the connection table (SYN flood, TCP connection flood); and (3) <strong>L7 Application</strong>—the most complex attacks mimicking real user browsing (HTTP/S flood, SlowLoris, FBS).</p>' +
              '<ul>' +
                '<li><strong>Simple ICMP Flood (Slide 5):</strong> Floods the victim with standard <code>ping</code> (ICMP Echo Request) packets—often with spoofed source IPs via a botnet. Generating a reply consumes more resources than sending the small request.</li>' +
                '<li><strong>Power-Up: Smurf Attack (Slide 5):</strong> Sends an ICMP Echo Request to a <em>network broadcast address</em> with the source IP spoofed to the victim’s address. Every device on that network replies simultaneously to the victim, multiplying traffic via the network’s own hosts.</li>' +
                '<li><strong>UDP Flood (Slide 6):</strong> Sends massive UDP packets to specific ports. The target must either process the data in the application or generate an ICMP <code>port unavailable</code> ("destination unreachable") error—standard TCP/IP behavior, meaning it <em>does not exploit software vulnerabilities</em>. Using source IP spoofing and vulnerable intermediary reflectors, the attack can be amplified <strong>10× to 1,000×</strong>.</li>' +
              '</ul>',
          ru: '<p>Слайд 4 делит DDoS-атаки на три уровня OSI: (1) <strong>L3–L4 Сетевой (объёмные)</strong> — перегрузка канала связи (ICMP-флуд, UDP-флуд); (2) <strong>L4 Транспортный (атаки на сам протокол TCP)</strong> — исчерпание таблицы соединений (SYN-флуд, TCP Connection Flood); (3) <strong>L7 Прикладной</strong> — сложные атаки, имитирующие действия реального пользователя (HTTP/S-флуд, SlowLoris, FBS).</p>' +
              '<ul>' +
                '<li><strong>Простой ICMP-флуд (Слайд 5):</strong> массовая отправка <code>ping</code> (ICMP Echo Request), часто с подменой IP-адреса источника через ботнет; ответ обходится дороже запроса.</li>' +
                '<li><strong>Усиление — атака Smurf (Слайд 5):</strong> ICMP Echo Request отправляется на <em>широковещательный адрес (broadcast)</em> сети с подменённым адресом жертвы. Все узлы сети одновременно отвечают жертве, многократно усиливая поток.</li>' +
                '<li><strong>UDP-флуд (Слайд 6):</strong> поток UDP-пакетов на целевые порты. Узел вынужден либо передавать их приложению, либо отвечать ошибкой ICMP «порт недоступен» — это <em>штатное поведение стека TCP/IP</em> (уязвимости не требуются). Подмена IP и уязвимые серверы-посредники дают усиление от <strong>10 до 1 000 раз</strong>.</li>' +
              '</ul>',
          trap: {
            en: 'Exam Trap: UDP flood does NOT require a software bug or CVE—it abuses standard TCP/IP stack behavior ("port unavailable" ICMP errors) combined with IP spoofing and 10×–1,000× intermediary amplification.',
            ru: 'Ловушка экзамена: UDP-флуд не использует программные уязвимости — он эксплуатирует штатное поведение стека TCP/IP (ответы «порт недоступен») в сочетании со спуфингом IP и усилением через посредников в 10–1000 раз.'
          }
        },
        {
          id: 'lec03-3',
          num: '3.3',
          titleEn: 'L4 Transport Attacks: SYN Flood, SYN Cookies vs. TCP Connection Flood (Slides 7–8)',
          titleRu: 'Атаки уровня L4: SYN-флуд, SYN Cookies и сравнение с TCP Connection Flood (Слайды 7–8)',
          en: '<p><strong>TCP Three-Way Handshake &amp; SYN Flood (Slide 7):</strong> A normal TCP session opens via <code>SYN</code> ("Hi, can we talk?") → <code>SYN-ACK</code> ("Yes, I’m ready to listen") → <code>ACK</code> ("Great, I’ll get started!"). In a <strong>SYN Flood</strong>, the attacker sends thousands of fake <code>SYN</code> packets from non-existent addresses and ignores the server’s <code>SYN-ACK</code>. The server allocates queue entries for half-open connections in <code>SYN_RECEIVED</code> state until the SYN queue overflows and blocks legitimate clients.</p>' +
              '<p><strong>Defense — SYN Cookies (Slide 7):</strong> Instead of reserving queue memory on <code>SYN</code>, the server encodes state into an encrypted "temporary password" (sequence number) inside <code>SYN-ACK</code>; legitimate clients return it in the final <code>ACK</code>. <em>Drawback:</em> during a massive attack, computing and verifying those cryptographic cookies demands heavy CPU power.</p>' +
              '<p><strong>TCP Connection Flood (Slide 8):</strong> Unlike SYN Flood, the attacker <em>completes</em> the full three-way handshake (<code>SYN → SYN-ACK → ACK</code>), moves sockets to <code>ESTABLISHED</code> state, and keeps thousands of connections open while sending little to no data—exhausting the server’s connection table, RAM, CPU, and file descriptors.</p>',
          ru: '<p><strong>Трёхэтапное рукопожатие TCP и SYN-флуд (Слайд 7):</strong> В норме сессия устанавливается через <code>SYN</code> → <code>SYN-ACK</code> → <code>ACK</code>. При <strong>SYN-флуде</strong> атакующий шлёт тысячи поддельных <code>SYN</code> с несуществующих IP и не отвечает на <code>SYN-ACK</code>. Сервер резервирует место в очереди полуоткрытых соединений (состояние <code>SYN_RECEIVED</code>), очередь переполняется, и реальные клиенты не могут подключиться.</p>' +
              '<p><strong>Защита — SYN Cookies (Слайд 7):</strong> Сервер не выделяет память сразу, а отправляет зашифрованный «временный пароль» (cookie), который законный клиент возвращает в третьем шаге <code>ACK</code>. <em>Проблема:</em> при массированной атаке проверка таких cookie сильно нагружает CPU.</p>' +
              '<p><strong>TCP Connection Flood (Слайд 8):</strong> В отличие от SYN-флуда, злоумышленник <em>полностью завершает рукопожатие</em>, переводя соединения в состояние <code>ESTABLISHED</code>, и удерживает их открытыми в простое (почти без обмена данными), исчерпывая таблицу соединений, память, CPU и файловые дескрипторы.</p>',
          table: {
            captionEn: 'SYN Flood vs. TCP Connection Flood Comparison (Slide 8)',
            captionRu: 'Сравнение SYN-флуда и TCP Connection Flood (Слайд 8)',
            headersEn: ['Feature', 'SYN Flood', 'TCP Connection Flood'],
            headersRu: ['Характеристика', 'SYN Flood', 'TCP Connection Flood'],
            rows: [
              ['Target Vulnerability', '3-way handshake; limited half-open SYN queue', 'Limited capacity for full connections (RAM, CPU, file descriptors)'],
              ['Attack Phase', 'Connection establishment phase', 'Connection maintenance phase'],
              ['Connection State', 'Half-open (SYN_RECEIVED); final ACK never sent', 'Fully established (ESTABLISHED); handshake completed'],
              ['Attacker Action', 'Sends SYN; ignores server SYN-ACK', 'Completes SYN→SYN-ACK→ACK; holds connection idle'],
              ['Primary Goal', 'Exhaust SYN queue to block new connections', 'Exhaust connection table & system resources'],
              ['Phone-Shop Analogy', '1,000 callers say "Hello" and hang up; lines jam unanswered', '1,000 callers complete greeting and stay silent on the line']
            ]
          },
          hook: {
            en: 'Memory Hook: SYN Flood = half-open SYN_RECEIVED ("Hello & hang up"); TCP Connection Flood = ESTABLISHED ("Stay silent on the line").',
            ru: 'Крючок: SYN-флуд = полуоткрытые SYN_RECEIVED («алло и сброс»); TCP Connection Flood = ESTABLISHED («молчать на линии»).'
          }
        },
        {
          id: 'lec03-4',
          num: '3.4',
          titleEn: 'L7 Application Attacks: HTTP Flood, Business Logic & HTTPS Flood (THC-SSL-DoS) (Slides 9–11)',
          titleRu: 'Атаки уровня L7: HTTP-флуд, бизнес-логика и HTTPS-флуд (THC-SSL-DoS) (Слайды 9–11)',
          en: '<p><strong>HTTP Flood (Slide 9):</strong> Bots flood the web server with thousands of <code>GET</code> or <code>POST</code> requests, forcing resource allocation for every request until legitimate users suffer denial of service.</p>' +
              '<p><strong>Attacks on Web Business Logic (Slide 10):</strong> Even with a powerful server and uncongested bandwidth, bots target expensive application workflows: (1) <strong>Online Stores</strong> (bots add items to carts without completing checkout, slowing DB/inventory locks); (2) <strong>Forums</strong> (bots create fake threads, overloading the database); (3) <strong>APIs</strong> (bots hammer the authorization server until it stops responding). <strong>Six Defenses:</strong> Web Application Firewall (<strong>WAF</strong>), <strong>Rate Limiting</strong>, <strong>CAPTCHA</strong> on suspicious requests, <strong>Anomaly monitoring</strong> (e.g., detecting jumps from 50 to 5,000 req/min), <strong>Application scaling</strong>, and <strong>CDN</strong>.</p>' +
              '<p><strong>HTTPS Flood — Encryption as a Weapon (Slide 11):</strong> Establishing a TLS/SSL session costs the server roughly <strong>15 times more computing resources</strong> than the attacker. Firewalls cannot inspect encrypted payloads without costly decryption, low-and-slow bot counts suffice, and real browser IPs blend with legitimate users. Classic tool: <strong><code>THC-SSL-DoS</code></strong>—opens a standard SSL connection and immediately spams <strong>key renegotiation</strong> requests hundreds of times per second, monopolizing server CPU.</p>',
          ru: '<p><strong>HTTP-флуд (Слайд 9):</strong> Ботнет засыпает сервер тысячами <code>GET</code>/<code>POST</code>-запросов, истощая вычислительные ресурсы на обработку каждого запроса.</p>' +
              '<p><strong>Атаки на бизнес-логику веб-приложений (Слайд 10):</strong> Даже при мощном сервере и свободном канале страдает логика: в <strong>магазинах</strong> боты массово добавляют товары в корзину без покупки; на <strong>форумах</strong> создают фейковые темы, перегружая БД; в <strong>API</strong> перегружают сервер авторизации. <strong>Защита (6 мер):</strong> <strong>WAF</strong>, <strong>Rate Limiting</strong>, <strong>CAPTCHA</strong> для подозрительных запросов, <strong>мониторинг аномалий</strong> (скачок с 50 до 5 000 запросов/мин), <strong>масштабирование</strong> и <strong>CDN</strong>.</p>' +
              '<p><strong>HTTPS-флуд — шифрование как оружие (Слайд 11):</strong> Установка защищённого соединения требует от сервера примерно в <strong>15 раз больше ресурсов</strong>, чем от атакующего. Межсетевые экраны не видят трафик без дорогой расшифровки, хватает малого числа ботов, а реальные IP трудно отличить от людей. Пример: <strong><code>THC-SSL-DoS</code></strong> устанавливает SSL-соединение и сотни раз в секунду запрашивает <strong>повторное согласование ключей (key renegotiation)</strong>.</p>',
          trap: {
            en: 'Exam Trap: Remember the asymmetric cost of TLS handshakes—HTTPS flood costs the server ~15× more resources than the client, and THC-SSL-DoS specifically abuses TLS key renegotiation, not huge bandwidth.',
            ru: 'Ловушка экзамена: TLS-рукопожатие стоит серверу примерно в 15 раз дороже, чем клиенту; утилита THC-SSL-DoS атакует именно через многократное пересогласование ключей (key renegotiation), а не за счёт большого объёма трафика.'
          }
        },
        {
          id: 'lec03-5',
          num: '3.5',
          titleEn: 'WordPress Pingback, Full Browser Stack (HTTPBot), SlowLoris, R.U.D.Y. & DNS Flood (Slides 12–17)',
          titleRu: 'WordPress Pingback, Full Browser Stack (HTTPBot), SlowLoris, R.U.D.Y. и DNS-флуд (Слайды 12–17)',
          en: '<p><strong>Historical Example — WordPress Pingback DDoS (Slide 12):</strong> Older WordPress versions exposed an unauthenticated Pingback XML-RPC API allowing an attacker to send a small request (<strong>up to 400 bytes</strong>) to a vulnerable WordPress site and force it to fetch a much larger page/file from the victim—a classic reflected amplification attack (now largely mitigated by patches).</p>' +
              '<p><strong>Full Browser Stack (FBS) &amp; 2025–2026 AI Bots (Slide 13):</strong> FBS uses real headless browsers or high-fidelity emulators that load images/CSS, follow redirects, and execute JavaScript so every request looks legitimate. Modern bots like <strong><code>HTTPBot</code></strong> generate <strong>HTTP/2</strong> traffic with realistic cookies and random delays, while real-time AI maps victim networks and selects exploits (and hacktivists also run manual L7 floods). Simple signature checks fail—defenders need <em>historical statistical behavioral analysis</em> and real-time server telemetry.</p>' +
              '<p><strong>Slow and Low Attacks (Slides 14–16):</strong> Effective through <em>connection tie-up rather than traffic volume</em>:</p>' +
              '<ul>' +
                '<li><strong>SlowLoris (Slides 14, 16):</strong> Exploits HTTP header termination—opens many connections and never sends the final terminating sequence, keeping slots open until legitimate visitors receive <code>503 Service Unavailable</code>. Easily stopped by robust DDoS protection, yet dangerous to poorly protected servers.</li>' +
                '<li><strong>R.U.D.Y. — "Are You Dead Yet" (Slide 15):</strong> Targets HTTP <code>POST</code> forms (banking logins, online stores, reservation/ticketing sites) by transmitting form data <strong>one byte at a time with pauses</strong> so the server holds the connection open until form-handling threads run out.</li>' +
              '</ul>' +
              '<p><strong>Infrastructure Attack — DNS Flood (Slide 17):</strong> DNS acts as the "Internet’s phone book" translating domain names to IPs. Floods of spoofed UDP queries overwhelm a domain’s authoritative DNS servers so the web server itself stays healthy yet becomes unreachable because visitors cannot resolve its IP ("no phone book, no number to call").</p>',
          ru: '<p><strong>Исторический пример — WordPress Pingback DDoS (Слайд 12):</strong> Старые версии WordPress имели открытый API без авторизации: запрос до <strong>400 байт</strong> заставлял узел скачивать крупный файл с целевого сервера (отражённое усиление; ныне закрыто обновлениями).</p>' +
              '<p><strong>Full Browser Stack (FBS) и ИИ-боты 2025–2026 (Слайд 13):</strong> FBS применяет полноценные браузеры или эмуляторы (загрузка картинок/CSS, редиректы, исполнение JS), неотличимые от человека. Боты уровня <strong><code>HTTPBot</code></strong> шлют <strong>HTTP/2</strong>-трафик с реалистичными cookies и случайными задержками, а ИИ в реальном времени строит карту сети и подбирает эксплойты. Нужен статистический анализ исторического поведения и мониторинг сервера в реальном времени.</p>' +
              '<p><strong>Атаки Slow and Low (Слайды 14–16):</strong> Эффективны не объёмом трафика, а <em>удержанием соединений</em>:</p>' +
              '<ul>' +
                '<li><strong>SlowLoris (Слайды 14, 16):</strong> эксплуатирует завершение HTTP-сессии — открывает множество соединений и не отправляет завершающую последовательность, вызывая у реальных пользователей ошибку <code>503 Service Unavailable</code>.</li>' +
                '<li><strong>R.U.D.Y. («Ты ещё жив?», Слайд 15):</strong> атакует формы <code>POST</code> (банки, магазины, бронирование), передавая тело формы <strong>по 1 байту с паузами</strong>, из-за чего сервер держит сокет открытым и исчерпывает пул обработчиков.</li>' +
              '</ul>' +
              '<p><strong>Атака на инфраструктуру — DNS-флуд (Слайд 17):</strong> DNS — «телефонная книга Интернета». Залив DNS-серверы домена поддельными UDP-запросами, злоумышленник делает исправный сайт недоступным, так как пользователи не могут получить его IP-адрес.</p>',
          table: {
            captionEn: 'L7 & Infrastructure Attack Comparison (Slides 9–17)',
            captionRu: 'Сравнение атак уровня L7 и инфраструктуры (Слайды 9–17)',
            headersEn: ['Attack', 'Mechanism', 'Key Quantitative / Technical Detail'],
            headersRu: ['Атака', 'Механизм', 'Ключевая деталь'],
            rows: [
              ['HTTP Flood / Business Logic', 'GET/POST floods or cart/forum/auth-API abuse', 'Mitigated by WAF, rate limit, CAPTCHA, anomaly alerts (50→5,000/min), CDN'],
              ['HTTPS Flood / THC-SSL-DoS', 'TLS handshake & key renegotiation spam', '~15× server CPU cost vs. attacker; encrypted payload hides from basic firewalls'],
              ['WordPress Pingback', 'Reflected amplification via public Pingback API', '<=400-byte request triggers large download from target'],
              ['FBS / HTTPBot', 'Full browser JS/CSS + HTTP/2 + AI exploit selection', 'Mimics real users; requires historical statistical analysis'],
              ['SlowLoris / R.U.D.Y.', 'Incomplete HTTP headers vs. 1-byte/pause POST forms', 'Slow & Low: exhausts connections (HTTP 503) with minimal bandwidth'],
              ['DNS Flood', 'Spoofed UDP flood against domain DNS servers', 'Server stays online, but "phone book" fails IP resolution']
            ]
          }
        },
        {
          id: 'lec03-6',
          num: '3.6',
          titleEn: 'Network Traffic Analysis & 3-Step Incident Response Framework (Slides 18–19)',
          titleRu: 'Анализ сетевого трафика и 3-этапная схема реагирования на инциденты (Слайды 18–19)',
          en: '<p>Slide 18 organizes how network traffic analysis supports cybersecurity and incident response into <strong>three sequential pillars</strong>:</p>' +
              '<ol>' +
                '<li><strong>Threat Detection:</strong> Combines three complementary analytical layers—<code>Protocol-based</code> (inspecting malformed/anomalous headers and protocol state machines) → <code>Traffic-based</code> (flow volumes, spikes, packet rates, baselines) → <code>Host-based</code> (endpoint/server resource exhaustion, process and socket states).</li>' +
                '<li><strong>Breach Analysis:</strong> Investigating compromised nodes, entry vectors, botnet C&amp;C patterns, and impacted assets after detection.</li>' +
                '<li><strong>Remediation Prioritization:</strong> Ranking containment and recovery actions by business criticality and blast radius.</li>' +
              '</ol>' +
              '<p>Slide 19 closes with the 2025–2026 DDoS key takeaways: <strong>31.4 Tbps</strong> record (Dec 2025, Aisuru botnet), <strong>+700%</strong> surge in 14 months, and <strong>+104%</strong> 2-year growth in L7 attacks (Akamai).</p>',
          ru: '<p>На Слайде 18 показана трёхуровневая схема поддержки кибербезопасности и реагирования на инциденты с помощью анализа сетевого трафика:</p>' +
              '<ol>' +
                '<li><strong>Обнаружение угроз (Threat detection):</strong> включает три метода анализа — <code>на основе протоколов (Protocol-based)</code> → <code>на основе трафика (Traffic-based)</code> → <code>на основе хоста (Host-based)</code>.</li>' +
                '<li><strong>Анализ взлома (Breach analysis):</strong> расследование вектора атаки, затронутых узлов и поведения C&amp;C-инфраструктуры.</li>' +
                '<li><strong>Приоритизация устранения (Remediation prioritization):</strong> определение очерёдности мер локализации и восстановления.</li>' +
              '</ol>' +
              '<p>Слайд 19 резюмирует главные цифры 2025–2026 гг.: рекорд <strong>31,4 Тбит/с</strong> (декабрь 2025, ботнет Aisuru), рост на <strong>+700%</strong> за 14 месяцев и <strong>+104%</strong> роста L7-атак за 2 года (Akamai).</p>'
        }
      ],
      quiz: [
        {
          qEn: 'What are the key 2024–2026 DDoS statistics from Lecture 3 (peak volume, botnet name, C&C rate, and L7/API growth)?',
          qRu: 'Назовите ключевую статистику DDoS 2024–2026 из лекции 3 (пиковый объём, ботнет, команды C&C и рост L7/API).',
          aEn: 'Peak DDoS grew from 3.8 Tbps (Oct 2024) to 31.4 Tbps (Dec 2025)—over +700% in 14 months—driven by the Aisuru botnet (1.7B C&C commands in 3 days, ~1/3 of global backbone DDoS traffic). L7 attacks rose +104% over 2 years (Akamai) and API attacks rose +113% over the past year.',
          aRu: 'Пик DDoS вырос с 3,8 Тбит/с (окт. 2024) до 31,4 Тбит/с (дек. 2025, +700% за 14 мес.) из-за ботнета Aisuru (1,7 млрд команд за 3 дня, ~1/3 глобального DDoS-трафика). L7-атаки выросли на +104% за 2 года (Akamai), атаки на API — на +113% за год.'
        },
        {
          qEn: 'How do SYN Flood and TCP Connection Flood differ in handshake phase, connection state, and SYN Cookies defense?',
          qRu: 'Чем SYN-флуд отличается от TCP Connection Flood по фазе атаки, состоянию соединения и роли SYN Cookies?',
          aEn: 'SYN Flood attacks the establishment phase, leaving connections half-open in SYN_RECEIVED (no final ACK) to fill the SYN queue; SYN Cookies avoid pre-allocating memory via encrypted sequence numbers, though verifying them under massive load stresses CPU. TCP Connection Flood completes the handshake into ESTABLISHED state and holds idle sockets open to exhaust connection tables, RAM, CPU, and file descriptors.',
          aRu: 'SYN-флуд атакует фазу установки, оставляя соединения полуоткрытыми (SYN_RECEIVED) и переполняя очередь SYN; SYN Cookies защищают память, но нагружают CPU при проверке. TCP Connection Flood завершает рукопожатие (ESTABLISHED) и держит соединения пустыми, истощая таблицу соединений, RAM, CPU и дескрипторы.'
        },
        {
          qEn: 'Why is an HTTPS Flood ~15× more taxing on the server, and how does THC-SSL-DoS operate?',
          qRu: 'Почему HTTPS-флуд нагружает сервер в ~15 раз сильнее и как работает THC-SSL-DoS?',
          aEn: 'TLS handshake cryptography costs the server ~15× more compute than the attacker, firewalls cannot inspect encrypted traffic without costly decryption, and real browser IPs blend in. THC-SSL-DoS opens a standard SSL connection and repeatedly sends key renegotiation requests hundreds of times per second until server CPU is exhausted.',
          aRu: 'Криптография TLS-рукопожатия стоит серверу примерно в 15 раз больше ресурсов, чем атакующему, а файрволы не могут инспектировать шифрованный трафик. THC-SSL-DoS устанавливает SSL-сессию и сотни раз в секунду отправляет запрос на пересогласование ключей (key renegotiation).'
        },
        {
          qEn: 'Distinguish SlowLoris, R.U.D.Y., Full Browser Stack (HTTPBot), and DNS Flood.',
          qRu: 'Разграничьте SlowLoris, R.U.D.Y., Full Browser Stack (HTTPBot) и DNS-флуд.',
          aEn: 'SlowLoris keeps HTTP GET connections open by withholding the final header termination sequence (causing 503 errors). R.U.D.Y. sends HTTP POST form data 1 byte at a time with pauses. FBS/HTTPBot emulates full browsers (JS/CSS, HTTP/2, realistic cookies/delays, AI exploit selection). DNS Flood overwhelms authoritative DNS ("phone book") so visitors cannot resolve the site’s IP even if the web server is up.',
          aRu: 'SlowLoris не отправляет завершение HTTP-заголовка; R.U.D.Y. шлёт POST-формы по 1 байту с паузами; FBS/HTTPBot имитирует полноценный браузер с JS/CSS и HTTP/2; DNS-флуд выводит из строя «телефонную книгу» (DNS), делая работающий сайт недоступным по домену.'
        },
        {
          qEn: 'What are the 3 main areas and 3 detection layers in Lecture 3’s network traffic analysis framework?',
          qRu: 'Назовите 3 основных этапа и 3 уровня обнаружения в схеме анализа сетевого трафика из лекции 3.',
          aEn: 'The 3 main areas are (1) Threat detection, (2) Breach analysis, and (3) Remediation prioritization. Threat detection combines Protocol-based, Traffic-based, and Host-based analysis.',
          aRu: 'Три этапа: (1) обнаружение угроз, (2) анализ взлома, (3) приоритизация устранения. Обнаружение опирается на анализ протоколов (Protocol-based), трафика (Traffic-based) и хоста (Host-based).'
        }
      ]
    },
    {
      id: 'lec04',
      part: 'part6',
      code: 'L04',
      lectures: ['L04'],
      titleEn: 'Lecture 4 — Wireless (Wi-Fi) Security & Cloud Application Incidents',
      titleRu: 'Лекция 4 — Безопасность беспроводных сетей (Wi-Fi) и расследование облачных инцидентов',
      summaryEn: 'Complete slide-by-slide conspect of KBTU Lecture 4 (21 slides, Prof. Assel K. Mukasheva): why Wi-Fi has an extra physical vulnerability, SSID vs. BSSID vs. ESS, WEP (1999)→WPA (2003)→WPA2 (2004 AES)→WPA3 (2018)→Wi-Fi 7 (mandatory WPA3 on 6 GHz), SSID hiding (airodump-ng) & MAC spoofing myths, KRACK (2017), 2025 WPA3 downgrade & mesh bugs, Rogue AP & Evil Twin, Enhanced Open (OWE), RF perimeter design (1 strong AP vs. 3 weaker APs), Client Steering/Auto Healing/Seamless Roaming, Cloud Shared Responsibility, and 4 cloud breach cases (Capital One 2019, Snowflake 2024, Salesforce OAuth 2025, Oracle EBS 2025).',
      summaryRu: 'Полный послайдовый конспект лекции 4 КБТУ (21 слайд, проф. А.К. Мукашева): уязвимость радиоэфира, SSID/BSSID/ESS, эволюция WEP (1999)→WPA (2003)→WPA2 (2004 AES)→WPA3 (2018)→Wi-Fi 7 (обязательный WPA3 на 6 ГГц), мифы скрытия SSID (airodump-ng) и MAC-фильтрации, атака KRACK (2017), даунгрейд WPA3 и баг mesh-сетей (2025), Rogue AP и Evil Twin, Enhanced Open (OWE), геометрия радиопокрытия (1 мощная ТД vs 3 слабые ТД), Client Steering / Auto Healing / Seamless Roaming, модель разделённой ответственности в облаке и 4 кейса (Capital One 2019, Snowflake 2024, Salesforce OAuth 2025, Oracle EBS 2025).',
      tags: ['l04', 'wifi-security', 'wpa3', 'wifi-7', 'krack', 'evil-twin', 'owe', 'shared-responsibility', 'cloud-incidents', 'oauth'],
      sections: [
        {
          id: 'lec04-1',
          num: '4.1',
          titleEn: 'Wireless Fundamentals, SSID/BSSID/ESS & Protocol Evolution WEP → WPA3 (Slides 1–4)',
          titleRu: 'Основы безопасности Wi-Fi, SSID/BSSID/ESS и эволюция протоколов WEP → WPA3 (Слайды 1–4)',
          en: '<p><strong>Why Radio Waves Add One Extra Vulnerability (Slide 2):</strong> Wired networks keep traffic inside cables behind walls, whereas Wi-Fi broadcasts radio waves into open air. Any laptop within range can passively capture frames from outside the building without physical entry. Therefore, Wi-Fi security must compensate via encryption, authentication, and access control to guarantee Confidentiality, Integrity, and Availability.</p>' +
              '<p><strong>Three Core Wi-Fi Identifiers (Slide 3):</strong></p>' +
              '<ul>' +
                '<li><strong>SSID (Network Name):</strong> Human-readable network name seen when scanning; freely configurable.</li>' +
                '<li><strong>BSSID (Access Point "ID" / "Serial Number"):</strong> The unique hardware <strong>MAC address</strong> of a specific access point, <em>always broadcast</em> in the air.</li>' +
                '<li><strong>ESS (Extended Service Set):</strong> A group of multiple access points sharing the same SSID for seamless roaming across a building.</li>' +
              '</ul>' +
              '<p><strong>Evolution of Wi-Fi Protection (Slide 4):</strong> Every protocol succeeded the previous one because its predecessor was broken: <strong>WEP (1999)</strong>—crackable in minutes, never use → <strong>WPA (2003)</strong>—temporary fix replacing WEP → <strong>WPA2 (2004)</strong>—solid AES encryption, mass-market standard → <strong>WPA3 (2018)</strong>—protects even weak passwords, today’s standard.</p>',
          ru: '<p><strong>Почему у Wi-Fi на одну уязвимость больше (Слайд 2):</strong> Радиоволны не запереть в стенах здания — перехватить трафик можно с обычного ноутбука даже с улицы без физического проникновения. Безопасность Wi-Fi компенсирует это шифрованием, аутентификацией и контролем доступа для обеспечения CIA.</p>' +
              '<p><strong>Из чего состоит Wi-Fi-сеть (Слайд 3):</strong></p>' +
              '<ul>' +
                '<li><strong>SSID (имя сети):</strong> видимое пользователю название, задаётся произвольно.</li>' +
                '<li><strong>BSSID («серийный номер» точки доступа):</strong> уникальный <strong>MAC-адрес</strong> конкретной ТД, который <em>всегда транслируется в эфир</em>.</li>' +
                '<li><strong>ESS (группа точек доступа):</strong> несколько ТД с одним SSID для бесшовного перемещения по зданию.</li>' +
              '</ul>' +
              '<p><strong>Эволюция защиты (Слайд 4):</strong> Каждый стандарт появлялся как ответ на взлом предыдущего: <strong>WEP (1999)</strong> — взламывается за минуты, никогда не использовать → <strong>WPA (2003)</strong> — временная заплатка → <strong>WPA2 (2004)</strong> — надёжное шифрование AES, массовый стандарт → <strong>WPA3 (2018)</strong> — защищает даже слабые пароли, современный стандарт.</p>',
          table: {
            captionEn: 'Wi-Fi Identifiers & Security Protocol Timeline (Slides 3–4, 7)',
            captionRu: 'Идентификаторы Wi-Fi и эволюция протоколов защиты (Слайды 3–4, 7)',
            headersEn: ['Term / Protocol', 'Year / Type', 'Security Status / Role'],
            headersRu: ['Термин / протокол', 'Год / тип', 'Статус безопасности / роль'],
            rows: [
              ['SSID / BSSID / ESS', 'Architecture', 'Network name / AP MAC address (always broadcast) / multi-AP group'],
              ['WEP', '1999', 'Broken; crackable in minutes—never use'],
              ['WPA', '2003', 'Interim fix replacing WEP'],
              ['WPA2', '2004', 'Solid AES encryption; mass-market standard (patched against 2017 KRACK)'],
              ['WPA3 / Wi-Fi 7 (6 GHz)', '2018 / Current', 'Protects weak passwords; mandatory in Wi-Fi 7 on 6 GHz band']
            ]
          }
        },
        {
          id: 'lec04-2',
          num: '4.2',
          titleEn: 'Wi-Fi Myths (Hidden SSID, MAC Filtering), KRACK (2017), 2025 Downgrades & Wi-Fi 7 (Slides 5–7)',
          titleRu: 'Мифы Wi-Fi (скрытие SSID, MAC-фильтр), KRACK (2017), даунгрейды 2025 и Wi-Fi 7 (Слайды 5–7)',
          en: '<p><strong>Two Security Myths Offering Only False Comfort (Slide 5):</strong> Both filter out casual passersby but fail against any targeted attacker: (1) <strong>Hiding the SSID</strong>—the AP still constantly broadcasts its BSSID (MAC) and client probes expose the name; tools like <strong><code>airodump-ng</code></strong> uncover a hidden network in seconds; (2) <strong>MAC Filtering</strong>—an attacker sniffs allowed client MAC addresses from the air and spoofs one onto their own interface.</p>' +
              '<p><strong>2017 Incident — KRACK (Key Reinstallation Attack, Slide 6):</strong> KRACK targeted a flaw in the <strong>WPA2 protocol itself</strong> (during secure connection establishment between device and router), <em>not</em> the Wi-Fi password. Therefore, changing to even the strongest password could not mitigate KRACK; only <strong>updating device and router firmware</strong> fixed the protocol bug—proving why security updates are mandatory.</p>' +
              '<p><strong>2025–2026 Developments (Slide 7):</strong> Attackers still bypass WPA3 via <strong>WPA3 downgrade attacks (2025)</strong> that trick clients into falling back to WPA2, and a <strong>2025 WPA3 mesh implementation vulnerability</strong> proved even modern protocols have coding flaws. In response, <strong>Wi-Fi 7 mandates WPA3</strong> for the <strong>6 GHz band</strong> at the standard level—eliminating protocol downgrade risk rather than relying on individual administrators.</p>',
          ru: '<p><strong>Два мифа безопасности (Слайд 5):</strong> Оба дают лишь видимость защиты и не останавливают целевую атаку: (1) <strong>скрытие SSID</strong> — точка доступа всё равно постоянно вещает свой MAC-адрес (BSSID), и сканер вроде <strong><code>airodump-ng</code></strong> находит «скрытую» сеть за секунды; (2) <strong>MAC-фильтрация</strong> — атакующий подслушивает в эфире MAC разрешённого устройства и подменяет им свой.</p>' +
              '<p><strong>Реальный инцидент 2017 г. — KRACK (Key Reinstallation Attack, Слайд 6):</strong> Уязвимым оказался <em>сам протокол WPA2</em> на этапе установки защищённого соединения, а не пароль. Поэтому смена пароля на сколь угодно сложный не помогала — спасло только <strong>обновление прошивок устройств и роутеров</strong>.</p>' +
              '<p><strong>Актуально в 2025–2026 гг. (Слайд 7):</strong> В 2025 г. зафиксированы <strong>атаки понижения версии (WPA3 downgrade)</strong>, вынуждающие устройство переключиться на менее стойкий WPA2, а также <strong>уязвимость в mesh-сетях на базе WPA3</strong>. Стандарт <strong>Wi-Fi 7 впервые сделал WPA3 обязательным для диапазона 6 ГГц</strong> на уровне самого стандарта, исключая возможность даунгрейда.</p>',
          trap: {
            en: 'Exam Trap: On KRACK (2017), changing the Wi-Fi password is a classic wrong answer—the vulnerability lived in the WPA2 handshake protocol, so only firmware patches fixed it.',
            ru: 'Ловушка экзамена: при атаке KRACK (2017) смена пароля Wi-Fi НЕ помогала, так как уязвимость была в самом протоколе установления соединения WPA2 — спасало только обновление прошивки.'
          }
        },
        {
          id: 'lec04-3',
          num: '4.3',
          titleEn: 'Rogue AP, Evil Twin, Enhanced Open (OWE), RF Perimeter Design & Smart Features (Slides 8–12)',
          titleRu: 'Rogue AP, Evil Twin, Enhanced Open (OWE), физическая зона покрытия и умные функции (Слайды 8–12)',
          en: '<p><strong>Rogue AP &amp; Evil Twin (Slide 8):</strong> A <em>Rogue AP</em> is an unauthorized foreign access point outside admin control. In an <strong>Evil Twin</strong> attack—common at airports, cafes, and conferences—an attacker clones a legitimate SSID (e.g., <code>Cafe_WiFi</code>) → the victim’s device remembers the name and auto-connects → all traffic flows through the attacker in a classic <strong>Man-in-the-Middle (MitM)</strong> position. Enterprise APs counter this using built-in RF scanning that automatically detects and blocks cloned APs.</p>' +
              '<p><strong>Enhanced Open — OWE (Slide 9):</strong> Classic passwordless guest Wi-Fi lacks a shared key so traffic travels unencrypted. <strong>Enhanced Open (Opportunistic Wireless Encryption, OWE)</strong> keeps passwordless convenience while transparently encrypting each user’s wireless link—not total defense against a targeted attacker on the same LAN, but stops trivial passive eavesdropping.</p>' +
              '<p><strong>Hidden Security Factor — RF Coverage Geometry (Slide 10):</strong></p>' +
              '<ul>' +
                '<li><strong>1 Powerful AP (Insecure):</strong> Circular full-power broadcast bleeds through office walls into streets and parking lots, letting an attacker sniff from a car outside the fence.</li>' +
                '<li><strong>3+ Weaker APs (Secure):</strong> Output power is deliberately lowered and distributed across multiple APs so RF stays almost strictly inside building walls—forcing an attacker into close range under CCTV surveillance.</li>' +
              '</ul>' +
              '<p><strong>Three Smart Adaptive Features Helping Security (Slide 11) &amp; 5-Rule Checklist (Slide 12):</strong> (1) <strong>Client Steering</strong> (moves devices to less congested frequency bands), (2) <strong>Auto Healing</strong> (neighbor APs raise power if one AP fails to cover blind spots automatically), and (3) <strong>Seamless Roaming</strong> (switches APs mid-session without drops, keeping VPN tunnels stable). <em>5-Rule Checklist:</em> (1) Use WPA3, WPA2 minimum—never WEP; (2) don’t rely on SSID hiding/MAC filtering alone; (3) keep router/AP firmware updated; (4) separate guest network for visitors; (5) always use a VPN on public networks.</p>',
          ru: '<p><strong>Rogue AP и Evil Twin (Слайд 8):</strong> <em>Rogue AP</em> — чужая неконтролируемая точка доступа. При сценарии <strong>Evil Twin</strong> («Злой двойник» в аэропортах, кафе, на конференциях) атакующий копирует имя настоящей сети (<code>Cafe_WiFi</code>) → устройство жертвы автоматически подключается → весь трафик проходит через злоумышленника (классический <strong>MitM</strong>). Корпоративные ТД с радиочастотным сканированием автоматически блокируют таких клонов.</p>' +
              '<p><strong>Enhanced Open / OWE (Слайд 9):</strong> Обычный гостевой Wi-Fi без пароля не шифруется. Технология <strong>OWE</strong> прозрачно шифрует радиоканал без ввода пароля — не спасает от целевой атаки внутри той же сети, но полностью закрывает примитивный перехват соседнего столика.</p>' +
              '<p><strong>Скрытый фактор безопасности — геометрия покрытия (Слайд 10):</strong> <strong>Одна мощная ТД</strong> на полной мощности «пробивает» стены и позволяет перехват прямо из машины у забора. <strong>Несколько слабых ТД</strong> с искусственно заниженной мощностью удерживают сигнал внутри периметра здания, вынуждая атакующего подходить вплотную под камеры наблюдения.</p>' +
              '<p><strong>Три умные функции (Слайд 11) и чек-лист из 5 правил (Слайд 12):</strong> (1) <strong>Client Steering</strong> (перевод клиента на менее загруженный диапазон), (2) <strong>Auto Healing</strong> (соседние ТД повышают мощность при отказе одной точки), (3) <strong>Seamless Roaming</strong> (переключение без разрыва связи и VPN). <em>Чек-лист:</em> WPA3 (минимум WPA2, без WEP); не полагаться только на скрытый SSID и MAC-фильтр; обновлять прошивки; отдельная гостевая сеть; VPN в публичных сетях.</p>',
          hook: {
            en: 'Memory Hook: "3 weak APs keep signal inside walls; 1 strong AP feeds attackers in the parking lot."',
            ru: 'Крючок: «3 слабые ТД держат сигнал в стенах; 1 мощная раздаёт трафик на парковку».'
          }
        },
        {
          id: 'lec04-4',
          num: '4.4',
          titleEn: 'Cloud Application Risks: Shared Responsibility Model & 4 Recurring Causes (Slides 13–15)',
          titleRu: 'Риски облачных приложений: модель разделённой ответственности и 4 причины утечек (Слайды 13–15)',
          en: '<p>Modern enterprises store massive data inside cloud SaaS/IaaS/data platforms—<strong>Snowflake, Salesforce, Oracle Cloud, AWS, and Google Cloud</strong> (Slide 13). Because cloud apps execute on provider servers accessed over the Internet, security follows the <strong>Shared Responsibility Model</strong> (Slide 14):</p>' +
              '<ul>' +
                '<li><strong>Cloud Provider Responsibility:</strong> Security <em>of</em> the platform itself—physical data centers, servers, core infrastructure, and hardware protection (where customers cannot intervene).</li>' +
                '<li><strong>Customer Responsibility:</strong> Security <em>in</em> the cloud—access settings, whether <strong>MFA</strong> is enabled, user permissions, what data is shared, and where it is exposed. Almost every major cloud breach occurred <em>not</em> because AWS or Google was hacked, but because the customer left the door open.</li>' +
              '</ul>' +
              '<p><strong>Four Recurring Client-Side Causes of Cloud Incidents (Slide 15):</strong> (1) <strong>Compromised credentials</strong> (stolen password without MFA); (2) <strong>Unpatched software vulnerabilities</strong> (third-party software connected to cloud left un-updated); (3) <strong>Misconfiguration</strong> (storage bucket or WAF accidentally left open); (4) <strong>Abuse of trusted integrations</strong> (stolen OAuth tokens handing over legitimate, passwordless access).</p>',
          ru: '<p>Сегодня данные компаний массово хранятся в облаках — <strong>Snowflake, Salesforce, Oracle Cloud, AWS, Google Cloud</strong> (Слайд 13). Работа в облаке строится по <strong>модели разделённой ответственности</strong> (Слайд 14):</p>' +
              '<ul>' +
                '<li><strong>Зона ответственности провайдера:</strong> безопасность самой платформы — серверы, дата-центры, базовая инфраструктура, физическая охрана оборудования.</li>' +
                '<li><strong>Зона ответственности клиента:</strong> настройки доступа, включение <strong>MFA</strong>, права пользователей, политики публикации и обмена данными. Подавляющее большинство утечек происходит не из-за взлома Amazon или Google, а из-за «открытой двери» со стороны клиента.</li>' +
              '</ul>' +
              '<p><strong>Четыре типичные клиентские причины облачных инцидентов (Слайд 15):</strong> (1) <strong>скомпрометированные учётные данные</strong> (украденный пароль без MFA); (2) <strong>необновлённое ПО</strong> (сторонние компоненты в облаке без патчей); (3) <strong>ошибки конфигурации (Misconfiguration)</strong> (открытый бакет или WAF); (4) <strong>злоупотребление доверенными интеграциями</strong> (кража OAuth-токенов).</p>'
        },
        {
          id: 'lec04-5',
          num: '4.5',
          titleEn: 'Four Landmark Cloud Incidents (2019–2025) & Layered Defense Checklist (Slides 16–21)',
          titleRu: 'Четыре громких облачных инцидента (2019–2025) и послойный чек-лист защиты (Слайды 16–21)',
          en: '<p>Slides 16–19 dissect four major real-world cloud incidents where the cloud vendor itself was never compromised:</p>' +
              '<ul>' +
                '<li><strong>Incident 1 (2019) — Capital One on AWS (Misconfiguration):</strong> A former AWS employee discovered an improperly configured Web Application Firewall (WAF) and accessed Capital One’s internal cloud resources, stealing <strong>100+ million customer records</strong> (names, addresses, SSNs, card data). AWS as a platform was not hacked.</li>' +
                '<li><strong>Incident 2 (2024) — Snowflake ("Attack Without a Single Breach" — No MFA):</strong> Malware infected client-company employees and stole valid passwords; because customer organizations (including <strong>AT&amp;T, Ticketmaster, and Santander</strong>) failed to enable MFA on Snowflake, a password alone sufficed to exfiltrate hundreds of millions of records (including AT&amp;T customer calls and messages).</li>' +
                '<li><strong>Incident 3 (2025) — Salesforce OAuth Integration Abuse ("Trust Keys"):</strong> Cloud services connect via OAuth tokens so apps trust each other without passwords. Attackers stole OAuth tokens from one marketing service integrated with Salesforce and accessed data across <strong>700+ client companies</strong>—no passwords stolen, no software vulnerabilities exploited, traffic appeared completely legitimate.</li>' +
                '<li><strong>Incident 4 (2025) — Oracle E-Business Suite (Unpatched Software):</strong> Attackers exploited known vulnerabilities in Oracle products—specifically <strong>Oracle E-Business Suite</strong> (used for finance, HR, and supply chain)—that organizations failed to patch in time, mirroring the 2017 Wi-Fi KRACK lesson.</li>' +
              '</ul>' +
              '<p><strong>Five Cloud Organizational Controls &amp; Defense-in-Depth (Slides 20–21):</strong> (1) Enable MFA on every cloud account, no exceptions; (2) grant minimum permissions needed (never "just in case"); (3) regularly audit storage/service settings for public exposure; (4) periodically review and prune OAuth tokens/integrations; (5) patch all third-party cloud software. <em>Closing principle:</em> security is always layered—Wi-Fi (encryption protocol + smart AP placement + firmware updates + user sense) and Cloud (MFA + least privilege + integration control + timely patches).</p>',
          ru: '<p>На слайдах 16–19 разобраны 4 реальных облачных инцидента — и ни в одном из них сам облачный провайдер технически взломан не был:</p>' +
              '<ul>' +
                '<li><strong>Инцидент 1 (2019) — Capital One в AWS (ошибка конфигурации):</strong> бывшая сотрудница AWS нашла неправильно настроенный WAF и через него выгрузила <strong>100+ млн записей клиентов</strong> (имена, адреса, SSN, карты). Платформа Amazon не взламывалась.</li>' +
                '<li><strong>Инцидент 2 (2024) — Snowflake («атака без единого взлома» — отсутствие MFA):</strong> вредоносное ПО украло пароли сотрудников компаний-клиентов (<strong>AT&amp;T, Ticketmaster, Santander</strong>); из-за отключённой MFA обычного пароля хватило для кражи сотен миллионов записей (вкл. звонки и переписку абонентов AT&amp;T).</li>' +
                '<li><strong>Инцидент 3 (2025) — Salesforce через доверенные интеграции OAuth:</strong> злоумышленники похитили <strong>OAuth-токены («ключи доверия»)</strong> у маркетингового сервиса, интегрированного с Salesforce, и получили доступ к данным <strong>700+ компаний</strong> без паролей и эксплойтов — трафик выглядел полностью легитимным.</li>' +
                '<li><strong>Инцидент 4 (2025) — Oracle E-Business Suite (необновлённое ПО):</strong> злоумышленники проэксплуатировали известные и давно исправленные производителем уязвимости в корпоративной ERP-системе Oracle E-Business Suite (финансы, HR, цепочки поставок) — прямой аналог урока KRACK.</li>' +
              '</ul>' +
              '<p><strong>Пять организационных мер для облака и эшелонированная защита (Слайды 20–21):</strong> (1) MFA на всех аккаунтах без исключений; (2) минимальные права (не «на всякий случай»); (3) регулярный аудит открытого доступа к хранилищам/сервисам; (4) ревизия и отзыв лишних интеграций и OAuth-токенов; (5) своевременное обновление стороннего ПО. Безопасность — всегда многослойная система, а не одна стена.</p>',
          table: {
            captionEn: 'Summary of the 4 Cloud Incidents in Lecture 4 (Slides 16–19)',
            captionRu: 'Сводная таблица 4 облачных инцидентов из лекции 4 (Слайды 16–19)',
            headersEn: ['Year & Target', 'Root Cause (Client Side)', 'Scale / Key Takeaway'],
            headersRu: ['Год и цель', 'Причина (на стороне клиента)', 'Масштаб / главный вывод'],
            rows: [
              ['2019 · Capital One (AWS)', 'Misconfigured WAF', '100M+ records leaked; AWS platform itself was not breached'],
              ['2024 · Snowflake (AT&T, Ticketmaster, Santander)', 'Malware-stolen passwords + No MFA', 'Hundreds of millions of records; Snowflake had no platform flaw'],
              ['2025 · Salesforce Integrations', 'Stolen OAuth "trust keys" from marketing app', '700+ companies impacted; zero passwords or software bugs used'],
              ['2025 · Oracle E-Business Suite', 'Unpatched known vulnerabilities', 'Major global orgs breached via missing patches (same lesson as KRACK)']
            ]
          }
        }
      ],
      quiz: [
        {
          qEn: 'Distinguish SSID, BSSID, and ESS, and explain why SSID hiding and MAC filtering fail against targeted attackers.',
          qRu: 'Разграничьте SSID, BSSID и ESS и объясните, почему скрытие SSID и MAC-фильтрация не защищают от целевой атаки.',
          aEn: 'SSID is the visible network name, BSSID is a single AP’s unique MAC address (always broadcast), and ESS is a group of APs sharing an SSID for roaming. SSID hiding fails because BSSID is still broadcast and tools like airodump-ng reveal the network in seconds; MAC filtering fails because attackers sniff an authorized client’s MAC in the air and spoof it.',
          aRu: 'SSID — имя сети, BSSID — уникальный MAC-адрес точки доступа (всегда вещается в эфир), ESS — группа ТД с общим SSID. Скрытый SSID раскрывается за секунды сканером airodump-ng, а разрешённый MAC-адрес легко перехватывается в эфире и подменяется.'
        },
        {
          qEn: 'Why didn’t changing the Wi-Fi password stop KRACK (2017), and how do 2025 downgrade attacks and Wi-Fi 7 relate?',
          qRu: 'Почему смена пароля не спасала от KRACK (2017) и как связаны даунгрейд-атаки 2025 г. и Wi-Fi 7?',
          aEn: 'KRACK exploited a flaw in the WPA2 protocol’s key-reinstallation handshake rather than the password, so only firmware patches fixed it. In 2025, attackers forced WPA3-to-WPA2 downgrades and exploited a WPA3 mesh bug; Wi-Fi 7 responds by making WPA3 mandatory on the 6 GHz band at the standard level.',
          aRu: 'KRACK атаковал сам протокол рукопожатия WPA2, а не пароль — помогали только патчи прошивок. В 2025 г. появились атаки понижения WPA3 до WPA2 и уязвимость mesh-сетей; Wi-Fi 7 устраняет риск даунгрейда, делая WPA3 обязательным на частоте 6 ГГц.'
        },
        {
          qEn: 'Why is using three lower-power APs more secure than one high-power AP, and how do OWE, Client Steering, Auto Healing, and Seamless Roaming help?',
          qRu: 'Почему три слабые ТД безопаснее одной мощной, и как помогают OWE, Client Steering, Auto Healing и Seamless Roaming?',
          aEn: 'One high-power AP leaks RF outside building walls to attackers in cars/streets, whereas 3 weaker APs confine coverage inside walls so eavesdroppers must come close under CCTV. OWE transparently encrypts passwordless guest Wi-Fi; Client Steering moves devices to less congested bands; Auto Healing boosts neighbor power if an AP fails; Seamless Roaming keeps connections/VPNs uninterrupted.',
          aRu: 'Одна мощная ТД пробивает стены на улицу/парковку, а 3 слабые удерживают сигнал внутри здания. OWE прозрачно шифрует открытый Wi-Fi без пароля; Client Steering переводит на свободный диапазон; Auto Healing закрывает «слепую зону» при сбое ТД; Seamless Roaming сохраняет связь и VPN.'
        },
        {
          qEn: 'Contrast provider vs. customer duties in Cloud Shared Responsibility and summarize the 4 cloud incidents (Capital One, Snowflake, Salesforce, Oracle EBS).',
          qRu: 'Разграничьте ответственность провайдера и клиента в облаке и кратко опишите 4 инцидента (Capital One, Snowflake, Salesforce, Oracle EBS).',
          aEn: 'Providers secure physical hardware, data centers, and core infrastructure; customers own access settings, MFA, least-privilege permissions, sharing, OAuth integrations, and third-party patches. Cases: Capital One 2019 (100M+ records via misconfigured AWS WAF); Snowflake 2024 (stolen passwords + no MFA hit AT&T/Ticketmaster/Santander); Salesforce 2025 (stolen OAuth tokens from marketing integration hit 700+ companies); Oracle EBS 2025 (unpatched known vulnerabilities).',
          aRu: 'Провайдер отвечает за физическую безопасность, серверы и ЦОД; клиент — за MFA, права, настройки доступа, OAuth-интеграции и патчи ПО. Кейсы: Capital One 2019 (ошибка WAF, 100+ млн записей); Snowflake 2024 (краденые пароли без MFA — AT&T, Ticketmaster, Santander); Salesforce 2025 (кража OAuth-токенов интеграции — 700+ компаний); Oracle EBS 2025 (необновлённые уязвимости).'
        }
      ]
    },
    {
      id: 'lec05',
      part: 'part6',
      code: 'L05',
      lectures: ['L05'],
      titleEn: 'Lecture 5 (Deck 6) — Administering a Secure Network',
      titleRu: 'Лекция 5 (Слайд-дек 6) — Администрирование защищённой сети',
      summaryEn: 'Complete slide-by-slide conspect of KBTU Lecture 5 (internally titled "Lecture 6", 15 slides, Prof. Assel K. Mukasheva): network administration core principles, 7 local network admin tasks, 5 international ISO FCAPS functions, 13 system administrator duties, 6-component ecosystem & SNMP Network Management Platform, Netwrix 5-step network security methodology + CIS Control 7 (7 steps), automated active response (IP blocking & TCP RESET), monthly audit cadence & Netwrix Change Tracker, 4 network device monitoring threats, and Network Administrator vs. Network Engineer comparison.',
      summaryRu: 'Полный послайдовый конспект лекции 5 КБТУ (в презентации «Лекция 6», 15 слайдов, проф. А.К. Мукашева): базовые принципы сетевого администрирования, 7 задач локальной сети, 5 международных функций ISO FCAPS, 13 обязанностей системного администратора, платформа управления сетью (SNMP NMP), 5 шагов защиты сети (Netwrix) и CIS Control 7 (7 подшагов), автоматизация реагирования (блокировка IP и TCP RESET), ежемесячный аудит и Netwrix Change Tracker, 4 угрозы сетевым устройствам и сравнение Network Administrator vs Network Engineer.',
      tags: ['l05', 'network-administration', 'fcaps', 'snmp', 'cis-control-7', 'netwrix', 'tcp-reset', 'admin-vs-engineer'],
      sections: [
        {
          id: 'lec05-1',
          num: '5.1',
          titleEn: 'Network Administration Principles, 7 Local Network Tasks & 13 Sysadmin Duties (Slides 1–3, 5)',
          titleRu: 'Принципы сетевого администрирования, 7 задач ЛВС и 13 обязанностей сисадмина (Слайды 1–3, 5)',
          en: '<p><strong>What Is Network Administration? (Slide 2):</strong> Keeping the network operational and fully managed is continuous, never-ending work spanning five core responsibilities: (1) routing configuration &amp; structure planning, (2) configuring/reconfiguring protocols, (3) evaluating &amp; improving performance, (4) troubleshooting, and (5) ensuring security &amp; privacy.</p>' +
              '<p><strong>Seven Local Network Administration Works (Slide 3):</strong> (1) IT audit of the computer network; (2) troubleshooting of the local network; (3) configuration of the computer network; (4) optimization and configuration of local network routing; (5) connecting new computers to the network; (6) organizing protection against possible unauthorized access; and (7) configuring access to the Internet and network resources.</p>' +
              '<p><strong>Thirteen Responsibilities of a System Administrator (Slide 5):</strong> (1) checking operability of databases; (2) controlling smooth operation of local networks; (3) protecting data and ensuring integrity; (4) protecting the network from illegal access; (5) adjusting user access rights to network resources; (6) providing information/informing; (7) using optimal programming methods to fully utilize network tools/resources; (8) maintaining special logs of network work; (9) providing training for local network users; (10) controlling software used; (11) controlling improvement of the local computer network; (12) developing network access rights; and (13) stopping/suspending illegal modification of network software.</p>',
          ru: '<p><strong>Базовые принципы (Слайд 2):</strong> Сетевое администрирование — непрерывная работа, включающая 5 базовых направлений: планирование структуры и маршрутизации, настройку протоколов, оценку и повышение производительности, устранение неполадок и обеспечение безопасности и приватности.</p>' +
              '<p><strong>Семь задач администрирования локальной сети (Слайд 3):</strong> (1) ИТ-аудит компьютерной сети; (2) поиск и устранение неисправностей ЛВС; (3) конфигурация сети; (4) оптимизация и настройка маршрутизации ЛВС; (5) подключение новых компьютеров; (6) организация защиты от возможного НСД; (7) настройка доступа в Интернет и к сетевым ресурсам.</p>' +
              '<p><strong>Тринадцать обязанностей системного администратора (Слайд 5):</strong> проверка работоспособности БД; контроль бесперебойной работы ЛВС; защита и целостность данных; защита от незаконного доступа; настройка прав доступа пользователей; информирование; применение оптимальных методов программирования; ведение специальных журналов работы сети; обучение пользователей ЛВС; контроль используемого ПО; контроль модернизации ЛВС; разработка прав доступа и пресечение незаконной модификации сетевого ПО.</p>'
        },
        {
          id: 'lec05-2',
          num: '5.2',
          titleEn: 'ISO FCAPS Core Functions & SNMP Network Management Platforms (Slides 4, 6–7)',
          titleRu: 'Базовые функции ISO FCAPS и платформы управления сетью на базе SNMP (Слайды 4, 6–7)',
          en: '<p><strong>Five International Standard Functions of Network Administration — FCAPS (Slide 4):</strong></p>' +
              '<ol>' +
                '<li><strong>Failure (Fault) Management:</strong> Finding, correctly identifying, and correcting all failures and malfunctions across the network.</li>' +
                '<li><strong>Configuration Management:</strong> Managing configuration of system components, including physical location, network addresses, and network operating systems.</li>' +
                '<li><strong>Network Accounting:</strong> Registration and ongoing control over resources and devices consumed/used in the network.</li>' +
                '<li><strong>Performance Management:</strong> Collecting statistical data over a specified period to minimize resource/energy consumption and plan capacity for future needs.</li>' +
                '<li><strong>Security Management:</strong> Controlling access and preserving the integrity of all data.</li>' +
              '</ol>' +
              '<p><strong>Operating Ecosystem &amp; SNMP Network Management Platform (Slides 6–7):</strong> Slide 6 chains six operational components: <code>Network Management Platform → Corporate Network → Network Management System → Security &amp; Privacy → Operating Systems → User Groups</code>. A <strong>Network Management Platform (NMP)</strong> gives admins one or more subscriber consoles, typically built on <strong>SNMP (Simple Network Management Protocol)</strong>, delivering three controls: (1) device operation and cable status, (2) business procedures, and (3) other operational aspects of the network.</p>',
          ru: '<p><strong>Пять базовых функций по международным стандартам — FCAPS (Слайд 4):</strong></p>' +
              '<ol>' +
                '<li><strong>Управление отказами (Failure/Fault Management):</strong> поиск, точная идентификация и устранение всех сбоев и неисправностей.</li>' +
                '<li><strong>Управление конфигурацией (Configuration Management):</strong> учёт и настройка компонентов, их расположения, сетевых адресов и сетевых ОС.</li>' +
                '<li><strong>Сетевой учёт (Network Accounting):</strong> регистрация и последующий контроль используемых сетевых ресурсов и устройств.</li>' +
                '<li><strong>Управление производительностью (Performance Management):</strong> сбор статистики за период для минимизации затрат ресурсов/энергии и планирования мощностей.</li>' +
                '<li><strong>Управление безопасностью (Security Management):</strong> контроль доступа и сохранение целостности всех данных.</li>' +
              '</ol>' +
              '<p><strong>Платформа управления сетью и SNMP (Слайды 6–7):</strong> Цепочка Слайда 6: <code>Network Management Platform → Corporate Network → Network Management System → Security &amp; Privacy → Operating Systems → User Groups</code>. Платформа управления сетью строится на базе протокола <strong>SNMP (Simple Network Management Protocol)</strong> и через абонентские консоли обеспечивает контроль состояния устройств и кабелей, бизнес-процедур и прочих аспектов сети.</p>',
          table: {
            captionEn: 'ISO FCAPS Five Management Functions (Slide 4)',
            captionRu: 'Пять функций управления сетью по стандарту FCAPS (Слайд 4)',
            headersEn: ['Letter', 'Function', 'Primary Goal'],
            headersRu: ['Буква', 'Функция', 'Основная задача'],
            rows: [
              ['F', 'Failure (Fault) Management', 'Find, identify, and fix network failures and malfunctions'],
              ['C', 'Configuration Management', 'Track/configure location, IP addresses, network OS'],
              ['A', 'Accounting (Network Accounting)', 'Register and control resources and devices in use'],
              ['P', 'Performance Management', 'Collect stats to cut energy/resource waste & plan growth'],
              ['S', 'Security Management', 'Control access and preserve integrity of all data']
            ]
          },
          hook: {
            en: 'Memory Hook: FCAPS = Failure · Configuration · Accounting · Performance · Security.',
            ru: 'Крючок: FCAPS = Отказы (Failure) · Конфигурация · Учёт (Accounting) · Производительность · Безопасность.'
          }
        },
        {
          id: 'lec05-3',
          num: '5.3',
          titleEn: 'Netwrix 5-Step Methodology, CIS Control 7 & Automated TCP RESET Defense (Slides 8–10)',
          titleRu: 'Методология из 5 шагов (Netwrix), CIS Control 7 и автоматический TCP RESET (Слайды 8–10)',
          en: '<p>Slides 8–11 present the 5-step network security framework (based on Netwrix &amp; CIS Controls):</p>' +
              '<ol>' +
                '<li><strong>Step 1 — Know your network (Slide 8):</strong> Maintain a complete, up-to-date inventory of <em>all</em> hardware assets accessing the network physically, virtually, or remotely—even devices not under IT control (user endpoints, servers, non-computing/IoT devices, network gear).</li>' +
                '<li><strong>Step 2 — Identify &amp; remediate vulnerabilities via CIS Control 7 (Slide 8):</strong> Seven mandatory sub-steps: (1) establish/maintain a vulnerability management process; (2) establish/maintain a remediation process; (3) perform automated OS patch management; (4) perform automated application patch management; (5) perform automated vulnerability scans of <em>internal</em> enterprise assets; (6) perform automated vulnerability scans of <em>externally exposed</em> enterprise assets; (7) remediate detected vulnerabilities.</li>' +
                '<li><strong>Step 3 — Strengthen defenses &amp; monitor for threats (Slide 9):</strong> Layer 10 controls: NAT, firewalls (never disable personal firewalls), VPNs, Intrusion Detection Systems (IDS), centralized logging with immediate log analysis, web domain whitelisting, proxy server for workstation Internet access, least privilege, network segmentation, and a <strong>consistent, common time source</strong> (NTP for log correlation).</li>' +
                '<li><strong>Step 4 — Automate response to network attacks (Slide 10):</strong> Automate blocking IP addresses (noting the caveat that source IPs can be spoofed); <strong>terminating connections by configuring routers and firewalls to send <code>RESET</code> TCP packets</strong> to disrupt attackers; observing intruders over time to gather intelligence; reverse-engineering discovered malware to identify initial access; and determining malware deployment paths to block future repeats.</li>' +
              '</ol>',
          ru: '<p>На слайдах 8–11 изложена пятишаговая методология защиты сети (Netwrix и CIS):</p>' +
              '<ol>' +
                '<li><strong>Шаг 1 — Знайте свою сеть (Слайд 8):</strong> полная актуальная инвентаризация <em>всех</em> аппаратных активов, подключающихся физически, виртуально или удалённо (пользовательские ПК, серверы, IoT, сетевое оборудование — даже неуправляемые).</li>' +
                '<li><strong>Шаг 2 — Выявление и устранение уязвимостей по CIS Control 7 (Слайд 8):</strong> 7 подшагов: (1) процесс управления уязвимостями; (2) процесс их устранения; (3) автоматический патчинг ОС; (4) автоматический патчинг приложений; (5) автосканирование внутренних активов; (6) автосканирование внешних активов; (7) устранение выявленных уязвимостей.</li>' +
                '<li><strong>Шаг 3 — Усиление защиты и мониторинг (Слайд 9):</strong> 10 мер — NAT, файрволы (не отключать персональные), VPN, IDS, централизованный сбор и немедленный анализ логов, белые списки веб-доменов, прокси-сервер для рабочих станций, принцип наименьших привилегий, сегментация сети и <strong>единый источник точного времени</strong>.</li>' +
                '<li><strong>Шаг 4 — Автоматизация реагирования (Слайд 10):</strong> автоблокировка IP (с оговоркой о возможном спуфинге IP); <strong>разрыв соединений через отправку роутерами и файрволами пакетов <code>TCP RESET</code></strong>; наблюдение за нарушителем; реверс-инжиниринг ВПО для поиска точки первичного входа и разбор механизма доставки ВПО.</li>' +
              '</ol>',
          trap: {
            en: 'Exam Trap: Step 4 warns that automated IP blocking has a limitation (IPs can be spoofed) and highlights configuring routers/firewalls to target TCP RESET packets to sever active attacker sessions. Also remember Step 3’s "consistent, common time source" (critical for correlating centralized logs).',
            ru: 'Ловушка экзамена: автоблокировка IP ограничена тем, что IP-адреса можно подделать; для активного разрыва вражеских сессий роутеры и файрволы настраивают на отправку пакетов TCP RESET. Также не упустите единый источник времени (NTP) в Шаге 3.'
          }
        },
        {
          id: 'lec05-4',
          num: '5.4',
          titleEn: 'Iterative Monitoring, Monthly Audit Cadence, Netwrix Change Tracker & 4 Device Threats (Slides 11–12)',
          titleRu: 'Итеративный мониторинг, ежемесячный аудит, Netwrix Change Tracker и 4 угрозы устройствам (Слайды 11–12)',
          en: '<p><strong>Step 5 — Network Security Is an Iterative Process (Slide 11):</strong> Network security is never "once-and-done." Continuous monitoring requires three practices: (1) regularly assess risks and run penetration tests (mock invasions showing where attackers could strike); (2) prioritize which devices to audit—starting with devices holding the most essential assets and Internet-facing equipment; (3) set audit frequency—auditing <strong>at least once a month</strong> helps detect configuration changes that weaken security.</p>' +
              '<p><strong>Automated Integrity Monitoring — Netwrix Change Tracker (Slide 11):</strong> Monitors system integrity in real time, identifies anomalies threatening integrity, and removes blind spots across cloud platforms, containers, VMs, and network devices from <strong>Cisco, Nortel, Juniper, Fortinet, and Checkpoint</strong>.</p>' +
              '<p><strong>Four Security Issues for Network Devices (Slide 12):</strong> Failing to monitor routers and switches leaves perimeter security exposed to four primary issues: (1) <strong>Misconfigured devices</strong> (unauthorized or improper config changes), (2) <strong>Unauthorized logons</strong>, (3) <strong>VPN logons</strong> (suspicious remote access), and (4) <strong>Scanning threats</strong>.</p>',
          ru: '<p><strong>Шаг 5 — Непрерывный итеративный процесс (Слайд 11):</strong> Безопасность сети требует постоянного цикла: (1) регулярная оценка рисков и пентесты (имитация вторжения для поиска слабых мест); (2) выбор приоритетных устройств для аудита (критичные активы и устройства с выходом в Интернет); (3) частота аудита — <strong>не реже одного раза в месяц</strong> для выявления опасных изменений конфигурации.</p>' +
              '<p><strong>Инструмент Netwrix Change Tracker (Слайд 11):</strong> отслеживает целостность систем в реальном времени, выявляет аномалии и закрывает «слепые зоны» в облаках, контейнерах, ВМ и сетевом оборудовании <strong>Cisco, Nortel, Juniper, Fortinet и Checkpoint</strong>.</p>' +
              '<p><strong>Четыре угрозы безопасности сетевых устройств (Слайд 12):</strong> (1) <strong>неправильно настроенные устройства (Misconfigured devices)</strong>; (2) <strong>несанкционированные входы (Unauthorized logons)</strong>; (3) <strong>VPN-подключения (VPN logons)</strong>; (4) <strong>угрозы сканирования (Scanning threats)</strong>.</p>',
          hook: {
            en: 'Memory Hook: Audit frequency = AT LEAST ONCE A MONTH; 4 Device Threats = Misconfig · Unauth Logons · VPN Logons · Scanning.',
            ru: 'Крючок: Частота аудита = НЕ РЕЖЕ 1 РАЗА В МЕСЯЦ; 4 угрозы = Ошибки конфигурации · Несанкц. вход · VPN-входы · Сканирование.'
          }
        },
        {
          id: 'lec05-5',
          num: '5.5',
          titleEn: 'Network Administrator vs. Network Engineer Role Comparison (Slides 13–15)',
          titleRu: 'Сравнение ролей: Network Administrator vs. Network Engineer (Слайды 13–15)',
          en: '<p>Slides 13–15 contrast two overlapping yet distinct roles. A <strong>Network Administrator</strong> focuses on <em>day-to-day real-time management and maintenance</em> of the network, whereas a <strong>Network Engineer</strong> focuses on the <em>network’s lifecycle, architecture design, and strategic implementation</em>—and in larger enterprises may oversee a team of network administrators while collaborating on issue resolution.</p>',
          ru: '<p>На слайдах 13–15 разграничены две смежные роли: <strong>Сетевой администратор (Network Administrator)</strong> отвечает за <em>повседневное управление и сопровождение сети в реальном времени</em>, тогда как <strong>Сетевой инженер (Network Engineer)</strong> отвечает за <em>жизненный цикл сети, проектирование архитектуры и стратегическое внедрение</em> (в крупных компаниях может руководить командой администраторов).</p>',
          table: {
            captionEn: 'Network Administrator (8 Duties) vs. Network Engineer (6 Duties) (Slides 13–15)',
            captionRu: 'Сетевой администратор (8 задач) vs Сетевой инженер (6 задач) (Слайды 13–15)',
            headersEn: ['Dimension', 'Network Administrator (Slide 14)', 'Network Engineer (Slide 15)'],
            headersRu: ['Аспект', 'Network Administrator (Слайд 14)', 'Network Engineer (Слайд 15)'],
            rows: [
              ['Primary Focus', 'Day-to-day operations & real-time maintenance', 'Network lifecycle, architecture design & strategic rollout'],
              ['Infrastructure Scope', 'Manages on-site networking servers for business operations', 'Designs entire network from org requirements; plans wired & wireless; broadly manages underlying gear'],
              ['Security & Resilience', 'Blocks suspicious activity, mitigates breach risks, implements HW/SW security programs, ensures integrity/resilience/SLAs', 'Strategically ensures desired performance across lifecycle'],
              ['Testing & Policies', 'Tests network to uncover/mitigate weaknesses; monitors utilization; applies utilization, authN & authZ policies', 'Researches & introduces better technologies into network lifecycle; collaborates with admins on remediation']
            ]
          }
        }
      ],
      quiz: [
        {
          qEn: 'What does the international standard acronym FCAPS stand for, and what protocol underpins most Network Management Platforms?',
          qRu: 'Как расшифровывается международный стандарт FCAPS и какой протокол обычно лежит в основе платформы управления сетью?',
          aEn: 'FCAPS stands for Failure (Fault) Management, Configuration Management, Accounting (Network Accounting), Performance Management, and Security Management. Network Management Platforms (NMPs) are typically built on SNMP (Simple Network Management Protocol) to control device/cable status, business procedures, and network operations.',
          aRu: 'FCAPS: Failure (управление отказами), Configuration (конфигурация), Accounting (сетевой учёт), Performance (производительность), Security (безопасность). Платформы управления сетью обычно строятся на базе протокола SNMP.'
        },
        {
          qEn: 'List the 7 steps of CIS Control 7 in Step 2 ("Identify and remediate vulnerabilities") and explain Step 4’s TCP RESET mechanism.',
          qRu: 'Перечислите 7 шагов CIS Control 7 в Шаге 2 и объясните роль пакетов TCP RESET в Шаге 4.',
          aEn: 'CIS Control 7: (1) establish/maintain VM process, (2) establish/maintain remediation process, (3) automated OS patching, (4) automated app patching, (5) automated internal vuln scans, (6) automated external vuln scans, (7) remediate detected vulns. In Step 4, routers and firewalls are configured to send TCP RESET packets to automatically terminate malicious connections.',
          aRu: 'CIS Control 7: (1) процесс управления уязвимостями, (2) процесс устранения, (3) автопатчинг ОС, (4) автопатчинг приложений, (5) автосканирование внутри, (6) автосканирование снаружи, (7) устранение уязвимостей. В Шаге 4 маршрутизаторы и файрволы отправляют пакеты TCP RESET для принудительного разрыва сессий атакующих.'
        },
        {
          qEn: 'What is the minimum recommended network auditing frequency in Slide 11, and what 4 security issues threaten network devices on Slide 12?',
          qRu: 'Какова минимальная рекомендуемая частота аудита сети на Слайде 11 и какие 4 угрозы выделены для сетевых устройств на Слайде 12?',
          aEn: 'Audit at least once a month to catch configuration changes that weaken security (tools like Netwrix Change Tracker monitor Cisco, Nortel, Juniper, Fortinet, and Checkpoint in real time). The 4 device security issues are: Misconfigured devices, Unauthorized logons, VPN logons, and Scanning threats.',
          aRu: 'Аудит следует проводить не реже одного раза в месяц (Netwrix Change Tracker контролирует Cisco, Nortel, Juniper, Fortinet, Checkpoint). 4 угрозы устройствам: ошибки конфигурации, несанкционированные входы, VPN-входы и угрозы сканирования.'
        },
        {
          qEn: 'How do a Network Administrator and a Network Engineer differ in scope and responsibilities?',
          qRu: 'В чём главное различие между Network Administrator и Network Engineer по задачам и масштабу?',
          aEn: 'A Network Administrator manages and maintains the network in real time (on-site servers, blocking suspicious activity, applying utilization/authN/authZ policies, monitoring utilization, testing weaknesses, preserving SLAs). A Network Engineer designs network architecture from organizational requirements, plans wired/wireless networks, researches/introduces lifecycle technologies, and oversees/collaborates with administrators.',
          aRu: 'Network Administrator отвечает за оперативное сопровождение сети в реальном времени (блокировка подозрительной активности, политики доступа и нагрузки, серверы, тестирование, SLA). Network Engineer проектирует архитектуру, планирует проводные и беспроводные сети, внедряет новые технологии в жизненный цикл и координирует администраторов.'
        }
      ]
    },
    {
      id: 'lec06',
      part: 'part6',
      code: 'L06',
      lectures: ['L06'],
      titleEn: 'Lecture 6 — Mobile Device Security: Threats, Attacks, Defenses & Forensics',
      titleRu: 'Лекция 6 — Безопасность мобильных устройств: угрозы, атаки, защита и форензика',
      summaryEn: 'Complete slide-by-slide conspect of KBTU Lecture 6 (21 slides, Prof. Assel K. Mukasheva): why smartphones are top targets & Kaspersky 2025 Mobile Threat Report stats (14.06M blocked attacks, +56% banking Trojans, 1.75M Play Store blocks), Android open AOSP vs. iOS closed sandbox/jailbreak, 5 mobile attack vectors (Smishing, Repackaged Apps, Public Wi-Fi MitM/Evil Twin, Bluetooth BlueBugging & BlueBorne, NFC skimming & counterfeit tags), 2025–2026 cases (Pegasus zero-click iOS 18.4.1 Serbia, Mamont/Creduz 255,090 packages/+271%, Triada & Keenadu factory firmware backdoor, 62% Adware), personal hygiene, defense tools (VPN, firewall, secure browser, AV, E2EE, MDM/BYOD, Google Play Protect AI 80,000+ banned accounts), and Mobile Forensics (Logical vs. Physical extraction, chain of custody, MobSF, Cellebrite, Frida, Drozer).',
      summaryRu: 'Полный послайдовый конспект лекции 6 КБТУ (21 слайд, проф. А.К. Мукашева): смартфоны как главная мишень и статистика Kaspersky 2025 (14,06 млн атак, +56% банковских троянов, 1,75 млн приложений в Google Play), открытая модель Android (AOSP) vs закрытая iOS (песочница/джейлбрейк), 5 категорий мобильных угроз (смишинг, перепакованные APK, публичный Wi-Fi / Evil Twin, Bluetooth BlueBugging и BlueBorne, NFC-скимминг и фальшивые метки), кейсы 2025–2026 гг. (Pegasus zero-click iOS 18.4.1 в Сербии, Mamont/Creduz — 255 090 пакетов/+271%, Triada и заводской бэкдор Keenadu, 62% Adware), личная защита, инструменты (VPN, файрвол, E2EE, MDM/BYOD, ИИ Google Play Protect и 80 000+ заблокированных аккаунтов) и мобильная форензика (логическое vs физическое извлечение, цепочка хранения, MobSF, Cellebrite, Frida, Drozer).',
      tags: ['l06', 'mobile-security', 'android-vs-ios', 'smishing', 'blueborne', 'pegasus', 'mamont', 'keenadu', 'mdm-byod', 'mobile-forensics'],
      sections: [
        {
          id: 'lec06-1',
          num: '6.1',
          titleEn: 'Why Smartphones Are Top Targets (Kaspersky 2025 Stats) & Android vs. iOS Models (Slides 1–3)',
          titleRu: 'Почему смартфоны — цель №1 (статистика Kaspersky 2025) и модели Android vs iOS (Слайды 1–3)',
          en: '<p><strong>Why Smartphones Attract Attackers (Slide 2):</strong> Mobile devices store entire digital lives—messages, banking apps, passwords, photos, and corporate email. Unlike laptops, phones are <em>almost always powered on, always Internet-connected, and carried everywhere</em>, yet users treat smartphone security far less seriously. According to <strong>Kaspersky Securelist Mobile Threat Report 2025</strong>: <strong>14.06 million</strong> attacks were blocked on Android devices in 2025; banking-Trojan attacks grew <strong>+56%</strong> during 2025; and <strong>1.75 million</strong> malicious apps were blocked by Google Play in 2025.</p>' +
              '<p><strong>Two Competing Mobile Security Models (Slide 3):</strong> Neither platform is invulnerable, but their architectures differ fundamentally:</p>',
          ru: '<p><strong>Почему смартфоны стали главной мишенью (Слайд 2):</strong> В телефоне сосредоточена вся цифровая жизнь — переписки, банковские приложения, пароли, фото и рабочая почта. В отличие от ПК, смартфон <em>почти всегда включён, в сети и с владельцем</em>, но пользователи относятся к его защите беспечнее. По отчёту <strong>Kaspersky Securelist Mobile Threat Report 2025</strong>: за 2025 г. на Android заблокировано <strong>14,06 млн</strong> атак, рост банковских троянов составил <strong>+56%</strong>, а Google Play заблокировал <strong>1,75 млн</strong> вредоносных приложений.</p>' +
              '<p><strong>Две модели безопасности мобильных платформ (Слайд 3):</strong> Обе платформы имеют уязвимости, но устроены по-разному:</p>',
          table: {
            captionEn: 'Android (Open Model) vs. iOS (Closed Model) (Slide 3)',
            captionRu: 'Android (открытая модель) vs iOS (закрытая модель) (Слайд 3)',
            headersEn: ['Dimension', 'Android — The Open Model', 'iOS — The Closed Model'],
            headersRu: ['Критерий', 'Android — открытая модель', 'iOS — закрытая модель'],
            rows: [
              ['App Distribution', 'Sideloading & third-party stores allowed outside Google Play', 'Apps come solely from App Store; each reviewed by Apple'],
              ['OS Code & Isolation', 'Open-source AOSP gives flexibility but larger attack surface', 'Strict app sandbox isolates apps from one another'],
              ['Patch / Update Delivery', 'Security updates delayed/dependent on device OEMs', 'Single company (Apple) manages OS & updates across devices'],
              ['Platform-Specific Risk', 'Firmware of some budget devices contains pre-installed backdoors', 'Jailbreak strips sandbox protection and spikes infection risk']
            ]
          },
          hook: {
            en: 'Memory Hook: Kaspersky 2025 Mobile Numbers = 14.06M Android attacks blocked · +56% banking Trojans · 1.75M Play Store apps blocked.',
            ru: 'Крючок: Цифры Kaspersky 2025 = 14,06 млн атак · +56% банковских троянов · 1,75 млн приложений в Google Play.'
          }
        },
        {
          id: 'lec06-2',
          num: '6.2',
          titleEn: 'Five Main Mobile Attack Categories & Specific Defenses (Slides 4–9)',
          titleRu: 'Пять основных категорий атак на смартфоны и меры защиты (Слайды 4–9)',
          en: '<p>Slides 4–9 classify smartphone attacks by delivery channel into five categories:</p>' +
              '<ol>' +
                '<li><strong>Threat 1 — SMS Phishing / Smishing (Slide 5):</strong> Urgent fake SMS messages from banks, couriers, or providers (<em>"Your card has been blocked"</em>, <em>"Your package has not been delivered"</em>, <em>"Confirm your login"</em>) steal credentials/card numbers or push malware. Especially dangerous because users trust SMS more than email. <em>Defenses:</em> never trust unexpected SMS prompts; verify directly via official bank website/app; don’t open links/attachments from unknown numbers; run mobile antivirus.</li>' +
                '<li><strong>Threat 2 — Malicious Applications &amp; Repackaging (Slide 6):</strong> Disguised as useful/fun apps via unofficial stores, fake updates, and occasionally bypassing official store review. Key technique: <strong>repackaging</strong>—embedding malware inside a popular legitimate app under a similar name to steal passwords, read messages, activate mic/camera, or show ads. <em>Defenses:</em> install only from Google Play / App Store; inspect reviews, ratings, and excessive permissions; avoid installing from links or raw <code>.apk</code> files; update OS &amp; apps regularly.</li>' +
                '<li><strong>Threat 3 — Public Wi-Fi Attacks (Slide 7):</strong> Open cafe/airport/hotel Wi-Fi enables <strong>MitM</strong> traffic interception and <strong>fake access points</strong> (e.g., <code>Free_Hotel_WiFi</code>) harvesting passwords, banking data, and session cookies. <em>Defenses:</em> use a VPN; never log into banking apps on open Wi-Fi; confirm exact SSID with staff; disable auto-connect to open Wi-Fi.</li>' +
                '<li><strong>Threat 4 — Bluetooth Attacks: BlueBugging &amp; BlueBorne (Slide 8):</strong> <strong>BlueBugging</strong> gains unauthorized access over vulnerable Bluetooth to read messages, eavesdrop on calls, steal contacts/files, and install malware. Related threat <strong>BlueBorne</strong> propagates <em>without pairing</em>—simply having Bluetooth turned on in crowded malls, airports, or conferences suffices. <em>Defenses:</em> disable Bluetooth when unused; reject unknown pairing requests; keep device visibility "hidden"; update Bluetooth firmware.</li>' +
                '<li><strong>Threat 5 — NFC Attacks (Slide 9):</strong> NFC powers contactless payments (Apple Pay, Google Pay). Attackers read/spoof NFC signals to steal card numbers/credentials or plant <strong>counterfeit NFC tags</strong> in public areas—requiring physical proximity of <strong>just a few centimeters</strong> (crowded transit, queues, events). <em>Defenses:</em> turn off NFC when not paying; use RFID/NFC-blocking cases; never scan unverified NFC tags; use strong device passwords &amp; update NFC module.</li>' +
              '</ol>',
          ru: '<p>На слайдах 4–9 атаки на смартфоны разделены на пять каналов:</p>' +
              '<ol>' +
                '<li><strong>Угроза 1 — Смишинг (SMS-фишинг, Слайд 5):</strong> срочные поддельные SMS («карта заблокирована», «посылка не доставлена», «подтвердите вход»); опасен тем, что люди доверяют SMS больше, чем почте. <em>Защита:</em> проверять через официальный сайт/приложение банка, не переходить по ссылкам от незнакомых номеров, использовать антивирус.</li>' +
                '<li><strong>Угроза 2 — Вредоносные приложения (Слайд 6):</strong> маскируются под полезные программы; ключевой приём — <strong>перепаковка (repackaging)</strong> популярного приложения с внедрением вредоносного кода (кража паролей, чтение SMS, скрытое включение микрофона/камеры). <em>Защита:</em> только официальные магазины, проверка отзывов и числа разрешений, запрет установки из ссылок и случайных <code>.apk</code>, регулярные обновления.</li>' +
                '<li><strong>Угроза 3 — Публичный Wi-Fi (Слайд 7):</strong> перехват трафика (MitM) и фальшивые ТД (<code>Free_Hotel_WiFi</code>) для кражи паролей, данных банкинга и cookies сессий. <em>Защита:</em> VPN, запрет входа в банк через открытую сеть, уточнение точного имени сети у персонала, отключение автоподключения.</li>' +
                '<li><strong>Угроза 4 — Bluetooth-атаки: BlueBugging и BlueBorne (Слайд 8):</strong> <strong>BlueBugging</strong> даёт доступ к сообщениям, звонкам, контактам и установке ВПО. <strong>BlueBorne</strong> распространяется <em>вообще без сопряжения (pairing)</em> — достаточно включённого Bluetooth в людном месте. <em>Защита:</em> выключать Bluetooth без нужды, отклонять чужое сопряжение, скрывать видимость, обновлять прошивку.</li>' +
                '<li><strong>Угроза 5 — NFC-атаки (Слайд 9):</strong> считывание или подмена сигналов Apple Pay / Google Pay с расстояния <strong>буквально нескольких сантиметров</strong> (транспорт, очереди) и поддельные NFC-метки. <em>Защита:</em> отключать NFC, использовать RFID/NFC-экранирующие чехлы, не сканировать сомнительные метки, ставить надёжный пароль и обновлять модуль.</li>' +
              '</ol>',
          trap: {
            en: 'Exam Trap: Distinguish BlueBugging (unauthorized access over vulnerable Bluetooth) from BlueBorne (requires NO pairing at all—merely having Bluetooth turned ON suffices).',
            ru: 'Ловушка экзамена: различайте BlueBugging (несанкционированный доступ через уязвимый Bluetooth) и BlueBorne (не требует сопряжения — достаточно просто включённого Bluetooth).'
          }
        },
        {
          id: 'lec06-3',
          num: '6.3',
          titleEn: '2025–2026 Mobile Cases: Pegasus (iOS 18.4.1), Mamont/Creduz & Triada/Keenadu (Slides 10–12)',
          titleRu: 'Кейсы 2025–2026 гг.: Pegasus (iOS 18.4.1), Mamont/Creduz и Triada/Keenadu (Слайды 10–12)',
          en: '<p>Slides 10–12 analyze three real-world mobile threat tiers—targeted state-grade spyware, mass banking Trojans, and supply-chain firmware backdoors:</p>' +
              '<ul>' +
                '<li><strong>Targeted Zero-Click Spyware — Pegasus in Serbia (2025–2026, Slide 10):</strong> <em>Zero-click</em> attacks infect automatically without clicking or opening anything: (1) an iMessage is sent to the victim → (2) the exploit abuses an iOS message-handling bug → (3) NSO Group’s <strong>Pegasus</strong> silently gains full device control. In late 2025–early 2026, <strong>Citizen Lab</strong> confirmed infection of a student protest movement member in <strong>Serbia</strong> via an iMessage flaw Apple patched only in <strong>iOS 18.4.1</strong> (<strong>14+ people targeted</strong> in Serbia in 2026; <strong>0 user actions</strong> required).</li>' +
                '<li><strong>Mass-Scale Banking Trojans — Mamont &amp; Creduz (2025, Slide 11):</strong> Aimed at ordinary users, disguising as bank statements, delivery apps, or investment platforms via messengers and fake sites. Once installed, they <strong>intercept SMS verification codes</strong>, overlay fake login screens atop real banking apps, and steal credentials. <strong>2025 Stats:</strong> <strong>255,090</strong> new banking-Trojan installation packages discovered (<strong>+271% YoY</strong>); <strong>Mamont</strong> alone accounted for <strong>~50%</strong> of all Android banking-Trojan attacks.</li>' +
                '<li><strong>Hidden Supply-Chain Threat — Triada &amp; Keenadu Firmware Backdoor (2025, Slide 12):</strong> While <strong>Triada</strong> (distributed via modified messaging apps) remained the most frequently detected Android malware family and <strong>Adware accounted for 62% of all Android detections in 2025</strong>, researchers uncovered <strong>Keenadu</strong>—a firmware backdoor embedded <em>at the factory or during firmware flashing</em> directly into core system libraries of budget Android devices. Because it resides inside the OS itself rather than as an uninstallable app, conventional removal is virtually impossible and gives attackers unlimited remote control.</li>' +
              '</ul>',
          ru: '<p>На слайдах 10–12 разобраны три реальных кейса разного уровня угроз:</p>' +
              '<ul>' +
                '<li><strong>Целевой zero-click шпионаж — Pegasus в Сербии (2025–2026, Слайд 10):</strong> заражение происходит без единого клика жертвы: сообщение в iMessage эксплуатирует уязвимость обработки сообщений iOS, и шпионское ПО <strong>Pegasus (NSO Group)</strong> получает полный контроль. В конце 2025 — начале 2026 г. <strong>Citizen Lab</strong> подтвердил заражение участника студенческого протестного движения в <strong>Сербии</strong> через баг iMessage, закрытый лишь в <strong>iOS 18.4.1</strong> (<strong>14+ человек</strong> стали целями в Сербии в 2026 г.; <strong>0 действий</strong> от жертвы).</li>' +
                '<li><strong>Массовые банковские трояны — Mamont и Creduz (2025, Слайд 11):</strong> маскируются под банковские выписки, службы доставки и инвестплатформы, перехватывают SMS-коды, накладывают фейковые окна поверх банковских приложений. В 2025 г. выявлено <strong>255 090</strong> новых установочных пакетов (рост <strong>+271%</strong> за год), причём на семейство <strong>Mamont</strong> пришлось <strong>~50%</strong> всех атак банковских троянов на Android.</li>' +
                '<li><strong>Заводской бэкдор в прошивке — Triada и Keenadu (2025, Слайд 12):</strong> <strong>Triada</strong> (через модифицированные мессенджеры) остаётся самым частым семейством ВПО на Android, а <strong>Adware составило 62%</strong> всех детектов в 2025 г. Главный прорыв 2025 г. — бэкдор <strong>Keenadu</strong>, вшитый в системные библиотеки прошивки бюджетных Android-устройств <em>ещё на заводе до продажи</em>: он даёт злоумышленнику безграничный удалённый контроль и не удаляется штатно как обычное приложение.</li>' +
              '</ol>',
          table: {
            captionEn: '2025–2026 Mobile Threat Case Studies (Slides 10–12)',
            captionRu: 'Кейсы мобильных угроз 2025–2026 гг. (Слайды 10–12)',
            headersEn: ['Case / Family', 'Vector / Platform', 'Key Figures & Impact'],
            headersRu: ['Кейс / семейство', 'Вектор / платформа', 'Ключевые цифры и последствия'],
            rows: [
              ['Pegasus (NSO Group)', 'Zero-click iMessage exploit (patched in iOS 18.4.1)', '14+ targeted in Serbia (Citizen Lab, 2026); 0 user clicks required'],
              ['Mamont & Creduz', 'Trojans via messengers/fake sites (SMS intercept + overlays)', '255,090 new packages in 2025 (+271% YoY); Mamont = ~50% of Android banking Trojans'],
              ['Triada & Keenadu', 'Modified messengers (Triada) & factory firmware libs (Keenadu)', '62% Android detections = Adware; Keenadu cannot be uninstalled normally']
            ]
          }
        },
        {
          id: 'lec06-4',
          num: '6.4',
          titleEn: 'Personal Hygiene, Defense Tools, MDM/BYOD & Google Play Protect AI (Slides 13–18)',
          titleRu: 'Личная гигиена, средства защиты, MDM/BYOD и ИИ-защита Google Play Protect (Слайды 13–18)',
          en: '<p><strong>Six Free Basic Rules for Everyone (Slide 13):</strong> Because most attacks exploit carelessness rather than exotic bugs, discipline beats expensive tools: (1) strong, unique passwords; (2) regular OS &amp; app updates; (3) screen lock (PIN/password/biometric); (4) two-factor authentication (2FA); (5) secure Wi-Fi (WPA2/WPA3 only); (6) regular data backups.</p>' +
              '<p><strong>Mobile Defense Tools (Slides 14–16):</strong></p>' +
              '<ul>' +
                '<li><strong>VPN &amp; Mobile Firewall (Slide 14):</strong> VPN encrypts traffic, masks real IP/location, and blocks MitM on public Wi-Fi; a mobile firewall inspects inbound/outbound traffic per rule and sets <em>per-app network restrictions</em>.</li>' +
                '<li><strong>Secure Browser &amp; Real-Time Antivirus (Slide 15):</strong> Secure browsers block phishing sites, malicious scripts, and ads while supporting password managers and 2FA; real-time AV scans and removes malware.</li>' +
                '<li><strong>Secure Messaging &amp; On-Device Encryption (Slide 16):</strong> <strong>End-to-End Encryption (E2EE)</strong> ensures only sender and recipient read messages (neither server nor intermediary has access), complemented by <strong>self-destructing messages</strong> and <strong>on-device data encryption</strong> protecting stored files/emails if the phone is physically stolen.</li>' +
              '</ul>' +
              '<p><strong>Organizational Control — MDM for BYOD (Slide 17) &amp; Platform AI Defense (Slide 18):</strong> <strong>Mobile Device Management (MDM)</strong> secures corporate and personal <strong>BYOD (Bring Your Own Device)</strong> phones in banks, healthcare, and IT via 5 capabilities: (1) uniform security policies across all devices, (2) single-console configuration, (3) device usage monitoring, (4) <strong>remote lock or complete wipe</strong> on loss/resignation, and (5) managing access to corporate data/apps. At the ecosystem level, <strong>Google Play Protect (2025)</strong> uses AI models before and after publication, blocking <strong>1.75M</strong> malicious-app submissions and banning <strong>80,000+ developer accounts</strong>.</p>',
          ru: '<p><strong>Шесть базовых бесплатных правил (Слайд 13):</strong> дисциплина важнее дорогого антивируса — (1) уникальные сложные пароли, (2) регулярные обновления ОС и приложений, (3) блокировка экрана, (4) двухфакторная аутентификация (2FA), (5) безопасный Wi-Fi (WPA2/WPA3), (6) регулярное резервное копирование.</p>' +
              '<p><strong>Инструменты защиты (Слайды 14–16):</strong> <strong>VPN</strong> шифрует трафик, скрывает IP/геолокацию и защищает от MitM; <strong>мобильный файрвол</strong> фильтрует трафик с настройкой ограничений для отдельных приложений; <strong>защищённый браузер</strong> блокирует фишинг, скрипты и рекламу; <strong>антивирус</strong> проверяет в реальном времени; <strong>защищённые мессенджеры</strong> дают сквозное шифрование (<strong>E2EE</strong>, без доступа даже у сервера), <strong>самоуничтожающиеся сообщения</strong> и <strong>шифрование данных на самом устройстве</strong> на случай кражи телефона.</p>' +
              '<p><strong>MDM для BYOD (Слайд 17) и Google Play Protect (Слайд 18):</strong> <strong>MDM (Mobile Device Management)</strong> управляет корпоративными и личными устройствами (<strong>BYOD</strong>) через единую консоль: единые политики, контроль параметров, мониторинг, <strong>удалённая блокировка или полное стирание данных</strong> при утере/увольнении и управление доступом к корпоративным приложениям. <strong>Google Play Protect</strong> в 2025 г. внедрил ИИ-проверку до и после публикации, заблокировав <strong>1,75 млн</strong> вредоносных заявок и <strong>80 000+</strong> аккаунтов разработчиков.</p>'
        },
        {
          id: 'lec06-5',
          num: '6.5',
          titleEn: 'Mobile Forensics: Logical vs. Physical Extraction, Chain of Custody & Tools (Slides 19–21)',
          titleRu: 'Мобильная форензика: логическое vs физическое извлечение, цепочка хранения и инструменты (Слайды 19–21)',
          en: '<p><strong>Collecting Digital Evidence from Mobile Devices (Slide 19):</strong> During incident investigation, forensic specialists extract, preserve, and analyze evidence under one golden rule: <strong>never alter original device data</strong> so evidence remains admissible in court. Every handling step must be logged in a formal <strong>chain of custody</strong>.</p>' +
              '<p><strong>Four Industry Mobile Security &amp; Forensics Tools (Slide 20):</strong> <strong>MobSF</strong> (automated static and dynamic security analysis for Android &amp; iOS apps), <strong>Cellebrite</strong> (industrial-grade digital forensics tool for physical extraction), <strong>Frida</strong> (dynamic instrumentation framework for real-time runtime analysis), and <strong>Drozer</strong> (penetration testing platform for identifying Android app vulnerabilities).</p>',
          ru: '<p><strong>Сбор цифровых доказательств с мобильного устройства (Слайд 19):</strong> Главное правило мобильной форензики — <strong>не изменить данные на устройстве</strong> при извлечении, сохранении и анализе, чтобы доказательства имели юридическую силу в суде, с обязательным документированием каждого действия в <strong>цепочке хранения доказательств (chain of custody)</strong>.</p>' +
              '<p><strong>Четыре профильных инструмента анализа и форензики (Слайд 20):</strong> <strong>MobSF</strong> (автоматизированный статический и динамический анализ приложений Android/iOS), <strong>Cellebrite</strong> (промышленное решение для физического извлечения данных), <strong>Frida</strong> (фреймворк динамической инструментации — анализ в реальном времени при выполнении) и <strong>Drozer</strong> (платформа пентеста для поиска уязвимостей Android-приложений).</p>',
          table: {
            captionEn: 'Logical Extraction vs. Physical Extraction & Forensics Tools (Slides 19–20)',
            captionRu: 'Логическое vs физическое извлечение данных и инструменты форензики (Слайды 19–20)',
            headersEn: ['Method / Tool', 'Mechanism / Purpose', 'Capabilities & Trade-offs'],
            headersRu: ['Метод / инструмент', 'Механизм / назначение', 'Возможности и особенности'],
            rows: [
              ['Logical Extraction', 'Fast extraction using device built-in APIs', 'Extracts contacts, messages, call logs, app files; no special hardware required'],
              ['Physical Extraction', 'Complete bit-by-bit copy of device memory', 'Recovers deleted data; requires specialized hardware/tools and more time'],
              ['MobSF / Drozer', 'App security analysis & Android pentesting', 'MobSF: static+dynamic Android/iOS; Drozer: Android vulnerability testing'],
              ['Cellebrite / Frida', 'Forensic extraction & runtime instrumentation', 'Cellebrite: industrial physical extraction; Frida: real-time execution hooking']
            ]
          },
          hook: {
            en: 'Memory Hook: Logical = APIs (fast, live files); Physical = bit-by-bit (slow, recovers deleted). Tools: MobSF (static/dynamic), Cellebrite (forensic dump), Frida (runtime), Drozer (Android pentest).',
            ru: 'Крючок: Логическое = API (быстро, текущие файлы); Физическое = бит-в-бит (удалённые данные). Инструменты: MobSF, Cellebrite, Frida, Drozer.'
          }
        }
      ],
      quiz: [
        {
          qEn: 'What is the fundamental security difference between Android’s open model and iOS’s closed model?',
          qRu: 'В чём фундаментальное различие между открытой моделью Android и закрытой моделью iOS?',
          aEn: 'Android (open-source AOSP) permits third-party sideloading and vendor customization, creating a larger attack surface, OEM patch delays, and risk of pre-installed firmware backdoors on budget devices. iOS is closed: Apple reviews all App Store apps, isolates apps via strict sandboxing, and pushes unified updates—though jailbreaking strips that protection.',
          aRu: 'Android (открытый AOSP) допускает установку из сторонних источников и модификации производителей, что расширяет поверхность атаки, задерживает обновления и несёт риск заводских бэкдоров. iOS закрыт: только App Store, строгая песочница и единые обновления от Apple (джейлбрейк снимает эту защиту).'
        },
        {
          qEn: 'Why is Smishing particularly dangerous, and what distinguishes BlueBorne from standard Bluetooth pairing attacks?',
          qRu: 'Почему смишинг особенно опасен и чем BlueBorne отличается от обычных атак через сопряжение Bluetooth?',
          aEn: 'Smishing exploits higher user trust in SMS text messages than email using urgent bank/delivery lures. Unlike standard attacks requiring user pairing approval, BlueBorne propagates automatically without any pairing—merely leaving Bluetooth enabled on the phone in crowded areas suffices.',
          aRu: 'Смишинг использует повышенное доверие пользователей к SMS по сравнению с e-mail. В отличие от атак, требующих подтверждения сопряжения, BlueBorne распространяется без сопряжения — достаточно просто включённого Bluetooth.'
        },
        {
          qEn: 'Summarize the 2025–2026 Pegasus (Serbia), Mamont/Creduz, and Keenadu cases with their key metrics.',
          qRu: 'Опишите кейсы 2025–2026 гг.: Pegasus (Сербия), Mamont/Creduz и Keenadu с их ключевыми показателями.',
          aEn: 'Pegasus (NSO Group): zero-click iMessage exploit (patched in iOS 18.4.1) confirmed by Citizen Lab in Serbia targeting 14+ people with 0 user actions. Mamont/Creduz: mass banking Trojans via fake statements/delivery apps (255,090 new packages in 2025, +271% YoY; Mamont = ~50% of Android banking-Trojan attacks). Keenadu: factory-installed firmware backdoor inside budget Android system libraries that cannot be uninstalled normally (Adware = 62% of 2025 Android detections).',
          aRu: 'Pegasus: zero-click эксплойт iMessage (исправлен в iOS 18.4.1), в Сербии атаковано 14+ человек (0 кликов). Mamont/Creduz: 255 090 новых пакетов в 2025 г. (+271% год к году), Mamont — ~50% атак на Android. Keenadu: заводской бэкдор в системных библиотеках бюджетных Android (не удаляется штатно; Adware — 62% детектов).'
        },
        {
          qEn: 'How do Logical and Physical mobile extraction differ, and what are MobSF, Cellebrite, Frida, and Drozer used for?',
          qRu: 'Чем логическое извлечение данных отличается от физического и для чего нужны MobSF, Cellebrite, Frida и Drozer?',
          aEn: 'Logical extraction uses built-in APIs quickly with no special gear to copy contacts, messages, call logs, and app files. Physical extraction makes a bit-by-bit memory copy using specialized tools to recover deleted data—both require a documented chain of custody. Tools: MobSF (static/dynamic Android & iOS analysis), Cellebrite (industrial physical forensics), Frida (real-time runtime instrumentation), Drozer (Android penetration testing).',
          aRu: 'Логическое извлечение через API быстро забирает контакты, SMS, звонки и файлы без спецтехники; физическое создаёт побитовый образ памяти для восстановления удалённых данных (обязательна цепочка хранения). MobSF — статический/динамический анализ; Cellebrite — физическая форензика; Frida — динамическая инструментация; Drozer — пентест Android.'
        },
        {
          qEn: 'Why do organizations deploy MDM under a BYOD model, and what 6 free personal hygiene rules reduce risk?',
          qRu: 'Зачем организациям MDM при модели BYOD и какие 6 бесплатных правил снижают риск для любого пользователя?',
          aEn: 'MDM enforces uniform security policies across personal BYOD phones, configures settings from one console, monitors usage, manages corporate app/data access, and executes remote lock or complete wipe if a device is lost or an employee resigns. Six free rules: strong unique passwords, regular OS/app updates, screen lock, 2FA, WPA2/WPA3 Wi-Fi only, and regular backups.',
          aRu: 'MDM при BYOD обеспечивает единые политики из одной консоли, мониторинг, контроль доступа к корпоративным данным и удалённую блокировку/стирание при утере или увольнении. 6 бесплатных правил: уникальные пароли, обновления, блокировка экрана, 2FA, защищённый Wi-Fi (WPA2/WPA3) и резервные копии.'
        }
      ]
    },
    {
      id: 'lec07',
      part: 'part6',
      code: 'L07',
      lectures: ['L07'],
      titleEn: 'Lecture 7 — Data Collection & Copying Techniques / Database Incidents',
      titleRu: 'Лекция 7 — Методы сбора и копирования данных / Инциденты с базами данных',
      summaryEn: 'Complete slide-by-slide conspect of KBTU Lecture 7 (23 slides, Prof. Assel K. Mukasheva): why DB security is business survival, 5 DB threats (Excessive privileges & "Dead souls", SQL & NoSQL injection incl. CVE-2025-1094 PostgreSQL, Weak auth/default settings/no MFA, Weak physical media & exposed backups, DoS & poor data management), 3 landmark incidents (MOVEit/Cl0p 2023 2,700+ orgs/90M+, National Public Data 2024 1B+ & bankruptcy, Snowflake 2024 Ticketmaster 560M/AT&T 100M+), 4 protection methods (Multi-level encryption, Passwords+RBAC, Selective access & DLP tiers) + 5-point checklist, Live RAM vs. Static sector-by-sector acquisition + hashes + chain of custody, and DB security testing (7 properties incl. Sustainability × 3 levels, 4 test types, sqlmap/Nessus/OWASP ZAP/IBM Guardium/Imperva/Oracle Data Safe, Protect→Test→Investigate→Improve cycle).',
      summaryRu: 'Полный послайдовый конспект лекции 7 КБТУ (23 слайда, проф. А.К. Мукашева): значимость защиты БД, 5 угроз БД (избыточные права и «мёртвые души», SQL/NoSQL-инъекции вкл. CVE-2025-1094 PostgreSQL, слабая аутентификация/настройки по умолчанию/без MFA, незащищённые носители и открытые бэкапы, DoS), 3 громких инцидента (MOVEit/Cl0p 2023 — 2700+ орг./90M+, National Public Data 2024 — 1 млрд+ и банкротство, Snowflake 2024 — Ticketmaster 560M / AT&T 100M+), 4 метода защиты БД (многоуровневое шифрование, пароли+RBAC, избирательный доступ и DLP) и чек-лист, Live-сбор (RAM) vs Static-сбор (посекторный диск) + хеши + цепочка хранения, тестирование БД (7 свойств вкл. устойчивость × 3 уровня, sqlmap/Nessus/OWASP ZAP/IBM Guardium/Imperva/Oracle Data Safe, цикл Защита→Тест→Расследование→Улучшение).',
      tags: ['l07', 'database-security', 'sql-injection', 'cve-2025-1094', 'moveit', 'national-public-data', 'snowflake', 'dlp', 'live-vs-static-acquisition', 'sqlmap'],
      sections: [
        {
          id: 'lec07-1',
          num: '7.1',
          titleEn: 'Database Security Importance & Five Core Database Threats (Slides 1–8)',
          titleRu: 'Важность безопасности БД и пять основных угроз базам данных (Слайды 1–8)',
          en: '<p><strong>Database Security Is Business Survival (Slides 2–3):</strong> Banks/fintech, healthcare, government, and e-commerce rely on databases as primary stores; a single severe breach can destroy reputation, customers, and company survival. Almost all incidents trace back to <em>superficial maintenance or failure to make timely changes during operations</em> rather than flaws in DBMS technology itself.</p>' +
              '<ol>' +
                '<li><strong>Threat 1 — Excessive &amp; Unused Privileges / "Dead Souls" (Slide 4):</strong> Rights granted "just in case" accumulate over hirings, promotions, and reorganizations. Worse, <strong>"Dead souls"</strong>—active accounts belonging to staff who resigned, moved departments, or changed roles—become prime targets for attackers and disgruntled insiders. <em>Fix:</em> strict access control and immediate revocation of obsolete privileges.</li>' +
                '<li><strong>Threat 2 — SQL &amp; NoSQL Injection (Slide 5):</strong> Attackers inject malicious commands into web inputs (search bars, login forms). <strong>SQL injection</strong> hits traditional relational DBs; <strong>NoSQL injection</strong> targets Big Data / non-relational systems with different query languages and schemas. <em>2025 Proof:</em> <strong><code>CVE-2025-1094</code></strong>—an SQL injection flaw in <strong>PostgreSQL</strong> exploited in January 2025 during the compromise of <strong>U.S. Department of the Treasury</strong> infrastructure.</li>' +
                '<li><strong>Threat 3 — Weak Authentication &amp; Misconfiguration (Slide 6):</strong> Three compounding errors: <strong>default settings</strong> (unchanged vendor usernames/passwords checked first by attackers), <strong>lack of security expertise</strong>, and <strong>no multi-factor authentication (MFA)</strong> (one stolen password opens the DB).</li>' +
                '<li><strong>Threat 4 — Weak Storage Media &amp; Exposed Backups (Slide 7):</strong> Databases copied onto unprotected HDDs/flash drives can be physically pocketed (encryption won’t help if unencrypted media or keys are left exposed), and <strong>open database backups</strong> accidentally left Internet-accessible cause frequent major leaks. Both production DBs and backups must be encrypted and audited.</li>' +
                '<li><strong>Threat 5 — Denial of Service (DoS) &amp; Poor Data Management (Slide 8):</strong> Does not steal data directly, but degrades server performance and availability—causing direct financial loss if critical financial queries fail during downtime.</li>' +
              '</ol>',
          ru: '<p><strong>Безопасность БД — вопрос выживания бизнеса (Слайды 2–3):</strong> Почти все инциденты с БД возникают не из-за самой технологии СУБД, а из-за <em>поверхностного обслуживания и отсутствия своевременных изменений в ходе эксплуатации</em>.</p>' +
              '<ol>' +
                '<li><strong>Угроза 1 — Избыточные и неиспользуемые привилегии / «Мёртвые души» (Слайд 4):</strong> права «на всякий случай» копятся годами, а учётные записи уволившихся или перешедших сотрудников (<strong>«мёртвые души»</strong>) остаются активными для злоумышленников и обиженных бывших работников.</li>' +
                '<li><strong>Угроза 2 — SQL- и NoSQL-инъекции (Слайд 5):</strong> внедрение команд через поля ввода (поиск, логин). <strong>NoSQL-инъекции</strong> сложнее и бьют по системам Big Data с иной структурой запросов. Актуально сейчас: <strong><code>CVE-2025-1094</code></strong> — SQL-инъекция в <strong>PostgreSQL</strong>, использованная в январе 2025 г. при атаке на инфраструктуру <strong>Минфина США (U.S. Department of the Treasury)</strong>.</li>' +
                '<li><strong>Угроза 3 — Слабая аутентификация и ошибки конфигурации (Слайд 6):</strong> три взаимосвязанные ошибки — <strong>настройки по умолчанию</strong> (стандартные логин/пароль), <strong>нехватка экспертизы</strong> и <strong>отсутствие MFA</strong>.</li>' +
                '<li><strong>Угроза 4 — Слабая защита носителей и открытые бэкапы (Слайд 7):</strong> флешки и внешние диски легко украсть физически, а резервные копии БД нередко оставляют открытыми в Интернете — шифровать и аудировать нужно и рабочую БД, и бэкапы.</li>' +
                '<li><strong>Угроза 5 — Отказ в обслуживании (DoS) и плохое управление данными (Слайд 8):</strong> не крадёт данные напрямую, но снижает доступность и производительность, приводя к прямым финансовым убыткам.</li>' +
              '</ol>',
          trap: {
            en: 'Exam Trap: In Threat 1, "Dead souls" specifically refers to active database accounts still belonging to former employees or staff who changed roles/departments.',
            ru: 'Ловушка экзамена: «мёртвые души» в угрозах БД — это активные учётные записи с правами, оставшиеся у уволившихся или переведённых сотрудников.'
          }
        },
        {
          id: 'lec07-2',
          num: '7.2',
          titleEn: 'Three Landmark Database Incidents (2023–2024): MOVEit, National Public Data & Snowflake (Slides 9–11)',
          titleRu: 'Три крупных инцидента с БД (2023–2024): MOVEit, National Public Data и Snowflake (Слайды 9–11)',
          en: '<p>Slides 9–11 map real-world mega-breaches directly back to Threats 2, 3, and misconfiguration:</p>' +
              '<ul>' +
                '<li><strong>2023 — MOVEit &amp; the Cl0p Gang (SQL Injection / Supply Chain, Slide 9):</strong> An SQL injection vulnerability in the widely used MOVEit managed file transfer software let the <strong>Cl0p</strong> ransomware gang compromise <strong>2,700+ organizations</strong> and impact <strong>90M+ people</strong> via a single vulnerable vendor without hacking victims one by one.</li>' +
                '<li><strong>2024 — National Public Data (Misconfiguration, Slide 10):</strong> Due to an improperly configured database at the background-check firm, Social Security Numbers, full names, and addresses of <strong>1 billion+ people</strong> were leaked—forcing the company to declare <strong>bankruptcy in October 2024</strong>.</li>' +
                '<li><strong>2024 — Snowflake (Weak Auth / No MFA, Slide 11):</strong> Malware stole client employees’ passwords; because customer accounts lacked MFA, attackers logged in and downloaded <strong>560M records from Ticketmaster</strong> and <strong>100M+ records from AT&amp;T</strong> without exploiting any flaw in Snowflake itself.</li>' +
              '</ul>',
          ru: '<p>На слайдах 9–11 три крупнейшие утечки наглядно иллюстрируют разобранные угрозы:</p>' +
              '<ul>' +
                '<li><strong>2023 — MOVEit и группировка Cl0p (SQL-инъекция, Слайд 9):</strong> уязвимость SQL-инъекции в популярной программе передачи файлов MOVEit позволила Cl0p похитить данные у <strong>2 700+ организаций</strong> (<strong>90+ млн человек</strong>) через одного поставщика.</li>' +
                '<li><strong>2024 — National Public Data (ошибка конфигурации БД, Слайд 10):</strong> неправильно настроенная база данных сервиса проверки биографических данных привела к утечке SSN, ФИО и адресов <strong>более 1 миллиарда человек</strong>; уже в <strong>октябре 2024 г. компания объявила о банкротстве</strong>.</li>' +
                '<li><strong>2024 — Snowflake (отсутствие MFA, Слайд 11):</strong> из-за кражи паролей сотрудников ВПО и отсутствия MFA злоумышленники выгрузили <strong>560 млн записей Ticketmaster</strong> и <strong>100+ млн записей AT&amp;T</strong> без единой уязвимости в самой платформе Snowflake.</li>' +
              '</ol>',
          table: {
            captionEn: 'Three Landmark Database Incidents (Slides 9–11)',
            captionRu: 'Сводка трёх инцидентов с базами данных (Слайды 9–11)',
            headersEn: ['Incident & Year', 'Root Cause', 'Scale & Business Outcome'],
            headersRu: ['Инцидент и год', 'Корневая причина', 'Масштаб и последствия'],
            rows: [
              ['MOVEit / Cl0p (2023)', 'SQL Injection in vendor file-transfer software', '2,700+ organizations, 90M+ people impacted via 1 vendor'],
              ['National Public Data (2024)', 'Improperly configured database', '1B+ SSNs/names/addresses leaked → Bankruptcy in Oct 2024'],
              ['Snowflake Clients (2024)', 'Malware-stolen passwords + No MFA', 'Ticketmaster 560M records, AT&T 100M+ records (no platform bug)']
            ]
          }
        },
        {
          id: 'lec07-3',
          num: '7.3',
          titleEn: 'Database Protection Methods (Encryption, RBAC, Selective Access/DLP) & Checklist (Slides 12–16)',
          titleRu: 'Методы защиты БД (шифрование, RBAC, избирательный доступ и DLP) и чек-лист (Слайды 12–16)',
          en: '<p>Because no single control suffices, Lecture 7 prescribes combining four database defenses (Slides 12–15):</p>' +
              '<ol>' +
                '<li><strong>Encryption (Slide 13):</strong> Transforms data so stolen files are unreadable without decryption keys. <em>Advantage:</em> can be deployed simultaneously at multiple levels (<strong>data, algorithms, and program execution</strong>) across the whole DB or specific apps. <em>Drawback:</em> higher management complexity and runtime <strong>decryption latency</strong> whenever data is displayed to users.</li>' +
                '<li><strong>Password Access &amp; Access Differentiation / RBAC (Slide 14):</strong> Combining login passwords with <strong>role-based access control (RBAC)</strong> provides "double protection": logging in is separate from permissions to view, edit, or fully administer records—and creates auditability of who did what.</li>' +
                '<li><strong>Selective Access &amp; DLP Systems (Slide 15):</strong> Configured during deployment (especially under trade-secret mode) across three sensitivity tiers—<strong>For everyone</strong>, <strong>Confidential</strong>, and <strong>Trade secret</strong>. Specialized <strong>DLP (Data Loss Prevention)</strong> systems both enforce selective access and continuously monitor user actions.</li>' +
              '</ol>' +
              '<p><strong>Five-Point Database Protection Checklist (Slide 16):</strong> (1) Regularly review and revoke unnecessary access rights; (2) validate form input against SQL/NoSQL injections; (3) never leave default settings and always enable MFA; (4) encrypt both the production database and its backups; (5) configure access on the <strong>least-privilege</strong> principle.</p>',
          ru: '<p>Надёжная защита БД строится на комбинации методов (Слайды 12–15):</p>' +
              '<ol>' +
                '<li><strong>Шифрование (Слайд 13):</strong> превращает данные в нечитаемый текст без ключа. <em>Плюс:</em> защита на нескольких уровнях одновременно (<strong>данные, алгоритмы, выполнение программ</strong>) — для всей БД или отдельных приложений. <em>Минус:</em> усложнение администрирования и <strong>замедление работы</strong> из-за расшифровки при каждом отображении данных.</li>' +
                '<li><strong>Парольный доступ и разграничение прав / RBAC (Слайд 14):</strong> «двойная защита» — пароль нужен для входа, но чтение, редактирование или полное управление определяются ролью, позволяя отследить действия каждого пользователя.</li>' +
                '<li><strong>Избирательный доступ и DLP-системы (Слайд 15):</strong> настраивается при конфигурации (особенно в режиме коммерческой тайны) по уровням: <strong>Для всех (For everyone)</strong>, <strong>Конфиденциально (Confidential)</strong>, <strong>Коммерческая тайна (Trade secret)</strong>. <strong>DLP-системы</strong> контролируют доступ и мониторят действия пользователей.</li>' +
              '</ol>' +
              '<p><strong>Чек-лист защиты БД (Слайд 16):</strong> (1) регулярно проверять и отзывать лишние права; (2) валидировать ввод форм от SQL/NoSQL-инъекций; (3) убирать настройки по умолчанию и включать MFA; (4) шифровать и саму БД, и бэкапы; (5) строить доступ по принципу <strong>наименьших привилегий</strong>.</p>'
        },
        {
          id: 'lec07-4',
          num: '7.4',
          titleEn: 'Forensic Data Collection & Copying: Live vs. Static Acquisition, Hashes & Chain of Custody (Slide 17)',
          titleRu: 'Криминалистический сбор и копирование данных: Live vs Static, хеши и цепочка хранения (Слайд 17)',
          en: '<p>During incident investigation, responders cannot simply copy files normally—original evidence must never be altered or damaged so it remains valid in court (Slide 17):</p>' +
              '<ul>' +
                '<li><strong>Live Acquisition (Real-Time Collection):</strong> Capturing a running system, including volatile <strong>RAM contents</strong>, open network state, and active processes—essential because RAM data is permanently lost once powered off.</li>' +
                '<li><strong>Static Acquisition:</strong> Conducted after the system has been shut down by making an exact <strong>sector-by-sector (bit-level) copy</strong> of the physical disk.</li>' +
                '<li><strong>Hashes (Checksums) &amp; Chain of Custody:</strong> Cryptographic checksums prove mathematically that the forensic working copy matches the original byte for byte. Every handling action is documented in writing as a <strong>chain of custody</strong>—without both, evidence will not be accepted in court or serious internal investigations.</li>' +
              '</ul>',
          ru: '<p>При расследовании инцидента нельзя просто скопировать файлы обычным способом — важно не повредить и не изменить исходные данные, чтобы они имели доказательную силу в суде (Слайд 17):</p>' +
              '<ul>' +
                '<li><strong>Live-сбор (в реальном времени / Live acquisition):</strong> копирование работающей системы, включая содержимое оперативной памяти (<strong>RAM</strong>), которое безвозвратно исчезает при выключении питания.</li>' +
                '<li><strong>Статический сбор (Static acquisition):</strong> выполняется на уже выключенной системе путём создания точной <strong>посекторной копии</strong> диска.</li>' +
                '<li><strong>Контрольные суммы (хеши) и цепочка хранения (Chain of custody):</strong> хеши доказывают полную идентичность копии оригиналу, а письменная фиксация каждого действия формирует цепочку доказательств — без неё данные не примут в суде.</li>' +
              '</ul>',
          table: {
            captionEn: 'Live Acquisition vs. Static Acquisition (Slide 17)',
            captionRu: 'Сравнение Live-сбора и статического сбора данных (Слайд 17)',
            headersEn: ['Technique', 'System State', 'Captured Artifacts & Purpose'],
            headersRu: ['Метод', 'Состояние системы', 'Что собирается и зачем'],
            rows: [
              ['Live Acquisition', 'Running / powered ON', 'Volatile RAM contents & live state (lost upon shutdown)'],
              ['Static Acquisition', 'Shut down / powered OFF', 'Exact sector-by-sector disk image for deep analysis'],
              ['Hashes + Chain of Custody', 'Mandatory for both', 'Checksums verify integrity; written custody log ensures court admissibility']
            ]
          },
          hook: {
            en: 'Memory Hook: Live = RAM while ON; Static = Sector-by-sector while OFF; Court proof = Hash + Written Chain of Custody.',
            ru: 'Крючок: Live = RAM на включённой машине; Static = посекторно на выключенной; Суд = Хеш + Цепочка хранения.'
          }
        },
        {
          id: 'lec07-5',
          num: '7.5',
          titleEn: 'Database Security Testing (7 Properties × 3 Levels), Modern Tools & Continuous Cycle (Slides 18–23)',
          titleRu: 'Тестирование безопасности БД (7 свойств × 3 уровня), инструменты и непрерывный цикл (Слайды 18–23)',
          en: '<p><strong>Why &amp; What DB Testing Covers (Slide 18):</strong> Security testing reduces unauthorized-access risk by finding configuration flaws before attackers do. It evaluates <strong>seven properties</strong>: <code>Authentication, Authorization, Accounting, Confidentiality, Integrity, Availability, and Sustainability</code>—across <strong>three testing levels</strong>: (1) <strong>Business logic level</strong>, (2) <strong>Access level</strong>, and (3) <strong>User interface (UI) level</strong>.</p>' +
              '<p><strong>4-Step Testing Process &amp; 4 Test Types (Slide 19):</strong> <em>Process:</em> (1) Preparing the test environment → (2) Running the test → (3) Evaluating results → (4) Accurate reporting. <em>Four Types:</em> <strong>Penetration test</strong> (simulates real cyberattack to see how far an intruder gets), <strong>Vulnerability scanner</strong> (automatically checks for known weaknesses), <strong>Security audit</strong> (evaluates compliance with policy &amp; standards), and <strong>Risk assessment</strong> (identifies highest-severity threats).</p>' +
              '<p><strong>Modern DB Testing &amp; Monitoring Tools (Slide 20):</strong></p>' +
              '<ol>' +
                '<li><strong><code>sqlmap</code>:</strong> Free, open-source industry standard for automated SQL injection detection, DBMS fingerprinting, and data extraction.</li>' +
                '<li><strong><code>Nessus</code> / <code>OWASP ZAP</code>:</strong> Automated scanning for known vulnerabilities, misconfigurations, and outdated software.</li>' +
                '<li><strong><code>IBM Guardium</code> / <code>Imperva</code> / <code>Oracle Data Safe</code>:</strong> Continuous enterprise-level database activity monitoring and surveillance for suspicious behavior (not a one-time check).</li>' +
              '</ol>' +
              '<p><strong>Practical Checks &amp; Continuous Cycle (Slides 21–22):</strong> <em>Input validation checks</em> test special characters (quotation marks, commas) and SQL keywords like <code>SELECT</code>—if the database returns an error, the raw query reached and executed in the DB (clear SQLi proof). <em>Password policy checks</em> actively attempt password cracking/guessing to confirm policies work in practice, not just on paper. Finally, DB security operates as an infinite four-stage cycle: <strong><code>Protect → Test → Investigate → Improve</code></strong> (and back to start)—any of MOVEit, National Public Data, or Snowflake could have been caught in the Test phase.</p>',
          ru: '<p><strong>Цель, 7 свойств и 3 уровня тестирования (Слайд 18):</strong> Тестирование выявляет уязвимости настроек до атаки и проверяет <strong>7 свойств</strong>: <code>аутентификацию, авторизацию, учёт (Accounting), конфиденциальность, целостность, доступность и устойчивость (Sustainability)</code> на <strong>3 уровнях</strong>: (1) <strong>бизнес-логики</strong>, (2) <strong>доступа</strong> и (3) <strong>пользовательского интерфейса</strong>.</p>' +
              '<p><strong>4 этапа и 4 вида тестирования (Слайд 19):</strong> <em>Процесс:</em> (1) подготовка тестовой среды → (2) проведение теста → (3) оценка результатов → (4) точный отчёт. <em>4 вида:</em> <strong>пентест</strong> (имитация реальной атаки), <strong>сканер уязвимостей</strong> (автоматический поиск известных проблем), <strong>аудит безопасности</strong> (соответствие политикам и стандартам) и <strong>оценка рисков</strong> (определение главных угроз).</p>' +
              '<p><strong>Современные инструменты (Слайд 20):</strong> (1) <strong><code>sqlmap</code></strong> (бесплатный стандарт выявления SQL-инъекций, определения типа СУБД и извлечения данных); (2) <strong><code>Nessus</code> / <code>OWASP ZAP</code></strong> (поиск известных уязвимостей, ошибок настроек и устаревшего ПО); (3) <strong><code>IBM Guardium</code> / <code>Imperva</code> / <code>Oracle Data Safe</code></strong> (непрерывный корпоративный мониторинг подозрительной активности в БД).</p>' +
              '<p><strong>Практика проверок и непрерывный цикл (Слайды 21–22):</strong> Проверка ввода (кавычки, запятые, <code>SELECT</code> — ошибка СУБД доказывает выполнение инъекции) и реальная проверка парольной политики попытками подбора/взлома. Защита БД — непрерывный цикл: <strong><code>Protect (Защита) → Test (Тест) → Investigate (Расследование) → Improve (Улучшение)</code></strong>.</p>',
          table: {
            captionEn: 'Database Security Testing Matrix & Tools (Slides 18–22)',
            captionRu: 'Матрица тестирования безопасности БД и инструменты (Слайды 18–22)',
            headersEn: ['Category', 'Elements in Lecture 7'],
            headersRu: ['Категория', 'Элементы из лекции 7'],
            rows: [
              ['7 Tested Properties', 'Authentication, Authorization, Accounting, Confidentiality, Integrity, Availability, Sustainability'],
              ['3 Testing Levels', 'Business logic level, Access level, User interface level'],
              ['4 Test Types', 'Penetration test, Vulnerability scanner, Security audit, Risk assessment'],
              ['Tools', 'sqlmap (SQLi), Nessus / OWASP ZAP (vulns/misconfigs), IBM Guardium / Imperva / Oracle Data Safe (continuous monitoring)'],
              ['Continuous Cycle', 'Protect → Test → Investigate → Improve (repeat)']
            ]
          }
        }
      ],
      quiz: [
        {
          qEn: 'What are the 5 core database threats in Lecture 7, what are "Dead souls", and what is CVE-2025-1094?',
          qRu: 'Назовите 5 угроз БД из лекции 7, объясните термин «мёртвые души» и инцидент CVE-2025-1094.',
          aEn: 'The 5 threats are: (1) Excessive/unused privileges, (2) SQL & NoSQL injection, (3) Weak authentication & misconfiguration (default creds, lack of expertise, no MFA), (4) Weak physical media & exposed backups, (5) DoS & poor data management. "Dead souls" are active accounts left behind by former or transferred employees. CVE-2025-1094 is a 2025 PostgreSQL SQL injection exploited in the U.S. Department of the Treasury compromise.',
          aRu: '5 угроз: (1) избыточные привилегии, (2) SQL/NoSQL-инъекции, (3) слабая аутентификация и ошибки конфигурации, (4) слабая защита носителей и открытые бэкапы, (5) DoS. «Мёртвые души» — активные учётные записи уволившихся/переведённых сотрудников. CVE-2025-1094 — SQL-инъекция в PostgreSQL, использованная при атаке на Минфин США в январе 2025 г.'
        },
        {
          qEn: 'How do SQL injection and NoSQL injection differ, and what did MOVEit (2023), National Public Data (2024), and Snowflake (2024) have in common?',
          qRu: 'Чем SQL-инъекция отличается от NoSQL-инъекции, и что объединяет инциденты MOVEit, National Public Data и Snowflake?',
          aEn: 'SQL injection targets traditional relational databases, whereas NoSQL injection targets Big Data / non-relational stores with different query languages and structures. MOVEit (Cl0p SQLi: 2,700+ orgs, 90M+ people), National Public Data (misconfiguration: 1B+ leaked → bankruptcy), and Snowflake (stolen passwords + no MFA: Ticketmaster 560M, AT&T 100M+) were all preventable through basic security hygiene and regular testing.',
          aRu: 'SQL-инъекция нацелена на классические реляционные СУБД, а NoSQL-инъекция — на Big Data с иной структурой запросов. Инциденты MOVEit (SQLi, 2700+ орг.), National Public Data (ошибка конфигурации, 1 млрд+ записей, банкротство) и Snowflake (без MFA, 560M+100M+) объединяет то, что все три можно было предотвратить на этапе тестирования и базовой гигиены.'
        },
        {
          qEn: 'List the database protection methods in Lecture 7, including the advantage and drawback of encryption and the 3 DLP access tiers.',
          qRu: 'Перечислите методы защиты БД из лекции 7, включая плюс и минус шифрования и 3 уровня доступа DLP.',
          aEn: 'Methods: (1) Multi-level Encryption (advantage: protects data, algorithms, and execution across whole DB or apps; drawback: management overhead and decryption latency), (2) Passwords + RBAC ("double protection" + audit trail), (3) Selective Access + DLP across 3 tiers (For everyone, Confidential, Trade secret), plus input validation, no defaults, MFA, encrypted backups, and least privilege.',
          aRu: 'Методы: (1) многоуровневое шифрование (плюс — защита данных, алгоритмов и исполнения; минус — сложность управления и замедление при расшифровке), (2) пароли + RBAC («двойная защита» и аудит действий), (3) избирательный доступ и DLP по 3 уровням (для всех, конфиденциально, коммерческая тайна).'
        },
        {
          qEn: 'How does Live acquisition differ from Static acquisition, and why are hashes and chain of custody mandatory?',
          qRu: 'Чем Live-сбор данных отличается от статического сбора и зачем обязательны хеши и цепочка хранения?',
          aEn: 'Live acquisition copies a running system including volatile RAM contents that vanish on shutdown; Static acquisition shuts the system down first to take an exact sector-by-sector disk copy. Cryptographic hashes (checksums) prove the copy matches the original bit-for-bit, and a written chain of custody documents every handling step so evidence is admissible in court.',
          aRu: 'Live-сбор снимает данные работающей системы, включая оперативную память (RAM), которая теряется при выключении; статический сбор делает посекторную копию диска выключенного устройства. Хеши подтверждают неизменность копии, а письменная цепочка хранения обеспечивает допустимость доказательств в суде.'
        },
        {
          qEn: 'Name the 7 tested DB properties, 3 testing levels, 3 tool categories (sqlmap, Nessus/ZAP, Guardium/Imperva/Data Safe), and the 4-stage continuous cycle.',
          qRu: 'Назовите 7 тестируемых свойств БД, 3 уровня тестирования, 3 группы инструментов и 4 этапа непрерывного цикла.',
          aEn: '7 properties: Authentication, Authorization, Accounting, Confidentiality, Integrity, Availability, Sustainability. 3 levels: Business logic, Access, UI. Tools: sqlmap (automated SQLi), Nessus/OWASP ZAP (vuln/misconfig scanning), IBM Guardium/Imperva/Oracle Data Safe (continuous enterprise monitoring). Cycle: Protect → Test → Investigate → Improve.',
          aRu: '7 свойств: аутентификация, авторизация, учёт, конфиденциальность, целостность, доступность, устойчивость. 3 уровня: бизнес-логика, доступ, UI. Инструменты: sqlmap (SQLi), Nessus/OWASP ZAP (сканеры), IBM Guardium/Imperva/Oracle Data Safe (непрерывный мониторинг). Цикл: Защита → Тест → Расследование → Улучшение.'
        }
      ]
    }
  );
}());
