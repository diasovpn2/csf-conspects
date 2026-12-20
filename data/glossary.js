window.CSF_GLOSSARY = [
    {
        "term":  "AAA (Authentication, Authorization, Accounting)",
        "letter":  "A",
        "ru":  "Три функции контроля доступа: проверить личность, определить права, записать действия. Выполняются строго в этом порядке.",
        "en":  "Three access control functions: verify identity, determine rights, record actions. Performed strictly in this order."
    },
    {
        "term":  "ABAC (Attribute-Based Access Control, контроль доступа по атрибутам)",
        "letter":  "A",
        "ru":  "Модель, где решение принимается по атрибутам субъекта, объекта и среды, а не по жёстким правилам роли. Максимальная гибкость.",
        "en":  "A model where the decision is based on attributes of the subject, object, and environment rather than fixed role rules. Maximum flexibility."
    },
    {
        "term":  "Accounting (учёт)",
        "letter":  "A",
        "ru":  "Запись действий пользователя: кто, когда, что делал и с какого адреса. Третья функция AAA и основа расследования инцидентов.",
        "en":  "Recording user actions: who, when, what they did, and from which address. The third AAA function and the basis of incident investigation."
    },
    {
        "term":  "ACL (Access Control List, список контроля доступа)",
        "letter":  "A",
        "ru":  "Упорядоченный список правил на сетевом устройстве, где каждое правило разрешает (`permit`) или запрещает (`deny`) трафик по заданным признакам. Правила применяются последовательно — первое совпавшее решает исход. Если трафик не совпал ни с одним правилом, он запрещён по умолчанию (implicit deny).",
        "en":  "An ordered list of rules on a network device where each rule permits (`permit`) or denies (`deny`) traffic based on specified criteria. Rules are evaluated in order — the first match decides. Traffic matching no rule is denied by default (implicit deny)."
    },
    {
        "term":  "Address Resolution Protocol — ARP (протокол определения адреса)",
        "letter":  "A",
        "ru":  "Протокол канального уровня (Layer 2), преобразующий IP-адрес в MAC-адрес внутри локальной сети. Работает широковещательно: узел рассылает запрос «кто такой 192.168.1.7?» и владелец отвечает.",
        "en":  "A Layer 2 protocol that maps an IP address to a MAC address within a local network. It works via broadcast: a node asks \"who has 192.168.1.7?\" and the owner replies."
    },
    {
        "term":  "Agent (агент SNMP)",
        "letter":  "A",
        "ru":  "Программа на управляемом устройстве (роутер, сервер, коммутатор), которая собирает статистику и отвечает на запросы SNMP-менеджера.",
        "en":  "Software running on a managed device (router, server, switch) that collects statistics and answers SNMP manager requests."
    },
    {
        "term":  "Alternate Data Stream (ADS, альтернативный поток данных)",
        "letter":  "A",
        "ru":  "Скрытый поток данных, прикреплённый к файлу в NTFS. Обозначается через двоеточие: `Testfile.txt:ADS`. Не виден в обычном `dir` и Проводнике, используется для сокрытия вредоносного кода.",
        "en":  "A hidden data stream attached to an NTFS file, written with a colon: `Testfile.txt:ADS`. Not visible in normal `dir` or File Explorer, and used to hide malicious code."
    },
    {
        "term":  "Antiphishing (антифишинг)",
        "letter":  "A",
        "ru":  "Защита от фишинговых атак: проверка ссылок и отправителей, блокировка подозрительных сайтов, обучение пользователей распознавать признаки обмана.",
        "en":  "Defence against phishing: checking links and senders, blocking suspicious sites, and training users to recognise deception."
    },
    {
        "term":  "Antivirus (антивирус)",
        "letter":  "A",
        "ru":  "Программа, обнаруживающая и удаляющая вредоносное ПО.",
        "en":  "Software that detects and removes malicious programs."
    },
    {
        "term":  "Application whitelisting (белый список приложений)",
        "letter":  "A",
        "ru":  "Разрешение на запуск только заранее одобренных программ. Всё остальное блокируется. Один из самых эффективных способов защиты от вредоносного ПО.",
        "en":  "Allowing only pre-approved programs to run and blocking everything else. One of the most effective ways to defend against malware."
    },
    {
        "term":  "AppLocker",
        "letter":  "A",
        "ru":  "Средство Windows, ограничивающее запуск программ по правилам. Позволяет запретить выполнение неразрешённых файлов, например `.exe` с чужих флеш-карт.",
        "en":  "A Windows feature that restricts which programs may run based on rules, blocking unauthorized files such as `.exe` from foreign flash drives."
    },
    {
        "term":  "APT (Advanced Persistent Threat, продвинутая постоянная угроза)",
        "letter":  "A",
        "ru":  "Длительная скрытная атака. Злоумышленник сохраняет доступ в сети месяцами, комбинирует несколько инструментов, часто финансируется государством. Цели — правительства и крупные организации.",
        "en":  "A long-term covert attack. The attacker maintains network access for months, combines multiple tools, and is often state-funded. Targets are governments and large organizations."
    },
    {
        "term":  "apt-get",
        "letter":  "A",
        "ru":  "Менеджер пакетов Debian/Ubuntu. `apt-get update` обновляет список пакетов, `apt-get upgrade` обновляет сами установленные пакеты. Порядок важен: сначала update, потом upgrade.",
        "en":  "The Debian/Ubuntu package manager. `apt-get update` refreshes the package list, `apt-get upgrade` updates the installed packages. Order matters: update first, then upgrade."
    },
    {
        "term":  "Asset (актив)",
        "letter":  "A",
        "ru":  "Всё, что имеет ценность для организации: данные, интеллектуальная собственность, серверы, оборудование, репутация бренда.",
        "en":  "Anything of value to an organization: data, intellectual property, servers, hardware, brand reputation."
    },
    {
        "term":  "Attack surface (поверхность атаки)",
        "letter":  "A",
        "ru":  "Суммарный набор всех точек входа, через которые злоумышленник может получить доступ к системе. Чем больше открытых портов и сервисов, тем больше поверхность атаки.",
        "en":  "The total set of entry points through which an attacker can gain access. The more open ports and services, the larger the attack surface."
    },
    {
        "term":  "Authentication (аутентификация)",
        "letter":  "A",
        "ru":  "Процесс проверки подлинности пользователя: identification (кто ты?) + authentication (докажи, что это ты). Проверка того, что предъявленные учётные данные действительно принадлежат этому пользователю. Факторы: то, что ты знаешь, то, что ты имеешь, то, что ты есть.",
        "en":  "The process of verifying a user\u0027s identity: identification (who are you?) plus authentication (prove it). Checking that the presented credentials really belong to this user. Factors: something you know, something you have, something you are."
    },
    {
        "term":  "Authorization (авторизация)",
        "letter":  "A",
        "ru":  "Определение того, какие действия и ресурсы доступны уже аутентифицированному пользователю. Может пройти аутентификация и быть выдан запрет.",
        "en":  "Determining which actions and resources are available to an already authenticated user. Authentication can pass and access still be denied."
    },
    {
        "term":  "Availability (доступность)",
        "letter":  "A",
        "ru":  "Свойство информации быть доступной, когда она нужна. Обеспечивается резервированием, отказоустойчивостью и планами восстановления.",
        "en":  "The property that information is available when needed. Provided by redundancy, fault tolerance, and recovery plans."
    },
    {
        "term":  "Backdoor (бэкдор)",
        "letter":  "B",
        "ru":  "Намеренно оставленный обходной путь в систему, минующий штатную проверку. Бывает в коде (NetBus, Back Orifice) или в виде RAT (Remote Administration Tool — утилита удалённого администрирования, установленная без ведома пользователя).",
        "en":  "A deliberate bypass path into a system that skips normal authentication. It exists in code (NetBus, Back Orifice) or as a RAT (Remote Administration Tool installed without user awareness)."
    },
    {
        "term":  "Baiting (наживка)",
        "letter":  "B",
        "ru":  "Атака, использующая любопытство или жадность жертвы. Носитель с «наживкой» — например, USB-флешка с надписью «зарплата».",
        "en":  "An attack that exploits the victim\u0027s curiosity or greed. The lure — for example, a USB drive labelled \"salary\"."
    },
    {
        "term":  "Beacon (маячок)",
        "letter":  "B",
        "ru":  "Служебный кадр 802.11, который точка доступа периодически рассылает, чтобы клиенты узнали о её существовании. Передаёт SSID, поддерживаемые стандарты и параметры безопасности.",
        "en":  "A service frame 802.11 that an access point broadcasts periodically so clients learn it exists. It carries the SSID, supported standards, and security settings."
    },
    {
        "term":  "Bluetooth (Блютуз)",
        "letter":  "B",
        "ru":  "Беспроводной протокол малой дальности (около 10 м) и малой мощности для связи между устройствами в пределах одной комнаты (PAN — Personal Area Network).",
        "en":  "A short-range, low-power wireless protocol for communication between devices within a personal area network (PAN)."
    },
    {
        "term":  "Boot Configuration Data (BCD, база конфигурации загрузки)",
        "letter":  "B",
        "ru":  "Хранилище в Windows, из которого `Bootmgr.exe` читает дополнительный код загрузки и признак холодного старта или выхода из гибернации.",
        "en":  "The Windows store from which `Bootmgr.exe` reads additional boot code and the indication of a cold start or a hibernation resume."
    },
    {
        "term":  "Boot sector (загрузочный сектор)",
        "letter":  "B",
        "ru":  "Первые 512 байт диска или раздела с маленькой программой, которая находит и загружает операционную систему.",
        "en":  "The first 512 bytes of a drive or partition containing a small program that locates and loads the operating system."
    },
    {
        "term":  "Botnet (ботнет)",
        "letter":  "B",
        "ru":  "Сеть заражённых устройств (ботов), которыми управляет оператор через C\u0026C-сервер (Command and Control — центр управления).",
        "en":  "A network of infected devices (bots or zombies) controlled by an operator through a C\u0026C server (Command and Control)."
    },
    {
        "term":  "Brute force (полный перебор)",
        "letter":  "B",
        "ru":  "Атака, при которой последовательно проверяются все возможные пароли или ключи.",
        "en":  "An attack that tries every possible password or key in sequence."
    },
    {
        "term":  "BSSID (Basic Service Set Identifier)",
        "letter":  "B",
        "ru":  "MAC-адрес радиоинтерфейса точки доступа, по которому клиент точно идентифицирует конкретный AP среди нескольких с одинаковым SSID.",
        "en":  "The MAC address of an access point\u0027s radio interface, used by clients to identify a specific AP among several sharing the same SSID."
    },
    {
        "term":  "Buffer overflow (переполнение буфера)",
        "letter":  "B",
        "ru":  "Уязвимость, при которой программа записывает в буфер больше данных, чем он способен вместить, и перезаписывает соседнюю память. Позволяет выполнить произвольный код.",
        "en":  "A vulnerability where a program writes more data into a buffer than it can hold, overwriting adjacent memory. It allows arbitrary code execution."
    },
    {
        "term":  "CAM table (таблица CAM)",
        "letter":  "C",
        "ru":  "Таблица коммутатора, хранящая соответствие MAC-адрес → порт. Заполняется при чтении MAC-адреса источника входящих кадров. Это делает возможной атаку MAC flooding.",
        "en":  "A switch table mapping MAC address to port. It is populated by reading source MAC addresses of incoming frames. This is what makes MAC flooding possible."
    },
    {
        "term":  "CFL (Cyber Flashlight, киберфонарь)",
        "letter":  "C",
        "ru":  "Проверка организации на соответствие требованиям с использованием сетевых сканеров и анализа утечек на внешних ресурсах. Показывает, что компания публично раскрывает больше, чем следует.",
        "en":  "An assessment of an organisation against requirements using network scanners and analysis of leaks on external resources. It reveals what a company publicly exposes more than it should."
    },
    {
        "term":  "Change management (управление изменениями)",
        "letter":  "C",
        "ru":  "Процесс планирования, согласования, тестирования и документирования любых изменений в системе. Предотвращает инциденты, вызванные неожиданными правками.",
        "en":  "The process of planning, approving, testing, and documenting any change to a system. It prevents incidents caused by unexpected edits."
    },
    {
        "term":  "chkrootkit",
        "letter":  "C",
        "ru":  "Shell-скрипт для проверки Linux на известные руткиты. Сравнивает сигнатуры основных программ через `strings` и `grep`, а также сверяет `/proc` с выводом `ps`. Не является 100% надёжным, так как работает на проверяемой системе.",
        "en":  "A shell script checking Linux for known rootkits, comparing core program signatures via `strings` and `grep` and cross-checking `/proc` against `ps` output. Not fully reliable because it runs on the system it inspects."
    },
    {
        "term":  "chmod (смена прав)",
        "letter":  "C",
        "ru":  "Команда изменения прав файла. Восьмеричная форма, например `chmod 644 файл`. Флаг `+x` делает файл исполняемым.",
        "en":  "The command changing file permissions, in octal form such as `chmod 644 файл`. The `+x` flag makes a file executable."
    },
    {
        "term":  "chroot (change root, смена корня)",
        "letter":  "C",
        "ru":  "Механизм Linux, создающий иллюзию новой корневой файловой системы. Процесс видит только свою директорию как `/`. Используется для изоляции, chroot-тюрьм и песочниц.",
        "en":  "A Linux mechanism creating the illusion of a new root file system, where a process sees only its own directory as `/`. Used for isolation, chroot jails, and sandboxes."
    },
    {
        "term":  "CIA triad (триада CIA)",
        "letter":  "C",
        "ru":  "Confidentiality, Integrity, Availability — конфиденциальность, целостность, доступность. Три базовых свойства, которые должна обеспечивать безопасность.",
        "en":  "Confidentiality, Integrity, Availability — the three fundamental properties that security must provide."
    },
    {
        "term":  "Command line (командная строка)",
        "letter":  "C",
        "ru":  "Текстовый интерфейс, где пользователь вводит команды с клавиатуры. Пример: `dir` — показать содержимое папки. Основа MS-DOS.",
        "en":  "A text interface where the user types commands from the keyboard. For example, `dir` lists directory contents. The basis of MS-DOS."
    },
    {
        "term":  "Confidentiality (конфиденциальность)",
        "letter":  "C",
        "ru":  "Свойство информации быть доступной только тем, кому она предназначена. Обеспечивается шифрованием и контролем доступа.",
        "en":  "The property that information is available only to those it is intended for. Provided by encryption and access control."
    },
    {
        "term":  "Context Menu (контекстное меню)",
        "letter":  "C",
        "ru":  "Список действий, открывающийся по правому щелчку мыши по объекту. Содержит часто используемые команды: копировать, удалить, поделиться, печать.",
        "en":  "A list of actions opened by right-clicking an object. It contains frequently used commands: copy, delete, share, print."
    },
    {
        "term":  "CVE (Common Vulnerabilities and Exposures)",
        "letter":  "C",
        "ru":  "Публичная база известных уязвимостей с уникальным идентификатором, описанием и ссылками. Поддерживается организацией MITRE.",
        "en":  "A public database of known vulnerabilities with unique identifiers, descriptions, and references. Maintained by MITRE."
    },
    {
        "term":  "CVSS (Common Vulnerability Scoring System)",
        "letter":  "C",
        "ru":  "Система оценки критичности уязвимости по шкале от 0 до 10.",
        "en":  "A system for scoring vulnerability severity on a scale from 0 to 10."
    },
    {
        "term":  "DAC (Discretionary Access Control, дискреционный контроль доступа)",
        "letter":  "D",
        "ru":  "Модель, в которой владелец ресурса сам решает, кому предоставить доступ. Самая распространённая в Windows и Linux.",
        "en":  "A model where the resource owner decides who gets access. The most common in Windows and Linux."
    },
    {
        "term":  "Data at rest (данные в покое)",
        "letter":  "D",
        "ru":  "Данные, хранящиеся на носителях: диски, ленты, базы данных. Защищаются шифрованием дисков и контролем доступа к носителям.",
        "en":  "Data stored on media: disks, tapes, databases. Protected by disk encryption and access control to the media."
    },
    {
        "term":  "Data diode (диод данных)",
        "letter":  "D",
        "ru":  "Устройство, пропускающее данные только в одном направлении. Позволяет получать информацию из изолированной сети, не позволяя отправлять в неё команды.",
        "en":  "A device that passes data in one direction only. It allows information to flow out of an isolated network while preventing commands from going back in."
    },
    {
        "term":  "Data in transit (данные в пути)",
        "letter":  "D",
        "ru":  "Данные, передаваемые по сети. Защищаются шифрованием канала (TLS, SSH) и VPN.",
        "en":  "Data being transmitted over a network. Protected by channel encryption (TLS, SSH) and VPN."
    },
    {
        "term":  "Data in use (данные в использовании)",
        "letter":  "D",
        "ru":  "Данные, которые в данный момент обрабатываются процессором. Защищаются минимизацией памяти, очисткой регистров и контролем доступа к процессам.",
        "en":  "Data currently being processed by the CPU. Protected by memory minimisation, register clearing, and process access control."
    },
    {
        "term":  "DDoS (Distributed Denial of Service, распределённый отказ в обслуживании)",
        "letter":  "D",
        "ru":  "Атака, при которой множество скомпрометированных устройств одновременно отправляют трафик на цель, перегружая её.",
        "en":  "An attack where many compromised devices simultaneously send traffic to a target, overwhelming it."
    },
    {
        "term":  "Desktop (рабочий стол)",
        "letter":  "D",
        "ru":  "Главная графическая область Windows, где размещаются файлы, папки, ярлыки и приложения. Настраивается каждым пользователем отдельно.",
        "en":  "The main Windows graphical area where files, folders, shortcuts, and applications are placed. Each user customizes it separately."
    },
    {
        "term":  "Device driver (драйвер устройства)",
        "letter":  "D",
        "ru":  "Программа, позволяющая операционной системе взаимодействовать с устройством. Может работать в пользовательском режиме или в режиме ядра.",
        "en":  "Software that allows the operating system to communicate with a device. It may run in user mode or in kernel mode."
    },
    {
        "term":  "DHCP (Dynamic Host Configuration Protocol, протокол динамической настройки узлов)",
        "letter":  "D",
        "ru":  "Протокол, автоматически выдающий устройствам IP-адрес, маску, шлюз и DNS. Работает в 4 шага: DISCOVER → OFFER → REQUEST → ACK (сокращают как DORA).",
        "en":  "A protocol that automatically assigns IP address, subnet mask, gateway, and DNS to devices. Works in four steps: DISCOVER → OFFER → REQUEST → ACK (DORA)."
    },
    {
        "term":  "DMZ (Demilitarized Zone, демилитаризованная зона)",
        "letter":  "D",
        "ru":  "Отдельный сегмент сети между внутренней (доверенной) и внешней (недоверенной) сетями, где размещают публичные серверы.",
        "en":  "A separate network segment between the internal (trusted) and external (untrusted) networks where public servers are placed."
    },
    {
        "term":  "DNS sinkhole (черная дыра DNS)",
        "letter":  "D",
        "ru":  "Поддельный DNS-ответ, не позволяющий разрешить имя вредоносного домена и перенаправляющий пользователя в безопасное место.",
        "en":  "A fake DNS answer that prevents resolving a malicious domain name and redirects the user to a safe location."
    },
    {
        "term":  "DNS (Domain Name System, система доменных имён)",
        "letter":  "D",
        "ru":  "Иерархическая система, преобразующая доменное имя (`www.cisco.com`) в IP-адрес. Работает через записи (resource records): A, AAAA, CNAME, MX, TXT, NS, SOA.",
        "en":  "A hierarchical system that maps domain names (`www.cisco.com`) to IP addresses. It works through resource records: A, AAAA, CNAME, MX, TXT, NS, SOA."
    },
    {
        "term":  "DNSSEC (Domain Name System Security Extensions, расширения безопасности DNS)",
        "letter":  "D",
        "ru":  "Технология цифровой подписи ответов DNS, защищающая от подмены адресов. Проверяющая сторона убеждается, что ответ пришёл от авторитетного сервера.",
        "en":  "Technology that digitally signs DNS responses to prevent address substitution. A validating party is assured the answer came from the authoritative server."
    },
    {
        "term":  "DoS (Denial of Service, отказ в обслуживании)",
        "letter":  "D",
        "ru":  "Атака, цель которой — сделать сервис недоступным для легитимных пользователей.",
        "en":  "An attack whose goal is to make a service unavailable to legitimate users."
    },
    {
        "term":  "DOS (Disk Operating System, дисковая операционная система)",
        "letter":  "D",
        "ru":  "Операционная система, дающая устройствам хранения возможность читать, записывать и упорядочивать файлы. Microsoft приобрела её и выпустила MS-DOS.",
        "en":  "An operating system that enables storage devices to read, write, and organize files. Microsoft acquired it and released MS-DOS."
    },
    {
        "term":  "Drive-by download (загрузка при посещении)",
        "letter":  "D",
        "ru":  "Заражение устройства без участия пользователя: достаточно открыть страницу с вредоносным кодом.",
        "en":  "Infection of a device without user action: simply visiting a page with malicious code is enough."
    },
    {
        "term":  "Dwell time (время жизни атаки)",
        "letter":  "D",
        "ru":  "Период между проникновением и обнаружением. Чем длиннее, тем больше вреда наносит злоумышленник, оставаясь незамеченным.",
        "en":  "The period between compromise and detection. The longer it is, the more damage an undetected attacker causes."
    },
    {
        "term":  "Eavesdropping (подслушивание)",
        "letter":  "E",
        "ru":  "Перехват передаваемых данных с целью их чтения. Особенно опасно для незашифрованного трафика.",
        "en":  "Intercepting transmitted data to read it. Especially dangerous for unencrypted traffic."
    },
    {
        "term":  "ESP (EFI System Partition, системный раздел EFI)",
        "letter":  "E",
        "ru":  "Специальный раздел диска, где хранятся загрузочные файлы `.efi` для прошивки UEFI.",
        "en":  "A special disk partition holding the `.efi` boot files used by UEFI firmware."
    },
    {
        "term":  "Evil twin (злой двойник)",
        "letter":  "E",
        "ru":  "Rogue AP, использующий тот же SSID, что и легитимная точка, и обычно усиливающий сигнал, чтобы перехватывать подключения клиентов.",
        "en":  "A rogue AP that uses the same SSID as a legitimate AP and usually boosts its signal to attract client connections."
    },
    {
        "term":  "Exploit (эксплойт)",
        "letter":  "E",
        "ru":  "Код или приём, который использует конкретную уязвимость, чтобы заставить программу работать не так, как задумано.",
        "en":  "Code or a technique that uses a specific vulnerability to make software behave outside its intended design."
    },
    {
        "term":  "Failover (отказоустойчивость)",
        "letter":  "F",
        "ru":  "Автоматическое переключение на резервный элемент при отказе основного.",
        "en":  "Automatic switching to a backup element when the primary fails."
    },
    {
        "term":  "False positive / false negative (ложное срабатывание / пропуск)",
        "letter":  "F",
        "ru":  "В IDS/IPS ложное срабатывание — тревога на нормальный трафик; пропуск — реальная атака не замечена.",
        "en":  "In IDS/IPS, a false positive is an alert on legitimate traffic; a false negative is a real attack going undetected."
    },
    {
        "term":  "Federated identity (федеративная идентичность)",
        "letter":  "F",
        "ru":  "Схема, при которой несколько организаций доверяют единому поставщику услуг идентификации для управления доступом между собой.",
        "en":  "A model where multiple organisations trust a single identity service provider to manage access between them."
    },
    {
        "term":  "File Explorer (проводник Windows)",
        "letter":  "F",
        "ru":  "Программа Windows для открытия папок, просмотра содержимого дисков и работы с файлами (копирование, перемещение, удаление, переименование).",
        "en":  "The Windows program for opening folders, browsing drive contents, and working with files (copying, moving, deleting, renaming)."
    },
    {
        "term":  "File system (файловая система)",
        "letter":  "F",
        "ru":  "Способ организации файлов на носителе: имена, структура папок, права доступа, где физически лежат данные.",
        "en":  "The method of organizing files on storage: names, folder structure, access permissions, and where the data physically resides."
    },
    {
        "term":  "Firewall (брандмауэр)",
        "letter":  "F",
        "ru":  "Устройство или программа, избирательно запрещающая трафик к компьютеру или сегменту сети. Работает, открывая и закрывая порты приложений. Ссылка: Windows Defender Firewall.",
        "en":  "A device or program that selectively denies traffic to a computer or network segment by opening and closing application ports. See: Windows Defender Firewall."
    },
    {
        "term":  "Firmware (прошивка)",
        "letter":  "F",
        "ru":  "Программное обеспечение, записанное в микросхему устройства при его изготовлении. Управляет первичным запуском аппаратной части.",
        "en":  "Software written into a device\u0027s chip at manufacture that controls the initial hardware startup."
    },
    {
        "term":  "Flooding (затопление)",
        "letter":  "F",
        "ru":  "Отправка чрезмерного объёма трафика или поддельных адресов для перегрузки устройства.",
        "en":  "Sending excessive traffic or bogus addresses to overload a device."
    },
    {
        "term":  "Gnome",
        "letter":  "G",
        "ru":  "Оконный менеджер и графическая среда рабочего стола, используемая в Ubuntu по умолчанию. Сочетает верхнюю панель, док слева и режим обзора Activities.",
        "en":  "A window manager and desktop environment used by default in Ubuntu, combining a top bar, a left dock, and the Activities overview mode."
    },
    {
        "term":  "GnuPG",
        "letter":  "G",
        "ru":  "Свободная реализация OpenPGP для шифрования и подписи данных и файлов в Linux.",
        "en":  "The free OpenPGP implementation for encrypting and signing data and files on Linux."
    },
    {
        "term":  "grep (Global Regular Expression Print)",
        "letter":  "G",
        "ru":  "Команда поиска строки в тексте или файле. Ищет **подстроку**, а не слово целиком, и может быть подключена к другой команде через конвейер `|`. Ключевая инструмент анализа журналов.",
        "en":  "The command searching for a string in text or a file. It looks for a **substring** rather than a whole word and can be chained to another command with the `|` pipe. A key tool for log analysis."
    },
    {
        "term":  "GUI (Graphical User Interface, графический пользовательский интерфейс)",
        "letter":  "G",
        "ru":  "Способ взаимодействия с программой через окна, значки, кнопки и мышь, вместо текстовых команд.",
        "en":  "A way of interacting with a program through windows, icons, buttons, and the mouse instead of typed commands."
    },
    {
        "term":  "Gzip",
        "letter":  "G",
        "ru":  "Программа сжатия файлов в Linux. Часто используется в связке с `tar` для создания сжатых архивов.",
        "en":  "The file compression utility in Linux, often combined with `tar` to create compressed archives."
    },
    {
        "term":  "Hacktivist (хактивист)",
        "letter":  "H",
        "ru":  "Злоумышленник, который взламывает ради идеи или протеста, а не ради финансовой выгоды.",
        "en":  "An attacker who hacks for ideas or protest rather than financial gain."
    },
    {
        "term":  "HAL (Hardware Abstraction Layer, слой абстракции оборудования)",
        "letter":  "H",
        "ru":  "Программный слой между ядром и оборудованием. Прячет различия между устройствами, поэтому одна и та же ОС работает на любом железе.",
        "en":  "The software layer between the kernel and the hardware that hides device differences so the same OS works on any machine."
    },
    {
        "term":  "Hard link (жёсткая ссылка)",
        "letter":  "H",
        "ru":  "Второе имя для того же inode. Создаётся `ln`. Поле числа ссылок в `ls -l` показывает их количество. Изменение одного файла меняет все ссылки, удаление одного имени не удаляет данные.",
        "en":  "A second name for the same inode, created with `ln`. The link count field in `ls -l` shows how many exist. Changing one file changes all links, and deleting one name does not delete the data."
    },
    {
        "term":  "Hibernation (гибернация)",
        "letter":  "H",
        "ru":  "Режим завершения работы, при котором состояние компьютера и пользовательской среды записывается в файл `Hiberfil.sys` для быстрого восстановления.",
        "en":  "A shutdown mode recording the computer and user environment state in `Hiberfil.sys` for fast restoration."
    },
    {
        "term":  "HIDS / HIPS (Host-based IDS/IPS, хостовая система обнаружения и предотвращения вторжений)",
        "letter":  "H",
        "ru":  "IDS или IPS, установленная на самом устройстве. Имеет полный доступ к ОС и процессам, но видит только свой хост. Отслеживает признаки взлома: изменение файлов, появление новых учётных записей, аномальные процессы. Реагирует локально, без участия сети.",
        "en":  "An IDS or IPS installed on the device itself. It has full access to the OS and processes but sees only its own host. It watches for signs of compromise: file changes, new accounts, anomalous processes. It reacts locally, without relying on the network."
    },
    {
        "term":  "Honeypot / Honeynet / Honeyfile (приманка)",
        "letter":  "H",
        "ru":  "Ложная система, специально созданная для привлечения и изучения атакующих. Honeypot — одна обманная система, honeynet — сеть приманок, honeyfile — пустой файл-приманка. Активность атакующего записывается и анализируется.",
        "en":  "A deliberately vulnerable decoy system designed to attract and study attackers. A honeypot is one decoy system, a honeynet is a network of decoys, a honeyfile is an empty decoy file. The attacker\u0027s activity is logged and analysed."
    },
    {
        "term":  "ICMP (Internet Control Message Protocol, протокол управления сообщениями)",
        "letter":  "I",
        "ru":  "Протокол для диагностики и сообщений об ошибках (`ping`, `traceroute`). Не является механизмом доставки данных.",
        "en":  "A protocol for diagnostics and error reporting (`ping`, `traceroute`). It is not a data delivery mechanism."
    },
    {
        "term":  "Identification (идентификация)",
        "letter":  "I",
        "ru":  "Предъявление учётных данных с целью назвать себя. Это заявление, а не доказательство: идентификатор можно узнать из разных источников.",
        "en":  "Presenting credentials in order to state who you are. This is a claim, not proof: an identifier can be learned from many sources."
    },
    {
        "term":  "IDS (Intrusion Detection System, система обнаружения вторжений)",
        "letter":  "I",
        "ru":  "Система, анализирующая копию трафика и сообщающая об атаках. Работает вне основного пути трафика (out-of-band) и не может остановить пакет.",
        "en":  "A system that analyzes a copy of traffic and reports attacks. It runs out-of-band and cannot stop the packet."
    },
    {
        "term":  "Inbound / Outbound connection (входящее и исходящее соединение)",
        "letter":  "I",
        "ru":  "Входящее — компьютер ждёт подключения от других. Исходящее — компьютер сам подключается к другому. Угрожающие входящие соединения на неожиданных портах — признак заражения.",
        "en":  "Inbound means the computer waits for others to connect; outbound means it connects to another host. Unexpected inbound connections on odd ports are a sign of infection."
    },
    {
        "term":  "Input validation (проверка входных данных)",
        "letter":  "I",
        "ru":  "Проверка того, что введённые пользователем данные соответствуют ожидаемому формату и диапазону. Предотвращает SQL-инъекции, переполнение буфера и другие атаки на приложение.",
        "en":  "Checking that user-supplied data matches the expected format and range. It prevents SQL injections, buffer overflows, and other application attacks."
    },
    {
        "term":  "Integrity (целостность)",
        "letter":  "I",
        "ru":  "Свойство информации оставаться неизменной и точной. Обеспечивается хешированием, цифровыми подписями и контролем версий.",
        "en":  "The property that information remains unchanged and accurate. Provided by hashing, digital signatures, and version control."
    },
    {
        "term":  "IoA (Indicator of Attack, индикатор атаки)",
        "letter":  "I",
        "ru":  "Описание мотива и стратегии атаки. Помогает построить проактивную защиту, так как одна стратегия применяется в разных атаках.",
        "en":  "A description of attack motivation and strategy. It enables proactive defense because one strategy is reused across attacks."
    },
    {
        "term":  "IoC (Indicator of Compromise, индикатор компрометации)",
        "letter":  "I",
        "ru":  "Артефакт, доказывающий, что атака произошла: хеш файла, IP-адрес C2-сервера, домен, имя файла, изменение реестра.",
        "en":  "An artifact proving an attack occurred: a file hash, C2 server IP, domain, filename, registry change."
    },
    {
        "term":  "IPS (Intrusion Prevention System, система предотвращения вторжений)",
        "letter":  "I",
        "ru":  "Система, включённая в трафик (inline), которая может блокировать атакуемый трафик в реальном времени.",
        "en":  "A system placed inline in the traffic path that can block malicious traffic in real time."
    },
    {
        "term":  "Jump host / Jump box (хост-шлюз)",
        "letter":  "J",
        "ru":  "Сервер-посредник для доступа к закрытому сегменту сети. Также bastion host — «бастион», защищённая точка входа.",
        "en":  "A intermediary server used to access a restricted network segment. Also called a bastion host."
    },
    {
        "term":  "Kali Linux",
        "letter":  "K",
        "ru":  "Дистрибутив Linux на базе Debian, собирающий инструменты тестирования на проникновение в одном месте. Используется только с письменного разрешения владельца системы.",
        "en":  "A Debian-based Linux distribution bundling penetration testing tools in one place, used only with written authorization from the system owner."
    },
    {
        "term":  "KDE",
        "letter":  "K",
        "ru":  "Оконный менеджер и рабочая среда, альтернатива Gnome. Более настраиваемая, но требует больше ресурсов.",
        "en":  "A window manager and desktop environment, an alternative to Gnome, more customizable but requiring more resources."
    },
    {
        "term":  "Kerberos",
        "letter":  "K",
        "ru":  "Протокол аутентификации, использующий билетную схему (ticket) и симметричное шифрование. Требует наличия KDC (Key Distribution Center — центр распространения ключей).",
        "en":  "An authentication protocol using a ticket-based scheme and symmetric encryption. It requires a KDC (Key Distribution Center)."
    },
    {
        "term":  "Kernel Mode Code Signing (KMCS, подпись кода режима ядра)",
        "letter":  "K",
        "ru":  "Механизм Windows, проверяющий при загрузке, что все драйверы цифрово подписаны, прежде чем их разрешить. Неподписанный драйвер не загрузится.",
        "en":  "A Windows mechanism that verifies at boot that all drivers are digitally signed before allowing them to load. An unsigned driver will not load."
    },
    {
        "term":  "Kernel Mode (режим ядра)",
        "letter":  "K",
        "ru":  "Привилегированный режим процессора: неограниченный доступ к оборудованию, любые инструкции CPU, любые адреса памяти. Сбой останавливает всю систему.",
        "en":  "The CPU\u0027s privileged mode: unrestricted hardware access, any CPU instruction, any memory address. A crash stops the entire system."
    },
    {
        "term":  "Kernel (ядро)",
        "letter":  "K",
        "ru":  "Ядро операционной системы, управляющее всем компьютером: памятью, вводом-выводом и периферийными устройствами. Работает в режиме ядра.",
        "en":  "The operating system core controlling the whole machine: memory, input/output, and peripherals. It runs in kernel mode."
    },
    {
        "term":  "Key fob (ключ-брелок)",
        "letter":  "K",
        "ru":  "Компактное устройство с кнопкой запроса, используемое как фактор владения для входа в систему.",
        "en":  "A small device with a request button, used as a possession factor to access a system."
    },
    {
        "term":  "kill (процесс)",
        "letter":  "K",
        "ru":  "Механизм ядра для завершения процесса. В Linux у каждого процесса есть **сигнал**, и `kill` отправляет его. `SIGTERM` (15) — корректное завершение, `SIGKILL` (9) — немедленное, без возможности очистки.",
        "en":  "The kernel mechanism for terminating a process. Each process in Linux has a **signal**, and `kill` sends it. `SIGTERM` (15) is a graceful exit, `SIGKILL` (9) is immediate with no cleanup possible."
    },
    {
        "term":  "LAN (Local Area Network, локальная сеть)",
        "letter":  "L",
        "ru":  "Сеть, объединяющая устройства в пределах ограниченной территории (квартира, офис, здание). Термин устарел, поскольку современная LAN может включать беспроводные сегменты.",
        "en":  "A network connecting devices within a limited geographical area (a home, office, building). The term is dated since a modern LAN may include wireless segments."
    },
    {
        "term":  "Latency (задержка)",
        "letter":  "L",
        "ru":  "Время, необходимое для доставки пакета от отправителя к получателю. Измеряется в миллисекундах (ms).",
        "en":  "The time required for a packet to travel from sender to receiver, measured in milliseconds (ms)."
    },
    {
        "term":  "Least privilege (наименьшие привилегии)",
        "letter":  "L",
        "ru":  "Предоставление минимального уровня прав, необходимого для выполнения задач. Ограничивает ущерб, если учётная запись скомпрометирована.",
        "en":  "Granting the minimum level of rights needed to perform tasks. Limits damage if an account is compromised."
    },
    {
        "term":  "Local Security Policy (локальная политика безопасности)",
        "letter":  "L",
        "ru":  "Набор правил безопасности для автономного компьютера, не входящего в домен Active Directory. Включает политику паролей, блокировку учётных записей, права пользователей и AppLocker.",
        "en":  "The set of security rules for a stand-alone computer outside an Active Directory domain, including password policy, account lockout, user rights, and AppLocker."
    },
    {
        "term":  "Lockout policy (политика блокировки)",
        "letter":  "L",
        "ru":  "Правило, запрещающее вход после нескольких неудачных попыток. Пример: 5 попыток, блокировка на 30 минут, затем сброс счётчика. Прямой ответ на атаку полным перебором.",
        "en":  "A rule blocking logon after several failed attempts, such as 5 attempts then a 30-minute lock with the counter reset. A direct answer to brute force."
    },
    {
        "term":  "Logic bomb (логическая бомба)",
        "letter":  "L",
        "ru":  "Код, который бездействует до наступления определённого условия (дата, запись в БД) и затем выполняет деструктивное действие.",
        "en":  "Code that stays dormant until a trigger condition (a date, a database entry) occurs, then performs a destructive action."
    },
    {
        "term":  "Lynis (аудитор Linux)",
        "letter":  "L",
        "ru":  "Инструмент аудита и усиления защиты Linux-систем. Проверяет конфигурации, парольную политику, открытые порты, наличие обновлений и уязвимых служб.",
        "en":  "A Linux hardening and auditing tool. It checks configurations, password policy, open ports, missing updates, and vulnerable services."
    },
    {
        "term":  "MAC address (физический адрес)",
        "letter":  "M",
        "ru":  "48-битный уникальный идентификатор сетевого интерфейса (канальный уровень). Записывается как `AABBCCDDEEFF`. Прошит в сетевую карту, но программно подменяем.",
        "en":  "A 48-bit unique identifier for a network interface (Layer 2), written as `AABBCCDDEEFF`. It is burned into the NIC but can be changed in software."
    },
    {
        "term":  "MAC flooding (затопление MAC)",
        "letter":  "M",
        "ru":  "Атака, при которой в коммутатор отправляется поток кадров с рандомными MAC-адресами, переполняя его CAM-таблицу.",
        "en":  "An attack that floods a switch with frames carrying random MAC addresses, overflowing its CAM table."
    },
    {
        "term":  "MACE (Modify, Access, Create, Entry Modified)",
        "letter":  "M",
        "ru":  "Четыре временны́е метки NTFS, отслеживающие активность файла. Широко используются в форензике для восстановления истории файла или папки.",
        "en":  "Four NTFS timestamps tracking file activity, widely used in forensics to reconstruct the history of a file or folder."
    },
    {
        "term":  "MAC (Mandatory Access Control, принудительный контроль доступа)",
        "letter":  "M",
        "ru":  "Модель, в которой система решает доступ по меткам безопасности. Пользователь не может изменить метку. Применяется в военных и государственных системах.",
        "en":  "A model where the system decides access by security labels. The user cannot change a label. Used in military and government systems."
    },
    {
        "term":  "Malware (вредоносное ПО)",
        "letter":  "M",
        "ru":  "Общее название для вирусов, червей, троянов, шпионского ПО и других вредоносных программ.",
        "en":  "A general term for viruses, worms, Trojans, spyware, and other malicious software."
    },
    {
        "term":  "Master Boot Record (MBR, главная загрузочная запись)",
        "letter":  "M",
        "ru":  "Первые 512 байт диска, содержащие программу, которая находит и загружает ОС. Ограничивает разметку диска.",
        "en":  "The first 512 bytes of a drive containing the program that locates and loads the OS. It limits disk partitioning."
    },
    {
        "term":  "Master File Table (MFT, главная файловая таблица)",
        "letter":  "M",
        "ru":  "Таблица NTFS со сведениями обо всех файлах и папках раздела: расположение, атрибуты, метки времени, дескрипторы безопасности. Повреждение MFT делает раздел недоступным.",
        "en":  "The NTFS table holding records of all files and directories in a partition: location, attributes, timestamps, and security descriptors. Corruption makes the partition inaccessible."
    },
    {
        "term":  "MDM (Mobile Device Management, управление мобильными устройствами)",
        "letter":  "M",
        "ru":  "Система централизованного управления смартфонами и планшетами: применяет политики, шифрует данные, блокирует устройство при потере, удаляет данные удалённо.",
        "en":  "A system for centrally managing smartphones and tablets: enforces policies, encrypts data, locks a lost device, and wipes it remotely."
    },
    {
        "term":  "MFA (Multi-Factor Authentication, многофакторная аутентификация)",
        "letter":  "M",
        "ru":  "Требование нескольких независимых факторов: что вы знаете (пароль), что у вас есть (токен), что вы являетесь (биометрия).",
        "en":  "Requiring two or more independent factors: something you know (password), something you have (token), something you are (biometrics)."
    },
    {
        "term":  "MitM (Man-in-the-Middle, «человек посередине»)",
        "letter":  "M",
        "ru":  "Атака, при которой злоумышленник перехватывает и изменяет трафик между двумя сторонами, которые полагают, что общаются напрямую.",
        "en":  "An attack where an attacker intercepts and modifies traffic between two parties who believe they are communicating directly."
    },
    {
        "term":  "MITRE ATT\u0026CK",
        "letter":  "M",
        "ru":  "Открытая база знаний о тактиках и техниках атакующих, организованная по матрице. Помогает аналитику классифицировать наблюдаемое поведение и понять, на каком этапе атаки находится злоумышленник.",
        "en":  "An open knowledge base of attacker tactics and techniques organised as a matrix. It helps an analyst classify observed behaviour and understand which attack stage the adversary is at."
    },
    {
        "term":  "mount (монтирование)",
        "letter":  "M",
        "ru":  "Подключение файловой системы раздела к директории (точке монтирования). В Linux раздел можно «приклеить» к любой папке, тогда как в Windows диск всегда получает букву.",
        "en":  "Attaching a partition\u0027s file system to a directory (the mounting point). On Linux a partition can be attached to any folder, whereas on Windows a drive always gets a letter."
    },
    {
        "term":  "MTTD (Mean Time To Detect, среднее время обнаружения)",
        "letter":  "M",
        "ru":  "Среднее время между началом атаки и её обнаружением. Чем меньше, тем лучше: раннее обнаружение ограничивает ущерб.",
        "en":  "The average time between the start of an attack and its detection. The smaller, the better: early detection limits damage."
    },
    {
        "term":  "MTTR (Mean Time To Recover, среднее время восстановления)",
        "letter":  "M",
        "ru":  "Среднее время от обнаружения инцидента до возвращения системы в рабочее состояние. Измеряется через процесс восстановления.",
        "en":  "The average time from incident detection to returning the system to service. Measured through the recovery process."
    },
    {
        "term":  "MySQL / MSSQL / SQL",
        "letter":  "M",
        "ru":  "MySQL и MSSQL — системы управления реляционными базами данных. SQL — язык структурированных запросов для работы с ними.",
        "en":  "MySQL and MSSQL are relational database management systems. SQL is the structured query language used to work with them."
    },
    {
        "term":  "NAC (Network Access Control, контроль доступа к сети)",
        "letter":  "N",
        "ru":  "Механизмы проверки устройства перед подключением (802.1X), антивирус, сертификаты.",
        "en":  "Mechanisms that validate a device before allowing connection (802.1X), antivirus, certificates."
    },
    {
        "term":  "NetFlow",
        "letter":  "N",
        "ru":  "Технология Cisco для сбора статистики потоков IP-трафика на маршрутизаторе. Используется для мониторинга, планирования и учёта.",
        "en":  "A Cisco technology that collects statistics on IP traffic flows passing through a router, used for monitoring, planning, and accounting."
    },
    {
        "term":  "netstat (сетевая статистика)",
        "letter":  "N",
        "ru":  "Команда Windows, показывающая активные соединения TCP и слушающие порты. Ключ `-abno` выводит имя программы и PID, позволяя найти подозрительный процесс. Требует прав администратора для получения имён.",
        "en":  "The Windows command showing active TCP connections and listening ports. The `-abno` switch outputs the program name and PID so a suspicious process can be located. Administrator rights are needed to resolve names."
    },
    {
        "term":  "NIDS / NIPS (Network-based IDS/IPS, сетевая система)",
        "letter":  "N",
        "ru":  "IDS или IPS, работающая на сетевом сегменте, в отличие от хостовой.",
        "en":  "An IDS or IPS that operates on a network segment rather than on an individual host."
    },
    {
        "term":  "Nmap",
        "letter":  "N",
        "ru":  "Сетевой сканер для обнаружения устройств, открытых портов и определения ОС в сети.",
        "en":  "A network scanner used to discover devices, open ports, and operating systems on a network."
    },
    {
        "term":  "Non-repudiation (неоспоримость)",
        "letter":  "N",
        "ru":  "Свойство, при котором участник не может отказаться от совершённого им действия, например подписи. Достигается цифровыми подписями и сертификатами.",
        "en":  "The property that a participant cannot deny an action they performed, such as a signature. Achieved through digital signatures and certificates."
    },
    {
        "term":  "NTFS (New Technology File System, новая технологическая файловая система)",
        "letter":  "N",
        "ru":  "Основная файловая система Windows. Поддерживает большие файлы и разделы, дескрипторы безопасности с правами на уровне файла, метки MACE, шифрование тома и альтернативные потоки данных (ADS).",
        "en":  "The primary Windows file system, supporting large files and partitions, security descriptors with per-file permissions, MACE timestamps, volume encryption, and alternate data streams."
    },
    {
        "term":  "NTP (Network Time Protocol)",
        "letter":  "N",
        "ru":  "Протокол синхронизации времени. Использует иерархию уровней (strata): stratum 0 — эталон (атомные часы), stratum 1 — серверы, подключённые напрямую к эталону, и далее по возрастанию.",
        "en":  "A time synchronization protocol using a hierarchy of strata: stratum 0 is the reference (atomic clocks), stratum 1 servers connect directly to the reference, and so on."
    },
    {
        "term":  "OLE (Object Linking and Embedding, связывание и внедрение объектов)",
        "letter":  "O",
        "ru":  "Технология Windows, позволяющая одному приложению вставлять объекты другого и хранит их регистрации в разделе `HKEY_CLASSES_ROOT`.",
        "en":  "A Windows technology letting one application embed objects from another, with registrations stored under `HKEY_CLASSES_ROOT`."
    },
    {
        "term":  "Open resolver (открытый решатель)",
        "letter":  "O",
        "ru":  "Публичный DNS-сервер (например, 8.8.8.8), отвечающий на запросы от любых клиентов, включая тех, кто не принадлежит его организации.",
        "en":  "A public DNS server (such as 8.8.8.8) that answers queries from any client, including those outside its administrative domain."
    },
    {
        "term":  "OpenSCAP (инструмент проверки соответствия)",
        "letter":  "O",
        "ru":  "Библиотека и набор инструментов для аудита систем на соответствие стандартам безопасности, например NIST. Используется для автоматизированной проверки политик.",
        "en":  "A library and toolset for auditing systems against security standards such as NIST. It is used for automated policy verification."
    },
    {
        "term":  "OSI model (модель OSI)",
        "letter":  "O",
        "ru":  "Семиуровневая эталонная модель сетевого взаимодействия: 1 Physical, 2 Data Link, 3 Network, 4 Transport, 5 Session, 6 Presentation, 7 Application.",
        "en":  "The seven-layer reference model for network communication: 1 Physical, 2 Data Link, 3 Network, 4 Transport, 5 Session, 6 Presentation, 7 Application."
    },
    {
        "term":  "Overhead (накладные расходы)",
        "letter":  "O",
        "ru":  "Дополнительные байты в заголовке протокола, необходимые для служебной информации (адреса, контрольные суммы). У TCP больше overhead, чем у UDP, из-за гарантий доставки.",
        "en":  "Extra bytes in a protocol header needed for control information (addresses, checksums). TCP has more overhead than UDP because of reliability guarantees."
    },
    {
        "term":  "OWASP (Open Web Application Security Project, открытый проект безопасности веб-приложений)",
        "letter":  "O",
        "ru":  "Организация, публикующая каталог наиболее опасных уязвимостей веб-приложений (OWASP Top 10). Используется разработчиками и аудиторами как ориентир.",
        "en":  "An organisation publishing a catalogue of the most dangerous web application vulnerabilities (OWASP Top 10). It is used by developers and auditors as a reference."
    },
    {
        "term":  "pacman",
        "letter":  "P",
        "ru":  "Менеджер пакетов Arch Linux. Простой в использовании, работает с базой пакетов дистрибутива.",
        "en":  "The package manager of Arch Linux, simple to use and working with the distribution\u0027s package database."
    },
    {
        "term":  "Patch (патч, обновление)",
        "letter":  "P",
        "ru":  "Программное исправление, закрывающее конкретную уязвимость.",
        "en":  "A software fix that closes a specific vulnerability."
    },
    {
        "term":  "Payload (полезная нагрузка)",
        "letter":  "P",
        "ru":  "Вредоносный код, который доставляется на цель (обычно вторая стадия атаки).",
        "en":  "The malicious code delivered to a target, usually the second stage of an attack."
    },
    {
        "term":  "Penetration testing (тестирование на проникновение, пентест)",
        "letter":  "P",
        "ru":  "Авторизованная имитация атаки для выявления уязвимостей до того, как ими воспользуется злоумышленник.",
        "en":  "An authorized simulated attack to find vulnerabilities before a real attacker exploits them."
    },
    {
        "term":  "PenTesting (тестирование на проникновение)",
        "letter":  "P",
        "ru":  "Авторизованный поиск уязвимостей в сети или компьютере путём атаки на него. Инструменты: генераторы пакетов, сканеры портов, эксплойты-Proof-of-Concept.",
        "en":  "Authorized discovery of vulnerabilities in a network or computer by attacking it. Tools include packet generators, port scanners, and proof-of-concept exploits."
    },
    {
        "term":  "Phishing (фишинг)",
        "letter":  "P",
        "ru":  "Массовая атака с использованием поддельных сообщений для кражи учётных данных.",
        "en":  "A mass attack using fraudulent messages to steal credentials."
    },
    {
        "term":  "Port (порт)",
        "letter":  "P",
        "ru":  "16-битный номер (0–65535), определяющий, к какому приложению на сервере доставить пакет. Транспортный уровень (TCP/UDP).",
        "en":  "A 16-bit number (0–65535) identifying which application on a server a packet is delivered to. Transport layer (TCP/UDP)."
    },
    {
        "term":  "POST (Power-On Self-Test, самотестирование при включении)",
        "letter":  "P",
        "ru":  "Проверка, выполняемая прошивкой при старте: убеждается, что все аппаратные устройства отвечают. Завершается обнаружением системного диска.",
        "en":  "A check performed by the firmware at startup that verifies all hardware devices respond. It ends when the system disk is discovered."
    },
    {
        "term":  "Privilege escalation (повышение привилегий)",
        "letter":  "P",
        "ru":  "Получение прав более высокого уровня, чем изначально разрешено (например, с прав пользователя до root).",
        "en":  "Gaining higher-level permissions than originally allowed, for example from user rights to root."
    },
    {
        "term":  "Process handle (дескриптор процесса)",
        "letter":  "P",
        "ru":  "Ссылка, дающая процессу пользовательского режима доступ к ресурсу ядра без прямого доступа к нему. Единственный законный способ добраться до ресурсов ядра.",
        "en":  "A reference giving a user mode process access to a kernel resource without direct access to it. The only legal way to reach kernel resources."
    },
    {
        "term":  "Process (процесс)",
        "letter":  "P",
        "ru":  "Любая выполняющаяся программа с собственным приватным адресным пространством. Содержит один или несколько потоков.",
        "en":  "Any currently executing program with its own private address space. It contains one or more threads."
    },
    {
        "term":  "Protocol (протокол)",
        "letter":  "P",
        "ru":  "Набор правил, определяющих, как данные передаются между устройствами.",
        "en":  "A set of rules defining how data is transmitted between devices."
    },
    {
        "term":  "Proxy (прокси-сервер)",
        "letter":  "P",
        "ru":  "Посредник, через который проходят запросы клиента. Часто используется для фильтрации и контроля трафика.",
        "en":  "An intermediary through which client requests pass, often used for traffic filtering and control."
    },
    {
        "term":  "Public / Private cloud",
        "letter":  "P",
        "ru":  "Public — ресурсы, разделяемые между всеми клиентами провайдера; private — выделенные ресурсы одной организации.",
        "en":  "Public cloud resources are shared across all provider customers; private cloud resources are dedicated to a single organization."
    },
    {
        "term":  "Quid pro quo (услуга за услугу)",
        "letter":  "Q",
        "ru":  "Атака, при которой жертве обещают выгоду (например, «бесплатный антивирус») в обмен на установку или раскрытие информации.",
        "en":  "An attack offering a benefit (such as a free antivirus) in exchange for installing software or revealing information."
    },
    {
        "term":  "RADIUS (протокол RADIUS)",
        "letter":  "R",
        "ru":  "Открытый протокол AAA. Обрабатывает аутентификацию, авторизацию и учёт централизованно, обычно через сервер. Использует UDP и шифрует только пароль. Основа 802.1X.",
        "en":  "An open AAA protocol. Handles authentication, authorization, and accounting centrally, usually via a server. Uses UDP and encrypts only the password. The basis of 802.1X."
    },
    {
        "term":  "RAID (Redundant Array of Independent Disks, избыточный массив независимых дисков)",
        "letter":  "R",
        "ru":  "Технология объединения нескольких дисков для повышения надёжности и производительности. RAID не заменяет резервное копирование.",
        "en":  "Technology combining multiple disks for greater reliability and performance. RAID does not replace backups."
    },
    {
        "term":  "Ransomware (вымогатель)",
        "letter":  "R",
        "ru":  "Вредоносное ПО, шифрующее данные жертвы и требующее выкуп за расшифровку.",
        "en":  "Malicious software that encrypts victim data and demands a ransom for decryption."
    },
    {
        "term":  "RASP (Runtime Application Self-Protection, самозащита приложения во время выполнения)",
        "letter":  "R",
        "ru":  "Технология, встроенная в приложение, которая анализирует код при выполнении и блокирует атаки изнутри приложения.",
        "en":  "Technology built into an application that analyses code as it runs and blocks attacks from within the application."
    },
    {
        "term":  "RBAC (Role-Based Access Control, ролевой контроль доступа)",
        "letter":  "R",
        "ru":  "Модель, в которой права назначаются роли, а не человеку напрямую. Удобна при смене сотрудников: меняется роль, а не набор прав.",
        "en":  "A model where rights are assigned to a role rather than a person directly. Convenient when staff change: the role changes, not the set of rights."
    },
    {
        "term":  "Recycle Bin (корзина)",
        "letter":  "R",
        "ru":  "Папка, куда Windows помещает удалённые файлы. Их можно восстановить. После очистки корзины файлы удаляются безвозвратно.",
        "en":  "The folder where Windows places deleted files. They can be restored. Once the bin is emptied, files are permanently deleted."
    },
    {
        "term":  "Registry hive (улей реестра)",
        "letter":  "R",
        "ru":  "Верхний уровень реестра: `HKCU`, `HKU`, `HKCR`, `HKLM`, `HKCC`. Новые hives создавать нельзя.",
        "en":  "A top level of the registry: `HKCU`, `HKU`, `HKCR`, `HKLM`, `HKCC`. New hives cannot be created."
    },
    {
        "term":  "Registry key (ключ реестра)",
        "letter":  "R",
        "ru":  "Элемент реестра, содержащий подключи или значения. Вложенность может достигать 512 уровней.",
        "en":  "A registry element containing subkeys or values, nested up to 512 levels deep."
    },
    {
        "term":  "Registry (реестр)",
        "letter":  "R",
        "ru":  "Иерархическая база данных Windows, хранящая всю информацию об оборудовании, приложениях, пользователях и настройках. Критична для безопасности: вредоносное ПО добавляет туда ключи автозагрузки.",
        "en":  "The Windows hierarchical database holding all information about hardware, applications, users, and settings. Critical for security: malware adds autostart keys there."
    },
    {
        "term":  "Rogue AP (несанкционированная точка доступа)",
        "letter":  "R",
        "ru":  "Точка доступа, установленная в корпоративной сети без разрешения. Часто используется для создания MitM или обхода аутентификации.",
        "en":  "An access point installed on a corporate network without authorization, often used to create MitM attacks or bypass authentication."
    },
    {
        "term":  "Rootkit (руткит)",
        "letter":  "R",
        "ru":  "Набор утилит, модифицирующих ядро или системные файлы, чтобы скрыть присутствие злоумышленника и дать ему полный контроль над системой.",
        "en":  "A set of tools that modify the kernel or system files to hide an attacker\u0027s presence and give them full control of the system."
    },
    {
        "term":  "root (суперпользователь Linux)",
        "letter":  "R",
        "ru":  "Административный пользователь Linux с абсолютными правами. Единственный, кто может переопределить права доступа к файлу. Учётные данные root должны быть защищены сильным паролем.",
        "en":  "The Linux administrator user with absolute power, the only account able to override file permissions. Root credentials must be protected with a strong password."
    },
    {
        "term":  "Router (маршрутизатор)",
        "letter":  "R",
        "ru":  "Устройство 3-го уровня, пересылающее пакеты между сетями на основе IP-адресов.",
        "en":  "A Layer 3 device that forwards packets between networks based on IP addresses."
    },
    {
        "term":  "RTOS (Real-Time Operating System, операционная система реального времени)",
        "letter":  "R",
        "ru":  "Компактная операционная система с приоритетным планировщиком, гарантирующая задержки в пределах заданных микросекунд. Используется в устройствах IoT, медицинских приборах и автомобилях.",
        "en":  "A compact operating system with a priority scheduler guaranteeing latency within specified microseconds. Used in IoT devices, medical equipment, and cars."
    },
    {
        "term":  "Run / RunOnce (записи автозагрузки)",
        "letter":  "R",
        "ru":  "Ключи реестра в `HKLM` и `HKCU`, задающие программы, запускаемые при входе пользователя. `Run` работает каждый раз, `RunOnce` — один раз. Основное место автозапуска вредоносного кода.",
        "en":  "Registry keys in `HKLM` and `HKCU` defining programs started on user logon. `Run` executes every time, `RunOnce` only once. The main autostart location for malicious code."
    },
    {
        "term":  "rwx (права Linux)",
        "letter":  "R",
        "ru":  "Три базовых права: **r**ead, **w**rite, **eXecute**. Записываются триадой для каждого из трёх уровней: владелец, группа, все остальные. В восьмеричном виде r=4, w=2, x=1.",
        "en":  "The three basic rights, written as a triad for each of three levels: owner, group, others. In octal, r=4, w=2, x=1."
    },
    {
        "term":  "S/MIME",
        "letter":  "S",
        "ru":  "Протокол шифрования и цифровой подписи электронной почты с использованием сертификатов X.509.",
        "en":  "A protocol for email encryption and digital signing using X.509 certificates."
    },
    {
        "term":  "Salting (соление хеша)",
        "letter":  "S",
        "ru":  "Добавление случайного уникального значения к паролю перед хешированием. Одинаковые пароли дают разные хеши, что затрудняет радужные таблицы.",
        "en":  "Adding a random unique value to a password before hashing. Identical passwords produce different hashes, defeating rainbow tables."
    },
    {
        "term":  "SCADA (Supervisory Control And Data Acquisition, диспетчерский контроль и сбор данных)",
        "letter":  "S",
        "ru":  "Система управления промышленными процессами: собирает данные с датчиков и управляет оборудованием. Изначально изолированная, но затем подключённая к корпоративным сетям, что стало причиной атак типа Stuxnet.",
        "en":  "An industrial process control system that collects sensor data and controls equipment. Originally isolated, but later connected to corporate networks, which enabled attacks such as Stuxnet."
    },
    {
        "term":  "Secure boot (безопасная загрузка)",
        "letter":  "S",
        "ru":  "Механизм UEFI, проверяющий цифровые подписи компонентов до их запуска. Помогает защититься от руткитов и загрузки неподписанного кода.",
        "en":  "A UEFI mechanism verifying digital signatures of components before running them, helping defend against rootkits and unsigned code."
    },
    {
        "term":  "Secure wipe (безопасная очистка)",
        "letter":  "S",
        "ru":  "Многократная перезапись всего диска для гарантированного удаления данных. Обычное форматирование не стирает всё, поэтому данные можно восстановить.",
        "en":  "Overwriting an entire drive multiple times to guarantee data removal. Normal formatting does not erase everything, so data can be recovered."
    },
    {
        "term":  "Security descriptor (дескриптор безопасности)",
        "letter":  "S",
        "ru":  "Структура в NTFS, содержащая владельца файла и права доступа вплоть до уровня отдельного файла. Основа контроля доступа в Windows.",
        "en":  "An NTFS structure holding file ownership and access permissions down to the individual file level. The basis of access control in Windows."
    },
    {
        "term":  "Security event ID (идентификатор события безопасности)",
        "letter":  "S",
        "ru":  "Номер, обозначающий тип события безопасности. Примеры: 4624 — успешный вход, 4625 — неудачный вход, 4720 — создана учётная запись, 1102 — очищен журнал безопасности.",
        "en":  "A number identifying the type of a security event, such as 4624 logon success, 4625 logon failure, 4720 account created, and 1102 security log cleared."
    },
    {
        "term":  "Security Onion",
        "letter":  "S",
        "ru":  "Набор инструментов с открытым исходным кодом, работающих вместе для анализа сетевой безопасности. Включает Sguil, Snort и Zeek. Распространяется как дистрибутив Linux.",
        "en":  "An open source suite of tools working together for network security analysis, including Sguil, Snort, and Zeek, distributed as a Linux distribution."
    },
    {
        "term":  "Security policy (политика безопасности)",
        "letter":  "S",
        "ru":  "Набор целей и правил, обеспечивающих безопасность сети, данных и систем организации. Постоянно развивается вместе с технологиями и требованиями.",
        "en":  "A set of objectives and rules ensuring the security of a network, data, and systems, evolving with technology and requirements."
    },
    {
        "term":  "Service pack (пакет обновлений)",
        "letter":  "S",
        "ru":  "Сводное обновление, объединяющее несколько патчей и улучшений в одно комплексное приложение. Пример из курса: WannaCry был значительно менее разрушителен, если бы пользователи обновились.",
        "en":  "A cumulative update combining several patches and upgrades into one comprehensive application."
    },
    {
        "term":  "Service (служба Windows)",
        "letter":  "S",
        "ru":  "Программа, работающая в фоне для поддержки ОС и приложений. Может запускаться автоматически, вручную, а также останавливаться, перезапускаться или отключаться.",
        "en":  "A program running in the background to support the OS and applications. It can start automatically or manually, and can be stopped, restarted, or disabled."
    },
    {
        "term":  "Sguil",
        "letter":  "S",
        "ru":  "Консоль аналитика кибербезопасности с открытым исходным кодом, входящая в состав Security Onion. Показывает события безопасности в реальном времени, сведения об агентах и данные пакетов.",
        "en":  "An open source cybersecurity analyst console included in Security Onion, showing real-time security events, agent status, and packet data."
    },
    {
        "term":  "Shell (оболочка)",
        "letter":  "S",
        "ru":  "Программа, читающая команды пользователя и передающая их ядру. В Linux основная оболочка — bash. Термины shell, console, terminal часто используются взаимозаменяемо.",
        "en":  "The program reading user commands and passing them to the kernel. The main Linux shell is bash. The terms shell, console, and terminal are often used interchangeably."
    },
    {
        "term":  "SIEM (Security Information and Event Management, управление информацией о безопасности и событиях)",
        "letter":  "S",
        "ru":  "Система, централизующая сбор логов безопасности из разных источников, коррелирующая события и выявляющая подозрительные закономерности для обнаружения атак.",
        "en":  "A system that centralizes security log collection from many sources, correlates events, and detects suspicious patterns to identify attacks."
    },
    {
        "term":  "SIGKILL / SIGTERM (сигналы)",
        "letter":  "S",
        "ru":  "Сигналы завершения процесса в Linux. `SIGTERM` (15) — корректное завершение с возможностью очистки, `SIGKILL` (9) — немедленное безвозвратное.",
        "en":  "Linux process termination signals. `SIGTERM` (15) is a graceful exit allowing cleanup, while `SIGKILL` (9) is immediate and unconditional."
    },
    {
        "term":  "Single Sign-On (SSO, единый вход)",
        "letter":  "S",
        "ru":  "Система, где пользователь аутентифицируется один раз и получает доступ ко всем подключённым сервисам без повторного ввода пароля.",
        "en":  "A system where a user authenticates once and gains access to all connected services without re-entering a password."
    },
    {
        "term":  "SMiShing (SMS phishing)",
        "letter":  "S",
        "ru":  "Фишинг, распространяемый через SMS-сообщения.",
        "en":  "Phishing delivered through SMS messages."
    },
    {
        "term":  "SMSS (Session Manager Subsystem, подсистема диспетчера сеансов)",
        "letter":  "S",
        "ru":  "Компонент Windows, который после загрузки ядра читает реестр, создаёт пользовательскую среду, запускает Winlogon и готовит рабочий стол каждого вошедшего пользователя.",
        "en":  "The Windows component that reads the registry after the kernel loads, creates the user environment, starts Winlogon, and prepares each user\u0027s desktop on logon."
    },
    {
        "term":  "SMTP (Simple Mail Transfer Protocol)",
        "letter":  "S",
        "ru":  "Протокол отправки и передачи электронной почты между серверами.",
        "en":  "The protocol for sending and relaying email between servers."
    },
    {
        "term":  "Sniffing (сниффинг, перехват трафика)",
        "letter":  "S",
        "ru":  "Пассивный перехват сетевого трафика (например, с помощью анализатора пакетов или Wireshark).",
        "en":  "Passive interception of network traffic, for example with a packet analyzer or Wireshark."
    },
    {
        "term":  "snort.conf",
        "letter":  "S",
        "ru":  "Конфигурационный файл Snort, где задаются `ipvar HOME_NET` и `ipvar EXTERNAL_NET`. Если HOME_NET задан как `any`, Snort не проверяет исходящий трафик.",
        "en":  "The Snort configuration file defining `ipvar HOME_NET` and `ipvar EXTERNAL_NET`. If HOME_NET is set to `any`, Snort does not monitor outbound traffic."
    },
    {
        "term":  "Social engineering (социальная инженерия)",
        "letter":  "S",
        "ru":  "Использование психологических приёмов для побуждения человека совершить действия, которые он не совершил бы без обмана.",
        "en":  "Using psychological techniques to manipulate people into performing actions they would not otherwise take."
    },
    {
        "term":  "SOC (Security Operations Center, центр операций безопасности)",
        "letter":  "S",
        "ru":  "Подразделение, постоянно отслеживающее безопасность: собирает логи, коррелирует события, реагирует на инциденты. Linux — стандартная платформа для SOC по причинам из 8.1.2.",
        "en":  "A unit that continuously monitors security by collecting logs, correlating events, and responding to incidents. Linux is the standard platform for a SOC for the reasons in 8.1.2."
    },
    {
        "term":  "SOHO (Small Office/Home Office)",
        "letter":  "S",
        "ru":  "Устройства и сетевые решения для малых офисов и домашних пользователей.",
        "en":  "Devices and network solutions for small offices and home users."
    },
    {
        "term":  "Spam (спам)",
        "letter":  "S",
        "ru":  "Массовая нежелательная корреспонция, рассылаемая без согласия получателя.",
        "en":  "Mass unsolicited correspondence sent without the recipient\u0027s consent."
    },
    {
        "term":  "Spear phishing (спир-фишинг)",
        "letter":  "S",
        "ru":  "Целенаправленная фишинговая атака, адаптированная под конкретного человека или организацию.",
        "en":  "A targeted phishing attack customized for a specific person or organization."
    },
    {
        "term":  "SQL injection (SQL-инъекция)",
        "letter":  "S",
        "ru":  "Внедрение вредоносного SQL-кода в поле ввода, чтобы получить доступ к базе данных: обойти аутентификацию, прочитать или изменить чужие данные.",
        "en":  "Inserting malicious SQL into an input field to access the database: bypass authentication, read or modify other people\u0027s data."
    },
    {
        "term":  "SRTP (Secure Real-time Transport Protocol, безопасный протокол реального времени)",
        "letter":  "S",
        "ru":  "Расширение RTP, добавляющее шифрование и аутентификацию к голосовым и видеопотокам VoIP.",
        "en":  "An RTP extension adding encryption and authentication to VoIP voice and video streams."
    },
    {
        "term":  "SSH (Secure Shell)",
        "letter":  "S",
        "ru":  "Протокол удалённого доступа с шифрованием, заменяющий небезопасный Telnet.",
        "en":  "An encrypted remote access protocol that replaces insecure Telnet."
    },
    {
        "term":  "SSL/TLS (Secure Sockets Layer / Transport Layer Security)",
        "letter":  "S",
        "ru":  "Протоколы шифрования для защиты данных при передаче по сети. Основа HTTPS.",
        "en":  "Encryption protocols that protect data in transit over a network. The basis of HTTPS."
    },
    {
        "term":  "Steganography (стеганография)",
        "letter":  "S",
        "ru":  "Сокрытие информации внутри другого файла (например, данных в изображении).",
        "en":  "Hiding information inside another file, such as data within an image."
    },
    {
        "term":  "sudo",
        "letter":  "S",
        "ru":  "Команда выполнения программы с привилегиями суперпользователя. Сокращение от «superuser do». Запрашивает пароль root и заносит запись в журнал.",
        "en":  "The command running a program with superuser privileges, short for \"superuser do\". It prompts for the root password and logs the action."
    },
    {
        "term":  "SUID",
        "letter":  "S",
        "ru":  "Специальное право, при котором программа запускается с правами владельца файла, а не вызвавшего пользователя. Программа с SUID, принадлежащая root, даёт временные права root — классический вектор локального повышения привилегий.",
        "en":  "A special permission where a program runs with the permissions of the file\u0027s owner rather than the invoking user. A SUID program owned by root grants temporary root privileges, a classic local privilege escalation vector."
    },
    {
        "term":  "Switch (коммутатор, свитч)",
        "letter":  "S",
        "ru":  "Устройство 2-го уровня, которое изучает MAC-адреса и пересылает кадры только в нужный порт, формируя отдельный домен коллизий на каждый порт.",
        "en":  "A Layer 2 device that learns MAC addresses and forwards frames only to the correct port, creating a separate collision domain per port."
    },
    {
        "term":  "Symlink / Symbolic link (символическая ссылка)",
        "letter":  "S",
        "ru":  "Файл, указывающий на путь другого файла. Создаётся `ln -s`. В отличие от жёсткой ссылки, может пересекать файловые системы, ссылаться на директории и показывает исходный путь в `ls -l` знаком `-\u003e`.",
        "en":  "A file pointing to the path of another file, created with `ln -s`. Unlike a hard link it can cross file systems, reference directories, and shows the original path in `ls -l` with `-\u003e`."
    },
    {
        "term":  "SYN flood",
        "letter":  "S",
        "ru":  "DoS-атака, использующая полуоткрытые соединения, чтобы переполнить очередь TCP сервера.",
        "en":  "A DoS attack that uses half-open connections to overflow a server\u0027s TCP queue."
    },
    {
        "term":  "Syslog (системный журнал)",
        "letter":  "S",
        "ru":  "Стандартный протокол передачи системных сообщений от сетевых устройств к серверу сбора логов для мониторинга и устранения неполадок.",
        "en":  "A standard protocol for sending system messages from network devices to a log server for monitoring and troubleshooting."
    },
    {
        "term":  "TACACS+ (протокол TACACS+)",
        "letter":  "T",
        "ru":  "Протокол AAA, разработанный Cisco. Разделяет аутентификацию, авторизацию и учёт по разным процессам, обычно на устройство и сервер. Использует TCP.",
        "en":  "An AAA protocol developed by Cisco. Separates authentication, authorization, and accounting into different processes, typically to a device and a server. Uses TCP."
    },
    {
        "term":  "Tailgating (проход за спиной)",
        "letter":  "T",
        "ru":  "Физическая атака, при которой неавторизованный человек проходит через контролируемую зону вместе с авторизованным лицом или идёт следом за ним через оставленную дверь, не проходя проверку.",
        "en":  "A physical attack where an unauthorised person enters a controlled area alongside an authorised person, or follows them through a held door, bypassing the check."
    },
    {
        "term":  "Task Bar (панель задач)",
        "letter":  "T",
        "ru":  "Панель внизу окна Windows с тремя областями: Start Menu и поиск слева, значки быстрого запуска в центре, область уведомлений справа.",
        "en":  "The bar at the bottom of the Windows window with three areas: Start Menu and search on the left, quick launch icons in the center, and the notification area on the right."
    },
    {
        "term":  "Task Manager (диспетчер задач)",
        "letter":  "T",
        "ru":  "Встроенный инструмент Windows для просмотра и управления процессами, потоками и производительностью системы.",
        "en":  "The built-in Windows tool for viewing and managing processes, threads, and system performance."
    },
    {
        "term":  "Thread (поток)",
        "letter":  "T",
        "ru":  "Часть процесса, которая может выполняться независимо. Все потоки процесса находятся в его общем адресном пространстве и не могут обращаться к памяти других процессов.",
        "en":  "A part of a process that can execute independently. All threads of a process share its address space and cannot access another process\u0027s memory."
    },
    {
        "term":  "Threat actor (участник атаки, злоумышленник)",
        "letter":  "T",
        "ru":  "Лицо или организация, выполняющие атаку.",
        "en":  "An individual or group performing an attack."
    },
    {
        "term":  "TLP (Traffic Light Protocol)",
        "letter":  "T",
        "ru":  "Система классификации информации по уровню секретности: белый (можно всем), зелёный (внутренние), жёлтый (ограниченный доступ), красный (строго ограниченный).",
        "en":  "A system for classifying information by sensitivity: white (everyone), green (internal), amber (need-to-know), red (strictly need-to-know)."
    },
    {
        "term":  "Trojan horse (троянский конь)",
        "letter":  "T",
        "ru":  "Вредоносное ПО, маскирующееся под легитимную программу, чтобы побудить жертву установить его.",
        "en":  "Malicious software disguised as a legitimate program to persuade a victim to install it."
    },
    {
        "term":  "TTL (Time to Live, время жизни)",
        "letter":  "T",
        "ru":  "Поле в заголовке IP, уменьшаемое на 1 каждым маршрутизатором. При достижении 0 пакет отбрасывается, предотвращая бесконечное блуждание в сети.",
        "en":  "A field in the IP header decreased by 1 at every router. When it reaches 0 the packet is dropped, preventing endless routing loops."
    },
    {
        "term":  "UAC (User Account Control, контроль учётных записей)",
        "letter":  "U",
        "ru":  "Механизм Windows, спрашивающий разрешение перед изменением системных настроек или запуском программы с правами администратора.",
        "en":  "A Windows mechanism that asks for permission before changing system settings or running a program with administrator rights."
    },
    {
        "term":  "UDP (User Datagram Protocol)",
        "letter":  "U",
        "ru":  "Протокол транспортного уровня без гарантий доставки и без установления соединения. Меньше накладных расходов, чем у TCP, подходит для потокового контента (VoIP, видео).",
        "en":  "A transport layer protocol with no delivery guarantee and no connection setup. Lower overhead than TCP, suitable for streaming content (VoIP, video)."
    },
    {
        "term":  "UEFI (Unified Extensible Firmware Interface, единый расширяемый интерфейс прошивки)",
        "letter":  "U",
        "ru":  "Современная прошивка, имеющая полный контроль над процессом загрузки. Загружает файлы `.efi` из раздела ESP и сразу переходит в защищённый режим.",
        "en":  "Modern firmware with full visibility into the boot process. It loads `.efi` files from the ESP partition and goes straight into protected mode."
    },
    {
        "term":  "Untrusted / Trusted (недоверенная / доверенная зона)",
        "letter":  "U",
        "ru":  "Сегменты сети с разным уровнем доверия. DMZ располагается между ними.",
        "en":  "Network segments with different trust levels. A DMZ sits between them."
    },
    {
        "term":  "UPS (Uninterruptible Power Supply, источник бесперебойного питания)",
        "letter":  "U",
        "ru":  "Устройство, питающее оборудование при отключении электричества, давая время для корректного завершения работы и выключения.",
        "en":  "A device that powers equipment during an outage, giving time for a graceful shutdown."
    },
    {
        "term":  "User Mode Drivers (драйверы пользовательского режима)",
        "letter":  "U",
        "ru":  "Драйверы, работающие в пользовательском режиме. В отличие от драйверов ядра изолированы и не могут уронить всю систему.",
        "en":  "Drivers that run in user mode. Unlike kernel drivers, they are isolated and cannot crash the whole system."
    },
    {
        "term":  "User Mode (пользовательский режим)",
        "letter":  "U",
        "ru":  "Режим работы процессора для обычных приложений. Нет прямого доступа к оборудованию и памяти ядра. Сбой затрагивает только приложение и восстановим.",
        "en":  "The CPU mode for ordinary applications, with no direct access to hardware or kernel memory. A crash affects only the application and is recoverable."
    },
    {
        "term":  "Virus (вирус)",
        "letter":  "V",
        "ru":  "Вредоносная программа, которая прикрепляется к файлу и распространяется при запуске этого файла.",
        "en":  "Malicious code that attaches itself to a file and spreads when that file is executed."
    },
    {
        "term":  "VLAN (Virtual Local Area Network, виртуальная локальная сеть)",
        "letter":  "V",
        "ru":  "Логическое разделение физической сети на изолированные сегменты с собственными правилами доступа. Тегирование в сети — стандарт 802.1Q.",
        "en":  "A logical division of a physical network into isolated segments with their own access rules. VLAN tagging is standard 802.1Q."
    },
    {
        "term":  "VPN (Virtual Private Network, виртуальная частная сеть)",
        "letter":  "V",
        "ru":  "Зашифрованный туннель через публичную сеть, обеспечивающий удалённый безопасный доступ.",
        "en":  "An encrypted tunnel over a public network that provides secure remote access."
    },
    {
        "term":  "Vulnerability (уязвимость)",
        "letter":  "V",
        "ru":  "Слабость в системе, которую можно использовать для нарушения её безопасности.",
        "en":  "A weakness in a system that can be used to compromise its security."
    },
    {
        "term":  "WAF (Web Application Firewall, межсетевой экран уровня приложений)",
        "letter":  "W",
        "ru":  "Устройство или сервис, анализирующий HTTP/HTTPS-трафик к веб-приложению и блокирующий типовые атаки (SQL-инъекции, XSS) до того, как запрос достигнет приложения.",
        "en":  "A device or service that analyses HTTP/HTTPS traffic to a web application and blocks common web attacks such as SQL injection and XSS before the request reaches the application."
    },
    {
        "term":  "War dialing (автодозвон)",
        "letter":  "W",
        "ru":  "Массовый обзвон телефонных номеров для выявления модемов и уязвимых систем.",
        "en":  "Massively dialing phone numbers to find modems and vulnerable systems."
    },
    {
        "term":  "WEP (Wired Equivalent Privacy)",
        "letter":  "W",
        "ru":  "Устаревший и небезопасный протокол безопасности Wi-Fi. Взламывается за минуты.",
        "en":  "A legacy and insecure Wi-Fi security protocol. It can be cracked in minutes."
    },
    {
        "term":  "Whaling (охота на кита)",
        "letter":  "W",
        "ru":  "Фишинг, нацеленный на топ-менеджеров (CEO, CFO).",
        "en":  "Phishing aimed at top executives such as CEOs and CFOs."
    },
    {
        "term":  "Windows Defender Firewall (брандмауэр Защитника Windows)",
        "letter":  "W",
        "ru":  "Встроенный брандмауэр, избирательно запрещающий трафик по портам. Restrictive политика запрещает всё неразрешённое; permissive разрешает всё незапрещённое.",
        "en":  "The built-in firewall that selectively denies traffic by port. A restrictive policy denies everything not permitted; a permissive policy allows everything not denied."
    },
    {
        "term":  "Windows Defender",
        "letter":  "W",
        "ru":  "Встроенная в Windows защита от вирусов и шпионского ПО, включённая по умолчанию и работающая в реальном времени. Обеспечивает защиту от вирусов, рекламного ПО, фишинга и шпионского ПО.",
        "en":  "The built-in Windows antivirus and antispyware protection, on by default and working in real time, covering viruses, adware, phishing, and spyware."
    },
    {
        "term":  "Windows Event Viewer (просмотр событий)",
        "letter":  "W",
        "ru":  "Утилита Windows, ведущая журналы событий приложений, безопасности и системы. Каждое событие имеет уровень, дату, время, источник и ID.",
        "en":  "The Windows utility logging application, security, and system events, each with a level, date, time, source, and ID."
    },
    {
        "term":  "Windows Local Security Policy (локальная политика безопасности Windows)",
        "letter":  "W",
        "ru":  "Оснастка для настройки правил безопасности автономного компьютера: политика паролей, блокировка учётных записей, права пользователей, AppLocker. Политику можно экспортировать в `.inf` для применения на других машинах.",
        "en":  "The applet for configuring security rules on a stand-alone computer: password policy, account lockout, user rights, and AppLocker. The policy can be exported to `.inf` for use on other machines."
    },
    {
        "term":  "Windows Resource Monitor (монитор ресурсов)",
        "letter":  "W",
        "ru":  "Детальный инструмент Windows для анализа использования ресурсов. Пять вкладок: Overview, CPU, Memory, Disk, Network. Используется для поиска причины неисправностей.",
        "en":  "The detailed Windows tool for resource analysis with five tabs: Overview, CPU, Memory, Disk, and Network, used to locate the cause of problems."
    },
    {
        "term":  "Windows Task Manager (диспетчер задач)",
        "letter":  "W",
        "ru":  "Встроенный инструмент, показывающий приложения, процессы, службы, автозагрузку и производительность. Позволяет завершить подозрительный процесс по PID.",
        "en":  "The built-in tool showing applications, processes, services, startup items, and performance, allowing a suspicious process to be ended by PID."
    },
    {
        "term":  "Windows Update (центр обновления Windows)",
        "letter":  "W",
        "ru":  "Служба Windows, проверяющая сайт обновлений и устанавливающая обновления безопасности, критические обновления и пакеты. Есть настройки Active hours, Restart options и Advanced options.",
        "en":  "The Windows service checking the update site and installing security, critical, and service pack updates, with Active hours, Restart options, and Advanced options."
    },
    {
        "term":  "Wireshark",
        "letter":  "W",
        "ru":  "Графический анализатор сетевых пакетов для захвата и инспекции трафика в реальном времени.",
        "en":  "A graphical network packet analyzer used to capture and inspect traffic in real time."
    },
    {
        "term":  "WMI (Windows Management Instrumentation, инструментарий управления Windows)",
        "letter":  "W",
        "ru":  "Инфраструктура Windows для получения сведений об оборудовании, ПО и состоянии системы удалённо. Используется администраторами и инструментами Sysinternals.",
        "en":  "The Windows infrastructure for obtaining information about hardware, software, and system state remotely. Used by administrators and Sysinternals tools."
    },
    {
        "term":  "Worm (червь)",
        "letter":  "W",
        "ru":  "Вредоносная программа, которая самостоятельно распространяется по сети без участия пользователя.",
        "en":  "Malicious software that spreads across a network on its own without user action."
    },
    {
        "term":  "WPA / WPA2 / WPA3 (Wi-Fi Protected Access)",
        "letter":  "W",
        "ru":  "Протоколы безопасности Wi-Fi. WPA2 использует AES-CCMP (устойчив к подбору), WPA3 добавляет SAE и шифрование 192-бит для критичных систем.",
        "en":  "Wi-Fi security protocols. WPA2 uses AES-CCMP (resistant to cracking), WPA3 adds SAE and 192-bit encryption for critical systems."
    },
    {
        "term":  "XSS (Cross-Site Scripting, межсайтовый скриптинг)",
        "letter":  "X",
        "ru":  "Атака, при которой злоумышленник внедряет вредоносный JavaScript-код в веб-страницу, исполняющийся в браузере жертвы.",
        "en":  "An attack where malicious JavaScript is injected into a web page and executes in the victim\u0027s browser."
    },
    {
        "term":  "Zero Trust (нулевое доверие)",
        "letter":  "Z",
        "ru":  "Модель, в которой ни пользователь, ни устройство, ни сама сеть не считаются доверенными по умолчанию. Каждый запрос проверяется отдельно.",
        "en":  "A model in which no user, device, or the network itself is trusted by default. Every request is verified individually."
    },
    {
        "term":  "Zero-day (нулевой день)",
        "letter":  "Z",
        "ru":  "Эксплойт, использующий уязвимость, о которой разработчик ещё не знает, поэтому патча не существует.",
        "en":  "An exploit using a vulnerability the developer is unaware of, so no patch exists yet."
    },
    {
        "term":  "Zigbee (протокол Zigbee)",
        "letter":  "Z",
        "ru":  "Набор низкоскоростных беспроводных протоколов для персональных сетей (WPAN), используемых в умных домах и датчиках с малым энергопотреблением.",
        "en":  "A set of low-speed wireless protocols for personal area networks (WPANs), used in smart homes and low-power sensors."
    },
    {
        "term":  "Zombie (зомби)",
        "letter":  "Z",
        "ru":  "Заражённое устройство в ботнете, выполняющее команды оператора, часто без вести владельца.",
        "en":  "An infected device in a botnet that executes operator commands, often without the owner\u0027s knowledge."
    }
];
