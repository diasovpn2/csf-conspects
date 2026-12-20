(function () {
  'use strict';

  window.CSF_TOPICS = window.CSF_TOPICS || [];

  window.CSF_TOPICS.push(
    // =========================================================================
    // M01: Cybersecurity Threats, Vulnerabilities, and Attacks
    // =========================================================================
    {
      id: 'm01',
      part: 'part1',
      code: 'M01',
      lectures: ['L02', 'L03', 'L04', 'L06', 'L10', 'L11'],
      titleEn: 'Cybersecurity Threats, Vulnerabilities, and Attacks',
      titleRu: 'Угрозы кибербезопасности, уязвимости и атаки',
      summaryEn: 'Comprehensive textbook coverage of threat actors (external vs. internal 63% insider breach statistic, White/Black/Gray hats, script kiddies, hacktivists, vulnerability brokers, state-sponsored APTs, corporate espionage), threat vectors and 5 client layers, complete malware taxonomy (virus, worm, trojan, ransomware, spyware, adware, rootkit, backdoor/RAT, keylogger, logic bomb, botnet, fileless/LotL, infostealers, mobile & firmware backdoors), all 12 social engineering attacks with 4 stages, psychological triggers, and KBTU cafe/USB studies, DoS/DDoS and Aisuru 31.4 Tbps IoT botnets, zero-day vs. n-day lifecycles with 2024–2026 breaches, and cybersecurity/CyberOps career roles.',
      summaryRu: 'Исчерпывающий конспект по субъектам угроз (внешние и внутренние нарушители, статистика 63% инсайдерских утечек, белые/чёрные/серые шляпы, скрипт-кидди, хактивисты, брокеры уязвимостей, государственные APT и промышленный шпионаж), векторам атак и 5 клиентским слоям, полной таксономии вредоносного ПО (вирус, червь, троян, вымогатель, шпионское и рекламное ПО, руткит, бэкдор/RAT, кейлоггер, логическая бомба, ботнет, бесфайловые/LotL-атаки, инфостилеры, мобильные и прошивочные бэкдоры), 12 атакам социальной инженерии, 4 стадиям, психологическим рычагам и кейсам КБТУ, DoS/DDoS и ботнету Aisuru (31,4 Тбит/с), уязвимостям zero-day и n-day на фоне реальных инцидентов 2024–2026 гг., а также ролям и карьере в кибербезопасности и CyberOps.',
      tags: ['threat-actors', 'insiders', 'malware', 'infostealers', 'lotl', 'social-engineering', 'phishing', 'ddos', 'aisuru', 'zero-day', 'mobile-threats', 'cyberops'],
      sections: [
        {
          id: 'm01-1',
          num: '1.1',
          titleEn: 'External vs. Internal Threats & Organizational Vulnerability Layers',
          titleRu: 'Внешние и внутренние угрозы и четыре слоя уязвимости организации',
          en: '<p>Every organization safeguards high-value digital assets—customer personal data, financial accounts, intellectual property, proprietary technology, and institutional reputation. Cybersecurity pursues two fundamental objectives: <strong>preventing unauthorized parties from reaching those assets</strong>, and <strong>detecting breaches as rapidly as possible</strong> when prevention fails. Think of an organization as a fenced house: the fence is the firewall, the main door is the router/gateway, the windows are network ports, the residents are users, and the valuables inside the cupboards are data. An attacker almost never smashes through the thick brick wall—they climb through an unlocked window or deceive a resident into opening the door.</p>' +
            '<p>Threats originate from two fundamentally different directions:</p>' +
            '<ul>' +
            '<li><strong>External Threats (Outsiders):</strong> Attackers operating from the public internet. Thousands of automated bots and scanners probe networks 24/7, brute-forcing passwords and hunting for unpatched services or exposed ports. External hackers do not need to know your organization personally—they only need to find one weak door, yet they must first defeat perimeter fences, firewalls, locks, and network obscurity.</li>' +
            '<li><strong>Internal Threats (Insiders):</strong> People who already stand inside the house—current disgruntled employees, negligent staff, <strong>ex-employees</strong> whose accounts were never revoked, and <strong>trusted partners</strong> or third-party contractors. According to KBTU Lecture 2 (Slide 19/20 infographic), <strong>63% of data breaches originate from internal sources</strong>.</li>' +
            '</ul>' +
            '<p><strong>Why Insiders Are Far More Dangerous Than Outsiders:</strong> An insider already holds the keys to the building, legitimate login credentials, physical/VPN access, knowledge of internal room layouts (where sensitive databases reside), and awareness of which security locks or monitoring controls are active. They do not need to break in—they simply walk down the hallway.</p>' +
            '<p><strong>Four Vulnerable Organizational Layers:</strong> (1) <strong>Users</strong> (the weakest link because words and psychological pressure bypass technical locks), (2) <strong>Devices</strong> (PCs, phones, servers, printers, cameras—each bearing an addressable network identity), (3) <strong>Applications</strong> (email, file shares, ERP/accounting, CRM—handling data directly), and (4) <strong>Physical Access</strong> (doors, windows, server rooms—if an intruder physically reaches a server, software controls alone cannot save it).</p>',
          ru: '<p>Любая организация хранит ценные активы: данные клиентов, деньги, технологии, интеллектуальную собственность и репутацию. Задача кибербезопасности двояка: <strong>не пустить посторонних к активам</strong> и, если проникновение всё-таки произошло, <strong>обнаружить его максимально быстро</strong>. Организацию удобно представить как дом за забором: забор — межсетевой экран, входная дверь — шлюз (роутер), окна — сетевые порты, жильцы — пользователи, вещи в шкафу — данные. Злоумышленник почти никогда не ломает толстую стену — он лезет в забытое открытое окно или обманом уговаривает жильца открыть дверь.</p>' +
            '<p>Все источники угроз делятся на два больших класса:</p>' +
            '<ul>' +
            '<li><strong>Внешние угрозы (External):</strong> атакующие из интернета. Тысячи автоматизированных ботов круглосуточно сканируют сети и перебирают пароли. Им не нужно знать организацию лично — достаточно найти одну слабую дверь, однако сначала приходится преодолевать периметр, файрволы и замки вслепую.</li>' +
            '<li><strong>Внутренние угрозы (Internal / инсайдеры):</strong> те, кто уже внутри — недовольные или неосторожные сотрудники, <strong>бывшие сотрудники (ex-employees)</strong> с незакрытым доступом, а также <strong>доверенные партнёры (trusted partners)</strong> и подрядчики. Согласно статистике из лекции 2 КБТУ, <strong>63% утечек данных связаны с внутренними источниками</strong>.</li>' +
            '</ul>' +
            '<p><strong>Почему внутренний нарушитель опаснее внешнего:</strong> у инсайдера уже есть ключи от дома, легитимные учётные записи, знание топологии сети, расположения критичных баз данных и установленных средств защиты. Ему не нужно взламывать периметр — он просто идёт по коридору.</p>' +
            '<p><strong>Четыре уязвимых слоя организации:</strong> (1) <strong>Пользователи</strong> (самое слабое звено из-за социнженерии), (2) <strong>Устройства</strong> (ПК, смартфоны, серверы, принтеры, камеры), (3) <strong>Приложения</strong> (почта, CRM, 1С/бухгалтерия, файлообменники), (4) <strong>Физический доступ</strong> (двери, окна, серверная — при физическом доступе к серверу программная защита бессильна).</p>',
          table: {
            captionEn: 'External vs. Internal Threat Comparison',
            captionRu: 'Сравнение внешних и внутренних угроз',
            headersEn: ['Criterion', 'External Attacker (Outsider)', 'Internal Attacker (Insider)'],
            headersRu: ['Критерий', 'Внешний нарушитель', 'Внутренний нарушитель (инсайдер)'],
            rows: [
              ['Starting Position', 'Outside perimeter on public internet', 'Already inside trusted network/facility'],
              ['Typical Examples', 'Cybercriminals, botnets, APTs, hacktivists', 'Current/ex-employees, trusted partners, contractors'],
              ['Knowledge of Target', 'Must run reconnaissance & port/vuln scans', 'Already knows data locations, apps & controls'],
              ['Access Barrier', 'Must bypass firewalls, VPNs, auth & locks', 'Already holds valid keys, badges, or credentials'],
              ['Breach Share (L02)', '37% external-only share', '63% of data breaches involve internal sources']
            ]
          },
          trap: {
            en: 'Exam Trap: On Cisco CyberEss, when asked to identify TWO groups considered internal attackers, ALWAYS choose "ex-employees" and "trusted partners"—never select "hacktivists", "black hat hackers", or "amateurs".',
            ru: 'Ловушка экзамена: в тестах Cisco при выборе ДВУХ примеров внутренних нарушителей правильные ответы — «бывшие сотрудники» (ex-employees) и «доверенные партнёры» (trusted partners), а не хактивисты или «чёрные шляпы».'
          },
          hook: {
            en: 'Memory Hook: 63% Insider Stat (L02) — An insider already walks the corporate hallway holding the house keys.',
            ru: 'Крючок: 63% утечек от инсайдеров (L02) — внутренний нарушитель уже ходит по коридору со связкой ключей в руках.'
          }
        },
        {
          id: 'm01-2',
          num: '1.2',
          titleEn: 'Threat Actor Taxonomy: White/Black/Gray Hats, Script Kiddies, APTs & Corporate Espionage',
          titleRu: 'Классификация злоумышленников: шляпы, скрипт-кидди, APT и промышленный шпионаж',
          en: '<p>Security frameworks categorize hackers and threat actors by <strong>authorization, ethical/legal intent, technical sophistication, and motivation</strong>. Understanding who is attacking determines how defenders prioritize controls:</p>' +
            '<ul>' +
            '<li><strong>White Hat Hackers (Ethical Hackers / Pentesters):</strong> Security specialists and independent researchers hired and formally <em>authorized</em> by an organization to probe networks and systems for weaknesses so defenses can be strengthened before criminals exploit them. They are the <strong>least concerning</strong> hacker group to defenders.</li>' +
            '<li><strong>Black Hat Hackers (Cybercriminals):</strong> Unethical, unauthorized attackers possessing strong technical skills who write malware, deploy ransomware, steal credit card records or PII, and breach networks purely for illegal personal or financial gain.</li>' +
            '<li><strong>Gray Hat Hackers:</strong> Operate between white and black hats—typically discovering vulnerabilities or violating systems <em>without prior authorization</em>, sometimes to publicize flaws, push political agendas, or sell discoveries. On Cisco CyberEss exams, <strong>two specific groups are classified as gray hats</strong>: <strong>Hacktivists</strong> (politically/socially motivated protest groups who deface websites or launch DDoS behind a political cause) and <strong>Vulnerability Brokers</strong> (researchers who uncover zero-days and sell them to governments, vendors, or underground buyers).</li>' +
            '<li><strong>Script Kiddies (Amateurs):</strong> Inexperienced individuals who lack deep programming or networking knowledge and rely on pre-written scripts, automated scanners, and public exploit kits created by others—often driven by curiosity, thrills, or showing off.</li>' +
            '<li><strong>State-Sponsored Hackers &amp; Advanced Persistent Threats (APTs):</strong> Well-funded, intelligence-linked or military cyber units conducting long-term covert espionage, intellectual property theft, disinformation, and sabotage (often wielding expensive <strong>zero-day</strong> exploits) against rival governments and critical infrastructure.</li>' +
            '<li><strong>Corporate / Industrial Spies vs. Private Investigators (L02 Slide 3):</strong> Industrial spies illegally steal confidential trade secrets, R&amp;D, and pricing from a client\'s competitors using malware, insiders, or social engineering. By contrast, private investigators use open-source intelligence and social engineering techniques <em>legally</em> on behalf of clients—proving that a social engineer is not automatically a criminal, though the majority of attacks sit on the "dark side."</li>' +
            '</ul>',
          ru: '<p>Нарушителей и исследователей безопасности классифицируют по <strong>наличию разрешения, мотивации, техническому уровню и законности действий</strong>:</p>' +
            '<ul>' +
            '<li><strong>«Белые шляпы» (White Hat / этичные хакеры, пентестеры):</strong> сотрудники компаний ИБ и независимые исследователи, которые <em>официально и по договору</em> ищут уязвимости в системах заказчика, чтобы повысить уровень защиты. Они меньше всего беспокоят специалистов ИБ.</li>' +
            '<li><strong>«Чёрные шляпы» (Black Hat / киберпреступники):</strong> технически подкованные злоумышленники без разрешения, создающие вредоносное ПО (malware), крадущие данные банковских карт и вымогающие деньги ради собственной выгоды.</li>' +
            '<li><strong>«Серые шляпы» (Gray Hat):</strong> действуют на грани закона, без предварительного согласия владельца. В экзамене Cisco к «серым шляпам» прямо относят две группы: <strong>хактивистов (hacktivists)</strong> — участников протестных групп, атакующих ради политической цели, и <strong>брокеров уязвимостей (vulnerability brokers)</strong> — искателей дыр, продающих эксплойты за вознаграждение.</li>' +
            '<li><strong>Скрипт-кидди (Script Kiddies):</strong> любители с низким уровнем подготовки, запускающие чужие готовые скрипты и утилиты из любопытства или желания похвастаться.</li>' +
            '<li><strong>Государственные хакеры и APT-группы:</strong> хорошо финансируемые спецслужбами команды, ведущие многомесячный скрытый шпионаж, саботаж критической инфраструктуры и атаки нулевого дня (zero-day).</li>' +
            '<li><strong>Промышленные шпионы и частные детективы (лекция 2, слайд 3):</strong> промышленные шпионы незаконно крадут коммерческие тайны конкурентов (технологии, базы клиентов), тогда как частные детективы применяют методы социнженерии <em>легально</em> в интересах клиента.</li>' +
            '</ul>',
          table: {
            captionEn: 'Complete Threat Actor & Practitioner Matrix',
            captionRu: 'Полная матрица субъектов угроз и специалистов ИБ',
            headersEn: ['Actor Type', 'Hat / Class', 'Skill Level', 'Primary Motivation', 'Legal / Auth'],
            headersRu: ['Тип субъекта', 'Категория', 'Уровень', 'Главная мотивация', 'Разрешение'],
            rows: [
              ['White Hat / Pentester', 'White Hat', 'High', 'Find & fix flaws to improve security', 'Yes (Authorized)'],
              ['Black Hat Hacker', 'Black Hat', 'High', 'Financial gain, card theft, extortion', 'No (Illegal)'],
              ['Hacktivist', 'Gray Hat', 'Low–High', 'Political/social protest cause', 'No'],
              ['Vulnerability Broker', 'Gray Hat', 'High', 'Discover & sell exploits/flaws', 'Usually No'],
              ['Script Kiddie', 'Amateur', 'Low', 'Curiosity, showing off, thrills', 'No'],
              ['State-Sponsored / APT', 'Nation-State', 'Very High', 'Espionage, sabotage, zero-days', 'State-backed'],
              ['Industrial Spy', 'Corporate Espionage', 'Medium–High', 'Steal competitor trade secrets', 'No (Illegal)'],
              ['Private Investigator', 'Legal OSINT/SE', 'Medium', 'Legal fact-finding for client', 'Yes (Legal)']
            ]
          },
          trap: {
            en: 'Exam Trap: Cisco CyberEss asks three recurring actor questions: (1) Hacktivist motivation = "part of a protest group behind a political cause" (NOT showing off or discovering exploits). (2) Creates malware to steal credit cards = Black hat. (3) Least concerning to a defender = White hat. (4) Two Gray hat types = Hacktivists + Vulnerability brokers.',
            ru: 'Ловушка экзамена: запомните 4 точных ключа Cisco: мотивация хактивиста = политический протест; кража банковских карт вредоносом = Black hat; наименее опасен для защитника = White hat; два типа Gray hat = хактивисты и брокеры уязвимостей.'
          },
          hook: {
            en: 'Memory Hook: White = With permission; Black = Bad profit; Gray = Hacktivist (protest) + Broker (sells bugs).',
            ru: 'Крючок: White = с разрешением; Black = воровство и выгода; Gray = хактивист (протест) + брокер (торг уязвимостями).'
          }
        },
        {
          id: 'm01-3',
          num: '1.3',
          titleEn: 'Threat Vectors, Attack Surfaces, Entry Routes & Infection Symptoms',
          titleRu: 'Векторы атак, поверхность атаки, каналы заражения и симптомы инцидента',
          en: '<p>An <strong>attack vector</strong> is the specific path or mechanism by which a threat actor gains unauthorized access to an internal network device, system, or user account. As KBTU Lecture 10 emphasizes, <em>most breaches do not begin on hardened servers—they begin on an ordinary employee\'s laptop, browser, or smartphone</em>. A single opened file or unverified app places the attacker inside the perimeter.</p>' +
            '<p><strong>Five Client Layers That Must Be Protected (L10 Slide 3):</strong> Like a house where an armored front door cannot save you if a window is left open, client defense spans five stacked layers: (1) <strong>User</strong> (clicks, downloads, entering passwords—hole: running a malicious command themselves), (2) <strong>Cloud Services</strong> (email, banking, Google Drive—hole: stolen password or session cookie), (3) <strong>Applications &amp; Browser</strong> (Chrome, Telegram, Office, extensions—hole: software bug or malicious extension), (4) <strong>Operating System</strong> (Windows, macOS, Android, iOS—hole: unpatched outdated OS), and (5) <strong>Device</strong> (laptop, phone, smart camera, TV—hole: default password, no disk encryption).</p>' +
            '<p><strong>Primary Malware &amp; Compromise Entry Routes (L02 Slide 21, L04, L10):</strong></p>' +
            '<ul>' +
            '<li><strong>Phishing emails &amp; messengers:</strong> Malicious links, macro-laden documents, or fake login portals sent via email, Telegram, or SMS.</li>' +
            '<li><strong>Unreliable downloads &amp; lookalike websites:</strong> Pirated software ("free Photoshop"), fake installers via search ads, or typo-cloned domains mimicking legitimate brands (e.g., fake <code>Booking.com</code>).</li>' +
            '<li><strong>Abused legitimate remote access tools:</strong> Social engineers persuade victims to install <strong>AnyDesk, TeamViewer, or ScreenConnect</strong> to grant full interactive control.</li>' +
            '<li><strong>Removable media &amp; physical ports:</strong> Infected USB flash drives and external hard disks ("traffic apple" baiting).</li>' +
            '<li><strong>Wireless, IoT &amp; Cloud/Supply Chain vectors:</strong> Open/Evil Twin Wi-Fi, BYOD smartphones, unpatched exposed services, default-password IoT cameras, malicious browser extensions, and compromised third-party libraries or OAuth tokens.</li>' +
            '</ul>' +
            '<p><strong>Seven Warning Signs of Malware Infection &amp; Immediate Response (L02 Slides 21–22):</strong> Watch for (1) slow performance or spiked CPU/RAM usage, (2) suspicious file downloads or deletions, (3) unusual files or strange extensions, (4) browser redirects to unknown sites, (5) unexpected pop-ups/ads, (6) unusual screensavers or full system crashes, and (7) spiked outbound internet traffic. If infection is suspected: run a full AV scan, uninstall suspect apps, purge the <code>Temp</code> folder, reset browser settings to defaults, clear session cookies, change all passwords (including corporate extranet logins), and report immediately to the security team.</p>',
          ru: '<p><strong>Вектор атаки (attack vector)</strong> — путь или способ, с помощью которого злоумышленник получает доступ к устройству внутренней сети или учётной записи. Как подчёркивается в лекции 10 КБТУ, большинство атак начинается не с сервера, а с обычного ноутбука, браузера или программы сотрудника: достаточно одного открытого файла.</p>' +
            '<p><strong>Пять защищаемых клиентских уровней (лекция 10, слайд 3):</strong> бронированная входная дверь не спасёт, если открыто окно. Защита охватывает 5 слоёв: (1) <strong>Пользователь</strong> (клики, ввод паролей — дыра: сам запускает вредоносную команду), (2) <strong>Облачные сервисы</strong> (почта, банк, Google Drive — дыра: украденный пароль или сессия), (3) <strong>Приложения и браузер</strong> (Chrome, Telegram, Office, расширения — дыра: баг или шпионское расширение), (4) <strong>Операционная система</strong> (Windows, macOS, Android, iOS — дыра: старая версия без обновлений), (5) <strong>Устройство</strong> (ноутбук, телефон, камера, ТВ — дыра: заводской пароль и отсутствие шифрования диска).</p>' +
            '<p><strong>Основные каналы проникновения (лекция 2, слайд 21):</strong> фишинговые письма и ссылки в мессенджерах, программы из ненадёжных источников и пиратский софт («бесплатный Photoshop»), поддельные сайты (клоны вроде <code>Booking.com</code>), убеждение установить легитимные программы удалённого доступа (<strong>AnyDesk, TeamViewer, ScreenConnect</strong>), а также USB-флешки и внешние диски.</p>' +
            '<p><strong>7 признаков заражения и чек-лист действий (лекция 2, слайды 21–22):</strong> тормоза и высокая нагрузка на CPU/RAM; подозрительные загрузки или удаления файлов; странные файлы и расширения; редиректы браузера; всплывающая реклама; необычная заставка или сбой ОС; рост интернет-трафика. При подозрении: полная проверка антивирусом, удаление подозрительных программ, очистка папки <code>Temp</code>, сброс настроек браузера, очистка cookie, смена всех паролей и уведомление службы безопасности.</p>',
          code: {
            label: 'L02 Suspect Malware Incident Triage Checklist (Endpoint Response)',
            content:
              '1. Disconnect / isolate host if active exfiltration or ransomware is suspected\n' +
              '2. Run full-system antivirus / EDR scan\n' +
              '3. Remove suspicious downloaded files and recently installed applications\n' +
              '4. Delete all files from %TEMP% / Temp folder\n' +
              '5. Reset browser settings to defaults & clear cached session cookies\n' +
              '6. Reset ALL passwords from a clean device (corporate Extranet + personal)\n' +
              '7. Report activity, timestamps, and URLs to the Security / SOC team'
          },
          trap: {
            en: 'Exam Trap: "Attack vector" in Cisco CyberEss is specifically defined as "a path by which a threat actor can gain access to an internal network device." Also remember BYOD drives increased risk primarily for WIRELESS networks on campus.',
            ru: 'Ловушка экзамена: вектор атаки (attack vector) в вопросах Cisco — это «путь, по которому злоумышленник получает доступ к устройству внутренней сети». А рост BYOD создаёт наибольшие проблемы для беспроводных сетей (wireless networks).'
          }
        },
        {
          id: 'm01-4',
          num: '1.4',
          titleEn: 'Complete Malware Taxonomy: Classic, Stealth, Fileless/LotL & Infostealers',
          titleRu: 'Полная таксономия вредоносного ПО: классика, руткиты, LotL и инфостилеры',
          en: '<p>Malware infects far more than Windows PCs—macOS, Linux servers, smartphones, DVRs, and surveillance cameras are all lucrative targets because more infected devices yield higher illicit profit (L02 Slide 19). Malware families differ in propagation, stealth, and payload:</p>' +
            '<ul>' +
            '<li><strong>Virus:</strong> Attaches malicious code to a legitimate executable or document. Requires <em>human interaction</em> (opening the file) to execute and spread.</li>' +
            '<li><strong>Worm:</strong> Self-replicates and propagates autonomously across networks without user help, saturating bandwidth and causing severe <strong>slow network performance</strong>—the fastest and most destructive spreader.</li>' +
            '<li><strong>Trojan Horse:</strong> Disguises itself as benign or useful software (e.g., a free archiver, cracked game, or third-party printer tool) to trick the user into installing a hidden payload.</li>' +
            '<li><strong>Ransomware:</strong> Encrypts local files, shared drives, or enterprise databases and demands payment (often cryptocurrency) for the decryption key. Crucially, <strong>paying the ransom frequently fails to recover the files</strong>—offsite backups are the true defense.</li>' +
            '<li><strong>Spyware &amp; Adware (Grayware):</strong> Spyware covertly monitors user activity, browsing habits, and credentials; Adware injects intrusive advertisements (accounting for <strong>62% of all Android detections in 2025</strong> per L06).</li>' +
            '<li><strong>Rootkit:</strong> Modifies the <strong>operating system</strong> itself (kernel, drivers, system calls) to conceal malware processes, files, and network sockets from both users and security scanners.</li>' +
            '<li><strong>Backdoor &amp; RAT (Remote Access Trojan):</strong> Creates a covert entry channel bypassing normal authentication (classic example: <strong>Netbus</strong>). A RAT grants full remote screen/file/webcam/shell control. When a backdoor is found, investigators must immediately <strong>look for unauthorized user accounts</strong>.</li>' +
            '<li><strong>Keylogger:</strong> Captures every keystroke to harvest usernames, passwords, and visited URLs. Note: keylogging software can be <em>legal</em> (parental monitoring, authorized corporate oversight) or malicious—intent determines legality.</li>' +
            '<li><strong>Logic Bomb:</strong> Dormant code embedded in software that waits for a specific date, time, or trigger condition (such as an employee\'s termination) before wiping data or even physically damaging hardware by driving fans and CPUs to overheat.</li>' +
            '<li><strong>Fileless Malware &amp; Living off the Land (LotL):</strong> Operates purely in RAM (leaving no traditional executable on disk) and hijacks built-in legitimate OS admin tools—such as PowerShell, WMI, <code>certutil</code>, or scheduled tasks—making detection by signature-based antivirus extremely difficult.</li>' +
            '<li><strong>Infostealers (Lumma, RedLine, Vidar):</strong> Gather saved browser passwords, bank cards, crypto wallets, and <strong>session cookies</strong> within seconds (L10 Slide 9). Stolen session cookies act like an <em>"all-inclusive resort wristband"</em>—whoever holds the cookie accesses email and cloud accounts <strong>without a password and without a 2FA code</strong>. Between March and May 2025, <strong>Lumma infected 394,000+ computers</strong> before Microsoft, Europol, and the FBI took down ~2,300 Lumma domains in May 2025.</li>' +
            '</ul>',
          ru: '<p>Вредоносное ПО (malware) поражает не только ПК на Windows, но и Mac, смартфоны, серверы Linux, DVR и камеры наблюдения (лекция 2, слайд 19). Виды вредоносов различаются способом распространения, скрытности и ущербом:</p>' +
            '<ul>' +
            '<li><strong>Вирус (Virus):</strong> встраивается в обычный файл или документ и срабатывает только после запуска человеком.</li>' +
            '<li><strong>Червь (Worm):</strong> самостоятельно ползёт и размножается по сети без участия пользователя, забивая канал и вызывая <strong>замедление работы сети</strong>.</li>' +
            '<li><strong>Троян (Trojan horse):</strong> маскируется под полезную или бесплатную программу (архиватор, «бесплатный Photoshop», утилиту для принтера), скрывая вредоносную нагрузку.</li>' +
            '<li><strong>Шифровальщик (Ransomware):</strong> шифрует файлы пользователя или базы данных и требует выкуп за ключ. Важно: <strong>после оплаты файлы очень часто так и не открываются</strong>.</li>' +
            '<li><strong>Шпионское (Spyware) и рекламное ПО (Adware):</strong> скрытно собирают данные или показывают навязчивую рекламу (Adware составило <strong>62% всех обнаружений на Android в 2025 г.</strong>).</li>' +
            '<li><strong>Руткит (Rootkit):</strong> модифицирует саму <strong>операционную систему</strong> (ядро, драйверы), пряча следы вредоноса от администраторов и антивирусов.</li>' +
            '<li><strong>Бэкдор (Backdoor, например Netbus) и RAT:</strong> скрытый «чёрный ход» для удалённого управления (RAT) в обход аутентификации. При обнаружении бэкдора нужно сразу <strong>искать несанкционированные учётные записи</strong>.</li>' +
            '<li><strong>Кейлоггер (Keylogger):</strong> записывает каждое нажатие клавиш. Может использоваться легально (родительский или корпоративный контроль) или преступно — всё определяет намерение.</li>' +
            '<li><strong>Логическая бомба (Logic bomb):</strong> тихо ждёт конкретной даты или события, после чего уничтожает данные или перегревает оборудование.</li>' +
            '<li><strong>Бесфайловые атаки (Fileless) и Living off the Land (LotL):</strong> код работает исключительно в оперативной памяти (RAM) и использует легитимные системные утилиты (PowerShell, WMI, планировщик задач), обходя классический сигнатурный антивирус.</li>' +
            '<li><strong>Инфостилеры (Infostealers: Lumma, RedLine, Vidar):</strong> за секунды выкачивают пароли из браузера, банковские карты, криптокошельки и <strong>сессионные cookie</strong> (лекция 10, слайд 9). Украденная cookie — как «браслет all-inclusive»: злоумышленник входит в почту или сервис <strong>без пароля и без кода 2FA</strong>. С марта по май 2025 г. стилер <strong>Lumma заразил 394 000+ ПК</strong> (в мае 2025 г. Microsoft, Европол и ФБР заблокировали ~2 300 его доменов).</li>' +
            '</ul>',
          table: {
            captionEn: 'Comprehensive Malware Taxonomy & Exam Signatures',
            captionRu: 'Сводная таксономия вредоносного ПО и экзаменационные маркеры',
            headersEn: ['Malware Family', 'Propagation / Stealth Mechanism', 'Primary Damage / Goal', 'Exam / Lecture Cue'],
            headersRu: ['Семейство', 'Способ распространения / скрытия', 'Основной ущерб / цель', 'Подсказка для экзамена / лекции'],
            rows: [
              ['Virus', 'Attaches to host file; needs user click', 'Infects & corrupts files', 'Requires human action to run'],
              ['Worm', 'Self-propagates over network', 'Exhausts bandwidth & slows network', 'Slow network after downloading 3rd-party tool'],
              ['Trojan', 'Disguised as useful free app', 'Drops backdoor or payload', 'Fake Photoshop / free archiver'],
              ['Ransomware', 'Phishing, RDP, unpatched flaws', 'Encrypts files/DBs for ransom', 'DB encrypted + threatening ransom email'],
              ['Rootkit', 'Modifies OS kernel & system files', 'Hides attacker presence', 'What does a rootkit modify? Operating system'],
              ['Backdoor / RAT', 'Covert remote shell (Netbus)', 'Persistent unauthorized access', 'Netbus = Backdoor; search unauthorized accounts'],
              ['Logic Bomb', 'Triggered by date/time/event', 'Data wipe or hardware overheating', 'Waits for specific date or condition'],
              ['Keylogger', 'Hooks keyboard input', 'Steals typed logins & passwords', 'Legal vs malicious differs by intent'],
              ['Fileless / LotL', 'Lives in RAM; abuses PowerShell/WMI', 'Evades disk-based AV signatures', 'Zero disk binary; native admin tools'],
              ['Infostealer', 'Cracked apps, ClickFix (Lumma)', 'Steals passwords, wallets, cookies', 'Bypasses 2FA via stolen session cookies']
            ]
          },
          trap: {
            en: 'Exam Trap: Four critical Cisco CyberEss keys: (1) Slow network after downloading a printer utility = WORM. (2) Netbus = BACKDOOR. (3) What does a rootkit modify? = OPERATING SYSTEM. (4) Backdoor found on network -> look for UNAUTHORIZED ACCOUNTS. (5) Two best malware defenses = Install/update AV + Update OS/apps.',
            ru: 'Ловушка экзамена: пять обязательных связок: тормозит сеть после скачивания утилиты = Червь (worm); Netbus = Бэкдор (backdoor); руткит изменяет = Операционную систему; найден бэкдор = искать несанкционированные учётки; 2 лучшие защиты от malware = антивирус + обновления ОС и программ.'
          },
          hook: {
            en: 'Memory Hook: Virus waits for a click; Worm crawls the wire; Rootkit rewrites the OS; Lumma steals the "all-inclusive" cookie wristband.',
            ru: 'Крючок: Вирус ждёт клика; Червь ползёт по сети; Руткит правит ОС; Lumma крадёт «браслет all-inclusive» (сессионные cookie).'
          }
        },
        {
          id: 'm01-5',
          num: '1.5',
          titleEn: 'Mobile & Firmware Threats: Android vs. iOS, Pegasus, Mamont & Keenadu (L06)',
          titleRu: 'Угрозы мобильным устройствам и прошивкам: Android против iOS, Pegasus, Mamont и Keenadu (L06)',
          en: '<p>Smartphones carry our entire digital life—banking apps, messengers, OTP codes, corporate email, and photos—yet stay online 24/7 while users often apply weaker security hygiene than on laptops (KBTU Lecture 6). In 2025 alone, Kaspersky blocked <strong>14.06 million attacks on Android</strong>, banking-trojan attacks jumped <strong>+56%</strong> (new packages surged <strong>+271%</strong> to <strong>255,090</strong>), and Google Play blocked <strong>1.75 million malicious app submissions</strong> and banned 80,000+ developer accounts.</p>' +
            '<p><strong>Two Mobile Security Models (L06 Slide 3):</strong> <strong>Android (Open Model)</strong> uses open-source AOSP, allows third-party sideloading outside Google Play, suffers OEM patch delays, and even shipped factory-modified firmware backdoors on some budget devices. <strong>iOS (Closed Model)</strong> restricts apps to Apple\'s reviewed App Store, enforces strict app sandboxing, and pushes unified OS updates—though <strong>jailbreaking</strong> strips these protections and dramatically increases infection risk.</p>' +
            '<p><strong>Five Mobile Attack Categories (L06 Slides 4–9):</strong></p>' +
            '<ol>' +
            '<li><strong>SMS Phishing (Smishing):</strong> Fake urgent SMS alerts ("card blocked," "package undelivered") exploiting higher user trust in text messages than email.</li>' +
            '<li><strong>Malicious &amp; Repackaged Apps:</strong> Trojanized <code>.apk</code> files embedding malware inside clones of popular apps, abusing excessive permissions to read SMS/mic/camera.</li>' +
            '<li><strong>Public Wi-Fi Attacks:</strong> Unencrypted café/airport Wi-Fi and <strong>Evil Twin</strong> rogue hotspots (e.g., <code>Free_Hotel_WiFi</code>) capturing passwords and cookies via MitM.</li>' +
            '<li><strong>Bluetooth Attacks:</strong> <strong>BlueBugging</strong> (hijacking a vulnerable Bluetooth connection to read messages, eavesdrop on calls, steal files) and <strong>BlueBorne</strong> (zero-pairing exploit spreading when Bluetooth is simply turned on—whereas <em>Bluejacking</em> sends unsolicited messages and <em>Bluesnarfing</em> steals data over Bluetooth).</li>' +
            '<li><strong>NFC / RFID Attacks:</strong> Short-range (a few centimeters) skimming/spoofing of contactless cards or scanning counterfeit public NFC tags in crowded transit.</li>' +
            '</ol>' +
            '<p><strong>2025–2026 Landmark Mobile Cases (L06 Slides 10–12):</strong> (1) <strong>Pegasus Zero-Click (Serbia, 2025–2026):</strong> Citizen Lab confirmed 14+ people were silently infected via an iMessage zero-click flaw (patched in <strong>iOS 18.4.1</strong>) requiring <strong>zero user clicks</strong>. (2) <strong>Banking Trojans (Mamont &amp; Creduz):</strong> Disguised as banking statements or delivery apps; intercept SMS 2FA codes and overlay fake login screens—<strong>Mamont alone caused ~50% of all Android banking-trojan attacks</strong> in 2025. (3) <strong>Triada &amp; Keenadu:</strong> Triada spreads via modified messaging apps, while <strong>Keenadu (2025)</strong> was embedded directly inside factory firmware system libraries of budget Android devices—making conventional uninstall impossible.</p>',
          ru: '<p>Смартфоны хранят всю цифровую жизнь (банки, мессенджеры, SMS-коды, рабочую почту), постоянно находятся в сети, но защищаются пользователями слабее ноутбуков (лекция 6 КБТУ). За 2025 г. на Android заблокировано <strong>14,06 млн атак</strong>, атаки банковских троянов выросли на <strong>+56%</strong> (255 090 новых пакетов, <strong>+271%</strong> за год), а Google Play отклонил <strong>1,75 млн вредоносных приложений</strong> и заблокировал 80 000+ аккаунтов разработчиков.</p>' +
            '<p><strong>Две модели платформ (лекция 6, слайд 3):</strong> <strong>Android (открытая модель)</strong> на базе AOSP допускает установку APK из сторонних источников, зависит от обновлений производителей и иногда содержит бэкдоры прямо в прошивке бюджетных устройств. <strong>iOS (закрытая модель)</strong> допускает приложения только из App Store с модерацией, строго изолирует их в «песочнице» (sandbox) и централизованно обновляется Apple, однако <strong>джейлбрейк (jailbreak)</strong> снимает эту защиту.</p>' +
            '<p><strong>Пять основных угроз смартфонам (лекция 6, слайды 4–9):</strong> (1) <strong>Смишинг (Smishing)</strong> — фишинг через SMS со срочными предлогами («карта заблокирована»); (2) <strong>Вредоносные приложения и переупаковка (repackaging)</strong> .apk; (3) <strong>Публичный Wi-Fi и Evil Twin</strong> (перехват MitM); (4) <strong>Bluetooth-атаки</strong> — <strong>BlueBugging</strong> (полный скрытый доступ к звонкам и сообщениям) и <strong>BlueBorne</strong> (атака без сопряжения, достаточно включённого Bluetooth); (5) <strong>NFC-атаки</strong> — считывание/спуфинг карт в нескольких сантиметрах в толпе и поддельные NFC-метки.</p>' +
            '<p><strong>Реальные инциденты 2025–2026 (лекция 6, слайды 10–12):</strong> (1) <strong>Pegasus (Сербия, 2025–2026):</strong> 14+ заражений через zero-click уязвимость iMessage (исправлена в <strong>iOS 18.4.1</strong>) при <strong>0 действий жертвы</strong>; (2) <strong>Банковские трояны Mamont и Creduz:</strong> маскируются под выписки банков и доставки, перехватывают SMS-коды и накладывают фальшивые окна поверх банков (на <strong>Mamont приходится ~50%</strong> всех атак этого класса на Android); (3) <strong>Triada и Keenadu:</strong> в 2025 г. бэкдор <strong>Keenadu</strong> обнаружен вшитым в системные библиотеки прошивки бюджетных Android прямо на заводе — удалить его обычным способом невозможно.</p>',
          table: {
            captionEn: 'Mobile & Embedded Threat Cases + Forensic Extraction Comparison (L06)',
            captionRu: 'Мобильные угрозы 2025–2026 и методы криминалистики (L06)',
            headersEn: ['Case / Method', 'Platform / Vector', 'Key Mechanism / Metric', 'Primary Countermeasure'],
            headersRu: ['Кейс / Метод', 'Платформа / Вектор', 'Механизм / Цифра', 'Защита / Инструмент'],
            rows: [
              ['Pegasus (NSO Group)', 'iOS iMessage (zero-click)', '14+ targeted in Serbia; 0 clicks needed', 'Patch to iOS 18.4.1+; Lockdown Mode'],
              ['Mamont & Creduz', 'Android banking trojans', '255,090 packages (+271%); Mamont ~50%', 'No sideloaded .apk; Play Protect; app-based MFA'],
              ['Keenadu / Triada', 'Android firmware / mods', 'Embedded in factory system libraries', 'Buy trusted OEMs; verify firmware; MDM'],
              ['BlueBugging / BlueBorne', 'Bluetooth wireless', 'Hijack device; BlueBorne needs no pairing', 'Disable BT when unused; hide name; patch firmware'],
              ['Logical vs. Physical Forensics', 'Mobile evidence extraction', 'Logical = API data; Physical = bit-by-bit (deleted)', 'Tools: MobSF, Cellebrite, Frida, Drozer + Chain of Custody']
            ]
          },
          hook: {
            en: 'Memory Hook: Smishing = SMS + Phishing; BlueBorne = no pairing needed; Pegasus = 0 clicks (iOS 18.4.1); Mamont = ~50% Android banking trojans; Keenadu = factory firmware backdoor.',
            ru: 'Крючок: Smishing = фишинг по SMS; BlueBorne = без сопряжения; Pegasus = 0 кликов (iOS 18.4.1); Mamont = ~50% банковских троянов Android; Keenadu = бэкдор в заводской прошивке.'
          }
        },
        {
          id: 'm01-6',
          num: '1.6',
          titleEn: 'Social Engineering: 4 Attack Stages, Brain Mechanics & Psychological Triggers',
          titleRu: 'Социальная инженерия: 4 стадии атаки, психология мозга и рычаги влияния',
          en: '<p><strong>Social engineering</strong> is a non-technical managerial/psychological method relying on human interaction and deception to make victims dismantle their own defenses. As Lecture 2 emphasizes, the vast majority of cybercrimes involve social engineering because <em>hacking a human is far easier than hacking a hardened system</em>—you can install ten locks, yet if an employee opens the door for a polite stranger, every lock becomes useless.</p>' +
            '<p><strong>Four Stages of a Social Engineering Attack (L02 Slides 4–5):</strong></p>' +
            '<ol>' +
            '<li><strong>Gathering Information About the Target (Reconnaissance):</strong> Collecting employee names/titles, emails, mobile &amp; internal extension numbers, org charts, network architecture, deployed hardware/software, internal corporate terminology/jargon, and lists of partners, clients, and competitors.</li>' +
            '<li><strong>Preparing a Scenario and Attack Means:</strong> Pre-determining 6 details: (1) who to contact (leveraging public social media oversharing), (2) contact channel (in-person, phone, email), (3) persona/role assumed, (4) exact script, (5) psychological trust lever, and (6) requested information or action—plus building phishing domains or malicious attachments.</li>' +
            '<li><strong>Establishing Connections and Gaining Trust:</strong> Exploiting charm, politeness, and familiarity (as Kevin Mitnick noted: <em>"They are charming, polite and simple—the social qualities needed to establish a quick connection and trust"</em>).</li>' +
            '<li><strong>Achieving the Goal:</strong> Extracting passwords, triggering wire transfers, or getting malware executed.</li>' +
            '</ol>' +
            '<p><strong>Psychology of Influence — Why It Works (L02 Slides 6, 15–18):</strong> Human decision-making divides into <strong>reason</strong> (analytical mind) and <strong>instincts</strong> (automatic reactions). When strong instincts or emotions spike, they suppress analytical reasoning. Cybercriminals mainly appeal to <strong>two basic feelings: Fear and Trust</strong>, while heavily exploiting <strong>chaos and uncertainty</strong> (driving the massive 2020 fraud boom alongside 22 billion leaked darkweb records, a 40% surge in targeted attacks, a 28% 2-year breach likelihood, and a $3.8M average breach cost).</p>' +
            '<p>Attackers target six human inclinations (<em>vanity, cowardice, jealousy, kindness, greed, hurtfulness/grudge</em>) using five concrete psychological levers (L02 Slide 16):</p>' +
            '<ul>' +
            '<li><strong>Use of Authority:</strong> Invoking top management ("urgent assignment from the director") so the victim suppresses doubt.</li>' +
            '<li><strong>Pity Play:</strong> Posing as a confused newcomer asking for help, triggering empathy.</li>' +
            '<li><strong>Threat / Intimidation:</strong> Warning of punishment or telling a secretary the executive will hold her personally responsible for a failed presentation (fear suppresses reason).</li>' +
            '<li><strong>Sympathy:</strong> Creating informal rapport ("we are on the same team," "I will put in a good word for you").</li>' +
            '<li><strong>Guilt / Reverse Social Engineering:</strong> Making an innocent caller feel guilty (e.g., pretending the caller made you spill coffee or suffer an accident) so they eagerly comply with requests.</li>' +
            '</ul>',
          ru: '<p><strong>Социальная инженерия</strong> — нетехнический метод манипуляции, основанный на человеческом общении и обмане, который заставляет жертву саму нарушить защиту. Подавляющее большинство киберпреступлений содержит элемент социнженерии: взломать человека намного проще, чем настроенную систему безопасности.</p>' +
            '<p><strong>Четыре стадии атаки социального инженера (лекция 2, слайды 4–5):</strong></p>' +
            '<ol>' +
            '<li><strong>Сбор информации о целевом объекте (ПЕРВЫЙ этап):</strong> имена и должности сотрудников, рабочие и мобильные телефоны, оргструктура, архитектура сети, используемое ПО и железо, корпоративный жаргон, данные о партнёрах, клиентах и конкурентах.</li>' +
            '<li><strong>Подготовка сценария и средств атаки:</strong> определение 6 пунктов (с кем говорить, по какому каналу — лично/телефон/почта, кем представиться, что сказать, как вызвать доверие, что запросить) и создание фишинговых страниц/вложений.</li>' +
            '<li><strong>Установление контакта и завоевание доверия:</strong> обаяние, вежливость и простота (как говорил Кевин Митник).</li>' +
            '<li><strong>Достижение цели атаки:</strong> получение паролей, денег или запуск вредоноса.</li>' +
            '</ol>' +
            '<p><strong>Психологическая механика (лекция 2, слайды 6, 15–18):</strong> мозг принимает решения через <strong>разум</strong> (аналитическая часть) и <strong>инстинкты</strong> (автоматическая часть). Доминирование инстинктов и эмоций подавляет разум. Преступники бьют прежде всего по двум базовым чувствам: <strong>страху и доверию (fear and trust)</strong>, а также используют хаос и неопределённость (причина взрывного роста атак в 2020 г. на фоне 22 млрд записей в даркнете и средней цены утечки $3,8 млн).</p>' +
            '<p>Злоумышленник давит на личные склонности (тщеславие, трусость, зависть, доброта, жадность, обидчивость) через 5 приёмов: <strong>авторитет</strong> («срочное задание руководства»), <strong>жалость</strong> («я новичок, подскажите»), <strong>угроза / запугивание (intimidation)</strong> («руководитель сделает вас виновным за срыв»), <strong>симпатия</strong> («мы в одной команде») и <strong>чувство вины / обратная социнженерия</strong> (имитация пролитого кофе или неприятности по вине звонящего).</p>',
          table: {
            captionEn: 'Psychological Levers & Emotions Exploited in Social Engineering (L02)',
            captionRu: 'Психологические рычаги и эмоции в социальной инженерии (L02)',
            headersEn: ['Lever / Trigger', 'How Attacker Uses It', 'Human Emotion / Weakness', 'Primary Defense'],
            headersRu: ['Рычаг / Триггер', 'Механика злоумышленника', 'Эмоция / Слабость', 'Главная защита'],
            rows: [
              ['Authority', 'Claims urgent task from CEO / executive', 'Vanity, Cowardice, Fear', 'Out-of-band verification via known number'],
              ['Threat / Intimidation', 'Sternly blames victim for imminent failure', 'Fear (suppresses reason)', 'Policy strictly forbidding unverified transfers'],
              ['Pity Play', 'Poses as helpless new hire needing access', 'Kindness, Empathy', 'Never share logins or bypass badge rules'],
              ['Sympathy', '"Same team", polite friendly rapport', 'Trust, Carelessness', 'Awareness training & 15-second pause rule'],
              ['Guilt (Reverse SE)', 'Acts inconvenienced (spilled coffee/accident)', 'Guilt', 'Follow formal ticketing / supervisor checks']
            ]
          },
          trap: {
            en: 'Exam Trap: (1) Which TWO basic feelings do cybercriminals mainly appeal to? FEAR and TRUST. (2) What is the FIRST stage of a social engineer\'s attack? GATHERING INFORMATION about the target. (3) Calling a secretary saying the executive will hold her responsible if she doesn\'t email a presentation to a personal address = INTIMIDATION (not urgency).',
            ru: 'Ловушка экзамена: (1) Два базовых чувства = СТРАХ и ДОВЕРИЕ (fear & trust). (2) ПЕРВЫЙ этап атаки = СБОР ИНФОРМАЦИИ о цели. (3) Звонок секретарю с угрозой ответственности за срыв презентации = ЗАПУГИВАНИЕ (intimidation), а не срочность.'
          }
        },
        {
          id: 'm01-7',
          num: '1.7',
          titleEn: 'The 12 Social Engineering Attacks, Physical Tactics & KBTU Pentest Case Studies',
          titleRu: '12 видов социальной инженерии, физические уловки и кейсы пентестов КБТУ',
          en: '<p>KBTU Lecture 2 (Slide 14) enumerates the <strong>12 Most Common Types of Social Engineering Attacks</strong>:</p>' +
            '<ol>' +
            '<li><strong>Phishing:</strong> Mass fraudulent emails/messages mimicking trusted banks, stores (e.g., fake Amazon refund or Netflix cancellation notice with punctuation errors and spoofed URLs), or counterparties. Attackers use <strong>typosquatting</strong>—changing one inconspicuous middle letter or domain zone: <code>examplebank.kz → exanplebank.kz</code> or <code>.kz → .nz</code>.</li>' +
            '<li><strong>Spear Phishing:</strong> Targeted phishing crafted for a specific organization or department using gathered reconnaissance.</li>' +
            '<li><strong>Whaling:</strong> High-stakes spear phishing aimed specifically at top executives ("big fish" — CEO, CFO, VP).</li>' +
            '<li><strong>Smishing &amp; Vishing:</strong> Phishing via SMS (Smishing) or voice phone calls (Vishing). In a classic pentest case (L02 Slide 12), after IT warned staff about a phishing email, the pentester immediately called an employee pretending to be "Arthur from security" and tricked them into downloading a "security update" backdoor!</li>' +
            '<li><strong>Baiting / "Traffic Apple" (Road Apple):</strong> Leaving malware-laced physical media (USB thumb drives, CDs) in parking lots, lobbies, or desks so curious employees plug them in ("introducing a software/hardware bookmark").</li>' +
            '<li><strong>Piggybacking / Tailgating:</strong> Following an authorized employee through a badge-locked door ("Hold the door, I forgot my badge!"). Physical defense: <strong>mantrap / airlock doors</strong> where the outer door closes before the inner door opens.</li>' +
            '<li><strong>Pretexting:</strong> Inventing a believable fabricated scenario (e.g., posing as an auditor, courier, or cable technician) to extract data or access.</li>' +
            '<li><strong>Business Email Compromise (BEC):</strong> Impersonating executives or suppliers via compromised/spoofed email to authorize fraudulent wire transfers or payroll changes.</li>' +
            '<li><strong>Quid Pro Quo ("Something for Something"):</strong> Offering fake free tech support or a benefit ("download this free antivirus") in exchange for credentials or execution.</li>' +
            '<li><strong>Honeytraps (Romance / Social Scams):</strong> Building fake romantic or friendly relationships online to extract corporate secrets or money.</li>' +
            '<li><strong>Scareware:</strong> Fake pop-up alerts claiming a system is infected and urging immediate purchase/download of fake security software.</li>' +
            '<li><strong>Watering Hole Attacks:</strong> Compromising a legitimate website frequently visited by a target group (e.g., an industry portal or local supplier site) to infect visitors.</li>' +
            '</ol>' +
            '<p><strong>Additional Tactics &amp; Tricks (L02 Slides 10–11, 13–14, 20):</strong></p>' +
            '<ul>' +
            '<li><strong>Malicious Attachments &amp; HTML Image Wrapper:</strong> Top 4 attachment formats: (1) <code>.xlsm</code> Excel macros, (2) Word docs leaking <strong>NTLM hashes</strong>, (3) <code>.hta</code> files for IE, (4) signed <code>.exe</code> files (plus <code>.bat, .com, .scr, .vbs, .ps1</code>). Attackers wrap the download link inside an email <code>&lt;img&gt;</code> banner so clicking the fake document icon downloads and runs the payload locally instead of previewing safely in browser.</li>' +
            '<li><strong>"Promotion in a Cafe" Pentest Study (L02 Slides 13–14):</strong> An email offering a 20% corporate discount at a nearby cafe sent employees to a fake domain login page before redirecting to the real cafe site: <strong>77% ignored it, 5% clicked without entering data, and 18% entered corporate credentials</strong>.</li>' +
            '<li><strong>In-Person &amp; Exam Tactics:</strong> <strong>Shoulder surfing</strong> (watching PINs/passwords from behind—shield keypad/screen), <strong>Hoaxes</strong> (false alarm emails like "password expires in 5 minutes"), plus L02 Slide 20 physical tactics: <em>Open Door, The Cable Guy, Bar Hopping, NLP mirroring, Six Degrees of Separation, Device Leave Behind, Open Access, and Rogue Employee</em>. Note also that <strong>77% of cyberattacks rely on phishing</strong>, while <strong>90% of breaches could be prevented</strong> by IR teams, 2FA, employee training, executive involvement, and policy enforcement.</li>' +
            '</ul>',
          ru: '<p>Лекция 2 КБТУ (слайд 14) выделяет <strong>12 самых распространённых типов атак социальной инженерии</strong>:</p>' +
            '<ol>' +
            '<li><strong>Фишинг (Phishing):</strong> массовые поддельные письма под видом банков, сервисов (Amazon, Netflix с ошибками пунктуации) и контрагентов. Приём <strong>тайпсквоттинга</strong>: замена незаметной буквы в середине или доменной зоны — <code>examplebank.kz → exanplebank.kz</code> или <code>.kz → .nz</code>.</li>' +
            '<li><strong>Целевой фишинг (Spear Phishing):</strong> адресная атака на конкретную компанию или отдел с учётом собранных данных.</li>' +
            '<li><strong>Охота на «китов» (Whaling):</strong> целевой фишинг против топ-руководителей (CEO, CFO).</li>' +
            '<li><strong>Смишинг и Вишинг (Smishing &amp; Vishing):</strong> фишинг через SMS и голосовые звонки. В кейсе из практики (слайд 12) после предупреждения ИБ о фишинге пентестер сразу позвонил сотруднику от имени «Артура из службы безопасности» и заставил скачать «защитный патч» с бэкдором.</li>' +
            '<li><strong>Приманка / «Дорожное яблоко» (Baiting / Traffic Apple):</strong> подбрасывание заражённых USB-флешек, чтобы любопытный сотрудник воткнул носитель в рабочий ПК («программно-аппаратная закладка»).</li>' +
            '<li><strong>«Хвост» (Piggybacking / Tailgating):</strong> проход следом за сотрудником по его пропуску («подержите дверь, забыл карту»). Защита: шлюзовые двери (mantrap), где внешняя дверь закрывается до открытия внутренней.</li>' +
            '<li><strong>Претекстинг (Pretexting):</strong> выдуманная легенда (аудитор, курьер, техник связи).</li>' +
            '<li><strong>Компрометация деловой почты (BEC):</strong> подделка писем от имени директора или партнёра для перевода денег.</li>' +
            '<li><strong>«Услуга за услугу» (Quid Pro Quo):</strong> ложная техподдержка или бесплатная выгода («бесплатный антивирус» с трояном внутри).</li>' +
            '<li><strong>Медовые ловушки (Honeytraps):</strong> фиктивные романтические/дружеские знакомства для выманивания секретов.</li>' +
            '<li><strong>Пугающее ПО (Scareware):</strong> ложные всплывающие окна о заражении.</li>' +
            '<li><strong>Атака «Водопой» (Watering Hole):</strong> взлом легитимного сайта, который регулярно посещают сотрудники целевой организации.</li>' +
            '</ol>' +
            '<p><strong>Вложения, кейс «Кафе» и физические уловки (слайды 10–14, 20):</strong> 4 главных опасных вложения — (1) Excel с макросами (<code>.xlsm</code>), (2) Word с утечкой <strong>NTLM-хеша</strong>, (3) файлы <code>.hta</code>, (4) подписанные <code>.exe</code> (плюс редкие <code>bat, com, scr, vbs, ps1</code>). Чтобы жертва скачала файл, а не открыла превью в браузере, ссылку прячут в HTML-картинку <code>&lt;img&gt;</code>. В пентесте <strong>«Скидка 20% в кафе»</strong> <strong>77% сотрудников проигнорировали письмо, 5% перешли без ввода данных, 18% ввели корпоративные логины и пароли</strong>. Также помните про <strong>подглядывание (shoulder surfing)</strong> и <strong>мистификации (hoax)</strong>.</p>',
          code: {
            label: 'L02 Phishing Mechanics: Typosquatting & HTML Image Download Wrapper',
            content:
              '# Typosquatting examples (L02 Slide 8):\n' +
              'Legitimate domain:  examplebank.kz\n' +
              'Middle-letter swap: exanplebank.kz   (m -> n, never first or last letter)\n' +
              'Zone swap:          examplebank.nz   (.kz -> .nz)\n\n' +
              '# HTML image-link attachment bypass (L02 Slide 11):\n' +
              '<a href="http://attacker-domain/files/download.php?id=1"><img src="excel_icon.png"></a>\n' +
              '<a href="http://attacker-domain/General_Rules.exe"><img src="exe_icon.png"></a>\n\n' +
              '# "Promotion in a Cafe" Pentest Breakdown (L02 Slide 14):\n' +
              'Ignore: 77%   |   Clicked without entering data: 5%   |   Entered corporate credentials: 18%'
          },
          trap: {
            en: 'Exam Trap: Three best practices to defend against social engineering in Cisco CyberEss: (1) Resist the urge to click on enticing web links, (2) Educate employees regarding policies, (3) Do not provide password resets in a chat window. And remember: a "password expires in 5 minutes" email is classified as a HOAX.',
            ru: 'Ловушка экзамена: 3 лучшие защиты от социнженерии в Cisco: не кликать по заманчивым ссылкам; обучать сотрудников политикам; не сбрасывать пароли в окне чата. А письмо «пароль истекает через 5 минут» классифицируется как мистификация (hoax).'
          },
          hook: {
            en: 'Memory Hook: Cafe study = 77% ignore / 5% click / 18% pwned! Road/Traffic apple = USB baiting; Vishing = Voice phishing; Smishing = SMS phishing.',
            ru: 'Крючок: кейс «Кафе» = 77% / 5% / 18% ввели пароли; «дорожное яблоко» = флешка-приманка; Vishing = голос, Smishing = SMS.'
          }
        },
        {
          id: 'm01-8',
          num: '1.8',
          titleEn: 'DoS/DDoS, IoT Botnets (Aisuru 31.4 Tbps) & Industrial OT/ICS Incidents',
          titleRu: 'DoS/DDoS-атаки, IoT-ботнеты (Aisuru 31,4 Тбит/с) и инциденты в промышленности (OT/ICS)',
          en: '<p>A <strong>Denial of Service (DoS)</strong> attack aims not to steal data, but to render a server, website, ATM, or database inaccessible to legitimate users. Attackers achieve this either by <strong>flooding the target with overwhelming request volumes</strong> or by sending <strong>deliberately malformed packets</strong> that the server cannot parse, causing a crash (Cisco Exam Q12).</p>' +
            '<p>In a <strong>Distributed Denial of Service (DDoS)</strong> attack, an attacker commands a <strong>botnet</strong>—an army of compromised computers, smartphones, routers, smart cameras, speakers, and refrigerators (<strong>bots / zombies</strong>) remotely orchestrated by a <strong>Command-and-Control (C&amp;C) server</strong> (L03 Slides 2–3). Primary targets are online stores, banks/fintech, gaming platforms, and government/media portals.</p>' +
            '<p><strong>Why IoT &amp; Smart Devices Fuel Record Botnets (L10 Slide 15 &amp; L03 Slide 19):</strong></p>' +
            '<ul>' +
            '<li>Default factory credentials (like <code>admin/admin</code>) are rarely changed by owners.</li>' +
            '<li>Firmware security updates rarely exist or are never installed.</li>' +
            '<li>Devices remain powered on and internet-connected 24/7, so unusual outbound flood traffic goes unnoticed.</li>' +
            '</ul>' +
            '<p><strong>2024–2026 Record Scale:</strong> Maximum DDoS attack volume exploded by <strong>+700% in just 14 months</strong>—from <strong>3.8 Tbps in October 2024</strong> to a record <strong>31.4 Tbps in December 2025</strong> orchestrated by the <strong>Aisuru botnet</strong> (hundreds of thousands of hacked routers, cameras, and TV boxes; up to <strong>1.7 billion commands</strong> issued over three days, generating roughly one-third of all global backbone DDoS traffic). <em>Home IoT defense:</em> change default passwords, update firmware, and isolate smart devices onto a separate guest Wi-Fi VLAN/network.</p>' +
            '<p><strong>Industrial &amp; Embedded System Vulnerabilities (L02 Slides 23–24 &amp; Cisco Exam):</strong> Embedded and industrial control systems (ICS/OT) face heightened risk because <strong>many devices have poor authentication and cannot easily be upgraded or patched</strong>. In <strong>Q1 2024</strong>, <strong>Manufacturing</strong> suffered <strong>64.5%</strong> of major industrial incidents, followed by Utility companies (12.9%), Transportation (6.5%), Energy (6.5%), Mining (6.5%), and Logistics (3.2%). In <strong>Q1 2025</strong> (118 publicly confirmed incidents), Manufacturing again led at <strong>52.5%</strong>, followed by Construction &amp; Engineering (13.6%), Food &amp; Beverage (6.8%), Electronics (6.8%), Utility (5.9%), Logistics &amp; Transportation (4.2%), Power &amp; Energy (4.2%), Automotive (3.4%), Mining (1.7%), and Chemicals (0.8%).</p>',
          ru: '<p>Атака <strong>«отказ в обслуживании» (DoS)</strong> нацелена не на кражу данных, а на блокировку работы сервиса: сайт не открывается, банкомат не отвечает. Два способа: <strong>завалить сервер потоком запросов</strong> либо отправить <strong>специально искажённые (malformed) пакеты</strong>, которые сервер не может разобрать и падает.</p>' +
            '<p>В <strong>распределённой атаке (DDoS)</strong> злоумышленник использует <strong>ботнет (botnet)</strong> — армию заражённых ПК, смартфонов, роутеров, камер и умных устройств (<strong>ботов / «зомби»</strong>), управляемых с единого <strong>C&amp;C-сервера</strong> (лекция 3, слайды 2–3). Главные мишени — интернет-магазины, банки и финтех, игровые сервисы, государственные порталы и СМИ.</p>' +
            '<p><strong>Почему IoT-устройства легко превращаются в ботнеты (лекция 10, слайд 15):</strong> пользователи не меняют заводские пароли (<code>admin/admin</code>), прошивки почти не обновляются, а устройства включены в сеть 24/7. В результате за 14 месяцев рекордная мощность DDoS выросла на <strong>+700%</strong> — с <strong>3,8 Тбит/с (октябрь 2024)</strong> до <strong>31,4 Тбит/с (декабрь 2025)</strong> силами ботнета <strong>Aisuru</strong> (сотни тысяч взломанных роутеров, камер и ТВ-приставок; до <strong>1,7 млрд команд</strong> за 3 дня и ~1/3 глобального магистрального DDoS-трафика). Защита: сменить пароли по умолчанию, обновлять прошивку и вынести IoT в отдельную гостевую Wi-Fi сеть.</p>' +
            '<p><strong>Промышленные системы (OT/ICS, лекция 2, слайды 23–24):</strong> встроенные и промышленные контроллеры особенно уязвимы, потому что имеют слабую аутентификацию и их нельзя просто обновить или пропатчить. В <strong>Q1 2024</strong> больше всего инцидентов пришлось на <strong>производство (Manufacturing) — 64,5%</strong> (коммунальные службы — 12,9%, транспорт/энергетика/добыча — по 6,5%, логистика — 3,2%). В <strong>Q1 2025</strong> (118 подтверждённых инцидентов) лидирует снова производство — <strong>52,5%</strong>, затем строительство (13,6%), пищевая промышленность и электроника (по 6,8%), коммунальный сектор (5,9%).</p>',
          table: {
            captionEn: 'Industrial Cybersecurity Incidents Breakdown: Q1 2024 vs. Q1 2025 (L02)',
            captionRu: 'Распределение промышленных киберинцидентов: Q1 2024 против Q1 2025 (L02)',
            headersEn: ['Sector', 'Q1 2024 Share', 'Q1 2025 Share (118 Total)'],
            headersRu: ['Отрасль', 'Доля Q1 2024', 'Доля Q1 2025 (118 всего)'],
            rows: [
              ['Manufacturing', '64.5%', '52.5%'],
              ['Utilities', '12.9%', '5.9%'],
              ['Construction & Engineering', '—', '13.6%'],
              ['Food & Beverage / Electronics', '—', '6.8% each'],
              ['Transportation / Logistics', '6.5% / 3.2%', '4.2% (combined)'],
              ['Energy / Power', '6.5%', '4.2%'],
              ['Mining / Automotive / Chemicals', '6.5% / — / —', '1.7% / 3.4% / 0.8%']
            ]
          },
          trap: {
            en: 'Exam Trap: In Midterm Drill L02, which industry suffered the most incidents in Q1 2024? Manufacturing (64.5%). In Cisco Final Prep: "maliciously formatted packets causing a database server crash" = DoS; "botnet comprised of zombies" = DDoS; and why industrial/embedded systems are highly vulnerable = poor authentication + cannot be upgraded or patched.',
            ru: 'Ловушка экзамена: лидер по промышленным инцидентам в Q1 2024 и Q1 2025 — производство (Manufacturing: 64,5% и 52,5%). Пакеты кривого формата, роняющие сервер БД = DoS; сеть из «зомби» = DDoS.'
          }
        },
        {
          id: 'm01-9',
          num: '1.9',
          titleEn: 'Zero-Day vs. n-Day Lifecycle, Supply Chain & 2024–2026 Real-World Breaches',
          titleRu: 'Жизненный цикл Zero-Day и n-Day, цепочки поставок и реальные взломы 2024–2026',
          en: '<p>A <strong>vulnerability</strong> is a software flaw that lets an attacker execute unauthorized code. A <strong>zero-day attack</strong> exploits a flaw <em>before the software vendor knows about it or has released a fix</em>. Once the vendor publishes a patch, the flaw becomes a known <strong>n-day vulnerability</strong>. Lecture 10 (Slide 5) maps the 4-step lifecycle: (1) Developer writes a bug → (2) Hackers discover and exploit it (zero-day) → (3) Vendor ships a patch → (4) User installs the update. <strong>The deadliest window is between steps 3 and 4:</strong> the patch is public (allowing attackers to reverse-engineer the flaw), yet millions of users have not updated. In the <strong>Cyber Kill Chain</strong>, threat actors favor zero-days during <strong>Weaponization</strong> specifically to evade detection.</p>' +
            '<p><strong>2024–2026 Client, Supply Chain, Identity &amp; Cloud Breaches (L04, L10, L11):</strong></p>' +
            '<ul>' +
            '<li><strong>Vulnerability &amp; Patching Reality (L10):</strong> <strong>48,185 CVEs</strong> were published in 2025 (~132/day, +21% vs. 2024), including <strong>8 Chrome zero-days</strong> exploited before patching. When Windows 10 regular support ended on <strong>October 14, 2025</strong> (home ESU extended to October 2027), <strong>&gt;40% of PCs</strong> still ran it. Conversely, on <strong>July 19, 2024</strong>, a buggy CrowdStrike security update—not a hack—BSOD-crashed <strong>8.5 million Windows PCs</strong> (~$5.4B loss), proving organizations must deploy updates in staged rings with recovery plans.</li>' +
            '<li><strong>Malicious Browser Extensions &amp; ClickFix (L10 Slides 8, 10):</strong> In December 2025, <strong>ShadyPanda</strong> compromised <strong>4.3 million Chrome/Edge users</strong> by pushing spyware inside an auto-update to previously "Recommended" extensions. Meanwhile, <strong>ClickFix</strong> traps display a fake <em>"I\'m not a robot"</em> prompt telling users to press <code>Win+R, Ctrl+V, Enter</code>—executing a clipboard-injected Lumma stealer command themselves (thousands of PCs/day in August 2025).</li>' +
            '<li><strong>Supply Chain Attacks (L10 Slide 11):</strong> Attacking a shared upstream dependency poisons all downstream users: <strong>XZ Utils (March 2024, <code>CVE-2024-3094</code>)</strong>—an attacker volunteered for 2 years to gain maintainer access and planted an SSH backdoor caught only because logins slowed by <strong>0.5 seconds</strong>; <strong>npm <code>chalk</code>/<code>debug</code> (Sept 2025)</strong>—one phished maintainer injected crypto-wallet-swapping code into libraries downloaded <strong>2.6 billion times/week</strong>.</li>' +
            '<li><strong>Identity &amp; Cloud Breaches (L04 &amp; L11):</strong> 22% of 2025 breaches started with stolen credentials (16B leaked records June 2025). <strong>Change Healthcare (Feb 2024)</strong>: Citrix login without 2FA → <strong>192.7M</strong> exposed, $22M ransom. <strong>Snowflake (Spring 2024)</strong>: ~<strong>165 client firms</strong> (Ticketmaster 560M, AT&amp;T 100M+, Santander) hit via old stealer passwords + no MFA + no IP restriction. <strong>Microsoft Midnight Blizzard (Jan 2024)</strong>: legacy test account without 2FA. <strong>Marks &amp; Spencer (May 2025)</strong>: help-desk phone call password/2FA reset → ransomware, ~7 weeks halted online sales, <strong>~£300M</strong> loss. <strong>Capital One (2019)</strong>: misconfigured AWS WAF → 100M+ records. <strong>Salesforce OAuth (2025)</strong>: stolen integration tokens → <strong>700+ companies</strong> breached without passwords. <strong>Oracle E-Business Suite (2025)</strong>: unpatched cloud ERP flaws.</li>' +
            '</ul>',
          ru: '<p><strong>Уязвимость (vulnerability)</strong> — ошибка в программе. <strong>Атака нулевого дня (zero-day)</strong> использует дыру, о которой производитель ещё не знает и патч ещё не вышел. После выпуска исправления уязвимость становится известной (<strong>n-day</strong>). В лекции 10 (слайд 5) описаны 4 шага: (1) ошибка в коде → (2) хакеры находят и атакуют (zero-day) → (3) выходит патч → (4) пользователь обновляется. <strong>Самое опасное окно — между 3 и 4 шагом</strong>, когда патч уже вышел, но пользователь его не поставил. В модели Cyber Kill Chain zero-day выбирают на этапе <strong>вооружения (weaponization)</strong>, чтобы избежать обнаружения.</p>' +
            '<p><strong>Реальные инциденты 2024–2026 гг. (лекции 4, 10, 11):</strong></p>' +
            '<ul>' +
            '<li><strong>Рост CVE и уроки обновлений (лекция 10):</strong> в 2025 г. вышло <strong>48 185 CVE</strong> (~132/день, +21%), включая <strong>8 zero-day в Chrome</strong>. К моменту завершения поддержки Windows 10 (<strong>14.10.2025</strong>, ESU до окт. 2027) на ней оставалось <strong>&gt;40% ПК</strong>. А сбой обновления <strong>CrowdStrike (19 июля 2024)</strong> уронил в «синий экран» <strong>8,5 млн ПК</strong> (ущерб ~$5,4 млрд) — урок для бизнеса: катить обновления поэтапно и иметь план восстановления.</li>' +
            '<li><strong>Расширения и ловушка ClickFix (лекция 10):</strong> в декабре 2025 г. <strong>ShadyPanda</strong> через автообновление «рекомендованных» расширений Chrome/Edge заразила шпионским кодом <strong>4,3 млн жертв</strong>. Ловушка <strong>ClickFix</strong> («Я не робот») просит нажать <code>Win+R, Ctrl+V, Enter</code>, и пользователь сам запускает стилер Lumma из буфера обмена.</li>' +
            '<li><strong>Атаки на цепочку поставок (лекция 10, слайд 11):</strong> <strong>XZ Utils (март 2024, <code>CVE-2024-3094</code>)</strong> — «волонтёр» 2 года завоёвывал доверие и встроил бэкдор в Linux, замеченный случайно из-за задержки входа на <strong>0,5 секунды</strong>; <strong>npm <code>chalk</code>/<code>debug</code> (сентябрь 2025)</strong> — фишинг разработчика заразил библиотеки с <strong>2,6 млрд скачиваний в неделю</strong>.</li>' +
            '<li><strong>Утечки через учётки и облако (лекции 4 и 11):</strong> 22% взломов 2025 г. начались с кражи паролей (16 млрд записей в июне 2025). <strong>Change Healthcare (2024)</strong>: вход в Citrix без 2FA → <strong>192,7 млн</strong> пострадавших и $22 млн выкупа. <strong>Snowflake (2024)</strong>: <strong>~165 компаний</strong> (Ticketmaster 560 млн, AT&amp;T 100 млн+) через пароли от стиллеров без MFA. <strong>Midnight Blizzard (Microsoft, 2024)</strong>: забытый тестовый аккаунт без 2FA. <strong>Marks &amp; Spencer (май 2025)</strong>: звонок в поддержку для сброса пароля и 2FA → простой 7 недель, ущерб <strong>~£300 млн</strong>. В облаке: <strong>Capital One (2019, 100+ млн)</strong> из-за ошибки WAF в AWS; <strong>Salesforce OAuth (2025, 700+ компаний)</strong> через украденные OAuth-токены без паролей; <strong>Oracle E-Business Suite (2025)</strong> из-за непатченного ПО.</li>' +
            '</ul>',
          table: {
            captionEn: 'Zero-Day vs. n-Day & Landmark 2024–2026 Incidents Summary',
            captionRu: 'Сравнение Zero-Day и n-Day и ключевые инциденты 2024–2026 гг.',
            headersEn: ['Incident / Concept', 'Root Cause / Mechanism', 'Impact / Key Figure'],
            headersRu: ['Инцидент / Понятие', 'Причина / Механизм', 'Масштаб / Ключевая цифра'],
            rows: [
              ['Zero-Day vs. n-Day', 'Unpatched unknown flaw vs. patched known CVE', '48,185 CVEs in 2025; 8 Chrome 0-days'],
              ['CrowdStrike (Jul 2024)', 'Faulty security update (not a cyberattack)', '8.5M Windows PCs BSOD; ~$5.4B loss'],
              ['XZ Utils (CVE-2024-3094)', '2-year social/supply-chain backdoor in Linux', 'Caught via 0.5-second SSH login delay'],
              ['ShadyPanda / ClickFix (2025)', 'Trojanized extension update / Win+R clipboard trap', '4.3M extension victims; thousands/day ClickFix'],
              ['Change Healthcare / Snowflake', 'Stolen password + No 2FA/MFA', '192.7M ($22M ransom) / ~165 firms'],
              ['Salesforce OAuth (2025) / M&S', 'Stolen OAuth tokens / Phone help-desk reset', '700+ companies / ~£300M & 7 wks offline']
            ]
          },
          trap: {
            en: 'Exam Trap: Why do threat actors prefer zero-day attacks in the Cyber Kill Chain weaponization phase? "To avoid detection by the target." And remember the real-captcha rule from L10: a genuine "I am not a robot" check NEVER asks you to press Win+R or paste commands.',
            ru: 'Ловушка экзамена: почему злоумышленники выбирают zero-day на этапе вооружения (weaponization)? «Чтобы избежать обнаружения целью». Настоящая капча «Я не робот» никогда не просит нажимать Win+R и вставлять команды.'
          }
        },
        {
          id: 'm01-10',
          num: '1.10',
          titleEn: 'Cybersecurity Careers, CyberOps Roles & Six Free Personal Defenses',
          titleRu: 'Карьера в кибербезопасности, роли CyberOps и шесть бесплатных мер защиты',
          en: '<p>Expanding digital ecosystems—such as <strong>Geographic Information Systems (GIS)</strong> and the <strong>Internet of Everything (IoE)</strong>—generate massive data stores containing <strong>sensitive information</strong> and <strong>personal information</strong>, driving sustained global demand for cybersecurity professionals (Cisco Exam Q79).</p>' +
            '<p><strong>Why Students Enter Cybersecurity (Cisco HR Presentation Exam Question Q3):</strong> When promoting cybersecurity programs to schools and universities, specialists emphasize three core advantages: (1) <strong>a career field in high demand</strong>, (2) <strong>service to the public</strong>, and (3) <strong>high earning potential</strong> (not routine tasks or mandatory PhD degrees).</p>' +
            '<p><strong>Core Cybersecurity &amp; CyberOps Career Roles:</strong></p>' +
            '<ul>' +
            '<li><strong>SOC Analyst (Tier 1 / Tier 2 / Tier 3):</strong> Monitors SIEM/IDS alerts 24/7, triages true vs. false positives, investigates packet captures, and escalates confirmed intrusions.</li>' +
            '<li><strong>Incident Responder (CSIRT / CERT, e.g., KZ-CERT):</strong> Executes containment, eradication, recovery, and digital forensics during active breaches.</li>' +
            '<li><strong>Penetration Tester (White Hat) &amp; Vulnerability Analyst:</strong> Conducts authorized simulated attacks and vulnerability scans to uncover flaws before adversaries do.</li>' +
            '<li><strong>Threat Hunter / Threat Intelligence Analyst:</strong> Proactively searches for stealthy APT/LotL activity and tracks IoCs/TTPs (MITRE CVE, SANS NewsBites, NIST/NICE framework).</li>' +
            '<li><strong>Network Security Administrator vs. Engineer:</strong> Admins handle daily monitoring, patching, and policy enforcement; Engineers design secure architectures and technology lifecycles (L05).</li>' +
            '</ul>' +
            '<p><strong>Six Almost-Free Personal Endpoint Protections (L10 Slide 16):</strong> (1) <strong>Automatic updates</strong> for OS &amp; apps, (2) built-in <strong>Antivirus</strong> (Windows Defender—never disable it), (3) <strong>Full-disk encryption</strong> (BitLocker / FileVault), (4) daily use of a <strong>Standard user account</strong> (non-admin), (5) <strong>3-2-1 Backups</strong>, and (6) a <strong>Password manager + 2FA / Passkeys</strong> (plus periodic checks on <code>haveibeenpwned.com</code> and pruning unused browser extensions once a month).</p>',
          ru: '<p>Рост таких технологий, как <strong>ГИС (GIS)</strong> и <strong>Интернет всего (IoE)</strong>, создаёт гигантские массивы данных, содержащих <strong>чувствительную и персональную информацию</strong>, что резко повышает потребность в специалистах по кибербезопасности.</p>' +
            '<p><strong>Три главных аргумента при популяризации профессии (экзамен Cisco, вопрос 3):</strong> (1) <strong>высокий спрос на рынке труда</strong>, (2) <strong>служение обществу</strong>, (3) <strong>высокий потенциальный доход</strong> (и это вовсе не рутинная работа и не требует обязательной степени PhD).</p>' +
            '<p><strong>Основные роли в кибербезопасности и CyberOps:</strong></p>' +
            '<ul>' +
            '<li><strong>SOC-аналитик (Tier 1 / 2 / 3):</strong> круглосуточный мониторинг событий в SIEM/IDS, фильтрация ложных срабатываний, анализ трафика.</li>' +
            '<li><strong>Специалист по реагированию на инциденты (IR / CERT, например KZ-CERT):</strong> сдерживание, локализация, восстановление и цифровая криминалистика.</li>' +
            '<li><strong>Пентестер («белая шляпа») и аналитик уязвимостей:</strong> легальная имитация атак и оценка защищённости.</li>' +
            '<li><strong>Специалист по разведке угроз (Threat Hunter / CTI):</strong> проактивный поиск скрытых угроз и анализ IoC/TTP (база MITRE CVE, дайджест SANS NewsBites, фреймворк NIST/NICE).</li>' +
            '<li><strong>Сетевой администратор и инженер безопасности:</strong> эксплуатация и контроль в реальном времени против проектирования архитектуры (лекция 5).</li>' +
            '</ul>' +
            '<p><strong>Шесть базовых (почти бесплатных) мер защиты для каждого (лекция 10, слайд 16):</strong> (1) автообновления ОС и программ, (2) встроенный антивирус (Microsoft Defender — не отключать), (3) шифрование диска (BitLocker / FileVault), (4) работа под обычной учётной записью (не админ), (5) резервные копии <strong>3-2-1</strong>, (6) менеджер паролей + <strong>2FA / passkeys</strong> (а также проверка утечек на <code>haveibeenpwned.com</code> и ежемесячная чистка расширений браузера).</p>',
          hook: {
            en: 'Memory Hook: 3 HR Career Selling Points = High demand + Public service + High pay. 6 Free Personal Defenses = Auto-updates, Defender, BitLocker/FileVault, Standard account, 3-2-1 backups, Password manager + 2FA/Passkeys.',
            ru: 'Крючок: 3 плюса профессии для HR = высокий спрос + служение обществу + высокий доход. 6 бесплатных мер защиты = автообновления, Defender, шифрование диска, обычный пользователь, бэкапы 3-2-1, менеджер паролей + 2FA/passkeys.'
          }
        }
      ],
      quiz: [
        {
          qEn: 'Which two groups are considered internal attackers in Cisco CyberEss, what percentage of breaches involve internal sources (Lecture 2), and why are insiders more dangerous than outsiders?',
          qRu: 'Какие две группы относят к внутренним нарушителям в тестах Cisco, какова доля инсайдерских утечек по лекции 2 и почему инсайдер опаснее внешнего хакера?',
          aEn: 'Ex-employees and trusted partners are internal attackers. According to Lecture 2, 63% of data breaches involve internal sources. Insiders are more dangerous because they already possess valid access/credentials and know the internal layout, data locations, and active security controls.',
          aRu: 'К внутренним нарушителям относят бывших сотрудников (ex-employees) и доверенных партнёров (trusted partners). По данным лекции 2, 63% утечек связаны с внутренними источниками. Инсайдер опаснее, так как уже имеет доступ, ключи и знает устройство сети и защиты изнутри.'
        },
        {
          qEn: 'How does Cisco CyberEss classify hacktivists and vulnerability brokers, what motivates hacktivists, and which hacker group is least concerning to a defender?',
          qRu: 'К какому типу шляп Cisco относит хактивистов и брокеров уязвимостей, какова мотивация хактивистов и какая группа наименее опасна для защитника?',
          aEn: 'Both hacktivists and vulnerability brokers are classified as gray hat hackers. Hacktivists are part of a protest group acting behind a political cause. White hat hackers (ethical hackers) are least concerning because they are authorized to find flaws and improve security.',
          aRu: 'И хактивистов, и брокеров уязвимостей относят к «серым шляпам» (gray hat). Мотивация хактивистов — политический протест. Наименее опасны «белые шляпы» (white hat), работающие официально для укрепления защиты.'
        },
        {
          qEn: 'Match these Cisco/Lecture malware clues: (a) network slows down after downloading a third-party printer tool, (b) Netbus, (c) modifies the operating system, (d) discovered a backdoor—what to check first, (e) bypasses 2FA via session cookies.',
          qRu: 'Сопоставьте маркеры вредоносного ПО: (а) сеть тормозит после скачивания утилиты принтера, (б) Netbus, (в) модифицирует ОС, (г) найден бэкдор — что искать первым, (д) обходит 2FA через cookie.',
          aEn: '(a) Worm (self-propagates across network); (b) Backdoor; (c) Rootkit; (d) Look for unauthorized accounts; (e) Infostealer (e.g., Lumma stealing browser session cookies).',
          aRu: '(а) Червь (worm); (б) Бэкдор (backdoor); (в) Руткит (rootkit); (г) Искать несанкционированные учётные записи; (д) Инфостилер (например, Lumma, крадущий сессионные cookie).'
        },
        {
          qEn: 'List the 4 stages of a social engineering attack (L02), identify the two basic feelings criminals mainly appeal to, and recall the "Promotion in a Cafe" pentest percentages.',
          qRu: 'Назовите 4 стадии атаки социального инженера (лекция 2), два базовых чувства, к которым апеллируют преступники, и цифры пентеста «Скидка в кафе».',
          aEn: '4 stages: (1) Gathering information about the target, (2) Preparing a scenario and attack means, (3) Establishing connections and gaining trust, (4) Achieving the goal. Criminals mainly appeal to fear and trust. In the cafe pentest: 77% ignored it, 5% clicked without entering data, and 18% entered corporate credentials.',
          aRu: '4 стадии: (1) сбор информации о цели, (2) подготовка сценария и средств, (3) установление контакта и доверия, (4) достижение цели. Два базовых чувства — страх и доверие (fear and trust). В кейсе «Кафе»: 77% проигнорировали, 5% перешли без ввода данных, 18% ввели свои учётные данные.'
        },
        {
          qEn: 'Distinguish "traffic apple" (baiting), "hoax", "intimidation", and "vishing" using the exact exam/lecture scenarios.',
          qRu: 'Разграничьте понятия «дорожное яблоко» (traffic apple), мистификация (hoax), запугивание (intimidation) и вишинг (vishing) по сценариям лекций и экзамена.',
          aEn: 'Traffic apple = planting malware-infected USB drives; Hoax = fake alert email ("password expires in 5 minutes"); Intimidation = sternly threatening that an executive will hold a secretary responsible for a failed presentation; Vishing = voice phishing over the phone (e.g., posing as IT security).',
          aRu: '«Дорожное яблоко» = подброшенная флешка с вирусом; Hoax = ложная тревога («пароль истекает через 5 минут»); Intimidation = угроза ответственностью («директор спросит с вас за провал»); Vishing = голосовой фишинг по телефону.'
        },
        {
          qEn: 'How did the Aisuru botnet achieve 31.4 Tbps in December 2025, why are IoT/embedded devices so vulnerable, and which industrial sector led incidents in Q1 2024 and Q1 2025?',
          qRu: 'Как ботнет Aisuru достиг 31,4 Тбит/с в декабре 2025 г., почему IoT и встроенные системы столь уязвимы и какая отрасль лидировала по инцидентам в Q1 2024 и Q1 2025?',
          aEn: 'Aisuru compromised hundreds of thousands of routers, cameras, and TV boxes (often with default admin/admin passwords, no firmware patches, and 24/7 connectivity), surging DDoS peaks +700% from 3.8 Tbps to 31.4 Tbps. Embedded/ICS systems suffer poor authentication and cannot be easily upgraded/patched. Manufacturing led both Q1 2024 (64.5%) and Q1 2025 (52.5%).',
          aRu: 'Aisuru объединил сотни тысяч взломанных роутеров, камер и ТВ-приставок (заводские пароли, отсутствие патчей, работа 24/7), подняв пик DDoS на +700% до 31,4 Тбит/с. Встроенные/промышленные устройства имеют слабую аутентификацию и не патчатся. Лидер по инцидентам — производство (Manufacturing: 64,5% в Q1 2024 и 52,5% в Q1 2025).'
        },
        {
          qEn: 'Explain zero-day vs. n-day vulnerabilities, the deadliest window in the patch lifecycle, and what happened in ClickFix and XZ Utils (CVE-2024-3094).',
          qRu: 'Объясните разницу между zero-day и n-day уязвимостями, самое опасное окно жизненного цикла патча, а также суть ClickFix и XZ Utils (CVE-2024-3094).',
          aEn: 'A zero-day flaw is unknown to the vendor and unpatched; once patched it becomes an n-day. The deadliest window is between vendor patch release (step 3) and user installation (step 4). ClickFix uses a fake "I\'m not a robot" prompt tricking users into pressing Win+R, Ctrl+V, Enter to run Lumma stealer; XZ Utils was a 2-year supply-chain backdoor in Linux compression spotted via a 0.5-second login delay.',
          aRu: 'Zero-day — уязвимость, о которой разработчик ещё не знает и патча нет; после выхода патча она становится n-day. Самое опасное окно — между выходом патча (шаг 3) и его установкой пользователем (шаг 4). ClickFix под видом капчи заставляет нажать Win+R, Ctrl+V, Enter и запустить стилер Lumma; XZ Utils — 2-летняя атака на цепочку поставок Linux, выявленная из-за задержки входа на 0,5 с.'
        },
        {
          qEn: 'Why do GIS and IoE technologies increase demand for cybersecurity specialists, and what three points does HR emphasize to attract students to the field?',
          qRu: 'Почему технологии ГИС и IoE повышают спрос на специалистов по кибербезопасности и какие три преимущества подчёркивает HR при привлечении студентов?',
          aEn: 'GIS and IoE create huge data stores containing sensitive information and personal information. HR emphasizes three career traits: (1) high-demand field, (2) service to the public, and (3) high earning potential.',
          aRu: 'ГИС и IoE накапливают огромные массивы чувствительной и персональной информации. HR подчёркивает три фактора: высокий спрос на профессию, служение обществу и высокий потенциальный доход.'
        }
      ]
    },
    // =========================================================================
    // M02: Securing Networks
    // =========================================================================
    {
      id: 'm02',
      part: 'part1',
      code: 'M02',
      lectures: ['L05'],
      titleEn: 'Securing Networks',
      titleRu: 'Обеспечение безопасности сетей',
      summaryEn: 'Complete architectural and operational guide to network security: office and enterprise network components (NIC, switch, router, firewall, DMZ, servers, endpoints), OSI 7-layer vs. TCP/IP 4-layer encapsulation and PDUs, MAC vs. IPv4 vs. IPv6 addressing (why Destination MAC points to the gateway router), CIDR subnetting with worked examples, Private RFC 1918 vs. Public IPs and NAT/PAT security benefits, essential TCP/UDP ports reference, ISO FCAPS network administration functions, SNMP platforms, CIS Control 7, Netwrix 5-step security methodology with monthly audits and TCP RESET active response, and Network Administrator vs. Network Engineer roles.',
      summaryRu: 'Исчерпывающее руководство по сетевой безопасности: компоненты корпоративной сети (NIC, коммутатор, маршрутизатор, файрвол, DMZ, серверы, конечные точки), модели OSI (7 уровней) и TCP/IP (4 уровня) с PDU и инкапсуляцией, адресация MAC, IPv4 и IPv6 (почему MAC получателя указывает на шлюз), расчёты подсетей CIDR на примерах, частные адреса RFC 1918 против публичных IP и роль NAT/PAT, справочник портов TCP/UDP, пять функций администрирования ISO FCAPS, платформы SNMP, методика Netwrix и CIS Control 7, ежемесячный аудит и активный сброс TCP RESET, а также сравнение сетевого администратора и сетевого инженера.',
      tags: ['network-anatomy', 'osi-model', 'tcp-ip', 'mac-vs-ip', 'subnetting', 'cidr', 'rfc-1918', 'nat-pat', 'ports', 'fcaps', 'snmp', 'cis-control-7', 'netwrix'],
      sections: [
        {
          id: 'm02-1',
          num: '2.1',
          titleEn: 'Office & Enterprise Network Components, Chokepoints & Design Criteria',
          titleRu: 'Компоненты офисной и корпоративной сети, линии обороны и критерии проектирования',
          en: '<p>Every enterprise or small-office/home-office (SOHO) network connects endpoints, servers, and security appliances into a single interdependent topology. Using the house analogy: the <strong>internet</strong> is the uncontrolled street outside; the <strong>router (default gateway)</strong> is the single front door where all external traffic enters and leaves; the <strong>firewall</strong> is the fence and lock; the <strong>switch</strong> forms the interior hallways; and the <strong>servers/endpoints</strong> are the rooms holding data.</p>' +
            '<ul>' +
            '<li><strong>Network Interface Card (NIC):</strong> Hardware adapter (wired Ethernet or wireless Wi-Fi) connecting a host to the medium; carries a burned-in 48-bit <strong>MAC address</strong> (though software can spoof it).</li>' +
            '<li><strong>Layer 2 Switch:</strong> Connects devices inside a LAN/broadcast domain, forwarding Ethernet frames using a dynamic <strong>CAM / MAC address table</strong>. Each switch port forms a separate <em>collision domain</em>, while VLANs divide a switch into separate logical <em>broadcast domains</em>.</li>' +
            '<li><strong>Router / Default Gateway:</strong> Operates at Layer 3 using IP routing tables to forward packets between distinct networks. Because all internet-bound and inbound traffic crosses the border router, it acts as a critical chokepoint for access control.</li>' +
            '<li><strong>Firewall &amp; DMZ:</strong> Enforces an access control policy between trusted internal networks and untrusted external networks—ranging from <em>stateless packet filters</em> (headers/ports only) to <em>stateful inspection</em> (tracks connection state) and <em>application-gateway / Next-Gen Firewalls (NGFW)</em>. Public-facing web/mail servers sit in an isolated <strong>Demilitarized Zone (DMZ)</strong> ("entry hall") so visitors cannot reach internal workstations.</li>' +
            '<li><strong>Servers &amp; Endpoints:</strong> Servers host databases, file shares, web apps, RADIUS, Syslog, and NTP; endpoints include desktops, laptops, smartphones (BYOD), printers, IP cameras, and IoT sensors.</li>' +
            '</ul>' +
            '<p><strong>Cisco Three Lines of Defense &amp; Design Criteria:</strong> Perimeter defense-in-depth places devices in strict sequence: <strong>1st Line = Edge Router</strong> → <strong>2nd Line = Firewall</strong> → <strong>3rd Line = Internal Router</strong>. Alongside cost and security, Lecture 6 (Midterm Drill) stresses three essential criteria when designing an office network: <strong>Scalability, Manageability, and Availability</strong>.</p>',
          ru: '<p>Офисная и корпоративная сеть объединяет конечные устройства, серверы и средства защиты в единую систему. В аналогии с домом <strong>интернет</strong> — это неконтролируемая улица, <strong>роутер (шлюз)</strong> — единственная входная дверь для всего внешнего трафика, <strong>файрвол</strong> — забор и замок, <strong>коммутатор</strong> — внутренние коридоры, а <strong>серверы и ПК</strong> — комнаты с данными.</p>' +
            '<ul>' +
            '<li><strong>Сетевая карта (NIC):</strong> адаптер (проводной или Wi-Fi), содержащий аппаратный 48-битный <strong>MAC-адрес</strong> (который, однако, можно программно подменить).</li>' +
            '<li><strong>Коммутатор (Switch, L2):</strong> соединяет устройства внутри локальной сети и пересылает кадры по таблице MAC-адресов (CAM-таблица). Каждый порт — отдельный <em>домен коллизий</em>, а технологии <strong>VLAN</strong> разделяют один коммутатор на несколько логических <em>широковещательных доменов</em>.</li>' +
            '<li><strong>Маршрутизатор / Шлюз (Router, L3):</strong> передаёт пакеты между разными сетями по таблицам IP-маршрутизации. Пограничный роутер — единая точка входа, на которой удобно ставить фильтрацию.</li>' +
            '<li><strong>Межсетевой экран (Firewall) и DMZ:</strong> реализует политику доступа между внутренней и внешней сетями — от простой фильтрации заголовков (stateless) и отслеживания состояния сессий (stateful) до анализа приложений (NGFW). Публичные серверы выносят в <strong>DMZ</strong> («прихожую»), изолируя их от внутренней сети.</li>' +
            '<li><strong>Серверы и конечные устройства (Endpoints):</strong> серверы БД, файлов, почты, RADIUS, Syslog, NTP; клиентские устройства — ПК, ноутбуки, смартфоны (BYOD), принтеры, камеры и IoT.</li>' +
            '</ul>' +
            '<p><strong>Три линии обороны Cisco и критерии проектирования:</strong> в эшелонированной защите (defense-in-depth) <strong>1-я линия — пограничный маршрутизатор (Edge Router)</strong>, <strong>2-я линия — межсетевой экран (Firewall)</strong>, <strong>3-я линия — внутренний маршрутизатор (Internal Router)</strong>. Помимо цены и безопасности, проект сети обязан учитывать три критерия: <strong>масштабируемость (scalability), управляемость (manageability) и доступность (availability)</strong>.</p>',
          table: {
            captionEn: 'Enterprise Network Building Blocks & Security Roles',
            captionRu: 'Компоненты корпоративной сети и их роль в безопасности',
            headersEn: ['Component', 'OSI Layer', 'Primary Function', 'Key Security Risk / Control'],
            headersRu: ['Компонент', 'Уровень OSI', 'Основная функция', 'Ключевой риск / защита'],
            rows: [
              ['NIC (Network Interface Card)', 'L1 / L2', 'Physical medium access & burned-in MAC', 'MAC spoofing; port security / 802.1X NAC'],
              ['Switch', 'L2', 'Forwards Ethernet frames via MAC table', 'ARP poisoning, STP attacks, CAM flooding; VLANs & DAI'],
              ['Router / Default Gateway', 'L3', 'Routes IP packets across networks; single internet door', '1st/3rd line of defense; ACLs, anti-spoofing, NAT'],
              ['Firewall (Stateless / Stateful / NGFW)', 'L3–L7', 'Enforces perimeter & DMZ access policy', '2nd line of defense; blocks unsolicited inbound traffic'],
              ['Servers (DB, Web, Syslog, NTP)', 'L7', 'Hosts business apps, logs, auth & time', 'Hardening, patching, DMZ isolation, least privilege'],
              ['Endpoints (PC, BYOD, IoT)', 'L1–L7', 'User workstations, phones, cameras', 'Weakest link; EDR, MDM, guest VLAN isolation']
            ]
          },
          trap: {
            en: 'Exam Trap: Cisco Defense-in-Depth device order: 1st line = Edge router, 2nd line = Firewall, 3rd line = Internal router. Also remember VLANs provide logical segmentation by creating multiple BROADCAST domains on a single switch.',
            ru: 'Ловушка экзамена: порядок линий защиты Cisco: 1-я = пограничный роутер, 2-я = файрвол, 3-я = внутренний роутер. И запомните: VLAN создаёт несколько широковещательных доменов (broadcast domains) на одном коммутаторе.'
          }
        },
        {
          id: 'm02-2',
          num: '2.2',
          titleEn: 'OSI 7-Layer & TCP/IP 4-Layer Models: PDUs, Encapsulation & Decapsulation',
          titleRu: 'Модели OSI (7 уровней) и TCP/IP (4 уровня): PDU, инкапсуляция и декапсуляция',
          en: '<p>Network communication breaks large files into small chunks and wraps each chunk in successive protocol headers—like placing a letter inside nested envelopes. The <strong>7-layer OSI reference model</strong> maps cleanly onto the practical <strong>4-layer TCP/IP model</strong>:</p>' +
            '<ol>' +
            '<li><strong>Layer 7 — Application (TCP/IP Application):</strong> User-facing network services (HTTP/HTTPS, DNS, SMTP, IMAP, SSH, FTP, DHCP, SNMP). <em>PDU: Data.</em> Attacks: SQLi, XSS, HTTP/HTTPS flood, DNS spoofing.</li>' +
            '<li><strong>Layer 6 — Presentation (TCP/IP Application):</strong> Data formatting, compression, and encryption/decryption (TLS/SSL, JPEG, UTF-8).</li>' +
            '<li><strong>Layer 5 — Session (TCP/IP Application):</strong> Establishes, manages, and tears down dialog sessions between apps.</li>' +
            '<li><strong>Layer 4 — Transport (TCP/IP Transport):</strong> End-to-end process delivery via <strong>TCP/UDP ports</strong>, reliability, and flow control. <em>PDU: Segment (TCP) / Datagram (UDP).</em> Attacks: SYN flood, TCP Connection flood, UDP flood, port scanning.</li>' +
            '<li><strong>Layer 3 — Network (TCP/IP Internet):</strong> Logical global addressing (<strong>IPv4 / IPv6</strong>) and routing across networks, plus diagnostics (<strong>ICMP</strong>). <em>PDU: Packet.</em> Attacks: IP spoofing, Smurf, MITM routing manipulation.</li>' +
            '<li><strong>Layer 2 — Data Link (TCP/IP Network Access):</strong> Hop-to-hop physical-link delivery inside a LAN using <strong>MAC addresses</strong> (Ethernet, Wi-Fi 802.11, ARP, STP). <em>PDU: Frame (header + trailer/FCS).</em> Attacks: ARP poisoning, MAC spoofing, Evil Twin.</li>' +
            '<li><strong>Layer 1 — Physical (TCP/IP Network Access):</strong> Electrical signals, light pulses, or RF radio waves over copper UTP, fiber, or Wi-Fi. <em>PDU: Bits.</em> Attacks: wiretapping, RF jamming, rogue cables.</li>' +
            '</ol>' +
            '<p><strong>Encapsulation vs. Decapsulation:</strong> On the sending host, data moves <em>top-down (L7 → L1)</em>: each layer prepends its header (Application Data → Transport Header + Data [Segment] → IP Header + Segment [Packet] → Ethernet Frame Header + Packet + FCS Trailer [Frame] → Physical Bits). On the receiving host, data moves <em>bottom-up (L1 → L7)</em>: each layer verifies and strips its corresponding header (<strong>decapsulation</strong>) until the original application payload reaches the listening process.</p>',
          ru: '<p>Данные передаются по сети не одним монолитным куском, а нарезаются на порции и оборачиваются в многослойные заголовки (как письмо в матрёшке из конвертов). Теоретическая <strong>7-уровневая модель OSI</strong> напрямую соотносится с практической <strong>4-уровневой моделью TCP/IP</strong>:</p>' +
            '<ol>' +
            '<li><strong>Уровень 7 — Прикладной (Application в TCP/IP):</strong> сетевые службы приложений (HTTP/S, DNS, SMTP, SSH, DHCP, SNMP). <em>PDU: Данные (Data).</em> Атаки: SQLi, XSS, HTTP-флуд, DNS-спуфинг.</li>' +
            '<li><strong>Уровень 6 — Представления (Application в TCP/IP):</strong> кодировка, сжатие и шифрование (TLS/SSL).</li>' +
            '<li><strong>Уровень 5 — Сеансовый (Application в TCP/IP):</strong> открытие и поддержание диалога приложений.</li>' +
            '<li><strong>Уровень 4 — Транспортный (Transport в TCP/IP):</strong> доставка до конкретной программы через <strong>порты TCP/UDP</strong>, контроль надёжности. <em>PDU: Сегмент (TCP) / Дейтаграмма (UDP).</em> Атаки: SYN-флуд, Connection Flood, UDP-флуд.</li>' +
            '<li><strong>Уровень 3 — Сетевой (Internet в TCP/IP):</strong> глобальная IP-адресация (<strong>IPv4/IPv6</strong>), маршрутизация и диагностика (<strong>ICMP</strong>). <em>PDU: Пакет (Packet).</em> Атаки: IP-спуфинг, Smurf.</li>' +
            '<li><strong>Уровень 2 — Канальный (Network Access в TCP/IP):</strong> доставка внутри локального сегмента по <strong>MAC-адресам</strong> (Ethernet, Wi-Fi, ARP, STP). <em>PDU: Кадр (Frame с заголовком и контрольной суммой FCS).</em> Атаки: ARP-отравление, подмена MAC.</li>' +
            '<li><strong>Уровень 1 — Физический (Network Access в TCP/IP):</strong> передача бит по кабелю, оптике или радиоканалу. <em>PDU: Биты (Bits).</em> Атаки: физическая прослушка, глушение сигнала.</li>' +
            '</ol>' +
            '<p><strong>Инкапсуляция и декапсуляция:</strong> у отправителя данные идут <em>сверху вниз (L7 → L1)</em>, и каждый уровень добавляет свой заголовок (Данные → Сегмент → Пакет → Кадр → Биты). У получателя происходит <em>декапсуляция (L1 → L7)</em>: каждый уровень снимает свой заголовок и передаёт содержимое выше, пока оно не попадёт в нужное приложение.</p>',
          table: {
            captionEn: 'OSI vs. TCP/IP Layers, PDUs, Addressing & Security Mapping',
            captionRu: 'Модели OSI и TCP/IP: единицы данных (PDU), адресация и атаки',
            headersEn: ['OSI Layer', 'TCP/IP Layer', 'PDU', 'Identifier / Address', 'Key Protocols & Threats'],
            headersRu: ['Уровень OSI', 'Уровень TCP/IP', 'PDU', 'Адрес / Идентификатор', 'Протоколы и угрозы'],
            rows: [
              ['7. Application / 6. Pres. / 5. Sess.', 'Application', 'Data', 'Domain names, URLs, App IDs', 'HTTP/S, DNS, SMTP, SSH; SQLi, XSS, L7 Flood'],
              ['4. Transport', 'Transport', 'Segment (TCP) / Datagram (UDP)', 'Port Number (0–65535)', 'TCP, UDP; SYN Flood, Connection Flood, Port Scan'],
              ['3. Network', 'Internet', 'Packet', 'IPv4 (32-bit) / IPv6 (128-bit)', 'IP, ICMP, IPsec; IP Spoofing, Smurf, Hijacking'],
              ['2. Data Link', 'Network Access', 'Frame', 'MAC Address (48-bit)', 'Ethernet, 802.11, ARP, STP; ARP Poisoning, Evil Twin'],
              ['1. Physical', 'Network Access', 'Bits', 'Voltage, Light, Radio Frequency', 'UTP, Fiber, RF; Wiretapping, Jamming, Rogue tap']
            ]
          },
          hook: {
            en: 'Memory Hook for PDUs (top-down): "Don\'t Some People Fear Birthdays?" -> Data, Segment, Packet, Frame, Bits.',
            ru: 'Крючок для PDU (сверху вниз): Данные (L7–L5) → Сегмент (L4) → Пакет (L3) → Кадр (L2) → Биты (L1).'
          }
        },
        {
          id: 'm02-3',
          num: '2.3',
          titleEn: 'MAC vs. IPv4 vs. IPv6 Address Structures & Why Destination MAC ≠ Destination IP',
          titleRu: 'Структура MAC, IPv4 и IPv6 и почему MAC получателя не равен IP получателя',
          en: '<p>Networks require two distinct addressing systems because local delivery inside a room differs from global delivery across cities:</p>' +
            '<ul>' +
            '<li><strong>MAC Address (Layer 2 — 48 bits / 6 bytes):</strong> Written as 12 hexadecimal digits (e.g., <code>00:1A:2B:3C:4D:5E</code>). The first 24 bits form the <strong>OUI (Organizationally Unique Identifier)</strong> identifying the vendor; the last 24 bits identify the specific NIC. A MAC address works <em>only within the local broadcast domain (LAN)</em>—like an apartment/building entrance number.</li>' +
            '<li><strong>IPv4 Address (Layer 3 — 32 bits / 4 bytes):</strong> Written in dotted-decimal notation as four octets from 0 to 255 (e.g., <code>192.168.1.50</code>). Provides ~4.3 billion (<code>2^32</code>) total addresses—designed in the 1980s and now exhausted globally.</li>' +
            '<li><strong>IPv6 Address (Layer 3 — 128 bits / 16 bytes):</strong> Written as eight 16-bit hexadecimal groups separated by colons (e.g., <code>2001:0db8:85a3:0000:0000:8a2e:0370:7334</code>, compressed to <code>2001:db8:85a3::8a2e:370:7334</code>). Delivers ~<code>3.4 × 10^38</code> addresses (virtually unlimited), simplifies headers for faster routing, eliminates NAT requirements, and natively supports IPsec.</li>' +
            '</ul>' +
            '<p><strong>Crucial Lab &amp; Exam Concept — Why Destination MAC and Destination IP Point to Different Devices:</strong> Suppose your laptop sends an email or web request to a distant internet server. Your laptop knows the remote server\'s <strong>Destination IP</strong> (from DNS), but it <em>cannot</em> know the remote server\'s MAC address because Layer 2 broadcasts do not cross routers. Therefore, your laptop puts <strong>Destination MAC = Local Default Gateway (Router)</strong> and <strong>Destination IP = Remote Server</strong>. At each hop across the internet, routers strip the old Layer 2 frame, rewrite Source/Destination MACs for the next link, and keep the Source/Destination IPs untouched (unless NAT modifies them). Only if the target server sits inside your own local LAN do the Destination MAC and Destination IP belong to the same host.</p>',
          ru: '<p>Сети используют два разных уровня адресации — локальный (внутри «подъезда») и глобальный (по всему миру):</p>' +
            '<ul>' +
            '<li><strong>MAC-адрес (L2 — 48 бит / 6 байт):</strong> записывается как 12 шестнадцатеричных цифр (например, <code>00:1A:2B:3C:4D:5E</code>). Первые 24 бита — <strong>OUI</strong> (код производителя карты), вторые 24 бита — уникальный номер интерфейса. Работает <em>только в пределах одной локальной сети</em>.</li>' +
            '<li><strong>IPv4-адрес (L3 — 32 бита / 4 байта):</strong> четыре десятичных октета от 0 до 255 (например, <code>192.168.1.50</code>). Всего ~4,3 млрд адресов (<code>2^32</code>), разработанных в 1980-х и давно исчерпанных.</li>' +
            '<li><strong>IPv6-адрес (L3 — 128 бит / 16 байт):</strong> восемь 16-битных групп в hex (например, <code>2001:db8:85a3::8a2e:370:7334</code>). Даёт ~<code>3,4 × 10^38</code> адресов (практически бесконечно), упрощает заголовок, убирает необходимость в NAT и имеет встроенную поддержку IPsec.</li>' +
            '</ul>' +
            '<p><strong>Ключевой вопрос лабораторных работ: почему MAC получателя и IP получателя указывают на разные устройства?</strong> Когда ноутбук отправляет пакет на удалённый сервер в интернете, он знает <strong>IP-адрес сервера</strong> (из DNS), но не знает его MAC-адрес (кадры L2 не проходят через маршрутизаторы). Поэтому в заголовках кадра стоит <strong>MAC получателя = ваш локальный роутер (шлюз)</strong>, а <strong>IP получателя = далёкий сервер</strong>. На каждом промежуточном роутере L2-кадр переупаковывается под следующий участок пути, а L3 IP-адрес назначения остаётся прежним. MAC и IP указывали бы на одно устройство только в том случае, если бы сервер находился прямо в вашей домашней LAN.</p>',
          code: {
            label: 'Packet Header Addressing Across a Router Hop (Home PC -> Remote Server)',
            content:
              'PC (192.168.1.50, MAC AA:AA)  --->  Router LAN (192.168.1.1, MAC BB:BB)  --->  Server (93.184.216.34, MAC CC:CC)\n\n' +
              'Frame leaving PC toward Router:\n' +
              '  L2 Src MAC: AA:AA (PC)       | L2 Dst MAC: BB:BB (LOCAL ROUTER / GATEWAY)\n' +
              '  L3 Src IP:  192.168.1.50     | L3 Dst IP:  93.184.216.34 (REMOTE SERVER)\n' +
              '  L4 Src Port: 51432           | L4 Dst Port: 443 (HTTPS)'
          },
          hook: {
            en: 'Memory Hook: MAC = local courier (carries packet to your Router); IP = postal address (routes packet across the world to the Server).',
            ru: 'Крючок: MAC — курьер до двери подъезда (указывает на Роутер); IP — почтовый индекс назначения (указывает на далёкий Сервер).'
          }
        },
        {
          id: 'm02-4',
          num: '2.4',
          titleEn: 'IPv4 Subnetting, CIDR Notation & Security Segmentation Calculations',
          titleRu: 'Разбиение IPv4 на подсети (Subnetting), нотация CIDR и расчёты с примерами',
          en: '<p>Every IPv4 address consists of a <strong>network portion</strong> (identifying the subnet) and a <strong>host portion</strong> (identifying the specific device), separated by a <strong>subnet mask</strong> or <strong>CIDR prefix length</strong> (<code>/n</code>, where <code>n</code> is the count of contiguous <code>1</code> bits in the mask). Subnetting is fundamental to cybersecurity because breaking flat networks into smaller subnets (<strong>network segmentation</strong>) isolates guest Wi-Fi, IoT cameras, HR, and DMZ servers—limiting lateral movement during a breach.</p>' +
            '<p><strong>Core Subnetting Formulas:</strong></p>' +
            '<ul>' +
            '<li><strong>Total addresses in subnet:</strong> <code>2^(32 - n)</code></li>' +
            '<li><strong>Usable host addresses:</strong> <code>2^(32 - n) - 2</code> (subtract 1 for the <em>Network ID</em> [all host bits 0] and 1 for the <em>Broadcast address</em> [all host bits 1]).</li>' +
            '<li><strong>Block size (step) in the interesting octet:</strong> <code>256 - mask_octet</code></li>' +
            '</ul>' +
            '<p><strong>Worked Example 1 — <code>192.168.10.0/26</code>:</strong> A <code>/26</code> mask has 26 network bits and <code>32 - 26 = 6</code> host bits. Mask = <code>255.255.255.192</code> (<code>128 + 64 = 192</code>). Block size = <code>256 - 192 = 64</code>. Usable hosts per subnet = <code>2^6 - 2 = 62</code>. Therefore, the four <code>/26</code> subnets inside <code>192.168.10.0/24</code> are: <code>.0–.63</code> (usable <code>.1–.62</code>, broadcast <code>.63</code>), <code>.64–.127</code>, <code>.128–.191</code>, and <code>.192–.255</code>.</p>' +
            '<p><strong>Worked Example 2 — Point-to-Point Link <code>10.0.0.0/30</code>:</strong> <code>32 - 30 = 2</code> host bits → Mask <code>255.255.255.252</code> → Usable hosts = <code>2^2 - 2 = 2</code> (<code>10.0.0.1</code> and <code>10.0.0.2</code>; network <code>.0</code>, broadcast <code>.3</code>)—ideal for two routers connected directly without wasting IPs or leaving spare slots for rogue devices.</p>',
          ru: '<p>Каждый адрес IPv4 состоит из <strong>сетевой части</strong> (номер подсети) и <strong>хостовой части</strong> (номер устройства), разделяемых <strong>маской подсети</strong> или префиксом <strong>CIDR</strong> (<code>/n</code> — число единиц в маске). Разбиение на подсети критично для безопасности: <strong>сегментация сети</strong> изолирует гостевой Wi-Fi, IoT-камеры, бухгалтерию и серверы DMZ, не давая вирусу или злоумышленнику свободно перемещаться по всей сети.</p>' +
            '<p><strong>Основные формулы расчёта подсетей:</strong></p>' +
            '<ul>' +
            '<li><strong>Всего адресов в подсети:</strong> <code>2^(32 - n)</code></li>' +
            '<li><strong>Доступных хостов (usable):</strong> <code>2^(32 - n) - 2</code> (вычитаются <em>адрес сети</em> — все биты хоста 0 — и <em>широковещательный адрес</em> — все биты хоста 1).</li>' +
            '<li><strong>Шаг (размер блока) в меняющемся октете:</strong> <code>256 - октет_маски</code></li>' +
            '</ul>' +
            '<p><strong>Пример 1 — <code>192.168.10.0/26</code>:</strong> 26 бит под сеть, <code>32 - 26 = 6</code> бит под хосты. Маска = <code>255.255.255.192</code>. Шаг = <code>256 - 192 = 64</code>. Полезных хостов = <code>2^6 - 2 = 62</code>. Четыре подсети внутри <code>/24</code>: <code>.0–.63</code> (хосты <code>.1–.62</code>, broadcast <code>.63</code>), <code>.64–.127</code>, <code>.128–.191</code>, <code>.192–.255</code>.</p>' +
            '<p><strong>Пример 2 — межофисный канал <code>10.0.0.0/30</code>:</strong> <code>32 - 30 = 2</code> бита → маска <code>255.255.255.252</code> → ровно <code>2^2 - 2 = 2</code> хоста (<code>10.0.0.1</code> и <code>10.0.0.2</code>), что исключает подключение лишних устройств в линк.</p>',
          table: {
            captionEn: 'Quick CIDR Subnetting Cheat Sheet',
            captionRu: 'Шпаргалка по маскам CIDR и числу хостов',
            headersEn: ['CIDR', 'Subnet Mask', 'Host Bits', 'Block Size', 'Usable Hosts'],
            headersRu: ['CIDR', 'Маска подсети', 'Бит хоста', 'Шаг блока', 'Рабочих хостов'],
            rows: [
              ['/24', '255.255.255.0', '8', '256 (next 3rd octet)', '254'],
              ['/25', '255.255.255.128', '7', '128', '126'],
              ['/26', '255.255.255.192', '6', '64', '62'],
              ['/27', '255.255.255.224', '5', '32', '30'],
              ['/28', '255.255.255.240', '4', '16', '14'],
              ['/29', '255.255.255.248', '3', '8', '6'],
              ['/30', '255.255.255.252', '2', '4', '2']
            ]
          },
          code: {
            label: 'Worked Subnet Calculation: Find Network, Host Range & Broadcast for 172.16.45.130/27',
            content:
              '1. /27 mask = 255.255.255.224   ->   Block size = 256 - 224 = 32\n' +
              '2. Multiples of 32: 0, 32, 64, 96, 128, 160, 192, 224\n' +
              '3. 130 falls between 128 and 160:\n' +
              '   - Network Address:   172.16.45.128\n' +
              '   - First Usable Host: 172.16.45.129\n' +
              '   - Last Usable Host:  172.16.45.158\n' +
              '   - Broadcast Address: 172.16.45.159  (30 usable hosts total)'
          }
        },
        {
          id: 'm02-5',
          num: '2.5',
          titleEn: 'Private (RFC 1918) vs. Public IPv4 Addresses, NAT/PAT & Security Benefits',
          titleRu: 'Частные (RFC 1918) и публичные IPv4-адреса, NAT/PAT и их роль в защите',
          en: '<p>To survive IPv4 address exhaustion and isolate internal topologies, <strong>RFC 1918</strong> reserves three private address blocks that are <em>non-routable on the public internet</em> (border ISPs drop them). Alongside RFC 1918 sit <strong>Loopback</strong> (<code>127.0.0.0/8</code>, e.g., <code>127.0.0.1</code> for local host testing) and <strong>APIPA / Link-Local</strong> (<code>169.254.0.0/16</code>, auto-assigned when a DHCP server is unreachable).</p>' +
            '<p>Because private IPs cannot traverse the internet directly, border routers/firewalls perform <strong>Network Address Translation (NAT)</strong>:</p>' +
            '<ul>' +
            '<li><strong>Static NAT (1-to-1):</strong> Maps one fixed private IP to one fixed public IP (commonly used for DMZ servers reachable from outside).</li>' +
            '<li><strong>Dynamic NAT (Pool):</strong> Maps internal private IPs dynamically to a pool of available public IPs.</li>' +
            '<li><strong>PAT / NAT Overload (Many-to-One):</strong> Maps thousands of internal private IPs onto a <em>single public IP address</em> by tracking unique source <strong>TCP/UDP port numbers</strong> in a NAT translation table.</li>' +
            '</ul>' +
            '<p><strong>Security Benefit &amp; Crucial Limitation of NAT (L05 Slide 9):</strong> KBTU Lecture 5 explicitly lists <em>"Use Network Address Translation (NAT)"</em> as a core defense. NAT hides internal private IP layout from external attackers and drops unsolicited inbound packets that lack an active entry in the NAT translation table. <strong>However, NAT is NOT a substitute for a stateful firewall or NGFW:</strong> it does not inspect malicious payloads, block malware downloads, or stop outbound C&amp;C connections.</p>',
          ru: '<p>Чтобы преодолеть нехватку IPv4 и скрыть внутреннюю архитектуру, стандарт <strong>RFC 1918</strong> выделил три диапазона <strong>частных («серых») адресов</strong>, которые не маршрутизируются в публичном интернете. Также важны адреса <strong>Loopback</strong> (<code>127.0.0.0/8</code> для самопроверки хоста) и <strong>APIPA</strong> (<code>169.254.0.0/16</code> — назначается Windows/ОС автоматически, если DHCP-сервер не отвечает).</p>' +
            '<p>Чтобы компьютеры с частными адресами выходили в интернет, пограничный роутер выполняет <strong>NAT (трансляцию сетевых адресов)</strong>:</p>' +
            '<ul>' +
            '<li><strong>Static NAT (1 к 1):</strong> жёсткое соответствие одного внутреннего IP одному публичному (например, для сервера в DMZ).</li>' +
            '<li><strong>Dynamic NAT:</strong> выделение внешнего адреса из пула.</li>' +
            '<li><strong>PAT / NAT Overload (многие к одному):</strong> тысячи офисных ПК выходят в интернет через <em>один внешний IP</em>, а роутер различает сессии по уникальным <strong>портам TCP/UDP</strong> в таблице трансляций.</li>' +
            '</ul>' +
            '<p><strong>Польза для безопасности и ограничения NAT (лекция 5, слайд 9):</strong> NAT входит в базовый список мер защиты сети, так как скрывает внутреннюю структуру адресов и отсекает случайный входящий трафик без записи в таблице NAT. Но <strong>NAT не заменяет межсетевой экран</strong>: он не проверяет содержимое пакетов и не останавливает вредоносное ПО или исходящие C&amp;C-соединения.</p>',
          table: {
            captionEn: 'Special IPv4 Address Ranges (RFC 1918 & Reserved)',
            captionRu: 'Частные (RFC 1918) и служебные диапазоны IPv4',
            headersEn: ['Block Name', 'CIDR Range', 'IP Address Span', 'Purpose'],
            headersRu: ['Название', 'Диапазон CIDR', 'Диапазон IP', 'Назначение'],
            rows: [
              ['Class A Private (RFC 1918)', '10.0.0.0/8', '10.0.0.0 – 10.255.255.255', 'Large enterprise internal networks (~16.7M IPs)'],
              ['Class B Private (RFC 1918)', '172.16.0.0/12', '172.16.0.0 – 172.31.255.255', 'Medium enterprise / campus networks (~1M IPs)'],
              ['Class C Private (RFC 1918)', '192.168.0.0/16', '192.168.0.0 – 192.168.255.255', 'SOHO, home routers, small offices (65,536 IPs)'],
              ['APIPA / Link-Local', '169.254.0.0/16', '169.254.0.0 – 169.254.255.255', 'Auto-assigned when DHCP fails'],
              ['Loopback', '127.0.0.0/8', '127.0.0.1 (localhost)', 'Local host TCP/IP stack testing']
            ]
          },
          trap: {
            en: 'Exam Trap: Watch the Class B RFC 1918 boundary! It is 172.16.0.0/12 (172.16.x.x through 172.31.x.x)—NOT 172.16.0.0/16 and NOT 172.32.0.0. Also, 169.254.x.x indicates a failed DHCP lease (APIPA).',
            ru: 'Ловушка экзамена: частный диапазон класса B — именно 172.16.0.0/12 (от 172.16.0.0 до 172.31.255.255), а не /16! А адрес вида 169.254.x.x означает сбой получения адреса по DHCP (APIPA).'
          }
        },
        {
          id: 'm02-6',
          num: '2.6',
          titleEn: 'Essential Ports & Protocols Reference (TCP vs. UDP)',
          titleRu: 'Справочник ключевых портов и протоколов (TCP и UDP)',
          en: '<p>Ports (16-bit numbers from <code>0</code> to <code>65535</code>) identify which application process on a host should receive incoming Transport-layer segments: <strong>Well-Known Ports (0–1023)</strong>, <strong>Registered Ports (1024–49151)</strong>, and <strong>Dynamic/Ephemeral Ports (49152–65535)</strong>. Hardening a host or configuring ACLs and firewalls requires knowing which ports are encrypted vs. cleartext and which protocols rely on TCP vs. UDP.</p>' +
            '<p><strong>High-Risk Cleartext vs. Encrypted Replacements:</strong> Never expose cleartext administration or file protocols—replace <strong>Telnet (23)</strong> with <strong>SSH (22)</strong>, <strong>HTTP (80)</strong> with <strong>HTTPS (443)</strong>, <strong>FTP (20/21)</strong> with <strong>SFTP (22)</strong> or FTPS, and <strong>SNMPv1/v2c (161/162)</strong> with authenticated/encrypted <strong>SNMPv3</strong>. Remember that <strong>IMAP (143)</strong> and <strong>SMTP (25)</strong> pose security risks because emails can deliver malware payloads directly to hosts (Cisco Exam Q119).</p>',
          ru: '<p>Порты (числа от <code>0</code> до <code>65535</code>) указывают конкретную программу-получателя внутри хоста: <strong>общеизвестные порты (0–1023)</strong>, <strong>зарегистрированные (1024–49151)</strong> и <strong>динамические/эфемерные (49152–65535)</strong>. Для настройки файрволов, ACL и укрепления (hardening) ОС необходимо знать транспортный протокол (TCP/UDP) и степень защищённости каждой службы.</p>' +
            '<p><strong>Открытые протоколы против шифрованных:</strong> при укреплении хостов открытые протоколы отключают и заменяют защищёнными — <strong>Telnet (23) → SSH (22)</strong> (причём вход под <code>root</code> по SSH отключают), <strong>HTTP (80) → HTTPS (443)</strong>, <strong>FTP (20/21) → SFTP (22)</strong>, <strong>SNMPv1/v2c → SNMPv3</strong>. Помните экзаменационный нюанс: почтовые протоколы вроде <strong>IMAP (143)</strong> опасны тем, что через письмо на хост может попасть вредоносное ПО.</p>',
          table: {
            captionEn: 'Must-Know Network Ports & Protocols for CSF Exams',
            captionRu: 'Обязательные порты и протоколы для экзаменов по кибербезопасности',
            headersEn: ['Port(s)', 'Transport', 'Protocol / Service', 'Security Note & Exam Clues'],
            headersRu: ['Порт(ы)', 'Транспорт', 'Протокол / Служба', 'Безопасность и подсказки'],
            rows: [
              ['20 / 21', 'TCP', 'FTP (Data / Control)', 'Cleartext credentials & files; prefer SFTP (22)'],
              ['22', 'TCP', 'SSH / SCP / SFTP', 'Encrypted remote shell & file transfer; disable root SSH login'],
              ['23', 'TCP', 'Telnet', 'Cleartext remote CLI; prime target to block via ACL/firewall'],
              ['25', 'TCP', 'SMTP', 'Email relay between servers (Linux port match = 25)'],
              ['53', 'UDP / TCP', 'DNS', 'UDP for standard queries; TCP for zone transfers & large DNSSEC'],
              ['67 / 68', 'UDP', 'DHCP (Server / Client)', 'Dynamic IP assignment (DORA); protect via DHCP Snooping'],
              ['69', 'UDP', 'TFTP', 'Unauthenticated trivial file transfer (firmware/configs)'],
              ['80 / 443', 'TCP', 'HTTP / HTTPS', 'Web traffic; 443 uses TLS/SSL & X.509 digital certificates'],
              ['110 / 143', 'TCP', 'POP3 / IMAP', 'Mail retrieval; IMAP email attachments can bring malware'],
              ['123', 'UDP', 'NTP', 'Time sync; vital for Syslog correlation & vulnerable to amplification'],
              ['161 / 162', 'UDP', 'SNMP / SNMP Trap', 'Network management platform backbone (L05); use SNMPv3'],
              ['445', 'TCP', 'SMB', 'Windows file sharing; major worm/ransomware vector (NotPetya)'],
              ['514', 'UDP', 'Syslog', 'Centralized log collection; prime attacker target to erase traces'],
              ['3389', 'TCP/UDP', 'RDP', 'Windows Remote Desktop; enforce VPN + MFA / NLA']
            ]
          },
          code: {
            label: 'Inspecting Open Ports & Listening Daemons (Windows & Linux)',
            content:
              '# Windows: show active connections, listening ports, and owning Process IDs (PIDs)\n' +
              'netstat -ano\n\n' +
              '# Linux: show listening TCP/UDP sockets with numeric ports and process names\n' +
              'ss -tulnp\n\n' +
              '# Cisco Exam Match (Q117 Linux server ports): SMTP = 25 | Telnet = 23 | DNS = 53 | HTTPS = 443'
          },
          trap: {
            en: 'Exam Trap: On Linux server port-matching (Q117), memorize SMTP = 25, Telnet = 23, DNS = 53, HTTPS = 443. For remote home access security (Q76), choose SSH (NOT Telnet and NOT SCP). For hardening (Q164), use SSH and disable root login over SSH.',
            ru: 'Ловушка экзамена: в вопросе на сопоставление портов Linux: SMTP = 25, Telnet = 23, DNS = 53, HTTPS = 443. Для безопасного удалённого доступа (вопрос 76) выбирайте SSH, а для укрепления устройства (вопрос 164) — SSH с запретом входа под root.'
          }
        },
        {
          id: 'm02-7',
          num: '2.7',
          titleEn: 'Network Administration Principles, ISO FCAPS Model & SNMP Platforms (L05)',
          titleRu: 'Принципы администрирования сети, модель ISO FCAPS и платформы SNMP (L05)',
          en: '<p>As KBTU Lecture 5 (Slides 2–7; titled Lecture 6 internally) emphasizes, network administration is a never-ending operational discipline because <em>no network operates forever without faults or threats</em>. Core ongoing duties cover five continuous streams: <strong>routing configuration and structure planning → configuring/reconfiguring protocols → evaluating and improving performance → troubleshooting → ensuring security and privacy</strong>. On a local network, this translates into IT auditing, LAN troubleshooting, device configuration, local routing optimization, onboarding new endpoints, organizing unauthorized-access defenses, and configuring internet/resource access.</p>' +
            '<p><strong>International ISO Standards — Five Core Network Administration Functions (FCAPS):</strong></p>' +
            '<ol>' +
            '<li><strong>Failure (Fault) Management:</strong> Finding, accurately identifying, isolating, and correcting all hardware, link, and protocol failures across the network.</li>' +
            '<li><strong>Configuration Management:</strong> Tracking and managing configurations of all system components, including physical location, network addresses, and network operating systems.</li>' +
            '<li><strong>Network Accounting (Accounting Management):</strong> Registering and maintaining ongoing control over network resources and connected devices.</li>' +
            '<li><strong>Performance Management:</strong> Collecting statistical telemetry over specified periods to minimize resource and energy consumption and plan future capacity.</li>' +
            '<li><strong>Security Management:</strong> Controlling access and preserving the integrity and confidentiality of all network data.</li>' +
            '</ol>' +
            '<p><strong>System Administrator\'s 13 Operational Duties (L05 Slide 5) &amp; Management Tools:</strong> Checking database operability, ensuring smooth LAN operation, protecting data/integrity, blocking illegal access, adjusting user access rights, informing users, optimal scripting/programming to maximize network tools, maintaining network logs, user training, software inventory control, overseeing LAN upgrades, developing access rights, and halting illegal software modifications. Administrators coordinate corporate networks, OSes, and user groups through a centralized <strong>Network Management Platform</strong> (consoles usually built on <strong>SNMP — Simple Network Management Protocol</strong>) that monitors <em>device operation &amp; cable status, business procedures, and other network metrics</em>—complemented by <strong>NetFlow</strong> (traffic volume/routing &amp; bottlenecks), <strong>Port Mirroring / SPAN</strong> (copying traffic to an analyzer), <strong>Syslog</strong> (centralized event logs), and <strong>NTP</strong> (time sync for accurate timelines).</p>',
          ru: '<p>Согласно лекции 5 КБТУ (слайды 2–7), администрирование сети — непрерывный процесс, поскольку ни одна сеть не работает вечно без сбоев. Работа включает пять направлений: <strong>настройка маршрутизации и топологии → настройка и перенастройка протоколов → оценка и улучшение производительности → поиск и устранение неисправностей → обеспечение безопасности и конфиденциальности</strong> (а также ИТ-аудит локальной сети, подключение новых ПК и настройку доступа к интернету).</p>' +
            '<p><strong>Пять базовых функций администрирования сети по международным стандартам ISO (акроним FCAPS):</strong></p>' +
            '<ol>' +
            '<li><strong>Failure (Fault) Management — управление сбоями:</strong> поиск, точная диагностика и исправление всех отказов и неисправностей в сети.</li>' +
            '<li><strong>Configuration Management — управление конфигурациями:</strong> учёт и настройка компонентов, их расположения, сетевых адресов и сетевых ОС.</li>' +
            '<li><strong>Network Accounting — учёт ресурсов:</strong> регистрация и контроль используемых в сети устройств и ресурсов.</li>' +
            '<li><strong>Performance Management — управление производительностью:</strong> сбор статистики за период для экономии ресурсов и энергии и планирования будущих мощностей.</li>' +
            '<li><strong>Security Management — управление безопасностью:</strong> контроль доступа и сохранение целостности всех данных.</li>' +
            '</ol>' +
            '<p><strong>Инструменты мониторинга и контроля:</strong> системный администратор опирается на <strong>платформу управления сетью (Network Management Platform)</strong> с консолями на базе протокола <strong>SNMP</strong> (контроль работы устройств и состояния кабелей, бизнес-процедур и прочих аспектов сети). В связке с ним работают: <strong>NetFlow</strong> (учёт объёмов, маршрутов и часов пик), <strong>зеркалирование портов (Port Mirroring)</strong> (копия трафика на анализатор), <strong>Syslog</strong> (централизованный сбор журналов) и <strong>NTP</strong> (единое время для хронологии инцидентов).</p>',
          table: {
            captionEn: 'ISO FCAPS Model & Essential Network Telemetry Protocols',
            captionRu: 'Модель ISO FCAPS и служебные протоколы управления сетью',
            headersEn: ['FCAPS / Tool', 'Full Name / Category', 'Core Function in Enterprise Network'],
            headersRu: ['FCAPS / Инструмент', 'Расшифровка / Класс', 'Назначение в корпоративной сети'],
            rows: [
              ['F — Failure', 'Fault / Failure Management', 'Find, identify, and fix hardware/link/protocol failures'],
              ['C — Configuration', 'Configuration Management', 'Manage device locations, IPs, network OS, and config state'],
              ['A — Accounting', 'Network Accounting', 'Register and control devices and network resources used'],
              ['P — Performance', 'Performance Management', 'Track statistics over time; cut energy/resource waste; plan growth'],
              ['S — Security', 'Security Management', 'Enforce access rights and preserve integrity of all data'],
              ['SNMP', 'Simple Network Management Protocol', 'Backbone of network management platforms (device & cable status)'],
              ['NetFlow / SPAN / Syslog / NTP', 'Telemetry & Logging', 'Peak usage & routing / Packet mirror / Central logs / Time sync']
            ]
          },
          trap: {
            en: 'Exam Trap: Midterm Drill Q60 & Q61: Network management platforms are built on SNMP (NOT SMTP, RADIUS, or LDAP). And "Marketing management" is NOT one of the 5 ISO core network administration functions (only FCAPS: Failure, Configuration, Accounting, Performance, Security).',
            ru: 'Ловушка экзамена: платформы управления сетью строятся на протоколе SNMP. К 5 функциям администрирования по стандартам ISO (FCAPS) НЕ относится посторонний вариант вроде Marketing management.'
          }
        },
        {
          id: 'm02-8',
          num: '2.8',
          titleEn: '5-Step Network Security Methodology, CIS Control 7, TCP RESET & Monthly Audits (L05)',
          titleRu: 'Пять шагов защиты сети, CIS Control 7, активный TCP RESET и ежемесячный аудит (L05)',
          en: '<p>KBTU Lecture 5 (Slides 8–12) details the <strong>5-Step Operational Framework (Netwrix / CIS)</strong> for securing enterprise networks:</p>' +
            '<ol>' +
            '<li><strong>Step 1 — Know Your Network:</strong> Build and continuously maintain a complete asset inventory covering every physical, virtual, and remote device connecting to the infrastructure—user PCs, servers, network gear, non-computing and IoT devices—even those outside direct IT control.</li>' +
            '<li><strong>Step 2 — Identify and Remediate Vulnerabilities (CIS Control 7):</strong> Implement all <strong>7 CIS Control 7 safeguards</strong>: (1) establish/maintain a vulnerability management process, (2) establish/maintain a remediation process, (3) automated OS patch management, (4) automated application patch management, (5) automated vulnerability scans of internal enterprise assets, (6) automated vulnerability scans of externally exposed assets, and (7) remediate detected vulnerabilities.</li>' +
            '<li><strong>Step 3 — Strengthen Defenses &amp; Monitor for Threats:</strong> Layer 10 core controls: (1) <strong>NAT</strong>, (2) <strong>Firewalls</strong> (never disable host/personal firewalls!), (3) <strong>VPNs</strong>, (4) <strong>IDS</strong>, (5) centralized logging with immediate log analysis, (6) web domain whitelisting, (7) workstation internet proxy, (8) <strong>least-privilege</strong> enforcement, (9) <strong>network segmentation</strong>, and (10) a consistent, common time source (<strong>NTP</strong>).</li>' +
            '<li><strong>Step 4 — Automate Response to Network Attacks:</strong> Automate repetitive containment: block malicious IP addresses (noting attackers can spoof IPs), configure routers and firewalls to inject <strong><code>TCP RESET</code></strong> packets to forcibly sever malicious sessions, observe intruders over time, and reverse-engineer malware to uncover initial access vectors.</li>' +
            '<li><strong>Step 5 — Remember Network Security Is Iterative:</strong> Run regular risk assessments and penetration tests (mock invasions revealing attack paths); prioritize internet-facing and crown-jewel devices; and <strong>audit device configurations at least once a month</strong>. Automated file/config integrity tools like <strong>Netwrix Change Tracker</strong> detect real-time anomalies and eliminate blind spots across clouds, containers, VMs, and switches/firewalls from Cisco, Nortel, Juniper, Fortinet, and Checkpoint—catching the <strong>4 core device threats: Misconfigured devices, Unauthorized logons, VPN logons, and Scanning threats</strong>.</li>' +
            '</ol>',
          ru: '<p>В лекции 5 КБТУ (слайды 8–12) приведён пошаговый план защиты корпоративной сети (методология Netwrix и CIS Control 7):</p>' +
            '<ol>' +
            '<li><strong>Шаг 1 — Знайте свою сеть (Know your network):</strong> полная и актуальная инвентаризация всех физических, виртуальных и удалённых устройств (ПК, серверы, сетевое оборудование, IoT — даже неуправляемые).</li>' +
            '<li><strong>Шаг 2 — Выявляйте и устраняйте уязвимости (CIS Control 7):</strong> 7 обязательных мер: (1) процесс управления уязвимостями, (2) процесс их устранения, (3) автоустановка патчей ОС, (4) автоустановка патчей приложений, (5) автосканирование внутренних активов, (6) автосканирование внешних активов, (7) устранение найденных дыр.</li>' +
            '<li><strong>Шаг 3 — Усиливайте защиту и мониторинг (10 мер):</strong> используйте <strong>NAT</strong>, сетевые и персональные <strong>файрволы</strong> (не отключайте встроенный!), <strong>VPN</strong>, <strong>IDS</strong>, централизованный сбор и немедленный анализ логов, белые списки доменов, прокси-сервер для рабочих станций, принцип <strong>наименьших привилегий</strong>, <strong>сегментацию сети</strong> и единый источник времени (<strong>NTP</strong>).</li>' +
            '<li><strong>Шаг 4 — Автоматизируйте реагирование:</strong> автоблокировка атакующих IP (учитывая возможность IP-спуфинга), настройка маршрутизаторов и файрволов на отправку пакетов <strong><code>TCP RESET</code></strong> для принудительного разрыва сеансов атакующего, наблюдение за злоумышленником и реверс-инжиниринг вредоносного ПО для поиска точки входа.</li>' +
            '<li><strong>Шаг 5 — Непрерывный итеративный процесс:</strong> регулярная оценка рисков и пентесты; приоритетный аудит интернет-ориентированных и критичных устройств <strong>не реже одного раза в месяц</strong>. Системы контроля изменений вроде <strong>Netwrix Change Tracker</strong> отслеживают целостность конфигураций в реальном времени (облака, контейнеры, ВМ, Cisco, Juniper, Fortinet, Checkpoint, Nortel), закрывая <strong>4 главные угрозы сетевым устройствам: ошибки конфигурации, несанкционированные входы, входы через VPN и сканирование</strong>.</li>' +
            '</ol>',
          code: {
            label: 'CIS Control 7 (7 Steps) & L05 Active Mitigation Summary',
            content:
              'CIS Control 7 Safeguards:\n' +
              '  7.1 Establish VM process          7.2 Establish remediation process\n' +
              '  7.3 Automated OS patching         7.4 Automated application patching\n' +
              '  7.5 Internal automated scans      7.6 External automated scans\n' +
              '  7.7 Remediate detected vulnerabilities\n\n' +
              'L05 Active Defense & Audit Rule:\n' +
              '  - Disrupt active attacker sessions: Configure routers/firewalls -> TCP RESET packets\n' +
              '  - Minimum device configuration audit cadence: AT LEAST ONCE A MONTH\n' +
              '  - 4 Monitored Device Threats: Misconfigured devices | Unauthorized logons | VPN logons | Scanning threats'
          },
          trap: {
            en: 'Exam Trap: Midterm Drill Q62 asks: "How often does the lecture recommend auditing network devices, at minimum?" Answer: ONCE A MONTH (NOT once a year, once a quarter, or only after an incident). Also remember routers/firewalls target RESET TCP packets to disrupt attackers.',
            ru: 'Ловушка экзамена: минимально рекомендуемая частота аудита сетевых устройств в лекции 5 — ОДИН РАЗ В МЕСЯЦ (не раз в год и не раз в квартал). Для принудительного обрыва сеанса атакующего используют пакеты TCP RESET.'
          }
        },
        {
          id: 'm02-9',
          num: '2.9',
          titleEn: 'Network Administrator vs. Network Engineer, Redundancy & Zero Trust Architecture',
          titleRu: 'Сетевой администратор и сетевой инженер, резервирование и модель Zero Trust',
          en: '<p>While small teams often combine roles, KBTU Lecture 5 (Slides 13–15) establishes a crisp distinction between day-to-day operations and architectural engineering:</p>' +
            '<ul>' +
            '<li><strong>Network Administrator (Real-Time Operations &amp; Maintenance):</strong> Focuses on immediate, continuous operation: (1) manages and maintains the network in real time, (2) ensures security by blocking suspicious activity and mitigating breach risk, (3) implements hardware/software security programs, (4) manages on-site operational networking servers, (5) maintains network integrity and resilience to uphold SLAs, (6) tests the network to uncover and mitigate weaknesses, (7) monitors and tracks bandwidth/resource utilization, and (8) enforces utilization, authentication, and authorization policies.</li>' +
            '<li><strong>Network Engineer (Architecture, Design &amp; Lifecycle):</strong> Focuses on strategic planning and design: (1) designs network architecture and develops the entire network from business requirements, (2) plans and implements both wired and wireless networks, (3) broadly manages underlying network equipment, (4) strategically ensures desired network performance, (5) researches and integrates better technologies across the network lifecycle, and (6) oversees/collaborates with network administrators to resolve escalated issues.</li>' +
            '</ul>' +
            '<p><strong>Redundancy, Zero Trust &amp; Log Triage (KBTU Midterm Drill L06):</strong> Keeping a spare (third) switch sitting on a shelf ready for manual replacement is <strong>cold redundancy</strong> (whereas an active running failover unit is <strong>hot redundancy</strong>); importantly, <em>management—not the engineer—decides what level of downtime risk is acceptable</em>. Modern networks also replace the legacy <em>Trust / DMZ / Untrust</em> perimeter model with <strong>Zero Trust</strong> because VPNs, BYOD, branches, and cloud apps blur the perimeter: <strong>internal systems inside the perimeter are no longer automatically trusted</strong>, and users must re-authenticate continuously. During scheduled daily (non-emergency) log reviews, admins can focus on Syslog severity levels <strong>0, 1, and 2</strong> (Emergency, Alert, Critical) plus custom watch patterns.</p>',
          ru: '<p>Лекция 5 КБТУ (слайды 13–15) чётко разделяет операционную работу сетевого администратора и стратегическую работу сетевого инженера:</p>' +
            '<ul>' +
            '<li><strong>Сетевой администратор (повседневная эксплуатация):</strong> управляет сетью в реальном времени; блокирует подозрительную активность; внедряет программно-аппаратные средства защиты; обслуживает локальные серверы; поддерживает целостность и отказоустойчивость ради SLA; тестирует сеть на слабые места; отслеживает загрузку; применяет политики аутентификации и авторизации.</li>' +
            '<li><strong>Сетевой инженер (архитектура и жизненный цикл):</strong> проектирует архитектуру всей сети под требования компании; планирует и строит проводные и беспроводные сети; управляет базовой инфраструктурой; стратегически обеспечивает целевую производительность; исследует и внедряет новые технологии; руководит командой администраторов при сложных инцидентах.</li>' +
            '</ul>' +
            '<p><strong>Резервирование, Zero Trust и просмотр журналов (Midterm Drill):</strong> хранение запасного третьего коммутатора на полке на случай поломки — это <strong>холодное резервирование (cold redundancy)</strong> в отличие от работающего резерва (hot redundancy), причём допустимый риск определяет руководство, а не инженер. Старая периметровая модель (Trust/DMZ/Untrust) устарела из-за облаков, BYOD и VPN — концепция <strong>Zero Trust («нулевое доверие»)</strong> исходит из того, что <strong>внутренним системам внутри периметра больше нельзя доверять по умолчанию</strong>, а проверка подлинности требуется постоянно. При плановом ежедневном просмотре логов достаточно проверять критические уровни <strong>0, 1 и 2</strong>.</p>',
          table: {
            captionEn: 'Network Administrator vs. Network Engineer (L05) + Redundancy & Trust Models',
            captionRu: 'Сетевой администратор против сетевого инженера (L05) и модели надёжности',
            headersEn: ['Role / Concept', 'Primary Focus & Mechanism', 'Key Exam / Lecture Distinction'],
            headersRu: ['Роль / Концепция', 'Основной фокус и механизм', 'Ключевое отличие для экзамена'],
            rows: [
              ['Network Administrator', 'Real-time maintenance, log/utilization monitoring, auth policies', 'Tactical day-to-day operations & SLA upkeep'],
              ['Network Engineer', 'Network lifecycle, architecture design, wired/wireless rollout', 'Strategic design; oversees admins on escalations'],
              ['Cold vs. Hot Redundancy', 'Cold = spare hardware on shelf; Hot = live active standby', 'Management sets acceptable risk & budget'],
              ['Zero Trust Model', 'Never trust internal hosts automatically; re-authenticate', 'Replaces Trust/DMZ/Untrust blurred perimeter']
            ]
          },
          hook: {
            en: 'Memory Hook: Admin = Daily Driver (maintains & monitors in real time); Engineer = Architect (designs lifecycle & new tech). Spare switch on shelf = Cold redundancy; Daily non-emergency logs = Severity 0, 1, 2.',
            ru: 'Крючок: Админ = пилот на рейсе (управление в реальном времени); Инженер = авиаконструктор (архитектура и жизненный цикл). Запасной свитч на полке = холодный резерв; плановый просмотр логов = уровни 0, 1, 2.'
          }
        }
      ],
      quiz: [
        {
          qEn: 'Explain why a packet leaving your office PC for a distant web server has a Destination MAC address that belongs to a DIFFERENT device than its Destination IP address.',
          qRu: 'Объясните, почему у пакета, отправленного с офисного ПК на удалённый веб-сервер, MAC-адрес получателя и IP-адрес получателя указывают на разные устройства.',
          aEn: 'MAC addresses only work inside the local broadcast domain (LAN), and the PC does not know the remote server\'s MAC address. Therefore, the Destination MAC is set to the local router (default gateway), while the Destination IP is set to the remote web server.',
          aRu: 'MAC-адреса работают только внутри локальной сети (широковещательного домена), и ПК не знает MAC удалённого сервера. Поэтому MAC получателя — это ваш локальный роутер (шлюз), а IP получателя — адрес далёкого веб-сервера.'
        },
        {
          qEn: 'Given the subnet 192.168.10.0/26, determine its subnet mask, block size, number of usable host addresses, first/last usable host, and broadcast address.',
          qRu: 'Для подсети 192.168.10.0/26 определите маску подсети, шаг блока, число доступных хостов, первый/последний рабочий адрес и широковещательный адрес.',
          aEn: 'Subnet mask = 255.255.255.192; block size = 256 - 192 = 64; host bits = 32 - 26 = 6 -> usable hosts = 2^6 - 2 = 62; first usable = 192.168.10.1; last usable = 192.168.10.62; broadcast = 192.168.10.63.',
          aRu: 'Маска = 255.255.255.192; шаг блока = 256 - 192 = 64; битов хоста = 6 → полезных хостов = 2^6 - 2 = 62; первый хост = 192.168.10.1; последний = 192.168.10.62; broadcast = 192.168.10.63.'
        },
        {
          qEn: 'List all three RFC 1918 private IPv4 ranges, explain what 169.254.x.x means, and state both the security benefit and the limitation of NAT/PAT.',
          qRu: 'Назовите три частных диапазона RFC 1918, объясните смысл адреса 169.254.x.x и укажите пользу и ограничение NAT/PAT для безопасности.',
          aEn: 'RFC 1918 ranges: 10.0.0.0/8, 172.16.0.0/12 (172.16.0.0–172.31.255.255), and 192.168.0.0/16. 169.254.0.0/16 is APIPA (assigned when DHCP fails). NAT/PAT conserves IPv4 addresses and hides internal IPs while dropping unsolicited inbound traffic, but it does not inspect payloads and cannot replace a firewall.',
          aRu: 'RFC 1918: 10.0.0.0/8, 172.16.0.0/12 (172.16.0.0–172.31.255.255) и 192.168.0.0/16. 169.254.0.0/16 — APIPA (ошибка DHCP). NAT/PAT экономит IPv4 и скрывает внутренние адреса от прямых подключений извне, но не анализирует содержимое пакетов и не заменяет файрвол.'
        },
        {
          qEn: 'What does the ISO FCAPS acronym stand for, and which protocol usually underpins a Network Management Platform?',
          qRu: 'Как расшифровывается акроним ISO FCAPS и на каком протоколе обычно строится платформа управления сетью?',
          aEn: 'FCAPS = Failure (Fault) management, Configuration management, Accounting management, Performance management, and Security management. Network management platforms are typically built on SNMP (Simple Network Management Protocol).',
          aRu: 'FCAPS: управление сбоями (Failure/Fault), управление конфигурациями (Configuration), учёт ресурсов (Accounting), управление производительностью (Performance) и управление безопасностью (Security). Платформы управления сетью обычно строятся на протоколе SNMP.'
        },
        {
          qEn: 'According to Lecture 5, how often should network devices be audited at minimum, which TCP mechanism actively disrupts attacker connections, and what are the four monitored device security issues?',
          qRu: 'Как часто (минимум) в лекции 5 рекомендуется проводить аудит сетевых устройств, какие пакеты разрывают соединения атакующего и какие 4 угрозы угрожают сетевым устройствам?',
          aEn: 'Audit at least once a month (e.g., with Netwrix Change Tracker). Routers and firewalls are configured to send TCP RESET packets to terminate malicious connections. The 4 device security issues are: misconfigured devices, unauthorized logons, VPN logons, and scanning threats.',
          aRu: 'Минимум один раз в месяц (например, с помощью Netwrix Change Tracker). Для разрыва сессий атакующего отправляют пакеты TCP RESET. Четыре угрозы устройствам: ошибки конфигурации, несанкционированные входы, входы через VPN и сканирование.'
        },
        {
          qEn: 'Contrast the responsibilities of a Network Administrator versus a Network Engineer (L05), and explain Cold Redundancy vs. Zero Trust.',
          qRu: 'Сравните обязанности сетевого администратора и сетевого инженера (L05) и объясните разницу между холодным резервированием и Zero Trust.',
          aEn: 'A Network Administrator manages day-to-day real-time operations, monitoring, utilization, and security policy enforcement; a Network Engineer designs the network architecture, oversees the full lifecycle, and adopts new technologies. Cold redundancy means keeping a spare unit on a shelf (e.g., a third switch); Zero Trust assumes internal hosts inside the perimeter cannot be trusted automatically and requires continuous verification.',
          aRu: 'Сетевой администратор отвечает за ежедневную эксплуатацию, мониторинг и применение политик в реальном времени; сетевой инженер — за проектирование архитектуры, жизненный цикл и внедрение новых технологий. Холодное резервирование — хранение запасного устройства на полке; Zero Trust означает, что внутренним узлам внутри периметра нельзя доверять по умолчанию.'
        },
        {
          qEn: 'Match these common ports to their protocols and transport layers: 22, 23, 25, 53, 67/68, 123, 161, 443, 514.',
          qRu: 'Укажите протоколы и транспортный уровень (TCP/UDP) для портов: 22, 23, 25, 53, 67/68, 123, 161, 443, 514.',
          aEn: '22 = SSH/SFTP (TCP), 23 = Telnet (TCP), 25 = SMTP (TCP), 53 = DNS (UDP/TCP), 67/68 = DHCP (UDP), 123 = NTP (UDP), 161 = SNMP (UDP), 443 = HTTPS (TCP), 514 = Syslog (UDP).',
          aRu: '22 = SSH/SFTP (TCP), 23 = Telnet (TCP), 25 = SMTP (TCP), 53 = DNS (UDP/TCP), 67/68 = DHCP (UDP), 123 = NTP (UDP), 161 = SNMP (UDP), 443 = HTTPS (TCP), 514 = Syslog (UDP).'
        }
      ]
    },
    // =========================================================================
    // M03: Attacking the Foundation
    // =========================================================================
    {
      id: 'm03',
      part: 'part1',
      code: 'M03',
      lectures: ['L03', 'L07', 'L10'],
      titleEn: 'Attacking the Foundation',
      titleRu: 'Атаки на сетевой фундамент',
      summaryEn: 'Deep technical coverage of attacks against core networking and transport protocols: TCP vs. UDP mechanics and header fields, TCP 3-way handshake, all six control flags (SYN/ACK/FIN/RST/PSH/URG), 4-step graceful close, and session hijacking; ICMP Echo Flood, Smurf amplification/reflection, and firewall ICMP filtering; UDP Flood and DNS/NTP/SSDP amplification (10x–1,000x); SYN Flood (SYN cookies) vs. TCP Connection Flood (60s timeout); DNS spoofing/cache poisoning, tunneling, flood, domain shadowing, DGA, and double IP flux; DHCP DORA starvation and rogue DHCP MITM; ARP poisoning, Gratuitous ARP MITM, MAC spoofing, and STP switching threats; IP spoofing, TTL/fragmentation attacks, and 3-step traffic analysis for incident response.',
      summaryRu: 'Глубокий разбор атак на базовые сетевые и транспортные протоколы: механика и заголовки TCP и UDP, трёхэтапное рукопожатие TCP, все 6 флагов (SYN/ACK/FIN/RST/PSH/URG), 4-шаговое закрытие и захват сессии; ICMP-флуд, атака Smurf (усиление/отражение) и правила фильтрации ICMP; UDP-флуд и амплификация через DNS/NTP/SSDP (10×–1000×); SYN-флуд (SYN cookies) против TCP Connection Flood (таймаут 60 с); атаки на DNS (флуд, отравление кэша, туннелирование, domain shadowing, DGA, double IP flux); DHCP DORA голодание и ложный DHCP; ARP-отравление, Gratuitous ARP MITM, спуфинг MAC и угрозы коммутаторам (ARP/STP); IP-спуфинг, фрагментация/TTL и 3-этапный анализ трафика при расследовании.',
      tags: ['tcp-udp', 'tcp-flags', 'syn-flood', 'syn-cookies', 'connection-flood', 'icmp-smurf', 'udp-amplification', 'dns-tunneling', 'double-ip-flux', 'dhcp-dora', 'arp-spoofing', 'stp', 'ip-spoofing'],
      sections: [
        {
          id: 'm03-1',
          num: '3.1',
          titleEn: 'Transport Layer Mechanics (TCP vs. UDP) & OSI Layer Attack Taxonomy',
          titleRu: 'Механика транспортного уровня (TCP и UDP) и классификация атак по уровням OSI',
          en: '<p>Once a packet reaches a host\'s IP address, Layer 4 (Transport) uses port numbers to deliver data to the exact process—choosing between reliability (<strong>TCP</strong>) and speed (<strong>UDP</strong>):</p>' +
            '<ul>' +
            '<li><strong>TCP (Transmission Control Protocol):</strong> Operates like <em>registered mail</em>. Connection-oriented and stateful: establishes a session before sending data, tracks every byte with 32-bit <strong>Sequence</strong> and <strong>Acknowledgment</strong> numbers, regulates speed via <strong>Window Size</strong> (flow control), detects corruption with a 16-bit checksum, and automatically retransmits lost segments. Used by HTTP/HTTPS, SSH, SMTP, IMAP, and FTP.</li>' +
            '<li><strong>UDP (User Datagram Protocol):</strong> Operates like throwing a <em>postcard</em>. Connectionless and stateless with a tiny <strong>8-byte header</strong> (Source Port, Destination Port, Length, Checksum—compared to TCP\'s 20+ byte header). No handshake, no acknowledgments, and no retransmission. Ideal for live video, VoIP calls, gaming, and standard DNS lookups—where delaying a stream to resend one lost millisecond is worse than dropping it.</li>' +
            '</ul>' +
            '<p><strong>OSI-Layered DDoS Taxonomy (KBTU Lecture 3, Slide 5):</strong></p>' +
            '<ol>' +
            '<li><strong>L3–L4 Network / Volume-Based Attacks:</strong> Designed simply to clog the communication pipe using raw traffic volume (<strong>ICMP Flood, UDP Flood</strong>).</li>' +
            '<li><strong>L4 Transport Protocol Attacks:</strong> Attack the TCP protocol state machine itself to exhaust connection queues and state tables (<strong>SYN Flood, TCP Connection Flood</strong>).</li>' +
            '<li><strong>L7 Application-Layer Attacks:</strong> The most complex attacks, mimicking real browser workflows (<strong>HTTP/S Flood, SlowLoris, R.U.D.Y., FBS</strong>; covered in M04).</li>' +
            '</ol>' +
            '<p>Crucially, foundation attacks frequently exploit <em>standard RFC-compliant TCP/IP behavior</em> rather than software coding bugs—meaning patching the OS alone does not eliminate protocol-level abuse.</p>',
          ru: '<p>Когда пакет доставлен по IP-адресу до нужного компьютера, транспортный уровень (L4) направляет его в конкретную программу по номеру порта, выбирая один из двух протоколов:</p>' +
            '<ul>' +
            '<li><strong>TCP (Transmission Control Protocol):</strong> как <em>заказное письмо</em>. Протокол с установкой соединения: проверяет готовность получателя, нумерует байты (32-битные поля <strong>Sequence</strong> и <strong>Acknowledgment</strong>), регулирует скорость через <strong>Window Size</strong> и пересылает потерянные сегменты. Применяется для сайтов (HTTP/HTTPS), почты (SMTP/IMAP), SSH и передачи файлов.</li>' +
            '<li><strong>UDP (User Datagram Protocol):</strong> как <em>открытка</em>. Протокол без установки соединения с минимальным заголовком в <strong>8 байт</strong> (порт источника, порт назначения, длина, контрольная сумма; против минимум 20 байт у TCP). Без рукопожатия, подтверждений и повторов — идеален для видеозвонков, стриминга, игр и обычных DNS-запросов, где задержка хуже потери одного кадра.</li>' +
            '</ul>' +
            '<p><strong>Классификация сетевых атак по уровням OSI (лекция 3, слайд 5):</strong></p>' +
            '<ol>' +
            '<li><strong>L3–L4 Объёмные (Volume-based):</strong> цель — забить пропускную способность канала (<strong>ICMP-флуд, UDP-флуд</strong>).</li>' +
            '<li><strong>L4 Транспортные (атаки на сам протокол TCP):</strong> истощение очереди полуоткрытых сессий или таблицы соединений (<strong>SYN-флуд, TCP Connection Flood</strong>).</li>' +
            '<li><strong>L7 Прикладные:</strong> самые сложные атаки, имитирующие действия реального пользователя (<strong>HTTP/S-флуд, SlowLoris, FBS</strong>; см. M04).</li>' +
            '</ol>' +
            '<p>Важный принцип: атаки на сетевой фундамент часто используют <em>штатную работу стека TCP/IP по стандартам RFC</em>, а не уязвимости в коде программ.</p>',
          table: {
            captionEn: 'TCP vs. UDP Mechanics & Header Overhead',
            captionRu: 'Механика протоколов TCP и UDP и нагрузка заголовка',
            headersEn: ['Attribute', 'TCP', 'UDP'],
            headersRu: ['Параметр', 'TCP', 'UDP'],
            rows: [
              ['Header Size', '20 bytes minimum (up to 60 with options)', '8 bytes fixed'],
              ['Connection Model', 'Connection-oriented (3-way handshake)', 'Connectionless (stateless)'],
              ['Delivery Guarantee', 'Reliable (ACKs, sequence numbers, retransmits)', 'Best-effort (unreliable, unordered)'],
              ['Flow / Congestion Control', 'Yes (Sliding Window / Window Size)', 'None'],
              ['Analogy', 'Registered mail with signed receipt', 'Postcard dropped in a mailbox'],
              ['Primary Protocol Attacks', 'SYN Flood, Connection Flood, Session Hijack, RST inject', 'UDP Flood, DNS/NTP/SSDP Amplification']
            ]
          }
        },
        {
          id: 'm03-2',
          num: '3.2',
          titleEn: 'TCP Flags, 3-Way Handshake, 4-Step Graceful Close & Session Hijacking',
          titleRu: 'Флаги TCP, трёхэтапное рукопожатие, 4-шаговое закрытие и захват сессии',
          en: '<p>Every TCP segment carries <strong>six classic 1-bit control flags</strong> inside its header that govern session state transitions:</p>' +
            '<ul>' +
            '<li><strong><code>SYN</code> (Synchronize):</strong> Initiates a connection and synchronizes Initial Sequence Numbers (ISN).</li>' +
            '<li><strong><code>ACK</code> (Acknowledgment):</strong> Confirms receipt of prior bytes/flags (validates the Acknowledgment Number field).</li>' +
            '<li><strong><code>FIN</code> (Finish):</strong> Gracefully closes one direction of a TCP connection (no more data from sender).</li>' +
            '<li><strong><code>RST</code> (Reset):</strong> Abruptly tears down a connection due to error, closed port, or active firewall/IPS defense (L05).</li>' +
            '<li><strong><code>PSH</code> (Push):</strong> Instructs the receiver to pass buffered data immediately to the application without waiting for a full buffer.</li>' +
            '<li><strong><code>URG</code> (Urgent):</strong> Flags urgent out-of-band data pointed to by the Urgent Pointer field.</li>' +
            '</ul>' +
            '<p><strong>3-Way Handshake (Session Establishment):</strong> (1) Client sends <code>SYN</code> (Seq = <code>x</code>) → (2) Server allocates state and replies <code>SYN-ACK</code> (Seq = <code>y</code>, Ack = <code>x+1</code>) → (3) Client sends <code>ACK</code> (Seq = <code>x+1</code>, Ack = <code>y+1</code>). Both sides enter <code>ESTABLISHED</code>.</p>' +
            '<p><strong>4-Step Graceful Termination (Exam Q176 Sequence):</strong> Because TCP is full-duplex, each direction closes independently: (1) Host A sends <code>FIN</code> → (2) Server B replies <code>ACK</code> → (3) Server B sends its own <code>FIN</code> → (4) Host A replies <code>ACK</code>.</p>' +
            '<p><strong>TCP Session Hijacking &amp; Packet Forgery:</strong> After a user authenticates, an attacker does not need to crack the password if they can hijack the open session. On the network, an attacker spoofs one host\'s IP, sniffs or predicts the next TCP sequence number, and injects forged segments/ACKs to take over the session—or steals post-login session tokens/cookies (like an ATM thief waiting until you enter your PIN and then using your authenticated bank session). Sending crafted packets designed to resemble legitimate traffic is called <strong>packet forgery</strong>.</p>',
          ru: '<p>В заголовке каждого TCP-сегмента содержатся <strong>шесть базовых флагов управления</strong>, управляющих жизненным циклом соединения:</p>' +
            '<ul>' +
            '<li><strong><code>SYN</code> (Synchronize):</strong> запрос на установку соединения и синхронизацию начальных порядковых номеров (ISN).</li>' +
            '<li><strong><code>ACK</code> (Acknowledgment):</strong> подтверждение получения сегмента или флага.</li>' +
            '<li><strong><code>FIN</code> (Finish):</strong> штатное (вежливое) завершение передачи данных в одном направлении.</li>' +
            '<li><strong><code>RST</code> (Reset):</strong> немедленный принудительный обрыв соединения при ошибке или активном блокировании маршрутизатором/IPS (лекция 5).</li>' +
            '<li><strong><code>PSH</code> (Push):</strong> требование немедленно передать данные приложению без накопления в буфере.</li>' +
            '<li><strong><code>URG</code> (Urgent):</strong> указание на срочные данные (Urgent Pointer).</li>' +
            '</ul>' +
            '<p><strong>Трёхэтапное рукопожатие (установка сеанса):</strong> (1) клиент шлёт <code>SYN</code> (Seq = <code>x</code>) → (2) сервер отвечает <code>SYN-ACK</code> (Seq = <code>y</code>, Ack = <code>x+1</code>) → (3) клиент подтверждает <code>ACK</code> (Ack = <code>y+1</code>). Состояние становится <code>ESTABLISHED</code>.</p>' +
            '<p><strong>Штатное 4-шаговое завершение TCP (порядок из вопроса 176):</strong> так как канал дуплексный, каждая сторона закрывает свою половину отдельно: (1) Хост A шлёт <code>FIN</code> → (2) Сервер B отвечает <code>ACK</code> → (3) Сервер B шлёт <code>FIN</code> → (4) Хост A отвечает <code>ACK</code>.</p>' +
            '<p><strong>Захват сессии (Session Hijacking) и подделка пакетов (Packet Forgery):</strong> вместо взлома пароля атакующий перехватывает уже авторизованную сессию — подменяет IP, угадывает/подсматривает порядковый номер пакета (sequence number) и шлёт подтверждение от имени жертвы либо перехватывает сессионный билет/cookie. Отправка специально сконструированных пакетов, имитирующих легитимный обмен, называется <strong>подделкой пакетов (packet forgery)</strong>.</p>',
          code: {
            label: 'TCP 3-Way Handshake, 4-Step Graceful Close & Control Flags Reference',
            content:
              '=== 3-Way Handshake (Establish) ===\n' +
              '1. Host A  --- [SYN, Seq=100] ------------> Server B\n' +
              '2. Host A <--- [SYN+ACK, Seq=300, Ack=101] -- Server B\n' +
              '3. Host A  --- [ACK, Seq=101, Ack=301] ---> Server B   (State: ESTABLISHED)\n\n' +
              '=== 4-Step Normal Termination (Exam Q176) ===\n' +
              '1. Host A  --- [FIN] ---> Server B\n' +
              '2. Host A <--- [ACK] ---- Server B\n' +
              '3. Host A <--- [FIN] ---- Server B\n' +
              '4. Host A  --- [ACK] ---> Server B\n\n' +
              'Flags: SYN (sync) | ACK (confirm) | FIN (close) | RST (abort) | PSH (flush buffer) | URG (urgent)'
          },
          trap: {
            en: 'Exam Trap: On Exam Q176 (normal TCP termination after Host A receives a web page from Server B), the exact step order is: (1) A sends FIN -> (2) B sends ACK -> (3) B sends FIN -> (4) A sends ACK. Remember RST is abrupt reset, while FIN is graceful close.',
            ru: 'Ловушка экзамена: строгий порядок закрытия TCP в вопросе 176: (1) A шлёт FIN → (2) B отвечает ACK → (3) B шлёт FIN → (4) A отвечает ACK. Флаг RST — аварийный сброс, FIN — штатное завершение.'
          }
        },
        {
          id: 'm03-3',
          num: '3.3',
          titleEn: 'ICMP Mechanics, ICMP Echo Flood, Smurf Amplification & Perimeter Filtering',
          titleRu: 'Механика ICMP, ICMP-флуд, атака Smurf и фильтрация ICMP на периметре',
          en: '<p>The <strong>Internet Control Message Protocol (ICMP)</strong> operates at Layer 3 alongside IP to deliver diagnostic status and error reporting. Classic tools such as <strong><code>ping</code></strong> use ICMP directly (Cisco Exam Q74): the sender transmits an <code>ICMP Echo Request</code> (Type 8) and awaits an <code>ICMP Echo Reply</code> (Type 0). Other essential ICMP message types include <code>Destination Unreachable</code> (Type 3), <code>Source Quench</code> (Type 4—asking senders to slow down), <code>Redirect</code> (Type 5), and <code>Time Exceeded</code> (Type 11—used by <code>traceroute</code>).</p>' +
            '<p><strong>Two ICMP Volumetric Attacks (L03 Slide 6):</strong></p>' +
            '<ul>' +
            '<li><strong>Simple ICMP Flood:</strong> An attacker or botnet floods a victim with massive quantities of <code>ICMP Echo Requests</code> (often with spoofed source IPs). Generating replies consumes more victim CPU and outbound bandwidth than the tiny incoming requests.</li>' +
            '<li><strong>Smurf Attack (Amplification &amp; Reflection):</strong> The attacker crafts an <code>ICMP Echo Request</code> with the <strong>victim\'s IP spoofed as the source address</strong> and sends it to a network\'s <strong>subnet broadcast address</strong> (directed broadcast). Every active host on that network replies simultaneously with an <code>ICMP Echo Reply</code> aimed at the victim—turning one packet into dozens or hundreds of reflected replies.</li>' +
            '</ul>' +
            '<p><strong>Cisco Firewall ICMP Hygiene (Exam Questions Q161, Q209, Q231):</strong></p>' +
            '<ul>' +
            '<li><strong>Block inbound <code>ICMP Echo</code> (Echo Request):</strong> Prevents external attackers from mapping live internal hosts via ping sweeps or launching inbound ping floods.</li>' +
            '<li><strong>Permit inbound <code>ICMP Echo Reply</code>:</strong> Allows internal administrators to run outbound <code>ping</code> diagnostics and receive responses.</li>' +
            '<li><strong>Permit <code>ICMP Source Quench</code> inbound &amp; outbound (when required by Cisco ACL exam policy):</strong> Supports legacy congestion signaling during anti-spoofing/DoS ACL configurations (Q209).</li>' +
            '</ul>',
          ru: '<p>Протокол <strong>ICMP</strong> работает на сетевом уровне (L3) для диагностики и сообщений об ошибках. Именно ICMP использует утилита <strong><code>ping</code></strong> (вопрос 74): отправляется <code>ICMP Echo Request</code> (тип 8) и ожидается <code>ICMP Echo Reply</code> (тип 0). Другие важные типы: <code>Destination Unreachable</code> (тип 3), <code>Source Quench</code> (тип 4 — сигнал замедлить отправку), <code>Redirect</code> (тип 5) и <code>Time Exceeded</code> (тип 11 — основа <code>traceroute</code>).</p>' +
            '<p><strong>Две ICMP-атаки (лекция 3, слайд 6):</strong></p>' +
            '<ul>' +
            '<li><strong>Простой ICMP-флуд:</strong> ботнет засыпает жертву огромным числом эхо-запросов (часто с поддельным IP отправителя), расходуя её ресурсы на формирование ответов.</li>' +
            '<li><strong>Атака Smurf (усиление и отражение):</strong> злоумышленник ставит <strong>IP-адрес жертвы в поле отправителя</strong> и шлёт <code>ICMP Echo Request</code> на <strong>широковещательный (broadcast) адрес</strong> сети. Все узлы сети одновременно отправляют <code>ICMP Echo Reply</code> жертве, многократно усиливая удар.</li>' +
            '</ul>' +
            '<p><strong>Правила фильтрации ICMP на периметре (экзаменационные вопросы 161, 209, 231):</strong> на внешнем интерфейсе следует <strong>блокировать входящий <code>ICMP Echo</code></strong> (запрет пинга извне), но <strong>разрешать входящий <code>ICMP Echo Reply</code></strong> (чтобы админы могли диагностировать сеть исходящим <code>ping</code>); в задачах Cisco ACL на блокировку спуфинга/DoS также разрешают <code>Source Quench</code> на вход и выход.</p>',
          table: {
            captionEn: 'Key ICMP Message Types & Perimeter Security Policy',
            captionRu: 'Основные типы ICMP-сообщений и политика фильтрации',
            headersEn: ['ICMP Message', 'Type', 'Legitimate Purpose', 'Exam Firewall Policy / Attack Role'],
            headersRu: ['Сообщение ICMP', 'Тип', 'Штатная роль', 'Политика на входе / роль в атаке'],
            rows: [
              ['Echo Request (echo)', '8', 'Outbound ping reachability probe', 'BLOCK inbound (prevents ping sweeps & Smurf)'],
              ['Echo Reply (echo-reply)', '0', 'Response to outbound ping', 'PERMIT inbound for admin troubleshooting (Q161)'],
              ['Destination Unreachable', '3', 'Reports unreachable host/port', 'Triggered by UDP Floods to closed ports'],
              ['Source Quench', '4', 'Flow-control "slow down" signal', 'PERMIT inbound & outbound in Cisco DoS ACL Q209'],
              ['Time Exceeded', '11', 'TTL reached 0 (traceroute)', 'Permit for diagnostic path tracing']
            ]
          },
          trap: {
            en: 'Exam Trap: Smurf attack = "Amplification and reflection attack" (Q147). Inbound interface troubleshooting = allow "Echo reply" (Q161). Inbound ICMP to stop = "echo" (Q231). Anti-DoS ACL allow in+out = "source quench" (Q209). Which utility uses ICMP? = "ping" (Q74).',
            ru: 'Ловушка экзамена: Smurf = атака с усилением и отражением; на внешнем интерфейсе для диагностики разрешают Echo reply, блокируют входящий Echo, а в вопросе про ACL от спуфинга/DoS (Q209) разрешают Source quench.'
          }
        },
        {
          id: 'm03-4',
          num: '3.4',
          titleEn: 'UDP Flood & Reflection/Amplification Attacks (DNS, NTP, SSDP — 10× to 1,000×)',
          titleRu: 'UDP-флуд и атаки с отражением и усилением (DNS, NTP, SSDP — 10×–1000×)',
          en: '<p>In a <strong>UDP Flood</strong> (L3–L4), an attacker blasts huge volumes of UDP packets toward specific or random ports on a target host. Because UDP has no handshake or connection state, the victim must process every arriving datagram: if an application listens on that port, the payload is forwarded to it; if no service listens, the victim\'s OS must generate and send back an <code>ICMP Destination Unreachable (Port Unreachable)</code> message—quickly exhausting CPU and bandwidth.</p>' +
            '<p><strong>Three Core Characteristics of UDP Floods (L03 Slide 7):</strong></p>' +
            '<ol>' +
            '<li><strong>Does not exploit software vulnerabilities:</strong> Relies entirely on standard TCP/IP protocol stack behavior.</li>' +
            '<li><strong>Source Address Spoofing:</strong> Forging the source IP redirects the flood of ICMP error replies away from the attacker and hides their true origin.</li>' +
            '<li><strong>Amplification via Intermediary (10×–1,000×):</strong> By spoofing the <em>victim\'s IP as the source</em> and sending tiny requests to vulnerable stateless UDP intermediary servers, the attacker causes those servers to send responses <strong>10 to 1,000 times larger</strong> directly to the victim.</li>' +
            '</ol>' +
            '<p><strong>Common Reflection/Amplification Protocols:</strong></p>' +
            '<ul>' +
            '<li><strong>DNS Open Resolvers (UDP 53):</strong> Sending a small ~60-byte <code>ANY</code> or DNSSEC query yields a ~3,000+ byte response (~28×–54× amplification).</li>' +
            '<li><strong>NTP (UDP 123):</strong> Legacy <code>monlist</code> command returns the last 600 client IPs, yielding ~206×–556× amplification.</li>' +
            '<li><strong>SSDP (UDP 1900):</strong> UPnP discovery queries on home routers/printers/cameras reflect ~30× larger responses.</li>' +
            '<li><strong>Defenses:</strong> Deploy <strong>BCP 38 / uRPF (Unicast Reverse Path Forwarding)</strong> at ISPs to block spoofed source IPs at the source edge, disable recursive open DNS resolvers, disable NTP <code>monlist</code>, and block external UPnP/SSDP exposure.</li>' +
            '</ul>',
          ru: '<p>При <strong>UDP-флуде</strong> атакующий направляет огромный поток UDP-пакетов на конкретные или случайные порты жертвы. Поскольку в UDP нет рукопожатия, целевой узел вынужден обрабатывать каждый пакет: либо передавать данные приложению, либо формировать ответ <code>ICMP «порт недоступен» (Port Unreachable)</code>, что быстро истощает CPU и канал.</p>' +
            '<p><strong>Три ключевых свойства UDP-флуда (лекция 3, слайд 7):</strong></p>' +
            '<ol>' +
            '<li><strong>Не использует уязвимости ПО:</strong> это штатное поведение любого стека TCP/IP.</li>' +
            '<li><strong>Подмена адреса отправителя (Source Spoofing):</strong> скрывает злоумышленника и перенаправляет поток ответных ICMP-сообщений.</li>' +
            '<li><strong>Усиление через посредника (10×–1000×):</strong> отправляя крошечный запрос с поддельным IP жертвы на уязвимые промежуточные UDP-серверы, атакующий вызывает ответный поток в <strong>10–1000 раз больше</strong> исходного запроса.</li>' +
            '</ol>' +
            '<p><strong>Основные протоколы-усилители:</strong> <strong>открытые DNS-резолверы (UDP 53)</strong> (запросы <code>ANY</code>/DNSSEC дают усиление 28×–54×), <strong>NTP (UDP 123)</strong> с командой <code>monlist</code> (206×–556×), <strong>SSDP/UPnP (UDP 1900)</strong> на роутерах и камерах (~30×). <strong>Защита:</strong> фильтрация спуфинга на уровне провайдера (BCP 38 / uRPF), закрытие открытых DNS-резолверов и отключение <code>monlist</code> в NTP.</p>',
          table: {
            captionEn: 'UDP Reflection/Amplification Vectors & Mitigations',
            captionRu: 'Векторы UDP-отражения/амплификации и меры защиты',
            headersEn: ['Protocol (Port)', 'Abused Request', 'Amplification Factor', 'Primary Defense'],
            headersRu: ['Протокол (порт)', 'Запрос-триггер', 'Коэффициент усиления', 'Основная защита'],
            rows: [
              ['DNS (UDP 53)', 'ANY / DNSSEC query to open resolver', '~28x – 54x (part of 10x–1,000x)', 'Disable open recursion; Response Rate Limiting (RRL)'],
              ['NTP (UDP 123)', 'Legacy monlist status command', '~206x – 556x', 'Disable monlist (noquery); upgrade ntpd'],
              ['SSDP (UDP 1900)', 'UPnP M-SEARCH discovery packet', '~30x', 'Block UDP 1900 on perimeter; disable UPnP on WAN'],
              ['All Spoofed UDP', 'Forged victim source IP', '10x – 1,000x via intermediaries', 'ISP egress anti-spoofing (BCP 38 / uRPF)']
            ]
          }
        },
        {
          id: 'm03-5',
          num: '3.5',
          titleEn: 'Transport Layer (L4): TCP SYN Flood (SYN Cookies) vs. TCP Connection Flood',
          titleRu: 'Уровень L4: TCP SYN-флуд (SYN cookies) против TCP Connection Flood (таймаут 60 с)',
          en: '<p>KBTU Lecture 3 (Slides 7–9) contrasts two surgical L4 attacks that target completely different phases of TCP\'s stateful lifecycle:</p>' +
            '<ul>' +
            '<li><strong>TCP SYN Flood (Establishment Phase Attack):</strong> An attacker sends thousands of <code>SYN</code> packets with invalid/spoofed source IP addresses and <strong>never sends the final <code>ACK</code></strong>. For each <code>SYN</code>, the server sends <code>SYN-ACK</code> and reserves memory in its limited half-open backlog queue (<code>SYN_RECEIVED</code> state). Once that queue fills up, legitimate users are ignored. <em>Phone analogy:</em> 1,000 people call a shop, say "Hello," and hang up—jamming the lines with unanswered calls.</li>' +
            '<li><strong>Defense — SYN Cookies:</strong> Instead of allocating queue memory upon receiving <code>SYN</code>, the server encodes connection parameters into a cryptographically hashed <strong>Initial Sequence Number ("temporary password")</strong> sent in the <code>SYN-ACK</code>. Only when a genuine client echoes that value back in the 3rd-step <code>ACK</code> does the server allocate connection state. <em>Crucial tradeoff (L03 Slide 8):</em> Under a massive flood, computing/verifying these cryptographic cookies consumes heavy server CPU.</li>' +
            '<li><strong>TCP Connection Flood (Maintenance Phase Attack):</strong> Instead of leaving connections half-open, bots <strong>complete the entire 3-way handshake</strong> (<code>SYN → SYN-ACK → ACK</code>), transitioning sockets into the <code>ESTABLISHED</code> state, and then hold them open idly with little to no data. This exhausts the server\'s full connection table, RAM, CPU, and file descriptors. <em>Phone analogy:</em> 1,000 callers complete a greeting and stay silently on the line, occupying every line while doing no real business. <strong>Defense (Midterm Drill Q46):</strong> Cap idle and establishment TCP connection timeouts to roughly <strong>60 seconds</strong> (optimal baseline depending on server tasks).</li>' +
            '</ul>',
          ru: '<p>В лекции 3 КБТУ (слайды 7–9) детально противопоставляются две L4-атаки, бьющие по разным фазам жизни TCP-соединения:</p>' +
            '<ul>' +
            '<li><strong>TCP SYN-флуд (фаза установки соединения):</strong> поток пакетов <code>SYN</code> с несуществующих или поддельных IP, после которых клиент <strong>никогда не шлёт финальный <code>ACK</code></strong>. Сервер выделяет память в ограниченной очереди полуоткрытых соединений (состояние <code>SYN_RECEIVED</code>), она переполняется, и реальные клиенты получают отказ. <em>Аналогия:</em> 1 000 человек звонят в магазин, говорят «Алло» и бросают трубку.</li>' +
            '<li><strong>Защита — SYN Cookies:</strong> сервер не резервирует память сразу, а зашивает параметры соединения в криптографический «временный пароль» (sequence number) внутри <code>SYN-ACK</code>. Память выделяется только тогда, когда реальный клиент вернёт этот номер в <code>ACK</code>. <em>Проблема (слайд 8):</em> при мощнейшей атаке проверка этих криптографических «паролей» требует огромных ресурсов CPU.</li>' +
            '<li><strong>TCP Connection Flood (фаза поддержания соединения):</strong> бот <strong>полностью завершает трёхэтапное рукопожатие</strong> (<code>SYN → SYN-ACK → ACK</code>), переводя сокет в состояние <code>ESTABLISHED</code>, и держит соединение открытым впустую. Это истощает таблицу соединений, оперативную память, CPU и файловые дескрипторы. <em>Аналогия:</em> 1 000 человек дозвонились и просто молчат в трубку. <strong>Защита (Midterm Drill, вопрос 46):</strong> ограничить таймаут установки и простоя TCP-соединений примерно до <strong>60 секунд</strong>.</li>' +
            '</ul>',
          table: {
            captionEn: 'Exact Side-by-Side Comparison: SYN Flood vs. TCP Connection Flood (L03 Slide 9)',
            captionRu: 'Точное сравнение: SYN-флуд против TCP Connection Flood (L03, слайд 9)',
            headersEn: ['Feature', 'SYN Flood', 'TCP Connection Flood'],
            headersRu: ['Характеристика', 'SYN-флуд', 'TCP Connection Flood'],
            rows: [
              ['Target Vulnerability', 'Limited half-open SYN backlog queue', 'Limited established connection table, RAM, CPU, FDs'],
              ['Attack Phase', 'Connection establishment phase', 'Connection maintenance phase'],
              ['TCP Socket State', 'Half-open (SYN_RECEIVED); no final ACK', 'Fully established (ESTABLISHED); handshake completed'],
              ['Attacker Action', 'Sends SYN; ignores SYN-ACK', 'Completes SYN->SYN-ACK->ACK; holds idle socket open'],
              ['Primary Mitigation', 'SYN cookies (tradeoff: heavy CPU on massive attack)', 'Limit idle/setup TCP timeouts (~60 seconds)']
            ]
          },
          trap: {
            en: 'Exam Trap: Cisco Final Q207 ("invalid source IP addresses requesting connection; server busily tries to respond") = TCP SYN flood. Midterm Drill Q46 ("optimal timeout against TCP Connection Flood") = ~60 seconds (NOT 5s, 10m, or 1h).',
            ru: 'Ловушка экзамена: поток запросов с поддельными IP, переполняющий ответы сервера (вопрос 207) = TCP SYN flood. Оптимальный таймаут против TCP Connection Flood (вопрос 46 мидтерма) = около 60 секунд.'
          }
        },
        {
          id: 'm03-6',
          num: '3.6',
          titleEn: 'DNS Architecture & Attacks: Spoofing, Tunneling, Flood, Hijacking, DGA & Double IP Flux',
          titleRu: 'Атаки на DNS: спуфинг, туннелирование, флуд, угон, DGA и Double IP Flux',
          en: '<p><strong>DNS (Domain Name System)</strong> acts as the internet\'s phone book, translating human-readable domains (<code>google.com</code>) into numeric IPs (<code>142.250.180.4</code>) over UDP/TCP port 53. Because internet applications fail without DNS, firewalls almost universally permit DNS traffic—creating a high-value attack surface:</p>' +
            '<ul>' +
            '<li><strong>DNS Flood (L03 Slide 18):</strong> Floods authoritative or recursive DNS servers for a target domain with massive queries. Even if the website\'s web server is 100% healthy, users cannot look up its IP address ("no phone book, cannot find the number to call"), rendering the site unreachable.</li>' +
            '<li><strong>DNS Spoofing &amp; Cache Poisoning:</strong> Injects forged resource records into a DNS resolver\'s cache or spoofs replies on the wire, returning the attacker\'s IP address for a legitimate bank domain so victims hand over logins and passwords to a fake site.</li>' +
            '<li><strong>DNS Tunneling (Covert Channel / Exfiltration):</strong> Because firewalls permit DNS queries out, malware slices stolen files into encoded hex/Base64 chunks and places them inside subdomain queries (e.g., <code>a7f3e2b1c9d4.example.com</code>). The query passes through recursive resolvers to the attacker\'s authoritative DNS server, which reassembles the data. <strong>Detection signs:</strong> look for <strong>unusually long DNS queries</strong> and <strong>domains resembling random/meaningless character strings</strong>.</li>' +
            '<li><strong>DNS Hijacking &amp; Domain Shadowing (Exam Q206):</strong> In <strong>Domain Shadowing</strong>, an attacker steals a domain owner\'s registrar credentials and silently creates hundreds of malicious subdomains pointing to malware/exploit servers without altering the primary domain.</li>' +
            '<li><strong>DGA (Domain Generation Algorithms) &amp; Double IP Flux (Exam Q230):</strong> Malware uses <strong>DGA</strong> to deterministically generate thousands of pseudo-random domain names daily as C&amp;C rendezvous points so static domain blocklists fail. In <strong>Fast Flux</strong>, phishing/malware domains hide behind rapidly changing compromised hosts; in <strong>Double IP Flux</strong>, attackers rapidly rotate <em>both</em> hostname-to-IP mappings <em>and</em> authoritative name server records to conceal the attack source.</li>' +
            '<li><strong>DNS Open Resolver Attacks (Exam Q163):</strong> Misconfigured open resolvers suffer two main abuses: <strong>Amplification &amp; reflection</strong> and <strong>Resource utilization</strong>.</li>' +
            '</ul>',
          ru: '<p><strong>DNS</strong> — «телефонная книга» интернета, преобразующая доменные имена в IP-адреса (порт 53 UDP/TCP). Поскольку без DNS интернет не работает, файрволы почти всегда пропускают DNS-трафик, чем активно пользуются злоумышленники:</p>' +
            '<ul>' +
            '<li><strong>DNS-флуд (лекция 3, слайд 18):</strong> лавина запросов к DNS-серверам конкретного домена. Сам веб-сервер может работать идеально, но посетители не могут «найти номер телефона» и сайт становится недоступен.</li>' +
            '<li><strong>DNS-спуфинг и отравление кэша (Cache Poisoning):</strong> подмена записи в кэше DNS-резолвера или в ответе по сети — жертва вместо банка попадает на поддельный сайт и вводит туда пароль.</li>' +
            '<li><strong>DNS-туннелирование (скрытая передача данных):</strong> вредонос разрезает украденный файл и кодирует куски в поддоменах (<code>a7f3e2b1c9d4.example.com</code>). Запросы беспрепятственно проходят фильтры и собираются на DNS-сервере хакера. <strong>Признаки в логах:</strong> <strong>необычно длинные DNS-запросы</strong> и <strong>имена доменов в виде бессмысленного набора символов</strong>.</li>' +
            '<li><strong>Угон DNS и Domain Shadowing (вопрос 206):</strong> при Domain Shadowing атакующий крадёт учётные данные владельца домена и тайно создаёт сотни вредоносных поддоменов для перенаправления жертв.</li>' +
            '<li><strong>DGA и Double IP Flux (вопрос 230):</strong> <strong>DGA</strong> (алгоритмы генерации доменов) создают сотни случайных доменов для связи с C&amp;C, чтобы их нельзя было заблокировать списком. При <strong>Double IP Flux</strong> преступники стремительно меняют <em>и соответствие «имя → IP»</em>, <em>и авторитетные DNS-серверы</em>, затрудняя поиск источника атаки.</li>' +
            '<li><strong>Атаки на открытые DNS-резолверы (вопрос 163):</strong> <strong>усиление и отражение (amplification and reflection)</strong> и <strong>исчерпание ресурсов (resource utilization)</strong>.</li>' +
            '</ul>',
          code: {
            label: 'Windows DNS Diagnostics (Exam Q104) & Stealth DNS Signatures',
            content:
              '# Two Windows commands to verify DNS name resolution (Cisco Exam Q104):\n' +
              'nslookup cisco.com\n' +
              'ping cisco.com\n\n' +
              '# DNS Tunneling log signature (unusually long, random-looking subdomain):\n' +
              'Query: A  7d4f9a1c8e3b205f6a9d1e4c8b2a.exfil-c2.example.com\n\n' +
              '# Stealth DNS Summary:\n' +
              'Double IP Flux   = rapidly changes BOTH hostname->IP AND authoritative NS records\n' +
              'Domain Shadowing = steals registrar creds -> silently creates malicious subdomains'
          },
          trap: {
            en: 'Exam Trap: (1) Q104: Two commands checking DNS resolution on Windows = "ping cisco.com" and "nslookup cisco.com" (NOT ipconfig /flushdns). (2) Q163: Two open DNS resolver attacks = "Amplification and reflection" & "Resource utilization" (NOT fast flux). (3) Q230: Double IP Flux rotates BOTH hostname-to-IP AND authoritative name servers.',
            ru: 'Ловушка экзамена: для проверки работы DNS в Windows (Q104) выбирайте ping и nslookup. Две атаки на открытые DNS-резолверы (Q163) = усиление/отражение и исчерпание ресурсов. Double IP Flux (Q230) меняет И IP-записи, И авторитетные DNS-серверы.'
          }
        },
        {
          id: 'm03-7',
          num: '3.7',
          titleEn: 'DHCP Mechanics (DORA), DHCP Starvation & Rogue DHCP Spoofing',
          titleRu: 'Протокол DHCP (DORA), исчерпание пула (Starvation) и ложный DHCP-сервер',
          en: '<p>When a laptop or phone connects to a wired or wireless LAN, <strong>DHCP (Dynamic Host Configuration Protocol, UDP ports 67/68)</strong> automatically leases its IP address, subnet mask, default gateway, and DNS server via the four-step <strong>DORA</strong> exchange:</p>' +
            '<ol>' +
            '<li><strong>D — Discover (Broadcast):</strong> Client shouts to <code>255.255.255.255</code>: "Is any DHCP server here? I need an IP!"</li>' +
            '<li><strong>O — Offer:</strong> Server replies: "Here is an available lease, e.g., <code>192.168.1.50</code>, mask, gateway, and DNS."</li>' +
            '<li><strong>R — Request (Broadcast):</strong> Client announces: "I accept <code>192.168.1.50</code> from that server."</li>' +
            '<li><strong>A — Ack (Acknowledge):</strong> Server confirms and records the lease: "Confirmed, it is yours."</li>' +
            '</ol>' +
            '<p><strong>Two Major DHCP Attacks &amp; Layer 2 Defenses:</strong></p>' +
            '<ul>' +
            '<li><strong>DHCP Starvation (DoS):</strong> An attacker floods the LAN with thousands of <code>DHCP Discover</code> messages carrying spoofed source MAC addresses, exhausting every available IP in the DHCP server\'s scope so legitimate new devices get no address (falling back to non-routable APIPA <code>169.254.x.x</code>).</li>' +
            '<li><strong>Rogue DHCP Server (Spoofing / MITM):</strong> Often paired with starvation—an attacker runs an unauthorized DHCP server that answers <code>Discover</code> faster than the legitimate router. In its <code>Offer</code>/<code>Ack</code>, the rogue server assigns the victim a working IP while setting <strong>itself as the Default Gateway and DNS server</strong>. All victim traffic and DNS queries now flow directly through the attacker!</li>' +
            '<li><strong>Switch Defense — DHCP Snooping:</strong> Designates switch ports connected to the real DHCP server as <strong>Trusted</strong> and all user ports as <strong>Untrusted</strong>—dropping rogue <code>DHCP Offer/Ack</code> packets from user ports and rate-limiting Discover floods.</li>' +
            '</ul>',
          ru: '<p>При подключении нового устройства к сети протокол <strong>DHCP (порты UDP 67/68)</strong> автоматически выдаёт IP-адрес, маску подсети, шлюз по умолчанию и DNS-сервер за 4 шага <strong>DORA</strong>:</p>' +
            '<ol>' +
            '<li><strong>D — Discover (широковещательный):</strong> телефон кричит всем в сети: «Есть кто? Мне нужен адрес!»</li>' +
            '<li><strong>O — Offer:</strong> сервер предлагает: «Возьми <code>192.168.1.50</code>, маску, шлюз и DNS».</li>' +
            '<li><strong>R — Request:</strong> клиент отвечает: «Беру этот адрес».</li>' +
            '<li><strong>A — Ack:</strong> сервер подтверждает: «Записано, адрес твой».</li>' +
            '</ol>' +
            '<p><strong>Две главные атаки на DHCP и защита:</strong></p>' +
            '<ul>' +
            '<li><strong>DHCP Starvation («голодание», DoS):</strong> злоумышленник шлёт тысячи запросов <code>Discover</code> с поддельными MAC-адресами, выбирая весь пул свободных IP-адресов, и новые легитимные клиенты остаются без сети (получают APIPA <code>169.254.x.x</code>).</li>' +
            '<li><strong>Ложный (Rogue) DHCP-сервер (MITM):</strong> атакующий поднимает свой DHCP-сервер, который отвечает на <code>Discover</code> быстрее настоящего и выдаёт жертве настройки, где в качестве <strong>шлюза по умолчанию и DNS указан IP самого злоумышленника</strong> — весь трафик жертвы идёт через перехватчика.</li>' +
            '<li><strong>Защита на коммутаторе — DHCP Snooping:</strong> порт настоящего DHCP-сервера помечается как <strong>Trusted</strong>, а все клиентские порты как <strong>Untrusted</strong> (ответы Offer/Ack от клиентов жёстко отбрасываются).</li>' +
            '</ul>',
          hook: {
            en: 'Memory Hook: DHCP = DORA (Discover, Offer, Request, Ack). Rogue DHCP hijacks BOTH Default Gateway and DNS! Switch fix = DHCP Snooping (Trusted vs. Untrusted ports).',
            ru: 'Крючок: DHCP = DORA. Ложный DHCP подменяет Шлюз и DNS на себя! Защита на коммутаторе = DHCP Snooping.'
          }
        },
        {
          id: 'm03-8',
          num: '3.8',
          titleEn: 'Layer 2 Switching Threats: ARP Poisoning, Gratuitous ARP MITM, MAC Spoofing & STP',
          titleRu: 'Угрозы уровня коммутатора (L2): ARP-отравление, Gratuitous ARP MITM, спуфинг MAC и STP',
          en: '<p>Inside a local Ethernet segment, hosts locate each other\'s physical NICs using <strong>ARP (Address Resolution Protocol)</strong>. When a router or PC needs to send a packet to an IP on the same LAN (e.g., <code>10.123.10.11</code>) whose MAC is unknown, it broadcasts an <code>ARP Request</code>: <em>"Who has 10.123.10.11? Tell me!"</em> Whoever owns that IP sends back a unicast <code>ARP Reply</code> with its MAC address.</p>' +
            '<p><strong>The Fatal Design Flaw — Stateless Unauthenticated Replies:</strong> Hosts accept ARP replies without verifying whether they match an original request or come from the true IP owner. Attackers abuse <strong>Gratuitous ARP</strong> (unsolicited ARP replies) to execute <strong>ARP Cache Poisoning / ARP Spoofing</strong>:</p>' +
            '<ul>' +
            '<li>The attacker sends forged ARP replies to the <em>victim</em> claiming <em>"I am the Gateway IP, here is my MAC"</em>, and simultaneously tells the <em>gateway</em> <em>"I am the Victim IP, here is my MAC."</em></li>' +
            '<li>With IP forwarding enabled on the attacker\'s machine, all bidirectional traffic flows silently through the attacker—establishing a textbook <strong>Man-in-the-Middle (MITM)</strong> interception or modification channel.</li>' +
            '</ul>' +
            '<p><strong>MAC Spoofing &amp; Switching Threats (Exam Q94 &amp; Q106):</strong> An attacker spoofs a legitimate host\'s MAC address <strong>so that a switch on the LAN will start forwarding frames to the attacker instead of to the legitimate host</strong> (Q106). On Cisco CyberEss exams, the <strong>two protocols that pose switching threats</strong> are <strong>ARP and STP (Spanning Tree Protocol)</strong> (Q94)—where rogue STP BPDUs can hijack the Root Bridge election and reroute LAN traffic or trigger broadcast storms. <em>Defenses:</em> <strong>Dynamic ARP Inspection (DAI)</strong> (validates ARP against the DHCP Snooping binding table), <strong>Port Security</strong> (limits MACs per port), and <strong>BPDU Guard / Root Guard</strong> for STP.</p>',
          ru: '<p>Внутри локального сегмента устройства находят MAC-адрес по известному IP с помощью протокола <strong>ARP</strong>: узел кричит широковещательный <code>ARP Request</code> («Кто такой 10.123.10.11?»), а владелец IP отвечает <code>ARP Reply</code> со своим MAC-адресом.</p>' +
            '<p><strong>Критическая уязвимость ARP — отсутствие проверки подлинности:</strong> узлы принимают любые ARP-ответы на веру, даже без предварительного запроса (<strong>Gratuitous ARP</strong>). Это позволяет провести <strong>отравление ARP-кэша (ARP Cache Poisoning / ARP Spoofing)</strong>:</p>' +
            '<ul>' +
            '<li>Атакующий шлёт жертве ложный ARP-ответ («я твой роутер, вот мой MAC»), а роутеру — другой ответ («я компьютер жертвы, вот мой MAC»).</li>' +
            '<li>Включается пересылка пакетов (IP forwarding), и весь трафик жертвы проходит через компьютер злоумышленника — возникает классическая атака <strong>«человек посередине» (MITM)</strong>.</li>' +
            '</ul>' +
            '<p><strong>Спуфинг MAC и угрозы коммутаторам (вопросы 94 и 106):</strong> злоумышленник подделывает MAC-адрес, <strong>чтобы коммутатор начал пересылать кадры, предназначенные законному узлу, самому атакующему</strong> (Q106). По тестам Cisco, два протокола, создающих угрозы коммутации (switching threats), — это <strong>ARP и STP (Spanning Tree Protocol)</strong> (Q94): поддельные STP BPDU позволяют захватить роль корневого коммутатора (Root Bridge). <strong>Защита:</strong> <strong>DAI (Dynamic ARP Inspection)</strong>, <strong>Port Security</strong>, статические ARP-записи и <strong>BPDU Guard</strong>.</p>',
          code: {
            label: 'ARP Cache Poisoning MITM & Layer 2 Switching Defenses',
            content:
              '# Normal LAN state:\n' +
              'Victim ARP Cache:  192.168.1.1 (Gateway) -> MAC_Gateway\n' +
              'Gateway ARP Cache: 192.168.1.50 (Victim) -> MAC_Victim\n\n' +
              '# After Attacker sends Gratuitous ARP Poisoning:\n' +
              'Victim ARP Cache:  192.168.1.1 (Gateway) -> MAC_Attacker   (Victim sends to Attacker!)\n' +
              'Gateway ARP Cache: 192.168.1.50 (Victim) -> MAC_Attacker   (Gateway replies to Attacker!)\n\n' +
              '# L2 Defenses: DHCP Snooping + Dynamic ARP Inspection (DAI) + Port Security + STP BPDU Guard'
          },
          trap: {
            en: 'Exam Trap: Q94: "Which two protocols pose switching threats?" -> STP and ARP. Q106: "Why would an attacker want to spoof a MAC address?" -> "So that a switch on the LAN will start forwarding frames to the attacker instead of to the legitimate host" (NOT capturing all VLANs or all LAN traffic).',
            ru: 'Ловушка экзамена: Q94 — два протокола угроз коммутации = STP и ARP. Q106 — зачем подделывать MAC = чтобы коммутатор начал слать кадры атакующему вместо легитимного хоста (не «весь трафик всех VLAN»!).'
          }
        },
        {
          id: 'm03-9',
          num: '3.9',
          titleEn: 'IP Spoofing, TTL/Fragmentation Attacks, Sniffing & 3-Step Traffic Analysis (L03/L07)',
          titleRu: 'IP-спуфинг, атаки через TTL и фрагментацию, сниффинг и 3-этапный анализ трафика',
          en: '<p>Because the IPv4/IPv6 network layer was engineered for decentralized speed rather than sender verification, routers examine the Destination IP without authenticating the Source IP—enabling several foundational abuses:</p>' +
            '<ul>' +
            '<li><strong>IP Spoofing &amp; Impersonation (Cisco Exam Q56):</strong> Writing a forged source IP in packet headers to impersonate a trusted peer, bypass IP-based trust relationships, reflect amplification floods (Smurf, DNS/NTP), or frame another host. Note: <strong>Spoofing</strong> is formally defined as an <em>impersonation attack that takes advantage of a trusted relationship between two systems</em>. Defended by encryption + mutual authentication (prevents MITM, Q42) and ingress/egress filtering (uRPF).</li>' +
            '<li><strong>Fragmentation Attacks (Teardrop &amp; Ping of Death):</strong> Large IP packets exceeding the link MTU (typically 1,500 bytes) are split into fragments marked by <code>Fragment Offset</code> and <code>More Fragments (MF)</code> flags. Attackers craft overlapping fragment offsets (<strong>Teardrop</strong>) or oversized reassembled packets (&gt;65,535 bytes, <strong>Ping of Death</strong>) to crash unpatched OS TCP/IP stacks, or split attack signatures across tiny fragments to evade naive stateless packet filters.</li>' +
            '<li><strong>TTL Manipulation:</strong> Every IP router decrements the <strong>Time-to-Live (TTL)</strong> hop counter by 1 and drops packets hitting 0. Attackers craft low TTLs so probes expire right before reaching an IDS sensor or mimic different hops to bypass naive inspection.</li>' +
            '<li><strong>Passive Sniffing (Exam Q59):</strong> Installing an unauthorized tap/device or promiscuous NIC on a network to read unencrypted traffic (defeated by TLS/HTTPS, SSH, and VPNs).</li>' +
            '</ul>' +
            '<p><strong>Incident Investigation &amp; Traffic Analysis Bridge (L03 Slide 18 &amp; L07 Slide 17):</strong> Lecture 3 defines three areas where network traffic analysis supports incident response: (1) <strong>Threat Detection</strong> (via <em>Protocol-based</em>, <em>Traffic-based</em>, and <em>Host-based</em> detection), (2) <strong>Breach Analysis</strong>, and (3) <strong>Remediation Prioritization</strong>. When preserving digital evidence from compromised hosts (L07 Slide 17 &amp; Exam Q113/Q223), investigators distinguish <strong>Live Acquisition</strong> (capturing volatile RAM and active sockets before power-off) from <strong>Static Acquisition</strong> (sector-by-sector disk image after shutdown), verifying exact integrity with <strong>cryptographic hashes</strong> and a written <strong>chain of custody</strong>.</p>',
          ru: '<p>Сетевой уровень IP создавался ради быстрой децентрализованной маршрутизации, поэтому маршрутизатор смотрит только на IP назначения и не проверяет подлинность адреса отправителя. Это порождает ряд базовых атак:</p>' +
            '<ul>' +
            '<li><strong>IP-спуфинг (Spoofing, вопрос 56):</strong> подмена IP отправителя в заголовке пакета — атака-подмена, использующая доверительные отношения между двумя системами. Применяется для обхода фильтров по IP, отражённых DDoS (Smurf, DNS/NTP) или подставы. Защита — шифрование, взаимная аутентификация (спасает от MITM, вопрос 42) и фильтрация поддельных адресов (uRPF).</li>' +
            '<li><strong>Атаки на фрагментацию (Teardrop, Ping of Death):</strong> если пакет больше MTU (обычно 1 500 байт), он режется на фрагменты по полям <code>Fragment Offset</code> и <code>MF</code>. Перекрывающиеся смещения (<strong>Teardrop</strong>) или сборка пакета больше 65 535 байт (<strong>Ping of Death</strong>) вызывали падение ОС, а мелкая фрагментация маскировала сигнатуры атак от простых фильтров.</li>' +
            '<li><strong>Манипуляция TTL (Time-to-Live):</strong> на каждом маршрутизаторе TTL уменьшается на 1; при достижении 0 пакет отбрасывается. Подбор малого TTL позволяет обойти некоторые сенсоры или скрыть сканирование.</li>' +
            '<li><strong>Сниффинг (Sniffing, вопрос 59):</strong> несанкционированное устройство или прослушивающий интерфейс в сети, читающий незашифрованный трафик (лечится HTTPS, SSH и VPN).</li>' +
            '</ul>' +
            '<p><strong>Анализ трафика и криминалистика при расследовании (лекция 3, слайд 18 и лекция 7, слайд 17):</strong> анализ сетевого трафика поддерживает 3 этапа реагирования: (1) <strong>Обнаружение угроз</strong> (<em>по протоколам, по трафику, по хосту</em>), (2) <strong>Анализ взлома</strong>, (3) <strong>Приоритизация мер устранения</strong>. При сборе доказательств (лекция 7, вопросы 113 и 223) различают <strong>Live Acquisition</strong> (снятие оперативной памяти RAM до выключения) и <strong>Static Acquisition</strong> (посекторная копия диска выключенной машины) с обязательным подсчётом <strong>хешей</strong> (доказательство точной неизменённой копии) и ведением <strong>цепочки хранения (chain of custody)</strong>.</p>',
          table: {
            captionEn: 'L3/L2 Packet Evasion, Traffic Analysis & Forensic Acquisition (L03 & L07)',
            captionRu: 'Атаки на IP, 3 этапа анализа трафика и сбор улик (L03 и L07)',
            headersEn: ['Concept / Technique', 'Layer / Scope', 'Mechanism / Definition', 'Countermeasure / Verification'],
            headersRu: ['Понятие / Техника', 'Уровень / Область', 'Механизм / Суть', 'Защита / Проверка'],
            rows: [
              ['IP Spoofing', 'L3 (IP Header)', 'Forges source IP to impersonate trusted peer', 'Ingress/egress uRPF, mutual auth, VPN/IPsec'],
              ['Teardrop / Fragmentation', 'L3 (Offset/MF)', 'Overlapping fragments or >65KB Ping of Death', 'Patch OS TCP/IP stack; stateful reassembly firewall'],
              ['Sniffing vs. Spoofing', 'L2–L7', 'Sniffing = passive reading; Spoofing = impersonation', 'Encrypt all traffic (HTTPS/SSH/VPN) + Auth'],
              ['Traffic Analysis (L03)', 'SOC / IR', '1. Detect (Proto/Traffic/Host) -> 2. Breach -> 3. Prioritize', 'Wireshark, Cisco Prime NAM, NetFlow, Zeek/Snort'],
              ['Live vs. Static Acquisition', 'Digital Forensics (L07)', 'Live = RAM on running host; Static = disk sector copy', 'Compare original vs. image hashes + Chain of Custody']
            ]
          },
          trap: {
            en: 'Exam Trap: Distinguish Q56 ("impersonation attack taking advantage of a trusted relationship between two systems" = SPOOFING) from Q59 ("unauthorized device to view network traffic" = SNIFFING) and Q97 ("constructed packets looking like normal communication" = PACKET FORGERY). Also remember: Live acquisition captures RAM (lost on shutdown)!',
            ru: 'Ловушка экзамена: чётко различайте: подмена с использованием доверия систем (Q56) = Спуфинг (spoofing); устройство для просмотра трафика (Q59) = Сниффинг (sniffing); конструирование пакетов под обычный трафик (Q97) = Подделка пакетов (packet forgery). При выключении ПК теряются данные RAM (Live acquisition).'
          }
        }
      ],
      quiz: [
        {
          qEn: 'Compare TCP and UDP across connection setup, reliability, header size, and typical services, and list the 3 OSI-layered DDoS categories from Lecture 3.',
          qRu: 'Сравните TCP и UDP по установке соединения, надёжности, размеру заголовка и службам, а также назовите 3 категории DDoS по уровням OSI из лекции 3.',
          aEn: 'TCP is connection-oriented (3-way handshake, ACKs, sequence numbers, 20B+ header, used for HTTP/S, SSH, SMTP). UDP is connectionless (no handshake/ACKs, 8B header, used for VoIP, video, DNS, DHCP). Lecture 3 DDoS categories: (1) L3–L4 Volume-based (ICMP/UDP floods), (2) L4 Transport TCP attacks (SYN flood, Connection flood), and (3) L7 Application attacks (HTTP/S flood, SlowLoris, FBS).',
          aRu: 'TCP — с установкой соединения (рукопожатие, подтверждения, нумерация, заголовок >=20 байт; HTTP/S, SSH, SMTP). UDP — без соединения (без рукопожатия/подтверждений, заголовок 8 байт; VoIP, видео, DNS, DHCP). Классы DDoS (лекция 3): (1) L3–L4 объёмные (ICMP/UDP-флуд), (2) L4 атаки на TCP (SYN-флуд, Connection Flood), (3) L7 прикладные (HTTP/S-флуд, SlowLoris, FBS).'
        },
        {
          qEn: 'Give the exact 4-step sequence for normal TCP connection termination (Host A closing with Server B) and explain the difference between FIN and RST flags.',
          qRu: 'Назовите точный порядок 4 шагов штатного завершения TCP-соединения (хост A закрывает с сервером B) и отличие флагов FIN и RST.',
          aEn: 'Sequence: (1) Host A sends FIN -> (2) Server B sends ACK -> (3) Server B sends FIN -> (4) Host A sends ACK. FIN gracefully closes one half of a connection after data completes; RST abruptly aborts/resets a connection immediately (also used actively by firewalls/routers against attacks in L05).',
          aRu: 'Порядок: (1) A шлёт FIN → (2) B шлёт ACK → (3) B шлёт FIN → (4) A шлёт ACK. Флаг FIN вежливо завершает передачу, а RST мгновенно принудительно разрывает соединение.'
        },
        {
          qEn: 'Contrast a TCP SYN Flood and a TCP Connection Flood (phase, socket state, exhausted resource, defense, and recommended timeout), plus the tradeoff of SYN cookies.',
          qRu: 'Сравните TCP SYN-флуд и TCP Connection Flood (фаза, состояние сокета, истощаемый ресурс, защита и оптимальный таймаут), а также минус SYN cookies.',
          aEn: 'SYN Flood attacks the establishment phase leaving half-open sockets in SYN_RECEIVED (no final ACK) to fill the SYN queue; defended by SYN cookies (though verifying cryptographic cookies requires heavy CPU during massive floods). TCP Connection Flood attacks the maintenance phase by completing the handshake (ESTABLISHED) and holding idle connections open to exhaust connection tables/RAM/CPU/FDs; defended by capping connection/idle timeouts to ~60 seconds.',
          aRu: 'SYN-флуд бьёт по установке соединения (полуоткрытые сокеты SYN_RECEIVED, нет финального ACK), переполняя SYN-очередь; защита — SYN cookies (но при гигантской атаке их проверка сильно грузит CPU). TCP Connection Flood завершает рукопожатие (ESTABLISHED) и держит пустые сессии открытыми, истощая таблицу соединений, память и CPU; защита — ограничение таймаута примерно до 60 секунд.'
        },
        {
          qEn: 'How does a Smurf attack work, which inbound ICMP messages should be blocked vs. permitted on a perimeter interface, and how much can UDP intermediary amplification multiply traffic?',
          qRu: 'Как работает атака Smurf, какие входящие ICMP-сообщения блокировать, а какие разрешать на периметре и во сколько раз усиливает трафик UDP-амплификация?',
          aEn: 'In a Smurf attack (amplification & reflection), the attacker spoofs the victim\'s IP as the source and sends ICMP Echo Requests to a broadcast address so all hosts reply simultaneously to the victim. On an outside firewall interface: block inbound ICMP Echo (requests), permit inbound ICMP Echo Reply (for troubleshooting), and allow Source Quench inbound/outbound per anti-DoS policy. UDP amplification via intermediaries multiplies traffic 10x to 1,000x.',
          aRu: 'В атаке Smurf (усиление и отражение) злоумышленник подменяет IP отправителя на адрес жертвы и шлёт ICMP Echo Request на широковещательный адрес сети — все узлы отвечают жертве. На внешнем интерфейсе блокируют входящий Echo, но разрешают входящий Echo Reply для диагностики (и Source Quench по политике DoS). UDP-амплификация усиливает поток в 10–1 000 раз.'
        },
        {
          qEn: 'Identify two DNS tunneling indicators, two attacks against open DNS resolvers, what Double IP Flux does, and two Windows commands to verify DNS resolution.',
          qRu: 'Назовите два признака DNS-туннелирования, две атаки на открытые DNS-резолверы, суть Double IP Flux и две команды Windows для проверки работы DNS.',
          aEn: 'DNS tunneling signs: unusually long DNS queries and domains resembling meaningless random character strings. Open DNS resolver attacks: amplification/reflection and resource utilization. Double IP Flux rapidly rotates both hostname-to-IP mappings and authoritative name servers. Windows DNS test commands: ping <domain> and nslookup <domain>.',
          aRu: 'Признаки DNS-туннеля: необычно длинные DNS-запросы и домены из бессмысленного набора символов. Атаки на открытые DNS-резолверы: усиление/отражение и исчерпание ресурсов. Double IP Flux быстро меняет и привязки «имя → IP», и авторитетные DNS-серверы. Команды проверки DNS в Windows: ping и nslookup.'
        },
        {
          qEn: 'Trace the 4 steps of DHCP (DORA), explain how a Rogue DHCP server conducts a MITM attack, and identify the two switching-threat protocols in Cisco CyberEss.',
          qRu: 'Перечислите 4 шага DHCP (DORA), объясните MITM-атаку через ложный DHCP-сервер и назовите два протокола угроз коммутации в тестах Cisco.',
          aEn: 'DORA = Discover, Offer, Request, Ack. A rogue DHCP server replies to Discover faster than the real server and assigns the attacker\'s IP as the Default Gateway and DNS server—routing all victim traffic through the attacker (defended by DHCP Snooping). The two switching-threat protocols are ARP and STP (Spanning Tree Protocol).',
          aRu: 'DORA: Discover, Offer, Request, Ack. Ложный DHCP-сервер отвечает быстрее настоящего и выдаёт клиенту свой IP как шлюз по умолчанию и DNS, пропуская весь трафик через себя (защита — DHCP Snooping). Два протокола угроз коммутации — ARP и STP.'
        },
        {
          qEn: 'Differentiate Spoofing, Sniffing, Packet Forgery, and ARP Cache Poisoning, and list the 3 areas where network traffic analysis supports incident response (L03).',
          qRu: 'Разграничьте понятия Spoofing, Sniffing, Packet Forgery и ARP-отравление, а также перечислите 3 направления поддержки реагирования анализом трафика (L03).',
          aEn: 'Spoofing = impersonating a trusted system; Sniffing = passively reading traffic via an unauthorized tap/device; Packet Forgery = crafting packets that look like legitimate traffic; ARP Cache Poisoning = sending forged/gratuitous ARP replies to redirect LAN traffic through the attacker (MITM). Lecture 3 traffic analysis areas: (1) Threat detection (protocol-based, traffic-based, host-based), (2) Breach analysis, and (3) Remediation prioritization.',
          aRu: 'Spoofing — подмена личности с использованием доверия систем; Sniffing — перехват и чтение трафика; Packet Forgery — создание пакетов под обычный трафик; ARP-отравление — рассылка ложных ARP-ответов для перенаправления трафика LAN через атакующего (MITM). Три области анализа трафика (L03): (1) обнаружение угроз (по протоколам, трафику, хосту), (2) анализ взлома, (3) приоритизация устранения.'
        }
      ]
    }
  );
})();
