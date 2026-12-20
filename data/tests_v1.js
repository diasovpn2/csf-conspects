(function () {
  'use strict';
  window.CSF_TESTS = window.CSF_TESTS || [];
  window.CSF_TESTS.push({
    id: 'v1',
    code: 'V1',
    titleEn: 'Variant 1 — M01–M13 & Lectures L01–L06, L10–L11',
    titleRu: 'Вариант 1 — Модули M01–M13 и лекции L01–L06, L10–L11',
    descEn: '50 exam-style questions covering threats, networking, web/wireless attacks, endpoint OS hardening, governance, physical security, and access control.',
    descRu: '50 экзаменационных вопросов по угрозам, сетям, веб- и беспроводным атакам, защите ОС и конечных точек, управлению безопасностью, физической защите и контролю доступа.',
    sections: ['All', 'M01–M06', 'M07–M10', 'M11–M13'],
    questions: [
      {
        num: 1,
        section: 'M01–M06',
        topicRef: 'lec10',
        qEn: 'In a ClickFix social engineering lure, how is the victim tricked into compromising their own workstation?',
        qRu: 'Каким образом в атаке социальной инженерии ClickFix злоумышленник заставляет жертву самостоятельно скомпрометировать рабочую станцию?',
        options: [
          'By mailing a physical USB drive disguised as an office gift',
          'By convincing the user to copy and execute a deceptive command in a system Run dialog',
          'By intercepting an unencrypted corporate Wi-Fi handshake passively',
          'By brute-forcing the local administrator password over SMB'
        ],
        optionsRu: [
          'Отправкой физического USB-накопителя под видом корпоративного подарка',
          'Убеждением пользователя скопировать и запустить обманную команду в диалоге «Выполнить»',
          'Пассивным перехватом рукопожатия незашифрованной корпоративной сети Wi-Fi',
          'Перебором пароля локального администратора по протоколу SMB'
        ],
        answer: 1,
        expEn: 'ClickFix lures instruct users to paste a clipboard command into the Windows Run prompt under a fake verification pretext.',
        expRu: 'Приманки ClickFix побуждают пользователя вставить команду из буфера обмена в окно «Выполнить» под видом проверки.'
      },
      {
        num: 2,
        section: 'M01–M06',
        topicRef: 'lec02',
        qEn: 'Why do social engineers frequently abuse legitimate remote administration tools such as AnyDesk or TeamViewer during an intrusion?',
        qRu: 'Почему злоумышленники в ходе атак часто используют легитимные средства удалённого администрирования вроде AnyDesk или TeamViewer?',
        options: [
          'They operate exclusively at Layer 2 and bypass IP routing',
          'They automatically disable hardware TPM chips on laptops',
          'They convert symmetric AES keys into public RSA keys',
          'They are signed dual-use tools that often evade signature-based antivirus alerts'
        ],
        optionsRu: [
          'Они работают исключительно на канальном уровне и обходят IP-маршрутизацию',
          'Они автоматически отключают аппаратные модули TPM на ноутбуках',
          'Они преобразуют симметричные ключи AES в открытые ключи RSA',
          'Это подписанные легитимные программы, которые реже вызывают срабатывание сигнатурного антивируса'
        ],
        answer: 3,
        expEn: 'Legitimate remote-support tools blend into normal administrative traffic and avoid immediate malware signatures.',
        expRu: 'Легитимные утилиты удалённой поддержки маскируются под обычное администрирование и не всегда блокируются сигнатурным АВ.'
      },
      {
        num: 3,
        section: 'M01–M06',
        topicRef: 'm01',
        qEn: 'Which malware family is specifically designed to harvest active browser session cookies and saved credentials to bypass traditional password and MFA checks?',
        qRu: 'Какой класс вредоносного ПО специально предназначен для кражи активных cookie-файлов сессий браузера и сохранённых учётных данных в обход пароля и обычной MFA?',
        options: [
          'Infostealer',
          'Logic bomb',
          'Boot-sector virus',
          'Network worm'
        ],
        optionsRu: [
          'Инфостилер (Infostealer)',
          'Логическая бомба',
          'Загрузочный вирус',
          'Сетевой червь'
        ],
        answer: 0,
        expEn: 'Infostealers extract session tokens and browser credential stores so attackers can replay authenticated sessions.',
        expRu: 'Инфостилеры извлекают токены сессий и хранилища браузера, позволяя атакующему переиспользовать уже авторизованную сессию.'
      },
      {
        num: 4,
        section: 'M01–M06',
        topicRef: 'm01',
        qEn: 'Why are isolated backups alone insufficient to eliminate business harm during a modern double-extortion ransomware incident?',
        qRu: 'Почему одних только изолированных резервных копий недостаточно для полного устранения ущерба при современной атаке вымогателя с двойным шантажом?',
        options: [
          'Backups cannot restore operating system files on NTFS volumes',
          'Encryption keys are always stored inside the backup catalog',
          'Attackers exfiltrate sensitive data before encryption and threaten public disclosure',
          'Air-gapped media automatically triggers a BGP route hijack'
        ],
        optionsRu: [
          'Резервные копии не способны восстанавливать системные файлы на томах NTFS',
          'Ключи шифрования всегда хранятся внутри каталога резервных копий',
          'Атакующие предварительно похищают конфиденциальные данные и угрожают их публикацией',
          'Автономные носители автоматически вызывают перехват маршрутов BGP'
        ],
        answer: 2,
        expEn: 'Double extortion pairs file encryption with data theft, creating confidentiality and regulatory risk even if systems are restored.',
        expRu: 'Двойной шантаж сочетает шифрование с утечкой данных, создавая угрозу конфиденциальности даже при наличии бэкапов.'
      },
      {
        num: 5,
        section: 'M01–M06',
        topicRef: 'm02',
        qEn: 'In the OSI model, which Protocol Data Unit (PDU) is associated with Layer 4 TCP, and which layer performs logical IP routing?',
        qRu: 'Какая единица данных протокола (PDU) соответствует TCP на 4-м уровне модели OSI и какой уровень отвечает за логическую IP-маршрутизацию?',
        options: [
          'Frame at Layer 4; Transport layer for IP routing',
          'Packet at Layer 4; Data Link layer for IP routing',
          'Segment at Layer 4; Network layer for IP routing',
          'Datagram at Layer 4; Session layer for IP routing'
        ],
        optionsRu: [
          'Кадр на 4-м уровне; транспортный уровень для IP-маршрутизации',
          'Пакет на 4-м уровне; канальный уровень для IP-маршрутизации',
          'Сегмент на 4-м уровне; сетевой уровень для IP-маршрутизации',
          'Дейтаграмма на 4-м уровне; сеансовый уровень для IP-маршрутизации'
        ],
        answer: 2,
        expEn: 'TCP encapsulates data into segments at Layer 4 (Transport), while logical addressing and routing occur at Layer 3 (Network).',
        expRu: 'TCP формирует сегменты на транспортном уровне (L4), а логическая адресация и маршрутизация выполняются на сетевом уровне (L3).'
      },
      {
        num: 6,
        section: 'M01–M06',
        topicRef: 'm02',
        qEn: 'How does Port Address Translation (PAT) enable hundreds of internal private hosts to share a single public IPv4 address concurrently?',
        qRu: 'Каким образом трансляция портов (PAT) позволяет сотням внутренних узлов с приватными адресами одновременно использовать один публичный IPv4-адрес?',
        options: [
          'By tracking unique source port mappings alongside internal IP addresses in a translation table',
          'By assigning each internal host a static IPv6 global prefix',
          'By encapsulating all LAN traffic inside ICMP echo replies',
          'By rewriting destination MAC addresses across internet routers'
        ],
        optionsRu: [
          'Сопоставляя внутренний IP и порт отправителя уникальному внешнему порту в таблице трансляций',
          'Назначая каждому внутреннему узлу статический глобальный префикс IPv6',
          'Инкапсулируя весь трафик локальной сети внутрь эхо-ответов ICMP',
          'Перезаписывая MAC-адреса получателя на транзитных интернет-маршрутизаторах'
        ],
        answer: 0,
        expEn: 'PAT differentiates simultaneous internal sessions on one public IP by mapping each flow to a distinct external port number.',
        expRu: 'PAT различает одновременные сеансы на одном внешнем IP за счёт выделения уникальных внешних номеров портов.'
      },
      {
        num: 7,
        section: 'M01–M06',
        topicRef: 'lec05',
        qEn: 'Within the ISO FCAPS network management model, measuring link throughput, latency, and packet loss falls under which domain?',
        qRu: 'К какой категории модели управления сетью ISO FCAPS относится измерение пропускной способности каналов, задержек и потерь пакетов?',
        options: [
          'Accounting management',
          'Configuration management',
          'Fault management',
          'Performance management'
        ],
        optionsRu: [
          'Управление учётом (Accounting)',
          'Управление конфигурациями (Configuration)',
          'Управление сбоями (Fault)',
          'Управление производительностью (Performance)'
        ],
        answer: 3,
        expEn: 'FCAPS assigns throughput, latency, and capacity metrics to Performance management.',
        expRu: 'В модели FCAPS показатели пропускной способности, задержек и нагрузки относятся к управлению производительностью.'
      },
      {
        num: 8,
        section: 'M01–M06',
        topicRef: 'lec05',
        qEn: 'Which responsibility primarily distinguishes a Network Engineer from a Network Administrator?',
        qRu: 'Какая обязанность прежде всего отличает сетевого инженера от сетевого администратора?',
        options: [
          'Resetting locked user passwords during daily helpdesk shifts',
          'Designing network architecture, selecting hardware, and planning scalable topology',
          'Reviewing routine workstation antivirus update statuses',
          'Issuing physical access badges for server room visitors'
        ],
        optionsRu: [
          'Сброс заблокированных паролей пользователей в рамках ежедневной поддержки',
          'Проектирование архитектуры сети, подбор оборудования и планирование масштабируемой топологии',
          'Проверка ежедневного статуса обновлений антивируса на рабочих станциях',
          'Выдача физических пропусков посетителям серверной комнаты'
        ],
        answer: 1,
        expEn: 'Network Engineers focus on architecture, design, and planning, whereas Network Administrators focus on daily operations and maintenance.',
        expRu: 'Сетевой инженер отвечает за проектирование и развитие архитектуры, а администратор — за повседневную эксплуатацию сети.'
      },
      {
        num: 9,
        section: 'M01–M06',
        topicRef: 'm03',
        qEn: 'How do SYN cookies protect a server during a TCP SYN flood without dropping legitimate handshake attempts?',
        qRu: 'Каким образом механизм SYN cookies защищает сервер от TCP SYN-флуда, не отбрасывая легитимные попытки подключения?',
        options: [
          'They convert all incoming TCP connections into stateless UDP streams',
          'They encode session state inside the initial sequence number of the SYN-ACK without allocating memory',
          'They block every client IP address after a single SYN packet',
          'They disable the three-way handshake for all external interfaces'
        ],
        optionsRu: [
          'Преобразуют все входящие TCP-соединения в потоки UDP без состояния',
          'Кодируют состояние соединения в начальном номере последовательности SYN-ACK без выделения памяти',
          'Блокируют каждый клиентский IP-адрес сразу после первого SYN-пакета',
          'Отключают трёхстороннее рукопожатие на всех внешних интерфейсах'
        ],
        answer: 1,
        expEn: 'SYN cookies avoid exhausting the half-open connection queue by deferring memory allocation until the client completes the handshake.',
        expRu: 'SYN cookies предотвращают переполнение очереди полуоткрытых соединений, откладывая выделение памяти до завершения рукопожатия.'
      },
      {
        num: 10,
        section: 'M01–M06',
        topicRef: 'm03',
        qEn: 'Why does an attacker spoof the victim IP address as the source address in a UDP amplification attack?',
        qRu: 'Зачем атакующий подменяет IP-адрес отправителя на адрес жертвы при проведении атаки UDP-усиления?',
        options: [
          'To establish a full encrypted TLS session with the victim',
          'To force the reflector to request a Kerberos ticket from the victim',
          'To direct large reflected responses from intermediate servers toward the victim',
          'To trigger a local ARP cache flush on the attacker router'
        ],
        optionsRu: [
          'Чтобы установить с жертвой полноценный зашифрованный сеанс TLS',
          'Чтобы заставить рефлектор запросить у жертвы билет Kerberos',
          'Чтобы направить объёмные ответы от промежуточных серверов-рефлекторов на жертву',
          'Чтобы вызвать очистку локального кэша ARP на маршрутизаторе атакующего'
        ],
        answer: 2,
        expEn: 'Because UDP is connectionless, reflectors send amplified replies straight to the spoofed source IP of the target.',
        expRu: 'Поскольку UDP не устанавливает соединение, серверы-отражатели отправляют усиленные ответы на подменённый адрес жертвы.'
      },
      {
        num: 11,
        section: 'M01–M06',
        topicRef: 'm03',
        qEn: 'What primary risk does an unauthorized rogue DHCP server introduce on a corporate local area network?',
        qRu: 'Какую основную угрозу создаёт несанкционированный (поддельный) DHCP-сервер в корпоративной локальной сети?',
        options: [
          'It can issue malicious default gateway or DNS settings to redirect client traffic',
          'It permanently erases switch CAM tables across all VLANs',
          'It forces endpoints to downgrade from NTFS to FAT32',
          'It disables hardware encryption inside network interface cards'
        ],
        optionsRu: [
          'Он может выдать вредоносный шлюз по умолчанию или DNS-сервер для перехвата трафика клиентов',
          'Он безвозвратно стирает таблицы MAC-адресов коммутатора во всех VLAN',
          'Он принудительно переводит файловую систему узлов с NTFS на FAT32',
          'Он отключает аппаратное шифрование внутри сетевых карт'
        ],
        answer: 0,
        expEn: 'A rogue DHCP server answering DORA broadcasts first can steer victim traffic through an attacker-controlled gateway or DNS resolver.',
        expRu: 'Поддельный DHCP-сервер, отвечая быстрее легитимного, направляет трафик клиентов через шлюз или DNS злоумышленника.'
      },
      {
        num: 12,
        section: 'M01–M06',
        topicRef: 'm03',
        qEn: 'Why is ARP vulnerable to spoofing on an Ethernet segment, and which switch mechanism mitigates it?',
        qRu: 'Почему протокол ARP уязвим к подмене в сегменте Ethernet и какой механизм коммутатора этому препятствует?',
        options: [
          'ARP uses plaintext UDP ports; mitigated by Port Address Translation',
          'ARP relies on X.509 certificates; mitigated by OCSP stapling',
          'ARP requires TCP handshakes; mitigated by SYN cookies',
          'ARP is stateless and trusts unsolicited replies; mitigated by Dynamic ARP Inspection'
        ],
        optionsRu: [
          'ARP использует открытые UDP-порты; защита — трансляция адресов PAT',
          'ARP полагается на сертификаты X.509; защита — OCSP stapling',
          'ARP требует TCP-рукопожатия; защита — SYN cookies',
          'ARP не хранит состояние и доверяет незапрошенным ответам; защита — Dynamic ARP Inspection'
        ],
        answer: 3,
        expEn: 'Hosts accept gratuitous ARP updates without verification, so switches use Dynamic ARP Inspection against the DHCP snooping table.',
        expRu: 'Узлы принимают ARP-обновления без проверки подлинности, поэтому коммутаторы применяют DAI на основе таблицы DHCP snooping.'
      },
      {
        num: 13,
        section: 'M01–M06',
        topicRef: 'lec03',
        qEn: 'How does a R.U.D.Y. ("R U Dead Yet?") slow-and-low attack tie up web server resources differently from SlowLoris?',
        qRu: 'Чем медленная атака R.U.D.Y. («R U Dead Yet?») отличается от SlowLoris по способу удержания ресурсов веб-сервера?',
        options: [
          'R.U.D.Y. floods UDP port 53 with malformed DNS zone transfers',
          'R.U.D.Y. replays captured WPA2 handshake frames at Layer 2',
          'R.U.D.Y. submits HTTP POST requests with a large declared length and trickles body bytes slowly',
          'R.U.D.Y. sends millions of ICMP echo requests from a botnet'
        ],
        optionsRu: [
          'R.U.D.Y. засыпает UDP-порт 53 искажёнными запросами передачи зоны DNS',
          'R.U.D.Y. повторно отправляет перехваченные кадры рукопожатия WPA2 на 2-м уровне',
          'R.U.D.Y. открывает HTTP POST-запросы с большим заявленным размером и передаёт тело побайтно с задержками',
          'R.U.D.Y. рассылает миллионы ICMP эхо-запросов с помощью ботнета'
        ],
        answer: 2,
        expEn: 'SlowLoris stalls on incomplete HTTP headers, whereas R.U.D.Y. sends complete headers for a long POST body and stalls during body transmission.',
        expRu: 'SlowLoris задерживает передачу заголовков HTTP, а R.U.D.Y. объявляет большой POST-запрос и крайне медленно передаёт его тело.'
      },
      {
        num: 14,
        section: 'M01–M06',
        topicRef: 'm04',
        qEn: 'Which secure coding control directly prevents SQL injection by separating SQL command structure from user-supplied input?',
        qRu: 'Какой метод безопасной разработки напрямую предотвращает SQL-инъекции за счёт разделения структуры SQL-команды и пользовательского ввода?',
        options: [
          'Hiding database error banners in the browser CSS',
          'Parameterized queries (prepared statements)',
          'Disabling TLS certificate validation on internal APIs',
          'Compressing SQL strings with Base64 before concatenation'
        ],
        optionsRu: [
          'Скрытие сообщений об ошибках БД с помощью стилей CSS в браузере',
          'Параметризованные запросы (подготовленные выражения)',
          'Отключение проверки сертификатов TLS во внутренних API',
          'Кодирование SQL-строк в Base64 перед конкатенацией'
        ],
        answer: 1,
        expEn: 'Prepared statements ensure the database engine treats user input strictly as literal data rather than executable SQL syntax.',
        expRu: 'Подготовленные выражения гарантируют, что СУБД воспринимает пользовательские данные строго как значения, а не часть синтаксиса SQL.'
      },
      {
        num: 15,
        section: 'M01–M06',
        topicRef: 'm04',
        qEn: 'What distinguishes Stored Cross-Site Scripting (XSS) from Reflected XSS?',
        qRu: 'Чем хранимый межсайтовый скриптинг (Stored XSS) отличается от отражённого (Reflected XSS)?',
        options: [
          'Stored XSS only executes on backend database servers rather than browsers',
          'Stored XSS requires physical access to the victim keyboard',
          'Reflected XSS persists inside database tables for all future visitors',
          'Stored XSS saves the malicious script on the server so it triggers for every user viewing that content'
        ],
        optionsRu: [
          'Хранимый XSS выполняется только на сервере БД, а не в браузере',
          'Хранимый XSS требует физического доступа к клавиатуре жертвы',
          'Отражённый XSS сохраняется в таблицах БД для всех последующих посетителей',
          'При хранимом XSS вредоносный сценарий сохраняется на сервере и срабатывает у каждого открывшего страницу пользователя'
        ],
        answer: 3,
        expEn: 'Stored XSS persists in server storage (such as comments or profiles), whereas Reflected XSS bounces off a single crafted request.',
        expRu: 'Хранимый XSS закрепляется в хранилище сервера (например, в комментариях), тогда как отражённый срабатывает из одного поддельного запроса.'
      },
      {
        num: 16,
        section: 'M01–M06',
        topicRef: 'lec10',
        qEn: 'Why did OWASP Top 10:2025 elevate Software Supply Chain Failures as a major application risk category?',
        qRu: 'Почему в рейтинге OWASP Top 10:2025 категория ошибок цепочки поставок ПО (Software Supply Chain Failures) выделена как критический риск?',
        options: [
          'Compromising a single upstream library, build tool, or browser extension can cascade into thousands of downstream applications',
          'Modern applications no longer use open-source dependencies or package managers',
          'Supply chain attacks only target physical Ethernet cables in data centers',
          'Static analysis tools have eliminated all injection flaws worldwide'
        ],
        optionsRu: [
          'Компрометация одной внешней библиотеки, сборочного инструмента или расширения затрагивает тысячи зависимых приложений',
          'Современные приложения больше не используют сторонние библиотеки и менеджеры пакетов',
          'Атаки на цепочку поставок затрагивают только физические кабели Ethernet в ЦОД',
          'Инструменты статического анализа полностью устранили уязвимости инъекций во всём мире'
        ],
        answer: 0,
        expEn: 'Incidents like XZ Utils and malicious npm packages show how upstream dependency tampering scales across entire ecosystems.',
        expRu: 'Инциденты вроде XZ Utils и заражённых пакетов npm показали, что взлом одной зависимости масштабируется на всю экосистему.'
      },
      {
        num: 17,
        section: 'M01–M06',
        topicRef: 'm05',
        qEn: 'What key security improvement does WPA3-Personal (SAE) provide over WPA2-PSK?',
        qRu: 'Какое ключевое преимущество в безопасности обеспечивает WPA3-Personal (SAE) по сравнению с WPA2-PSK?',
        options: [
          'Forward secrecy and resistance against offline dictionary attacks on captured handshakes',
          'Elimination of all wireless encryption keys in favor of MAC filtering',
          'Automatic fallback to WEP for legacy IoT sensors',
          'Unencrypted broadcast of all client traffic on 6 GHz channels'
        ],
        optionsRu: [
          'Прямую секретность и устойчивость к автономному перебору по словарю перехваченного рукопожатия',
          'Отказ от всех ключей шифрования в пользу фильтрации по MAC-адресам',
          'Автоматический откат на WEP для старых IoT-датчиков',
          'Передачу всего клиентского трафика в открытом виде на частоте 6 ГГц'
        ],
        answer: 0,
        expEn: 'WPA3 SAE (Dragonfly) derives fresh session keys interactively, preventing attackers from cracking passwords offline from sniffed frames.',
        expRu: 'Протокол SAE (Dragonfly) в WPA3 формирует свежие ключи в интерактивном обмене, делая невозможным офлайн-подбор пароля.'
      },
      {
        num: 18,
        section: 'M01–M06',
        topicRef: 'lec04',
        qEn: 'What underlying flaw in the WPA2 4-way handshake enabled the 2017 KRACK attack?',
        qRu: 'Какая уязвимость в четырёхэтапном рукопожатии WPA2 сделала возможной атаку KRACK в 2017 году?',
        options: [
          'Hardcoded admin credentials inside enterprise RADIUS servers',
          'Weak 40-bit RC4 initialization vectors in AES-CCMP',
          'Absence of SSID broadcasting on dual-band routers',
          'Replaying message 3 forced clients to reinstall an in-use key and reset the nonce counter'
        ],
        optionsRu: [
          'Жёстко зашитые учётные данные администратора на корпоративных серверах RADIUS',
          'Слабые 40-битные векторы инициализации RC4 в режиме AES-CCMP',
          'Отключение широковещательной рассылки SSID на двухдиапазонных роутерах',
          'Повторная отправка 3-го сообщения заставляла клиент переустановить текущий ключ и сбросить счётчик nonce'
        ],
        answer: 3,
        expEn: 'Resetting the nonce while reusing the same pairwise key allows an attacker to decrypt or forge wireless frames.',
        expRu: 'Сброс счётчика nonce при повторном использовании того же ключа позволяет атакующему расшифровывать или подделывать кадры.'
      },
      {
        num: 19,
        section: 'M01–M06',
        topicRef: 'lec04',
        qEn: 'How do wireless engineers reduce RF signal leakage outside a building perimeter while maintaining indoor coverage?',
        qRu: 'Как инженеры беспроводных сетей снижают утечку радиосигнала за пределы здания при сохранении качественного покрытия внутри?',
        options: [
          'By deploying a single maximum-power access point in the center of the roof',
          'By deploying multiple lower-power access points tuned for indoor cell boundaries',
          'By disabling encryption and hiding the SSID string',
          'By replacing 5 GHz and 6 GHz radios with 2.4 GHz omnidirectional boosters'
        ],
        optionsRu: [
          'Устанавливая одну точку доступа максимальной мощности в центре крыши',
          'Размещая несколько точек доступа с пониженной мощностью, настроенных под границы помещений',
          'Отключая шифрование и скрывая строку SSID',
          'Заменяя диапазоны 5 и 6 ГГц на мощные всенаправленные усилители 2,4 ГГц'
        ],
        answer: 1,
        expEn: 'Several low-power APs provide reliable indoor coverage without broadcasting strong signals out into parking lots or streets.',
        expRu: 'Несколько точек доступа с пониженной мощностью обеспечивают связь внутри офиса, не излучая лишний сигнал на улицу.'
      },
      {
        num: 20,
        section: 'M01–M06',
        topicRef: 'lec06',
        qEn: 'Why was the BlueBorne Bluetooth attack particularly dangerous for mobile endpoints?',
        qRu: 'Почему атака BlueBorne через Bluetooth представляла особую опасность для мобильных устройств?',
        options: [
          'It required the user to install a trojanized APK from an unofficial store first',
          'It only affected devices connected to a corporate VPN gateway',
          'It could compromise devices over the air without pairing or user interaction',
          'It required physical USB-C tethering to a compromised laptop'
        ],
        optionsRu: [
          'Она требовала предварительной установки заражённого APK из стороннего магазина',
          'Она затрагивала только устройства, подключённые к корпоративному VPN-шлюзу',
          'Она позволяла взламывать устройства по воздуху без сопряжения и участия пользователя',
          'Она требовала физического подключения кабелем USB-C к заражённому ноутбуку'
        ],
        answer: 2,
        expEn: 'BlueBorne exploited OS Bluetooth stack bugs over the air as long as Bluetooth was enabled, with zero pairing required.',
        expRu: 'BlueBorne использовала уязвимости стека Bluetooth по радиоканалу на устройствах с включённым Bluetooth без этапа сопряжения.'
      },
      {
        num: 21,
        section: 'M01–M06',
        topicRef: 'm06',
        qEn: 'How does an inline Intrusion Prevention System (IPS) respond differently from a passive Intrusion Detection System (IDS)?',
        qRu: 'Чем реакция встроенной системы предотвращения вторжений (IPS) отличается от пассивной системы обнаружения (IDS)?',
        options: [
          'An IPS only archives logs for monthly manual review without touching traffic',
          'An IPS replaces the corporate DNS server for all internal clients',
          'An IPS operates solely by encrypting endpoint hard drives',
          'An IPS sits in the traffic path and can actively drop malicious packets or send TCP resets'
        ],
        optionsRu: [
          'IPS лишь архивирует журналы для ежемесячной ручной проверки, не влияя на трафик',
          'IPS заменяет собой корпоративный DNS-сервер для всех внутренних клиентов',
          'IPS работает исключительно за счёт шифрования жёстких дисков рабочих станций',
          'IPS стоит в разрыве трафика и может активно отбрасывать вредоносные пакеты или разрывать сессии TCP RESET'
        ],
        answer: 3,
        expEn: 'Unlike a passive IDS listening on a span port, an inline IPS can block threats in real time.',
        expRu: 'В отличие от пассивной IDS на зеркалированном порту, IPS находится в потоке трафика и блокирует атаки в реальном времени.'
      },
      {
        num: 22,
        section: 'M01–M06',
        topicRef: 'm06',
        qEn: 'What is the primary architectural function of a reverse proxy deployed in front of public web servers?',
        qRu: 'Какова основная архитектурная функция обратного прокси-сервера (reverse proxy), размещённого перед публичными веб-серверами?',
        options: [
          'Receiving external client requests on behalf of backend servers to handle TLS, caching, and filtering',
          'Monitoring employee outbound browsing from internal desktops only',
          'Assigning dynamic IPv4 addresses to wireless guests via DHCP',
          'Replacing local NTFS access control lists on file servers'
        ],
        optionsRu: [
          'Приём внешних запросов от имени внутренних серверов для терминации TLS, кэширования и фильтрации',
          'Контроль исключительно исходящего веб-трафика сотрудников с офисных ПК',
          'Выдача динамических IPv4-адресов гостевым беспроводным клиентам по DHCP',
          'Замена локальных списков контроля доступа NTFS на файловых серверах'
        ],
        answer: 0,
        expEn: 'A reverse proxy shields backend servers by terminating external connections, balancing load, and applying WAF/security policies.',
        expRu: 'Обратный прокси защищает внутренние серверы, принимая внешние подключения, балансируя нагрузку и применяя правила фильтрации.'
      },
      {
        num: 23,
        section: 'M01–M06',
        topicRef: 'm06',
        qEn: 'Why are internet-facing web and mail servers isolated in a Demilitarized Zone (DMZ) rather than placed on the internal LAN?',
        qRu: 'Почему публичные веб- и почтовые серверы изолируют в демилитаризованной зоне (DMZ), а не размещают в основной внутренней сети?',
        options: [
          'So that external servers can bypass firewall rules and reach domain controllers freely',
          'To contain a breach of an exposed server and block direct lateral movement into internal assets',
          'Because DMZ switches operate without MAC addresses or VLAN tags',
          'To eliminate the need for TLS certificates on public websites'
        ],
        optionsRu: [
          'Чтобы внешние серверы могли свободно обращаться к контроллерам домена в обход межсетевого экрана',
          'Чтобы локализовать взлом публичного сервера и пресечь прямой переход во внутреннюю сеть',
          'Потому что коммутаторы в DMZ работают без MAC-адресов и тегов VLAN',
          'Чтобы отказаться от использования TLS-сертификатов на публичных сайтах'
        ],
        answer: 1,
        expEn: 'A DMZ creates a segmented buffer zone with strict firewall policies between untrusted external traffic and the internal network.',
        expRu: 'DMZ создаёт изолированный буферный сегмент со строгими правилами фильтрации между внешним интернетом и внутренней сетью.'
      },
      {
        num: 24,
        section: 'M07–M10',
        topicRef: 'm07',
        qEn: 'Which Windows Registry root hive stores machine-wide hardware, service, and driver settings applied across all local user accounts?',
        qRu: 'Какой корневой раздел реестра Windows хранит общесистемные настройки оборудования, служб и драйверов, общие для всех учётных записей?',
        options: [
          'HKEY_CURRENT_USER (HKCU)',
          'HKEY_CURRENT_CONFIG (HKCC) user desktop theme only',
          'HKEY_LOCAL_MACHINE (HKLM)',
          'HKEY_USERS (HKU) temporary browser cache'
        ],
        optionsRu: [
          'HKEY_CURRENT_USER (HKCU)',
          'HKEY_CURRENT_CONFIG (HKCC) только для темы рабочего стола',
          'HKEY_LOCAL_MACHINE (HKLM)',
          'HKEY_USERS (HKU) для временного кэша браузера'
        ],
        answer: 2,
        expEn: 'HKLM stores system-wide operating system, hardware, and service configuration independent of which user logs in.',
        expRu: 'Раздел HKLM содержит общесистемные параметры ОС, оборудования и служб независимо от вошедшего пользователя.'
      },
      {
        num: 25,
        section: 'M07–M10',
        topicRef: 'm07',
        qEn: 'A user accesses a Windows folder over the network where Share permissions grant Full Control, but NTFS permissions grant only Read. What is the effective access?',
        qRu: 'Пользователь подключается по сети к общей папке Windows, где разрешения общего доступа (Share) дают Полный доступ, а NTFS — только Чтение. Какие права будут действовать?',
        options: [
          'Full Control, because Share permissions always override NTFS',
          'Read only, because effective network access is the most restrictive intersection of Share and NTFS',
          'Modify, because Windows averages both permission sets',
          'No access, because conflicting permissions automatically lock the account'
        ],
        optionsRu: [
          'Полный доступ, так как сетевые разрешения всегда перекрывают NTFS',
          'Только чтение, так как при сетевом доступе действует наиболее строгое пересечение Share и NTFS',
          'Изменение, так как Windows усредняет оба набора разрешений',
          'Доступ запрещён, поскольку конфликт прав автоматически блокирует учётную запись'
        ],
        answer: 1,
        expEn: 'When accessing a Windows share remotely, Windows evaluates Share and NTFS permissions independently and applies the most restrictive result.',
        expRu: 'При удалённом доступе к сетевой папке Windows объединяет права Share и NTFS по принципу наименьших (наиболее строгих) привилегий.'
      },
      {
        num: 26,
        section: 'M07–M10',
        topicRef: 'm07',
        qEn: 'Why do forensic analysts examine NTFS Alternate Data Streams (ADS) on Windows systems?',
        qRu: 'Почему специалисты по анализу инцидентов проверяют альтернативные потоки данных NTFS (ADS) в системах Windows?',
        options: [
          'ADS allow hidden payloads or origin metadata like Zone.Identifier to attach to files without changing visible size',
          'ADS automatically convert Linux ext4 partitions into FAT32',
          'ADS store plaintext BIOS passwords inside RAM',
          'ADS disable Windows Defender kernel drivers permanently'
        ],
        optionsRu: [
          'ADS позволяют прикреплять к файлу метаданные вроде Zone.Identifier или скрытые данные без изменения видимого размера',
          'ADS автоматически преобразуют разделы Linux ext4 в FAT32',
          'ADS хранят пароли BIOS в открытом виде в оперативной памяти',
          'ADS навсегда отключают драйверы ядра Защитника Windows'
        ],
        answer: 0,
        expEn: 'NTFS ADS associate secondary streams with a file, serving both legitimate metadata (Mark of the Web) and concealment techniques.',
        expRu: 'Альтернативные потоки NTFS привязывают дополнительные данные к файлу и используются как для метки Zone.Identifier, так и для сокрытия файлов.'
      },
      {
        num: 27,
        section: 'M07–M10',
        topicRef: 'm08',
        qEn: 'Under the Linux Filesystem Hierarchy Standard (FHS), which directories store host configuration files and variable log files respectively?',
        qRu: 'Какие каталоги в стандарте иерархии файловой системы Linux (FHS) предназначены для конфигурационных файлов узла и изменяемых журналов соответственно?',
        options: [
          '/bin and /usr/include',
          '/home and /proc',
          '/etc and /var/log',
          '/dev and /mnt'
        ],
        optionsRu: [
          '/bin и /usr/include',
          '/home и /proc',
          '/etc и /var/log',
          '/dev и /mnt'
        ],
        answer: 2,
        expEn: 'In Linux FHS, /etc holds system configuration files while /var/log stores system and service log files.',
        expRu: 'По стандарту FHS системные конфигурации размещаются в /etc, а журналы служб и ядра — в /var/log.'
      },
      {
        num: 28,
        section: 'M07–M10',
        topicRef: 'm08',
        qEn: 'In Linux, what permissions does running "chmod 750 report.sh" assign to the owner, group, and others?',
        qRu: 'Какие права доступа устанавливает команда «chmod 750 report.sh» для владельца, группы и остальных пользователей в Linux?',
        options: [
          'Owner: read-only; Group: read-write; Others: execute',
          'Owner: read-write; Group: read-only; Others: read-only',
          'Owner: full access; Group: full access; Others: read-only',
          'Owner: read, write, execute; Group: read, execute; Others: no access'
        ],
        optionsRu: [
          'Владелец: только чтение; группа: чтение и запись; остальные: выполнение',
          'Владелец: чтение и запись; группа: только чтение; остальные: только чтение',
          'Владелец: полный доступ; группа: полный доступ; остальные: только чтение',
          'Владелец: чтение, запись, выполнение; группа: чтение и выполнение; остальные: нет прав'
        ],
        answer: 3,
        expEn: 'Octal 7 = rwx (4+2+1), 5 = r-x (4+1), and 0 = --- (no permissions).',
        expRu: 'Восьмеричная запись 7 = rwx (4+2+1), 5 = r-x (4+1), а 0 = --- (отсутствие прав).'
      },
      {
        num: 29,
        section: 'M07–M10',
        topicRef: 'm08',
        qEn: 'Why do Linux administrators run "apt-get update" before installing packages and verify repository GPG signatures?',
        qRu: 'Зачем администраторы Linux выполняют «apt-get update» перед установкой пакетов и полагаются на GPG-подписи репозиториев?',
        options: [
          'To refresh package metadata from trusted repositories whose signatures verify integrity and authenticity',
          'To reformat the root partition and recompile the Linux kernel',
          'To bypass user privilege checks so standard accounts can overwrite /etc/shadow',
          'To disable firewall filtering on TCP port 22 automatically'
        ],
        optionsRu: [
          'Чтобы обновить индекс пакетов из доверенных репозиториев, чьи подписи подтверждают целостность и подлинность',
          'Чтобы переформатировать корневой раздел и перекомпилировать ядро Linux',
          'Чтобы обойти проверку привилегий и позволить обычным пользователям менять /etc/shadow',
          'Чтобы автоматически отключить фильтрацию брандмауэра на порту TCP 22'
        ],
        answer: 0,
        expEn: 'Signed package indexes ensure the downloaded software matches the publisher release and has not been tampered with in transit.',
        expRu: 'Подписанные метаданные гарантируют, что загружаемые пакеты соответствуют релизу издателя и не были подменены.'
      },
      {
        num: 30,
        section: 'M07–M10',
        topicRef: 'm09',
        qEn: 'How does Endpoint Detection and Response (EDR) improve threat visibility compared with traditional signature-only antivirus?',
        qRu: 'За счёт чего системы EDR повышают видимость угроз по сравнению с традиционным сигнатурным антивирусом?',
        options: [
          'By blocking all internet traffic whenever a browser opens a TLS website',
          'By continuously recording endpoint process, file, and network telemetry to spot behavioral anomalies and isolate hosts',
          'By replacing user passwords with static four-digit PIN codes',
          'By storing all system logs exclusively inside unencrypted browser cookies'
        ],
        optionsRu: [
          'За счёт полной блокировки интернета при открытии любого сайта по TLS',
          'За счёт непрерывного сбора телеметрии процессов, файлов и сети для выявления аномального поведения и изоляции узла',
          'За счёт замены паролей пользователей на статические четырёхзначные PIN-коды',
          'За счёт хранения всех журналов системы исключительно в незашифрованных cookie браузера'
        ],
        answer: 1,
        expEn: 'EDR captures behavioral telemetry across endpoints, enabling analysts to detect fileless or novel attacks and contain compromised hosts.',
        expRu: 'EDR фиксирует телеметрию поведения на конечных точках, позволяя выявлять бесфайловые атаки и оперативно изолировать узел.'
      },
      {
        num: 31,
        section: 'M07–M10',
        topicRef: 'm09',
        qEn: 'What security benefits result from pairing application allowlisting (such as AppLocker) with BitLocker and a TPM chip?',
        qRu: 'Какой совокупный защитный эффект даёт сочетание белых списков приложений (например, AppLocker) с BitLocker и модулем TPM?',
        options: [
          'It eliminates the need for network firewalls and vulnerability patching',
          'It grants every standard user permanent domain administrator rights',
          'Allowlisting blocks unapproved binaries from running, while BitLocker+TPM protects stored data and boot integrity',
          'It converts symmetric disk encryption keys into public DNS TXT records'
        ],
        optionsRu: [
          'Это полностью отменяет необходимость в сетевых экранах и установке обновлений',
          'Это выдаёт каждому обычному пользователю постоянные права администратора домена',
          'Белые списки запрещают запуск неутверждённых программ, а BitLocker с TPM защищают данные на диске и целостность загрузки',
          'Это преобразует симметричные ключи шифрования диска в публичные TXT-записи DNS'
        ],
        answer: 2,
        expEn: 'Allowlisting prevents unauthorized code execution at runtime, while BitLocker with TPM guards data at rest against physical theft.',
        expRu: 'Белые списки ограничивают запуск постороннего ПО, а BitLocker в связке с TPM защищает данные на диске при физическом хищении.'
      },
      {
        num: 32,
        section: 'M07–M10',
        topicRef: 'm09',
        qEn: 'In the 3-2-1-1-0 backup standard designed to survive ransomware, what do the trailing "1" and "0" signify?',
        qRu: 'Что означают последние две цифры («1» и «0») в современном правиле резервного копирования 3-2-1-1-0 для защиты от программ-вымогателей?',
        options: [
          '1 local USB copy on the server and 0 encryption keys applied',
          '1 weekly full backup and 0 incremental snapshots',
          '1 cloud region only and 0 offline media copies',
          '1 immutable or offline air-gapped copy and 0 verification errors confirmed by restore testing'
        ],
        optionsRu: [
          '1 локальная USB-копия на сервере и 0 применённых ключей шифрования',
          '1 еженедельная полная копия и 0 инкрементальных снимков',
          '1 облачный регион и 0 автономных носителей',
          '1 неизменяемая или автономная (air-gapped) копия и 0 ошибок после проверки восстановления'
        ],
        answer: 3,
        expEn: '3-2-1-1-0 extends 3-2-1 by requiring at least one immutable/air-gapped copy that malware cannot alter and zero untested or failed backups.',
        expRu: '3-2-1-1-0 дополняет схему 3-2-1 требованием минимум 1 неизменяемой или офлайн-копии и 0 ошибок при регулярной проверке восстановления.'
      },
      {
        num: 33,
        section: 'M07–M10',
        topicRef: 'm10',
        qEn: 'Which three orthogonal dimensions form the McCumber Cube model for information security?',
        qRu: 'Какие три ортогональных измерения образуют модель куба Маккамбера в информационной безопасности?',
        options: [
          'Confidentiality/Integrity/Availability, Data States (at rest, in transit, in use), and Safeguards (technology, policy, people)',
          'Routers, Switches, and Firewalls across three OSI layers',
          'Prevention, Penetration Testing, and Marketing Compliance',
          'Windows Registry, Linux FHS, and Cloud Serverless Functions'
        ],
        optionsRu: [
          'Цели безопасности (CIA), состояния данных (хранение, передача, обработка) и меры защиты (технологии, политики, люди)',
          'Маршрутизаторы, коммутаторы и межсетевые экраны на трёх уровнях OSI',
          'Профилактика, тестирование на проникновение и маркетинговый комплаенс',
          'Реестр Windows, структура FHS Linux и бессерверные облачные функции'
        ],
        answer: 0,
        expEn: 'The McCumber Cube maps security principles (CIA) across all three data states using technical, policy, and human countermeasures.',
        expRu: 'Куб Маккамбера связывает свойства CIA со всеми тремя состояниями данных через технологические, организационные и кадровые меры.'
      },
      {
        num: 34,
        section: 'M07–M10',
        topicRef: 'm10',
        qEn: 'Which pairing correctly aligns each of the three data states with its standard protective mechanism?',
        qRu: 'Какое соответствие верно связывает каждое из трёх состояний данных с типовым механизмом его защиты?',
        options: [
          'At rest: DNSSEC; In transit: BitLocker; In use: RAID 0',
          'At rest: Full-disk encryption (AES); In transit: TLS/IPsec; In use: Confidential computing / hardware enclaves',
          'At rest: ARP inspection; In transit: AppLocker; In use: Cold backup',
          'At rest: ICMP filtering; In transit: NTFS ADS; In use: SNMP traps'
        ],
        optionsRu: [
          'В покое: DNSSEC; при передаче: BitLocker; в обработке: RAID 0',
          'В покое: шифрование дисков/БД (AES); при передаче: TLS/IPsec; в обработке: конфиденциальные вычисления и анклавы',
          'В покое: проверка ARP; при передаче: AppLocker; в обработке: холодный бэкап',
          'В покое: фильтрация ICMP; при передаче: NTFS ADS; в обработке: SNMP-ловушки'
        ],
        answer: 1,
        expEn: 'Data at rest uses storage encryption, data in transit uses encrypted tunnels like TLS/IPsec, and data in use leverages hardware enclaves.',
        expRu: 'Данные в покое шифруются на носителях, при передаче защищаются протоколами вроде TLS/IPsec, а при обработке — аппаратными анклавами.'
      },
      {
        num: 35,
        section: 'M07–M10',
        topicRef: 'lec01',
        qEn: 'In the three-tier information security regime model, which three sublevels compose the software-hardware level?',
        qRu: 'Какие три подуровня входят в состав программно-технического уровня в трёхуровневой модели режима информационной безопасности?',
        options: [
          'Legislative, diplomatic, and judicial',
          'Strategic, operational, and reputational',
          'Public, internal, and confidential',
          'Physical, technical (hardware), and program (software)'
        ],
        optionsRu: [
          'Законодательный, дипломатический и судебный',
          'Стратегический, операционный и репутационный',
          'Публичный, внутренний и конфиденциальный',
          'Физический, технический (аппаратный) и программный'
        ],
        answer: 3,
        expEn: 'Below the legislative and administrative levels, the software-hardware level divides into physical, technical, and software controls.',
        expRu: 'Ниже законодательного и административного уровней программно-технический уровень делится на физический, технический и программный подуровни.'
      },
      {
        num: 36,
        section: 'M07–M10',
        topicRef: 'lec01',
        qEn: 'Under the ITU-T X.800 security architecture, what is the purpose of the traffic supplementation (traffic padding) mechanism?',
        qRu: 'Каково назначение механизма дополнения трафика (traffic padding) в архитектуре безопасности ITU-T X.800?',
        options: [
          'Compressing plaintext files to reduce disk storage quotas',
          'Assigning digital notarization timestamps to legal contracts',
          'Obscuring packet sizes and traffic volume patterns to defeat traffic analysis',
          'Accelerating DHCP address assignment across enterprise VLANs'
        ],
        optionsRu: [
          'Сжатие открытых файлов для экономии дисковых квот',
          'Присвоение меток нотариального времени юридическим контрактам',
          'Сокрытие размеров пакетов и интенсивности обмена для противодействия анализу трафика',
          'Ускорение выдачи адресов DHCP в корпоративных VLAN'
        ],
        answer: 2,
        expEn: 'Traffic padding adds dummy bits or packets to mask real communication volume and timing from passive observers.',
        expRu: 'Дополнение трафика выравнивает размер и частоту передачи данных, не позволяя наблюдателю анализировать активность канала.'
      },
      {
        num: 37,
        section: 'M07–M10',
        topicRef: 'lec01',
        qEn: 'Under Kazakhstan Law "On National Security", what is the general foreign ownership cap for a legal entity owning a telecom operator with terrestrial lines?',
        qRu: 'Какой предельный лимит доли иностранного участия установлен Законом РК «О национальной безопасности» для оператора связи, владеющего наземными линиями?',
        options: [
          '49%',
          '20%',
          '10%',
          '75%'
        ],
        optionsRu: [
          '49%',
          '20%',
          '10%',
          '75%'
        ],
        answer: 0,
        expEn: 'Kazakhstan law sets 49% for terrestrial-line telecom operators, 20% for mass media entities, and a 10% consent threshold for long-distance/international operators.',
        expRu: 'Закон РК устанавливает предел 49% для операторов наземных линий связи, 20% для СМИ и порог согласования 10% для междугородних/международных операторов.'
      },
      {
        num: 38,
        section: 'M11–M13',
        topicRef: 'm11',
        qEn: 'What core principle defines a Defense-in-Depth security architecture?',
        qRu: 'Какой ключевой принцип лежит в основе архитектуры эшелонированной защиты (Defense-in-Depth)?',
        options: [
          'Relying on a single high-capacity perimeter firewall so internal controls are unnecessary',
          'Using identical software products from one vendor at every network hop',
          'Layering independent technical, administrative, and physical controls so one failure does not cause total compromise',
          'Disabling logging on internal servers to maximize CPU throughput'
        ],
        optionsRu: [
          'Опора на один мощный периметровый экран, исключающая потребность во внутренних мерах',
          'Использование одинакового ПО одного поставщика на каждом узле сети',
          'Построение нескольких независимых слоёв защиты (технических, организационных, физических) на случай отказа одного из них',
          'Отключение журналирования на внутренних серверах ради роста производительности'
        ],
        answer: 2,
        expEn: 'Defense-in-Depth assumes any single control can fail, so multiple overlapping layers delay and contain attackers.',
        expRu: 'Эшелонированная защита исходит из возможного отказа отдельного барьера и выстраивает серию перекрывающих друг друга рубежей.'
      },
      {
        num: 39,
        section: 'M11–M13',
        topicRef: 'm11',
        qEn: 'In the governance hierarchy (Policy -> Standard -> Procedure -> Guideline), which document establishes mandatory, technology-specific rules such as minimum cipher lengths?',
        qRu: 'Какой документ в иерархии управления безопасностью (Политика -> Стандарт -> Процедура -> Рекомендация) задаёт обязательные конкретные требования вроде минимальной длины ключа?',
        options: [
          'Guideline',
          'Standard',
          'Procedure',
          'Incident post-mortem'
        ],
        optionsRu: [
          'Рекомендация (Guideline)',
          'Стандарт (Standard)',
          'Процедура (Procedure)',
          'Постмортем инцидента'
        ],
        answer: 1,
        expEn: 'Standards translate high-level Policies into mandatory, measurable technical requirements; Guidelines are advisory and Procedures are step-by-step.',
        expRu: 'Стандарты конкретизируют общую политику в виде обязательных измеримых требований, тогда как рекомендации необязательны, а процедуры описывают шаги.'
      },
      {
        num: 40,
        section: 'M11–M13',
        topicRef: 'm11',
        qEn: 'In a Business Impact Analysis (BIA), which mathematical relationship must hold between Recovery Time Objective (RTO) and Maximum Tolerable Downtime (MTD)?',
        qRu: 'Какое соотношение должно соблюдаться между целевым временем восстановления (RTO) и максимально допустимым простоем (MTD) при анализе влияния на бизнес (BIA)?',
        options: [
          'RTO must always be at least twice MTD',
          'RTO and MTD are unrelated to service continuity',
          'RTO must equal RPO plus annual hardware depreciation',
          'RTO must be strictly less than MTD (RTO < MTD)'
        ],
        optionsRu: [
          'RTO должно быть как минимум вдвое больше MTD',
          'RTO и MTD не связаны с непрерывностью работы сервисов',
          'RTO должно равняться сумме RPO и годовой амортизации оборудования',
          'RTO должно быть строго меньше MTD (RTO < MTD)'
        ],
        answer: 3,
        expEn: 'Systems must be restored (RTO) before the outage crosses the threshold where business survival is threatened (MTD).',
        expRu: 'Восстановление системы (RTO) должно завершиться раньше, чем простой достигнет критического порога выживаемости бизнеса (MTD).'
      },
      {
        num: 41,
        section: 'M11–M13',
        topicRef: 'm11',
        qEn: 'Which disaster recovery facility provides pre-installed servers, power, and network connectivity without live real-time data synchronization?',
        qRu: 'Какой тип резервной площадки аварийного восстановления оснащён серверами, питанием и каналами связи, но не имеет непрерывной синхронизации данных в реальном времени?',
        options: [
          'Hot site',
          'Cold site',
          'Air-gapped tape vault',
          'Warm site'
        ],
        optionsRu: [
          'Горячая площадка (Hot site)',
          'Холодная площадка (Cold site)',
          'Автономное хранилище магнитных лент',
          'Тёплая площадка (Warm site)'
        ],
        answer: 3,
        expEn: 'A warm site has hardware and connectivity ready to receive restored backups, sitting between empty cold sites and live-synced hot sites.',
        expRu: 'Тёплая площадка уже располагает оборудованием и связью для развёртывания резервных копий, занимая промежуточное место между холодной и горячей.'
      },
      {
        num: 42,
        section: 'M11–M13',
        topicRef: 'm12',
        qEn: 'How does a physical security mantrap (access vestibule) prevent tailgating into a restricted data center?',
        qRu: 'Каким образом шлюзовая кабина (mantrap) предотвращает несанкционированный проход вслед за сотрудником («на плечах») в защищённый ЦОД?',
        options: [
          'It uses interlocked dual doors where the outer door must lock before the inner door unlocks after verification',
          'It disables all CCTV cameras inside the lobby to protect privacy',
          'It replaces badge readers with an open revolving glass turnstile',
          'It broadcasts the facility Wi-Fi password on an exterior display'
        ],
        optionsRu: [
          'Используются сблокированные двойные двери: внутренняя открывается только после закрытия внешней и проверки личности',
          'Отключаются все камеры видеонаблюдения в вестибюле для сохранения приватности',
          'Считыватели пропусков заменяются на открытый вращающийся турникет',
          'Пароль от корпоративного Wi-Fi выводится на внешний экран у входа'
        ],
        answer: 0,
        expEn: 'Interlocked vestibule doors isolate one person at a time and enforce authentication before opening the secure interior door.',
        expRu: 'Механизм шлюза с взаимной блокировкой дверей изолирует одного входящего и требует подтверждения допуска до открытия внутренней двери.'
      },
      {
        num: 43,
        section: 'M11–M13',
        topicRef: 'm12',
        qEn: 'Which combination of steps represents standard control-plane hardening for an enterprise router?',
        qRu: 'Какой набор мер соответствует стандартному усилению безопасности (hardening) плоскости управления корпоративного маршрутизатора?',
        options: [
          'Enable Telnet globally, use default SNMP community strings, and leave unused ports active',
          'Enforce SSH over Telnet, encrypt local passwords, restrict VTY lines via ACLs, and disable unused interfaces/services',
          'Configure RAID 0 across flash storage and enable anonymous HTTP management',
          'Disable routing authentication and broadcast CDP frames toward the ISP'
        ],
        optionsRu: [
          'Включить Telnet глобально, использовать стандартные строки SNMP и оставить неиспользуемые порты активными',
          'Заменить Telnet на SSH, зашифровать локальные пароли, ограничить VTY списками ACL и отключить лишние интерфейсы и службы',
          'Настроить RAID 0 на флеш-памяти и открыть управление по анонимному HTTP',
          'Отключить аутентификацию маршрутизации и рассылать CDP-кадры в сторону провайдера'
        ],
        answer: 1,
        expEn: 'Router hardening removes plaintext management protocols, locks down administrative access with ACLs, and shuts down unneeded surfaces.',
        expRu: 'Усиление маршрутизатора включает отказ от открытых протоколов управления, ограничение доступа по ACL и отключение лишних служб.'
      },
      {
        num: 44,
        section: 'M11–M13',
        topicRef: 'm12',
        qEn: 'Which RAID level combines block-level striping with double distributed parity so an array can survive two simultaneous disk failures?',
        qRu: 'Какой уровень RAID сочетает поблочное чередование (striping) с двойной распределённой чётностью, выдерживая одновременный выход из строя двух дисков?',
        options: [
          'RAID 0',
          'RAID 1',
          'RAID 6',
          'RAID 5'
        ],
        optionsRu: [
          'RAID 0',
          'RAID 1',
          'RAID 6',
          'RAID 5'
        ],
        answer: 2,
        expEn: 'RAID 6 uses two independent parity blocks per stripe, tolerating up to two failed drives whereas RAID 5 tolerates only one.',
        expRu: 'RAID 6 хранит два блока чётности на полосу, выдерживая отказ двух дисков одновременно, в отличие от одного диска у RAID 5.'
      },
      {
        num: 45,
        section: 'M11–M13',
        topicRef: 'm12',
        qEn: 'Approximately how much total downtime per year is permitted under a "Five Nines" (99.999%) availability target?',
        qRu: 'Какой примерно суммарный простой в год допускается при целевом уровне доступности «пять девяток» (99,999%)?',
        options: [
          'About 52.6 minutes per year',
          'About 5.26 minutes per year',
          'About 8.76 hours per year',
          'About 3.65 days per year'
        ],
        optionsRu: [
          'Около 52,6 минуты в год',
          'Около 5,26 минуты в год',
          'Около 8,76 часа в год',
          'Около 3,65 дня в год'
        ],
        answer: 1,
        expEn: '0.001% of 525,600 minutes in a 365-day year equals approximately 5.26 minutes of allowable downtime.',
        expRu: '0,001% от 525 600 минут в году составляет около 5,26 минуты допустимого простоя.'
      },
      {
        num: 46,
        section: 'M11–M13',
        topicRef: 'm12',
        qEn: 'Why do industrial SCADA/ICS/OT security priorities reverse the traditional corporate IT CIA order?',
        qRu: 'Почему в промышленных системах SCADA/ICS/OT приоритеты триады CIA меняются по сравнению с традиционной корпоративной ИТ-средой?',
        options: [
          'OT networks never connect to sensors, actuators, or physical machinery',
          'Confidentiality of telemetry values is always more urgent than human safety',
          'Industrial controllers natively run full endpoint EDR agents on PLCs',
          'Availability and physical safety take top priority because disruption can halt critical processes or cause physical harm'
        ],
        optionsRu: [
          'Промышленные сети никогда не связаны с датчиками, приводами и физическим оборудованием',
          'Конфиденциальность показаний датчиков всегда важнее безопасности персонала',
          'Промышленные контроллеры ПЛК штатно запускают полноценные агенты EDR',
          'Доступность и физическая безопасность стоят на первом месте, так как сбой грозит остановкой производства или аварией'
        ],
        answer: 3,
        expEn: 'In OT/SCADA systems, uninterrupted deterministic operation and physical safety override data secrecy concerns.',
        expRu: 'В системах OT/SCADA непрерывность и физическая безопасность технологического процесса важнее секретности телеметрии.'
      },
      {
        num: 47,
        section: 'M11–M13',
        topicRef: 'm13',
        qEn: 'Which access control model enforces centrally assigned classification labels and clearances that file owners cannot override?',
        qRu: 'Какая модель управления доступом опирается на централизованно заданные метки секретности и уровни допуска, которые владелец ресурса не может изменить по своему усмотрению?',
        options: [
          'Discretionary Access Control (DAC)',
          'Role-Based Access Control (RBAC) without labels',
          'Mandatory Access Control (MAC)',
          'Peer-to-peer shared password access'
        ],
        optionsRu: [
          'Дискреционное управление доступом (DAC)',
          'Ролевое управление доступом (RBAC) без меток',
          'Мандатное управление доступом (MAC)',
          'Совместный доступ по общему паролю'
        ],
        answer: 2,
        expEn: 'MAC enforces system-wide security policy labels (subject clearance vs object classification) beyond discretionary owner control.',
        expRu: 'В мандатной модели (MAC) доступ определяется политикой меток и допусков системы, а не решением владельца файла.'
      },
      {
        num: 48,
        section: 'M11–M13',
        topicRef: 'm13',
        qEn: 'Within the AAA access control framework, what is the specific role of Accounting?',
        qRu: 'Какова конкретная функция компонента Accounting (учёт) в рамках модели контроля доступа AAA?',
        options: [
          'Recording user sessions, accessed resources, timestamps, and usage metrics for auditing and forensics',
          'Verifying a user biometric fingerprint against a local enclave',
          'Determining whether a role has permission to reboot a firewall',
          'Generating ephemeral Diffie-Hellman session keys during TLS'
        ],
        optionsRu: [
          'Фиксация сеансов пользователей, задействованных ресурсов, времени и объёма операций для аудита и расследований',
          'Сверка биометрического отпечатка пользователя с локальным анклавом',
          'Определение наличия у роли права на перезагрузку межсетевого экрана',
          'Выработка эфемерных ключей Диффи-Хеллмана в ходе сеанса TLS'
        ],
        answer: 0,
        expEn: 'Authentication verifies identity, Authorization grants permissions, and Accounting logs activity for audit and billing.',
        expRu: 'Аутентификация подтверждает личность, авторизация выдаёт права, а учёт (Accounting) протоколирует действия для аудита.'
      },
      {
        num: 49,
        section: 'M11–M13',
        topicRef: 'lec11',
        qEn: 'Which password policy guidance is established by NIST SP 800-63B-4 (August 2025) for single-factor password authentication?',
        qRu: 'Какое требование к однофакторным паролям закреплено в стандарте NIST SP 800-63B-4 (август 2025)?',
        options: [
          'Force users to rotate passwords every 60 days and block paste in login fields',
          'Require at least four special symbols and disallow password managers',
          'Store passwords with unsalted MD5 hashes for faster verification',
          'Support at least 15-character passwords, prohibit arbitrary composition/periodic rotation rules, and check breached password lists'
        ],
        optionsRu: [
          'Обязательная смена паролей каждые 60 дней и запрет вставки текста в поле ввода',
          'Требование минимум четырёх спецсимволов и запрет менеджеров паролей',
          'Хранение паролей в виде MD5-хэшей без соли для ускорения проверки',
          'Поддержка паролей длиной от 15 символов, отказ от принудительной смены по расписанию и проверка по базам утечек'
        ],
        answer: 3,
        expEn: 'NIST SP 800-63B-4 emphasizes password length, screening against known compromises, allowing paste/managers, and dropping periodic rotation.',
        expRu: 'NIST SP 800-63B-4 делает ставку на длину пароля, проверку по скомпрометированным базам, поддержку вставки и отмену регулярной ротации.'
      },
      {
        num: 50,
        section: 'M11–M13',
        topicRef: 'm13',
        qEn: 'How do TACACS+ and RADIUS differ in transport protocol, encryption scope, and AAA architecture?',
        qRu: 'Чем протокол TACACS+ отличается от RADIUS по транспортному протоколу, охвату шифрования и структуре AAA?',
        options: [
          'RADIUS uses TCP port 49 with full packet encryption; TACACS+ uses UDP and leaves payloads plaintext',
          'TACACS+ uses TCP port 49, encrypts the entire payload, and separates AuthN/AuthZ/Acct; RADIUS uses UDP, encrypts only the password, and combines AuthN/AuthZ',
          'Both protocols run strictly over ICMP and do not support authorization',
          'TACACS+ is limited to Wi-Fi WPA2-PSK home routers, while RADIUS handles only router CLI'
        ],
        optionsRu: [
          'RADIUS работает по TCP-порту 49 с полным шифрованием пакета, а TACACS+ использует UDP без шифрования',
          'TACACS+ использует TCP 49, шифрует весь пакет и разделяет AuthN/AuthZ/Acct; RADIUS работает по UDP, шифрует только пароль и объединяет AuthN/AuthZ',
          'Оба протокола работают поверх ICMP и не поддерживают авторизацию',
          'TACACS+ применяется только в домашних роутерах WPA2-PSK, а RADIUS — только для CLI маршрутизаторов'
        ],
        answer: 1,
        expEn: 'TACACS+ separates authentication, authorization, and accounting over encrypted TCP, making it standard for granular network device administration.',
        expRu: 'TACACS+ разделяет функции AAA поверх шифрованного TCP-соединения, обеспечивая гранулярный контроль команд при администрировании устройств.'
      }
    ]
  });
})();
