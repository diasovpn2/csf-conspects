(function () {
  'use strict';
  window.CSF_TESTS = window.CSF_TESTS || [];
  window.CSF_TESTS.push({
    id: 'v9',
    code: 'V9',
    titleEn: 'Variant 9 — 2026 Exam Style Mock C (50 Questions)',
    titleRu: 'Вариант 9 — Пробный экзамен в стиле 2026 C (50 вопросов)',
    descEn: 'Third 50-question 2026-exam-style mock focused on tricky exam traps, subtle distinctions, and applied troubleshooting across all 2026 lecture & exam domains.',
    descRu: 'Третий пробный экзамен на 50 вопросов в стиле 2026 года с акцентом на сложные ловушки экзамена, тонкие различия терминов и прикладные сценарии.',
    sections: ['All', 'Attacks & Auth', 'Crypto & PKI', 'Access, Risk & Governance'],
    questions: [
      {
        num: 1,
        section: 'Attacks & Auth',
        topicRef: 'm01',
        qEn: 'An attacker buys a leaked database of email-password pairs from a breached retail site and automatically tests those exact pairs against a corporate banking portal. Which attack is this, and why is it NOT password spraying?',
        qRu: 'Злоумышленник покупает утёкшую базу пар «логин–пароль» с взломанного магазина и автоматически проверяет эти же пары на портале банка. Что это за атака и почему это НЕ password spraying?',
        options: [
          'Password spraying, because it targets multiple user accounts at once',
          'Dictionary attack, because it guesses common words against a single locked account',
          'Credential stuffing, because it replays leaked username-password pairs across unrelated services',
          'Session hijacking, because it reuses active cookies stolen from the browser'
        ],
        optionsRu: [
          'Password spraying, поскольку атака направлена сразу на множество учётных записей',
          'Словарная атака, поскольку она перебирает популярные слова для одной заблокированной учётной записи',
          'Credential stuffing, поскольку она повторно использует утёкшие пары «логин–пароль» на других сервисах',
          'Перехват сессии, поскольку она повторно использует активные cookie из браузера'
        ],
        answer: 2,
        expEn: 'Credential stuffing replays known breached login-password pairs, whereas password spraying tries a few common passwords across many accounts to avoid lockouts.',
        expRu: 'Credential stuffing проверяет уже известные утёкшие пары «логин–пароль», тогда как password spraying подбирает несколько простых паролей ко множеству аккаунтов.'
      },
      {
        num: 2,
        section: 'Attacks & Auth',
        topicRef: 'lec10',
        qEn: 'A web page shows a fake human-verification widget instructing the visitor to press a shortcut, paste pre-copied text into a system command dialog, and press Enter. Why is this classified as ClickFix rather than a drive-by download?',
        qRu: 'Веб-страница показывает поддельную проверку человека и просит нажать сочетание клавиш, вставить скопированный текст в системный диалог запуска и нажать Enter. Почему это ClickFix, а не drive-by download?',
        options: [
          'The user is socially engineered into manually pasting and executing the command, rather than the browser being silently exploited',
          'The page exploits an unpatched browser memory bug automatically without any clicks',
          'The site only infects visitors who belong to a specific targeted industry over months',
          'The payload arrives strictly through a compromised DNS server record on the local router'
        ],
        optionsRu: [
          'Пользователя с помощью социальной инженерии вынуждают вручную вставить и запустить команду, а не взламывают браузер скрытно',
          'Страница автоматически эксплуатирует неисправленную ошибку памяти браузера без единого клика',
          'Сайт заражает исключительно посетителей из одной целевой отрасли в течение многих месяцев',
          'Вредоносный код приходит строго через скомпрометированную DNS-запись локального роутера'
        ],
        answer: 0,
        expEn: 'ClickFix relies on user-assisted execution via deceptive instructions, unlike silent browser exploitation in a drive-by download or targeted watering hole.',
        expRu: 'ClickFix опирается на ручной запуск команды самим пользователем под обманным предлогом, в отличие от скрытой эксплуатации браузера при drive-by download.'
      },
      {
        num: 3,
        section: 'Attacks & Auth',
        topicRef: 'lec04',
        qEn: 'A trusted accounting application downloads an update from its official vendor server, validly signed by the vendor certificate, yet the update contains hidden attacker code. Which risk classification fits best?',
        qRu: 'Доверенная бухгалтерская программа скачивает обновление с официального сервера производителя, подписанное его действительным сертификатом, но внутри скрыт код атакующего. Какая это категория атаки?',
        options: [
          'Malvertising, because users were lured by a malicious banner advertisement',
          'Typosquatting, because an employee misspelled the official vendor domain name',
          'Watering hole, because the vendor website passively scanned visitor ports',
          'Supply chain compromise, because the legitimate signed build and distribution pipeline was abused'
        ],
        optionsRu: [
          'Malvertising, поскольку пользователей заманили вредоносным рекламным баннером',
          'Тайпсквоттинг, поскольку сотрудник ошибся в написании домена производителя',
          'Watering hole, поскольку сайт производителя пассивно сканировал порты посетителей',
          'Атака на цепочку поставок (supply chain), поскольку был скомпрометирован легитимный подписанный процесс обновления'
        ],
        answer: 3,
        expEn: 'Compromising a vendor build pipeline delivers malicious code through a trusted, validly signed update channel.',
        expRu: 'Компрометация сборочного конвейера поставщика доставляет вредоносный код через доверенный канал официально подписанных обновлений.'
      },
      {
        num: 4,
        section: 'Attacks & Auth',
        topicRef: 'lec09',
        qEn: 'An employee enters their password and a fresh 6-digit TOTP code into a fake login portal that sits live between the victim and the real service, immediately capturing the authenticated session cookie. What technique defeated the TOTP code?',
        qRu: 'Сотрудник вводит пароль и свежий 6-значный код TOTP на поддельном портале, работающем прокси между жертвой и реальным сервисом, который сразу перехватывает cookie сессии. Какая техника обошла TOTP?',
        options: [
          'MFA fatigue bombing, because repeated push alerts wore down the employee',
          'Adversary-in-the-Middle (AiTM) reverse proxy phishing, which relays valid credentials and steals the resulting session token',
          'SIM swapping, because the mobile carrier transferred the phone number to an attacker',
          'Offline rainbow-table cracking, because TOTP codes are permanently hashed with MD5'
        ],
        optionsRu: [
          'MFA fatigue (усталость от push-уведомлений), поскольку поток запросов вынудил сотрудника подтвердить вход',
          'Фишинг через обратный прокси Adversary-in-the-Middle (AiTM), пересылающий данные и крадущий токен сессии',
          'SIM swapping, поскольку оператор перенёс номер телефона на SIM-карту атакующего',
          'Взлом по радужным таблицам, поскольку коды TOTP постоянно хешируются через MD5'
        ],
        answer: 1,
        expEn: 'An AiTM reverse proxy forwards the password and TOTP in real time to obtain the genuine post-MFA session cookie.',
        expRu: 'Обратный прокси AiTM в реальном времени передаёт пароль и код TOTP настоящему серверу, чтобы получить легитимную cookie-сессию.'
      },
      {
        num: 5,
        section: 'Attacks & Auth',
        topicRef: 'lec09',
        qEn: 'A bank relies exclusively on SMS one-time passwords as its second factor. Why does SMS OTP still fail to provide strong assurance even if the user never shares their phone physically?',
        qRu: 'Банк использует исключительно одноразовые SMS-коды в качестве второго фактора. Почему SMS OTP не даёт высокой надёжности, даже если пользователь никому не передаёт телефон физически?',
        options: [
          'SMS codes remain vulnerable to SIM swapping, telecom carrier interception, and real-time phishing relays',
          'SMS messages are always encrypted with the recipient\'s hardware TPM key, blocking legitimate logins',
          'SMS codes never expire and remain permanently tied to the password hash in the database',
          'SMS requires users to memorize long passphrases instead of numeric codes'
        ],
        optionsRu: [
          'SMS-коды остаются уязвимыми к SIM swapping, перехвату в сетях операторов и фишингу в реальном времени',
          'SMS-сообщения всегда шифруются аппаратным ключом TPM, что мешает легитимному входу',
          'SMS-коды никогда не истекают и постоянно хранятся внутри хеша пароля в базе данных',
          'SMS заставляет пользователей запоминать длинные парольные фразы вместо цифр'
        ],
        answer: 0,
        expEn: 'SMS relies on carrier-controlled routing and human-typed codes, exposing it to SIM swaps, telecom interception, and phishing proxies.',
        expRu: 'SMS зависит от маршрутизации операторов и ручного ввода кода, поэтому уязвимо к подмене SIM, перехвату и фишинговым прокси.'
      },
      {
        num: 6,
        section: 'Attacks & Auth',
        topicRef: 'lec09',
        qEn: 'A user clicks a convincing phishing link mimicking a cloud workspace domain and tries to sign in using a FIDO2 passkey. Why does the authentication still fail safely?',
        qRu: 'Пользователь переходит по убедительной фишинговой ссылке, имитирующей корпоративный сервис, и пытается войти с помощью passkey (FIDO2). Почему вход безопасно не сработает?',
        options: [
          'Passkeys automatically scan the phishing server and shut it down over DNS',
          'Passkeys rotate the user\'s password through SMS whenever a browser opens an external link',
          'Passkeys cryptographically bind each credential to the legitimate origin domain, so the browser refuses to sign for the lookalike site',
          'Passkeys transmit the private key to the site first so the site can verify the user\'s face image'
        ],
        optionsRu: [
          'Passkey автоматически сканирует фишинговый сервер и блокирует его через DNS',
          'Passkey меняет пароль пользователя по SMS при каждом открытии внешней ссылки',
          'Passkey криптографически привязан к подлинному домену (origin), поэтому браузер отказывается подписывать вызов на поддельном сайте',
          'Passkey сначала отправляет приватный ключ сайту, чтобы сайт проверил фото лица пользователя'
        ],
        answer: 2,
        expEn: 'Origin-bound cryptographic challenge-response ensures a passkey only signs assertions for the genuine registered domain.',
        expRu: 'Криптографическая привязка к домену гарантирует, что passkey подпишет запрос только для подлинного зарегистрированного сайта.'
      },
      {
        num: 7,
        section: 'Attacks & Auth',
        topicRef: 'm13',
        qEn: 'A portal claims to enforce strong three-factor authentication by requiring a long password, a 6-digit PIN, and the user\'s mother\'s maiden name. Why is this claim FALSE?',
        qRu: 'Портал заявляет о строгой трёхфакторной аутентификации, требуя длинный пароль, 6-значный PIN и девичью фамилию матери. Почему это утверждение ЛОЖНО?',
        options: [
          'Because a PIN is classified as a biometric trait rather than an authentication factor',
          'Because three-factor authentication is prohibited under modern web standards',
          'Because security questions qualify as a possession factor only when stored offline',
          'Because all three prompts belong to the same knowledge factor, making it single-factor authentication (1FA)'
        ],
        optionsRu: [
          'Потому что PIN-код относится к биометрическим признакам, а не к фактору аутентификации',
          'Потому что трёхфакторная аутентификация запрещена современными веб-стандартами',
          'Потому что контрольные вопросы считаются фактором владения только при офлайн-хранении',
          'Потому что все три проверки относятся к одному фактору знания, то есть это однофакторная аутентификация (1FA)'
        ],
        answer: 3,
        expEn: 'True MFA requires distinct factor categories (knowledge, possession, inherence); repeating knowledge checks remains 1FA.',
        expRu: 'Настоящая MFA требует разных категорий факторов (знание, владение, свойство); несколько вопросов на знание остаются 1FA.'
      },
      {
        num: 8,
        section: 'Attacks & Auth',
        topicRef: 'm13',
        qEn: 'A third-party vendor leaks a database containing raw biometric templates of employees. Why is this incident fundamentally harder to remediate than a password database leak?',
        qRu: 'Подрядчик допустил утечку базы с необработанными биометрическими шаблонами сотрудников. Почему этот инцидент принципиально сложнее устранить, чем утечку паролей?',
        options: [
          'Biometric data is legally prohibited from ever being deleted from vendor backups',
          'Biometric traits are permanent physical characteristics that cannot be revoked or reset like a compromised password',
          'Biometric readers cannot operate over encrypted TLS connections inside an office',
          'Passwords can be shared safely across departments, whereas fingerprints cannot be scanned twice'
        ],
        optionsRu: [
          'Биометрические данные по закону запрещено удалять из резервных копий подрядчика',
          'Биометрические признаки — постоянные характеристики человека, их нельзя отозвать и сбросить, как скомпрометированный пароль',
          'Биометрические сканеры не умеют работать поверх зашифрованных соединений TLS',
          'Пароли можно безопасно раздавать отделам, а отпечатки нельзя сканировать повторно'
        ],
        answer: 1,
        expEn: 'Unlike passwords or hardware keys, inherent biometric traits cannot be rotated once exposed.',
        expRu: 'В отличие от паролей или аппаратных ключей, биометрические признаки человека невозможно заменить после утечки.'
      },
      {
        num: 9,
        section: 'Attacks & Auth',
        topicRef: 'lec09',
        qEn: 'Why do modern NIST digital identity guidelines (2025) discourage mandatory composition rules such as "at least one uppercase letter, one digit, and one symbol" combined with frequent forced expiration?',
        qRu: 'Почему современные рекомендации NIST (2025) не одобряют жёсткие правила сложности вроде «заглавная буква, цифра и спецсимвол» в сочетании с частой принудительной сменой пароля?',
        options: [
          'They push users toward predictable substitutions and sticky-note reuse, lowering real entropy compared to long passphrases checked against breached lists',
          'Modern hashing algorithms cannot process uppercase letters or punctuation symbols',
          'Short 6-character lowercase passwords resist offline cracking better than longer phrases',
          'Composition rules automatically disable multi-factor authentication on mobile browsers'
        ],
        optionsRu: [
          'Они толкают пользователей к предсказуемым заменам и записи паролей, снижая реальную стойкость по сравнению с длинными фразами и проверкой по базам утечек',
          'Современные алгоритмы хеширования не умеют обрабатывать заглавные буквы и спецсимволы',
          'Короткие 6-символьные пароли в нижнем регистре устойчивее к перебору, чем длинные фразы',
          'Правила сложности автоматически отключают многофакторную аутентификацию в мобильных браузерах'
        ],
        answer: 0,
        expEn: 'Rigid complexity and forced rotation encourage predictable human patterns, whereas length plus breach-list screening meaningfully raises security.',
        expRu: 'Жёсткая сложность и частая ротация порождают предсказуемые шаблоны, тогда как длина и проверка по базам утечек реально повышают защиту.'
      },
      {
        num: 10,
        section: 'Attacks & Auth',
        topicRef: 'lec09',
        qEn: 'A web team disables clipboard pasting in the password field of a login form, claiming it stops automated attackers. Why do security standards say this actually HURTS security?',
        qRu: 'Команда веб-разработки отключила вставку из буфера обмена в поле пароля, утверждая, что это мешает ботам. Почему стандарты безопасности считают, что это НАОБОРОТ вредит защите?',
        options: [
          'Because disabling paste forces the browser to send the password over unencrypted HTTP',
          'Because attackers can only enter stolen passwords by manually typing them slowly',
          'Because it blocks legitimate password managers, pushing users toward shorter, weaker, reused passwords',
          'Because browsers automatically disable HTTPS certificates when paste events are blocked'
        ],
        optionsRu: [
          'Потому что запрет вставки заставляет браузер отправлять пароль по незашифрованному HTTP',
          'Потому что атакующие могут вводить украденные пароли исключительно медленным ручным набором',
          'Потому что это мешает работе менеджеров паролей и вынуждает людей выбирать короткие, слабые и повторяющиеся пароли',
          'Потому что браузеры автоматически отключают сертификаты HTTPS при блокировке вставки'
        ],
        answer: 2,
        expEn: 'Blocking paste impairs password managers and drives weak human-memorized passwords while doing nothing to stop automated scripts.',
        expRu: 'Запрет вставки ломает удобство менеджеров паролей и провоцирует слабые запоминаемые пароли, но не останавливает автоматические атаки.'
      },
      {
        num: 11,
        section: 'Attacks & Auth',
        topicRef: 'm13',
        qEn: 'An employee types their username, verifies their identity with a passkey, opens only the payroll folder permitted to their role, and leaves an immutable audit entry of the download. Which sequence correctly maps these four steps?',
        qRu: 'Сотрудник вводит логин, подтверждает личность через passkey, открывает только разрешённую его роли папку зарплат и оставляет неизменяемую запись в журнале. Какая последовательность точно описывает эти четыре шага?',
        options: [
          'Authentication, Identification, Accounting, Authorization',
          'Authorization, Accounting, Identification, Authentication',
          'Identification, Authorization, Authentication, Accounting',
          'Identification, Authentication, Authorization, Accounting'
        ],
        optionsRu: [
          'Аутентификация, Идентификация, Учёт (Accounting), Авторизация',
          'Авторизация, Учёт (Accounting), Идентификация, Аутентификация',
          'Идентификация, Авторизация, Аутентификация, Учёт (Accounting)',
          'Идентификация, Аутентификация, Авторизация, Учёт (Accounting)'
        ],
        answer: 3,
        expEn: 'AAA flows in order: claim identity (Identification), prove it (Authentication), enforce permissions (Authorization), and log actions (Accounting).',
        expRu: 'Модель AAA работает последовательно: заявление имени (идентификация), проверка (аутентификация), проверка прав (авторизация) и журналирование (учёт).'
      },
      {
        num: 12,
        section: 'Attacks & Auth',
        topicRef: 'm13',
        qEn: 'Five database administrators share one "db_admin" account protected by a 24-character random password and a shared TOTP token copied into a team vault. Which security property still fundamentally fails?',
        qRu: 'Пять администраторов БД используют одну общую учётную запись «db_admin» с 24-символьным паролем и общим токеном TOTP из командного хранилища. Какое свойство безопасности по-прежнему нарушается?',
        options: [
          'Confidentiality during password transmission over TLS',
          'Individual accountability and non-repudiation, because logs cannot prove which person performed an action',
          'Availability of the authentication service during business hours',
          'Resistance to dictionary guessing against the random password'
        ],
        optionsRu: [
          'Конфиденциальность при передаче пароля по TLS',
          'Персональная подотчётность и неотказуемость, поскольку журналы не показывают, кто именно выполнил действие',
          'Доступность службы аутентификации в рабочие часы',
          'Стойкость случайного пароля к словарному перебору'
        ],
        answer: 1,
        expEn: 'Shared credentials erase individual attribution, breaking accountability, audit investigations, and clean offboarding.',
        expRu: 'Общие учётные записи лишают журналы персональной привязки, разрушая подотчётность, расследование инцидентов и корректное увольнение.'
      },
      {
        num: 13,
        section: 'Attacks & Auth',
        topicRef: 'lec04',
        qEn: 'After Windows 10 reaches End of Support (without paid ESU), a company laptop still boots normally, connects to the internet, and runs all office apps. Why is this situation especially risky?',
        qRu: 'После окончания поддержки Windows 10 (без платной ESU) корпоративный ноутбук по-прежнему нормально загружается, выходит в интернет и запускает офисные программы. В чём главная опасность?',
        options: [
          'The CPU immediately stops executing signed antivirus software on the first reboot',
          'All local hard drive encryption keys automatically revert to blank defaults',
          'Normal usability masks the loss of new security patches, so newly disclosed vulnerabilities remain permanently exposed online',
          'The operating system begins broadcasting its local passwords in plaintext broadcasts'
        ],
        optionsRu: [
          'Процессор сразу перестаёт запускать подписанный антивирус после первой перезагрузки',
          'Все ключи локального шифрования диска автоматически сбрасываются на пустые значения',
          'Привычная работоспособность скрывает отсутствие новых патчей, поэтому свежие уязвимости остаются открытыми в сети навсегда',
          'Операционная система начинает рассылать локальные пароли открытым текстом в локальной сети'
        ],
        answer: 2,
        expEn: 'End-of-support systems remain functional yet stop receiving security fixes, steadily widening their exposure to new threats.',
        expRu: 'Системы без поддержки сохраняют работоспособность, но перестают получать исправления безопасности, поэтому риск со временем только растёт.'
      },
      {
        num: 14,
        section: 'Attacks & Auth',
        topicRef: 'm06',
        qEn: 'A vendor publishes an urgent security update fixing a critical remote flaw. Two days later, many unpatched servers are still exposed on the internet. Why does this N-day window often pose higher mass risk than an undisclosed bug?',
        qRu: 'Вендор выпускает срочное обновление, закрывающее критическую удалённую уязвимость. Спустя два дня многие серверы всё ещё не обновлены. Почему окно N-day часто создаёт больший массовый риск, чем ещё не раскрытая ошибка?',
        options: [
          'Patch details let numerous attackers reverse-engineer the flaw quickly and scan lagging organizations at scale',
          'Unpatched N-day bugs automatically disable every firewall rule on the corporate perimeter',
          'Vendor patches deliberately weaken encryption keys on servers that decline immediate rebooting',
          'Undisclosed bugs can never affect internet-facing services running on Linux or Windows'
        ],
        optionsRu: [
          'Детали патча позволяют множеству злоумышленников быстро понять уязвимость и массово сканировать не успевших обновиться',
          'Неисправленные N-day ошибки автоматически отключают все правила межсетевого экрана на периметре',
          'Патчи вендора намеренно ослабляют шифрование на серверах без немедленной перезагрузки',
          'Нераскрытые ошибки никогда не затрагивают серверы, доступные из интернета'
        ],
        answer: 0,
        expEn: 'Once a fix is released, the vulnerability becomes public knowledge, turning a narrow secret into a widely automatable target against slow patchers.',
        expRu: 'После выхода обновления уязвимость становится публичной, позволяя злоумышленникам массово атаковать организации, задержавшиеся с патчингом.'
      },
      {
        num: 15,
        section: 'Attacks & Auth',
        topicRef: 'm05',
        qEn: 'A logged-in customer changes an invoice identifier parameter in a web request and receives another customer\'s PDF invoice without any extra authorization check. Which OWASP category does this illustrate?',
        qRu: 'Авторизованный клиент меняет идентификатор счёта в параметрах веб-запроса и получает PDF-счёт другого клиента без дополнительной проверки прав. Какую категорию OWASP иллюстрирует этот пример?',
        options: [
          'Cryptographic Failures, because the PDF file was not double-hashed with SHA-512',
          'Vulnerable Components, because the client browser lacked a hardware security key',
          'Security Logging Failures, because the user downloaded their own report twice',
          'Broken Access Control, because the server failed to enforce object-level ownership checks on the requested record'
        ],
        optionsRu: [
          'Криптографические сбои, поскольку PDF-файл не был дважды захеширован SHA-512',
          'Уязвимые компоненты, поскольку браузеру клиента не хватало аппаратного ключа',
          'Сбои журналирования, поскольку пользователь дважды скачал собственный отчёт',
          'Нарушение контроля доступа (Broken Access Control), поскольку сервер не проверил право владельца на запрошенную запись'
        ],
        answer: 3,
        expEn: 'Serving another user\'s record solely based on a client-supplied identifier is classic object-level Broken Access Control.',
        expRu: 'Выдача чужой записи по изменённому клиентом идентификатору — классический пример нарушения контроля доступа на уровне объектов.'
      },
      {
        num: 16,
        section: 'Attacks & Auth',
        topicRef: 'lec04',
        qEn: 'A popular, well-reviewed browser extension is sold to an undisclosed advertising firm, which pushes a silent auto-update to millions of users that begins harvesting session data. Why did users fail to notice?',
        qRu: 'Популярное расширение браузера с высокими оценками продаётся малоизвестной рекламной фирме, которая выпускает тихое автообновление и начинает собирать данные сессий. Почему пользователи этого не заметили?',
        options: [
          'Browser extensions run strictly inside isolated hardware enclaves unreachable by OS logs',
          'Existing trust, good historical reviews, and automatic update mechanisms bypassed fresh user scrutiny when ownership changed',
          'Browsers block extensions from requesting permissions unless the user connects over public Wi-Fi',
          'Selling an extension automatically revokes its manifest permissions and strips malicious code'
        ],
        optionsRu: [
          'Расширения браузера работают строго внутри аппаратных анклавов, недоступных для журналов ОС',
          'Накопленное доверие, старые положительные отзывы и автообновления обошли повторную проверку пользователя при смене владельца',
          'Браузеры запрещают расширениям запрашивать права, если компьютер не подключён к публичному Wi-Fi',
          'Продажа расширения автоматически отзывает его разрешения и удаляет вредоносный код'
        ],
        answer: 1,
        expEn: 'Extension ownership transfers abuse inherited user trust and silent auto-updates to pivot from benign software to unwanted or malicious behavior.',
        expRu: 'Смена владельца расширения злоупотребляет унаследованным доверием и тихими автообновлениями для скрытого внедрения вредоносной логики.'
      },
      {
        num: 17,
        section: 'Attacks & Auth',
        topicRef: 'lec02',
        qEn: 'During a remote-support scam, an attacker instructs a victim to install a legitimate, vendor-signed remote administration tool instead of custom malware. Why does this complicate detection?',
        qRu: 'В ходе мошенничества под видом техподдержки атакующий просит жертву установить легитимную, подписанную утилиту удалённого администрирования вместо самописного вредоносного ПО. Почему это затрудняет обнаружение?',
        options: [
          'Dual-use admin tools have valid signatures and legitimate business purposes, so signature-based antivirus rarely flags them on sight',
          'Signed remote administration tools automatically erase all Windows event logs upon installation',
          'Remote support software converts outbound connections into physical USB traffic',
          'Antivirus engines are mathematically unable to inspect any executable larger than 10 MB'
        ],
        optionsRu: [
          'Утилиты двойного назначения имеют валидные подписи и законное применение, поэтому сигнатурный антивирус редко блокирует их сразу',
          'Подписанные средства удалённого доступа автоматически стирают все журналы событий Windows при установке',
          'Программы удалённой поддержки превращают исходящий трафик в локальные USB-сигналы',
          'Антивирусные движки математически не способны проверять файлы размером более 10 МБ'
        ],
        answer: 0,
        expEn: 'Validly signed dual-use tools blend into normal administration and evade simple signature blocks, requiring behavioral and policy controls.',
        expRu: 'Подписанные инструменты двойного назначения маскируются под обычное администрирование и обходят сигнатуры, требуя поведенческого контроля.'
      },
      {
        num: 18,
        section: 'Crypto & PKI',
        topicRef: 'm15',
        qEn: 'A developer encrypts a confidential salary spreadsheet using the CFO\'s own PRIVATE key and emails it to the finance team. Why does this fail to protect confidentiality?',
        qRu: 'Разработчик шифрует конфиденциальную таблицу зарплат ПРИВАТНЫМ ключом финансового директора и рассылает её по почте. Почему это НЕ обеспечивает конфиденциальность?',
        options: [
          'Private keys can only protect files smaller than 1 kilobyte',
          'Encrypting with a private key permanently destroys the spreadsheet formatting',
          'Anyone holding the matching PUBLIC key can decrypt it, so it acts as proof of origin rather than secrecy',
          'Public-key algorithms cannot run on standard email attachments inside TLS'
        ],
        optionsRu: [
          'Приватные ключи могут защищать только файлы размером меньше 1 килобайта',
          'Шифрование приватным ключом необратимо портит структуру таблицы',
          'Любой владелец парного ОТКРЫТОГО ключа сможет её расшифровать — это даёт доказательство источника, а не секретность',
          'Асимметричные алгоритмы несовместимы с почтовыми вложениями внутри TLS'
        ],
        answer: 2,
        expEn: 'Transforming data with a private key is verifiable by anyone with the public key, providing authenticity/signing rather than confidentiality.',
        expRu: 'Преобразование приватным ключом может проверить любой владелец открытого ключа, что обеспечивает подлинность, а не тайну переписки.'
      },
      {
        num: 19,
        section: 'Crypto & PKI',
        topicRef: 'm15',
        qEn: 'Bob receives a contract encrypted solely with Bob\'s own PUBLIC key and signed by no one. What does this guarantee about who sent it?',
        qRu: 'Боб получает контракт, зашифрованный исключительно ОТКРЫТЫМ ключом самого Боба и никем не подписанный. Что это гарантирует об отправителе?',
        options: [
          'It proves Alice sent it, because only Alice knows Bob\'s public key',
          'It guarantees non-repudiation by the sender in a legal dispute',
          'It confirms the contract was approved by a trusted Certificate Authority',
          'Nothing about sender identity — anyone with Bob\'s public key could have encrypted and sent that file'
        ],
        optionsRu: [
          'Это доказывает, что файл отправила Алиса, так как только она знает открытый ключ Боба',
          'Это гарантирует неотказуемость отправителя в судебном споре',
          'Это подтверждает, что контракт одобрен доверенным центром сертификации',
          'Ничего — любой человек, имеющий открытый ключ Боба, мог зашифровать и отправить этот файл'
        ],
        answer: 3,
        expEn: 'Encrypting with a recipient\'s public key guarantees confidentiality for the recipient, not authenticity of the sender; a digital signature is needed to prove origin.',
        expRu: 'Шифрование открытым ключом получателя защищает только конфиденциальность, но не доказывает личность отправителя без цифровой подписи.'
      },
      {
        num: 20,
        section: 'Crypto & PKI',
        topicRef: 'm16',
        qEn: 'When signing a 20 GB database archive with an asymmetric digital signature, why does the signing tool compute a cryptographic hash first and sign only the fixed-size digest?',
        qRu: 'При создании цифровой подписи для архива базы данных размером 20 ГБ программа сначала считает криптографический хеш и подписывает только короткий дайджест. Зачем?',
        options: [
          'Hashing encrypts the entire 20 GB archive so recipients no longer need a decryption key',
          'Asymmetric math is slow and designed for small blocks, while signing the hash binds the integrity of the entire archive efficiently',
          'Digital signatures legally expire unless the file is compressed below 256 bytes first',
          'Signing a raw file directly exposes the recipient\'s public key to network eavesdroppers'
        ],
        optionsRu: [
          'Хеширование шифрует весь архив на 20 ГБ, избавляя получателей от необходимости иметь ключ',
          'Асимметричная математика медленная и рассчитана на малые блоки, а подпись хеша эффективно фиксирует целостность всего архива',
          'Цифровые подписи юридически недействительны для файлов тяжелее 256 байт',
          'Прямая подпись файла раскрывает открытый ключ получателя сетевым перехватчикам'
        ],
        answer: 1,
        expEn: 'Signing a compact cryptographic digest achieves high performance while preserving tamper detection across arbitrarily large files.',
        expRu: 'Подписание компактного хеша обеспечивает высокую скорость и надёжный контроль целостности файла любого размера.'
      },
      {
        num: 21,
        section: 'Crypto & PKI',
        topicRef: 'm16',
        qEn: 'A junior engineer claims "we encrypted user passwords with SHA-256 so our support desk can decrypt them whenever a user forgets their login." What is fundamentally wrong with that statement?',
        qRu: 'Младший инженер говорит: «Мы зашифровали пароли пользователей с помощью SHA-256, чтобы служба поддержки могла их расшифровывать при утере». В чём фундаментальная ошибка?',
        options: [
          'SHA-256 is a one-way, keyless cryptographic hash function — it produces an irreversible digest and cannot be decrypted',
          'SHA-256 only works when combined with a shared symmetric AES key stored in the browser',
          'SHA-256 is reversible only by the Certificate Authority that issued the domain certificate',
          'SHA-256 produces variable-length plaintext output that changes every time the server restarts'
        ],
        optionsRu: [
          'SHA-256 — это односторонняя бесключевая хеш-функция: она даёт необратимый дайджест, который нельзя расшифровать',
          'SHA-256 работает только в паре с симметричным ключом AES в браузере',
          'SHA-256 может быть расшифрован только центром сертификации, выдавшим сертификат домена',
          'SHA-256 выдаёт открытый текст переменной длины, меняющийся после каждой перезагрузки'
        ],
        answer: 0,
        expEn: 'Hashing is one-way verification without a decryption key, unlike reversible encryption.',
        expRu: 'Хеширование предназначено для односторонней проверки без ключа расшифрования, в отличие от обратимого шифрования.'
      },
      {
        num: 22,
        section: 'Crypto & PKI',
        topicRef: 'm16',
        qEn: 'Why were MD5 and SHA-1 deprecated for digital signatures and certificates in modern security standards?',
        qRu: 'Почему алгоритмы MD5 и SHA-1 были выведены из употребления для цифровых подписей и сертификатов в современных стандартах?',
        options: [
          'Their output digests grow infinitely larger as the input document gets longer',
          'They require an active internet connection to verify every local hash calculation',
          'They are vulnerable to practical collision attacks, letting two different files share the exact same digest',
          'They are too slow for modern CPUs compared to RSA signing operations'
        ],
        optionsRu: [
          'Размер их выходного хеша бесконечно растёт вместе с длиной исходного документа',
          'Они требуют постоянного доступа в интернет для локальной проверки каждого хеша',
          'Они уязвимы к практическим коллизиям, позволяющим двум разным файлам получить одинаковый хеш',
          'Они слишком медленные для современных процессоров по сравнению с подписью RSA'
        ],
        answer: 2,
        expEn: 'Broken collision resistance lets attackers forge distinct inputs producing identical MD5 or SHA-1 digests, undermining signature trust.',
        expRu: 'Утрата стойкости к коллизиям позволяет создать два разных документа с одинаковым хешем MD5 или SHA-1, подрывая доверие к подписи.'
      },
      {
        num: 23,
        section: 'Crypto & PKI',
        topicRef: 'm16',
        qEn: 'Adding a unique random salt to every user password before hashing is a standard defense. Which threat does a salt NOT stop on its own?',
        qRu: 'Добавление уникальной случайной соли к каждому паролю перед хешированием — стандартная мера защиты. Какую угрозу соль НЕ останавливает сама по себе?',
        options: [
          'Pre-computed rainbow-table lookups against the whole leaked database at once',
          'Online password guessing or phishing against a live login form',
          'Identical passwords belonging to two different users producing the exact same stored hash',
          'Comparing two stolen databases from different services to spot matching unsalted hashes'
        ],
        optionsRu: [
          'Поиск по заранее вычисленным радужным таблицам сразу для всей утёкшей базы',
          'Онлайн-подбор паролей или фишинг на работающей форме входа',
          'Совпадение сохранённых хешей у двух пользователей с одинаковым паролем',
          'Сравнение двух утёкших баз разных сервисов для поиска одинаковых несолёных хешей'
        ],
        answer: 1,
        expEn: 'Salts protect stored hashes against pre-computation and duplicate detection, not against live phishing or online brute-force attempts.',
        expRu: 'Соль защищает хранимые хеши от предвычисленных таблиц и совпадений, но не спасает от фишинга или онлайн-перебора на форме входа.'
      },
      {
        num: 24,
        section: 'Crypto & PKI',
        topicRef: 'm15',
        qEn: 'Why do protocols like TLS combine asymmetric cryptography with symmetric cryptography (hybrid encryption) instead of picking just one?',
        qRu: 'Почему протоколы вроде TLS объединяют асимметричную и симметричную криптографию (гибридное шифрование), а не используют только один тип?',
        options: [
          'Symmetric ciphers cannot encrypt binary data such as images or video streams',
          'Asymmetric encryption requires zero CPU power while symmetric encryption requires a public Certificate Authority',
          'Hybrid encryption eliminates the need for any random numbers or session keys altogether',
          'Asymmetric crypto solves secure key exchange over untrusted networks, while symmetric crypto encrypts bulk traffic fast'
        ],
        optionsRu: [
          'Симметричные шифры не умеют шифровать бинарные данные, такие как изображения и видео',
          'Асимметричное шифрование не нагружает процессор, а симметричное требует публичного центра сертификации',
          'Гибридное шифрование полностью избавляет от необходимости в случайных числах и сессионных ключах',
          'Асимметричная криптография решает безопасный обмен ключом в недоверенной сети, а симметричная быстро шифрует основной трафик'
        ],
        answer: 3,
        expEn: 'Hybrid encryption pairs asymmetric key establishment with high-speed symmetric encryption for bulk payload data.',
        expRu: 'Гибридная схема сочетает асимметричный обмен ключами с быстрым симметричным шифрованием основного объёма данных.'
      },
      {
        num: 25,
        section: 'Crypto & PKI',
        topicRef: 'm17',
        qEn: 'A server\'s private TLS authentication key is stolen today after months of encrypted traffic were recorded by a passive eavesdropper. If the protocol enforced Perfect Forward Secrecy (PFS), what is protected?',
        qRu: 'Сегодня украден приватный ключ TLS-сервера, при том что пассивный перехватчик месяцами записывал зашифрованный трафик. Если протокол обеспечивал Perfect Forward Secrecy (PFS), что остаётся защищённым?',
        options: [
          'Past recorded sessions remain undecryptable because each session negotiated a unique ephemeral key',
          'Future impersonation attacks become mathematically impossible even before revoking the leaked certificate',
          'Plaintext data stored inside an unencrypted backend SQL database is automatically masked',
          'Users connecting with outdated stolen passwords are automatically logged out'
        ],
        optionsRu: [
          'Прошлые записанные сессии остаются нечитаемыми, так как для каждой создавался отдельный эфемерный ключ',
          'Будущая подмена сервера становится невозможной даже до отзыва украденного сертификата',
          'Открытые данные в незашифрованной SQL-базе автоматически скрываются',
          'Пользователи со старыми украденными паролями автоматически разлогиниваются'
        ],
        answer: 0,
        expEn: 'Forward Secrecy protects past recorded traffic against later long-term key compromise via disposable per-session keys.',
        expRu: 'Forward Secrecy защищает ранее перехваченный трафик при будущей утечке долгосрочного ключа за счёт одноразовых сессионных ключей.'
      },
      {
        num: 26,
        section: 'Crypto & PKI',
        topicRef: 'm17',
        qEn: 'How does Post-Compromise Security (PCS) in modern encrypted messaging differ from Forward Secrecy (FS)?',
        qRu: 'Чем Post-Compromise Security (PCS) в современных мессенджерах отличается от Forward Secrecy (FS)?',
        options: [
          'PCS eliminates the need to verify sender identity keys on the first message',
          'PCS only applies to data stored on physical paper backups in a bank vault',
          'FS protects past messages before a key leak, whereas PCS heals secrecy for future messages after a compromise ends',
          'FS replaces hashing with compression, whereas PCS permanently locks old chats forever'
        ],
        optionsRu: [
          'PCS устраняет необходимость проверять ключи собеседника при первом сообщении',
          'PCS относится исключительно к данным на бумажных резервных копиях в хранилище',
          'FS защищает прошлые сообщения до утечки ключа, а PCS восстанавливает тайну будущих сообщений после окончания компрометации',
          'FS заменяет хеширование сжатием, а PCS навсегда блокирует старые чаты'
        ],
        answer: 2,
        expEn: 'Forward Secrecy looks backward to protect prior sessions, while Post-Compromise Security ratchets forward to restore confidentiality after exposure.',
        expRu: 'Forward Secrecy защищает прошлые сессии от будущей утечки, а Post-Compromise Security восстанавливает секретность будущих сообщений после компрометации.'
      },
      {
        num: 27,
        section: 'Crypto & PKI',
        topicRef: 'm17',
        qEn: 'A state actor collects encrypted financial traffic today hoping a future quantum computer will break it years later ("Harvest Now, Decrypt Later"). Which cryptographic layer is most urgently threatened first?',
        qRu: 'Крупный злоумышленник записывает зашифрованный финансовый трафик сегодня в расчёте взломать его будущим квантовым компьютером («собирай сейчас, расшифруй позже»). Какой слой криптографии под угрозой в первую очередь?',
        options: [
          'Unencrypted plaintext tables sitting in public marketing web pages',
          'Current asymmetric key-exchange algorithms protecting long-term confidentiality of recorded sessions',
          'Physical security turnstiles at the entrance to a server room',
          'Local file permission bits assigned to temporary log folders'
        ],
        optionsRu: [
          'Незашифрованные таблицы в открытом доступе на маркетинговом сайте',
          'Текущие асимметричные алгоритмы обмена ключами, от которых зависит тайна записанных сессий',
          'Физические турникеты на входе в серверную комнату',
          'Права доступа к временным папкам с журналами'
        ],
        answer: 1,
        expEn: 'Large-scale quantum advances primarily threaten classical asymmetric key exchange and signatures, motivating migration to post-quantum cryptography.',
        expRu: 'Квантовые вычисления в первую очередь угрожают классическому асимметричному обмену ключами и подписям, стимулируя переход на постквантовые алгоритмы.'
      },
      {
        num: 28,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'A company splits its master recovery secret using a (3, 5) Shamir Secret Sharing threshold scheme across five executives. What happens if two shares are stolen AND three different shares are permanently lost in a fire?',
        qRu: 'Компания разделила мастер-ключ восстановления по пороговой схеме Шамира (3 из 5) между пятью руководителями. Что произойдёт, если 2 доли украдут, а 3 другие безвозвратно сгорят при пожаре?',
        options: [
          'The thief reconstructs 40 percent of the secret, while the company recovers the full key from the remaining two shares',
          'The thief immediately recovers the entire master secret because two shares reveal half the key bits',
          'The system automatically downgrades to a (2, 5) threshold so business operations continue',
          'The two stolen shares leak zero information about the secret, yet losing three shares leaves fewer than three and makes recovery impossible'
        ],
        optionsRu: [
          'Вор восстанавливает 40 процентов секрета, а компания восстанавливает ключ по оставшимся двум долям',
          'Вор сразу получает весь мастер-секрет, так как две доли раскрывают половину битов ключа',
          'Система автоматически понижает порог до (2 из 5), чтобы работа компании не остановилась',
          'Две украденные доли не дают никакой информации о секрете, но потеря трёх долей делает восстановление невозможным'
        ],
        answer: 3,
        expEn: 'In a (3, 5) threshold scheme, fewer than 3 shares reveal nothing mathematically and also cannot reconstruct the secret.',
        expRu: 'В пороговой схеме (3 из 5) меньше трёх долей математически не раскрывают секрет и не позволяют его восстановить.'
      },
      {
        num: 29,
        section: 'Crypto & PKI',
        topicRef: 'm15',
        qEn: 'A startup keeps its custom encryption algorithm completely secret so researchers cannot inspect it, arguing that secrecy makes it unbreakable. Which core principle does this violate?',
        qRu: 'Стартап держит свой самописный алгоритм шифрования в полном секрете, чтобы исследователи не могли его изучить, утверждая, что это делает его невзламываемым. Какой базовый принцип это нарушает?',
        options: [
          'Kerckhoffs\'s principle: a cryptosystem should remain secure even if the algorithm is public, as long as the key stays secret',
          'Least Privilege: encryption algorithms must always run with root permissions',
          'Separation of Duties: the same person must write both the cipher and the password policy',
          'Defense in Depth: every network must replace standard AES with proprietary secrecy'
        ],
        optionsRu: [
          'Принцип Керкгоффса: криптосистема должна оставаться стойкой при известном алгоритме, если секретен ключ',
          'Принцип наименьших привилегий: алгоритмы шифрования обязаны работать с правами root',
          'Разделение обязанностей: один человек должен писать и шифр, и политику паролей',
          'Глубокая защита: любая сеть должна заменить стандарт AES закрытым алгоритмом'
        ],
        answer: 0,
        expEn: 'Kerckhoffs\'s principle favors publicly vetted algorithms with secret keys over fragile security through obscurity.',
        expRu: 'Принцип Керкгоффса ставит проверенные открытые алгоритмы с секретным ключом выше хрупкой «безопасности через неизвестность».'
      },
      {
        num: 30,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'What systemic transparency mechanism emerged after high-profile Certificate Authority breaches like DigiNotar (2011) so domain owners can spot unauthorized certificates issued for their domains?',
        qRu: 'Какой системный механизм прозрачности появился после громких взломов центров сертификации вроде DigiNotar (2011), чтобы владельцы доменов могли замечать несанкционированные сертификаты?',
        options: [
          'A global ban forbidding organizations from running private internal certificate authorities',
          'Certificate Transparency (CT) public append-only logs that record issued public TLS certificates for monitoring',
          'Storing every website\'s private key inside a single global DNS text record',
          'Replacing all TLS certificates worldwide with static self-signed browser pop-ups'
        ],
        optionsRu: [
          'Глобальный запрет организациям использовать частные внутренние центры сертификации',
          'Публичные журналы Certificate Transparency (CT) только для дозаписи, фиксирующие выпущенные TLS-сертификаты',
          'Хранение приватных ключей всех сайтов в единой глобальной текстовой записи DNS',
          'Замена всех сертификатов TLS в мире на статические самоподписанные предупреждения браузера'
        ],
        answer: 1,
        expEn: 'Certificate Transparency provides public, tamper-evident append-only logs so mis-issued certificates can be detected promptly.',
        expRu: 'Certificate Transparency ведёт публичные журналы только для дозаписи, позволяя быстро выявлять ошибочно или тайно выпущенные сертификаты.'
      },
      {
        num: 31,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'In 2019, major browsers blocked a government-issued root Certificate Authority in Kazakhstan from their trust stores. Why is installing an untrusted root CA on user devices such a severe privacy risk?',
        qRu: 'В 2019 году крупные браузеры заблокировали государственный корневой сертификат в Казахстане. Почему установка недоверенного корневого CA на устройства пользователей несёт критический риск приватности?',
        options: [
          'A root CA disables local disk encryption and wipes browser bookmarks on reboot',
          'A root CA automatically exposes BIOS firmware passwords over local Wi-Fi',
          'A trusted root CA lets its operator silently sign fake certificates for any domain and intercept HTTPS/TLS traffic',
          'A root CA slows down symmetric AES-256 calculations by modifying CPU clock speeds'
        ],
        optionsRu: [
          'Корневой CA отключает шифрование диска и удаляет закладки браузера при перезагрузке',
          'Корневой CA автоматически передаёт пароли BIOS по локальному Wi-Fi',
          'Доверенный корневой CA позволяет подписывать поддельные сертификаты для любого домена и скрытно перехватывать трафик HTTPS/TLS',
          'Корневой CA замедляет вычисления AES-256 за счёт изменения частоты процессора'
        ],
        answer: 2,
        expEn: 'Any trusted root CA can mint valid-looking certificates for arbitrary domains, enabling transparent man-in-the-middle TLS interception.',
        expRu: 'Любой доверенный корневой CA может выпускать сертификаты для произвольных доменов, обеспечивая скрытый перехват TLS-трафика.'
      },
      {
        num: 32,
        section: 'Crypto & PKI',
        topicRef: 'm16',
        qEn: 'In the famous Sony PlayStation 3 ECDSA signing failure, the vendor reused the exact same random per-signature nonce across different firmware signatures. What catastrophic outcome followed?',
        qRu: 'В известной ошибке подписи ECDSA на Sony PlayStation 3 производитель использовал одно и то же случайное число (nonce) для разных подписей прошивки. Какое катастрофическое последствие это вызвало?',
        options: [
          'Attackers algebraically recovered the vendor\'s private signing key from just two signatures using the reused nonce',
          'The console hard drive lost its backup partition but the private key remained safe',
          'All legitimate games stopped loading until players switched to shorter MD5 hashes',
          'Symmetric Wi-Fi traffic slowed down because TLS switched from AES to SHA-1'
        ],
        optionsRu: [
          'Исследователи алгебраически вычислили приватный ключ подписи всего по двум подписям с одинаковым nonce',
          'Жёсткий диск консоли потерял резервный раздел, но приватный ключ остался в безопасности',
          'Все легитимные игры перестали запускаться до перехода на более короткий хеш MD5',
          'Трафик Wi-Fi замедлился из-за переключения TLS с AES на SHA-1'
        ],
        answer: 0,
        expEn: 'Reusing a per-signature nonce in ECDSA exposes the private signing key through straightforward algebraic deduction.',
        expRu: 'Повторное использование случайного nonce в подписи ECDSA позволяет напрямую вычислить приватный ключ подписи.'
      },
      {
        num: 33,
        section: 'Crypto & PKI',
        topicRef: 'm19',
        qEn: 'Among the three classic data states — at Rest, in Transit, and in Use — why is Data in Use generally the hardest to protect with standard cryptography?',
        qRu: 'Среди трёх классических состояний данных — в покое, при передаче и при обработке — почему данные при обработке (Data in Use) сложнее всего защищать обычным шифрованием?',
        options: [
          'Data in Use never leaves physical removable USB drives inside locked safes',
          'Operating systems prohibit TLS encryption whenever a database server runs more than one process',
          'Hashing algorithms cannot run on files larger than CPU register width',
          'Standard CPUs must decrypt data into volatile RAM to compute on it, leaving it exposed to memory-level risks without specialized tech'
        ],
        optionsRu: [
          'Данные при обработке никогда не покидают съёмные USB-накопители внутри сейфов',
          'Операционные системы запрещают шифрование TLS при запуске более одного процесса БД',
          'Алгоритмы хеширования не работают с файлами больше разрядности регистра процессора',
          'Обычные процессоры должны расшифровывать данные в ОЗУ для вычислений, поэтому они уязвимы в памяти без специальных технологий'
        ],
        answer: 3,
        expEn: 'Processing normally requires plaintext in CPU registers and RAM, so protecting Data in Use demands confidential computing or specialized cryptography.',
        expRu: 'Вычисления обычно требуют открытых данных в регистрах и ОЗУ, поэтому защита Data in Use нуждается в конфиденциальных вычислениях или спецкриптографии.'
      },
      {
        num: 34,
        section: 'Crypto & PKI',
        topicRef: 'm19',
        qEn: 'A SaaS startup assures customers "all your records are completely safe if our database disk is stolen, because our API uses HTTPS/TLS everywhere." Why is this assurance flawed?',
        qRu: 'SaaS-стартап уверяет клиентов: «Ваши записи в полной безопасности при краже диска базы данных, ведь наш API везде использует HTTPS/TLS». В чём ошибка?',
        options: [
          'HTTPS/TLS only authenticates browser extensions and never encrypts web requests',
          'TLS protects Data in Transit on the network, NOT Data at Rest stored on disk inside the database',
          'TLS automatically encrypts database backups, so only the live RAM requires protection',
          'Database storage engines reject all SQL queries arriving over encrypted API connections'
        ],
        optionsRu: [
          'HTTPS/TLS проверяет только расширения браузера и никогда не шифрует веб-запросы',
          'TLS защищает данные при передаче по сети (Data in Transit), но НЕ данные в покое на диске БД (Data at Rest)',
          'TLS автоматически шифрует резервные копии базы данных, поэтому защищать нужно только ОЗУ',
          'СУБД отклоняют все SQL-запросы, поступающие через зашифрованные API-соединения'
        ],
        answer: 1,
        expEn: 'TLS encrypts data strictly between network endpoints; stored records require separate Data-at-Rest encryption and proper key management.',
        expRu: 'TLS шифрует трафик только на участке передачи; хранимые записи требуют отдельного шифрования на диске и управления ключами.'
      },
      {
        num: 35,
        section: 'Access, Risk & Governance',
        topicRef: 'm12',
        qEn: 'Match the three security control types to the right examples: (1) enforcing MFA at login, (2) analyzing SIEM logs and IDS alerts, (3) restoring corrupted servers from offline backups.',
        qRu: 'Сопоставьте три типа мер безопасности с примерами: (1) требование MFA при входе, (2) анализ журналов SIEM и уведомлений IDS, (3) восстановление серверов из офлайн-копий.',
        options: [
          '(1) Preventive, (2) Detective, (3) Corrective',
          '(1) Detective, (2) Corrective, (3) Preventive',
          '(1) Corrective, (2) Preventive, (3) Detective',
          '(1) Deterrent, (2) Preventive, (3) Compensating'
        ],
        optionsRu: [
          '(1) Превентивная, (2) Детективная, (3) Корректирующая',
          '(1) Детективная, (2) Корректирующая, (3) Превентивная',
          '(1) Корректирующая, (2) Превентивная, (3) Детективная',
          '(1) Сдерживающая, (2) Превентивная, (3) Компенсирующая'
        ],
        answer: 0,
        expEn: 'Preventive controls block incidents (MFA), detective controls spot them (SIEM/IDS), and corrective controls restore normal state (backups).',
        expRu: 'Превентивные меры предотвращают инцидент (MFA), детективные выявляют его (SIEM/IDS), а корректирующие восстанавливают систему (резервные копии).'
      },
      {
        num: 36,
        section: 'Access, Risk & Governance',
        topicRef: 'm13',
        qEn: 'In a classified defense lab, even the file author cannot grant a colleague access to a document labeled "Top Secret" unless the OS verifies the colleague holds matching clearance. Which access control model is enforced?',
        qRu: 'В закрытой оборонной лаборатории даже автор файла не может дать коллеге доступ к документу с грифом «Совершенно секретно», пока ОС не проверит соответствующий уровень допуска. Какая это модель контроля доступа?',
        options: [
          'DAC (Discretionary Access Control), where the file owner freely shares permissions',
          'RBAC (Role-Based Access Control), where users edit their own security labels',
          'ABAC (Attribute-Based Access Control), where only office Wi-Fi speed is evaluated',
          'MAC (Mandatory Access Control), where the system centrally enforces security labels and clearances'
        ],
        optionsRu: [
          'DAC (дискреционный контроль), где владелец файла сам свободно раздаёт права',
          'RBAC (ролевой контроль), где пользователи сами меняют свои метки секретности',
          'ABAC (атрибутивный контроль), где проверяется только скорость офисного Wi-Fi',
          'MAC (мандатный контроль), где система централизованно применяет метки секретности и уровни допуска'
        ],
        answer: 3,
        expEn: 'MAC prevents owners from overriding centrally enforced sensitivity labels, unlike owner-managed DAC.',
        expRu: 'MAC не позволяет владельцу обойти централизованно заданные метки секретности, в отличие от DAC.'
      },
      {
        num: 37,
        section: 'Access, Risk & Governance',
        topicRef: 'm13',
        qEn: 'An employee transfers from Sales to Support and later to Finance, keeping every old system permission from prior teams without ever exploiting a bug. How does this differ from privilege escalation?',
        qRu: 'Сотрудник перешёл из продаж в поддержку, затем в финансы и сохранил все старые права без какой-либо эксплуатации уязвимостей. Чем это отличается от повышения привилегий (privilege escalation)?',
        options: [
          'It is privilege escalation, because keeping old rights requires running an exploit script',
          'It is mandatory access labeling enforced automatically by the operating system kernel',
          'It is privilege creep — gradual accumulation of excessive legitimate permissions over time rather than exploiting a flaw',
          'It is an orphaned account, because the employee changed office floors during the transfer'
        ],
        optionsRu: [
          'Это повышение привилегий, потому что сохранение старых прав требует запуска эксплойта',
          'Это мандатное присвоение меток, автоматически выполняемое ядром ОС',
          'Это разрастание привилегий (privilege creep) — постепенное накопление лишних прав без эксплуатации уязвимостей',
          'Это осиротевшая учётная запись, так как сотрудник переехал на другой этаж'
        ],
        answer: 2,
        expEn: 'Privilege creep accumulates stale rights across legitimate job changes, whereas privilege escalation exploits a flaw or misconfiguration.',
        expRu: 'Privilege creep накапливает устаревшие права при переводах внутри компании, а privilege escalation использует уязвимость или ошибку настройки.'
      },
      {
        num: 38,
        section: 'Access, Risk & Governance',
        topicRef: 'm13',
        qEn: 'Six months after a contractor finishes a project and leaves, their VPN account stays active with no owner monitoring its logins. How should this account be classified?',
        qRu: 'Через полгода после завершения проекта и ухода подрядчика его VPN-аккаунт остаётся активным, и никто не отслеживает его входы. Как классифицируется такая учётная запись?',
        options: [
          'Orphaned account, representing an unmonitored residual access path left after offboarding',
          'Shared account, because contractors occasionally collaborate in the same Slack channel',
          'Break-glass emergency account protected under formal dual-custody approval',
          'Service principal automatically rotated every 24 hours by the identity provider'
        ],
        optionsRu: [
          'Осиротевшая (orphaned) учётная запись — неконтролируемый остаточный канал доступа после завершения работы',
          'Общая (shared) учётная запись, так как подрядчики иногда общаются в одном чате',
          'Аварийная учётная запись break-glass под строгим контролем двух лиц',
          'Сервисный субъект, чьи ключи автоматически обновляются каждые 24 часа'
        ],
        answer: 0,
        expEn: 'Orphaned accounts belong to departed staff or ended projects and remain active without active ownership or review.',
        expRu: 'Осиротевшие учётные записи остаются активными после ухода сотрудника или закрытия проекта без владельца и контроля.'
      },
      {
        num: 39,
        section: 'Access, Risk & Governance',
        topicRef: 'm13',
        qEn: 'An accountant can initiate a wire transfer but a separate finance manager must approve it before any funds move. Which principle is being enforced here, and why is it NOT simply Least Privilege?',
        qRu: 'Бухгалтер может создать платёжное поручение, но для отправки денег требуется подтверждение финансового директора. Какой принцип здесь применяется и почему это НЕ просто принцип наименьших привилегий?',
        options: [
          'Need-to-Know, because it hides bank routing numbers from the company database administrator',
          'Separation of Duties, because it splits a critical transaction across two distinct roles to prevent fraud or single-person error',
          'Mandatory Access Control, because bank transfers require military-style document labels',
          'Kerckhoffs\'s principle, because the payment protocol must remain publicly documented'
        ],
        optionsRu: [
          'Need-to-Know, поскольку оно скрывает банковские реквизиты от администратора БД',
          'Разделение обязанностей (Separation of Duties), поскольку критическая операция делится между двумя ролями для предотвращения мошенничества и ошибок',
          'Мандатный контроль доступа, поскольку банковские переводы требуют военных меток секретности',
          'Принцип Керкгоффса, поскольку протокол оплаты должен быть открыто задокументирован'
        ],
        answer: 1,
        expEn: 'Separation of Duties prevents any single individual from both initiating and approving a high-impact action.',
        expRu: 'Разделение обязанностей не позволяет одному сотруднику одновременно инициировать и утверждать критическую операцию.'
      },
      {
        num: 40,
        section: 'Access, Risk & Governance',
        topicRef: 'm14',
        qEn: 'A company lets remote employees skip authentication for internal apps as soon as they connect to the office Wi-Fi or corporate VPN. Why does this directly violate Zero Trust?',
        qRu: 'Компания позволяет сотрудникам не проходить аутентификацию во внутренних приложениях сразу после подключения к офисному Wi-Fi или VPN. Почему это напрямую нарушает Zero Trust?',
        options: [
          'Zero Trust requires employees to work strictly from air-gapped desktop computers',
          'Zero Trust bans using TLS encryption inside internal corporate networks',
          'Zero Trust forbids assigning role-based permissions to cloud SaaS applications',
          'Zero Trust assumes network location never grants implicit trust — every request must be verified continuously'
        ],
        optionsRu: [
          'Zero Trust требует, чтобы все сотрудники работали только за изолированными ПК без сети',
          'Zero Trust запрещает применять шифрование TLS внутри корпоративной сети',
          'Zero Trust запрещает назначать ролевые права для облачных SaaS-приложений',
          'Zero Trust исходит из того, что положение в сети не даёт доверия — каждый запрос нужно проверять постоянно'
        ],
        answer: 3,
        expEn: 'Zero Trust replaces perimeter-based implicit trust with continuous per-request verification of identity, device posture, and policy.',
        expRu: 'Zero Trust заменяет неявное доверие периметру непрерывной проверкой личности, устройства и политик для каждого запроса.'
      },
      {
        num: 41,
        section: 'Access, Risk & Governance',
        topicRef: 'm11',
        qEn: 'In the STRIDE threat modeling framework, an internal user deletes a customer invoice and falsely claims "I never touched it," and the system has no audit log to disprove them. Which STRIDE threat occurred?',
        qRu: 'В модели угроз STRIDE внутренний пользователь удаляет счёт клиента и заявляет: «Я его не трогал», а в системе нет журнала аудита, чтобы это опровергнуть. Какая это угроза STRIDE?',
        options: [
          'Spoofing, because the user pretended to be an external DNS server',
          'Information Disclosure, because the invoice was emailed publicly',
          'Repudiation, because missing trustworthy logs let the actor deny performing the action',
          'Denial of Service, because the database server CPU reached 100 percent'
        ],
        optionsRu: [
          'Spoofing (подмена), поскольку пользователь притворился внешним DNS-сервером',
          'Information Disclosure (раскрытие информации), поскольку счёт отправили публично',
          'Repudiation (отказ от действий), поскольку отсутствие надёжных журналов позволяет отрицать факт операции',
          'Denial of Service (отказ в обслуживании), поскольку CPU базы данных достиг 100 процентов'
        ],
        answer: 2,
        expEn: 'Repudiation arises when a system lacks reliable audit evidence to tie an action back to the actor who performed it.',
        expRu: 'Угроза Repudiation возникает, когда отсутствие надёжных журналов позволяет пользователю отрицать выполненное действие.'
      },
      {
        num: 42,
        section: 'Access, Risk & Governance',
        topicRef: 'm11',
        qEn: 'A security team must fix one issue today: (A) an actively exploited, internet-facing API bug rated CVSS 7.8, or (B) a CVSS 9.8 bug on a strictly air-gapped lab VM with no sensitive data. Which should come FIRST and why?',
        qRu: 'Команда безопасности должна срочно устранить одну проблему сегодня: (A) активно эксплуатируемую уязвимость внешнего API с CVSS 7.8 или (B) уязвимость с CVSS 9.8 на изолированной лабораторной ВМ без ценных данных. Что исправить ПЕРВЫМ?',
        options: [
          'Fix A first, because real-world risk prioritizes active exploitation and internet exposure over raw CVSS severity alone',
          'Fix B first, because a higher numeric CVSS score always guarantees a higher financial loss',
          'Fix B first, because air-gapped lab machines automatically receive the highest public exploit traffic',
          'Defer both issues equally until an external auditor visits at year end'
        ],
        optionsRu: [
          'Сначала A, поскольку реальный риск учитывает активную эксплуатацию и доступность из интернета, а не только голый балл CVSS',
          'Сначала B, поскольку более высокий балл CVSS всегда гарантирует больший финансовый ущерб',
          'Сначала B, поскольку изолированные лабораторные машины автоматически получают максимум атак из сети',
          'Отложить обе проблемы до ежегодной проверки внешнего аудитора'
        ],
        answer: 0,
        expEn: 'CVSS measures technical severity, while risk-based prioritization weighs exposure, active exploitation, and asset criticality.',
        expRu: 'CVSS отражает лишь техническую тяжесть, тогда как приоритизация по риску учитывает доступность, активную эксплуатацию и ценность актива.'
      },
      {
        num: 43,
        section: 'Access, Risk & Governance',
        topicRef: 'm11',
        qEn: 'A risk would cause an estimated annual loss of 25,000 USD if unmitigated. Management is considering a security control costing 40,000 USD per year that reduces the loss to zero. Why does pure cost-benefit analysis reject it?',
        qRu: 'Ожидаемый годовой ущерб от риска составляет 25 000 USD. Руководство рассматривает меру защиты стоимостью 40 000 USD в год, полностью обнуляющую ущерб. Почему анализ затрат и выгод отклонит её?',
        options: [
          'Because controls must eliminate risk only through cyber insurance rather than technology',
          'Because a safeguard is financially justified only when its annual cost is less than or equal to the annual loss it prevents',
          'Because any control costing more than 10,000 USD automatically violates compliance rules',
          'Because residual risk must always exceed inherent risk after deploying a safeguard'
        ],
        optionsRu: [
          'Потому что риски можно закрывать только киберстраховкой, а не техническими мерами',
          'Потому что мера защиты экономически оправдана, только если её годовая стоимость не превышает предотвращаемый годовой ущерб',
          'Потому что любая мера дороже 10 000 USD автоматически нарушает комплаенс',
          'Потому что остаточный риск всегда должен быть выше изначального после внедрения защиты'
        ],
        answer: 1,
        expEn: 'Spending 40,000 USD per year to prevent 25,000 USD in expected annual loss yields a negative net security benefit.',
        expRu: 'Трата 40 000 USD в год ради предотвращения ущерба в 25 000 USD даёт отрицательную экономическую выгоду.'
      },
      {
        num: 44,
        section: 'Access, Risk & Governance',
        topicRef: 'm11',
        qEn: 'Before installing MFA and WAF controls, an online store faces high inherent risk. After deploying those controls, some small chance of fraud still remains. What is that remaining level called?',
        qRu: 'До внедрения MFA и WAF интернет-магазин несёт высокий изначальный риск. После развёртывания этих мер небольшая вероятность мошенничества всё равно остаётся. Как называется этот оставшийся уровень?',
        options: [
          'Inherent risk, because the vulnerability predated the control deployment',
          'Risk appetite, because management wrote down the company mission statement',
          'Total asset value, because backups were excluded from the budget',
          'Residual risk, representing the risk remaining after safeguards are applied'
        ],
        optionsRu: [
          'Изначальный риск (inherent risk), так как уязвимость существовала до внедрения защиты',
          'Риск-аппетит (risk appetite), так как руководство утвердило миссию компании',
          'Полная стоимость актива, так как резервные копии не вошли в бюджет',
          'Остаточный риск (residual risk) — уровень риска, сохраняющийся после применения мер защиты'
        ],
        answer: 3,
        expEn: 'Residual risk is the exposure left after controls mitigate inherent risk; it is then compared against organizational risk appetite.',
        expRu: 'Остаточный риск — это уровень угрозы после внедрения мер защиты, который сопоставляют с допустимым риск-аппетитом.'
      },
      {
        num: 45,
        section: 'Access, Risk & Governance',
        topicRef: 'm11',
        qEn: 'A mid-sized clinic buys a cyber insurance policy to cover legal fees and ransom-related recovery costs if a breach occurs. Which risk treatment strategy is this?',
        qRu: 'Средняя клиника покупает полис киберстрахования для покрытия юридических расходов и восстановления при возможной утечке. Какая это стратегия обработки риска?',
        options: [
          'Risk avoidance, because the clinic shuts down its electronic health record system permanently',
          'Risk acceptance, because the clinic ignores the issue without any financial backup',
          'Risk transfer (sharing), because financial consequences are shifted contractually to an insurer',
          'Risk mitigation, because an insurance policy patches software bugs automatically'
        ],
        optionsRu: [
          'Избегание риска (avoidance), поскольку клиника навсегда закрывает систему электронных карт',
          'Принятие риска (acceptance), поскольку клиника игнорирует угрозу без финансовой подушки',
          'Передача риска (transfer), поскольку финансовые последствия по договору перекладываются на страховщика',
          'Снижение риска (mitigation), поскольку страховка автоматически исправляет ошибки в ПО'
        ],
        answer: 2,
        expEn: 'Cyber insurance shifts financial impact to a third party via risk transfer, though it does not prevent the incident itself.',
        expRu: 'Киберстрахование перекладывает финансовый ущерб на третью сторону (передача риска), хотя само по себе не предотвращает инцидент.'
      },
      {
        num: 46,
        section: 'Access, Risk & Governance',
        topicRef: 'm11',
        qEn: 'A hospital leadership team maps out which clinical processes are most critical, estimates how much downtime each can tolerate, and sets recovery priorities before any disaster strikes. What is this exercise?',
        qRu: 'Руководство больницы определяет наиболее критичные клинические процессы, оценивает допустимое время простоя и задаёт приоритеты восстановления до наступления аварии. Что это за процедура?',
        options: [
          'Business Impact Analysis (BIA), which identifies critical functions, downtime impact, and recovery objectives',
          'Penetration testing, which attempts authorized exploitation against live patient servers',
          'Dynamic malware sandboxing, which inspects suspicious email attachments',
          'TLS certificate pinning, which hardcodes server keys inside mobile applications'
        ],
        optionsRu: [
          'Анализ влияния на бизнес (BIA), выявляющий критичные функции, ущерб от простоя и цели восстановления',
          'Тестирование на проникновение, проверяющее серверы с санкционированной эксплуатацией уязвимостей',
          'Динамическая песочница, анализирующая подозрительные вложения электронной почты',
          'Закрепление сертификатов TLS, фиксирующее ключи сервера в мобильных приложениях'
        ],
        answer: 0,
        expEn: 'A BIA focuses on operational criticality, outage impacts, and recovery priorities rather than active technical vulnerability exploitation.',
        expRu: 'BIA оценивает критичность бизнес-процессов, последствия простоя и приоритеты восстановления, а не занимается поиском технических эксплойтов.'
      },
      {
        num: 47,
        section: 'Access, Risk & Governance',
        topicRef: 'm06',
        qEn: 'A manager assumes running a weekly automated vulnerability scanner gives the exact same assurance as hiring a penetration tester. What key difference are they missing?',
        qRu: 'Менеджер считает, что еженедельное автоматическое сканирование уязвимостей даёт тот же результат, что и работа пентестера. Какое ключевое различие он упускает?',
        options: [
          'Vulnerability scanners modify production source code automatically, while pentesters only read policy PDFs',
          'Scanners automatically detect known weaknesses without proving exploitability, whereas pentesters actively attempt authorized exploitation and chaining',
          'Penetration tests are prohibited from testing web applications or APIs',
          'Automated scanners guarantee zero false positives across custom internal business logic'
        ],
        optionsRu: [
          'Сканеры автоматически переписывают исходный код, а пентестеры лишь читают PDF-политики',
          'Сканеры автоматически выявляют известные слабости без доказательства эксплуатации, а пентестеры пытаются их реально проэксплуатировать и связать в цепочку',
          'Тестам на проникновение запрещено проверять веб-приложения и API',
          'Автоматические сканеры гарантируют отсутствие ложных срабатываний в уникальной бизнес-логике'
        ],
        answer: 1,
        expEn: 'Vulnerability scanning catalogs potential flaws broadly, while penetration testing simulates real adversarial exploitation to validate practical impact.',
        expRu: 'Сканирование перечисляет возможные слабости, тогда как пентест проверяет их реальную эксплуатируемость и практическое влияние.'
      },
      {
        num: 48,
        section: 'Access, Risk & Governance',
        topicRef: 'lec11',
        qEn: 'Following the July 2024 CrowdStrike global Windows outage caused by a faulty configuration content update, which operational lesson is MOST accurate?',
        qRu: 'Какой операционный урок НАИБОЛЕЕ точно следует из глобального сбоя Windows от CrowdStrike в июле 2024 года из-за ошибочного обновления конфигурации?',
        options: [
          'Organizations should permanently disable all endpoint security agents and automatic updates',
          'Security vendors should move every client kernel driver onto public unprotected HTTP mirrors',
          'Even content updates require staged rollout rings, strong validation, and tested offline recovery plans',
          'Outages caused by software updates never affect availability because they are not cyberattacks'
        ],
        optionsRu: [
          'Организации должны навсегда отключить все агенты защиты и автоматические обновления',
          'Поставщики безопасности должны раздавать драйверы ядра через открытые HTTP-зеркала',
          'Даже обновления конфигураций требуют поэтапных колец раскатки, строгой проверки и протестированного плана восстановления',
          'Сбои из-за обновлений никогда не влияют на доступность, так как это не кибератаки'
        ],
        answer: 2,
        expEn: 'Staged deployments, rigorous testing, and resilient recovery procedures reduce blast radius when faulty updates ship widely.',
        expRu: 'Поэтапное развёртывание, тщательное тестирование и готовые планы восстановления ограничивают масштаб сбоя от ошибочных обновлений.'
      },
      {
        num: 49,
        section: 'Access, Risk & Governance',
        topicRef: 'm11',
        qEn: 'Under a standard four-tier data classification policy (Public, Internal, Confidential, Restricted), which item belongs in the HIGHEST sensitivity tier (Restricted)?',
        qRu: 'В стандартной четырёхуровневой классификации данных (Public, Internal, Confidential, Restricted) какой объект относится к САМОМУ высокому уровню (Restricted)?',
        options: [
          'A press release announcing a new product published on the company homepage',
          'An internal cafeteria menu shared only on the employee intranet',
          'A quarterly sales deck intended for department managers',
          'Production database encryption master keys and regulated patient health records'
        ],
        optionsRu: [
          'Пресс-релиз о новом продукте, опубликованный на главной странице сайта компании',
          'Меню корпоративной столовой, доступное только во внутренней сети сотрудников',
          'Квартальная презентация продаж для руководителей отделов',
          'Мастер-ключи шифрования производственной БД и регулируемые медицинские записи пациентов'
        ],
        answer: 3,
        expEn: 'Restricted covers the most sensitive regulated data and cryptographic secrets whose exposure would cause severe legal or operational harm.',
        expRu: 'Уровень Restricted охватывает наиболее критичные регулируемые данные и криптоключи, утечка которых ведёт к тяжелейшим последствиям.'
      },
      {
        num: 50,
        section: 'Access, Risk & Governance',
        topicRef: 'm01',
        qEn: 'A student defines a "zero-day attack" as an attack hitting a brand-new laptop on the first day out of the box, or an attack that completes within 24 hours. What is the TRUE definition?',
        qRu: 'Студент определяет «атаку нулевого дня (zero-day)» как атаку на новый ноутбук в первый день после покупки или атаку, длящуюся не более 24 часов. Каково ВЕРНОЕ определение?',
        options: [
          'An attack that strikes exclusively at midnight UTC when antivirus logs roll over',
          'An attack exploiting a previously unknown vulnerability before the vendor has knowledge or a released patch to fix it',
          'An attack using zero passwords because the user removed authentication completely',
          'A vulnerability discovered five years ago that a company simply forgot to patch'
        ],
        optionsRu: [
          'Атака, происходящая ровно в полночь по UTC в момент ротации журналов антивируса',
          'Атака на ранее неизвестную уязвимость, о которой производитель ещё не знает и не успел выпустить исправление',
          'Атака без пароля, поскольку пользователь полностью отключил аутентификацию',
          'Уязвимость пятилетней давности, которую компания просто забыла закрыть обновлением'
        ],
        answer: 1,
        expEn: 'Zero-day refers to zero days of advance awareness or available vendor patch when exploitation begins.',
        expRu: 'Термин zero-day означает, что на момент атаки у поставщика было ноль дней, чтобы узнать об ошибке и выпустить патч.'
      }
    ]
  });
})();
