(function () {
  'use strict';
  window.CSF_TESTS = window.CSF_TESTS || [];

  var questions = [
    // ==================== MID v1 (46 questions: PDF #1–38, #43–50) ====================
    {
      num: 1, section: 'MID v1', topicRef: 'm10',
      qEn: 'What are the three core principles of information security?',
      qRu: 'Каковы три основных принципа информационной безопасности?',
      options: ['Authentication, Integrity, Confidentiality', 'Availability, Integrity, Confidentiality', 'Compliance, Protection, Detection', 'Accountability, Encryption, Authentication'],
      optionsRu: ['Аутентификация, целостность, конфиденциальность', 'Доступность, целостность, конфиденциальность', 'Соответствие требованиям, защита, обнаружение', 'Подотчётность, шифрование, аутентификация'],
      answer: 1,
      expEn: 'The CIA Triad stands for Confidentiality, Integrity, and Availability.',
      expRu: 'Триада CIA включает конфиденциальность (Confidentiality), целостность (Integrity) и доступность (Availability).'
    },
    {
      num: 2, section: 'MID v1', topicRef: 'm18',
      qEn: 'How does encryption contribute to information security?',
      qRu: 'Какой вклад шифрование вносит в информационную безопасность?',
      options: ['It transforms data into unreadable format.', 'It limits access to information.', 'It detects unauthorized access attempts.', 'It removes malware from data.'],
      optionsRu: ['Оно преобразует данные в нечитаемый формат.', 'Оно ограничивает доступ к информации.', 'Оно обнаруживает попытки несанкционированного доступа.', 'Оно удаляет вредоносное ПО из данных.'],
      answer: 0,
      expEn: 'Encryption converts plaintext into ciphertext (an unreadable format) so only holders of the key can read it.',
      expRu: 'Шифрование переводит открытый текст в шифротекст (нечитаемый вид), доступный только при наличии ключа.'
    },
    {
      num: 3, section: 'MID v1', topicRef: 'm10',
      qEn: 'What does information integrity ensure?',
      qRu: 'Что обеспечивает целостность информации?',
      options: ['Data is accurate and unchanged.', 'Unauthorized access is prevented.', 'Data is encrypted for storage.', 'Information is only available during business hours.'],
      optionsRu: ['Данные точны и не изменены.', 'Предотвращён несанкционированный доступ.', 'Данные зашифрованы для хранения.', 'Информация доступна только в рабочее время.'],
      answer: 0,
      expEn: 'Integrity guarantees that data remains accurate, complete, and unaltered by unauthorized parties.',
      expRu: 'Целостность гарантирует точность, полноту и неизменность данных.'
    },
    {
      num: 4, section: 'MID v1', topicRef: 'm10',
      qEn: 'Why is availability crucial in information systems?',
      qRu: 'Почему доступность критически важна в информационных системах?',
      options: ['It keeps systems operational when needed.', 'It restricts access to sensitive users only.', 'It ensures only encrypted data is transmitted.', 'It enables automatic system updates.'],
      optionsRu: ['Она поддерживает работоспособность систем тогда, когда это необходимо.', 'Она ограничивает доступ только для привилегированных пользователей.', 'Она гарантирует передачу только зашифрованных данных.', 'Она включает автоматические обновления системы.'],
      answer: 0,
      expEn: 'Availability ensures authorized users have reliable, timely access to systems and data whenever needed.',
      expRu: 'Доступность гарантирует своевременный доступ к системам и данным для авторизованных пользователей.'
    },
    {
      num: 5, section: 'MID v1', topicRef: 'lec01',
      qEn: 'How does information security differ from cybersecurity?',
      qRu: 'Чем информационная безопасность отличается от кибербезопасности?',
      options: ['Cybersecurity is broader and includes management policies.', 'Information security focuses on data, while cybersecurity deals with networks.', 'Cybersecurity only applies to government agencies.', 'Information security focuses only on physical security.'],
      optionsRu: ['Кибербезопасность шире и включает политики управления.', 'Информационная безопасность фокусируется на данных, тогда как кибербезопасность имеет дело с сетями.', 'Кибербезопасность относится только к госорганам.', 'Информационная безопасность касается только физической защиты.'],
      answer: 1,
      expEn: 'Per the course lectures (L1) and PDF key, information security protects information/data itself (in any form), whereas cybersecurity focuses on protecting networks, connected systems, and cyberspace.',
      expRu: 'Согласно лекциям курса (L1) и ключу PDF, информационная безопасность защищает данные, а кибербезопасность — сети и киберпространство.'
    },
    {
      num: 6, section: 'MID v1', topicRef: 'm13',
      qEn: 'Which of the following is NOT an access control measure?',
      qRu: 'Что из перечисленного НЕ является мерой контроля доступа (access control)?',
      options: ['Passwords', 'Security badges', 'Fingerprint scanners', 'Firewalls'],
      optionsRu: ['Пароли', 'Пропуска / бейджи безопасности', 'Сканеры отпечатков пальцев', 'Межсетевые экраны (Firewalls)'],
      answer: 3,
      expEn: 'Passwords, badges, and fingerprint scanners verify identity/access control, whereas firewalls filter network traffic.',
      expRu: 'Пароли, пропуска и отпечатки относятся к контролю доступа и аутентификации, а файрволы — к сетевой фильтрации.'
    },
    {
      num: 7, section: 'MID v1', topicRef: 'm18',
      qEn: 'What is the primary goal of encryption?',
      qRu: 'Какова основная цель шифрования?',
      options: ['Protect data from unauthorized access.', 'Improve database performance.', 'Detect data corruption.', 'Manage network traffic.'],
      optionsRu: ['Защитить данные от несанкционированного доступа.', 'Повысить производительность базы данных.', 'Обнаружить повреждение данных.', 'Управлять сетевым трафиком.'],
      answer: 0,
      expEn: 'Encryption protects confidentiality so unauthorized parties cannot read intercepted or stolen data.',
      expRu: 'Шифрование защищает конфиденциальность данных от несанкционированного прочтения.'
    },
    {
      num: 8, section: 'MID v1', topicRef: 'm22',
      qEn: 'What is an information security policy?',
      qRu: 'Что такое политика информационной безопасности?',
      options: ['A document outlining security rules.', 'Guidelines to ensure system availability.', 'Procedures for malware detection.', 'A backup strategy for data loss.'],
      optionsRu: ['Документ, определяющий правила безопасности.', 'Рекомендации по обеспечению доступности системы.', 'Процедуры обнаружения вредоносного ПО.', 'Стратегия резервного копирования при потере данных.'],
      answer: 0,
      expEn: 'A security policy is a formal management document defining mandatory security rules and expectations.',
      expRu: 'Политика безопасности — это официальный документ, задающий обязательные правила безопасности в организации.'
    },
    {
      num: 9, section: 'MID v1', topicRef: 'm13',
      qEn: 'Which practice enhances security in an organization?',
      qRu: 'Какая практика повышает безопасность в организации?',
      options: ['Disabling antivirus programs.', 'Storing data on unprotected devices.', 'Applying access control to critical resources.', 'Using simple, easy-to-remember passwords.'],
      optionsRu: ['Отключение антивирусных программ.', 'Хранение данных на незащищённых устройствах.', 'Применение контроля доступа к критическим ресурсам.', 'Использование простых, легко запоминаемых паролей.'],
      answer: 2,
      expEn: 'Enforcing access controls (least privilege/authentication) on critical resources prevents unauthorized exposure.',
      expRu: 'Применение контроля доступа к критически важным ресурсам защищает их от несанкционированного использования.'
    },
    {
      num: 10, section: 'MID v1', topicRef: 'm12',
      qEn: 'How does network segmentation improve security?',
      qRu: 'Как сегментация сети повышает безопасность?',
      options: ['Limits the spread of cyberattacks.', 'Reduces network traffic.', 'Prevents external access.', 'Increases data processing speed.'],
      optionsRu: ['Ограничивает распространение кибератак.', 'Снижает сетевой трафик.', 'Полностью предотвращает внешний доступ.', 'Увеличивает скорость обработки данных.'],
      answer: 0,
      expEn: 'Segmentation isolates functional units into separate zones/VLANs, containing lateral movement if one segment is breached.',
      expRu: 'Сегментация изолирует участки сети друг от друга и сдерживает распространение атаки (lateral movement).'
    },
    {
      num: 11, section: 'MID v1', topicRef: 'm10',
      qEn: 'What are the three main categories of cybersecurity?',
      qRu: 'Каковы три основные категории кибербезопасности?',
      options: ['Prevention, Detection, Response', 'Backup, Restoration, Risk', 'Assessment, Application, Defense', 'Encryption, Authentication, Authorization'],
      optionsRu: ['Предотвращение, обнаружение, реагирование (Prevention, Detection, Response)', 'Резервное копирование, восстановление, риск', 'Оценка, приложение, защита', 'Шифрование, аутентификация, авторизация'],
      answer: 0,
      expEn: 'Cybersecurity operations center on Prevention (stopping attacks), Detection (spotting threats), and Response (containing/recovering).',
      expRu: 'Три базовые категории действий в кибербезопасности: предотвращение, обнаружение и реагирование.'
    },
    {
      num: 12, section: 'MID v1', topicRef: 'm26',
      qEn: 'What is the goal of risk analysis in cybersecurity?',
      qRu: 'Какова цель анализа рисков в кибербезопасности?',
      options: ['To create firewalls', 'To identify potential security gaps.', 'To test new software.', 'To install antivirus programs.'],
      optionsRu: ['Создать межсетевые экраны', 'Выявить потенциальные пробелы в безопасности.', 'Протестировать новое ПО.', 'Установить антивирусные программы.'],
      answer: 1,
      expEn: 'Risk analysis identifies vulnerabilities, threats, and security gaps along with their likelihood and business impact.',
      expRu: 'Анализ рисков выявляет уязвимости, угрозы и потенциальные пробелы безопасности.'
    },
    {
      num: 13, section: 'MID v1', topicRef: 'm06',
      qEn: 'What is the purpose of an Intrusion Detection System (IDS)?',
      qRu: 'Каково назначение системы обнаружения вторжений (IDS)?',
      options: ['Detect and alert on suspicious activities.', 'Block unauthorized traffic.', 'Monitor employee emails.', 'Perform system backups.'],
      optionsRu: ['Обнаруживать подозрительную активность и оповещать о ней.', 'Блокировать несанкционированный трафик.', 'Мониторить электронную почту сотрудников.', 'Выполнять резервное копирование.'],
      answer: 0,
      expEn: 'An IDS monitors passively and generates alerts on suspicious activity; blocking inline is the job of an IPS.',
      expRu: 'IDS пассивно анализирует трафик/активность и выдаёт оповещения (в отличие от IPS, который активно блокирует).'
    },
    {
      num: 14, section: 'MID v1', topicRef: 'm15',
      qEn: 'What does a firewall do?',
      qRu: 'Что делает межсетевой экран (firewall)?',
      options: ['Prevents unauthorized access.', 'Encrypts all network data.', 'Detects malware.', 'Blocks email traffic.'],
      optionsRu: ['Предотвращает несанкционированный доступ.', 'Шифрует весь сетевой трафик.', 'Обнаруживает вредоносное ПО.', 'Блокирует почтовый трафик.'],
      answer: 0,
      expEn: 'A firewall enforces security rules to allow authorized traffic and block unauthorized access between networks.',
      expRu: 'Межсетевой экран фильтрует трафик по правилам и предотвращает несанкционированный доступ.'
    },
    {
      num: 15, section: 'MID v1', topicRef: 'm01',
      qEn: 'What is corporate espionage?',
      qRu: 'Что такое корпоративный шпионаж?',
      options: ['Unauthorized data collection by competitors.', 'Illegal monitoring of social media accounts.', 'Encryption of sensitive business emails.', 'Marketing strategies targeting competitors.'],
      optionsRu: ['Несанкционированный сбор конфиденциальных данных конкурентами.', 'Незаконный мониторинг аккаунтов в соцсетях.', 'Шифрование конфиденциальной деловой переписки.', 'Маркетинговые стратегии против конкурентов.'],
      answer: 0,
      expEn: 'Corporate (industrial) espionage is covert, unauthorized collection of trade secrets or business data by competitors.',
      expRu: 'Корпоративный шпионаж — это несанкционированное хищение коммерческой тайны и данных конкурентами.'
    },
    {
      num: 16, section: 'MID v1', topicRef: 'm01',
      qEn: 'How can phishing attacks be mitigated?',
      qRu: 'Как можно снизить риск фишинговых атак?',
      options: ['Providing employee training.', 'Using encryption protocols.', 'Disabling firewalls.', 'Disabling password policies.'],
      optionsRu: ['Проводя обучение сотрудников.', 'Используя протоколы шифрования.', 'Отключая межсетевые экраны.', 'Отключая парольные политики.'],
      answer: 0,
      expEn: 'Because phishing targets human psychology, security awareness training is one of the primary mitigations.',
      expRu: 'Поскольку фишинг нацелен на человека, обучение осведомлённости сотрудников — ключевая мера защиты.'
    },
    {
      num: 17, section: 'MID v1', topicRef: 'm01',
      qEn: 'What is the key difference between a virus and a Trojan horse?',
      qRu: 'В чём ключевое отличие вируса от троянского коня (Trojan horse)?',
      options: ['Trojans disguise themselves as legitimate software.', 'Viruses only affect mobile devices.', 'Trojans spread automatically.', 'Viruses need user permissions to run.'],
      optionsRu: ['Трояны маскируются под легитимное ПО.', 'Вирусы поражают только мобильные устройства.', 'Трояны распространяются автоматически.', 'Вирусам для запуска нужны разрешения пользователя.'],
      answer: 0,
      expEn: 'A Trojan tricks users by disguising itself as useful/legitimate software; unlike worms or viruses, Trojans do not self-replicate.',
      expRu: 'Троян выдаёт себя за полезную легитимную программу и не размножается самостоятельно.'
    },
    {
      num: 18, section: 'MID v1', topicRef: 'm03',
      qEn: 'Which attack overwhelms a system with traffic?',
      qRu: 'Какая атака перегружает систему потоком трафика?',
      options: ['Keylogger attack', 'DDoS attack.', 'Ransomware attack.', 'Phishing attack.'],
      optionsRu: ['Атака кейлоггера', 'DDoS-атака.', 'Атака программы-вымогателя', 'Фишинговая атака.'],
      answer: 1,
      expEn: 'A Distributed Denial of Service (DDoS) attack floods a target with massive traffic from many compromised hosts.',
      expRu: 'DDoS-атака заваливает цель огромным объёмом трафика с множества устройств, вызывая отказ в обслуживании.'
    },
    {
      num: 19, section: 'MID v1', topicRef: 'm01',
      qEn: 'What is a botnet?',
      qRu: 'Что такое ботнет?',
      options: ['A network of malware-infected devices.', 'A server management system.', 'A cybersecurity tool.', 'A method of encryption.'],
      optionsRu: ['Сеть устройств, заражённых вредоносным ПО.', 'Система управления серверами.', 'Инструмент кибербезопасности.', 'Метод шифрования.'],
      answer: 0,
      expEn: 'A botnet is a fleet of compromised devices (bots/zombies) remotely controlled by a botmaster via C&C.',
      expRu: 'Ботнет — это сеть заражённых устройств (ботов/зомби), управляемых злоумышленником через C&C-сервер.'
    },
    {
      num: 20, section: 'MID v1', topicRef: 'm03',
      qEn: 'What is the primary goal of a DDoS attack?',
      qRu: 'Какова основная цель DDoS-атаки?',
      options: ['Flood the system with traffic.', 'Encrypt user data.', 'Steal passwords.', 'Disguise malware.'],
      optionsRu: ['Завалить систему трафиком (вызвать перегрузку).', 'Зашифровать пользовательские данные.', 'Украсть пароли.', 'Замаскировать вредоносное ПО.'],
      answer: 0,
      expEn: 'DDoS aims to exhaust bandwidth, CPU, or connection tables by flooding the system with traffic to deny availability.',
      expRu: 'Цель DDoS — исчерпать ресурсы или канал цели потоком трафика, нарушив доступность сервиса.'
    },
    {
      num: 21, section: 'MID v1', topicRef: 'm03',
      qEn: 'What is an ICMP flood?',
      qRu: 'Что такое ICMP flood?',
      options: ['A DDoS attack that sends echo requests.', 'A phishing scam.', 'An attack targeting routers.', 'A malware attack.'],
      optionsRu: ['DDoS-атака, отправляющая множество ICMP echo-запросов (ping).', 'Фишинговая схема.', 'Атака, нацеленная только на маршрутизаторы.', 'Атака вредоносного ПО.'],
      answer: 0,
      expEn: 'An ICMP flood overwhelms a target with continuous ICMP Echo Request (ping) packets.',
      expRu: 'ICMP flood перегружает цель потоком пакетов ICMP Echo Request (ping).'
    },
    {
      num: 22, section: 'MID v1', topicRef: 'm03',
      qEn: 'What makes SYN flood attacks dangerous?',
      qRu: 'Чем опасны атаки SYN flood?',
      options: ['They exhaust server resources.', 'They encrypt communication channels.', 'They rely on email phishing.', 'They disable antivirus programs.'],
      optionsRu: ['Они истощают ресурсы сервера (таблицу полуоткрытых соединений).', 'Они шифруют каналы связи.', 'Они используют почтовый фишинг.', 'Они отключают антивирусные программы.'],
      answer: 0,
      expEn: 'SYN floods leave thousands of half-open TCP handshakes in SYN_RECEIVED state, exhausting server memory/backlog.',
      expRu: 'SYN flood заполняет очередь полуоткрытых TCP-соединений на сервере и истощает его ресурсы.'
    },
    {
      num: 23, section: 'MID v1', topicRef: 'm03',
      qEn: 'What method helps mitigate SYN flood attacks?',
      qRu: 'Какой метод помогает защититься от атак SYN flood?',
      options: ['MAC filtering', 'SYN cookies.', 'IP spoofing', 'DDoS reflection'],
      optionsRu: ['MAC-фильтрация', 'SYN cookies.', 'Подмена IP (IP spoofing)', 'Отражённый DDoS'],
      answer: 1,
      expEn: 'SYN cookies encode connection state in the initial TCP sequence number so the server does not allocate queue memory until ACK arrives.',
      expRu: 'SYN cookies позволяют не выделять память под соединение до завершения трёхэтапного рукопожатия (ACK).'
    },
    {
      num: 24, section: 'MID v1', topicRef: 'm04',
      qEn: 'What does HTTP flood target in an attack?',
      qRu: 'На что нацелена атака HTTP flood?',
      options: ['Operating system vulnerabilities.', 'Web applications.', 'Network routers.', 'Database servers.'],
      optionsRu: ['На уязвимости операционной системы.', 'На веб-приложения.', 'На сетевые маршрутизаторы.', 'На серверы баз данных.'],
      answer: 1,
      expEn: 'HTTP flood is a Layer 7 attack sending seemingly legitimate GET/POST requests to overwhelm web applications.',
      expRu: 'HTTP flood — атака уровня L7, перегружающая веб-приложения легитимно выглядящими GET/POST-запросами.'
    },
    {
      num: 25, section: 'MID v1', topicRef: 'm04',
      qEn: 'What is a R.U.D.Y. attack?',
      qRu: 'Что такое атака R.U.D.Y. (R-U-Dead-Yet)?',
      options: ['A phishing scheme.', 'A slow-rate DDoS attack.', 'A ransomware virus.', 'A SQL injection attack.'],
      optionsRu: ['Фишинговая схема.', 'Низкоскоростная (slow-rate) DDoS-атака.', 'Вирус-вымогатель.', 'SQL-инъекция.'],
      answer: 1,
      expEn: 'R.U.D.Y. ("Are You Dead Yet?") is a slow-and-low Layer 7 DDoS attack that submits HTTP POST form data one byte at a time.',
      expRu: 'R.U.D.Y. — это slow-and-low DDoS-атака уровня L7, передающая данные HTTP POST по одному байту с длинными паузами.'
    },
    {
      num: 26, section: 'MID v1', topicRef: 'm04',
      qEn: 'What does the term "Pingback DDoS" refer to?',
      qRu: 'Что означает термин «Pingback DDoS»?',
      options: ['DNS manipulation', 'Reflection-based attacks using Wordpress.', 'IP address spoofing', 'SQL injection'],
      optionsRu: ['Манипуляция DNS', 'Отражённые атаки (reflection) с использованием WordPress.', 'Подмена IP-адресов', 'SQL-инъекция'],
      answer: 1,
      expEn: 'WordPress XML-RPC pingback functionality can be abused as a reflector to flood a third-party victim.',
      expRu: 'Функция pingback (XML-RPC) в WordPress используется злоумышленниками как отражатель для DDoS-атак.'
    },
    {
      num: 27, section: 'MID v1', topicRef: 'm03',
      qEn: 'What is a DNS flood attack?',
      qRu: 'Что такое атака DNS flood?',
      options: ['An attack on encrypted traffic.', 'A flood of DNS requests.', 'An injection of DNS records.', 'An unauthorized data access.'],
      optionsRu: ['Атака на зашифрованный трафик.', 'Поток (лавина) DNS-запросов.', 'Инъекция DNS-записей.', 'Несанкционированный доступ к данным.'],
      answer: 1,
      expEn: 'A DNS flood overwhelms DNS servers with massive volumes of DNS resolution requests so legitimate lookups fail.',
      expRu: 'DNS flood перегружает DNS-серверы массовым потоком запросов разрешения имён.'
    },
    {
      num: 28, section: 'MID v1', topicRef: 'm05',
      qEn: 'What is the main advantage of WPA3 over WPA2?',
      qRu: 'В чём главное преимущество WPA3 перед WPA2?',
      options: ['Faster network speed', 'Improved encryption and security.', 'Reduced network interference', 'Easier password recovery'],
      optionsRu: ['Более высокая скорость сети', 'Улучшенное шифрование и безопасность.', 'Меньше радиопомех', 'Более простое восстановление пароля'],
      answer: 1,
      expEn: 'WPA3 introduces stronger encryption (SAE / Simultaneous Authentication of Equals, forward secrecy) and resistance to offline dictionary cracking.',
      expRu: 'WPA3 обеспечивает более стойкое шифрование (SAE, прямую секретность) и защиту от офлайн-перебора пароля.'
    },
    {
      num: 29, section: 'MID v1', topicRef: 'm05',
      qEn: 'What is the most secure Wi-Fi protocol available today?',
      qRu: 'Какой протокол защиты Wi-Fi является наиболее безопасным на сегодняшний день?',
      options: ['WPA2', 'WPA3.', 'WEP', 'TKIP'],
      optionsRu: ['WPA2', 'WPA3.', 'WEP', 'TKIP'],
      answer: 1,
      expEn: 'WPA3 is the current strongest Wi-Fi security standard (superseding broken WEP, TKIP/WPA, and older WPA2).',
      expRu: 'WPA3 — самый современный и защищённый стандарт безопасности Wi-Fi.'
    },
    {
      num: 30, section: 'MID v1', topicRef: 'm05',
      qEn: 'What does MAC filtering do?',
      qRu: 'Что делает фильтрация по MAC-адресам (MAC filtering)?',
      options: ['Encrypts network packets.', 'Restricts access based on device MAC addresses.', 'Detects phishing attacks.', 'Monitors CPU usage.'],
      optionsRu: ['Шифрует сетевые пакеты.', 'Ограничивает доступ на основе MAC-адресов устройств.', 'Обнаруживает фишинговые атаки.', 'Отслеживает загрузку ЦП.'],
      answer: 1,
      expEn: 'MAC filtering allows or blocks Wi-Fi/network association based on a hardware MAC address list (though MACs can be spoofed).',
      expRu: 'MAC-фильтрация разрешает или запрещает подключение по списку аппаратных MAC-адресов (хотя MAC можно подделать).'
    },
    {
      num: 31, section: 'MID v1', topicRef: 'm09',
      qEn: 'What is the role of a Data Loss Prevention (DLP) system?',
      qRu: 'Какова роль системы предотвращения утечек данных (DLP)?',
      options: ['Monitor system performance.', 'Encrypt SQL queries.', 'Prevent unauthorized data loss.', 'Detect malware in backups.'],
      optionsRu: ['Мониторить производительность системы.', 'Шифровать SQL-запросы.', 'Предотвращать несанкционированную утечку данных.', 'Обнаруживать вредоносное ПО в бэкапах.'],
      answer: 2,
      expEn: 'DLP inspects endpoints, network traffic, and cloud shares to detect and block unauthorized exfiltration of sensitive data.',
      expRu: 'DLP отслеживает передачу и использование данных, предотвращая несанкционированную утечку конфиденциальной информации.'
    },
    {
      num: 32, section: 'MID v1', topicRef: 'm13',
      qEn: 'What is the main risk of poor access control?',
      qRu: 'Каков главный риск слабого контроля доступа?',
      options: ['Unauthorized data access.', 'High hardware costs.', 'Reduced system speed.', 'Data replication issues.'],
      optionsRu: ['Несанкционированный доступ к данным.', 'Высокие затраты на оборудование.', 'Снижение скорости системы.', 'Проблемы репликации данных.'],
      answer: 0,
      expEn: 'Poor access control allows unauthorized users or overly privileged accounts to view, alter, or steal sensitive data.',
      expRu: 'Слабый контроль доступа напрямую ведёт к несанкционированному доступу к данным.'
    },
    {
      num: 33, section: 'MID v1', topicRef: 'm18',
      qEn: 'What is the primary goal of encryption?',
      qRu: 'Какова основная цель шифрования?',
      options: ['Protect data from unauthorized access.', 'Improve database performance.', 'Detect data corruption.', 'Manage network traffic.'],
      optionsRu: ['Защитить данные от несанкционированного доступа.', 'Повысить производительность БД.', 'Обнаружить повреждение данных.', 'Управлять сетевым трафиком.'],
      answer: 0,
      expEn: 'Encryption safeguards data confidentiality at rest and in transit against unauthorized access.',
      expRu: 'Основная цель шифрования — защита данных от несанкционированного доступа и чтения.'
    },
    {
      num: 34, section: 'MID v1', topicRef: 'm20',
      qEn: 'How can organizations detect unauthorized access attempts?',
      qRu: 'Как организации могут выявлять попытки несанкционированного доступа?',
      options: ['Using traffic logs.', 'Increasing encryption levels.', 'Disabling VPN access.', 'Monitoring network speed.'],
      optionsRu: ['С помощью анализа журналов трафика и событий (traffic logs).', 'Повышая уровень шифрования.', 'Отключая VPN-доступ.', 'Измеряя скорость сети.'],
      answer: 0,
      expEn: 'Reviewing network traffic and authentication logs reveals failed logins, unusual ports, and unauthorized access attempts.',
      expRu: 'Журналы трафика и событий безопасности позволяют обнаружить аномальные подключения и попытки взлома.'
    },
    {
      num: 35, section: 'MID v1', topicRef: 'm23',
      qEn: 'What is the purpose of a vulnerability scanner?',
      qRu: 'Каково назначение сканера уязвимостей?',
      options: ['Identify potential security weaknesses.', 'Encrypt all user data.', 'Disable unauthorized devices.', 'Monitor network speed.'],
      optionsRu: ['Выявлять потенциальные уязвимости (слабые места) безопасности.', 'Шифровать все данные пользователей.', 'Отключать неавторизованные устройства.', 'Отслеживать скорость сети.'],
      answer: 0,
      expEn: 'Vulnerability scanners automatically probe hosts, ports, and configurations against vulnerability databases to identify weaknesses.',
      expRu: 'Сканер уязвимостей проверяет системы на известные уязвимости и слабые настройки.'
    },
    {
      num: 36, section: 'MID v1', topicRef: 'm27',
      qEn: 'What is the primary objective of incident response?',
      qRu: 'Какова основная цель реагирования на инциденты (incident response)?',
      options: ['Restore systems and mitigate damage.', 'Increase network speed.', 'Automate software updates.', 'Encrypt backup data.'],
      optionsRu: ['Восстановить системы и минимизировать ущерб.', 'Увеличить скорость сети.', 'Автоматизировать обновления ПО.', 'Зашифровать резервные копии.'],
      answer: 0,
      expEn: 'Incident response aims to contain threats quickly, minimize business/data damage, and safely restore normal operations.',
      expRu: 'Цель реагирования на инциденты — локализовать атаку, снизить ущерб и восстановить работу систем.'
    },
    {
      num: 37, section: 'MID v1', topicRef: 'lec07',
      qEn: 'What is a common security risk with open database backups?',
      qRu: 'Какой распространённый риск несут открытые (незащищённые) резервные копии баз данных?',
      options: ['Data theft.', 'Faster data restoration.', 'Improved encryption.', 'Automated software updates.'],
      optionsRu: ['Хищение данных (утечка).', 'Более быстрое восстановление данных.', 'Улучшенное шифрование.', 'Автоматические обновления ПО.'],
      answer: 0,
      expEn: 'As covered in Lecture 7, publicly exposed or unencrypted database backups directly lead to mass data theft.',
      expRu: 'Как разобрано в Лекции 7, открытые в интернете или незашифрованные бэкапы БД приводят к хищению данных.'
    },
    {
      num: 38, section: 'MID v1', topicRef: 'm09',
      qEn: 'What is one key reason to perform regular backups?',
      qRu: 'Какова одна из ключевых причин регулярного резервного копирования?',
      options: ['Increase query performance.', 'Protect against data loss.', 'Disable unauthorized access.', 'Detect malware infections.'],
      optionsRu: ['Повысить производительность запросов.', 'Защититься от потери данных.', 'Отключить несанкционированный доступ.', 'Обнаруживать заражение вредоносным ПО.'],
      answer: 1,
      expEn: 'Regular, tested backups (following 3-2-1-1-0) ensure recovery from ransomware, hardware failure, or accidental deletion.',
      expRu: 'Регулярные резервные копии защищают от безвозвратной потери данных при сбоях или атаках шифровальщиков.'
    },
    {
      num: 39, section: 'MID v1', topicRef: 'm27',
      qEn: 'What should organizations do after a database breach?',
      qRu: 'Что организациям следует сделать после утечки (взлома) базы данных?',
      options: ['Increase network speed.', 'Conduct a forensic analysis.', 'Disable all user accounts.', 'Upgrade software licenses.'],
      optionsRu: ['Увеличить скорость сети.', 'Провести криминалистический анализ (форензику).', 'Отключить все учётные записи пользователей.', 'Обновить лицензии ПО.'],
      answer: 1,
      expEn: 'Forensic analysis preserves evidence (RAM/disk/logs) to determine root cause, scope of exposure, and legal facts.',
      expRu: 'Форензика (цифровая криминалистика) позволяет установить вектор атаки, масштаб утечки и сохранить доказательства.'
    },
    {
      num: 40, section: 'MID v1', topicRef: 'm15',
      qEn: 'What is the role of a firewall during a DDoS attack?',
      qRu: 'Какова роль межсетевого экрана во время DDoS-атаки?',
      options: ['Monitor DNS traffic.', 'Block unauthorized access.', 'Disable network encryption.', 'Capture user passwords.'],
      optionsRu: ['Мониторить DNS-трафик.', 'Блокировать несанкционированный трафик и доступ.', 'Отключать сетевое шифрование.', 'Перехватывать пароли пользователей.'],
      answer: 1,
      expEn: 'Firewalls filter and drop unauthorized or malicious packet flows based on configured security policies.',
      expRu: 'Файрвол фильтрует и блокирует несанкционированный трафик согласно политикам безопасности.'
    },
    {
      num: 41, section: 'MID v1', topicRef: 'm03',
      qEn: 'What is the common motivation behind DDoS attacks?',
      qRu: 'Какова типичная мотивация, стоящая за DDoS-атаками?',
      options: ['To conduct network analysis.', 'To disrupt services and damage reputation.', 'To install malware.', 'To block antivirus updates.'],
      optionsRu: ['Провести анализ сети.', 'Нарушить работу сервисов и нанести ущерб репутации.', 'Установить вредоносное ПО.', 'Заблокировать обновления антивируса.'],
      answer: 1,
      expEn: 'DDoS attacks aim to make online services unavailable, causing downtime, financial loss, extortion leverage, and reputational harm.',
      expRu: 'DDoS-атаки нацелены на срыв работы сервисов, простой, вымогательство и репутационный ущерб.'
    },
    {
      num: 42, section: 'MID v1', topicRef: 'm20',
      qEn: 'What is an example of a threat detected via network analysis?',
      qRu: 'Что является примером угрозы, выявляемой с помощью анализа сети?',
      options: ['Abnormal port usage.', 'Software update.', 'Reduced data speed.', 'Server restarts.'],
      optionsRu: ['Аномальное использование портов.', 'Обновление ПО.', 'Снижение скорости передачи данных.', 'Перезагрузка серверов.'],
      answer: 0,
      expEn: 'Traffic on unusual or unauthorized ports often signals backdoors, C&C channels, tunneling, or port scanning.',
      expRu: 'Необычное использование портов часто указывает на бэкдоры, каналы C&C, туннелирование или сканирование.'
    },
    {
      num: 43, section: 'MID v1', topicRef: 'm26',
      qEn: 'What is the primary goal of risk analysis in cybersecurity?',
      qRu: 'Какова основная цель анализа рисков в кибербезопасности?',
      options: ['To create firewalls.', 'To identify potential security gaps.', 'To test new software.', 'To install antivirus programs.'],
      optionsRu: ['Создавать межсетевые экраны.', 'Выявлять потенциальные пробелы в безопасности.', 'Тестировать новое ПО.', 'Устанавливать антивирусы.'],
      answer: 1,
      expEn: 'Risk analysis systematically identifies security gaps, threats, and vulnerabilities to guide treatment decisions.',
      expRu: 'Анализ рисков выявляет уязвимости и пробелы в защите для обоснованного выбора мер противодействия.'
    },
    {
      num: 44, section: 'MID v1', topicRef: 'm13',
      qEn: 'What is the purpose of role-based access control (RBAC)?',
      qRu: 'Каково назначение ролевого контроля доступа (RBAC)?',
      options: ['Encrypt network traffic.', 'Limit access based on job roles.', 'Monitor internet speed.', 'Reduce query time.'],
      optionsRu: ['Шифровать сетевой трафик.', 'Ограничивать доступ на основе должностных ролей.', 'Отслеживать скорость интернета.', 'Сокращать время выполнения запросов.'],
      answer: 1,
      expEn: 'RBAC assigns permissions to organizational roles rather than individuals, simplifying administration and enforcing least privilege.',
      expRu: 'RBAC назначает права ролям в соответствии с должностными обязанностями, упрощая администрирование.'
    },
    {
      num: 45, section: 'MID v1', topicRef: 'm01',
      qEn: 'How can phishing attacks be mitigated?',
      qRu: 'Как можно снизить угрозу фишинговых атак?',
      options: ['Providing employee training.', 'Using encryption protocols.', 'Disabling firewalls.', 'Disabling password policies.'],
      optionsRu: ['Обучением сотрудников.', 'Использованием протоколов шифрования.', 'Отключением межсетевых экранов.', 'Отключением парольных политик.'],
      answer: 0,
      expEn: 'Training users to verify senders, inspect links, and avoid urgent credential prompts directly reduces phishing success.',
      expRu: 'Обучение персонала распознаванию поддельных писем и ссылок — главный способ снизить риск фишинга.'
    },
    {
      num: 46, section: 'MID v1', topicRef: 'lec03',
      qEn: 'Which businesses are most susceptible to DDoS attacks?',
      qRu: 'Какие компании наиболее уязвимы для DDoS-атак?',
      options: ['Online retailers and gaming companies.', 'Agricultural companies.', 'Real estate firms.', 'Local grocery stores.'],
      optionsRu: ['Онлайн-ритейлеры и игровые компании.', 'Сельскохозяйственные компании.', 'Агентства недвижимости.', 'Местные продуктовые магазины.'],
      answer: 0,
      expEn: 'Businesses whose revenue depends continuously on real-time internet availability (e-commerce, gaming, finance) are primary DDoS targets.',
      expRu: 'Наиболее чувствительны к DDoS онлайн-сервисы, чей доход напрямую зависит от непрерывной доступности (ритейл, игры, банки).'
    },
    // ==================== MID v2 (50 questions: PDF #1–50) ====================
    {
      num: 47, section: 'MID v2', topicRef: 'm18',
      qEn: 'What is the purpose of encryption keys?',
      qRu: 'Каково назначение ключей шифрования?',
      options: ['Increase server bandwidth', 'Enable access to encrypted data', 'Speed up database queries', 'Enhance data compression'],
      optionsRu: ['Увеличить пропускную способность сервера', 'Обеспечить доступ к зашифрованным данным (расшифрование)', 'Ускорить запросы к базе данных', 'Улучшить сжатие данных'],
      answer: 1,
      expEn: 'Encryption keys are required by authorized parties to decrypt and access encrypted data.',
      expRu: 'Ключи шифрования позволяют авторизованной стороне расшифровать и получить доступ к защищённым данным.'
    },
    {
      num: 48, section: 'MID v2', topicRef: 'm03',
      qEn: 'Which protocol is vulnerable to DNS reflection attacks?',
      qRu: 'Какой транспортный протокол уязвим к атакам DNS-отражения (DNS reflection)?',
      options: ['FTP', 'UDP', 'TCP', 'SMTP'],
      optionsRu: ['FTP', 'UDP', 'TCP', 'SMTP'],
      answer: 1,
      expEn: 'Because UDP is connectionless without a handshake, attackers easily spoof the victim source IP on small DNS queries to trigger large amplified responses.',
      expRu: 'UDP работает без установления соединения (нет рукопожатия), что позволяет подделывать IP-адрес жертвы в DNS-запросах для усиления ответа.'
    },
    {
      num: 49, section: 'MID v2', topicRef: 'lec03',
      qEn: 'What is an HTTPS flood?',
      qRu: 'Что такое атака HTTPS flood?',
      options: ['A malware injection', 'An attack on encrypted traffic', 'An advanced VPN attack', 'A method of encryption'],
      optionsRu: ['Внедрение вредоносного ПО', 'Атака на зашифрованный веб-трафик (TLS/HTTPS)', 'Продвинутая атака на VPN', 'Метод шифрования'],
      answer: 1,
      expEn: 'An HTTPS flood targets encrypted TLS web endpoints (such as repeated SSL/TLS handshakes or renegotiations), costing ~15x more server CPU.',
      expRu: 'HTTPS flood нагружает сервер дорогостоящей обработкой зашифрованного TLS/HTTPS-трафика и рукопожатий.'
    },
    {
      num: 50, section: 'MID v2', topicRef: 'm04',
      qEn: 'Which attack exploits vulnerabilities in SQL databases?',
      qRu: 'Какая атака эксплуатирует уязвимости в SQL-базах данных?',
      options: ['Phishing attack', 'SQL injection', 'DDoS attack', 'Keylogger attack'],
      optionsRu: ['Фишинговая атака', 'SQL-инъекция', 'DDoS-атака', 'Атака кейлоггера'],
      answer: 1,
      expEn: 'SQL injection inserts malicious SQL syntax into untrusted input fields to read, modify, or destroy database data.',
      expRu: 'SQL-инъекция внедряет вредоносный SQL-код через поля ввода для несанкционированных операций с БД.'
    },
    {
      num: 51, section: 'MID v2', topicRef: 'm13',
      qEn: 'What is the goal of multi-factor authentication (MFA)?',
      qRu: 'Какова цель многофакторной аутентификации (MFA)?',
      options: ['Require multiple forms of verification', 'Monitor unauthorized devices', 'Disable encryption protocols', 'Automate login processes'],
      optionsRu: ['Требовать несколько независимых факторов подтверждения личности', 'Мониторить неавторизованные устройства', 'Отключать протоколы шифрования', 'Автоматизировать вход'],
      answer: 0,
      expEn: 'MFA requires two or more distinct factor categories (knowledge, possession, inherence) so stolen passwords alone cannot compromise an account.',
      expRu: 'MFA требует подтверждения из разных категорий факторов, чтобы одного украденного пароля было недостаточно для входа.'
    },
    {
      num: 52, section: 'MID v2', topicRef: 'm05',
      qEn: 'What is a WPA3 improvement over WPA2?',
      qRu: 'Какое улучшение предлагает WPA3 по сравнению с WPA2?',
      options: ['Lower battery usage', 'Easier password recovery', 'Better network bandwidth', 'Enhanced encryption'],
      optionsRu: ['Меньший расход батареи', 'Более простое восстановление пароля', 'Большая пропускная способность', 'Усиленное шифрование'],
      answer: 3,
      expEn: 'WPA3 upgrades authentication and key exchange (SAE) and adds stronger encryption protections against offline brute-forcing.',
      expRu: 'WPA3 внедряет усиленное шифрование и обмен ключами SAE, защищая от офлайн-подбора пароля.'
    },
    {
      num: 53, section: 'MID v2', topicRef: 'm23',
      qEn: 'What is the purpose of a vulnerability scanner?',
      qRu: 'Каково назначение сканера уязвимостей?',
      options: ['Disable unauthorized devices', 'Monitor network speed', 'Encrypt all user data', 'Identify potential security weaknesses'],
      optionsRu: ['Отключать неавторизованные устройства', 'Отслеживать скорость сети', 'Шифровать все данные', 'Выявлять потенциальные слабые места безопасности'],
      answer: 3,
      expEn: 'Vulnerability scanners check systems and software versions for known flaws and insecure configurations.',
      expRu: 'Сканеры уязвимостей обнаруживают известные программные ошибки, открытые порты и слабые конфигурации.'
    },
    {
      num: 54, section: 'MID v2', topicRef: 'm20',
      qEn: 'Which tool helps analyze network traffic?',
      qRu: 'Какой инструмент помогает анализировать сетевой трафик?',
      options: ['Firewall', 'Wireshark', 'VPN', 'Antivirus'],
      optionsRu: ['Файрвол', 'Wireshark', 'VPN', 'Антивирус'],
      answer: 1,
      expEn: 'Wireshark is a packet analyzer used to capture and inspect live or PCAP network traffic down to individual protocol headers.',
      expRu: 'Wireshark — это анализатор сетевых пакетов (сниффер), позволяющий детально разбирать трафик и PCAP-файлы.'
    },
    {
      num: 55, section: 'MID v2', topicRef: 'm13',
      qEn: 'What type of access control limits user permissions by role?',
      qRu: 'Какой тип контроля доступа ограничивает права пользователей по их роли?',
      options: ['DDoS protection', 'Role-based access control (RBAC)', 'VPN filtering', 'SQL injection'],
      optionsRu: ['Защита от DDoS', 'Ролевой контроль доступа (RBAC)', 'Фильтрация VPN', 'SQL-инъекция'],
      answer: 1,
      expEn: 'Role-Based Access Control (RBAC) maps permissions to job roles rather than individual user identities.',
      expRu: 'RBAC назначает полномочия в зависимости от должности или роли пользователя в организации.'
    },
    {
      num: 56, section: 'MID v2', topicRef: 'm05',
      qEn: 'What makes WPA3 the most secure Wi-Fi protocol?',
      qRu: 'Что делает WPA3 самым безопасным протоколом Wi-Fi?',
      options: ['Automated software updates', 'Faster connections', 'Stronger encryption', 'Lower power usage'],
      optionsRu: ['Автоматические обновления ПО', 'Более быстрые подключения', 'Более стойкое шифрование', 'Меньшее энергопотребление'],
      answer: 2,
      expEn: 'WPA3 provides stronger encryption (including SAE and 192-bit Enterprise suites) compared to WPA2/WPA/WEP.',
      expRu: 'WPA3 использует более стойкое шифрование и защиту от атак подбора пароля.'
    },
    {
      num: 57, section: 'MID v2', topicRef: 'lec07',
      qEn: 'Which security risk arises from excessive user privileges?',
      qRu: 'Какой риск безопасности возникает из-за избыточных привилегий пользователей?',
      options: ['Faster server response', 'Increased encryption levels', 'Unauthorized actions', 'Improved query performance'],
      optionsRu: ['Более быстрый отклик сервера', 'Повышенное шифрование', 'Несанкционированные действия', 'Ускорение запросов'],
      answer: 2,
      expEn: 'Excessive privileges violate least privilege, enabling insiders or compromised accounts to perform unauthorized actions.',
      expRu: 'Избыточные права нарушают принцип наименьших привилегий и позволяют выполнять несанкционированные действия.'
    },
    {
      num: 58, section: 'MID v2', topicRef: 'm01',
      qEn: 'What is phishing?',
      qRu: 'Что такое фишинг?',
      options: ['Encrypting network packets', 'Sending malicious traffic to a website', 'Tricking users into giving personal information', 'Detecting unauthorized access attempts'],
      optionsRu: ['Шифрование сетевых пакетов', 'Отправка вредоносного трафика на веб-сайт', 'Обман пользователей с целью выманивания личных или учётных данных', 'Обнаружение несанкционированного доступа'],
      answer: 2,
      expEn: 'Phishing uses deceptive messages pretending to be trusted entities to trick victims into disclosing credentials or personal data.',
      expRu: 'Фишинг — это метод социальной инженерии, обманом заставляющий жертву выдать пароли или персональные данные.'
    },
    {
      num: 59, section: 'MID v2', topicRef: 'm10',
      qEn: 'What is the main goal of information availability?',
      qRu: 'Какова главная цель доступности информации (availability)?',
      options: ['Ensure systems are accessible when needed', 'Increase system bandwidth', 'Encrypt all data during transmission', 'Limit network access'],
      optionsRu: ['Гарантировать, что системы и данные доступны тогда, когда они нужны', 'Увеличить пропускную способность', 'Зашифровать все данные при передаче', 'Ограничить доступ к сети'],
      answer: 0,
      expEn: 'Availability ensures reliable, timely operational access to systems and data for authorized users.',
      expRu: 'Доступность обеспечивает бесперебойный и своевременный доступ авторизованных пользователей к ресурсам.'
    },
    {
      num: 60, section: 'MID v2', topicRef: 'm09',
      qEn: 'What is the role of a Data Loss Prevention (DLP) system?',
      qRu: 'Какова роль системы Data Loss Prevention (DLP)?',
      options: ['Encrypt SQL queries', 'Monitor system performance', 'Prevent unauthorized data loss', 'Detect malware in backups'],
      optionsRu: ['Шифровать SQL-запросы', 'Мониторить производительность системы', 'Предотвращать несанкционированную утечку данных', 'Искать вирусы в бэкапах'],
      answer: 2,
      expEn: 'DLP monitors, detects, warns, or blocks unauthorized transfer of sensitive data via endpoints, email, web, or cloud.',
      expRu: 'DLP предотвращает несанкционированное копирование, отправку или утечку конфиденциальных данных.'
    },
    {
      num: 61, section: 'MID v2', topicRef: 'm12',
      qEn: 'What is the purpose of network segmentation?',
      qRu: 'Какова цель сегментации сети?',
      options: ['Automate login attempts', 'Monitor user behavior', 'Limit the spread of cyberattacks', 'Increase query speed'],
      optionsRu: ['Автоматизировать попытки входа', 'Мониторить поведение пользователей', 'Ограничить распространение кибератак', 'Увеличить скорость запросов'],
      answer: 2,
      expEn: 'Network segmentation divides a network into isolated zones so a compromise in one area cannot freely spread to others.',
      expRu: 'Сегментация делит сеть на изолированные сегменты, ограничивая горизонтальное перемещение злоумышленника.'
    },
    {
      num: 62, section: 'MID v2', topicRef: 'm27',
      qEn: 'What is the primary objective of incident response?',
      qRu: 'Какова основная задача реагирования на инциденты?',
      options: ['Restore systems and mitigate damage', 'Increase network speed', 'Automate software updates', 'Encrypt backup data'],
      optionsRu: ['Восстановить системы и смягчить ущерб', 'Увеличить скорость сети', 'Автоматизировать обновления ПО', 'Зашифровать резервные копии'],
      answer: 0,
      expEn: 'Incident response focuses on containment, eradication, recovery of affected systems, and damage mitigation.',
      expRu: 'Реагирование на инциденты направлено на сдерживание угрозы, минимизацию ущерба и восстановление систем.'
    },
    {
      num: 63, section: 'MID v2', topicRef: 'm03',
      qEn: 'What is SYN flooding?',
      qRu: 'Что такое SYN flooding?',
      options: ['An attack that exhausts server resources', 'A phishing technique', 'A method of data encryption', 'A VPN setup issue'],
      optionsRu: ['Атака, истощающая ресурсы сервера', 'Техника фишинга', 'Метод шифрования данных', 'Проблема настройки VPN'],
      answer: 0,
      expEn: 'SYN flooding sends many spoofed TCP SYN packets without completing the 3-way handshake, exhausting server connection tables.',
      expRu: 'SYN flood отправляет множество SYN-запросов без завершения рукопожатия, исчерпывая ресурсы сервера.'
    },
    {
      num: 64, section: 'MID v2', topicRef: 'lec03',
      qEn: "What does the term 'breach analysis' mean?",
      qRu: 'Что означает термин «breach analysis» (анализ взлома/утечки)?',
      options: ['Running software updates', 'Investigating how a network was compromised', 'Analyzing encrypted data', 'Automating traffic analysis'],
      optionsRu: ['Запуск обновлений ПО', 'Расследование того, как сеть была скомпрометирована', 'Анализ зашифрованных данных', 'Автоматизация анализа трафика'],
      answer: 1,
      expEn: 'In Lecture 3 network traffic investigation, breach analysis determines how attackers entered and what was compromised.',
      expRu: 'Согласно Лекции 3, breach analysis — это расследование механизма компрометации сети и масштаба последствий.'
    },
    {
      num: 65, section: 'MID v2', topicRef: 'm05',
      qEn: 'What does a MAC filter do?',
      qRu: 'Что делает MAC-фильтр?',
      options: ['Restricts access based on device MAC addresses', 'Monitors CPU usage', 'Detects phishing attacks', 'Encrypts network packets'],
      optionsRu: ['Ограничивает доступ по MAC-адресам устройств', 'Мониторит загрузку ЦП', 'Обнаруживает фишинг', 'Шифрует сетевые пакеты'],
      answer: 0,
      expEn: 'MAC filtering permits or denies network access by checking the client hardware MAC address against an allow/deny list.',
      expRu: 'MAC-фильтр разрешает или блокирует доступ к сети на основе аппаратного MAC-адреса устройства.'
    },
    {
      num: 66, section: 'MID v2', topicRef: 'lec07',
      qEn: 'How does encryption help databases?',
      qRu: 'Как шифрование помогает защитить базы данных?',
      options: ['It prevents unauthorized access', 'It allows password recovery', 'It blocks phishing attempts', 'It speeds up queries'],
      optionsRu: ['Оно предотвращает несанкционированный доступ к содержимому', 'Оно позволяет восстанавливать пароли', 'Оно блокирует фишинг', 'Оно ускоряет запросы'],
      answer: 0,
      expEn: 'Encrypting databases and backups ensures stolen disk files or exposed dumps remain unreadable without decryption keys.',
      expRu: 'Шифрование БД защищает данные от чтения даже при краже файлов базы или резервных копий.'
    },
    {
      num: 67, section: 'MID v2', topicRef: 'm04',
      qEn: 'What is a R.U.D.Y. attack?',
      qRu: 'Что такое атака R.U.D.Y.?',
      options: ['A phishing campaign', 'A slow-rate DDoS attack', 'A ransomware technique', 'A password brute-force attack'],
      optionsRu: ['Фишинговая кампания', 'Медленная (slow-rate) DDoS-атака', 'Техника программ-вымогателей', 'Полный перебор паролей'],
      answer: 1,
      expEn: 'R.U.D.Y. ties up web server threads using slow HTTP POST form submissions, making it a classic slow-rate DDoS attack.',
      expRu: 'R.U.D.Y. удерживает потоки веб-сервера занятыми за счёт сверхмедленной отправки POST-форм (slow-rate DDoS).'
    },
    {
      num: 68, section: 'MID v2', topicRef: 'm05',
      qEn: 'Which security protocol replaced WEP?',
      qRu: 'Какой протокол безопасности пришёл на смену WEP?',
      options: ['WPA', 'RSA', 'WPA2', 'AES'],
      optionsRu: ['WPA', 'RSA', 'WPA2', 'AES'],
      answer: 0,
      expEn: 'WPA (2003, using TKIP) was introduced as the immediate interim replacement for broken WEP (1999) before WPA2 (2004).',
      expRu: 'Первым протоколом, заменившим уязвимый WEP, стал WPA (2003), а затем появился WPA2 (2004).'
    },
    {
      num: 69, section: 'MID v2', topicRef: 'm03',
      qEn: 'What are SYN cookies used for?',
      qRu: 'Для чего используются SYN cookies?',
      options: ['Encrypt network data', 'Monitor phishing attempts', 'Mitigate SYN flood attacks', 'Detect keyloggers'],
      optionsRu: ['Шифровать сетевые данные', 'Отслеживать фишинг', 'Смягчать атаки SYN flood', 'Обнаруживать кейлоггеры'],
      answer: 2,
      expEn: 'SYN cookies prevent TCP SYN queue exhaustion during SYN flood attacks.',
      expRu: 'SYN cookies защищают очередь полуоткрытых соединений сервера от исчерпания при SYN flood.'
    },
    {
      num: 70, section: 'MID v2', topicRef: 'm13',
      qEn: 'What is the role of access control?',
      qRu: 'Какова роль контроля доступа (access control)?',
      options: ['Automate software updates', 'Monitor CPU usage', 'Increase system speed', 'Limit access to authorized users'],
      optionsRu: ['Автоматизировать обновления ПО', 'Мониторить загрузку ЦП', 'Увеличить скорость системы', 'Ограничивать доступ только авторизованными пользователями'],
      answer: 3,
      expEn: 'Access control enforces policies that restrict systems, applications, and data strictly to authorized users and processes.',
      expRu: 'Контроль доступа ограничивает доступ к ресурсам, допуская только авторизованных субъектов.'
    },
    {
      num: 71, section: 'MID v2', topicRef: 'm05',
      qEn: 'What is the purpose of WPA?',
      qRu: 'Каково назначение протокола WPA?',
      options: ['Monitor VPN traffic', 'Protect Wi-Fi networks', 'Block DDoS attacks', 'Encrypt SQL databases'],
      optionsRu: ['Мониторить VPN-трафик', 'Защищать беспроводные сети Wi-Fi', 'Блокировать DDoS-атаки', 'Шифровать SQL-базы данных'],
      answer: 1,
      expEn: 'Wi-Fi Protected Access (WPA) provides encryption and authentication for wireless LANs.',
      expRu: 'WPA (Wi-Fi Protected Access) предназначен для защиты и шифрования трафика в сетях Wi-Fi.'
    },
    {
      num: 72, section: 'MID v2', topicRef: 'm04',
      qEn: 'What helps prevent SQL injection attacks?',
      qRu: 'Что помогает предотвратить атаки SQL-инъекции?',
      options: ['Input validation and sanitization', 'MAC filtering', 'Using firewalls', 'VPN services'],
      optionsRu: ['Проверка (валидация) и очистка пользовательского ввода', 'MAC-фильтрация', 'Использование обычных файрволов', 'VPN-сервисы'],
      answer: 0,
      expEn: 'Strict input validation, sanitization, and parameterized queries prevent user input from being interpreted as SQL commands.',
      expRu: 'Валидация ввода, экранирование и параметризованные запросы не дают вводу превратиться в исполняемый SQL-код.'
    },
    {
      num: 73, section: 'MID v2', topicRef: 'm03',
      qEn: 'What is an ICMP flood attack?',
      qRu: 'Что такое атака ICMP flood?',
      options: ['A DDoS attack using echo requests', 'A password cracking method', 'A phishing scheme', 'A network encryption tool'],
      optionsRu: ['DDoS-атака с использованием ICMP echo-запросов', 'Метод взлома паролей', 'Фишинговая схема', 'Инструмент шифрования сети'],
      answer: 0,
      expEn: 'An ICMP flood sends a torrent of ICMP Echo Request packets to saturate network bandwidth and target processing.',
      expRu: 'ICMP flood засыпает цель потоком эхо-запросов ICMP (ping), перегружая канал и CPU.'
    },
    {
      num: 74, section: 'MID v2', topicRef: 'm03',
      qEn: 'What is a DNS flood?',
      qRu: 'Что такое DNS flood?',
      options: ['Malware infection', 'A phishing attempt', 'A DDoS attack targeting DNS servers', 'An SQL injection method'],
      optionsRu: ['Заражение вредоносным ПО', 'Попытка фишинга', 'DDoS-атака, нацеленная на DNS-серверы', 'Метод SQL-инъекции'],
      answer: 2,
      expEn: 'A DNS flood overwhelms authoritative or recursive DNS servers with massive query loads so domain resolution fails.',
      expRu: 'DNS flood — это DDoS-атака на DNS-серверы, делающая невозможным разрешение доменных имён.'
    },
    {
      num: 75, section: 'MID v2', topicRef: 'm04',
      qEn: 'Which attack method sends many GET or POST requests?',
      qRu: 'Какой метод атаки отправляет множество запросов GET или POST?',
      options: ['HTTP flood', 'Phishing', 'SQL injection', 'SYN flood'],
      optionsRu: ['HTTP flood', 'Фишинг', 'SQL-инъекция', 'SYN flood'],
      answer: 0,
      expEn: 'HTTP floods overwhelm web servers by sending high volumes of HTTP GET or POST requests.',
      expRu: 'HTTP flood перегружает веб-приложение множеством HTTP-запросов GET или POST.'
    },
    {
      num: 76, section: 'MID v2', topicRef: 'm22',
      qEn: 'What is the purpose of a security audit?',
      qRu: 'Какова цель аудита безопасности (security audit)?',
      options: ['Monitor CPU usage', 'Automate system backups', 'Assess compliance with security policies', 'Increase bandwidth'],
      optionsRu: ['Отслеживать загрузку ЦП', 'Автоматизировать бэкапы', 'Оценить соответствие политикам и стандартам безопасности', 'Увеличить ширину канала'],
      answer: 2,
      expEn: 'A security audit independently evaluates whether systems, controls, and practices comply with established policies and standards.',
      expRu: 'Аудит безопасности проверяет соответствие систем и процессов утверждённым политикам и стандартам.'
    },
    {
      num: 77, section: 'MID v2', topicRef: 'm05',
      qEn: 'What is Wi-Fi MAC filtering?',
      qRu: 'Что такое MAC-фильтрация в Wi-Fi?',
      options: ['Allows or blocks devices based on MAC addresses', 'Encrypts passwords', 'Blocks SQL injections', 'Monitors system uptime'],
      optionsRu: ['Разрешает или блокирует устройства на основе их MAC-адресов', 'Шифрует пароли', 'Блокирует SQL-инъекции', 'Отслеживает время работы системы'],
      answer: 0,
      expEn: 'Wi-Fi MAC filtering restricts access point association to approved device MAC addresses (or blocks listed ones).',
      expRu: 'Wi-Fi MAC-фильтрация допускает или блокирует клиентские устройства по их аппаратным MAC-адресам.'
    },
    {
      num: 78, section: 'MID v2', topicRef: 'm01',
      qEn: 'What is a botnet?',
      qRu: 'Что такое ботнет?',
      options: ['A network of malware-infected devices', 'An encryption protocol', 'A password manager', 'A VPN service'],
      optionsRu: ['Сеть устройств, заражённых вредоносным ПО', 'Протокол шифрования', 'Менеджер паролей', 'VPN-сервис'],
      answer: 0,
      expEn: 'A botnet consists of malware-infected computers, servers, or IoT devices controlled remotely to launch DDoS or spam campaigns.',
      expRu: 'Ботнет состоит из множества заражённых устройств под единым удалённым управлением злоумышленника.'
    },
    {
      num: 79, section: 'MID v2', topicRef: 'm03',
      qEn: 'What are SYN flood attacks designed to do?',
      qRu: 'Для чего предназначены атаки SYN flood?',
      options: ['Install spyware', 'Exhaust server resources', 'Encrypt network traffic', 'Increase query speed'],
      optionsRu: ['Устанавливать шпионское ПО', 'Истощать ресурсы сервера', 'Шифровать сетевой трафик', 'Увеличивать скорость запросов'],
      answer: 1,
      expEn: 'SYN floods fill the server backlog with incomplete TCP handshakes until legitimate connections are rejected.',
      expRu: 'Атаки SYN flood исчерпывают ресурсы и память сервера незавершёнными TCP-подключениями.'
    },
    {
      num: 80, section: 'MID v2', topicRef: 'm15',
      qEn: 'What does a firewall do?',
      qRu: 'Что делает межсетевой экран?',
      options: ['Encrypts network traffic', 'Blocks unauthorized access', 'Detects SQL injections', 'Monitors CPU usage'],
      optionsRu: ['Шифрует сетевой трафик', 'Блокирует несанкционированный доступ', 'Обнаруживает SQL-инъекции', 'Мониторит загрузку ЦП'],
      answer: 1,
      expEn: 'A firewall inspects traffic against security policies to block unauthorized access across network boundaries.',
      expRu: 'Межсетевой экран фильтрует трафик по правилам и блокирует несанкционированный доступ.'
    },
    {
      num: 81, section: 'MID v2', topicRef: 'm05',
      qEn: 'What is the difference between WPA2 and WPA3?',
      qRu: 'В чём разница между WPA2 и WPA3?',
      options: ['WPA3 disables VPN access', 'WPA3 offers stronger encryption', 'WPA3 is older than WPA2', 'WPA3 requires less bandwidth'],
      optionsRu: ['WPA3 отключает доступ через VPN', 'WPA3 обеспечивает более сильное шифрование', 'WPA3 старше WPA2', 'WPA3 требует меньше полосы пропускания'],
      answer: 1,
      expEn: 'WPA3 improves upon WPA2 with stronger encryption, SAE handshake security, and forward secrecy.',
      expRu: 'WPA3 предлагает более стойкое шифрование и защищённый от перебора обмен ключами (SAE) по сравнению с WPA2.'
    },
    {
      num: 82, section: 'MID v2', topicRef: 'm09',
      qEn: 'How do DLP systems protect organizations?',
      qRu: 'Как системы DLP защищают организации?',
      options: ['Monitor network speed', 'Encrypt user accounts', 'Prevent unauthorized data loss', 'Block phishing emails'],
      optionsRu: ['Мониторят скорость сети', 'Шифруют учётные записи', 'Предотвращают несанкционированную утечку данных', 'Блокируют фишинговые письма'],
      answer: 2,
      expEn: 'DLP prevents sensitive information from leaving the organization without authorization.',
      expRu: 'DLP-системы выявляют конфиденциальные данные и блокируют их несанкционированный вывод за пределы организации.'
    },
    {
      num: 83, section: 'MID v2', topicRef: 'lec03',
      qEn: 'Which businesses are most vulnerable to DDoS attacks?',
      qRu: 'Какие организации наиболее уязвимы для DDoS-атак?',
      options: ['Manufacturing plants', 'Financial institutions', 'Local restaurants', 'Farms'],
      optionsRu: ['Производственные заводы', 'Финансовые учреждения', 'Местные рестораны', 'Фермерские хозяйства'],
      answer: 1,
      expEn: 'Financial institutions rely heavily on continuous online availability and are prime targets for DDoS disruption and extortion.',
      expRu: 'Финансовые учреждения (банки, платёжные сервисы) критически зависят от доступности онлайн-каналов и часто атакуются DDoS.'
    },
    {
      num: 84, section: 'MID v2', topicRef: 'm19',
      qEn: 'What is HTTPS used for?',
      qRu: 'Для чего используется HTTPS?',
      options: ['Disable firewalls', 'Encrypt web traffic', 'Optimize network speed', 'Block spam'],
      optionsRu: ['Отключение файрволов', 'Шифрование веб-трафика', 'Оптимизация скорости сети', 'Блокировка спама'],
      answer: 1,
      expEn: 'HTTPS wraps HTTP inside TLS to encrypt and authenticate web traffic between client and server.',
      expRu: 'HTTPS использует TLS для шифрования веб-трафика и проверки подлинности сервера.'
    },
    {
      num: 85, section: 'MID v2', topicRef: 'm18',
      qEn: 'What is the primary purpose of encryption?',
      qRu: 'Какова основная цель шифрования?',
      options: ['Improve network speed', 'Automate software updates', 'Protect data from unauthorized access', 'Monitor CPU usage'],
      optionsRu: ['Повысить скорость сети', 'Автоматизировать обновления ПО', 'Защитить данные от несанкционированного доступа', 'Мониторить загрузку ЦП'],
      answer: 2,
      expEn: 'Encryption keeps stored and transmitted data confidential against unauthorized reading.',
      expRu: 'Шифрование защищает конфиденциальность данных от несанкционированного доступа.'
    },
    {
      num: 86, section: 'MID v2', topicRef: 'm01',
      qEn: 'What is corporate espionage?',
      qRu: 'Что такое корпоративный шпионаж?',
      options: ['Encrypting traffic', 'Stealing confidential data', 'Monitoring email servers', 'Blocking malware'],
      optionsRu: ['Шифрование трафика', 'Кража конфиденциальных данных компании', 'Мониторинг почтовых серверов', 'Блокировка вредоносного ПО'],
      answer: 1,
      expEn: 'Corporate espionage involves stealing proprietary or confidential business data for competitive or financial advantage.',
      expRu: 'Корпоративный шпионаж — это хищение коммерческих секретов и конфиденциальных данных компании.'
    },
    {
      num: 87, section: 'MID v2', topicRef: 'm27',
      qEn: 'What is the main purpose of forensic analysis in cybersecurity?',
      qRu: 'Какова основная цель криминалистического анализа (форензики) в кибербезопасности?',
      options: ['Automate system updates', 'Encrypt network logs', 'Identify software vulnerabilities', 'Reconstruct events from a security breach'],
      optionsRu: ['Автоматизировать обновления', 'Шифровать сетевые журналы', 'Искать уязвимости ПО', 'Восстановить хронологию событий инцидента / взлома'],
      answer: 3,
      expEn: 'Digital forensics preserves and analyzes evidence to reconstruct the exact sequence of actions in a security breach.',
      expRu: 'Цифровая форензика собирает и исследует улики, чтобы точно реконструировать ход инцидента.'
    },
    {
      num: 88, section: 'MID v2', topicRef: 'm13',
      qEn: 'What does role-based access control (RBAC) achieve?',
      qRu: 'Что обеспечивает ролевой контроль доступа (RBAC)?',
      options: ['Disables unauthorized Wi-Fi connections', 'Limits access based on user roles', 'Automates database queries', 'Encrypts all network traffic'],
      optionsRu: ['Отключает неавторизованные Wi-Fi подключения', 'Ограничивает доступ на основе ролей пользователей', 'Автоматизирует запросы к БД', 'Шифрует весь сетевой трафик'],
      answer: 1,
      expEn: 'RBAC restricts resource permissions to only what each user role requires.',
      expRu: 'RBAC ограничивает права доступа в строгом соответствии с назначенной пользователю ролью.'
    },
    {
      num: 89, section: 'MID v2', topicRef: 'm27',
      qEn: 'What is the first step in incident response?',
      qRu: 'Каков первый шаг в процессе реагирования на инцидент (в списке вариантов)?',
      options: ['Encrypt data backups', 'Restore network speed', 'Identify the incident', 'Disable all user accounts'],
      optionsRu: ['Зашифровать бэкапы', 'Восстановить скорость сети', 'Идентифицировать (обнаружить) инцидент', 'Отключить все учётные записи'],
      answer: 2,
      expEn: 'When responding to an active event, detection and identification of the incident come before containment and recovery.',
      expRu: 'Реакция на конкретный инцидент начинается с его обнаружения и идентификации, прежде чем переходить к сдерживанию и восстановлению.'
    },
    {
      num: 90, section: 'MID v2', topicRef: 'm03',
      qEn: 'How do SYN cookies help protect systems?',
      qRu: 'Как SYN cookies помогают защитить системы?',
      options: ['Speed up packet transmission', 'Mitigate SYN flood attacks', 'Encrypt IP addresses', 'Disable unused network ports'],
      optionsRu: ['Ускоряют передачу пакетов', 'Смягчают атаки SYN flood', 'Шифруют IP-адреса', 'Отключают неиспользуемые порты'],
      answer: 1,
      expEn: 'SYN cookies defend TCP listeners from SYN flood resource exhaustion.',
      expRu: 'SYN cookies предотвращают переполнение очереди соединений при SYN flood.'
    },
    {
      num: 91, section: 'MID v2', topicRef: 'm03',
      qEn: 'What is the impact of DNS reflection attacks?',
      qRu: 'Каково воздействие атак DNS-отражения (DNS reflection)?',
      options: ['Encrypt server data', 'Overload the target with amplified traffic', 'Disable antivirus software', 'Scan for open ports'],
      optionsRu: ['Шифрование данных сервера', 'Перегрузка цели многократно усиленным трафиком', 'Отключение антивируса', 'Сканирование открытых портов'],
      answer: 1,
      expEn: 'Small spoofed DNS queries trigger much larger DNS responses aimed at the victim, overloading it with amplified traffic.',
      expRu: 'DNS reflection многократно усиливает исходящий трафик от серверов-отражателей, обрушивая его на жертву.'
    },
    {
      num: 92, section: 'MID v2', topicRef: 'lec10',
      qEn: 'What makes IoT devices vulnerable to cyberattacks?',
      qRu: 'Что делает IoT-устройства уязвимыми для кибератак?',
      options: ['They are expensive to secure.', 'They often lack strong security protocols', 'They block unauthorized traffic by default.', 'They use encrypted connections.'],
      optionsRu: ['Их дорого защищать.', 'В них часто отсутствуют сильные механизмы и протоколы безопасности', 'Они по умолчанию блокируют неавторизованный трафик.', 'Они используют шифрованные соединения.'],
      answer: 1,
      expEn: 'IoT devices commonly ship with weak/default passwords, unpatched firmware, and missing security protocols, making them prime botnet recruits.',
      expRu: 'Устройства IoT часто имеют пароли по умолчанию, редкие обновления и слабые протоколы безопасности.'
    },
    {
      num: 93, section: 'MID v2', topicRef: 'm20',
      qEn: 'What helps detect unauthorized access attempts?',
      qRu: 'Что помогает обнаружить попытки несанкционированного доступа?',
      options: ['Using MAC filtering', 'Increasing bandwidth', 'Analyzing network traffic logs', 'Disabling encryption protocols'],
      optionsRu: ['Использование MAC-фильтрации', 'Увеличение полосы пропускания', 'Анализ журналов сетевого трафика', 'Отключение шифрования'],
      answer: 2,
      expEn: 'Inspecting network traffic logs surfaces suspicious connections, brute-force logins, and unauthorized access probes.',
      expRu: 'Анализ сетевых логов выявляет подозрительные подключения и попытки несанкционированного доступа.'
    },
    {
      num: 94, section: 'MID v2', topicRef: 'm05',
      qEn: 'What does WPA stand for?',
      qRu: 'Что означает аббревиатура WPA (в формулировке экзаменационного теста)?',
      options: ['Wireless Protected Access', 'Web Page Access', 'Wi-Fi Protected Area', 'Wireless Protocol Agreement'],
      optionsRu: ['Wireless Protected Access (в оригинале стандарта — Wi-Fi Protected Access)', 'Web Page Access', 'Wi-Fi Protected Area', 'Wireless Protocol Agreement'],
      answer: 0,
      expEn: 'In the exam PDF key, option A ("Wireless Protected Access") is marked correct (official Wi-Fi Alliance name: Wi-Fi Protected Access).',
      expRu: 'В ключе экзаменационного PDF отмечен вариант A (официальная расшифровка Wi-Fi Alliance — Wi-Fi Protected Access).'
    },
    {
      num: 95, section: 'MID v2', topicRef: 'm05',
      qEn: 'How does WPA3 improve Wi-Fi security?',
      qRu: 'Как WPA3 повышает безопасность Wi-Fi?',
      options: ['Introduces stronger encryption and protects against weak passwords', 'Replaces MAC filtering', 'Requires fewer authentication steps', 'Uses weaker encryption for faster performance'],
      optionsRu: ['Внедряет более сильное шифрование и защищает от атак на слабые пароли', 'Заменяет MAC-фильтрацию', 'Требует меньше шагов аутентификации', 'Использует более слабое шифрование ради скорости'],
      answer: 0,
      expEn: 'WPA3 uses Simultaneous Authentication of Equals (SAE) to stop offline dictionary attacks even when passwords are weak, plus stronger encryption.',
      expRu: 'WPA3 (SAE) усиливает шифрование и защищает от офлайн-перебора даже при несложных паролях.'
    },
    {
      num: 96, section: 'MID v2', topicRef: 'm05',
      qEn: 'What is MAC filtering used for?',
      qRu: 'Для чего используется MAC-фильтрация?',
      options: ['Monitor database performance', 'Allow or block devices based on their MAC addresses', 'Encrypt network traffic', 'Increase bandwidth'],
      optionsRu: ['Мониторить производительность БД', 'Разрешать или блокировать устройства по их MAC-адресам', 'Шифровать сетевой трафик', 'Увеличивать полосу пропускания'],
      answer: 1,
      expEn: 'MAC filtering enforces an allowlist or blocklist of hardware MAC addresses on a switch or wireless access point.',
      expRu: 'MAC-фильтрация разрешает или запрещает подключение к сети на основании списка MAC-адресов.'
    },
    // ==================== END v1 (50 questions: PDF #1–50) ====================
    {
      num: 97, section: 'END v1', topicRef: 'm06',
      qEn: 'Why is proper network administration crucial for organizations?',
      qRu: 'Почему грамотное администрирование сети критически важно для организаций?',
      options: ['It simplifies the process of connecting individual computers and devices.', 'Effective network administration ensures the proper functioning of information systems within an organization.', 'Network administration focuses primarily on user convenience and troubleshooting technical issues.', 'It eliminates the need for physical security measures to protect IT infrastructure.'],
      optionsRu: ['Оно упрощает подключение отдельных компьютеров и устройств.', 'Эффективное администрирование сети обеспечивает корректное функционирование информационных систем организации.', 'Сетевое администрирование сводится к удобству пользователей и устранению мелких сбоев.', 'Оно отменяет необходимость физической защиты ИТ-инфраструктуры.'],
      answer: 1,
      expEn: 'Effective network administration keeps the organization’s information systems reliable, secure, and functioning properly.',
      expRu: 'Грамотное сетевое администрирование обеспечивает стабильную, безопасную и корректную работу всех информационных систем.'
    },
    {
      num: 98, section: 'END v1', topicRef: 'm06',
      qEn: 'What are the three main categories of network management software?',
      qRu: 'Каковы три основные категории программного обеспечения для управления сетью?',
      options: ['Network management platforms, system administration tools, and user authentication software.', 'Proprietary software from network hardware vendors, open-source network management tools, and cloud-based solutions.', 'Network management platforms, management applications from hardware manufacturers, and third-party software for specific tasks.', 'Operating system management tools, network security software, and user productivity applications.'],
      optionsRu: ['Платформы управления сетью, инструменты системного администрирования и ПО аутентификации.', 'Проприетарное ПО вендоров, open-source инструменты и облачные решения.', 'Платформы управления сетью (NMP), приложения управления от производителей оборудования и стороннее ПО для конкретных задач.', 'Средства управления ОС, ПО безопасности и офисные приложения.'],
      answer: 2,
      expEn: 'The course divides network management software into NMPs, vendor hardware management apps, and specialized third-party tools.',
      expRu: 'В курсе выделяют три категории: платформы управления сетью (NMP), утилиты от производителей оборудования и стороннее ПО под узкие задачи.'
    },
    {
      num: 99, section: 'END v1', topicRef: 'm06',
      qEn: 'What does a Network Management Platform (NMP) typically offer to network administrators?',
      qRu: 'Что платформа управления сетью (NMP) обычно предоставляет сетевым администраторам?',
      options: ['NMPs provide a centralized platform for managing and automating various network administration tasks.', 'Network Management Platforms are software tools designed specifically for troubleshooting network connectivity issues.', 'NMPs offer a standardized interface for configuring different network devices from various manufacturers.', 'Network Management Platforms are primarily used for collecting and analyzing network performance data.'],
      optionsRu: ['NMP предоставляет централизованную платформу для управления и автоматизации различных задач сетевого администрирования.', 'NMP — это инструменты исключительно для диагностики обрывов связи.', 'NMP даёт единый стандартный интерфейс для настройки устройств всех производителей.', 'NMP используется только для сбора метрик производительности.'],
      answer: 0,
      expEn: 'An NMP centralizes and automates configuration, monitoring, fault tracking, and administration across network devices.',
      expRu: 'NMP объединяет и автоматизирует задачи мониторинга, конфигурации и администрирования сети в единой консоли.'
    },
    {
      num: 100, section: 'END v1', topicRef: 'm02',
      qEn: 'What is the primary benefit of using Network Address Translation (NAT) for network security?',
      qRu: 'В чём главное преимущество NAT для сетевой безопасности?',
      options: ['NAT encrypts all data traffic traveling between the internal network and the internet.', 'It reduces the number of public IP addresses needed, making it harder for attackers to identify specific targets.', 'NAT simplifies the process of managing firewalls and intrusion detection systems.', 'Network Address Translation offers a more secure alternative to using virtual private networks (VPNs).'],
      optionsRu: ['NAT шифрует весь трафик между внутренней сетью и интернетом.', 'Он сокращает число нужных публичных IP-адресов и скрывает внутреннюю адресацию, усложняя поиск конкретных целей.', 'NAT упрощает управление файрволами и IDS.', 'NAT — более безопасная замена VPN.'],
      answer: 1,
      expEn: 'NAT hides internal private IP topology behind fewer public IPs, making direct targeting of internal hosts much harder (it does not encrypt traffic).',
      expRu: 'NAT скрывает внутренние частные IP-адреса за ограниченным набором публичных IP, затрудняя точечные атаки извне.'
    },
    {
      num: 101, section: 'END v1', topicRef: 'm06',
      qEn: 'What is the role of an intrusion detection system (IDS) in network security?',
      qRu: 'Какова роль системы обнаружения вторжений (IDS) в сетевой безопасности?',
      options: ['An IDS encrypts all data traffic on the network to prevent unauthorized access.', 'It continuously monitors network activity for suspicious behavior and potential intrusions.', 'The primary function of an IDS is to filter incoming and outgoing traffic based on predefined security policies.', 'Intrusion detection systems are designed to manage and authenticate user access to network resources.'],
      optionsRu: ['IDS шифрует весь трафик в сети.', 'Она непрерывно отслеживает сетевую активность на предмет подозрительного поведения и возможных вторжений.', 'Главная функция IDS — фильтрация трафика по правилам (как у файрвола).', 'IDS предназначена для аутентификации пользователей.'],
      answer: 1,
      expEn: 'IDS continuously monitors traffic/events and raises alerts when suspicious signatures or anomalies appear.',
      expRu: 'IDS непрерывно мониторит сеть и сигнализирует о подозрительной активности и признаках вторжения.'
    },
    {
      num: 102, section: 'END v1', topicRef: 'm09',
      qEn: 'How does whitelisting improve network security compared to blacklisting?',
      qRu: 'Как белые списки (whitelisting) повышают безопасность по сравнению с чёрными списками (blacklisting)?',
      options: ['Whitelisting allows access to all websites except for those specifically blocked on the blacklist.', 'Both whitelisting and blacklisting offer equivalent levels of security for network access.', 'Whitelisting requires less ongoing maintenance compared to managing a blacklist of unauthorized sites.', 'It offers a more comprehensive approach by restricting access only to pre-approved websites.'],
      optionsRu: ['Белый список разрешает всё, кроме занесённого в чёрный список.', 'Оба подхода дают одинаковый уровень защиты.', 'Белый список требует меньше сопровождения.', 'Он обеспечивает более строгую защиту, разрешая доступ только к заранее одобренным ресурсам (остальное запрещено).'],
      answer: 3,
      expEn: 'Whitelisting follows default-deny: only explicitly pre-approved websites/apps are permitted, blocking unknown threats automatically.',
      expRu: 'Белый список работает по принципу «запрещено всё, кроме явно разрешённого», что надёжнее отсекает неизвестные угрозы.'
    },
    {
      num: 103, section: 'END v1', topicRef: 'm06',
      qEn: 'What is the purpose of using a proxy server for internet access from workstations?',
      qRu: 'Какова цель использования прокси-сервера для выхода рабочих станций в интернет?',
      options: ['It allows for centralized control and monitoring of outgoing traffic to identify potential security risks', 'A proxy server encrypts all data traffic between user devices and the internet.', 'Proxy servers function by translating private IP addresses into public addresses for internet access.', 'The primary function of a proxy server is to improve the overall speed and performance of web browsing.'],
      optionsRu: ['Он обеспечивает централизованный контроль и мониторинг исходящего трафика для выявления угроз безопасности.', 'Прокси шифрует весь трафик между пользователем и интернетом.', 'Прокси транслирует частные IP в публичные (это NAT).', 'Единственная функция прокси — ускорение браузера.'],
      answer: 0,
      expEn: 'A forward proxy mediates outbound requests, allowing centralized URL filtering, logging, and inspection of outgoing traffic.',
      expRu: 'Прокси-сервер служит единой точкой выхода, позволяя централизованно контролировать, фильтровать и логировать исходящий трафик.'
    },
    {
      num: 104, section: 'END v1', topicRef: 'm12',
      qEn: 'What security benefit does network segmentation offer?',
      qRu: 'Какое преимущество безопасности даёт сегментация сети?',
      options: ['Network segmentation simplifies the process of network troubleshooting and maintenance.', 'By dividing the network into functional units, it limits the potential damage caused by a security breach in one segment.', 'Network segmentation eliminates the need for firewalls and other network security controls.', 'It reduces the overall complexity of network management and administration tasks.'],
      optionsRu: ['Упрощает устранение сетевых неполадок.', 'Разделяя сеть на функциональные сегменты, она ограничивает потенциальный ущерб при взломе одного сегмента.', 'Отменяет необходимость файрволов и других защитных мер.', 'Снижает общую сложность управления сетью.'],
      answer: 1,
      expEn: 'Segmentation isolates departments/zones so a breach in one functional unit cannot freely compromise the rest of the network.',
      expRu: 'Разделение сети на изолированные зоны локализует инцидент внутри одного сегмента и не даёт атаке распространиться дальше.'
    },
    {
      num: 105, section: 'END v1', topicRef: 'm05',
      qEn: 'What is the main principle to secure Wi-Fi networks?',
      qRu: 'Каков главный принцип защиты сетей Wi-Fi?',
      options: ['To make attacks less profitable for attackers and to completely block any unauthorized access.', 'To make successful attacks effortless.', 'To hide the network name (SSID).', 'To make attacks more profitable for attackers.'],
      optionsRu: ['Сделать атаки невыгодными для злоумышленников и полностью заблокировать несанкционированный доступ.', 'Сделать успешные атаки лёгкими.', 'Скрыть имя сети (SSID).', 'Сделать атаки более прибыльными.'],
      answer: 0,
      expEn: 'Wi-Fi security combines strong encryption/authentication to block unauthorized access and raise attacker cost above potential gain.',
      expRu: 'Защита Wi-Fi строится на блокировании несанкционированного доступа и повышении стоимости/сложности атаки для взломщика.'
    },
    {
      num: 106, section: 'END v1', topicRef: 'm05',
      qEn: 'Why is Wi-Fi network security important?',
      qRu: 'Почему важна безопасность беспроводных сетей Wi-Fi?',
      options: ['To prevent users from connecting to the network.', 'To maintain a strong Wi-Fi signal.', 'To protect data from unauthorized access and eavesdropping.', 'To limit the number of devices that can connect.'],
      optionsRu: ['Чтобы запретить всем пользователям подключаться к сети.', 'Чтобы поддерживать сильный сигнал.', 'Чтобы защитить данные от несанкционированного доступа и перехвата (прослушивания) в радиоэфире.', 'Чтобы ограничить количество устройств.'],
      answer: 2,
      expEn: 'Radio waves broadcast through open air, so encryption and access control are essential to stop eavesdropping and rogue access.',
      expRu: 'Радиосигнал Wi-Fi распространяется открыто в эфире, поэтому защита нужна для предотвращения перехвата данных и чужих подключений.'
    },
    {
      num: 107, section: 'END v1', topicRef: 'm05',
      qEn: 'What is the document that defines the Enhanced Open (OWE) standard?',
      qRu: 'Какой документ определяет стандарт Enhanced Open (OWE — Opportunistic Wireless Encryption)?',
      options: ['WPA3 security protocol specification.', 'Internet Engineering Task Force RFC 8110.', 'MAC address filtering access control list.', 'Rogue access point detection guidelines.'],
      optionsRu: ['Спецификация протокола WPA3.', 'Стандарт IETF RFC 8110.', 'Список контроля доступа по MAC-фильтрации.', 'Руководство по обнаружению несанкционированных точек доступа.'],
      answer: 1,
      expEn: 'Opportunistic Wireless Encryption (Enhanced Open / OWE) is formally specified in IETF RFC 8110.',
      expRu: 'Стандарт Enhanced Open (OWE), шифрующий открытые сети без пароля, определён в документе IETF RFC 8110.'
    },
    {
      num: 108, section: 'END v1', topicRef: 'm05',
      qEn: 'Besides encryption and network hiding, what other methods can improve Wi-Fi security indirectly?',
      qRu: 'Помимо шифрования и скрытия сети, какой метод косвенно повышает безопасность Wi-Fi?',
      options: ['Disabling internet access for all devices.', 'Increasing the number of access points.', 'Using wired connections whenever possible.', 'Blocking all unknown MAC addresses.'],
      optionsRu: ['Отключение интернета для всех устройств.', 'Увеличение количества точек доступа (с пониженной мощностью сигнала).', 'Использование проводных соединений везде, где возможно.', 'Блокировка всех неизвестных MAC-адресов.'],
      answer: 1,
      expEn: 'Using more low-power access points inside the building reduces signal bleed outside walls compared to one high-power AP.',
      expRu: 'Размещение нескольких точек доступа с меньшей мощностью удерживает радиосигнал внутри стен здания (см. Лекцию 4).'
    },
    {
      num: 109, section: 'END v1', topicRef: 'm05',
      qEn: 'How does increasing the number of access points make it harder for attackers to intercept data?',
      qRu: 'Почему увеличение числа точек доступа затрудняет перехват данных злоумышленником?',
      options: ['It masks the SSID from being detected.', 'It requires attackers to be closer to the network.', 'It encrypts data packets with multiple layers.', 'It disrupts the connection attempts of unauthorized devices.'],
      optionsRu: ['Это маскирует SSID от обнаружения.', 'Это вынуждает злоумышленника находиться физически ближе к сети (так как мощность каждой ТД снижается).', 'Это шифрует пакеты в несколько слоёв.', 'Это обрывает попытки подключения чужих устройств.'],
      answer: 1,
      expEn: 'More APs operating at lower transmit power shrink the external RF footprint, forcing eavesdroppers physically closer.',
      expRu: 'При большем числе маломощных ТД радиус утечки сигнала за периметр здания уменьшается, и перехватчику нужно подходить ближе.'
    },
    {
      num: 110, section: 'END v1', topicRef: 'm05',
      qEn: 'How does Client Steering prioritize network bands for device connections?',
      qRu: 'Как технология Client Steering (Band Steering) выбирает частотный диапазон для клиентских устройств?',
      options: ['It prioritizes the 5 GHz band for faster data transfer speeds.', 'It always connects devices to the 2.4 GHz band for better stability.', 'It assigns devices to whichever band has the least congestion.', 'It requires manual configuration for each device to choose a band.'],
      optionsRu: ['Она отдаёт приоритет диапазону 5 ГГц для более высокой скорости передачи данных.', 'Всегда подключает к 2,4 ГГц ради стабильности.', 'Назначает наименее загруженный диапазон.', 'Требует ручной настройки на каждом устройстве.'],
      answer: 0,
      expEn: 'Client Steering (Band Steering) steers dual-band clients toward the faster, less crowded 5 GHz band instead of 2.4 GHz.',
      expRu: 'Client Steering направляет совместимых клиентов в диапазон 5 ГГц для большей скорости и разгрузки 2,4 ГГц.'
    },
    {
      num: 111, section: 'END v1', topicRef: 'm05',
      qEn: 'What is the main drawback of a single access point with a circular signal pattern for Wi-Fi coverage?',
      qRu: 'В чём главный недостаток одной точки доступа с круговой диаграммой покрытия?',
      options: ['It cannot differentiate between authorized and unauthorized devices.', 'The signal strength is too weak for long-range connections.', 'It creates blind spots within buildings and extends beyond the desired area.', 'It is more susceptible to interference from external sources.'],
      optionsRu: ['Она не различает своих и чужих клиентов.', 'Мощность сигнала слишком мала.', 'Она оставляет «мёртвые зоны» внутри прямоугольного здания и одновременно «светит» далеко за пределы периметра.', 'Она более подвержена внешним помехам.'],
      answer: 2,
      expEn: 'A circular coverage bubble rarely matches rectangular office layouts—leaving indoor dead zones while spilling RF outdoors.',
      expRu: 'Круг не вписывается в геометрию здания: в углах остаются мёртвые зоны, а снаружи сигнал выходит на улицу/парковку.'
    },
    {
      num: 112, section: 'END v1', topicRef: 'm05',
      qEn: 'What is the primary function of Auto-Healing in a Wi-Fi network?',
      qRu: 'Какова основная функция технологии Auto-Healing в сети Wi-Fi?',
      options: ['To automatically adjust the Wi-Fi password for increased security.', 'To optimize signal strength and coverage by adjusting access point power.', 'To identify and block unauthorized access points impersonating the network', 'To prioritize internet traffic for specific devices connected to the network.'],
      optionsRu: ['Автоматически менять пароль Wi-Fi.', 'Оптимизировать уровень сигнала и покрытие путём автоматической регулировки мощности точек доступа.', 'Выявлять и блокировать поддельные точки доступа.', 'Приоритизировать интернет-трафик конкретных устройств.'],
      answer: 1,
      expEn: 'Auto-Healing automatically tunes AP radio power and channels to compensate for interference or a failed neighboring AP.',
      expRu: 'Auto-Healing автоматически корректирует мощность передатчиков ТД для поддержания оптимального покрытия при сбоях или помехах.'
    },
    {
      num: 113, section: 'END v1', topicRef: 'm04',
      qEn: 'Why are client-side attacks becoming increasingly dangerous for enterprises?',
      qRu: 'Почему атаки на клиентскую сторону (client-side) становятся всё более опасными для компаний?',
      options: ['Enterprises have less control over user devices compared to their own servers.', 'Because they target outdated server-side security measures.', 'There is a growing number of scripts loaded from third-parties on websites.', 'Client-side security solutions are not as effective as server-side solutions.'],
      optionsRu: ['Компании имеют меньше контроля над устройствами пользователей, чем над собственными серверами.', 'Потому что они атакуют устаревшие серверы.', 'На сайтах всё больше сторонних скриптов.', 'Клиентские средства защиты менее эффективны, чем серверные.'],
      answer: 0,
      expEn: 'Enterprises directly govern their own servers, whereas user browsers and personal/remote devices operate with far less enterprise control.',
      expRu: 'У организации полный контроль над своими серверами, но гораздо меньше контроля над браузерами и конечными устройствами пользователей.'
    },
    {
      num: 114, section: 'END v1', topicRef: 'm04',
      qEn: 'What type of data handled on the client-side makes it a target for attackers?',
      qRu: 'Какой тип данных, обрабатываемых на клиентской стороне, делает её целью для атакующих?',
      options: ['Website layout and design elements', 'Login credentials for social media accounts', 'Anonymized browsing history data', 'Personally identifiable information (PII)'],
      optionsRu: ['Макет и элементы дизайна сайта', 'Учётные данные от соцсетей', 'Обезличенная история просмотров', 'Персональные данные (Personally Identifiable Information, PII)'],
      answer: 3,
      expEn: 'Client-side forms, cookies, and browser sessions regularly handle PII and payment data, making them prime Magecart/XSS targets.',
      expRu: 'На стороне клиента в браузере обрабатываются персональные данные (PII), формы и платёжная информация.'
    },
    {
      num: 115, section: 'END v1', topicRef: 'm04',
      qEn: 'Which of the following is NOT recommended as a client-side attack prevention strategy?',
      qRu: 'Что из перечисленного НЕ рекомендуется делать для защиты от атак на клиентскую сторону?',
      options: ['Regularly updating software and applications on the client-side.', 'Implementing Content Security Policies (CSPs) to control script behavior.', 'Storing sensitive website data in a dedicated and easily accessible meta field.', 'Splitting applications into smaller, more isolated components.'],
      optionsRu: ['Регулярно обновлять клиентское ПО.', 'Внедрять Content Security Policy (CSP) для контроля скриптов.', 'Хранить конфиденциальные данные сайта в специальном легкодоступном мета-поле.', 'Разделять приложения на более мелкие изолированные компоненты.'],
      answer: 2,
      expEn: 'Never store sensitive data in client-accessible HTML meta tags or DOM fields where scripts/attackers can trivially read it.',
      expRu: 'Хранить чувствительные данные в легкодоступном мета-поле на клиенте категорически небезопасно.'
    },
    {
      num: 116, section: 'END v1', topicRef: 'm04',
      qEn: 'Why is protecting first-party JavaScript from tampering attempts important?',
      qRu: 'Почему важно защищать собственный (first-party) JavaScript от попыток подмены/вмешательства?',
      options: ['To prevent unauthorized modification of website design elements.', 'To ensure the proper functionality and behavior of website features.', 'To safeguard sensitive information stored within the JavaScript code.', 'To comply with licensing agreements for third-party libraries used in the code.'],
      optionsRu: ['Чтобы не изменили дизайн сайта.', 'Чтобы гарантировать корректную работу и ожидаемое поведение функций сайта.', 'Чтобы скрыть секреты, зашитые внутри JS-кода.', 'Для соблюдения лицензий сторонних библиотек.'],
      answer: 1,
      expEn: 'Tampered first-party JavaScript alters how forms, checkouts, and app features execute in every user’s browser (e.g. Magecart skimming).',
      expRu: 'Модификация собственного JS-кода нарушает логику работы функций сайта (например, позволяет незаметно красть вводимые данные).'
    },
    {
      num: 117, section: 'END v1', topicRef: 'm04',
      qEn: 'What is the main technique used in a Cross-Site Scripting (XSS) attack?',
      qRu: 'Какая основная техника используется в атаке межсайтового скриптинга (XSS)?',
      options: ['Injecting malicious code into a trusted website.', 'Exploiting weaknesses in user authentication protocols.', 'Tricking users into downloading infected software attachments.', 'Disrupting communication between a web server and a user\'s browser.'],
      optionsRu: ['Внедрение вредоносного кода (обычно JavaScript) в доверенный веб-сайт.', 'Эксплуатация слабостей протоколов аутентификации.', 'Обманное скачивание заражённых вложений.', 'Обрыв связи между сервером и браузером.'],
      answer: 0,
      expEn: 'XSS injects malicious client-side scripts into a trusted website so victims’ browsers execute the script under that site’s origin.',
      expRu: 'При XSS вредоносный скрипт внедряется на доверенный сайт и выполняется в браузере жертвы.'
    },
    {
      num: 118, section: 'END v1', topicRef: 'm04',
      qEn: 'What is the similarity between XSS attacks and Malvertising attacks?',
      qRu: 'В чём сходство между атаками XSS и Malvertising (вредоносной рекламой)?',
      options: ['They both target vulnerabilities in server-side security measures.', 'They both rely on social engineering tactics to trick users.', 'They both involve injecting malicious code into legitimate websites.', 'They both require users to click on suspicious links or attachments.'],
      optionsRu: ['Обе нацелены только на серверные уязвимости.', 'Обе опираются на социальную инженерию.', 'Обе связаны с внедрением вредоносного кода на легитимные веб-сайты.', 'Обе обязательно требуют клика пользователя по ссылке.'],
      answer: 2,
      expEn: 'Both XSS and malvertising deliver malicious script/code through legitimate websites that users already trust.',
      expRu: 'Как XSS, так и malvertising доставляют вредоносный код через легитимные и внешне безопасные сайты.'
    },
    {
      num: 119, section: 'END v1', topicRef: 'm04',
      qEn: 'What is the BEST way to protect against XSS and Malvertising attacks?',
      qRu: 'Какой НАИЛУЧШИЙ способ защиты от атак XSS и Malvertising?',
      options: ['Relying solely on web browser security settings and extensions.', 'Combining server-side security measures with user awareness training.', 'Installing antivirus software that specifically targets web-based threats.', 'Avoiding all online interactions with websites that display advertisements.'],
      optionsRu: ['Полагаться только на настройки и расширения браузера.', 'Сочетать серверные меры защиты (санитизация, CSP, WAF) с обучением осведомлённости пользователей.', 'Установить специальный веб-антивирус.', 'Избегать любых сайтов с рекламой.'],
      answer: 1,
      expEn: 'Effective defense combines server-side sanitization, CSP/WAF, and user awareness training rather than relying on a single layer.',
      expRu: 'Лучшая защита — сочетание технических серверных мер (валидация, CSP) и обучения пользователей.'
    },
    {
      num: 120, section: 'END v1', topicRef: 'm04',
      qEn: 'Why are web applications becoming increasingly targeted by attackers?',
      qRu: 'Почему веб-приложения всё чаще становятся целью атакующих?',
      options: ['They are not more complex and have more vulnerabilities than traditional applications.', 'They often store sensitive customer data that attackers can exploit.', 'They are not easier to access remotely compared to internal business applications.', 'They require more maintenance and security updates compared to other software.'],
      optionsRu: ['Они проще и содержат больше уязвимостей.', 'Они часто хранят и обрабатывают конфиденциальные данные клиентов, которыми можно воспользоваться.', 'К ним сложнее получить удалённый доступ.', 'Они требуют больше обновлений.'],
      answer: 1,
      expEn: 'Web apps are internet-exposed 24/7 and process valuable customer PII, credentials, and payment records.',
      expRu: 'Веб-приложения открыты в интернет и содержат ценные данные клиентов, логины и платёжную информацию.'
    },
    {
      num: 121, section: 'END v1', topicRef: 'm15',
      qEn: 'What is the primary function of a Web Application Firewall (WAF)?',
      qRu: 'Какова основная функция межсетевого экрана веб-приложений (WAF)?',
      options: ['To encrypt data communication between the web application and users.', 'To continuously monitor user activity and identify suspicious behavior.', 'To detect and block attacks targeting vulnerabilities in the application.', 'To prevent unauthorized access attempts to the database where sensitive data is stored.'],
      optionsRu: ['Шифровать трафик между веб-приложением и пользователями.', 'Непрерывно отслеживать поведение пользователей.', 'Обнаруживать и блокировать атаки, направленные на уязвимости веб-приложения (SQLi, XSS и др.).', 'Блокировать доступ напрямую к БД.'],
      answer: 2,
      expEn: 'A WAF inspects Layer 7 HTTP/HTTPS traffic to detect and block application-layer attacks such as SQLi, XSS, and OWASP Top 10 exploits.',
      expRu: 'WAF анализирует HTTP/HTTPS-трафик (L7) для выявления и блокировки атак на уязвимости веб-приложения.'
    },
    {
      num: 122, section: 'END v1', topicRef: 'm05',
      qEn: 'Why is it important to avoid connecting to untrusted Wi-Fi networks or public charging stations?',
      qRu: 'Почему важно избегать подключения к недоверенным сетям Wi-Fi и публичным зарядным станциям?',
      options: ['They may be used to intercept data communication between your device and the internet.', 'They can damage your device\'s hardware due to unstable power fluctuations.', 'They might force your device to automatically download and install malicious apps.', 'They typically have slower internet connection speeds compared to private networks.'],
      optionsRu: ['Они могут использоваться для перехвата данных между вашим устройством и интернетом (MitM / Evil Twin / Juice Jacking).', 'Они повреждают железо скачками напряжения.', 'Они принудительно устанавливают вирусы без участия пользователя.', 'Они просто работают медленнее.'],
      answer: 0,
      expEn: 'Rogue Wi-Fi (Evil Twin) and compromised public USB ports can intercept traffic, steal credentials, or access device data.',
      expRu: 'Недоверенные точки Wi-Fi и публичные USB-станции могут использоваться для перехвата трафика и кражи данных.'
    },
    {
      num: 123, section: 'END v1', topicRef: 'lec06',
      qEn: 'What are some of the potential sources for malicious mobile applications?',
      qRu: 'Каковы потенциальные источники вредоносных мобильных приложений?',
      options: ['Only from unofficial third-party app stores.', 'Only from obscure websites offering downloadable APK files.', 'Rarely from official app stores like Google Play or App Store, but also possible.', 'Never from official app stores, as they have perfect security checks.'],
      optionsRu: ['Только из неофициальных сторонних магазинов.', 'Только со случайных сайтов с APK-файлами.', 'Преимущественно из неофициальных источников, но редко — также и через официальные магазины (Google Play / App Store).', 'Никогда из официальных магазинов, так как там идеальная проверка.'],
      answer: 2,
      expEn: 'While sideloaded APKs and third-party stores pose the highest risk, malicious apps occasionally slip past Google Play or App Store review too.',
      expRu: 'Хотя большинство угроз приходит из сторонних источников, вредоносные приложения изредка просачиваются и в официальные магазины.'
    },
    {
      num: 124, section: 'END v1', topicRef: 'lec06',
      qEn: 'What is the main advantage an attacker gains by controlling the communication channel between a mobile app and its server?',
      qRu: 'Какое главное преимущество получает атакующий, контролируя канал связи между мобильным приложением и сервером?',
      options: ['To disable updates for the app and prevent the user from patching vulnerabilities.', 'To steal login credentials and other sensitive data transmitted between the app and server.', 'To directly infect the user\'s device with additional malware.', 'To gain unauthorized access to the user\'s other installed mobile applications.'],
      optionsRu: ['Отключать обновления приложения.', 'Перехватывать и красть учётные данные и конфиденциальную информацию, передаваемую между приложением и сервером.', 'Напрямую заражать устройство другим ПО.', 'Получить доступ ко всем остальным приложениям на телефоне.'],
      answer: 1,
      expEn: 'Controlling the communication channel (MitM) enables intercepting tokens, credentials, and sensitive API payloads in transit.',
      expRu: 'Контроль канала связи (MitM) позволяет перехватывать логины, токены и конфиденциальные данные при передаче.'
    },
    {
      num: 125, section: 'END v1', topicRef: 'lec06',
      qEn: 'Deeplinks are special links that can trigger actions within a mobile app. How can deeplinks be exploited in a mobile app attack?',
      qRu: 'Диплинки (deeplinks) — специальные ссылки, запускающие действия внутри мобильного приложения. Как их можно эксплуатировать при атаке?',
      options: ['By tricking the user into clicking on a deeplink that redirects them to a phishing website.', 'By forcing the download of a malicious app disguised as a legitimate update.', 'By exploiting vulnerabilities in the code that handles deeplink processing within the app.', 'Deeplinks cannot be used for malicious purposes because they require user confirmation.'],
      optionsRu: ['Перенаправив пользователя на фишинговый сайт.', 'Принудительно скачав вредоносное обновление.', 'Эксплуатируя уязвимости в коде, который обрабатывает параметры диплинка внутри самого приложения.', 'Диплинки невозможно эксплуатировать, так как они требуют подтверждения.'],
      answer: 2,
      expEn: 'Improperly validated URI/deeplink handlers inside mobile apps can trigger unintended internal actions, data leaks, or token theft.',
      expRu: 'Ошибки валидации в обработчике диплинков внутри приложения позволяют вызывать нежелательные действия или перехватывать данные.'
    },
    {
      num: 126, section: 'END v1', topicRef: 'lec10',
      qEn: 'What is the most important security practice mobile app developers should implement to reduce vulnerabilities?',
      qRu: 'Какую важнейшую практику разработчики мобильных приложений должны внедрить для снижения числа уязвимостей?',
      options: ['Restricting user access to certain features and functionalities within the app.', 'Implementing a security development lifecycle (SDL) with regular security testing.', 'Focusing on adding new features and functionalities to meet user demands quickly.', 'Encouraging users to report any bugs or suspicious behavior they encounter in the app'],
      optionsRu: ['Ограничивать доступ пользователей к функциям.', 'Внедрить жизненный цикл безопасной разработки (SDL) с регулярным тестированием безопасности.', 'Делать ставку на максимально быстрый выпуск новых функций.', 'Полагаться только на жалобы пользователей о багах.'],
      answer: 1,
      expEn: 'Building security into every phase via a Secure Development Lifecycle (SDL) with testing prevents flaws before release.',
      expRu: 'Внедрение SDL (жизненного цикла безопасной разработки) и регулярного тестирования позволяет устранять уязвимости ещё до релиза.'
    },
    {
      num: 127, section: 'END v1', topicRef: 'm23',
      qEn: 'What is penetration testing designed to achieve?',
      qRu: 'Для достижения какой цели предназначено тестирование на проникновение (penetration testing)?',
      options: ['To identify and fix all possible vulnerabilities in a system.', 'To simulate real-world attacks and expose weaknesses in a system\'s defenses.', 'To replace other security testing methods entirely.', 'To improve the user experience of a system by identifying usability issues.'],
      optionsRu: ['Найти и автоматически исправить все возможные уязвимости.', 'Сымитировать реальные атаки и выявить слабые места в защите системы.', 'Полностью заменить все прочие виды проверки.', 'Улучшить удобство интерфейса.'],
      answer: 1,
      expEn: 'Penetration testing simulates authorized, real-world adversarial exploitation to test how deep an attacker can penetrate defenses.',
      expRu: 'Пентест имитирует действия реального злоумышленника с разрешения владельца, чтобы проверить прочность защиты.'
    },
    {
      num: 128, section: 'END v1', topicRef: 'm23',
      qEn: 'What is a key difference between penetration testing and a real hacking attempt?',
      qRu: 'В чём ключевое отличие тестирования на проникновение от реальной хакерской атаки?',
      options: ["Penetration testers have permission to conduct the test, while hackers don't.", 'Penetration testers always aim to steal sensitive data, while hackers may not.', 'Penetration testers use more advanced hacking tools than real hackers.', 'Penetration testers only exploit a limited number of vulnerabilities.'],
      optionsRu: ['У пентестеров есть официальное письменное разрешение (авторизация) на тест, а у хакеров — нет.', 'Пентестеры всегда воруют данные.', 'Пентестеры используют более сложные инструменты.', 'Пентестеры проверяют лишь ограниченное число уязвимостей.'],
      answer: 0,
      expEn: 'Explicit written authorization and defined Rules of Engagement legally distinguish penetration testers from malicious hackers.',
      expRu: 'Главное отличие — наличие законного письменного разрешения и согласованных рамок (Rules of Engagement).'
    },
    {
      num: 129, section: 'END v1', topicRef: 'm23',
      qEn: 'How do vulnerability scanners typically identify security weaknesses in a system?',
      qRu: 'Как сканеры уязвимостей обычно выявляют слабые места безопасности в системе?',
      options: ["By comparing the system's configuration to a database of best security practices.", "By manually reviewing the system's code for potential security flaws.", 'By searching for specific keywords and phrases related to security vulnerabilities.', 'By mimicking real-world attacks and exploiting known vulnerabilities.'],
      optionsRu: ['Сравнивая конфигурацию и версии ПО системы с базой известных уязвимостей и эталонных практик.', 'Вручную просматривая весь исходный код.', 'Ища ключевые слова в тексте.', 'Имитируя реальные многошаговые атаки и эксплуатируя их.'],
      answer: 0,
      expEn: 'Vulnerability scanners check software versions, open ports, and settings against signature/CVE/best-practice databases without manual exploitation.',
      expRu: 'Сканеры сопоставляют настройки и версии ПО с базами известных уязвимостей и лучших практик безопасности.'
    },
    {
      num: 130, section: 'END v1', topicRef: 'm23',
      qEn: 'What is a disadvantage of penetration testing with a black-box approach?',
      qRu: 'В чём недостаток тестирования на проникновение методом «чёрного ящика» (black-box)?',
      options: ['It requires testers to have in-depth knowledge of the system\'s internal workings.', 'It may miss some vulnerabilities due to limited information and time constraints.', 'It is more expensive to conduct compared to other penetration testing methods.', 'It is less effective at identifying social engineering vulnerabilities than other approaches'],
      optionsRu: ['Требует от тестера глубокого знания внутреннего кода.', 'Может пропустить часть уязвимостей из-за отсутствия исходной информации и ограниченного времени.', 'Всегда дороже остальных подходов.', 'Менее эффективно для социальной инженерии.'],
      answer: 1,
      expEn: 'Black-box testers start with zero internal knowledge, so time spent on reconnaissance may leave deeper internal flaws undiscovered.',
      expRu: 'При black-box у тестера нет сведений о внутренней архитектуре, и в условиях ограниченного времени глубокие уязвимости могут остаться незамеченными.'
    },
    {
      num: 131, section: 'END v1', topicRef: 'm23',
      qEn: 'What is the main purpose of the reporting phase in a manual penetration testing process?',
      qRu: 'Какова основная цель этапа отчётности (reporting) при ручном пентесте?',
      options: ['To document the testing methods used and provide recommendations for improvement.', 'To automatically generate reports on identified vulnerabilities without human analysis.', 'To erase all traces of the penetration test and avoid leaving evidence for attackers.', 'To assign blame to specific employees for security weaknesses identified during testing.'],
      optionsRu: ['Задокументировать применённые методы, найденные уязвимости и дать рекомендации по устранению.', 'Автоматически выгрузить отчёт без анализа специалиста.', 'Стереть все следы тестирования.', 'Назначить виновных среди сотрудников.'],
      answer: 0,
      expEn: 'The reporting phase documents scope, methodology, proven findings/risks, and actionable remediation guidance for management and engineers.',
      expRu: 'Этап отчётности фиксирует методику, доказанные уязвимости и конкретные рекомендации по повышению защищённости.'
    },
    {
      num: 132, section: 'END v1', topicRef: 'm23',
      qEn: 'What is a limitation of automated penetration testing tools?',
      qRu: 'В чём ограничение автоматизированных инструментов пентеста / сканирования?',
      options: ['They may not be able to detect newly discovered vulnerabilities not yet included in their databases.', 'They require a significant investment in hardware and software resources to run effectively.', 'They are difficult to learn and use, requiring extensive training for security professionals.', 'They are more likely to miss vulnerabilities due to human error during the testing process.'],
      optionsRu: ['Они могут не обнаруживать новые (zero-day) уязвимости, ещё не внесённые в их базы данных.', 'Требуют огромных вложений в оборудование.', 'Их крайне сложно освоить.', 'Пропускают уязвимости из-за человеческой ошибки.'],
      answer: 0,
      expEn: 'Automated scanners rely on updated signature/CVE feeds and struggle with brand-new zero-days or complex chained business logic.',
      expRu: 'Автоматические инструменты опираются на базы сигнатур и не находят новейшие уязвимости, которых ещё нет в базе, а также сложную бизнес-логику.'
    },
    {
      num: 133, section: 'END v1', topicRef: 'm23',
      qEn: 'What is the main difference between penetration testing and vulnerability assessment?',
      qRu: 'В чём главное различие между тестированием на проникновение (pentest) и оценкой уязвимостей (vulnerability assessment)?',
      options: ['Penetration testing destroys the system, while vulnerability assessment repairs vulnerabilities.', 'Penetration testing exploits vulnerabilities, while vulnerability assessment identifies them.', 'Penetration testing focuses on social engineering, while vulnerability assessment focuses on technical flaws.', 'Penetration testing is automated, while vulnerability assessment is manual.'],
      optionsRu: ['Пентест разрушает систему, а оценка уязвимостей чинит её.', 'Пентест активно эксплуатирует уязвимости, а оценка уязвимостей только выявляет и перечисляет их.', 'Пентест касается только социнженерии.', 'Пентест полностью автоматический, а оценка — ручная.'],
      answer: 1,
      expEn: 'Vulnerability assessment finds and catalogs potential flaws (broad & shallow); penetration testing actively exploits them to prove attack paths (narrow & deep).',
      expRu: 'Оценка уязвимостей находит слабые места, а пентест практически эксплуатирует их, чтобы доказать реальный риск проникновения.'
    },
    {
      num: 134, section: 'END v1', topicRef: 'm23',
      qEn: 'What is a disadvantage of a black-box penetration testing approach?',
      qRu: 'В чём недостаток тестирования методом «чёрного ящика» (black-box)?',
      options: ['It requires testers to have in-depth knowledge of the system.', 'It may miss vulnerabilities due to limited information and time constraints.', 'It is more expensive to conduct compared to other approaches.', 'It is less effective at social engineering assessments than other approaches.'],
      optionsRu: ['Требует от тестера глубокого знания системы.', 'Может пропустить уязвимости из-за недостатка исходных данных и ограничений по времени.', 'Оно всегда дороже остальных методов.', 'Менее эффективно для социнженерии.'],
      answer: 1,
      expEn: 'Without internal architecture or source knowledge, black-box testing can overlook hidden flaws within fixed engagement timelines.',
      expRu: 'Из-за отсутствия внутренней информации и жёсткого лимита времени часть скрытых уязвимостей может остаться ненайденной.'
    },
    {
      num: 135, section: 'END v1', topicRef: 'm23',
      qEn: 'What is the main purpose of social engineering methods used in penetration testing?',
      qRu: 'Какова основная цель методов социальной инженерии в рамках пентеста?',
      options: ['To identify and exploit all possible vulnerabilities in a system.', 'To assess the effectiveness of existing security awareness training programs.', 'To simulate how attackers might use social manipulation to gain access to a system.', 'To evaluate the complexity of patching newly discovered vulnerabilities.'],
      optionsRu: ['Найти и проэксплуатировать все технические баги.', 'Оценить только программы обучения.', 'Сымитировать, как злоумышленники могут использовать психологические манипуляции для получения доступа к системе.', 'Оценить сложность установки патчей.'],
      answer: 2,
      expEn: 'Social engineering exercises in pentests simulate real attacker manipulation (phishing, vishing, baiting) to test human defenses.',
      expRu: 'Социнженерия в пентесте имитирует реальные приёмы обмана персонала для получения доступа в обход технических средств.'
    },
    {
      num: 136, section: 'END v1', topicRef: 'm13',
      qEn: 'What is the purpose of multi-factor authentication compared to single-factor authentication?',
      qRu: 'Какова цель многофакторной аутентификации (MFA) по сравнению с однофакторной?',
      options: ['To simplify the login process for users.', 'To improve system performance and speed.', 'To track user activity and identify suspicious behavior.', 'To provide an additional layer of security by requiring multiple verification factors.'],
      optionsRu: ['Упростить вход для пользователей.', 'Ускорить работу системы.', 'Отслеживать действия пользователей.', 'Добавить дополнительный уровень защиты за счёт требования нескольких независимых факторов проверки.'],
      answer: 3,
      expEn: 'MFA adds defense-in-depth at login by combining 2+ distinct factors (e.g., password + hardware key/TOTP/biometrics).',
      expRu: 'MFA создаёт дополнительный эшелон защиты учётной записи, требуя подтверждения по двум и более разным факторам.'
    },
    {
      num: 137, section: 'END v1', topicRef: 'm13',
      qEn: 'What does authorization determine (after successful authentication)?',
      qRu: 'Что определяет авторизация (после успешной аутентификации)?',
      options: ["The user's unique identifier within the system.", 'The method used for user authentication (password, token, etc.).', 'The specific functions and data a user can access within the application.', "Whether the user's account is active or disabled."],
      optionsRu: ['Уникальный идентификатор пользователя (это Identification).', 'Способ проверки пароля/токена (это Authentication).', 'Конкретные функции, действия и данные, к которым пользователю разрешён доступ в системе.', 'Активна ли учётная запись.'],
      answer: 2,
      expEn: 'Authentication proves who you are; Authorization defines what resources and actions you are permitted to access.',
      expRu: 'После подтверждения личности (аутентификации) авторизация определяет, к каким именно ресурсам и операциям у вас есть права.'
    },
    {
      num: 138, section: 'END v1', topicRef: 'm13',
      qEn: 'What is the main purpose of horizontal access control?',
      qRu: 'Какова основная цель горизонтального контроля доступа (horizontal access control)?',
      options: ['To grant access to specific resources based on individual user rights.', 'To limit user permissions based on contextual factors like location.', "To restrict access based on a user's role within the system.", 'To prevent users from performing actions in the wrong order.'],
      optionsRu: ['Предоставлять доступ к конкретным ресурсам на основе индивидуальных прав пользователя (изоляция между пользователями одного уровня).', 'Ограничивать права по геолокации.', 'Разграничивать доступ по роли.', 'Запрещать нарушение порядка действий.'],
      answer: 0,
      expEn: 'Horizontal access control ensures users at the same privilege level can only access their own individual resources/records (preventing IDOR).',
      expRu: 'Горизонтальный контроль доступа изолирует ресурсы пользователей одного уровня (каждый видит только свои данные).'
    },
    {
      num: 139, section: 'END v1', topicRef: 'm26',
      qEn: 'What are the four ways to handle risks identified during the risk management process?',
      qRu: 'Каковы четыре способа обработки рисков, выявленных в процессе управления рисками?',
      options: ['Ignore, avoid, mitigate, transfer.', 'Eliminate, reduce, share, accept.', 'Detect, prevent, investigate, remediate.', 'Block, whitelist, blacklist, sandbox.'],
      optionsRu: ['Игнорировать, избегать, смягчать, передавать.', 'Устранить/избежать (Eliminate/Avoid), снизить (Reduce/Mitigate), разделить/передать (Share/Transfer), принять (Accept/Retain).', 'Обнаружить, предотвратить, расследовать, устранить.', 'Заблокировать, белый список, чёрный список, песочница.'],
      answer: 1,
      expEn: 'The 4 standard risk treatments (E-R-S-A) are Eliminate (Avoid), Reduce (Mitigate), Share (Transfer), and Accept (Retain).',
      expRu: 'Четыре классических способа реакции на риск: устранение (избегание), снижение, передача (разделение) и принятие.'
    },
    {
      num: 140, section: 'END v1', topicRef: 'm26',
      qEn: 'What are the four main categories of information security controls?',
      qRu: 'Каковы четыре основные категории мер (контролей) информационной безопасности (в терминологии курса)?',
      options: ['Preventive, detective, corrective, and audit controls.', 'Compliance controls, physical controls, administrative controls, and monitoring controls.', 'Network segmentation, user authentication, firewalls, and anti-virus software.', 'Risk analysis, threat detection, incident response, and vulnerability management.'],
      optionsRu: ['Превентивные (preventive), детективные (detective), корректирующие (corrective) и аудиторские/форензик (audit) контроли.', 'Контроли соответствия, физические, административные и мониторинговые.', 'Сегментация, аутентификация, файрволы и антивирус.', 'Анализ рисков, обнаружение угроз, реагирование и управление уязвимостями.'],
      answer: 0,
      expEn: 'In the exam Logic Map / PDF key, the four functional control categories are Preventive, Detective, Corrective, and Audit (forensic) controls.',
      expRu: 'В материалах экзамена выделяют 4 категории контролей по функции: превентивные, детективные, корректирующие и аудиторские (криминалистические).'
    },
    {
      num: 141, section: 'END v1', topicRef: 'm18',
      qEn: 'Why is it important to encrypt data and use secure channels for transmission?',
      qRu: 'Почему важно шифровать данные и использовать защищённые каналы передачи?',
      options: ['To improve network performance and data transfer speeds.', 'To ensure data compatibility with different software applications.', 'To make data unreadable in case of interception during transmission or theft.', 'To simplify the process of data backup and recovery in case of emergencies.'],
      optionsRu: ['Для ускорения передачи данных.', 'Для совместимости разных программ.', 'Чтобы сделать данные нечитаемыми в случае их перехвата при передаче или кражи.', 'Для упрощения резервного копирования.'],
      answer: 2,
      expEn: 'Encryption over secure channels (TLS, IPsec, SSH) ensures intercepted packets remain unreadable ciphertext to eavesdroppers.',
      expRu: 'Шифрование и защищённые каналы делают перехваченные данные бесполезными (нечитаемыми) для злоумышленника.'
    },
    {
      num: 142, section: 'END v1', topicRef: 'm13',
      qEn: 'What security principle emphasized when discussing the process of revoking compromised user credentials?',
      qRu: 'Какой принцип безопасности подчёркивается при отзыве скомпрометированных учётных данных?',
      options: ['The importance of strong password policies and regular password changes.', 'The need for prompt action to minimize potential damage from unauthorized access.', 'The benefit of using multi-factor authentication for all user accounts.', 'The importance of educating users on how to identify phishing attempts.'],
      optionsRu: ['Важность сложных паролей и их регулярной смены.', 'Необходимость незамедлительных действий (быстрого отзыва) для минимизации ущерба от несанкционированного доступа.', 'Польза MFA для всех аккаунтов.', 'Обучение пользователей распознаванию фишинга.'],
      answer: 1,
      expEn: 'Compromised credentials, tokens, or keys must be revoked immediately so attackers lose access before escalating privileges or exfiltrating data.',
      expRu: 'Скомпрометированные пароли, токены или ключи нужно отзывать немедленно, чтобы свести к минимуму окно возможного ущерба.'
    },
    {
      num: 143, section: 'END v1', topicRef: 'm26',
      qEn: 'What is the primary function of preventive controls?',
      qRu: 'Какова основная функция превентивных (preventive) мер контроля?',
      options: ['To identify and investigate security incidents after they occur.', 'To prevent security incidents from happening in the first place.', 'To collect evidence for forensic analysis and legal proceedings.', 'To assess the damage caused by a security incident and implement corrective actions.'],
      optionsRu: ['Выявлять и расследовать инциденты после того, как они произошли.', 'Предотвращать возникновение инцидентов безопасности изначально.', 'Собирать улики для суда.', 'Оценивать ущерб после инцидента.'],
      answer: 1,
      expEn: 'Preventive controls (firewalls, ACLs, encryption, MFA) stop unauthorized actions before an incident occurs.',
      expRu: 'Превентивные контроли (файрволы, ACL, MFA, шифрование) блокируют атаку до того, как инцидент произойдёт.'
    },
    {
      num: 144, section: 'END v1', topicRef: 'm26',
      qEn: 'Why are audit controls sometimes neglected by organizations?',
      qRu: 'Почему организации иногда пренебрегают аудиторскими контролями (audit controls)?',
      options: ['They are complex to implement and require specialized skills.', 'They are not as effective as other types of controls in preventing security incidents.', 'They can be disruptive to daily operations and workflow.', 'They are often seen as less important than other security controls.'],
      optionsRu: ['Их слишком сложно внедрить.', 'Они не так эффективны в предотвращении атак.', 'Они мешают повседневной работе.', 'Их часто считают менее важными, чем другие (активные/превентивные) меры безопасности.'],
      answer: 3,
      expEn: 'Organizations frequently prioritize preventive tools (firewalls/AV) and under-prioritize audit controls as seemingly less urgent.',
      expRu: 'Компании часто фокусируются на блокирующих инструментах и недооценивают важность регулярного аудита и проверки контролей.'
    },
    {
      num: 145, section: 'END v1', topicRef: 'm26',
      qEn: 'What is the main benefits of mitigating a risk?',
      qRu: 'В чём главное преимущество снижения (mitigating) риска?',
      options: ['It completely eliminates the possibility of the risk ever happening.', 'It transfers the responsibility for managing the risk to a third party.', 'It reduces the likelihood or impact of the risk on the organization.', 'It simplifies the process of responding to security incidents.'],
      optionsRu: ['Оно полностью исключает возможность возникновения риска.', 'Перекладывает ответственность на третью сторону.', 'Оно снижает вероятность возникновения или потенциальный ущерб от риска для организации.', 'Упрощает реагирование на инциденты.'],
      answer: 2,
      expEn: 'Risk mitigation (reduction) applies controls to lower the probability of exploitation and/or reduce the business impact if it happens.',
      expRu: 'Смягчение (снижение) риска уменьшает вероятность атаки или величину возможного ущерба, оставляя контролируемый остаточный риск.'
    },
    {
      num: 146, section: 'END v1', topicRef: 'm13',
      qEn: 'What is the main benefit of role-based authorization?',
      qRu: 'В чём главное преимущество ролевой авторизации (RBAC)?',
      options: ['It simplifies user management by granting access based on pre-defined roles', 'It eliminates the need for passwords and tokens for user authentication', 'It provides a secure way to access resources using tokens instead of usernames', 'It requires less configuration compared to Access Control Lists (ACLs)'],
      optionsRu: ['Она упрощает управление пользователями, выдавая права на основе заранее определённых должностных ролей.', 'Отменяет необходимость паролей и токенов.', 'Заменяет логины токенами.', 'Требует меньше настроек, чем ACL.'],
      answer: 0,
      expEn: 'Role-based authorization groups permissions into predefined roles, making onboarding, transfers, and access reviews scalable.',
      expRu: 'Ролевая авторизация объединяет разрешения в роли, радикально упрощая выдачу и пересмотр прав сотрудников.'
    },
    // ==================== END v2 (50 questions: PDF #1–50) ====================
    {
      num: 147, section: 'END v2', topicRef: 'm06',
      qEn: 'What is the benefit of a three-tier network administration scheme compared to a manager-agent architecture?',
      qRu: 'В чём преимущество трёхуровневой схемы сетевого администрирования по сравнению с архитектурой «менеджер–агент»?',
      options: ['It eliminates the need for dedicated agent software to be installed on individual network devices.', 'The three-tier scheme offers a more centralized approach to network management compared to the manager-agent model.', 'This architecture simplifies network administration tasks by reducing the number of components involved.', 'The three-tier scheme distributes management responsibilities across different network nodes for improved efficiency.'],
      optionsRu: ['Устраняет необходимость устанавливать агентов на устройства.', 'Предлагает более централизованный подход.', 'Упрощает задачи за счёт уменьшения числа компонентов.', 'Распределяет обязанности управления между различными сетевыми узлами для повышения эффективности и масштабируемости.'],
      answer: 3,
      expEn: 'A three-tier management scheme distributes collection, processing, and presentation across multiple tiers/nodes for scalability and efficiency.',
      expRu: 'Трёхуровневая модель распределяет функции управления между узлами разных уровней, повышая масштабируемость и эффективность.'
    },
    {
      num: 148, section: 'END v2', topicRef: 'm06',
      qEn: 'How did the emergence of corporate networks impact the role of network administration?',
      qRu: 'Как появление корпоративных сетей повлияло на роль сетевого администрирования?',
      options: ['Corporate networks eliminated the need for dedicated network administrators by automating management tasks.', 'Network administration became less complex as the focus shifted towards managing individual user devices.', 'With the rise of corporate networks, network administration became an integrated part of overall systems management.', 'The need for network administration has diminished as cloud-based solutions offer simplified network management tools.'],
      optionsRu: ['Устранило необходимость в сетевых администраторах.', 'Сделало администрирование проще.', 'С появлением корпоративных сетей сетевое администрирование стало неотъемлемой частью общего управления ИТ-системами.', 'Потребность в сетевом администрировании исчезла.'],
      answer: 2,
      expEn: 'As enterprise networks grew, network administration evolved into an integrated discipline within holistic IT systems management.',
      expRu: 'С развитием корпоративных сетей управление сетью стало единой составной частью общего управления системами и бизнес-процессами.'
    },
    {
      num: 149, section: 'END v2', topicRef: 'm06',
      qEn: 'Why are Network Management Platforms considered outdated?',
      qRu: 'Почему традиционные платформы управления сетью (NMP) считаются устаревшими?',
      options: ['NMPs lack the capability to manage modern network devices and software applications.', 'They require a high level of technical expertise to configure and operate effectively.', 'Network Management Platforms are not compatible with cloud-based network architectures.', 'Modern network management emphasizes a holistic approach, focusing on business processes rather than individual network components.'],
      optionsRu: ['NMP вообще не поддерживают современные устройства.', 'Они требуют слишком высокой квалификации.', 'Они несовместимы с облаком.', 'Современное управление сетью делает упор на целостный (holistic) подход с фокусом на бизнес-процессы, а не на отдельные компоненты сети.'],
      answer: 3,
      expEn: 'Traditional NMPs focus on isolated network devices, whereas modern management takes a holistic view centered on end-to-end business processes.',
      expRu: 'Классические NMP смотрят на отдельные устройства, тогда как современный подход ориентирован на целостную поддержку бизнес-процессов.'
    },
    {
      num: 150, section: 'END v2', topicRef: 'm15',
      qEn: 'How do firewalls contribute to network security?',
      qRu: 'Как межсетевые экраны (firewalls) способствуют безопасности сети?',
      options: ['Firewalls can completely prevent all unauthorized access attempts to the network.', 'They function by encrypting data packets to ensure secure communication channels.', 'Firewalls help protect against external attacks by filtering incoming and outgoing traffic based on predefined rules.', 'Firewalls are primarily used to monitor network activity and detect suspicious behavior.'],
      optionsRu: ['Полностью предотвращают любые атаки.', 'Шифруют все пакеты данных.', 'Защищают от внешних атак, фильтруя входящий и исходящий трафик на основе заранее заданных правил.', 'Используются только для пассивного мониторинга.'],
      answer: 2,
      expEn: 'Firewalls enforce perimeter policies by inspecting and filtering inbound and outbound packets/sessions against rules.',
      expRu: 'Файрволы фильтруют входящий и исходящий трафик по заданным правилам безопасности, отсекая несанкционированные подключения.'
    },
    {
      num: 151, section: 'END v2', topicRef: 'm19',
      qEn: 'What advantage do virtual private networks (VPNs) offer in terms of network security?',
      qRu: 'Какое преимущество обеспечивают виртуальные частные сети (VPN) для сетевой безопасности?',
      options: ['VPNs eliminate the need for firewalls and other network security measures.', 'They provide a secure tunnel for data transmission by encrypting traffic across a public network.', 'VPNs simplify the process of managing user access permissions within the network.', 'Virtual private networks offer a more cost-effective alternative to traditional network security solutions.'],
      optionsRu: ['Отменяют необходимость в файрволах.', 'Создают защищённый туннель для передачи данных, шифруя трафик через публичную сеть.', 'Упрощают управление правами пользователей.', 'Заменяют все традиционные средства защиты.'],
      answer: 1,
      expEn: 'VPNs encapsulate and encrypt traffic through an untrusted public network (like the internet), protecting confidentiality and integrity.',
      expRu: 'VPN строит зашифрованный туннель поверх открытых сетей, защищая передаваемые данные от перехвата и подмены.'
    },
    {
      num: 152, section: 'END v2', topicRef: 'm20',
      qEn: 'Why is centralized logging and immediate log analysis crucial for network security?',
      qRu: 'Почему централизованный сбор и немедленный анализ журналов (логов) критически важны для сетевой безопасности?',
      options: ['By recording suspicious activity, network administrators can identify potential security incidents and investigate them.', 'They provide an audit trail for compliance with security regulations.', 'Immediate log analysis enables real-time threat detection and response.', 'Centralized logging simplifies the monitoring process by consolidating log data from multiple sources.'],
      optionsRu: ['Регистрируя подозрительную активность, администраторы могут выявлять возможные инциденты безопасности и расследовать их.', 'Обеспечивают аудиторский след для соответствия нормам.', 'Немедленный анализ позволяет реагировать в реальном времени.', 'Централизация упрощает сбор логов из разных источников.'],
      answer: 0,
      expEn: 'Per the PDF answer key, centralized logging and timely analysis let admins detect suspicious activity early and investigate security incidents.',
      expRu: 'По ключу PDF, запись и анализ логов позволяют администраторам своевременно выявлять подозрительную активность и расследовать инциденты.'
    },
    {
      num: 153, section: 'END v2', topicRef: 'm10',
      qEn: 'What is the core principle behind the least-privilege principle in network security?',
      qRu: 'В чём суть принципа наименьших привилегий (least privilege) в сетевой безопасности?',
      options: ['It requires all users to have the same level of access permissions regardless of their roles.', 'The least-privilege principle grants users the minimum access rights necessary to perform their job functions.', 'This principle focuses on educating users about cybersecurity best practices to avoid social engineering attacks.', 'The least-privilege principle prioritizes strong password management to prevent unauthorized access attempts.'],
      optionsRu: ['Требует дать всем пользователям одинаковые права.', 'Принцип наименьших привилегий предоставляет пользователям лишь минимально необходимый объём прав для выполнения их рабочих задач.', 'Сфокусирован на обучении защите от фишинга.', 'Относится только к сложности паролей.'],
      answer: 1,
      expEn: 'Least privilege restricts every user, program, or process to strictly the minimum permissions required to do its job.',
      expRu: 'Принцип наименьших привилегий ограничивает доступ ровно тем минимумом полномочий, который нужен для работы.'
    },
    {
      num: 154, section: 'END v2', topicRef: 'm19',
      qEn: 'Why is maintaining a consistent time source important for network security?',
      qRu: 'Почему поддержание единого точного источника времени (NTP) важно для сетевой безопасности?',
      options: ['A consistent time source simplifies the process of user authentication and authorization.', 'A consistent time source is essential for ensuring user productivity and efficient workflow management.', 'Maintaining a consistent time source helps improve network performance and data transmission speed.', 'It enables real-time log analysis and facilitates forensic investigations in case of security incidents.'],
      optionsRu: ['Упрощает аутентификацию и авторизацию.', 'Необходимо только для продуктивности сотрудников.', 'Ускоряет передачу данных по сети.', 'Обеспечивает корректный анализ логов в реальном времени (корреляцию в SIEM) и расследование инцидентов (форензику).'],
      answer: 3,
      expEn: 'Synchronized timestamps (via NTP) across routers, servers, and SIEMs are essential to correlate events accurately during real-time detection and forensics.',
      expRu: 'Единое точное время (через NTP) необходимо для сопоставления событий с разных устройств в SIEM и восстановления хронологии при расследовании.'
    },
    {
      num: 155, section: 'END v2', topicRef: 'm05',
      qEn: 'Which technologies directly protect Wi-Fi traffic?',
      qRu: 'Какие технологии напрямую защищают Wi-Fi трафик (в формулировке теста)?',
      options: ['MAC address filtering only.', 'Increasing Wi-Fi network speed.', 'Encryption and MAC filtering.', 'Hiding the network name (SSID).'],
      optionsRu: ['Только MAC-фильтрация.', 'Увеличение скорости Wi-Fi.', 'Шифрование (WPA2/WPA3) и MAC-фильтрация.', 'Скрытие имени сети (SSID).'],
      answer: 2,
      expEn: 'Per the PDF answer key, Encryption (WPA2/WPA3) combined with MAC filtering protect Wi-Fi traffic/access, whereas hiding SSID does not.',
      expRu: 'Согласно ключу PDF, защиту обеспечивают шифрование (WPA2/WPA3) и фильтрация по MAC, а скрытие SSID защиты не даёт.'
    },
    {
      num: 156, section: 'END v2', topicRef: 'm05',
      qEn: 'Which method is used to detect rogue access points?',
      qRu: 'Какой метод используется для обнаружения несанкционированных («чужих») точек доступа?',
      options: ['Rogue AP hunting.', 'Hiding the SSID.', 'MAC address filtering.', 'Enhanced Open protocol.'],
      optionsRu: ['Поиск несанкционированных точек доступа (Rogue AP hunting / WIPS).', 'Скрытие SSID.', 'MAC-фильтрация.', 'Протокол Enhanced Open.'],
      answer: 0,
      expEn: 'Rogue AP hunting (periodic RF/wireless scanning and WIPS monitoring) detects unauthorized access points connected to the corporate network.',
      expRu: 'Для выявления нелегальных точек доступа применяется целевое сканирование радиоэфира и мониторинг (Rogue AP hunting).'
    },
    {
      num: 157, section: 'END v2', topicRef: 'm05',
      qEn: 'What is the EAP 4-way handshake used for in WPA2/WPA3 connections?',
      qRu: 'Для чего используется 4-шаговое рукопожатие (4-way handshake) в подключениях WPA2/WPA3?',
      options: ['To hide the network name (SSID) from public view.', 'To establish a secure connection with encryption keys.', 'To detect unauthorized devices attempting to connect.', 'To simplify the connection process for guest users.'],
      optionsRu: ['Чтобы скрыть SSID от посторонних.', 'Чтобы установить защищённое соединение и согласовать сеансовые ключи шифрования.', 'Чтобы выявлять чужие устройства.', 'Чтобы упростить гостевой вход без пароля.'],
      answer: 1,
      expEn: 'The 4-way handshake verifies mutual possession of the master key and derives fresh pairwise encryption keys (PTK/GTK) for the session.',
      expRu: '4-шаговое рукопожатие подтверждает знание общего ключа и формирует уникальные сеансовые ключи шифрования для канала.'
    },
    {
      num: 158, section: 'END v2', topicRef: 'm05',
      qEn: 'Why is a single access point with a strong antenna less secure than multiple access points?',
      qRu: 'Почему одна точка доступа с мощной антенной менее безопасна, чем несколько точек доступа с меньшей мощностью?',
      options: ['Why is a single access point with a strong antenna less secure than multiple access points?', 'It cannot handle the data transfer needs of many devices.', 'Multiple access points require complex configurations.', 'It creates a larger area vulnerable to interception.'],
      optionsRu: ['(Повтор текста вопроса в исходном PDF).', 'Не справляется со скоростью передачи.', 'Несколько точек сложнее настраивать.', 'Она создаёт более широкую зону за пределами помещения, уязвимую для перехвата сигнала.'],
      answer: 3,
      expEn: 'One high-power AP leaks radio waves far beyond physical walls (street, parking lot), expanding the perimeter where attackers can sniff or attack.',
      expRu: 'Мощный передатчик пробивает далеко за стены здания (на парковку/улицу), расширяя зону возможного перехвата.'
    },
    {
      num: 159, section: 'END v2', topicRef: 'm05',
      qEn: 'What can be done to improve security on top of increasing the number of access points?',
      qRu: 'Что можно сделать дополнительно к увеличению числа точек доступа для повышения безопасности?',
      options: ['Restricting internet access hours for specific devices.', 'Implementing a VPN client on devices for additional encryption.', 'Disabling all unused network features on the access point.', 'Regularly changing the Wi-Fi password every few days.'],
      optionsRu: ['Ограничить часы доступа в интернет.', 'Обязательно ставить VPN на каждое устройство.', 'Отключить все неиспользуемые сетевые функции и сервисы на точке доступа (hardening).', 'Менять пароль каждые несколько дней.'],
      answer: 2,
      expEn: 'Disabling unused radios, legacy protocols, WPS, and unneeded management interfaces shrinks the AP attack surface.',
      expRu: 'Отключение неиспользуемых функций, устаревших протоколов и сервисов на точке доступа уменьшает поверхность атаки.'
    },
    {
      num: 160, section: 'END v2', topicRef: 'm05',
      qEn: 'What is an analogy of the Wi-Fi networks broadcast data?',
      qRu: 'Какова точная сетевая аналогия для широковещательной передачи данных в сети Wi-Fi?',
      options: ['An Ethernet hub that transmits to all devices simultaneously.', 'A closed-circuit television system (CCTV).', 'An Ethernet switch with dedicated ports.', 'A point-to-point communication channel.'],
      optionsRu: ['Концентратор Ethernet (hub), передающий кадры одновременно всем устройствам в общей среде.', 'Система видеонаблюдения CCTV.', 'Коммутатор Ethernet с выделенными портами.', 'Канал точка-точка.'],
      answer: 0,
      expEn: 'Wi-Fi uses a shared half-duplex medium (radio air), behaving like a classic Ethernet hub where all nearby stations hear transmissions.',
      expRu: 'Радиоэфир Wi-Fi — разделяемая полудуплексная среда, аналогичная классическому Ethernet-хабу, где трафик слышат все вокруг.'
    },
    {
      num: 161, section: 'END v2', topicRef: 'm05',
      qEn: 'In the context of Wi-Fi security, what is the ultimate goal?',
      qRu: 'Какова конечная цель обеспечения безопасности в контексте Wi-Fi?',
      options: ['To completely eliminate the possibility of any attacks.', 'To make successful attacks effortless for ethical hackers.', 'To achieve a perfect balance between security and network performance.', 'To make attacks so difficult that the effort outweighs the potential benefit.'],
      optionsRu: ['Полностью исключить саму теоретическую возможность атак.', 'Сделать атаки простыми для этичных хакеров.', 'Достичь идеального баланса скорости и защиты.', 'Сделать атаку настолько сложной и дорогой, чтобы затраты превысили потенциальную выгоду взломщика.'],
      answer: 3,
      expEn: 'No wireless system is 100% unhackable, so the practical goal is raising difficulty/cost until attacks become unprofitable.',
      expRu: 'Практическая цель защиты — поднять сложность и стоимость атаки выше потенциальной выгоды злоумышленника.'
    },
    {
      num: 162, section: 'END v2', topicRef: 'm05',
      qEn: 'How does Auto-Scaling address the issue of signal gaps ("white spots")?',
      qRu: 'Как технология Auto-Scaling (в контроллерах Wi-Fi) устраняет «белые пятна» покрытия?',
      options: ['By hiding the network name (SSID) from public view.', 'By instructing neighboring access points to increase signal strength in weak areas.', 'By automatically switching mobile devices to a cellular data connection.', 'By reducing the overall power consumption of the Wi-Fi network.'],
      optionsRu: ['Скрывая SSID.', 'Давая команду соседним точкам доступа увеличить мощность сигнала для перекрытия ослабленной зоны.', 'Переключая телефоны на сотовую связь.', 'Снижая общее энергопотребление сети.'],
      answer: 1,
      expEn: 'When a dead spot or AP failure occurs, neighboring APs dynamically boost power to cover the gap ("white spot").',
      expRu: 'При появлении провала сигнала или отказе одной ТД соседние точки автоматически повышают мощность, закрывая «белое пятно».'
    },
    {
      num: 163, section: 'END v2', topicRef: 'm04',
      qEn: 'What is the main security risk associated with the increasing use of third-party scripts on websites?',
      qRu: 'Какой главный риск безопасности связан с ростом числа сторонних скриптов (third-party scripts) на сайтах?',
      options: ['They can slow down the loading speed of web pages.', 'They may introduce vulnerabilities that attackers can exploit.', 'They require additional maintenance and updates from the enterprise.', 'They are not compatible with modern web browsers.'],
      optionsRu: ['Они замедляют загрузку страниц.', 'Они могут привносить уязвимости или вредоносный код (Magecart / supply-chain), которыми воспользуются злоумышленники.', 'Они требуют лишнего обслуживания.', 'Они несовместимы с новыми браузерами.'],
      answer: 1,
      expEn: 'Third-party analytics, ads, and widgets execute with full page privileges; compromising one introduces vulnerabilities or skimmers across every visitor.',
      expRu: 'Сторонние скрипты выполняются прямо в браузере пользователя, и их компрометация открывает путь к атакам на сайт и его посетителей.'
    },
    {
      num: 164, section: 'END v2', topicRef: 'm04',
      qEn: 'What is the primary function of frameworks like OWASP and NIST Cybersecurity Framework?',
      qRu: 'Какова основная функция таких фреймворков, как OWASP и NIST Cybersecurity Framework (в контексте вопроса)?',
      options: ['To provide real-time monitoring of client-side vulnerabilities.', 'To develop and deploy software patches for known client-side vulnerabilities.', 'To identify and rank the most common web application security flaws.', 'To enforce regulations and standards for mandatory client-side security measures.'],
      optionsRu: ['Мониторить уязвимости в реальном времени.', 'Разрабатывать и рассылать патчи.', 'Выявлять и ранжировать наиболее распространённые недостатки безопасности веб-приложений (и систематизировать риски).', 'Принудительно вводить юридические штрафы.'],
      answer: 2,
      expEn: 'OWASP (Top 10) catalogs and ranks the most critical web application flaws, guiding developers and security teams alongside NIST frameworks.',
      expRu: 'OWASP (например, Top 10) систематизирует и ранжирует самые распространённые и опасные уязвимости веб-приложений.'
    },
    {
      num: 165, section: 'END v2', topicRef: 'm04',
      qEn: 'Which of the following is NOT recommended as a client-side attack prevention strategy?',
      qRu: 'Что из перечисленного НЕ рекомендуется использовать для предотвращения клиентских атак?',
      options: ['Storing sensitive website data in a dedicated and easily accessible meta field.', 'Implementing Content Security Policies (CSPs) to control script behavior.', 'Regularly updating software and applications on the client-side.', 'Splitting applications into smaller, more isolated components.'],
      optionsRu: ['Хранить конфиденциальные данные сайта в отдельном легкодоступном мета-поле.', 'Внедрять Content Security Policy (CSP) для контроля скриптов.', 'Регулярно обновлять клиентское ПО.', 'Делить приложения на более мелкие изолированные компоненты.'],
      answer: 0,
      expEn: 'Sensitive data must never be exposed in client-side meta fields or DOM attributes where injected scripts can read it.',
      expRu: 'Чувствительные данные нельзя размещать в открытых мета-полях на стороне клиента.'
    },
    {
      num: 166, section: 'END v2', topicRef: 'm04',
      qEn: 'What is the best way to summarize the relationship between client-side security and server-side security?',
      qRu: 'Как лучше всего описать взаимосвязь между клиентской и серверной безопасностью?',
      options: ['Effective web security requires a comprehensive approach that addresses both sides.', 'Client-side security is a less important aspect compared to server-side security.', 'Server-side security measures are sufficient to protect against all modern cyberattacks.', 'Client-side security is only necessary for websites that handle sensitive user data.'],
      optionsRu: ['Эффективная веб-безопасность требует комплексного подхода, защищающего обе стороны — и клиентскую, и серверную.', 'Клиентская безопасность второстепенна.', 'Достаточно только серверной защиты.', 'Клиентская защита нужна только сайтам с персданными.'],
      answer: 0,
      expEn: 'Server hardening alone cannot stop browser-side script attacks, and client controls alone cannot fix backend flaws—both sides are mandatory.',
      expRu: 'Надёжная веб-защита невозможна без одновременного закрытия уязвимостей как на сервере, так и на стороне клиента (в браузере).'
    },
    {
      num: 167, section: 'END v2', topicRef: 'm04',
      qEn: 'How can XSS attacks leverage user input fields on a website?',
      qRu: 'Как XSS-атаки используют поля пользовательского ввода на веб-сайте?',
      options: ['By overloading the fields with excessive data, causing a server crash.', 'By injecting malicious code that gets stored and displayed to other users.', 'By tricking users into revealing their login credentials in the fields.', 'By exploiting vulnerabilities in the way the website processes user input.'],
      optionsRu: ['Перегружая поля большим объёмом данных для падения сервера.', 'Внедряя вредоносный код (stored XSS), который сохраняется на сайте и отображается/выполняется у других пользователей.', 'Обманом заставляя вводить туда пароли.', 'Только ломая серверный парсер без сохранения.'],
      answer: 1,
      expEn: 'In Stored XSS, malicious script submitted via an unvalidated comment/profile input field is saved and executed in other visitors’ browsers.',
      expRu: 'При хранимом XSS вредоносный скрипт отправляется через форму ввода, сохраняется в базе и срабатывает в браузерах других пользователей.'
    },
    {
      num: 168, section: 'END v2', topicRef: 'm15',
      qEn: 'How do Web Application Firewalls (WAFs) enhance website security?',
      qRu: 'Как межсетевые экраны веб-приложений (WAF) повышают безопасность сайта (по ключу PDF)?',
      options: ['By identifying and blocking suspicious login attempts.', 'By prompting users to confirm the legitimacy of online advertisements.', 'By encrypting communication between the web server and user browsers.', 'By analyzing website traffic for known malware signatures.'],
      optionsRu: ['Выявляя и блокируя подозрительные попытки входа.', 'Запрашивая у пользователя подтверждение рекламы.', 'Шифруя связь сервера с браузером.', 'Анализируя трафик веб-сайта на наличие известных сигнатур вредоносной активности и атак.'],
      answer: 3,
      expEn: 'Exact PDF key: Option D ("By analyzing website traffic for known malware signatures.").',
      expRu: 'Точный ключ из PDF: вариант D (анализ веб-трафика на известные сигнатуры вредоносной активности/атак).'
    },
    {
      num: 169, section: 'END v2', topicRef: 'm04',
      qEn: 'Why is it important for users to be aware of XSS and Malvertising threats?',
      qRu: 'Почему пользователям важно знать об угрозах XSS и Malvertising?',
      options: ['Because they can be targeted by these attacks even when using secure websites.', 'Because they need to be able to identify and report all suspicious advertisements.', 'Because clicking on a single advertisement can lead to permanent data loss.', 'Because these attacks are always carried out by highly skilled hackers.'],
      optionsRu: ['Потому что они могут стать жертвами этих атак даже при посещении обычных, легитимных сайтов (с HTTPS).', 'Потому что обязаны проверять всю рекламу.', 'Потому что любой клик по баннеру сразу стирает диск.', 'Потому что их всегда проводят элитные хакеры.'],
      answer: 0,
      expEn: 'Both XSS and malvertising abuse legitimate, trusted websites—meaning even cautious users visiting familiar HTTPS sites can be hit.',
      expRu: 'XSS и вредоносная реклама срабатывают прямо на доверенных и легитимных сайтах (даже с HTTPS-замком).'
    },
    {
      num: 170, section: 'END v2', topicRef: 'm04',
      qEn: 'What are the two main categories of information security threats that web applications are vulnerable to?',
      qRu: 'К каким двум основным категориям угроз информационной безопасности уязвимы веб-приложения?',
      options: ['Denial-of-service attacks and data breaches.', 'System hacking and user authentication failures.', 'Software bugs and compatibility issues with different browsers.', 'Network outages and power supply disruptions.'],
      optionsRu: ['Атаки отказа в обслуживании (DoS/DDoS) и утечки данных (data breaches).', 'Взлом ОС и сбои аутентификации.', 'Ошибки браузеров.', 'Сбои питания и сети.'],
      answer: 0,
      expEn: 'Web applications primarily face availability threats (DoS/DDoS) and confidentiality/integrity compromises (data breaches via SQLi/XSS/auth flaws).',
      expRu: 'Две главные угрозы для веб-приложений — вывод из строя (DoS/DDoS) и утечки конфиденциальных данных.'
    },
    {
      num: 171, section: 'END v2', topicRef: 'm12',
      qEn: 'Besides WAFs, what other security measures can be implemented to protect web applications at different levels?',
      qRu: 'Какие меры защиты помимо WAF можно внедрить для защиты веб-приложений на разных уровнях?',
      options: ['Antivirus software and endpoint security solutions.', 'Data unencryption and access control mechanisms.', 'Intrusion detection systems and network segmentation strategies.', 'Spam filters and web filtering tools for content management.'],
      optionsRu: ['Только антивирус на сервере.', 'Дешифрование данных и контроль доступа.', 'Системы обнаружения вторжений (IDS) и стратегии сегментации сети (эшелонированная защита).', 'Спам-фильтры для контента.'],
      answer: 2,
      expEn: 'Defense-in-depth places IDS/IPS monitoring and network segmentation (DMZ, DB tier isolation) alongside the Layer 7 WAF.',
      expRu: 'Эшелонированная защита дополняет WAF системами обнаружения вторжений (IDS) и сегментацией сети (DMZ, изоляция БД).'
    },
    {
      num: 172, section: 'END v2', topicRef: 'lec06',
      qEn: 'What is the BEST way to protect yourself from mobile app attacks?',
      qRu: 'Какой НАИЛУЧШИЙ способ защититься от атак через мобильные приложения?',
      options: ['Rely solely on the security features offered by app stores (Google Play, App Store).', 'Download and install apps only from trusted developers and official sources.', 'Regularly update your device\'s operating system and all installed apps with security patches.', 'Disable all security permissions for mobile apps to prevent unauthorized data access.'],
      optionsRu: ['Полагаться только на встроенную защиту Google Play / App Store.', 'Скачивать только из официальных магазинов (недостаточно само по себе).', 'Регулярно устанавливать обновления безопасности для ОС и всех установленных приложений.', 'Отключить все разрешения у всех приложений.'],
      answer: 2,
      expEn: 'Timely OS and app patching closes known mobile vulnerabilities (like zero-click iMessage/WebKit exploits) before attackers can exploit them.',
      expRu: 'Регулярное обновление ОС и мобильных приложений закрывает известные уязвимости, через которые работают эксплойты.'
    },
    {
      num: 173, section: 'END v2', topicRef: 'lec06',
      qEn: 'Besides official app stores, how can malicious apps be installed on a mobile device?',
      qRu: 'Каким ещё способом помимо официальных магазинов вредоносные приложения могут попасть на мобильное устройство?',
      options: ['By enabling automatic updates for all apps downloaded from the internet.', 'By clicking on suspicious links that claim to offer instant app functionality.', 'Through physical connection using a USB cable (for Android only).', 'All the above.'],
      optionsRu: ['Включив автообновления из неизвестных источников.', 'Перейдя по подозрительной ссылке (фишинг/smishing, APK).', 'Через физическое подключение по USB-кабелю (ADB на Android).', 'Всё перечисленное (All the above).'],
      answer: 3,
      expEn: 'Sideloading via malicious links, unverified third-party updates, and physical USB/ADB connections can all install rogue mobile apps.',
      expRu: 'Вредоносные приложения попадают через сомнительные ссылки, сторонние обновления и физическое USB-подключение.'
    },
    {
      num: 174, section: 'END v2', topicRef: 'lec06',
      qEn: 'How can a Man-in-the-Middle (MitM) attack exploit vulnerabilities in mobile app communication?',
      qRu: 'Как атака «человек посередине» (MitM) может эксплуатировать уязвимости связи мобильного приложения?',
      options: ['By bypassing two-factor authentication challenges sent via SMS.', 'By tricking the user into installing a fake security certificate on their device.', 'By overloading the network with traffic, causing a denial-of-service attack.', 'By forcing the user to download a malicious app update from an unknown source.'],
      optionsRu: ['Обходя SMS-коды 2FA напрямую.', 'Обманом заставив пользователя установить поддельный корневой сертификат безопасности на устройство.', 'Перегружая сеть DoS-трафиком.', 'Принудительно скачивая обновление.'],
      answer: 1,
      expEn: 'If a user installs an attacker’s rogue root CA certificate (e.g., via captive portal or social engineering), the attacker can decrypt TLS traffic via MitM.',
      expRu: 'Установка поддельного доверенного сертификата на телефон позволяет атакующему расшифровывать и перехватывать HTTPS-трафик (MitM).'
    },
    {
      num: 175, section: 'END v2', topicRef: 'lec06',
      qEn: 'How can timely updates for the operating system and mobile applications help mitigate remote attacks?',
      qRu: 'Как своевременные обновления ОС и мобильных приложений помогают снизить риск удалённых атак?',
      options: ['Updates remove unnecessary features and functionalities, making the app less vulnerable.', 'Updates typically include new customization options and themes for the user interface.', 'Updates patch known vulnerabilities that attackers might try to exploit.', 'Updates automatically block all incoming links from untrusted sources.'],
      optionsRu: ['Удаляют ненужные функции.', 'Добавляют новые темы оформления.', 'Закрывают (патчат) известные уязвимости, которые злоумышленники могли бы проэксплуатировать.', 'Блокируют все входящие ссылки.'],
      answer: 2,
      expEn: 'Security updates remediate known CVEs so remote attackers cannot exploit patched flaws.',
      expRu: 'Обновления безопасности закрывают известные уязвимости (n-day), лишая злоумышленников готовых эксплойтов.'
    },
    {
      num: 176, section: 'END v2', topicRef: 'lec06',
      qEn: 'How do mobile application server vulnerabilities differ from those found in web applications?',
      qRu: 'Чем уязвимости серверной части мобильных приложений отличаются от уязвимостей веб-приложений (по ключу PDF)?',
      options: ['Mobile app servers are simpler and often have more critical vulnerabilities.', 'Mobile app servers are more secure because they don\'t use HTML or JavaScript.', 'Mobile app servers are less susceptible to business logic bugs compared to web apps.', 'There is no significant difference in the types of vulnerabilities found in both.'],
      optionsRu: ['Серверы мобильных приложений проще и имеют больше критических ошибок.', 'Они безопаснее, так как нет HTML/JS.', 'Серверы мобильных приложений менее подвержены ошибкам бизнес-логики по сравнению с веб-приложениями (ключ PDF).', 'Существенной разницы нет.'],
      answer: 2,
      expEn: 'Exact PDF key: Option C ("Mobile app servers are less susceptible to business logic bugs compared to web apps.").',
      expRu: 'Точный ключ из PDF: вариант C.'
    },
    {
      num: 177, section: 'END v2', topicRef: 'm23',
      qEn: 'Penetration testers act like what during a test?',
      qRu: 'В роли кого выступают пентестеры во время тестирования на проникновение?',
      options: ['Clueless beginners who are easily fooled by basic security measures.', 'Malicious hackers who aim to cause permanent damage to the system.', 'Real hackers, exploiting vulnerabilities to gain unauthorized access.', 'System administrators who follow a predefined set of testing procedures.'],
      optionsRu: ['Неопытные новички.', 'Злоумышленники, цель которых — уничтожить систему.', 'Реальные хакеры, эксплуатирующие уязвимости для проверки возможности несанкционированного доступа (но в рамках разрешения).', 'Системные администраторы.'],
      answer: 2,
      expEn: 'Authorized penetration testers emulate real-world adversaries—discovering and exploiting flaws safely within Rules of Engagement.',
      expRu: 'Пентестеры действуют по методикам реальных хакеров, пытаясь обойти защиту и доказать риск в согласованных границах.'
    },
    {
      num: 178, section: 'END v2', topicRef: 'm23',
      qEn: 'What are some potential consequences of a penetration test?',
      qRu: 'Каковы возможные негативные последствия проведения пентеста?',
      options: ['Introducing new vulnerabilities into the system during the testing process.', 'Identifying and patching security weaknesses before a real attack occurs.', 'Permanently damaging system components and causing data loss.', 'Requiring all users to change their passwords after the test is complete.'],
      optionsRu: ['Внесение новых багов.', 'Поиск и закрытие уязвимостей (это польза, а не риск).', 'Непреднамеренное повреждение компонентов системы, сбои в работе и потеря данных.', 'Принудительная смена всех паролей.'],
      answer: 2,
      expEn: 'Because penetration tests actively launch exploits against live or staging systems, poorly scoped tests risk crashing services or corrupting data.',
      expRu: 'Активная эксплуатация уязвимостей в ходе пентеста при неосторожности может вывести сервис из строя или повредить данные.'
    },
    {
      num: 179, section: 'END v2', topicRef: 'm23',
      qEn: 'Which of the following is NOT a limitation of vulnerability scanners?',
      qRu: 'Что из перечисленного НЕ является ограничением сканеров уязвимостей (ложное утверждение о них)?',
      options: ['They can identify and patch all security holes in a system automatically.', 'They may miss complex vulnerabilities that require manual testing to uncover.', 'They rely on databases of known vulnerabilities, which may not include newly discovered ones.', 'They can be time-consuming to run and require significant technical expertise to interpret the results.'],
      optionsRu: ['Они могут автоматически находить и сами закрывать патчами абсолютно все дыры безопасности (это неверно — сканеры не патчат всё автоматически).', 'Могут пропустить сложные уязвимости, требующие ручной проверки.', 'Зависят от баз известных уязвимостей (пропускают zero-day).', 'Требуют времени и экспертизы для разбора ложных срабатываний.'],
      answer: 0,
      expEn: 'Vulnerability scanners only detect and report known issues—they CANNOT automatically identify and patch every hole (B, C, D are real limitations).',
      expRu: 'Вариант A ложный (и именно поэтому верный как «НЕ ограничение»): сканеры не находят абсолютно всё и не устраняют уязвимости автоматически.'
    },
    {
      num: 180, section: 'END v2', topicRef: 'm23',
      qEn: 'What is an advantage of penetration testing with a white-box approach?',
      qRu: 'В чём преимущество тестирования на проникновение методом «белого ящика» (white-box)?',
      options: ['It is less time-consuming for testers to conduct the assessment.', 'It is more realistic as testers have limited knowledge about the system, mimicking a real hacker.', 'It allows for a more comprehensive penetration test due to full access to system information.', 'It is a better approach for social engineering assessments that target human behavior.'],
      optionsRu: ['Занимает меньше времени на подготовку.', 'Реалистичнее имитирует внешнего хакера без знаний.', 'Позволяет провести максимально глубокое и всестороннее тестирование благодаря полному доступу к архитектуре, коду и конфигурациям.', 'Лучше подходит для социнженерии.'],
      answer: 2,
      expEn: 'White-box testing gives testers source code, network diagrams, and credentials, enabling deep, thorough flaw discovery.',
      expRu: 'При white-box тестер имеет схемы, код и учётные данные, что обеспечивает максимально глубокий и полный аудит.'
    },
    {
      num: 181, section: 'END v2', topicRef: 'm23',
      qEn: 'What are some advantages of using automated penetration testing tools?',
      qRu: 'Каковы преимущества использования автоматизированных инструментов тестирования?',
      options: ['They require less technical expertise to operate and provide faster results.', 'They are more effective at identifying complex vulnerabilities that manual testing might miss.', 'They can replace the need for manual penetration testing altogether.', 'They are better suited for social engineering assessments and human error evaluation.'],
      optionsRu: ['Они требуют меньше ручного труда/экспертизы для базового запуска и быстро выдают результаты.', 'Эффективнее человека в сложной логике.', 'Полностью заменяют ручной пентест.', 'Лучше проверяют социнженерию.'],
      answer: 0,
      expEn: 'Automated tools scan wide attack surfaces quickly and consistently without deep manual scripting per host, though manual review remains essential.',
      expRu: 'Автоматизация ускоряет базовый охват широкой инфраструктуры и снижает порог запуска типовых проверок.'
    },
    {
      num: 182, section: 'END v2', topicRef: 'm23',
      qEn: 'Penetration testing can be categorized into different types. Which type focuses on the applications installed on the client side?',
      qRu: 'Какой тип пентеста фокусируется на приложениях, установленных на стороне клиента (desktop/mobile)?',
      options: ['Web Application Penetration Testing', 'Client-Side Penetration Testing', 'Network Service Penetration Testing', 'Remote Connection Penetration Testing'],
      optionsRu: ['Пентест веб-приложений', 'Клиентский пентест (Client-Side Penetration Testing)', 'Пентест сетевых сервисов', 'Пентест удалённых подключений'],
      answer: 1,
      expEn: 'Client-Side Penetration Testing evaluates software running locally on user endpoints (desktop clients, mobile apps, browsers, thick clients).',
      expRu: 'Client-Side Penetration Testing проверяет локально установленные клиентские приложения, браузеры и мобильные клиенты.'
    },
    {
      num: 183, section: 'END v2', topicRef: 'm23',
      qEn: 'What is the purpose of vulnerability scanning tools used in penetration testing?',
      qRu: 'Каково назначение сканеров уязвимостей, применяемых при пентесте?',
      options: ['To create social engineering attacks to trick employees.', 'To identify weaknesses and potential entry points for attackers.', 'To document the testing process and recommend improvements.', 'To replace the need for manual penetration testing altogether.'],
      optionsRu: ['Создавать фишинговые кампании.', 'Выявлять слабые места, открытые порты и потенциальные точки входа для злоумышленников.', 'Писать финальный отчёт.', 'Полностью заменить ручной пентест.'],
      answer: 1,
      expEn: 'During recon/discovery, vulnerability scanners map open services, misconfigurations, and known CVEs as candidate entry points.',
      expRu: 'Сканеры быстро выявляют открытые сервисы, ошибки настроек и известные уязвимости как возможные точки входа.'
    },
    {
      num: 184, section: 'END v2', topicRef: 'm23',
      qEn: 'What is an advantage of a white-box penetration testing approach?',
      qRu: 'В чём преимущество подхода «белого ящика» (white-box) при пентесте?',
      options: ['It is less time-consuming for testers to conduct the assessment.', 'It is more realistic as testers have limited knowledge.', 'It allows for a more comprehensive penetration test due to full access to system information.', 'It is a better approach for social engineering assessments.'],
      optionsRu: ['Быстрее проводится.', 'Реалистичнее благодаря незнанию системы.', 'Обеспечивает более всестороннюю проверку за счёт полного доступа к информации о системе.', 'Лучше для социнженерии.'],
      answer: 2,
      expEn: 'Full transparency (architecture, source code, configs) lets testers verify deep internal controls and edge cases.',
      expRu: 'Полная осведомлённость о системе позволяет проверить все внутренние механизмы и скрытые компоненты.'
    },
    {
      num: 185, section: 'END v2', topicRef: 'm23',
      qEn: 'What is the first stage of manual penetration testing?',
      qRu: 'Каков первый этап ручного тестирования на проникновение?',
      options: ['Penetration testing planning (including gathering requirements and defining scope).', 'Vulnerability exploitation.', 'Automatic vulnerability scanning.', 'Reporting the testing results.'],
      optionsRu: ['Планирование пентеста (сбор требований, согласование границ/scope и письменного разрешения).', 'Эксплуатация уязвимостей.', 'Автоматическое сканирование.', 'Подготовка отчёта.'],
      answer: 0,
      expEn: 'Every legal penetration test begins with Planning & Scoping (Rules of Engagement, written authorization, targets, and boundaries).',
      expRu: 'Любой законный пентест начинается с планирования: определения целей, ограничений (RoE) и получения письменного разрешения.'
    },
    {
      num: 186, section: 'END v2', topicRef: 'm13',
      qEn: 'What are some factors used in multi-factor authentication?',
      qRu: 'Какие факторы используются в многофакторной аутентификации (MFA)?',
      options: ['Usernames and passwords only.', 'Knowledge (password), possession (token), inherence (fingerprint).', 'Encryption keys, digital certificates, network protocols.', 'User roles, access groups, permission levels (related to authorization).'],
      optionsRu: ['Только логин и пароль.', 'Знание (пароль), владение (токен/телефон), неотъемлемость/биометрия (отпечаток пальца).', 'Ключи шифрования и сетевые протоколы.', 'Роли и группы доступа (это авторизация).'],
      answer: 1,
      expEn: 'The three classic MFA factor categories are Knowledge (something you know), Possession (something you have), and Inherence (something you are).',
      expRu: 'Три классических фактора MFA: знание (пароль/PIN), владение (токен/смартфон) и биометрия (отпечаток/лицо).'
    },
    {
      num: 187, section: 'END v2', topicRef: 'm13',
      qEn: 'What is the relationship between access control and authorization?',
      qRu: 'Как связаны между собой контроль доступа (access control) и авторизация?',
      options: ['Access control is a type of authorization used for web applications.', 'Authorization is a specific function within access control management.', 'They are separate security concepts with no overlap.', 'Access control implements authorization by enforcing user permissions.'],
      optionsRu: ['Контроль доступа — это подвид веб-авторизации.', 'Авторизация — узкая функция внутри управления доступом.', 'Это совершенно не связанные понятия.', 'Контроль доступа практически реализует авторизацию, принудительно обеспечивая соблюдение прав пользователей.'],
      answer: 3,
      expEn: 'Authorization defines who is allowed to do what; access control is the enforcement mechanism that actually permits or denies requests.',
      expRu: 'Авторизация определяет права, а контроль доступа обеспечивает их принудительное соблюдение при обращении к ресурсам.'
    },
    {
      num: 188, section: 'END v2', topicRef: 'm13',
      qEn: 'What is an example of a violation of horizontal access control?',
      qRu: 'Что является примером нарушения горизонтального контроля доступа?',
      options: ['A user being unable to access their own account due to forgotten credentials.', 'An administrator having access to view and modify all user accounts.', "A user gaining unauthorized access to another user's account with similar privileges.", 'The system preventing a user from completing a legitimate action due to overly strict rules.'],
      optionsRu: ['Пользователь забыл пароль от своего аккаунта.', 'Администратор просматривает аккаунты (штатные права).', 'Обычный пользователь получает несанкционированный доступ к учётной записи или данным другого пользователя с тем же уровнем прав.', 'Система блокирует легитимное действие слишком строгим правилом.'],
      answer: 2,
      expEn: 'Horizontal privilege violation (e.g., IDOR) occurs when User A accesses Peer User B’s data at the same privilege tier.',
      expRu: 'Горизонтальное нарушение — это доступ к чужим данным пользователя того же уровня привилегий (например, чужой профиль/счёт по ID).'
    },
    {
      num: 189, section: 'END v2', topicRef: 'm26',
      qEn: 'What is the main purpose of risk analysis in the context of risk management?',
      qRu: 'Какова основная цель анализа рисков в контексте управления рисками?',
      options: ['To define the security controls that need to be implemented.', 'To characterize the potential severity and likelihood of security risks.', 'To identify all possible vulnerabilities within an organization\'s systems.', 'To assign blame and responsibility for security incidents that occur.'],
      optionsRu: ['Сразу назначить конкретные технические контроли.', 'Охарактеризовать потенциальную серьёзность (ущерб) и вероятность рисков безопасности.', 'Найти абсолютно все уязвимости.', 'Найти виновных в прошлых инцидентах.'],
      answer: 1,
      expEn: 'Risk analysis evaluates Likelihood and Impact (severity) so management can prioritize and treat risks effectively.',
      expRu: 'Анализ рисков оценивает вероятность угроз и тяжесть потенциального ущерба для последующей приоритизации защиты.'
    },
    {
      num: 190, section: 'END v2', topicRef: 'm26',
      qEn: 'What is the primary function of preventive controls?',
      qRu: 'Какова основная функция превентивных мер контроля?',
      options: ['To identify and investigate security incidents after they occur.', 'To collect evidence for forensic analysis and legal proceedings.', 'To prevent security incidents from happening in the first place.', 'To assess the damage caused by a security incident and implement corrective actions.'],
      optionsRu: ['Выявлять и расследовать инциденты после факта.', 'Собирать улики для суда.', 'Предотвращать возникновение инцидентов безопасности до того, как они произойдут.', 'Оценивать ущерб и восстанавливать работу.'],
      answer: 2,
      expEn: 'Preventive controls proactively stop threats or unauthorized access before an incident takes place.',
      expRu: 'Превентивные меры предназначены для упреждающего предотвращения инцидентов.'
    },
    {
      num: 191, section: 'END v2', topicRef: 'm26',
      qEn: 'What is the main challenge in reducing data security risks?',
      qRu: 'В чём главная трудность при снижении рисков информационной безопасности данных?',
      options: ['The constant evolution of new cyber threats and attack methods.', 'The complexity of user training programs on information security best practices.', 'The high cost of implementing and maintaining security solutions.', 'The lack of qualified IT security professionals in the job market.'],
      optionsRu: ['Постоянная эволюция и появление новых киберугроз и методов атак.', 'Сложность обучающих программ.', 'Высокая стоимость СЗИ.', 'Нехватка кадров.'],
      answer: 0,
      expEn: 'Threat actors continuously invent new techniques, zero-days, and evasion tactics, turning defense into an ongoing arms race.',
      expRu: 'Ландшафт угроз непрерывно меняется: появляются новые эксплойты, техники обхода и сценарии атак.'
    },
    {
      num: 192, section: 'END v2', topicRef: 'm26',
      qEn: 'What is the ultimate goal of implementing security measures to reduce data security risks?',
      qRu: 'Какова конечная цель внедрения мер защиты для снижения рисков безопасности данных?',
      options: ['To completely eliminate the possibility of any security incidents from occurring.', 'To minimize the potential damage and impact of security incidents on the organizations.', 'To outsource data security management to third-party vendors.', 'To deter potential attackers from targeting the system.'],
      optionsRu: ['Полностью до нуля исключить любые инциденты (невозможно).', 'Минимизировать потенциальный ущерб и последствия инцидентов безопасности для организации.', 'Передать всю безопасность на аутсорс.', 'Просто отпугнуть атакующих.'],
      answer: 1,
      expEn: 'Because 100% risk elimination is impossible, security controls aim to reduce likelihood and minimize business impact to an acceptable residual level.',
      expRu: 'Абсолютной неуязвимости не бывает, поэтому цель мер защиты — снизить вероятность и минимизировать возможный ущерб для бизнеса.'
    },
    {
      num: 193, section: 'END v2', topicRef: 'm26',
      qEn: 'How do detective controls differ from forensic controls?',
      qRu: 'Чем детективные контроли (detective) отличаются от криминалистических/форензик-контролей (forensic)?',
      options: ['Detective controls focus on identifying suspicious activity, while forensic controls focus on collecting evidence.', 'Detective controls are more expensive to implement than forensic controls.', 'Detective controls are automated, while forensic controls require manual investigation.', 'Detective controls are used to prevent incidents, while forensic controls are used to respond to incidents.'],
      optionsRu: ['Детективные контроли выявляют подозрительную активность (IDS/SIEM), а форензик-контроли сфокусированы на сборе и сохранении доказательств.', 'Детективные всегда дороже.', 'Детективные всегда автоматические, а форензик — ручные.', 'Детективные предотвращают инциденты.'],
      answer: 0,
      expEn: 'Detective controls alert on anomalies/intrusions during or shortly after activity; forensic controls preserve and collect evidence post-incident.',
      expRu: 'Детективные контроли обнаруживают и фиксируют аномальную активность, а форензик-меры обеспечивают сбор и сохранность доказательной базы.'
    },
    {
      num: 194, section: 'END v2', topicRef: 'm22',
      qEn: 'What is the importance of audit controls?',
      qRu: 'В чём важность аудиторских контролей (audit controls)?',
      options: ['They are the most essential type of control and should be prioritized.', 'They are only necessary for organizations in compliance-driven industries.', 'They can be a valuable tool for identifying hidden security vulnerabilities.', 'They should be used sparingly to avoid overwhelming security analysts.'],
      optionsRu: ['Это единственный важнейший тип контроля.', 'Нужны только в регулируемых отраслях.', 'Они служат ценным инструментом для выявления скрытых уязвимостей и пробелов безопасности.', 'Их нужно применять как можно реже.'],
      answer: 2,
      expEn: 'Security audits uncover hidden configuration drift, policy gaps, and unmonitored vulnerabilities that automated tools may miss.',
      expRu: 'Аудиторские проверки помогают выявить скрытые уязвимости, расхождения конфигураций и пробелы в соблюдении политик.'
    },
    {
      num: 195, section: 'END v2', topicRef: 'm26',
      qEn: 'How can security controls help reduce the probability of a security risk?',
      qRu: 'Как меры контроля безопасности помогают снизить вероятность реализации риска?',
      options: ['By masking or hiding vulnerabilities from potential attackers.', 'By making it more difficult for attackers to exploit vulnerabilities.', 'By providing financial compensation for losses incurred due to the risk.', 'By identifying and reporting security incidents after they occur.'],
      optionsRu: ['Только скрывая наличие уязвимостей.', 'Усложняя для злоумышленников эксплуатацию уязвимостей (повышая барьеры и стоимость атаки).', 'Выплачивая финансовую компенсацию (это страхование/передача).', 'Фиксируя инцидент уже после взлома.'],
      answer: 1,
      expEn: 'Preventive and technical controls harden attack paths, raising exploitation difficulty and lowering the probability of compromise.',
      expRu: 'Защитные механизмы создают технические и организационные барьеры, затрудняя эксплуатацию уязвимостей.'
    },
    {
      num: 196, section: 'END v2', topicRef: 'm13',
      qEn: 'What information does the client need to provide when implementing role-based authorization?',
      qRu: 'Какие сведения клиент/система должна предоставить при реализации ролевой авторизации?',
      options: ['A list of all available resources within the application.', "The user's password and login credentials.", "The user's ID, additional attributes, and assigned roles.", 'The specific permissions required for each user accessing the application.'],
      optionsRu: ['Список всех ресурсов приложения.', 'Пароль пользователя (относится к аутентификации).', 'Идентификатор пользователя (ID), дополнительные атрибуты и назначенные роли.', 'Индивидуальную матрицу прав для каждого пользователя.'],
      answer: 2,
      expEn: 'In role-based authorization (e.g., claims/tokens), the client presents the authenticated user’s ID, relevant attributes, and assigned roles to enforce policy.',
      expRu: 'Для принятия решения при ролевой авторизации передаются идентификатор пользователя, атрибуты и список его ролей.'
    }
  ];

  window.CSF_TESTS.push({
    id: 'v5',
    code: 'V5',
    titleEn: 'Variant 5 — Official Exam Bank (final_security.pdf)',
    titleRu: 'Вариант 5 — Официальный банк экзамена (final_security.pdf)',
    descEn: 'All 196 highlighted exam questions from final_security.pdf (MID v1, MID v2, END v1, END v2) with instant testing and PDF-style Answer Key view.',
    descRu: 'Все 196 вопросов с отмеченными ответами из final_security.pdf (MID v1, MID v2, END v1, END v2) в интерактивном режиме и режиме шпаргалки.',
    sections: ['All', 'MID v1', 'MID v2', 'END v1', 'END v2'],
    questions: questions
  });
})();
