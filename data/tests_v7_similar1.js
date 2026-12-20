(function () {
  'use strict';
  window.CSF_TESTS = window.CSF_TESTS || [];
  window.CSF_TESTS.push({
    id: 'v7',
    code: 'V7',
    titleEn: 'Variant 7 — 2026 Exam Style Mock A (50 Questions)',
    titleRu: 'Вариант 7 — Пробный экзамен в стиле 2026 A (50 вопросов)',
    descEn: '50 scenario-based and case-study questions modeled on the photographed 2026 KBTU final exam paper: attacks, authentication, cryptography/PKI, access control, vulnerability prioritization, and risk governance.',
    descRu: '50 ситуационных и кейсовых вопросов в стиле реального экзамена КБТУ 2026: атаки, аутентификация, криптография/PKI, контроль доступа, приоритизация уязвимостей и управление рисками.',
    sections: ['All', 'Attacks & Auth', 'Crypto & PKI', 'Access, Risk & Governance'],
    questions: [
      {
        num: 1,
        section: 'Attacks & Auth',
        topicRef: 'm04',
        qEn: 'An authentication log shows one failed sign-in attempt against 400 different employee accounts every 30 minutes using the same seasonal word, avoiding account lockouts. Which attack is occurring?',
        qRu: 'Журнал аутентификации фиксирует по одной неудачной попытке входа для 400 разных учётных записей каждые 30 минут с одним и тем же сезонным словом, не вызывая блокировок. Какая это атака?',
        options: [
          'Credential stuffing using leaked email-password pairs',
          'Online dictionary attack focused on one administrator account',
          'Password spraying across many accounts to evade lockout thresholds',
          'Offline hash cracking against a captured directory database'
        ],
        optionsRu: [
          'Подстановка учётных данных из утёкших пар логин-пароль',
          'Онлайн-атака по словарю на одну учётную запись администратора',
          'Распыление пароля по множеству аккаунтов для обхода порога блокировки',
          'Офлайн-подбор хешей по перехваченной базе каталога'
        ],
        answer: 2,
        expEn: 'Password spraying tests a few common passwords across numerous accounts slowly to stay below lockout limits.',
        expRu: 'Распыление паролей проверяет один популярный пароль на множестве аккаунтов с задержкой, чтобы не срабатывала блокировка.'
      },
      {
        num: 2,
        section: 'Attacks & Auth',
        topicRef: 'm13',
        qEn: 'A finance clerk enters a password and a valid TOTP code on a look-alike corporate portal, yet an attacker immediately accesses her cloud mailbox without triggering another MFA prompt. What best explains this?',
        qRu: 'Сотрудница бухгалтерии ввела пароль и верный код TOTP на поддельном корпоративном портале, после чего злоумышленник сразу вошёл в её облачную почту без повторного запроса MFA. Как это произошло?',
        options: [
          'An Adversary-in-the-Middle phishing proxy captured the authenticated session cookie',
          'The attacker decrypted the TOTP shared secret from the HTTP header',
          'The mail server downgraded the connection from HTTPS to plaintext SMTP',
          'The browser automatically uploaded the employee hardware key certificate'
        ],
        optionsRu: [
          'Фишинговый прокси Adversary-in-the-Middle перехватил cookie аутентифицированной сессии',
          'Злоумышленник расшифровал общий секрет TOTP из HTTP-заголовка',
          'Почтовый сервер понизил соединение с HTTPS до открытого SMTP',
          'Браузер автоматически выгрузил сертификат аппаратного ключа сотрудницы'
        ],
        answer: 0,
        expEn: 'AiTM phishing proxies relay login steps in real time and steal the resulting session cookie to bypass MFA.',
        expRu: 'Прокси AiTM в реальном времени передаёт данные входа и крадёт итоговую сессионную cookie для обхода MFA.'
      },
      {
        num: 3,
        section: 'Attacks & Auth',
        topicRef: 'm01',
        qEn: 'A vendor distributes a digitally signed software update that was secretly altered inside the vendor build pipeline before release, affecting thousands of customers. Which real-world compromise model does this illustrate?',
        qRu: 'Поставщик выпустил обновление с валидной цифровой подписью, но вредоносное изменение внедрили прямо в сборочном конвейере до релиза, затронув тысячи клиентов. Какую модель компрометации это иллюстрирует?',
        options: [
          'Unpatched zero-day flaw inside a home Wi-Fi router',
          'Direct SQL tampering through a public customer search bar',
          'Physical theft of a signed backup tape from a datacenter',
          'Upstream software supply chain compromise of a build system'
        ],
        optionsRu: [
          'Неустранённая уязвимость нулевого дня в домашнем Wi-Fi-роутере',
          'Прямое искажение SQL-запроса через публичную строку поиска',
          'Физическая кража подписанной резервной ленты из дата-центра',
          'Компрометация цепочки поставок ПО на уровне системы сборки'
        ],
        answer: 3,
        expEn: 'Build-pipeline compromises abuse trusted vendor signing so malicious updates arrive appearing legitimate, as seen in SolarWinds and XZ Utils.',
        expRu: 'Компрометация сборочного конвейера использует доверенную подпись поставщика, из-за чего вредоносное обновление выглядит легитимным.'
      },
      {
        num: 4,
        section: 'Attacks & Auth',
        topicRef: 'm04',
        qEn: 'A developer hurriedly installs a third-party dependency whose name differs by one transposed letter from a popular open-source library. What primary risk did the developer introduce?',
        qRu: 'Разработчик в спешке установил стороннюю библиотеку, название которой отличается одной переставленной буквой от популярного open-source пакета. Какой главный риск он создал?',
        options: [
          'Automatic downgrade of corporate TLS certificates to SSLv3',
          'Typosquatting supply chain execution of untrusted third-party code',
          'Loss of network routing redundancy between internal VLANs',
          'Immediate exhaustion of hardware TPM cryptographic slots'
        ],
        optionsRu: [
          'Автоматическое понижение корпоративных сертификатов TLS до SSLv3',
          'Тайпсквоттинг в цепочке поставок с запуском недоверенного кода',
          'Потеря резервирования маршрутизации между внутренними VLAN',
          'Мгновенное исчерпание слотов аппаратного модуля TPM'
        ],
        answer: 1,
        expEn: 'Typosquatted packages imitate well-known library names to slip malicious or untrusted code into projects during installation.',
        expRu: 'Тайпсквоттинг-пакеты имитируют имена известных библиотек, чтобы внедрить недоверенный код при установке зависимостей.'
      },
      {
        num: 5,
        section: 'Attacks & Auth',
        topicRef: 'lec10',
        qEn: 'A visitor lands on a web page displaying a fake browser-update verification box that asks them to open a system command dialog and paste pre-copied instructions to prove they are human. What defense strategy best counters this lure conceptually?',
        qRu: 'Пользователь открывает страницу с поддельным окном обновления браузера, где его просят открыть системный диалог запуска и вставить скопированные инструкции для «проверки». Какая мера защиты лучше всего противостоит такой приманке?',
        options: [
          'Disabling HTTPS inspection on the perimeter gateway',
          'Replacing local disk encryption with a shorter BIOS PIN',
          'Security awareness training plus restricting unauthorized script and command execution',
          'Hiding the corporate office Wi-Fi SSID from passive scans'
        ],
        optionsRu: [
          'Отключение проверки HTTPS на периметровом шлюзе',
          'Замена шифрования диска коротким PIN-кодом BIOS',
          'Обучение пользователей и ограничение несанкционированного запуска команд и скриптов',
          'Скрытие SSID корпоративной Wi-Fi-сети от пассивного сканирования'
        ],
        answer: 2,
        expEn: 'ClickFix-style lures rely on tricking users into running attacker instructions themselves, so user awareness and execution controls blunt them.',
        expRu: 'Приманки типа ClickFix заставляют жертву самой запустить вредоносные инструкции, поэтому помогают осведомлённость и контроль запуска.'
      },
      {
        num: 6,
        section: 'Attacks & Auth',
        topicRef: 'm13',
        qEn: 'After an attacker floods an employee phone with repeated push approval prompts late at night, the security team enables MFA number matching. Why does this setting reduce push-fatigue risk?',
        qRu: 'После того как злоумышленник засыпал телефон сотрудника ночными push-запросами подтверждения, команда ИБ включила сопоставление чисел в MFA. Почему это снижает риск усталости от push-уведомлений?',
        options: [
          'The user must enter the specific code shown on the active sign-in screen before approving',
          'It replaces push alerts with an unencrypted SMS text message',
          'It allows the server to cache passwords permanently in plaintext',
          'It removes the need for a first authentication factor altogether'
        ],
        optionsRu: [
          'Пользователь обязан ввести конкретное число с экрана активного входа для подтверждения',
          'Оно заменяет push-уведомления на незашифрованные SMS-сообщения',
          'Оно позволяет серверу постоянно хранить пароли в открытом виде',
          'Оно полностью отменяет необходимость первого фактора аутентификации'
        ],
        answer: 0,
        expEn: 'Number matching prevents accidental blind approvals because the user can only approve a prompt whose displayed number they see.',
        expRu: 'Сопоставление чисел исключает слепое одобрение запроса, так как код нужно увидеть на экране своего входа.'
      },
      {
        num: 7,
        section: 'Attacks & Auth',
        topicRef: 'm13',
        qEn: 'A bank upgrades high-risk administrators from SMS and TOTP apps to FIDO2/WebAuthn hardware security keys. Which property makes FIDO2 significantly more resistant to look-alike phishing sites?',
        qRu: 'Банк переводит привилегированных администраторов с SMS и TOTP на аппаратные ключи FIDO2/WebAuthn. Какое свойство делает FIDO2 существенно устойчивее к фишинговым сайтам-двойникам?',
        options: [
          'The key generates 4-digit offline PINs printed on its casing',
          'It broadcasts the administrator password over Bluetooth Low Energy',
          'It disables TLS certificate validation for faster logins',
          'Cryptographic assertions are bound strictly to the legitimate origin domain'
        ],
        optionsRu: [
          'Ключ выдаёт 4-значные офлайн-PIN-коды, напечатанные на корпусе',
          'Он передаёт пароль администратора по Bluetooth Low Energy',
          'Он отключает проверку TLS-сертификата для ускорения входа',
          'Криптографическое подтверждение строго привязано к домену легитимного сайта'
        ],
        answer: 3,
        expEn: 'FIDO2/WebAuthn binds authentication signatures to the exact origin domain, so a credential refuses to authenticate on a fake site.',
        expRu: 'FIDO2/WebAuthn привязывает криптографическую подпись к точному домену сайта, поэтому вход на поддельной странице отклоняется.'
      },
      {
        num: 8,
        section: 'Attacks & Auth',
        topicRef: 'm04',
        qEn: 'While modernizing password policy to align with NIST SP 800-63B-4, which pair of controls should an organization prioritize over forced 30-day resets and strict symbol rules?',
        qRu: 'При обновлении парольной политики согласно NIST SP 800-63B-4, какую пару мер организации следует предпочесть частой смене паролей каждые 30 дней и жёстким требованиям к спецсимволам?',
        options: [
          'Blocking clipboard paste and requiring three uppercase digits',
          'Screening new passwords against breached-password lists and allowing password-manager paste',
          'Mandating a weekly rotation of identical seasonal passphrases',
          'Storing password hints in plaintext beside the login form'
        ],
        optionsRu: [
          'Запрет вставки из буфера обмена и требование трёх заглавных цифр',
          'Проверка паролей по базам утечек и разрешение вставки из менеджера паролей',
          'Еженедельная смена однотипных сезонных парольных фраз',
          'Хранение подсказок к паролю открытым текстом рядом с формой входа'
        ],
        answer: 1,
        expEn: 'NIST SP 800-63B-4 favors screening against known compromised passwords and permitting password managers via paste rather than burdensome rotation.',
        expRu: 'NIST SP 800-63B-4 рекомендует сверять пароли со списками утечек и не мешать работе менеджеров паролей.'
      },
      {
        num: 9,
        section: 'Attacks & Auth',
        topicRef: 'm13',
        qEn: 'A legacy customer portal requires a 6-digit PIN plus the answer to a memorized security question before granting access. How should an auditor classify this authentication design?',
        qRu: 'Устаревший клиентский портал требует ввести 6-значный PIN и ответить на секретный вопрос перед входом. Как аудитор должен классифицировать такую схему?',
        options: [
          'Single-factor authentication because both checks verify knowledge',
          'Strong three-factor authentication combining possession and inherence',
          'Hardware-bound passwordless authentication using public keys',
          'Dual-control authentication enforcing the two-person rule'
        ],
        optionsRu: [
          'Однофакторная аутентификация, так как обе проверки относятся к фактору знания',
          'Строгая трёхфакторная аутентификация с владением и биометрией',
          'Аппаратная беспарольная аутентификация на открытых ключах',
          'Двухконтрольная аутентификация по правилу двух лиц'
        ],
        answer: 0,
        expEn: 'True MFA requires at least two distinct factor categories; a PIN and a security question are both something you know.',
        expRu: 'Настоящая MFA требует минимум два разных класса факторов, а PIN и секретный вопрос оба относятся к знанию.'
      },
      {
        num: 10,
        section: 'Attacks & Auth',
        topicRef: 'm13',
        qEn: 'An HR team proposes storing raw fingerprint images in a central SQL table for office door access. Why do security architects strongly object to storing raw biometric samples?',
        qRu: 'Отдел кадров предлагает хранить исходные снимки отпечатков пальцев в центральной таблице БД для доступа в офис. Почему архитекторы ИБ возражают против хранения «сырой» биометрии?',
        options: [
          'Fingerprints expire automatically every 90 days like TLS certificates',
          'Biometric templates consume more CPU than RSA-4096 signing keys',
          'Biometrics cannot be revoked or reissued if leaked, so only protected templates should be stored',
          'Raw fingerprint images can always be decrypted using MD5 checksums'
        ],
        optionsRu: [
          'Отпечатки автоматически истекают каждые 90 дней, как TLS-сертификаты',
          'Биометрические шаблоны требуют больше CPU, чем ключи RSA-4096',
          'Биометрию нельзя отозвать и перевыпустить при утечке, поэтому хранить нужно лишь защищённые шаблоны',
          'Исходные снимки отпечатков всегда можно расшифровать с помощью MD5'
        ],
        answer: 2,
        expEn: 'Unlike passwords, compromised biometric traits cannot be changed, making protected non-reversible template storage essential.',
        expRu: 'В отличие от паролей, скомпрометированные биометрические признаки нельзя заменить, поэтому хранят лишь защищённые шаблоны.'
      },
      {
        num: 11,
        section: 'Attacks & Auth',
        topicRef: 'm04',
        qEn: 'After an employee installs a trojanized browser utility, the attacker accesses the employee active SaaS workspace from another country without ever knowing the account password. What did the infostealer most likely steal?',
        qRu: 'После установки поддельной утилиты для браузера злоумышленник вошёл в активную сессию сотрудника в SaaS-сервисе из другой страны, не зная пароля. Что вероятнее всего похитил инфостилер?',
        options: [
          'The workstation Ethernet MAC address',
          'The local BIOS boot-order configuration file',
          'The corporate public DNS zone file',
          'An active browser session cookie or authentication token'
        ],
        optionsRu: [
          'MAC-адрес сетевой карты рабочей станции',
          'Файл порядка загрузки локального BIOS',
          'Публичную DNS-зону корпоративного домена',
          'Активную сессионную cookie браузера или токен аутентификации'
        ],
        answer: 3,
        expEn: 'Infostealers frequently exfiltrate active session cookies so attackers can replay authenticated sessions without credentials.',
        expRu: 'Инфостилеры часто крадут активные сессионные cookie, позволяя злоумышленнику перехватить сессию без ввода пароля.'
      },
      {
        num: 12,
        section: 'Attacks & Auth',
        topicRef: 'm13',
        qEn: 'A customer phone suddenly loses cellular service, and minutes later their bank account resets its password via SMS one-time code. Which attack occurred?',
        qRu: 'Телефон клиента внезапно теряет сотовую связь, а через несколько минут в его банке сбрасывается пароль по одноразовому SMS-коду. Какая атака произошла?',
        options: [
          'ARP cache poisoning inside the home wireless router',
          'SIM swap via social engineering at the mobile carrier',
          'Rogue DHCP server hijacking inside the banking app',
          'Hardware fault inside the phone trusted execution enclave'
        ],
        optionsRu: [
          'Отравление ARP-кэша в домашнем беспроводном роутере',
          'Подмена SIM-карты (SIM swap) через социальную инженерию у оператора связи',
          'Захват трафика поддельным DHCP-сервером внутри банковского приложения',
          'Аппаратный сбой доверенной среды выполнения в телефоне'
        ],
        answer: 1,
        expEn: 'In a SIM swap, an attacker persuades a carrier to transfer the victim number to a new SIM, intercepting SMS reset codes.',
        expRu: 'При подмене SIM злоумышленник убеждает оператора перенести номер жертвы на свою карту, перехватывая SMS-коды.'
      },
      {
        num: 13,
        section: 'Attacks & Auth',
        topicRef: 'm07',
        qEn: 'A branch office still runs an edge router whose vendor stopped issuing firmware updates three years ago, yet the manager says it still routes packets reliably. Why is End-of-Life status a critical security risk?',
        qRu: 'В филиале продолжает работать пограничный маршрутизатор, для которого производитель прекратил выпуск прошивок три года назад, но руководитель доволен его стабильностью. Почему статус End-of-Life критически опасен?',
        options: [
          'Newly discovered vulnerabilities will never receive vendor security patches',
          'EoL hardware automatically broadcasts Wi-Fi passwords in plaintext',
          'Routing protocols stop functioning immediately after the support date',
          'EoL routers force all connected clients to drop below IPv4 addressing'
        ],
        optionsRu: [
          'Вновь обнаруженные уязвимости никогда не получат исправлений от производителя',
          'Устройства EoL автоматически транслируют пароли Wi-Fi открытым текстом',
          'Протоколы маршрутизации сразу перестают работать после окончания поддержки',
          'Маршрутизаторы EoL принудительно отключают IPv4 на всех клиентах'
        ],
        answer: 0,
        expEn: 'Once a product reaches End-of-Life, newly discovered flaws stay permanently unpatched, creating persistent exposure.',
        expRu: 'После окончания поддержки (EoL) новые уязвимости остаются неисправленными навсегда, создавая постоянную угрозу.'
      },
      {
        num: 14,
        section: 'Attacks & Auth',
        topicRef: 'm25',
        qEn: 'A software vendor publishes a security advisory and patch for a newly fixed flaw on Tuesday. Why do defenders face an acute N-day threat window on Wednesday?',
        qRu: 'Во вторник разработчик публикует бюллетень безопасности и патч для исправленной уязвимости. Почему уже в среду защитники сталкиваются с острой угрозой N-day?',
        options: [
          'Patches automatically delete local firewall policies after installation',
          'Vendor advisories invalidate all customer TLS certificates immediately',
          'Attackers analyze public patch notes quickly to target organizations that delay updating',
          'Antivirus engines disable detection rules for 72 hours after every patch'
        ],
        optionsRu: [
          'Патчи автоматически удаляют локальные правила межсетевого экрана',
          'Бюллетени поставщика мгновенно отзывают все клиентские TLS-сертификаты',
          'Злоумышленники быстро изучают сведения о патче и атакуют не обновившиеся системы',
          'Антивирусы отключают сигнатуры на 72 часа после выхода каждого патча'
        ],
        answer: 2,
        expEn: 'Public patch releases disclose where a flaw existed, letting attackers target lagging hosts before updates are deployed.',
        expRu: 'Публикация исправления раскрывает место проблемы, позволяя злоумышленникам атаковать организации, затягивающие обновление.'
      },
      {
        num: 15,
        section: 'Attacks & Auth',
        topicRef: 'm04',
        qEn: 'A standard student portal user changes the web page address path manually from a profile view to an administrative settings path and successfully edits global course settings. Which OWASP Top 10 category is violated?',
        qRu: 'Обычный пользователь учебного портала вручную меняет путь в адресной строке с профиля на административный раздел и успешно редактирует глобальные настройки. Какая категория OWASP Top 10 нарушена?',
        options: [
          'Cryptographic Failures',
          'Security Logging and Monitoring Failures',
          'Insecure Design of Physical Datacenters',
          'Broken Access Control'
        ],
        optionsRu: [
          'Криптографические сбои',
          'Сбои журналирования и мониторинга безопасности',
          'Небезопасное проектирование физических дата-центров',
          'Нарушение контроля доступа (Broken Access Control)'
        ],
        answer: 3,
        expEn: 'Forced browsing into administrative functions without server-side authorization checks is a classic Broken Access Control flaw.',
        expRu: 'Принудительный переход к административным функциям без серверной проверки прав — классический пример нарушения контроля доступа.'
      },
      {
        num: 16,
        section: 'Attacks & Auth',
        topicRef: 'm04',
        qEn: 'An internal reporting page concatenates raw user search text directly into a database query string without separating code from data. Which OWASP flaw and primary defensive fix apply?',
        qRu: 'Внутренняя страница отчётов напрямую склеивает пользовательский текст поиска со строкой запроса к базе данных без разделения кода и данных. Какая это уязвимость OWASP и как её исправить?',
        options: [
          'Security Misconfiguration — resolved by increasing RAM capacity',
          'Injection — resolved by parameterized queries and strict input handling',
          'Broken Authentication — resolved by changing the office Wi-Fi key',
          'Integrity Failure — resolved by renaming the database server'
        ],
        optionsRu: [
          'Небезопасная конфигурация — решается увеличением оперативной памяти',
          'Инъекция — решается параметризованными запросами и строгой обработкой ввода',
          'Сбой аутентификации — решается сменой ключа офисного Wi-Fi',
          'Нарушение целостности — решается переименованием сервера БД'
        ],
        answer: 1,
        expEn: 'Proper parameterization ensures untrusted input is always treated as data rather than executable query instructions.',
        expRu: 'Параметризация гарантирует, что ненадёжный ввод всегда воспринимается как данные, а не часть исполняемого запроса.'
      },
      {
        num: 17,
        section: 'Attacks & Auth',
        topicRef: 'm04',
        qEn: 'An e-commerce app has clean custom code, yet a software composition scan finds three abandoned third-party libraries carrying high-severity known flaws. Which OWASP risk category is this?',
        qRu: 'Собственный код интернет-магазина написан чисто, однако анализ состава ПО выявил три заброшенные сторонние библиотеки с известными опасными уязвимостями. Какая это категория риска OWASP?',
        options: [
          'Vulnerable and Outdated Components',
          'Server-Side Request Forgery',
          'Physical Perimeter Bypass',
          'Wireless Evil Twin Exposure'
        ],
        optionsRu: [
          'Уязвимые и устаревшие компоненты',
          'Подделка запросов на стороне сервера (SSRF)',
          'Обход физического периметра',
          'Воздействие беспроводного «злого двойника»'
        ],
        answer: 0,
        expEn: 'Keeping unsupported or unpatched third-party libraries exposes even well-written applications to known component vulnerabilities.',
        expRu: 'Использование неподдерживаемых сторонних библиотек подвергает даже аккуратно написанное приложение известным уязвимостям.'
      },
      {
        num: 18,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'Why does HTTPS/TLS combine asymmetric cryptography during the handshake with symmetric encryption for transferring web pages and files?',
        qRu: 'Почему HTTPS/TLS сочетает асимметричную криптографию во время рукопожатия с симметричным шифрованием для передачи веб-страниц и файлов?',
        options: [
          'Symmetric ciphers cannot run over TCP port 443',
          'Asymmetric ciphers do not require any mathematical keys',
          'Asymmetric algorithms handle secure key agreement while fast symmetric ciphers protect bulk data',
          'Combining two ciphers eliminates the need for certificate authorities'
        ],
        optionsRu: [
          'Симметричные шифры не могут работать поверх порта TCP 443',
          'Асимметричные шифры вообще не используют математические ключи',
          'Асимметричные алгоритмы безопасно согласуют ключ, а быстрые симметричные шифруют основной объём данных',
          'Сочетание двух шифров отменяет необходимость в центрах сертификации'
        ],
        answer: 2,
        expEn: 'Hybrid encryption pairs asymmetric key establishment with the high throughput of symmetric bulk ciphers.',
        expRu: 'Гибридное шифрование объединяет удобство асимметричного обмена ключами с высокой скоростью симметричного шифрования.'
      },
      {
        num: 19,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'A vendor signs a firmware file with its private key, and a router verifies the signature using the vendor public key. What does a successful verification prove?',
        qRu: 'Производитель подписывает файл прошивки своим закрытым ключом, а маршрутизатор проверяет подпись открытым ключом производителя. Что подтверждает успешная проверка?',
        options: [
          'The firmware file contents are hidden from anyone reading the download',
          'Integrity, authenticity, and non-repudiation of the firmware, though not confidentiality',
          'The router operating system contains zero software bugs',
          'Only one specific customer device can store the firmware file'
        ],
        optionsRu: [
          'Содержимое прошивки скрыто от всех, кто скачивает файл',
          'Целостность, подлинность и неотказуемость прошивки, но не конфиденциальность',
          'Операционная система маршрутизатора не содержит ошибок',
          'Хранить файл прошивки может только одно конкретное устройство клиента'
        ],
        answer: 1,
        expEn: 'Digital signatures validate origin and integrity without encrypting the message contents for secrecy.',
        expRu: 'Цифровая подпись подтверждает происхождение и целостность данных, но не скрывает их содержимое от чтения.'
      },
      {
        num: 20,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'A junior engineer proposes keeping an internal salary report secret by encrypting it with the CFO private key. Why does this fail to guarantee confidentiality?',
        qRu: 'Младший инженер предлагает скрыть отчёт о зарплатах, зашифровав его закрытым ключом финансового директора. Почему это не обеспечивает конфиденциальность?',
        options: [
          'Private keys can only protect files smaller than 128 bytes',
          'Symmetric encryption must always occur after hashing the filename',
          'Encrypting with a private key permanently destroys the plaintext',
          'Anyone holding the corresponding public key could verify or reverse the operation'
        ],
        optionsRu: [
          'Закрытые ключи защищают лишь файлы размером менее 128 байт',
          'Симметричное шифрование всегда должно выполняться после хеширования имени',
          'Шифрование закрытым ключом необратимо уничтожает исходный текст',
          'Любой, у кого есть соответствующий открытый ключ, сможет проверить или восстановить данные'
        ],
        answer: 3,
        expEn: 'Confidentiality requires encrypting with the recipient public key so only the recipient private key can decrypt it.',
        expRu: 'Для конфиденциальности шифруют открытым ключом получателя, чтобы расшифровать мог только владелец закрытого ключа.'
      },
      {
        num: 21,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'Ten regional branches want private pairwise communication using only symmetric keys with no central key server. Using n(n-1)/2, how many unique shared keys must be managed?',
        qRu: 'Десяти филиалам нужна защищённая связь «каждый с каждым» только на симметричных ключах без центрального сервера. Сколько уникальных общих ключей потребуется по формуле n(n-1)/2?',
        options: [
          '45 unique symmetric keys',
          '10 unique symmetric keys',
          '20 unique symmetric keys',
          '100 unique symmetric keys'
        ],
        optionsRu: [
          '45 уникальных симметричных ключей',
          '10 уникальных симметричных ключей',
          '20 уникальных симметричных ключей',
          '100 уникальных симметричных ключей'
        ],
        answer: 0,
        expEn: 'For 10 participants, n(n-1)/2 equals 10 multiplied by 9 divided by 2, yielding 45 pairwise keys.',
        expRu: 'Для 10 участников формула n(n-1)/2 даёт 10 × 9 / 2 = 45 уникальных парных ключей.'
      },
      {
        num: 22,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'An architect selects AES-GCM instead of legacy AES-ECB for encrypting API messages. What core advantage does authenticated encryption like AES-GCM provide?',
        qRu: 'Архитектор выбирает AES-GCM вместо устаревшего AES-ECB для шифрования сообщений API. Какое ключевое преимущество даёт аутентифицированное шифрование вроде AES-GCM?',
        options: [
          'It eliminates the need for any cryptographic key rotation',
          'It compresses large video files automatically before transmission',
          'It delivers both confidentiality and integrity/tamper detection in one construction',
          'It guarantees identical plaintext blocks always produce identical ciphertext blocks'
        ],
        optionsRu: [
          'Оно полностью отменяет необходимость ротации криптографических ключей',
          'Оно автоматически сжимает крупные видеофайлы перед передачей',
          'Оно одновременно обеспечивает конфиденциальность и проверку целостности в одном режиме',
          'Оно гарантирует, что одинаковые блоки текста всегда дают одинаковые блоки шифротекста'
        ],
        answer: 2,
        expEn: 'AES-GCM is an AEAD mode that encrypts payloads while generating an authentication tag to detect tampering.',
        expRu: 'AES-GCM (AEAD) шифрует данные и формирует тег аутентификации, выявляющий любое изменение сообщения.'
      },
      {
        num: 23,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'An investigator changes one punctuation mark in a 50-page forensic report and recomputes its SHA-256 digest. What output change should be expected?',
        qRu: 'Следователь меняет один знак препинания в 50-страничном отчёте и пересчитывает хеш SHA-256. Какого изменения результата следует ожидать?',
        options: [
          'Only the final single character of the digest changes',
          'Roughly half the digest bits change unpredictably due to the avalanche effect',
          'The digest length doubles from 256 bits to 512 bits',
          'The digest remains identical because punctuation is ignored'
        ],
        optionsRu: [
          'Изменится только один последний символ дайджеста',
          'Примерно половина битов хеша непредсказуемо изменится из-за лавинного эффекта',
          'Длина дайджеста удвоится с 256 до 512 бит',
          'Дайджест не изменится, поскольку знаки препинания игнорируются'
        ],
        answer: 1,
        expEn: 'Cryptographic hash functions exhibit the avalanche effect, making minimal input edits completely alter the digest.',
        expRu: 'Криптографические хеш-функции обладают лавинным эффектом: минимальная правка полностью меняет итоговый дайджест.'
      },
      {
        num: 24,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'Why did browser vendors and certificate authorities ban MD5 and SHA-1 for signing public TLS certificates?',
        qRu: 'Почему производители браузеров и центры сертификации запретили использовать MD5 и SHA-1 для подписи публичных TLS-сертификатов?',
        options: [
          'Both algorithms exceed the maximum packet size of Ethernet frames',
          'Both algorithms encrypt traffic slowly compared to RSA',
          'Neither algorithm can run on 64-bit server processors',
          'Practical collision attacks allow crafting two distinct inputs with the same hash digest'
        ],
        optionsRu: [
          'Оба алгоритма превышают максимальный размер кадра Ethernet',
          'Оба алгоритма шифруют трафик медленнее, чем RSA',
          'Ни один из алгоритмов не работает на 64-битных процессорах',
          'Практические атаки коллизий позволяют создать два разных файла с одинаковым хешем'
        ],
        answer: 3,
        expEn: 'Chosen-prefix collisions break signature uniqueness, enabling forged certificates to share a legitimate hash digest.',
        expRu: 'Коллизии нарушают уникальность подписи и позволяют подделать сертификат с тем же значением хеша.'
      },
      {
        num: 25,
        section: 'Crypto & PKI',
        topicRef: 'm13',
        qEn: 'A web team switches stored password digests from fast unsalted SHA-256 to Argon2id. What is the primary security benefit if the user database is stolen?',
        qRu: 'Веб-команда переносит хранение хешей паролей с быстрого SHA-256 без соли на Argon2id. Какая главная польза будет при утечке базы пользователей?',
        options: [
          'High memory and CPU cost dramatically slows offline password-cracking attempts',
          'Administrators can recover original forgotten passwords cleanly for support tickets',
          'It prevents phishing proxies from intercepting active session cookies',
          'It compresses the user table size by over 90 percent'
        ],
        optionsRu: [
          'Высокие затраты памяти и CPU резко замедляют офлайн-подбор паролей',
          'Администраторы смогут удобно восстанавливать забытые пароли для тикетов',
          'Оно защищает активные сессионные cookie от перехвата фишинговым прокси',
          'Оно сжимает размер таблицы пользователей более чем на 90 процентов'
        ],
        answer: 0,
        expEn: 'Memory-hard slow password hashes like Argon2id and bcrypt resist rapid GPU-accelerated offline guessing.',
        expRu: 'Медленные ресурсоёмкие алгоритмы вроде Argon2id и bcrypt эффективно сдерживают массовый офлайн-перебор на GPU.'
      },
      {
        num: 26,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'How does adding a cryptographic pepper differ from storing a unique per-user salt alongside each hashed password?',
        qRu: 'Чем добавление криптографического «перца» (pepper) отличается от хранения уникальной «соли» (salt) рядом с хешем каждого пользователя?',
        options: [
          'A salt is never sent to the hashing algorithm during login verification',
          'A pepper is stored publicly inside the same database row as the hash',
          'A pepper is a secret value stored separately from the database, protecting leaked hashes alone',
          'A salt is identical for every account in the entire organization'
        ],
        optionsRu: [
          'Соль никогда не передаётся в алгоритм хеширования при проверке входа',
          'Перец хранится открыто в той же строке таблицы, что и хеш',
          'Перец — это секретное значение, хранимое отдельно от базы данных для дополнительной защиты при утечке БД',
          'Соль всегда одинакова для всех учётных записей организации'
        ],
        answer: 2,
        expEn: 'Per-user salts stop precomputed tables and identical-hash reuse, while a separate secret pepper limits damage from a database-only breach.',
        expRu: 'Уникальная соль защищает от радужных таблиц, а секретный перец вне БД усложняет подбор при утечке одной только таблицы.'
      },
      {
        num: 27,
        section: 'Crypto & PKI',
        topicRef: 'm19',
        qEn: 'An auditor notes a public gateway still uses static RSA key transport instead of ephemeral Diffie-Hellman (ECDHE). If the server private key leaks next year, what happens to recorded traffic?',
        qRu: 'Аудитор заметил, что шлюз использует статический обмен ключами RSA вместо эфемерного Диффи—Хеллмана (ECDHE). Что произойдёт с ранее записанным трафиком, если закрытый ключ сервера утечёт через год?',
        options: [
          'Nothing, because TLS automatically re-encrypts historical packet captures',
          'Past sessions protected by static RSA can be decrypted, whereas ECDHE preserves Forward Secrecy',
          'Only ICMP ping packets can be read while HTTPS remains permanently locked',
          'The leaked key only impacts future logins and never past recordings'
        ],
        optionsRu: [
          'Ничего, поскольку TLS автоматически перешифровывает архивные захваты трафика',
          'Прошлые сессии со статическим RSA можно расшифровать, тогда как ECDHE обеспечивает прямую секретность',
          'Прочитать можно лишь пакеты ICMP, а HTTPS останется заблокирован навсегда',
          'Утечка ключа влияет только на будущие входы и никогда на прошлые записи'
        ],
        answer: 1,
        expEn: 'Ephemeral key exchange generates unique session secrets per connection, preserving confidentiality even if long-term keys later leak.',
        expRu: 'Эфемерный обмен ключами формирует уникальный секрет для каждой сессии, сохраняя прямую секретность после утечки долгосрочного ключа.'
      },
      {
        num: 28,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'A government agency stores classified archives encrypted with RSA today, worrying adversaries may record the traffic now and decrypt it once large quantum computers exist. Which defense addresses this threat?',
        qRu: 'Ведомство передаёт секретные данные с защитой RSA, опасаясь сценария «перехвати сейчас — расшифруй потом» при появлении мощных квантовых компьютеров. Какая защита решает эту задачу?',
        options: [
          'Reducing RSA key length to speed up archival transfers',
          'Disabling TLS encryption so traffic avoids attracting attention',
          'Switching all network packets to unencrypted UDP broadcasts',
          'Migrating key establishment and signatures to standardized Post-Quantum Cryptography (ML-KEM / ML-DSA)'
        ],
        optionsRu: [
          'Уменьшение длины ключа RSA для ускорения архивной передачи',
          'Отключение шифрования TLS, чтобы не привлекать внимание к трафику',
          'Перевод всех сетевых пакетов на открытые широковещательные UDP',
          'Переход на стандартизованную постквантовую криптографию (ML-KEM / ML-DSA)'
        ],
        answer: 3,
        expEn: 'Post-Quantum Cryptography algorithms like ML-KEM and ML-DSA mitigate the Harvest Now, Decrypt Later risk posed by quantum adversaries.',
        expRu: 'Алгоритмы постквантовой криптографии (ML-KEM, ML-DSA) снижают риск отложенной расшифровки данных квантовыми компьютерами.'
      },
      {
        num: 29,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'How do large-scale quantum algorithms differently affect asymmetric RSA/ECC encryption versus symmetric AES-256 encryption?',
        qRu: 'Как квантовые алгоритмы по-разному влияют на асимметричные схемы RSA/ECC и симметричный шифр AES-256?',
        options: [
          'Shor algorithm breaks RSA/ECC exponentially faster, while Grover algorithm roughly halves AES-256 effective key strength',
          'Grover algorithm immediately breaks RSA, while Shor algorithm cannot affect any public-key system',
          'Both RSA and AES-256 become completely immune when quantum RAM is enabled',
          'Quantum computers permanently disable SHA-256 without affecting RSA or ECC'
        ],
        optionsRu: [
          'Алгоритм Шора критически ослабляет RSA/ECC, а алгоритм Гровера примерно вдвое снижает эффективную стойкость AES-256',
          'Алгоритм Гровера мгновенно ломает RSA, а алгоритм Шора не затрагивает открытые ключи',
          'И RSA, и AES-256 становятся полностью неуязвимыми при наличии квантовой памяти',
          'Квантовые компьютеры отключают SHA-256, не затрагивая RSA и ECC'
        ],
        answer: 0,
        expEn: 'Shor breaks classical factoring and discrete-log public-key math, whereas Grover yields a quadratic speedup leaving AES-256 strong.',
        expRu: 'Алгоритм Шора ломает классическую асимметрию (RSA/ECC), а Гровер даёт лишь квадратичное ускорение, оставляя AES-256 надёжным.'
      },
      {
        num: 30,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'A company splits a master recovery key using (3,5) Shamir Secret Sharing among five executives. If two executives lose their shares permanently, can the remaining three still reconstruct the key?',
        qRu: 'Компания разделила мастер-ключ восстановления по схеме разделения секрета Шамира (3,5) между пятью руководителями. Если двое безвозвратно потеряют свои доли, смогут ли трое оставшихся восстановить ключ?',
        options: [
          'No, losing even one share destroys the master key permanently',
          'No, all five original shares are strictly required to decrypt',
          'Yes, any three valid shares meet the threshold to reconstruct the secret',
          'Yes, only if the two missing shares are replaced with blank zeros'
        ],
        optionsRu: [
          'Нет, потеря даже одной доли навсегда уничтожает мастер-ключ',
          'Нет, для расшифрования строго требуются все пять исходных долей',
          'Да, любых трёх корректных долей достаточно для достижения порога и восстановления секрета',
          'Да, но только если заменить две потерянные доли нулями'
        ],
        answer: 2,
        expEn: 'A (3,5) threshold scheme tolerates losing up to two shares because any three shares mathematically reconstruct the secret.',
        expRu: 'Пороговая схема (3,5) допускает потерю до двух долей, так как три оставшиеся полностью восстанавливают исходный секрет.'
      },
      {
        num: 31,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'A startup refuses to publish how its proprietary encryption algorithm works, claiming secrecy of the design keeps data safe. Which foundational principle contradicts this approach?',
        qRu: 'Стартап отказывается раскрывать устройство своего проприетарного шифра, утверждая, что секретность алгоритма гарантирует безопасность. Какой базовый принцип криптографии этому противоречит?',
        options: [
          'Defense-in-Depth physical zoning',
          'Kerckhoffs principle: security must rely on keeping the key secret, not the algorithm',
          'Least Privilege runtime execution',
          'Separation of Duties in financial approvals'
        ],
        optionsRu: [
          'Эшелонированная физическая защита зон',
          'Принцип Керкгоффса: стойкость должна зависеть от секретности ключа, а не алгоритма',
          'Принцип минимальных привилегий при запуске программ',
          'Разделение обязанностей при финансовых согласованиях'
        ],
        answer: 1,
        expEn: 'Kerckhoffs principle states a cryptosystem should remain secure even if every detail except the key is public.',
        expRu: 'Принцип Керкгоффса гласит, что система обязана оставаться стойкой, даже если всё, кроме секретного ключа, известно.'
      },
      {
        num: 32,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'A domain owner wants rapid visibility whenever any public certificate authority mistakenly or maliciously issues a TLS certificate for its domain. Which mechanism enables this monitoring?',
        qRu: 'Владелец домена хочет быстро узнавать, если любой публичный центр сертификации ошибочно или злонамеренно выпустит TLS-сертификат на его домен. Какой механизм позволяет это отслеживать?',
        options: [
          'Rotating the server BIOS password every quarter',
          'Blocking DNS queries from external resolvers',
          'Storing private keys inside an HTML meta tag',
          'Certificate Transparency public append-only logs'
        ],
        optionsRu: [
          'Ежеквартальная смена пароля BIOS на сервере',
          'Блокировка DNS-запросов от внешних резолверов',
          'Хранение закрытых ключей внутри HTML-метатега',
          'Публичные журналы Certificate Transparency с добавлением записей'
        ],
        answer: 3,
        expEn: 'Certificate Transparency records newly issued public certificates in auditable append-only logs so domain owners spot misissuance quickly.',
        expRu: 'Журналы Certificate Transparency фиксируют выданные сертификаты в проверяемом реестре, помогая быстро выявить нелегальный выпуск.'
      },
      {
        num: 33,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'An enterprise private key is stolen two weeks after certificate issuance, leaving eleven months before expiration. How do clients learn not to trust that certificate immediately?',
        qRu: 'Закрытый ключ компании похищен через две недели после выпуска сертификата, хотя до конца срока действия осталось одиннадцать месяцев. Как клиенты узнают, что сертификату больше нельзя доверять?',
        options: [
          'Checking revocation status published through CRL or OCSP / OCSP stapling',
          'Waiting patiently until the original expiration date passes naturally',
          'Switching the client clock backward by twelve months',
          'Computing a new MD5 checksum of the company domain name'
        ],
        optionsRu: [
          'Проверка статуса отзыва через списки CRL или протокол OCSP / OCSP stapling',
          'Ожидание естественного истечения исходного срока действия сертификата',
          'Перевод системных часов клиента на двенадцать месяцев назад',
          'Вычисление новой контрольной суммы MD5 от имени домена'
        ],
        answer: 0,
        expEn: 'Revocation lists (CRLs) and OCSP inform relying parties that an unexpired certificate has been invalidated early.',
        expRu: 'Списки отзыва (CRL) и протокол OCSP уведомляют клиентов о досрочной недействительности скомпрометированного сертификата.'
      },
      {
        num: 34,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'An attacker tricks employees into installing a rogue root certificate authority on corporate laptops. What severe risk does this create?',
        qRu: 'Злоумышленник обманом заставил сотрудников установить поддельный корневой центр сертификации на рабочие ноутбуки. Какой серьёзный риск это создаёт?',
        options: [
          'Laptops lose the ability to connect to wired Ethernet switches',
          'Symmetric AES keys automatically shrink to 40 bits',
          'Silent TLS interception because the browser trusts attacker-forged certificates for any site',
          'Hard drives automatically erase themselves on the next reboot'
        ],
        optionsRu: [
          'Ноутбуки теряют возможность подключаться к проводным коммутаторам Ethernet',
          'Симметричные ключи AES автоматически сжимаются до 40 бит',
          'Скрытый перехват TLS, поскольку браузер начнёт доверять поддельным сертификатам любых сайтов',
          'Жёсткие диски автоматически стираются при следующей перезагрузке'
        ],
        answer: 2,
        expEn: 'A trusted rogue root CA allows an adversary on the network path to forge valid-looking TLS certificates and inspect encrypted traffic.',
        expRu: 'Доверенный поддельный корневой CA позволяет перехватчику подделывать валидные сертификаты любых сайтов и читать TLS-трафик.'
      },
      {
        num: 35,
        section: 'Access, Risk & Governance',
        topicRef: 'm26',
        qEn: 'A warehouse installs a badge-locked turnstile at the main entrance, CCTV cameras pointing at the gate, and automated backup restore scripts for damaged terminals. How are the turnstile and CCTV classified respectively?',
        qRu: 'На складе установили турникет с пропуском на входе, камеры наблюдения у ворот и автоматическое восстановление терминалов из копий. Как классифицируются турникет и камеры соответственно?',
        options: [
          'Corrective and compensating controls',
          'Preventive and detective controls',
          'Deterrent and administrative recovery controls',
          'Forensic and cryptographic controls'
        ],
        optionsRu: [
          'Корректирующий и компенсирующий контроль',
          'Превентивный и детективный контроль',
          'Сдерживающий и административный восстановительный контроль',
          'Криминалистический и криптографический контроль'
        ],
        answer: 1,
        expEn: 'A locked turnstile actively blocks unauthorized entry (preventive), while CCTV records activity to discover incidents (detective).',
        expRu: 'Турникет активно предотвращает несанкционированный проход (превентивный), а камеры выявляют и фиксируют события (детективный).'
      },
      {
        num: 36,
        section: 'Access, Risk & Governance',
        topicRef: 'm13',
        qEn: 'A cloud platform grants engineers access only when their job role is DevOps, the request comes from a managed laptop, and it occurs during approved maintenance hours. Which access control model is applied?',
        qRu: 'Облачная платформа даёт инженерам доступ только при наличии роли DevOps, с управляемого ноутбука и в утверждённое окно обслуживания. Какая модель контроля доступа применяется?',
        options: [
          'Discretionary Access Control (DAC) owned by each file creator',
          'Mandatory Access Control (MAC) using fixed clearance labels only',
          'Unrestricted Anonymous Access',
          'Attribute-Based Access Control (ABAC) combining identity, device, and time attributes'
        ],
        optionsRu: [
          'Дискреционный контроль доступа (DAC), управляемый создателем файла',
          'Мандатный контроль доступа (MAC) только по фиксированным меткам секретности',
          'Неограниченный анонимный доступ',
          'Атрибутный контроль доступа (ABAC), учитывающий роль, устройство и время'
        ],
        answer: 3,
        expEn: 'ABAC evaluates multiple dynamic attributes—user, device posture, resource, and context—to make fine-grained decisions.',
        expRu: 'ABAC оценивает совокупность динамических атрибутов пользователя, устройства и контекста для гибкого решения о доступе.'
      },
      {
        num: 37,
        section: 'Access, Risk & Governance',
        topicRef: 'm13',
        qEn: 'A bank prohibits the same employee from both creating a new vendor record and approving wire transfers to that vendor. Which security principle does this enforce?',
        qRu: 'Банк запрещает одному и тому же сотруднику одновременно создавать карточку нового поставщика и подтверждать денежный перевод ему. Какой принцип безопасности это реализует?',
        options: [
          'Separation of Duties to prevent unilateral fraud or error',
          'Need-to-Know physical zoning',
          'Security through Obscurity',
          'Anonymous Guest Access'
        ],
        optionsRu: [
          'Разделение обязанностей для предотвращения единоличного мошенничества или ошибок',
          'Физическое зонирование по принципу осведомлённости',
          'Безопасность через неизвестность',
          'Анонимный гостевой доступ'
        ],
        answer: 0,
        expEn: 'Separation of Duties splits critical workflow steps across distinct individuals so no single person can commit undetected fraud.',
        expRu: 'Разделение обязанностей распределяет критические этапы между разными людьми, исключая единоличное злоупотребление.'
      },
      {
        num: 38,
        section: 'Access, Risk & Governance',
        topicRef: 'm13',
        qEn: 'Entering a Tier 4 vault requires two authorized custodians to swipe distinct badges simultaneously at the same reader console. What is this control called?',
        qRu: 'Для входа в хранилище класса Tier 4 двое уполномоченных хранителей должны одновременно приложить свои личные пропуска на одном терминале. Как называется такая мера?',
        options: [
          'Single Sign-On federation',
          'Automated privilege escalation',
          'Dual Control (two-person rule)',
          'Implicit trust networking'
        ],
        optionsRu: [
          'Федерация единого входа (SSO)',
          'Автоматическое повышение привилегий',
          'Двойной контроль (правило двух лиц)',
          'Сеть неявного доверия'
        ],
        answer: 2,
        expEn: 'Dual Control requires two separate authorized people to act together to perform a high-sensitivity operation.',
        expRu: 'Двойной контроль требует совместного действия двух уполномоченных лиц для выполнения особо чувствительной операции.'
      },
      {
        num: 39,
        section: 'Access, Risk & Governance',
        topicRef: 'm13',
        qEn: 'An external IT contractor left the company six months ago, yet an automated service account tied to their old script still holds active database write rights. What risk is illustrated?',
        qRu: 'Внешний ИТ-подрядчик уволился полгода назад, но сервисная учётная запись его старого скрипта всё ещё имеет права записи в базу данных. Какой риск здесь показан?',
        options: [
          'Transient ARP broadcast congestion',
          'Orphaned account left behind by an incomplete offboarding process',
          'Insufficient disk striping redundancy',
          'Temporary NTP clock skew during daylight saving change'
        ],
        optionsRu: [
          'Временная перегрузка сети широковещательными ARP-пакетами',
          '«Осиротевшая» учётная запись из-за неполной процедуры увольнения (offboarding)',
          'Недостаточное резервирование дискового массива',
          'Временный рассинхрон часов NTP при переходе на летнее время'
        ],
        answer: 1,
        expEn: 'Failing to inventory and disable accounts during offboarding leaves orphaned credentials that attackers can silently abuse.',
        expRu: 'Неполный процесс увольнения оставляет неактивные или забытые учётные записи, которые могут быть скрытно использованы злоумышленниками.'
      },
      {
        num: 40,
        section: 'Access, Risk & Governance',
        topicRef: 'm13',
        qEn: 'Over four years, an analyst moved from Help Desk to Billing to DevOps while retaining every previous department permission. Which problem occurred, and which recurring process fixes it?',
        qRu: 'За четыре года специалист перешёл из техподдержки в биллинг, а затем в DevOps, сохранив все старые права доступа. Какая проблема возникла и какой регулярный процесс её устраняет?',
        options: [
          'Data remanence — fixed by disk formatting every morning',
          'Session fixation — fixed by lengthening DNS TTL',
          'Shadow IT — fixed by banning corporate laptops',
          'Privilege creep — fixed by periodic access reviews and recertification'
        ],
        optionsRu: [
          'Остаточные данные — устраняется ежедневным форматированием дисков',
          'Фиксация сессии — устраняется увеличением DNS TTL',
          'Теневое ИТ — устраняется запретом корпоративных ноутбуков',
          'Накопление привилегий (privilege creep) — устраняется регулярным пересмотром прав доступа'
        ],
        answer: 3,
        expEn: 'Privilege creep accumulates unnecessary permissions across job changes, requiring scheduled access recertification to trim stale rights.',
        expRu: 'Накопление привилегий возникает при смене ролей без отзыва старых прав и лечится регулярной ревизией доступа.'
      },
      {
        num: 41,
        section: 'Access, Risk & Governance',
        topicRef: 'm13',
        qEn: 'After migrating apps from a flat corporate LAN to a Zero Trust design, why can a compromised printer no longer reach the payroll server even inside the office building?',
        qRu: 'После перехода с плоской локальной сети на архитектуру Zero Trust скомпрометированный принтер больше не может достучаться до сервера зарплат даже внутри офиса. Почему?',
        options: [
          'Micro-segmentation and explicit per-request verification deny lateral movement regardless of location',
          'Zero Trust removes all IP addresses from internal devices',
          'The payroll server only accepts plaintext Telnet connections',
          'Office printers are always immune to malware inside corporate buildings'
        ],
        optionsRu: [
          'Микросегментация и явная проверка каждого запроса блокируют боковое перемещение независимо от местоположения',
          'Zero Trust удаляет все IP-адреса с внутренних устройств',
          'Сервер зарплат принимает только открытые соединения Telnet',
          'Офисные принтеры невосприимчивы к вредоносному ПО внутри здания'
        ],
        answer: 0,
        expEn: 'Zero Trust never trusts network location alone, isolating workloads via micro-segmentation and authenticating every request.',
        expRu: 'Zero Trust не доверяет внутренней сети по умолчанию, изолируя ресурсы и проверяя каждый запрос явно.'
      },
      {
        num: 42,
        section: 'Access, Risk & Governance',
        topicRef: 'm26',
        qEn: 'During a threat-modeling review using STRIDE, an architect finds that an unauthenticated mobile API endpoint returns other customers home addresses in its responses. Which STRIDE category is this?',
        qRu: 'При моделировании угроз по STRIDE архитектор обнаружил, что незащищённый эндпоинт мобильного API возвращает домашние адреса других клиентов. К какой категории STRIDE это относится?',
        options: [
          'Repudiation',
          'Denial of Service',
          'Information Disclosure',
          'Spoofing of Physical Badges'
        ],
        optionsRu: [
          'Отказ от авторства (Repudiation)',
          'Отказ в обслуживании (Denial of Service)',
          'Раскрытие информации (Information Disclosure)',
          'Подмена физических пропусков'
        ],
        answer: 2,
        expEn: 'Exposing private customer data to unauthorized callers directly maps to the Information Disclosure category in STRIDE.',
        expRu: 'Выдача персональных данных клиентов неавторизованным пользователям относится к категории раскрытия информации в STRIDE.'
      },
      {
        num: 43,
        section: 'Access, Risk & Governance',
        topicRef: 'm25',
        qEn: 'A patch team must fix one flaw today: Server A is an air-gapped lab box with a CVSS 9.8 bug and no known exploits, while Server B is an internet-facing VPN gateway with a CVSS 7.8 bug listed in CISA KEV with high EPSS. Which should be patched first?',
        qRu: 'Команде нужно срочно закрыть одну проблему сегодня: Сервер A изолирован от сети (CVSS 9.8, эксплойтов нет), а Сервер B — внешний VPN-шлюз (CVSS 7.8, есть в CISA KEV и высокий EPSS). Что обновить первым?',
        options: [
          'Server A solely because its base CVSS score is higher',
          'Server B because it is internet-facing, actively exploited, and carries high likelihood of attack',
          'Neither server until both reach exact CVSS 10.0 severity',
          'Whichever server runs the oldest cooling fans'
        ],
        optionsRu: [
          'Сервер A исключительно из-за более высокого базового балла CVSS',
          'Сервер B, так как он доступен из интернета, активно эксплуатируется и имеет высокую вероятность атаки',
          'Ни один, пока обе уязвимости не получат оценку ровно CVSS 10.0',
          'Тот сервер, у которого старше система охлаждения'
        ],
        answer: 1,
        expEn: 'Risk-based triage combines severity with exposure, EPSS likelihood, and CISA KEV active exploitation status rather than CVSS alone.',
        expRu: 'Приоритизация по риску учитывает доступность, вероятность EPSS и реальную эксплуатацию в CISA KEV, а не только голый CVSS.'
      },
      {
        num: 44,
        section: 'Access, Risk & Governance',
        topicRef: 'm26',
        qEn: 'A hospital decides the cost of securing an outdated, rarely used legacy fax-to-web portal is too high, so it permanently shuts down the service. Which risk treatment option is this?',
        qRu: 'Больница решает, что защита устаревшего и почти неиспользуемого веб-шлюза факсов слишком дорога, и полностью закрывает этот сервис. Какой это вариант обработки риска?',
        options: [
          'Risk acceptance without controls',
          'Risk mitigation through patching',
          'Risk transference via cyber insurance',
          'Risk avoidance by eliminating the risky activity'
        ],
        optionsRu: [
          'Принятие риска без дополнительных мер',
          'Смягчение риска с помощью обновлений',
          'Перенос риска через киберстрахование',
          'Избежание риска путём прекращения опасной деятельности'
        ],
        answer: 3,
        expEn: 'Discontinuing the exposed system altogether removes the threat vector, which defines risk avoidance.',
        expRu: 'Полное закрытие уязвимого сервиса устраняет сам источник риска, что соответствует стратегии избежания риска.'
      },
      {
        num: 45,
        section: 'Access, Risk & Governance',
        topicRef: 'm26',
        qEn: 'After deploying MFA and firewall filtering, an organization still faces a small remaining risk that now falls safely below the board threshold. What do the remaining risk and board threshold represent?',
        qRu: 'После внедрения MFA и фильтрации на файрволе у компании остаётся небольшой риск, который теперь ниже утверждённого советом директоров порога. Как называются этот остаточный показатель и порог?',
        options: [
          'Residual risk compared against risk appetite',
          'Inherent risk compared against RTO',
          'Zero-day exposure compared against annual revenue',
          'Gross asset value compared against ALE'
        ],
        optionsRu: [
          'Остаточный риск (residual risk) в сравнении с риск-аппетитом (risk appetite)',
          'Изначальный риск (inherent risk) в сравнении с RTO',
          'Угроза нулевого дня в сравнении с годовой выручкой',
          'Балансовая стоимость актива в сравнении с ALE'
        ],
        answer: 0,
        expEn: 'Residual risk is the exposure left after controls are applied, evaluated against the organization risk appetite.',
        expRu: 'Остаточный риск — это риск после внедрения защитных мер, который сопоставляют с приемлемым риск-аппетитом организации.'
      },
      {
        num: 46,
        section: 'Access, Risk & Governance',
        topicRef: 'm26',
        qEn: 'A critical warehouse server failure causes a $40,000 single loss (SLE) and is estimated to occur once every 4 years (ARO = 0.25). What is the Annualized Loss Expectancy (ALE)?',
        qRu: 'Сбой критического сервера склада приносит разовый ущерб $40 000 (SLE) и ожидается раз в 4 года (ARO = 0,25). Чему равно ожидаемое годовое значение потерь (ALE)?',
        options: [
          '$160,000 per year',
          '$40,000 per year',
          '$10,000 per year',
          '$4,000 per year'
        ],
        optionsRu: [
          '$160 000 в год',
          '$40 000 в год',
          '$10 000 в год',
          '$4 000 в год'
        ],
        answer: 2,
        expEn: 'ALE equals SLE multiplied by ARO, so $40,000 times 0.25 gives $10,000 per year.',
        expRu: 'ALE рассчитывается как SLE × ARO: $40 000 × 0,25 = $10 000 в год.'
      },
      {
        num: 47,
        section: 'Access, Risk & Governance',
        topicRef: 'm26',
        qEn: 'During a Business Impact Analysis, leadership states the billing system must be restored within 2 hours of an outage and may lose at most 15 minutes of transaction data. Which metrics match these targets?',
        qRu: 'В ходе анализа влияния на бизнес (BIA) руководство решило: биллинг должен быть восстановлен за 2 часа после сбоя, а допустимая потеря данных не превышает 15 минут. Какие это метрики?',
        options: [
          'RPO = 2 hours, RTO = 15 minutes',
          'RTO = 2 hours, RPO = 15 minutes',
          'MTD = 15 minutes, SLE = 2 hours',
          'MTBF = 2 hours, ARO = 15 minutes'
        ],
        optionsRu: [
          'RPO = 2 часа, RTO = 15 минут',
          'RTO = 2 часа, RPO = 15 минут',
          'MTD = 15 минут, SLE = 2 часа',
          'MTBF = 2 часа, ARO = 15 минут'
        ],
        answer: 1,
        expEn: 'RTO defines maximum tolerable downtime (2 hours), while RPO defines maximum acceptable data loss measured in time (15 minutes).',
        expRu: 'RTO задаёт максимальное время восстановления работы (2 часа), а RPO — допустимый объём потери данных по времени (15 минут).'
      },
      {
        num: 48,
        section: 'Access, Risk & Governance',
        topicRef: 'm26',
        qEn: 'To survive a ransomware attack that tries to wipe online backups, a hospital adopts the 3-2-1-1-0 backup rule. What do the extra 1 and 0 signify?',
        qRu: 'Чтобы пережить атаку программы-вымогателя, пытающейся удалить онлайн-копии, больница внедрила правило резервного копирования 3-2-1-1-0. Что означают дополнительные «1» и «0»?',
        options: [
          '1 daily admin password reset and 0 network firewalls',
          '1 single USB disk kept on a desk and 0 encryption keys',
          '1 identical cloud region and 0 monitoring alerts',
          '1 immutable or offline copy plus 0 verified recovery errors after testing'
        ],
        optionsRu: [
          '1 ежедневная смена пароля админа и 0 межсетевых экранов',
          '1 USB-диск на рабочем столе и 0 ключей шифрования',
          '1 облачный регион и 0 оповещений мониторинга',
          '1 неизменяемая или офлайн-копия и 0 ошибок при тестовой проверке восстановления'
        ],
        answer: 3,
        expEn: 'Adding an immutable or air-gapped copy protects against wiper ransomware, and zero restore errors confirms backups actually work.',
        expRu: 'Неизменяемая или офлайн-копия защищает от шифровальщиков, а ноль ошибок при тестах подтверждает реальную пригодность копий.'
      },
      {
        num: 49,
        section: 'Access, Risk & Governance',
        topicRef: 'm09',
        qEn: 'Following a global incident where a faulty endpoint security update caused widespread crashes, an IT director changes deployment policy so updates hit a 1% pilot ring before broader rollout. What practice is this?',
        qRu: 'После громкого сбоя, когда ошибочное обновление агента безопасности вызвало массовые остановки, ИТ-директор внедрил правило: сначала обновлять 1% пилотных машин. Как называется эта практика?',
        options: [
          'Canary / staged rollout to contain bad updates before fleet-wide impact',
          'Big-bang simultaneous global patching',
          'Indefinite deferral of all security updates',
          'Disabling endpoint protection permanently on servers'
        ],
        optionsRu: [
          'Канареечное / поэтапное развёртывание для локализации ошибочных обновлений до массового сбоя',
          'Одновременное глобальное обновление всех систем сразу',
          'Бессрочная отмена любых обновлений безопасности',
          'Постоянное отключение защиты конечных точек на серверах'
        ],
        answer: 0,
        expEn: 'Staged canary rings reveal stability regressions on a tiny subset of devices before risking full enterprise availability.',
        expRu: 'Поэтапные канареечные группы позволяют выявить сбой на малой части парка до массового влияния на компанию.'
      },
      {
        num: 50,
        section: 'Access, Risk & Governance',
        topicRef: 'm23',
        qEn: 'A CISO wants to measure how well the SOC detects and responds to realistic multi-stage adversary behavior without giving defenders prior warning. Which assessment type best fits?',
        qRu: 'CISO хочет проверить, насколько эффективно SOC выявляет и отражает реалистичные многоэтапные действия противника без предварительного уведомления защитников. Какой вид проверки подходит лучше всего?',
        options: [
          'Automated vulnerability scanning run nightly on internal IPs',
          'A full-scope Red Team exercise testing detection and response under realistic conditions',
          'A paper-based compliance checklist sent to branch managers',
          'A routine inventory audit of laptop serial numbers'
        ],
        optionsRu: [
          'Автоматическое сканирование уязвимостей внутренних IP по ночам',
          'Полномасштабные учения Red Team для проверки обнаружения и реагирования в реалистичных условиях',
          'Бумажный чек-лист соответствия, разосланный руководителям филиалов',
          'Плановая инвентаризация серийных номеров ноутбуков'
        ],
        answer: 1,
        expEn: 'Unlike automated scans that list weaknesses, Red Teaming simulates real adversary objectives to test SOC detection and response.',
        expRu: 'В отличие от сканирования уязвимостей, Red Team имитирует реальные цели атакующего для проверки реакции SOC.'
      }
    ]
  });
})();
