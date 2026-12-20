(function () {
  'use strict';
  window.CSF_TESTS = window.CSF_TESTS || [];
  window.CSF_TESTS.push({
    id: 'v8',
    code: 'V8',
    titleEn: 'Variant 8 — 2026 Exam Style Mock B (50 Questions)',
    titleRu: 'Вариант 8 — Пробный экзамен в стиле 2026 B (50 вопросов)',
    descEn: 'Second 50-question 2026-exam-style mock featuring fresh scenarios (university portals, banking, SaaS, cloud, Kazakhstan legal/PKI cases) with zero overlap with Variants 6 and 7.',
    descRu: 'Второй пробный экзамен на 50 вопросов в стиле 2026 года с новыми сценариями (университетские порталы, банкинг, SaaS, облако, кейсы РК и PKI) без повторов с вариантами 6 и 7.',
    sections: ['All', 'Attacks & Auth', 'Crypto & PKI', 'Access, Risk & Governance'],
    questions: [
      {
        num: 1,
        section: 'Attacks & Auth',
        topicRef: 'm02',
        qEn: 'A widely used IDE extension installed by KBTU students was recently sold to an unknown publisher and begins silently reading local workspace configuration files after an automatic update. How does this differ from malvertising?',
        qRu: 'Популярное расширение для IDE, установленное студентами КБТУ, было продано неизвестному издателю и после автообновления начало скрытно читать локальные файлы конфигурации проектов. Чем это отличается от вредоносной рекламы (malvertising)?',
        options: [
          'Malvertising requires physical access to the developer workstation, whereas extensions spread only over Bluetooth',
          'Malvertising abuses digital signature certificates of operating systems, whereas extensions never run with user permissions',
          'This is a software supply chain compromise via a trusted update channel, whereas malvertising injects malicious redirects through ad networks',
          'This is strictly a denial-of-service incident, whereas malvertising only targets encrypted offline backups'
        ],
        optionsRu: [
          'Вредоносная реклама требует физического доступа к рабочей станции, тогда как расширения передаются только по Bluetooth',
          'Вредоносная реклама подменяет сертификаты ОС, тогда как расширения никогда не работают с правами пользователя',
          'Это компрометация цепочки поставок ПО через доверенный канал обновлений, тогда как malvertising использует рекламные сети для перенаправления',
          'Это исключительно инцидент отказа в обслуживании, тогда как malvertising затрагивает только офлайн-резервные копии'
        ],
        answer: 2,
        expEn: 'Taking over a legitimate extension hijacks a trusted update channel in the supply chain, unlike malvertising which delivers lures through advertising networks.',
        expRu: 'Захват легитимного расширения использует доверенный канал обновлений в цепочке поставок, в отличие от malvertising через рекламные сети.'
      },
      {
        num: 2,
        section: 'Attacks & Auth',
        topicRef: 'lec10',
        qEn: 'During a remote seminar, Madina opens a browser link that displays a fake video-call error asking her to complete a manual verification step by pasting text copied to her clipboard into an operating system command dialog. What type of social engineering lure is this?',
        qRu: 'Во время онлайн-семинара Мадина открывает ссылку в браузере и видит поддельную ошибку видеозвонка с просьбой пройти проверку вручную, вставив текст из буфера обмена в системное диалоговое окно запуска команд. Какой это тип приманки социальной инженерии?',
        options: [
          'A ClickFix lure that tricks the user into initiating execution on their own device',
          'A passive network sniffing attack against unencrypted seminar audio',
          'A BGP route hijacking incident at the university internet provider',
          'A hardware fault injection attack against the laptop battery controller'
        ],
        optionsRu: [
          'Приманка ClickFix, побуждающая пользователя самостоятельно запустить выполнение на своём устройстве',
          'Пассивный перехват сетевого трафика незашифрованного аудиопотока',
          'Перехват BGP-маршрутов на уровне университетского интернет-провайдера',
          'Аппаратная атака с внесением сбоев в контроллер аккумулятора ноутбука'
        ],
        answer: 0,
        expEn: 'ClickFix lures disguise harmful instructions as routine verification or troubleshooting steps so victims run them directly.',
        expRu: 'Приманки ClickFix маскируют вредоносные инструкции под обычную проверку или устранение неполадок, вынуждая жертву выполнить их вручную.'
      },
      {
        num: 3,
        section: 'Attacks & Auth',
        topicRef: 'm02',
        qEn: 'An Almaty fintech mobile API sees thousands of login requests per minute testing username-and-password pairs leaked from an unrelated retail breach. Which combination of defenses most effectively mitigates this credential stuffing attack?',
        qRu: 'Мобильный API алматинской финтех-компании фиксирует тысячи попыток входа в минуту с парами логин-пароль из утечки стороннего магазина. Какое сочетание мер наиболее эффективно защищает от credential stuffing?',
        options: [
          'Changing the API logo colors and hiding the privacy policy link',
          'Enabling HTTP compression and increasing database connection pool timeouts',
          'Forcing users to memorize 16-character passwords rotated every 30 days without MFA',
          'Combining rate limiting, multi-factor authentication, and screening logins against breached-password lists'
        ],
        optionsRu: [
          'Изменение цветовой схемы интерфейса и скрытие ссылки на политику конфиденциальности',
          'Включение HTTP-сжатия и увеличение тайм-аутов пула подключений к базе данных',
          'Принудительная смена 16-символьных паролей каждые 30 дней без многофакторной аутентификации',
          'Сочетание ограничения частоты запросов, многофакторной аутентификации и проверки по базам скомпрометированных паролей'
        ],
        answer: 3,
        expEn: 'Rate limiting slows automated attempts, breached-password checks block reused leaks, and MFA stops access even when passwords match.',
        expRu: 'Ограничение частоты замедляет автоматизированные запросы, проверка утечек блокирует повторно используемые пароли, а MFA защищает даже при верном пароле.'
      },
      {
        num: 4,
        section: 'Attacks & Auth',
        topicRef: 'm02',
        qEn: 'Timur audits a leaked password database recovery exercise and compares exhaustive character combinations, common wordlists, and pre-computed hash-to-plaintext tables. Which statement accurately distinguishes the pre-computed lookup table approach?',
        qRu: 'Тимур анализирует учебное восстановление паролей из базы и сравнивает полный перебор символов, словарный перебор и предвычисленные таблицы хешей. Какое утверждение точно описывает подход с предвычисленными таблицами?',
        options: [
          'It works only while the victim is actively logged into a TLS 1.3 session',
          'It trades storage space for speed by matching unsalted hashes against previously calculated outputs',
          'It guarantees recovery of every random password even when unique cryptographic salts are used',
          'It operates exclusively by intercepting SMS one-time passcodes over cellular towers'
        ],
        optionsRu: [
          'Он работает только пока жертва активно авторизована в сессии TLS 1.3',
          'Он обменивает дисковое пространство на скорость, сопоставляя хеши без соли с заранее вычисленными значениями',
          'Он гарантирует восстановление любого случайного пароля даже при использовании уникальной криптографической соли',
          'Он действует исключительно путём перехвата одноразовых SMS-кодов через сотовые вышки'
        ],
        answer: 1,
        expEn: 'Pre-computed lookup tables accelerate recovery by comparing captured unsalted hashes against stored pre-calculated results.',
        expRu: 'Предвычисленные таблицы ускоряют подбор, сопоставляя перехваченные хеши без соли с заранее рассчитанными результатами.'
      },
      {
        num: 5,
        section: 'Attacks & Auth',
        topicRef: 'lec04',
        qEn: 'A Kazakhstani bank issues high-privilege treasury analysts device-bound passkeys instead of cloud-synced passkeys. Why are both phishing-resistant, and what extra control does the device-bound variant provide?',
        qRu: 'Казахстанский банк выдаёт аналитикам казначейства привязанные к устройству passkey вместо синхронизируемых через облако. Почему оба варианта устойчивы к фишингу и что дополнительно даёт привязка к устройству?',
        options: [
          'Neither uses public-key cryptography; device-bound passkeys simply expire every five minutes',
          'Both bind authentication responses to the verified origin domain, and device-bound passkeys keep the private key strictly on dedicated hardware',
          'Both rely on SMS confirmation codes, and device-bound passkeys shorten the code to four digits',
          'Both transmit plaintext credentials over VPN, and device-bound passkeys disable browser autofill'
        ],
        optionsRu: [
          'Ни один не использует асимметричную криптографию; привязанные ключи просто истекают каждые пять минут',
          'Оба привязывают ответ аутентификации к проверенному домену источника, а привязанный passkey хранит закрытый ключ строго на выделенном аппаратном носителе',
          'Оба полагаются на SMS-коды, а привязанные passkey сокращают код до четырёх цифр',
          'Оба передают пароли открытым текстом через VPN, а привязанные passkey отключают автозаполнение'
        ],
        answer: 1,
        expEn: 'Origin-bound WebAuthn signatures defeat lookalike phishing sites, while device-bound passkeys prevent private keys from copying across cloud accounts.',
        expRu: 'Привязка подписи WebAuthn к домену нейтрализует поддельные сайты, а аппаратная привязка не позволяет копировать закрытый ключ в облако.'
      },
      {
        num: 6,
        section: 'Attacks & Auth',
        topicRef: 'lec04',
        qEn: 'Dana switches her KBTU faculty account from SMS one-time codes to an offline TOTP authenticator app. What risk does this eliminate, and what threat still remains?',
        qRu: 'Дана переводит свою преподавательскую учётную запись КБТУ с одноразовых SMS-кодов на офлайн-приложение TOTP. Какой риск это устраняет и какая угроза сохраняется?',
        options: [
          'It eliminates SIM-swap and cellular interception risks, but a real-time phishing proxy can still relay the code',
          'It eliminates real-time phishing proxies completely, but becomes vulnerable to offline rainbow tables',
          'It prevents stolen laptop disk theft, but stops working if the user enters a password longer than 12 characters',
          'It prevents all session hijacking permanently, but requires continuous cellular roaming coverage'
        ],
        optionsRu: [
          'Это устраняет риски подмены SIM-карты и перехвата в сотовой сети, но фишинговый прокси в реальном времени всё ещё может переслать код',
          'Это полностью исключает фишинговые прокси, но делает аккаунт уязвимым к радужным таблицам',
          'Это защищает от кражи диска ноутбука, но перестаёт работать при паролях длиннее 12 символов',
          'Это навсегда предотвращает угон сессии, но требует постоянного сотового роуминга'
        ],
        answer: 0,
        expEn: 'Offline TOTP removes telecom weaknesses like SIM swapping, yet typed codes can still be forwarded by an adversary-in-the-middle phishing site.',
        expRu: 'Офлайн-приложение TOTP убирает уязвимости связи вроде подмены SIM, но введённый код может быть перехвачен и передан прокси-фишингом.'
      },
      {
        num: 7,
        section: 'Attacks & Auth',
        topicRef: 'lec04',
        qEn: 'After an employee accidentally approves a late-night MFA push prompt while half asleep, a SaaS startup evaluates hardware FIDO2 security keys for administrators. Why is a hardware FIDO2 key superior to simple push approvals?',
        qRu: 'После того как сотрудник спросонья случайно подтвердил ночной push-запрос MFA, SaaS-стартап рассматривает аппаратные ключи FIDO2 для администраторов. Почему аппаратный ключ FIDO2 надёжнее обычных push-подтверждений?',
        options: [
          'FIDO2 keys automatically encrypt all outgoing corporate emails with PGP',
          'FIDO2 keys eliminate the need for TLS certificates on the SaaS web server',
          'FIDO2 keys require physical presence and cryptographic domain verification, preventing blind prompt fatigue approvals',
          'FIDO2 keys replace role-based access control by granting every holder full admin privileges'
        ],
        optionsRu: [
          'Ключи FIDO2 автоматически шифруют всю исходящую корпоративную почту с помощью PGP',
          'Ключи FIDO2 отменяют необходимость в сертификатах TLS на веб-сервере',
          'Ключи FIDO2 требуют физического подтверждения и криптографической проверки домена, исключая слепое одобрение ложных запросов',
          'Ключи FIDO2 заменяют ролевой контроль доступа, выдавая полные права каждому владельцу'
        ],
        answer: 2,
        expEn: 'Hardware FIDO2 tokens verify the real domain cryptographically and resist push-fatigue social engineering.',
        expRu: 'Аппаратные токены FIDO2 криптографически проверяют подлинный домен и защищают от атак на усталость от push-уведомлений.'
      },
      {
        num: 8,
        section: 'Attacks & Auth',
        topicRef: 'm13',
        qEn: 'Daniyar reviews the hospital EHR password policy against NIST SP 800-63B-4 guidance and proposes removing mandatory 90-day password expiration. What is the primary security reason behind this modern recommendation?',
        qRu: 'Данияр проверяет парольную политику больничной МИС на соответствие NIST SP 800-63B-4 и предлагает отменить обязательную смену пароля каждые 90 дней. Какова главная причина этой современной рекомендации?',
        options: [
          'Password hashing algorithms stop working properly if users change secrets more than once a year',
          'Older operating systems cannot store more than three password histories in memory',
          'NIST forbids passwords longer than eight characters when expiration policies are active',
          'Forced periodic rotation pushes users toward predictable incremental changes, so rotation should occur only upon suspected compromise'
        ],
        optionsRu: [
          'Алгоритмы хеширования паролей перестают корректно работать при смене секрета чаще раза в год',
          'Старые операционные системы не способны хранить в памяти историю более чем из трёх паролей',
          'NIST запрещает пароли длиннее восьми символов при активном сроке действия',
          'Принудительная регулярная смена подталкивает пользователей к предсказуемым модификациям, поэтому менять пароль нужно только при подозрении на компрометацию'
        ],
        answer: 3,
        expEn: 'Mandatory rotation encourages weak, predictable patterns, whereas event-driven resets paired with MFA and length checks yield stronger security.',
        expRu: 'Обязательная периодическая смена провоцирует слабые предсказуемые шаблоны, поэтому надёжнее менять пароль при компрометации и применять MFA.'
      },
      {
        num: 9,
        section: 'Attacks & Auth',
        topicRef: 'm13',
        qEn: 'In a university grading portal, Aigerim verifies her identity with SSO, receives permission to enter midterm marks for her assigned course, and has every grade change recorded with a timestamp and user ID. Which AAA component captures those timestamped records?',
        qRu: 'В университетском портале оценок Айгерим подтверждает личность через SSO, получает право выставлять оценки по своему курсу, а каждое изменение фиксируется с меткой времени и ID пользователя. Какой компонент AAA отвечает за эту фиксацию?',
        options: [
          'Accounting (Auditing)',
          'Authentication',
          'Authorization',
          'Asymmetric key agreement'
        ],
        optionsRu: [
          'Учёт и аудит (Accounting/Auditing)',
          'Аутентификация (Authentication)',
          'Авторизация (Authorization)',
          'Асимметричное согласование ключей'
        ],
        answer: 0,
        expEn: 'Accounting tracks user actions and produces audit trails showing who performed an operation and when.',
        expRu: 'Компонент Accounting (аудит) регистрирует действия пользователей и формирует журнал того, кто и когда выполнил операцию.'
      },
      {
        num: 10,
        section: 'Attacks & Auth',
        topicRef: 'm13',
        qEn: 'Four database engineers at a logistics firm share a single emergency root login credential. After an unexpected table deletion occurs on Friday evening, what security principle is most severely broken during the investigation?',
        qRu: 'Четыре инженера баз данных логистической компании используют одну общую аварийную учётную запись root. После непредвиденного удаления таблицы в пятницу вечером какой принцип безопасности оказывается нарушен при расследовании?',
        options: [
          'High availability of redundant storage disks',
          'Confidentiality of public DNS zone records',
          'Individual accountability and non-repudiation of privileged actions',
          'Bandwidth throttling on external network interfaces'
        ],
        optionsRu: [
          'Высокая доступность резервных дисков хранения',
          'Конфиденциальность публичных записей DNS',
          'Персональная подотчётность и неотказуемость привилегированных действий',
          'Ограничение пропускной способности внешних сетевых интерфейсов'
        ],
        answer: 2,
        expEn: 'Shared accounts erase attribution because logs cannot prove which specific engineer executed the destructive action.',
        expRu: 'Общие учётные записи лишают систему атрибуции, так как по журналам невозможно установить, кто именно выполнил удаление.'
      },
      {
        num: 11,
        section: 'Attacks & Auth',
        topicRef: 'm17',
        qEn: 'Nurlan connects a free calendar-formatting SaaS app to his corporate Google Workspace account and casually accepts broad OAuth scopes allowing full email read/send and Drive deletion. What risk does this create?',
        qRu: 'Нурлан подключает бесплатное SaaS-приложение для форматирования календаря к корпоративному аккаунту Google Workspace и без проверки принимает широкие OAuth-разрешения на чтение/отправку почты и удаление файлов на Диске. Какой риск это создаёт?',
        options: [
          'The laptop BIOS firmware is immediately replaced by the calendar app',
          'An over-permissioned third-party integration can access or modify sensitive data far beyond its stated purpose',
          'The corporate Wi-Fi router automatically downgrades to open unencrypted access',
          'OAuth tokens convert hardware security keys into plaintext passwords'
        ],
        optionsRu: [
          'Прошивка BIOS ноутбука немедленно перезаписывается приложением календаря',
          'Сторонняя интеграция с избыточными правами может получить доступ к чувствительным данным далеко за пределами своей задачи',
          'Корпоративный Wi-Fi роутер автоматически переключается в открытый режим без шифрования',
          'Токены OAuth преобразуют аппаратные ключи безопасности в открытые пароли'
        ],
        answer: 1,
        expEn: 'Excessive OAuth scopes expand blast radius so a malicious or compromised SaaS vendor can exfiltrate or alter unrelated corporate resources.',
        expRu: 'Избыточные права OAuth расширяют радиус поражения: компрометация или злой умысел сервиса дают доступ к не связанным с его функцией данным.'
      },
      {
        num: 12,
        section: 'Attacks & Auth',
        topicRef: 'm07',
        qEn: 'A regional clinic still runs patient intake records on an end-of-support database server that stopped receiving vendor security updates two years ago. Why is keeping this server exposed on the network especially hazardous?',
        qRu: 'Региональная клиника продолжает хранить данные приёма пациентов на сервере баз данных, поддержка которого завершилась два года назад и обновления безопасности больше не выходят. Почему доступность такого сервера в сети особенно опасна?',
        options: [
          'End-of-support databases automatically publish patient names to search engines',
          'TLS certificates can never be issued for servers older than three years',
          'Password policies are disabled globally across the entire hospital domain',
          'Newly discovered vulnerabilities will remain permanently unpatched, making compromise increasingly predictable over time'
        ],
        optionsRu: [
          'Серверы без поддержки автоматически публикуют имена пациентов в поисковых системах',
          'Сертификаты TLS невозможно выпустить для серверов старше трёх лет',
          'Парольные политики отключаются глобально во всём домене больницы',
          'Вновь обнаруженные уязвимости навсегда останутся без исправлений, что со временем делает взлом всё более вероятным'
        ],
        answer: 3,
        expEn: 'End-of-support software accumulates unpatched flaws with no vendor fixes, requiring retirement or strict isolation.',
        expRu: 'ПО с завершённой поддержкой накапливает неисправляемые уязвимости и требует вывода из эксплуатации либо строгой изоляции.'
      },
      {
        num: 13,
        section: 'Attacks & Auth',
        topicRef: 'm23',
        qEn: 'Assel explains the typical vulnerability life cycle to junior SOC analysts at a bank. Which sequence correctly orders the major phases from discovery to broad impact?',
        qRu: 'Асель объясняет младшим аналитикам SOC в банке типичный жизненный цикл уязвимости. Какая последовательность верно отражает основные этапы от обнаружения до массового воздействия?',
        options: [
          'Vendor patch released, undisclosed flaw exists, active exploitation, public concept disclosed',
          'Undisclosed flaw exists, vendor releases patch, public exploit concept appears, active exploitation surges',
          'Active exploitation ends, vendor discovers flaw, public concept written, backups deleted',
          'Public exploit concept appears, software written, vendor patch tested, flaw introduced'
        ],
        optionsRu: [
          'Выход патча вендора, скрытый дефект, активная эксплуатация, публикация концепции',
          'Существование скрытого дефекта, выпуск патча вендором, появление публичной концепции, всплеск активной эксплуатации',
          'Завершение активной эксплуатации, обнаружение вендором, создание концепции, удаление резервных копий',
          'Появление публичной концепции, написание программы, тестирование патча, внесение дефекта'
        ],
        answer: 1,
        expEn: 'Unpatched systems often face rapid exploitation after a fix and public technical details reveal the flaw to wider audiences.',
        expRu: 'После выхода исправления и появления публичных сведений об ошибке неисправленные системы быстро подвергаются волне активных атак.'
      },
      {
        num: 14,
        section: 'Attacks & Auth',
        topicRef: 'm06',
        qEn: 'A cloud SaaS web app lets users paste a remote image URL for their profile avatar, and the backend server fetches that address without checking destination ranges. What OWASP risk allows an attacker to coerce the server into contacting internal metadata or intranet services?',
        qRu: 'Облачное SaaS-приложение позволяет пользователям указывать URL изображения для аватара, а сервер загружает его без проверки допустимых диапазонов адресов. Какая уязвимость OWASP позволяет вынудить сервер обратиться к внутренним службам метаданных или интрасети?',
        options: [
          'Server-Side Request Forgery (SSRF)',
          'Weak physical rack lock management',
          'DNS cache expiration misconfiguration',
          'Missing laptop screen privacy filter'
        ],
        optionsRu: [
          'Подделка серверных запросов (Server-Side Request Forgery, SSRF)',
          'Слабый контроль физических замков серверных стоек',
          'Неверная настройка времени жизни кэша DNS',
          'Отсутствие защитного фильтра приватности на экране ноутбука'
        ],
        answer: 0,
        expEn: 'SSRF occurs when a backend fetches unvalidated user-supplied URLs, unintentionally exposing internal network endpoints.',
        expRu: 'SSRF возникает, когда сервер запрашивает непроверенные URL от пользователя, непреднамеренно открывая доступ к внутренним ресурсам.'
      },
      {
        num: 15,
        section: 'Attacks & Auth',
        topicRef: 'm17',
        qEn: 'Ruslan discovers during a cloud review that a production object storage bucket holding scanned university transcripts is configured for anonymous public read access. Which OWASP Top 10 category best describes this defect?',
        qRu: 'Во время аудита облака Руслан обнаруживает, что производственный бакет объектного хранилища со сканами академических справок настроен на анонимное публичное чтение. Какая категория OWASP Top 10 точнее всего описывает этот дефект?',
        options: [
          'Insecure Hardware Supply Chain',
          'Physical Intrusion Control Failure',
          'Security Misconfiguration',
          'Quantum Key Exhaustion'
        ],
        optionsRu: [
          'Небезопасная аппаратная цепочка поставок',
          'Сбой контроля физического проникновения',
          'Неправильная конфигурация безопасности (Security Misconfiguration)',
          'Истощение квантовых ключей'
        ],
        answer: 2,
        expEn: 'Leaving cloud storage buckets publicly readable due to default or overly broad permissions is a classic Security Misconfiguration.',
        expRu: 'Открытый публичный доступ к облачному бакету из-за ошибочных или чрезмерных разрешений относится к неправильной конфигурации безопасности.'
      },
      {
        num: 16,
        section: 'Attacks & Auth',
        topicRef: 'm18',
        qEn: 'An internal ticket-tracking portal stores customer passwords using unsalted MD5 digests, and a legacy backup export holds secrets in plaintext. Which OWASP category directly covers these defects?',
        qRu: 'Внутренний портал обработки заявок хранит пароли клиентов в виде MD5-дайджестов без соли, а старая резервная выгрузка содержит секреты открытым текстом. Какая категория OWASP напрямую охватывает эти недостатки?',
        options: [
          'Server-Side Request Forgery',
          'Business Logic Scheduling Delay',
          'Denial-of-Wallet Billing Spike',
          'Cryptographic Failures'
        ],
        optionsRu: [
          'Подделка серверных запросов (SSRF)',
          'Сбой планирования бизнес-логики',
          'Всплеск расходов на облачные ресурсы',
          'Криптографические сбои (Cryptographic Failures)'
        ],
        answer: 3,
        expEn: 'Storing credentials in plaintext or with obsolete weak hashes without proper protections falls under Cryptographic Failures.',
        expRu: 'Хранение учётных данных открытым текстом или с устаревшими слабыми алгоритмами хеширования относится к криптографическим сбоям.'
      },
      {
        num: 17,
        section: 'Attacks & Auth',
        topicRef: 'm06',
        qEn: 'A diagnostic page on a campus intranet passes a user-typed hostname directly into an operating system command shell without strict allow-list validation or parameterized APIs. Which OWASP vulnerability class does this architectural flaw represent?',
        qRu: 'Диагностическая страница во внутренней сети кампуса передаёт введённое пользователем имя хоста напрямую в командную оболочку ОС без строгой проверки по белому списку и параметризованных API. Какой класс уязвимостей OWASP представляет эта ошибка архитектуры?',
        options: [
          'Injection caused by mixing untrusted data with executable command context',
          'Clickjacking caused by missing screen brightness calibration',
          'Session fixation caused by overly long TLS certificates',
          'Brute force caused by missing biometric fingerprint readers'
        ],
        optionsRu: [
          'Инъекция (Injection), вызванная смешением недоверенных данных с контекстом выполняемых команд',
          'Кликджекинг из-за отсутствия калибровки яркости экрана',
          'Фиксация сессии из-за слишком длинных сертификатов TLS',
          'Полный перебор из-за отсутствия биометрических сканеров отпечатков'
        ],
        answer: 0,
        expEn: 'Injection happens when untrusted input is interpreted as executable instructions rather than strictly separated data.',
        expRu: 'Инъекция возникает, когда недоверенный ввод интерпретируется как исполняемая инструкция вместо строго изолированных данных.'
      },
      {
        num: 18,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'Why do full-disk encryption tools like BitLocker or FileVault protect gigabytes of hospital EHR data using symmetric encryption (e.g., AES) while relying on asymmetric mechanisms only for wrapping or key exchange?',
        qRu: 'Почему средства полного шифрования диска вроде BitLocker или FileVault защищают гигабайты данных больничной МИС с помощью симметричного шифрования (например, AES), используя асимметричную криптографию лишь для обёртки или обмена ключами?',
        options: [
          'Asymmetric encryption cannot protect binary files larger than one megabyte',
          'Symmetric encryption eliminates the need to store any secret key anywhere',
          'Asymmetric keys work only over public cellular networks and never on SSD drives',
          'Symmetric ciphers are orders of magnitude faster and suited for bulk data throughput'
        ],
        optionsRu: [
          'Асимметричное шифрование не способно защищать бинарные файлы размером более одного мегабайта',
          'Симметричное шифрование полностью избавляет от необходимости хранить секретный ключ',
          'Асимметричные ключи работают только в сотовых сетях и не поддерживаются на SSD',
          'Симметричные шифры на порядки быстрее и предназначены для обработки больших объёмов данных'
        ],
        answer: 3,
        expEn: 'Symmetric algorithms deliver high throughput for bulk storage, whereas asymmetric crypto handles key protection and exchange efficiently.',
        expRu: 'Симметричные алгоритмы обеспечивают высокую скорость для больших объёмов данных, а асимметричные удобно использовать для защиты и обмена ключами.'
      },
      {
        num: 19,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'Dana wants to send a confidential procurement contract to Timur and also prove cryptographically that she authored it without alteration. Which pair of keys should Dana use?',
        qRu: 'Дана хочет отправить Тимуру конфиденциальный договор о закупке и криптографически подтвердить, что именно она является автором и текст не изменён. Какую пару ключей должна применить Дана?',
        options: [
          'Encrypt with Dana\'s public key and sign with Timur\'s private key',
          'Encrypt with Timur\'s public key and sign with Dana\'s private key',
          'Encrypt with Timur\'s private key and sign with Dana\'s public key',
          'Encrypt with Dana\'s private key and sign with Timur\'s public key'
        ],
        optionsRu: [
          'Зашифровать открытым ключом Даны и подписать закрытым ключом Тимура',
          'Зашифровать открытым ключом Тимура и подписать закрытым ключом Даны',
          'Зашифровать закрытым ключом Тимура и подписать открытым ключом Даны',
          'Зашифровать закрытым ключом Даны и подписать открытым ключом Тимура'
        ],
        answer: 1,
        expEn: 'Confidentiality uses the recipient\'s public key so only Timur can decrypt, while authenticity uses the sender\'s private key to sign.',
        expRu: 'Для конфиденциальности используется открытый ключ получателя, а для подписи и подтверждения авторства — закрытый ключ отправителя.'
      },
      {
        num: 20,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'A fintech signing service mistakenly reuses the exact same per-signature random nonce across two different ECDSA signatures using its long-term private key. What catastrophic consequence follows from that implementation flaw?',
        qRu: 'Финтех-сервис подписи по ошибке дважды использует одно и то же случайное число (nonce) в двух разных подписях ECDSA с одним постоянным закрытым ключом. К какому катастрофическому последствию это приводит?',
        options: [
          'The long-term private signing key can be mathematically derived from the two signatures',
          'The resulting PDF contract doubles in file size and fails to open on mobile devices',
          'The recipient\'s web browser automatically switches to unencrypted HTTP mode',
          'Only the hash output length changes while the private key stays completely unaffected'
        ],
        optionsRu: [
          'Постоянный закрытый ключ подписи может быть математически вычислен по этим двум подписям',
          'Размер итогового PDF-договора удваивается и он перестаёт открываться на смартфонах',
          'Браузер получателя автоматически переключается на незашифрованный HTTP',
          'Меняется только длина хеша, а закрытый ключ остаётся полностью защищённым'
        ],
        answer: 0,
        expEn: 'Reusing an ephemeral nonce in ECDSA exposes the signer\'s private key algebraically, mirroring the historic PlayStation 3 signing failure.',
        expRu: 'Повторное использование одноразового nonce в ECDSA позволяет алгебраически восстановить закрытый ключ, как в известном сбое подписи PlayStation 3.'
      },
      {
        num: 21,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'Aidar asks why a helpdesk agent cannot simply "decrypt" a student\'s SHA-256 password digest when the student forgets their password. Which explanation is accurate?',
        qRu: 'Айдар спрашивает, почему специалист техподдержки не может просто «расшифровать» SHA-256 дайджест пароля, когда студент забывает пароль. Какое объяснение верно?',
        options: [
          'Because decryption requires paying an annual license fee to the browser vendor',
          'Because SHA-256 encrypts only numbers and ignores alphabetic characters',
          'Because cryptographic hashing is a one-way compression function that discards information and has no inverse decryption key',
          'Because the digest is automatically erased from disk every midnight'
        ],
        optionsRu: [
          'Потому что расшифрование требует ежегодной лицензии от разработчика браузера',
          'Потому что SHA-256 шифрует только цифры и игнорирует буквы',
          'Потому что криптографическое хеширование — односторонняя функция сжатия без обратного ключа расшифрования',
          'Потому что дайджест автоматически удаляется с диска каждую полночь'
        ],
        answer: 2,
        expEn: 'Hash functions map arbitrary inputs to fixed-length digests irreversibly, so verification compares hashes rather than decrypting them.',
        expRu: 'Хеш-функции необратимо преобразуют произвольные данные в дайджест фиксированной длины, поэтому при проверке сравниваются хеши, а не выполняется расшифрование.'
      },
      {
        num: 22,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'When evaluating digital document signing standards for Kazakhstan e-government contracts, Kamila distinguishes pre-image resistance from collision resistance. What defines collision resistance?',
        qRu: 'Оценивая стандарты подписи электронных договоров в РК, Камила различает стойкость к восстановлению прообраза и стойкость к коллизиям. Что определяет стойкость к коллизиям?',
        options: [
          'Ensuring every encrypted archive uses a different file extension',
          'Preventing two identical copies of a PDF from opening simultaneously',
          'Allowing a signer to revoke a valid contract using a public URL',
          'Making it computationally infeasible to find any two distinct inputs that produce the same hash digest'
        ],
        optionsRu: [
          'Обеспечение разных расширений файлов для каждого зашифрованного архива',
          'Запрет одновременного открытия двух одинаковых копий PDF-документа',
          'Возможность отозвать действительный договор по публичной ссылке',
          'Вычислительная невозможность найти любые два разных входных сообщения с одинаковым значением хеша'
        ],
        answer: 3,
        expEn: 'Collision resistance prevents forging an alternate document that shares the exact same digest as a legitimately signed one.',
        expRu: 'Стойкость к коллизиям не позволяет подобрать поддельный документ с тем же самым дайджестом, что и у законно подписанного файла.'
      },
      {
        num: 23,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'A developer on Arman\'s team notices that each user\'s unique random salt is stored in plaintext in the same database column row next to the password hash. Is this safe, and why?',
        qRu: 'Разработчик в команде Армана замечает, что уникальная случайная соль каждого пользователя хранится открытым текстом в той же таблице рядом с хешем пароля. Безопасно ли это и почему?',
        options: [
          'No; salts must be rotated every hour and emailed to users via SMS',
          'Yes; a salt does not need secrecy because its purpose is ensuring identical passwords produce distinct hashes and defeating pre-computed tables',
          'No; an exposed salt immediately reveals the exact length and characters of the user\'s password',
          'Yes; but only if the database table is compressed into a ZIP file with no backups'
        ],
        optionsRu: [
          'Нет; соль необходимо менять каждый час и отправлять пользователям по SMS',
          'Да; соль не обязана быть секретной, так как её задача — гарантировать разные хеши для одинаковых паролей и защищать от предвычисленных таблиц',
          'Нет; открытая соль мгновенно раскрывает точную длину и символы пароля пользователя',
          'Да; но только если таблица базы данных упакована в ZIP-файл без резервных копий'
        ],
        answer: 1,
        expEn: 'Public, unique per-user salts thwart shared pre-computed lookups and prevent identical passwords from exposing matching digests.',
        expRu: 'Уникальные открытые соли для каждого пользователя обесценивают общие предвычисленные таблицы и скрывают совпадения одинаковых паролей.'
      },
      {
        num: 24,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'When designing authentication storage for a new university alumni portal, why should Sanzhar choose a memory-hard slow password hashing function like Argon2id or scrypt rather than a fast general-purpose hash like SHA-256?',
        qRu: 'При проектировании хранилища паролей нового портала выпускников почему Санжару следует выбрать медленную функцию хеширования с высокими требованиями к памяти (Argon2id или scrypt) вместо быстрого SHA-256?',
        options: [
          'SHA-256 cannot accept alphabetic passwords and hashes only numeric PIN codes',
          'Argon2id compresses database tables to zero bytes when stored in cloud buckets',
          'Memory-hard slow algorithms drastically raise the cost and time per guess on GPUs and specialized cracking hardware',
          'Fast hashes automatically bypass TLS encryption during user login requests'
        ],
        optionsRu: [
          'SHA-256 не принимает буквенные пароли и хеширует только числовые PIN-коды',
          'Argon2id сжимает таблицы базы данных до нуля байт в облачных бакетах',
          'Медленные алгоритмы с интенсивным использованием памяти резко повышают стоимость и время каждой попытки подбора на GPU и специализированном оборудовании',
          'Быстрые хеши автоматически отключают шифрование TLS при входе пользователя'
        ],
        answer: 2,
        expEn: 'Argon2id and scrypt add deliberate CPU and RAM costs, slowing offline guessing dramatically compared to fast digests like SHA-256.',
        expRu: 'Argon2id и scrypt намеренно увеличивают нагрузку на процессор и память, радикально замедляя офлайн-перебор по сравнению с быстрым SHA-256.'
      },
      {
        num: 25,
        section: 'Crypto & PKI',
        topicRef: 'm19',
        qEn: 'A banking security lead upgrades its payment API exclusively to TLS 1.3. Why does TLS 1.3 mandate ephemeral key exchange for Forward Secrecy instead of older static RSA key transport?',
        qRu: 'Руководитель ИБ банка переводит платёжный API исключительно на TLS 1.3. Почему TLS 1.3 делает обязательным эфемерный обмен ключами для прямой секретности (Forward Secrecy) вместо старого статического обмена RSA?',
        options: [
          'If the server\'s long-term private key is later compromised, previously recorded encrypted traffic still cannot be decrypted',
          'Ephemeral keys allow browsers to skip verifying server certificates completely',
          'TLS 1.3 removes all symmetric encryption and sends JSON payloads in base64',
          'Static RSA prevented firewalls from logging source IP addresses'
        ],
        optionsRu: [
          'При последующей компрометации постоянного закрытого ключа сервера ранее перехваченный зашифрованный трафик всё равно нельзя расшифровать',
          'Эфемерные ключи позволяют браузерам полностью пропускать проверку сертификатов сервера',
          'TLS 1.3 отменяет симметричное шифрование и передаёт JSON в формате base64',
          'Статический RSA мешал межсетевым экранам журналировать исходные IP-адреса'
        ],
        answer: 0,
        expEn: 'Ephemeral session keys are discarded after the connection ends, protecting historical captures even if the long-term server key leaks.',
        expRu: 'Эфемерные сеансовые ключи удаляются после завершения соединения, защищая архивный трафик даже при утечке постоянного ключа сервера.'
      },
      {
        num: 26,
        section: 'Crypto & PKI',
        topicRef: 'm19',
        qEn: 'Corporate executives discuss moving sensitive board chats to an end-to-end encrypted messenger built on the Signal Double Ratchet protocol. Which two key security properties does the Double Ratchet provide?',
        qRu: 'Руководство компании обсуждает перенос конфиденциальных чатов совета директоров в мессенджер со сквозным шифрованием на базе протокола Signal Double Ratchet. Какие два ключевых свойства безопасности обеспечивает Double Ratchet?',
        options: [
          'Unlimited cloud search indexing and unencrypted message backup',
          'Forward Secrecy for past messages and Post-Compromise Recovery for future messages after a state leak',
          'Anonymous BGP routing and automatic removal of device PIN locks',
          'Centralized escrow decryption for every administrator and elimination of identity keys'
        ],
        optionsRu: [
          'Неограниченный поиск в облаке и незашифрованное резервное копирование сообщений',
          'Прямую секретность (Forward Secrecy) для прошлых сообщений и самовосстановление после компрометации (Post-Compromise Recovery) для будущих',
          'Анонимную BGP-маршрутизацию и автоматическое снятие блокировки PIN-кодом',
          'Централизованное депонирование ключей для всех администраторов и отказ от ключей идентификации'
        ],
        answer: 1,
        expEn: 'Continuous key ratcheting protects prior messages from future theft and heals session confidentiality once fresh entropy is exchanged.',
        expRu: 'Непрерывное обновление ключей защищает прошлые сообщения от будущей утечки и восстанавливает конфиденциальность сеанса после нового обмена энтропией.'
      },
      {
        num: 27,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'Why are long-lived hospital medical records and classified state archives considered primary targets for a "Harvest Now, Decrypt Later" strategy?',
        qRu: 'Почему долгоживущие медицинские карты и государственные архивы считаются главной целью стратегии «собери сейчас — расшифруй позже» (Harvest Now, Decrypt Later)?',
        options: [
          'Medical records automatically convert into plaintext whenever storage reaches 90 percent capacity',
          'Symmetric AES-256 keys expire every 24 hours unless renewed by a public CA',
          'Current hospital networks never support any form of TLS encryption',
          'Encrypted traffic captured today may remain sensitive decades later when future cryptanalysis or quantum hardware matures'
        ],
        optionsRu: [
          'Медицинские записи автоматически преобразуются в открытый текст при заполнении диска на 90 процентов',
          'Симметричные ключи AES-256 истекают каждые 24 часа без продления в публичном УЦ',
          'Современные больничные сети не поддерживают никакие формы шифрования TLS',
          'Перехваченный сегодня зашифрованный трафик сохранит чувствительность спустя десятилетия, когда разовьётся криптоанализ или квантовые вычисления'
        ],
        answer: 3,
        expEn: 'Data requiring decades of confidentiality is vulnerable today if stored ciphertexts can be decrypted by future computing advances.',
        expRu: 'Данные с многолетним сроком секретности находятся под угрозой уже сейчас, если их копии удастся расшифровать с помощью технологий будущего.'
      },
      {
        num: 28,
        section: 'Crypto & PKI',
        topicRef: 'm19',
        qEn: 'Modern web browsers connect to a university cloud portal using a hybrid post-quantum key exchange pairing a classical elliptic-curve algorithm with ML-KEM-768. Why is the hybrid design used during transition?',
        qRu: 'Современные браузеры подключаются к университетскому облачному порталу с помощью гибридного постквантового обмена ключами, сочетающего классический алгоритм на эллиптических кривых с ML-KEM-768. Зачем нужен именно гибридный подход на этапе перехода?',
        options: [
          'The session stays protected as long as at least one of the two algorithms remains mathematically secure',
          'It doubles the visual resolution of HTTPS padlock icons in desktop browsers',
          'It allows servers to omit digital certificates and rely solely on DNS TXT entries',
          'It guarantees zero latency overhead by bypassing TCP handshakes entirely'
        ],
        optionsRu: [
          'Сессия остаётся защищённой, пока хотя бы один из двух алгоритмов сохраняет математическую стойкость',
          'Он удваивает разрешение значка замка HTTPS в настольных браузерах',
          'Он позволяет серверам отказаться от цифровых сертификатов в пользу записей DNS TXT',
          'Он полностью исключает задержки за счёт пропуска рукопожатия TCP'
        ],
        answer: 0,
        expEn: 'Hybrid key exchange combines proven classical security with quantum-resistant math so a weakness in one algorithm alone does not break secrecy.',
        expRu: 'Гибридный обмен объединяет проверенную классическую защиту и постквантовую математику, чтобы уязвимость одного алгоритма не раскрыла сеанс.'
      },
      {
        num: 29,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'A Kazakhstani payment processor splits its master root key using a (4, 7) Shamir\'s Secret Sharing scheme across seven executives. If an attacker compromises 3 shares, how much information about the master key do they learn?',
        qRu: 'Казахстанский платёжный процессор разделяет мастер-ключ по схеме разделения секрета Шамира (4, 7) между семью руководителями. Если злоумышленник получит 3 доли, какой объём информации о мастер-ключе он узнает?',
        options: [
          'Approximately 43 percent of the key bits can be read directly',
          'Information-theoretically zero information about the secret key, because at least 4 shares are required',
          'Enough metadata to recover the full key within one minute using a laptop',
          'The complete first half of the master key in plaintext hexadecimal'
        ],
        optionsRu: [
          'Приблизительно 43 процента битов ключа можно прочитать напрямую',
          'Информационно-теоретически ноль информации о секретном ключе, так как требуется не менее 4 долей',
          'Достаточно метаданных, чтобы восстановить весь ключ за минуту на ноутбуке',
          'Полную первую половину мастер-ключа в открытом шестнадцатеричном виде'
        ],
        answer: 1,
        expEn: 'In a threshold (k, n) Shamir scheme, possessing fewer than k shares reveals no statistical clue about the underlying secret.',
        expRu: 'В пороговой схеме Шамира (k, n) владение числом долей меньше k не даёт абсолютно никакой информации о самом секрете.'
      },
      {
        num: 30,
        section: 'Crypto & PKI',
        topicRef: 'm18',
        qEn: 'Zhanna argues against adopting a vendor\'s secret proprietary encryption formula for mobile banking and cites Kerckhoffs\'s principle. What core rule does Kerckhoffs\'s principle state?',
        qRu: 'Жанна выступает против использования закрытого проприетарного алгоритма шифрования в мобильном банкинге, ссылаясь на принцип Керкгоффса. Какое базовое правило выражает этот принцип?',
        options: [
          'Encryption algorithms must be deleted immediately after their source code is compiled',
          'Symmetric keys must be shorter than 32 bits to maximize mobile battery life',
          'A cryptosystem should remain secure even if everything about the system except the secret key is public knowledge',
          'Only government employees should be permitted to inspect network packet headers'
        ],
        optionsRu: [
          'Алгоритмы шифрования нужно удалять сразу после компиляции исходного кода',
          'Симметричные ключи должны быть короче 32 бит для экономии заряда батареи',
          'Криптосистема должна оставаться стойкой, даже если о ней известно всё, кроме секретного ключа',
          'Только госслужащим разрешается проверять заголовки сетевых пакетов'
        ],
        answer: 2,
        expEn: 'Open peer-reviewed algorithms survive scrutiny because security relies on keeping keys secret rather than hiding the design.',
        expRu: 'Открытые алгоритмы проходят независимую проверку, поскольку стойкость должна зависеть от секретности ключа, а не от скрытия конструкции.'
      },
      {
        num: 31,
        section: 'Crypto & PKI',
        topicRef: 'm19',
        qEn: 'Marat manages a public fintech domain and wants to detect or prevent unauthorized rogue Certificate Authorities from issuing fraudulent TLS certificates for his site. Which pair of controls directly addresses this?',
        qRu: 'Марат управляет публичным финтех-доменом и хочет выявлять и предотвращать выпуск поддельных TLS-сертификатов недобросовестными удостоверяющими центрами. Какая пара механизмов напрямую решает эту задачу?',
        options: [
          'Certificate Transparency (CT) logs and DNS Certification Authority Authorization (CAA) records',
          'Disabling IPv6 routing and turning off HTTP/2 multiplexing',
          'Replacing TLS certificates with static MAC address filters on Wi-Fi routers',
          'Hiding the domain\'s WHOIS contact email and enabling SNMP version 1'
        ],
        optionsRu: [
          'Журналы прозрачности сертификатов (Certificate Transparency) и записи DNS CAA',
          'Отключение маршрутизации IPv6 и мультиплексирования HTTP/2',
          'Замена сертификатов TLS статическими фильтрами MAC-адресов на Wi-Fi роутере',
          'Сокрытие контактного email в WHOIS и включение SNMP версии 1'
        ],
        answer: 0,
        expEn: 'CAA specifies which CAs may issue certificates for a domain, while CT logs make every issued certificate publicly auditable.',
        expRu: 'DNS CAA указывает, какие УЦ вправе выпускать сертификаты для домена, а журналы CT делают все выпущенные сертификаты доступными для аудита.'
      },
      {
        num: 32,
        section: 'Crypto & PKI',
        topicRef: 'm19',
        qEn: 'Students visiting a newly deployed KBTU lab portal receive a full-page browser warning stating the certificate is untrusted because the server presents a self-signed certificate. Why does the browser raise this alert?',
        qRu: 'Студенты при открытии нового лабораторного портала КБТУ видят предупреждение браузера о недоверенном сертификате, так как сервер предъявляет самоподписанный сертификат. Почему браузер выводит это предупреждение?',
        options: [
          'Self-signed certificates disable CPU memory encryption on the client laptop',
          'Self-signed certificates cannot establish any encrypted channel even for testing',
          'The web server exceeded its maximum daily bandwidth quota',
          'The certificate does not chain up to a publicly trusted Certificate Authority in the browser\'s trust store, so identity cannot be independently verified'
        ],
        optionsRu: [
          'Самоподписанные сертификаты отключают шифрование памяти процессора на ноутбуке клиента',
          'Самоподписанные сертификаты не способны установить зашифрованный канал даже для тестов',
          'Веб-сервер превысил дневную квоту пропускной способности',
          'Сертификат не выстраивает цепочку доверия к доверенному УЦ из хранилища браузера, поэтому подлинность сервера нельзя независимо подтвердить'
        ],
        answer: 3,
        expEn: 'Without a trusted CA signature chaining to the local trust store, browsers cannot confirm the certificate legitimately belongs to that domain.',
        expRu: 'Без подписи доверенного УЦ из хранилища доверия браузер не может подтвердить, что сертификат действительно принадлежит данному домену.'
      },
      {
        num: 33,
        section: 'Crypto & PKI',
        topicRef: 'm19',
        qEn: 'Aliya configures HTTP Strict Transport Security (HSTS) on an online banking web portal. Which downgrade threat does HSTS specifically prevent for returning visitors?',
        qRu: 'Алия включает заголовок HTTP Strict Transport Security (HSTS) на веб-портале онлайн-банкинга. Какую атаку понижения уровня HSTS конкретно предотвращает для повторных посетителей?',
        options: [
          'Physical theft of backup tapes from a locked archive vault',
          'Unauthorized SQL schema edits executed by an internal DBA',
          'SSL stripping attacks that attempt to force the browser from HTTPS down to unencrypted HTTP',
          'Phishing phone calls requesting a customer\'s verbal account number'
        ],
        optionsRu: [
          'Физическую кражу резервных лент из запертого архива',
          'Несанкционированные изменения схемы SQL внутренним администратором БД',
          'Атаки SSL stripping, пытающиеся принудительно перевести браузер с HTTPS на незашифрованный HTTP',
          'Телефонный фишинг с запросом номера счёта в разговоре'
        ],
        answer: 2,
        expEn: 'HSTS instructs browsers to connect strictly over HTTPS, blocking plaintext downgrade maneuvers before the first insecure request leaves.',
        expRu: 'HSTS обязывает браузер подключаться исключительно по HTTPS, блокируя попытки понижения соединения до отправки открытого запроса.'
      },
      {
        num: 34,
        section: 'Crypto & PKI',
        topicRef: 'm17',
        qEn: 'Kuanysh explains the three states of data to a cloud compliance auditor: disk encryption protects Data at Rest, TLS protects Data in Transit, and hardware CPU enclaves (confidential computing) protect which state?',
        qRu: 'Куаныш объясняет аудитору по соответствию в облаке три состояния данных: шифрование дисков защищает Data at Rest, TLS защищает Data in Transit, а аппаратные анклавы ЦП (конфиденциальные вычисления) защищают какое состояние?',
        options: [
          'Data in Trash after hard drive degaussing',
          'Data in Use while actively processed inside system memory and CPU',
          'Data in Print on locked office laser printers',
          'Data in DNS during domain registration renewal'
        ],
        optionsRu: [
          'Данные в корзине после размагничивания жёсткого диска',
          'Данные в использовании (Data in Use) во время их обработки в оперативной памяти и процессоре',
          'Печатные данные на закрытых офисных лазерных принтерах',
          'Данные в DNS при продлении регистрации домена'
        ],
        answer: 1,
        expEn: 'Confidential computing isolates and encrypts active memory regions so data remains shielded even while computations run on cloud hosts.',
        expRu: 'Конфиденциальные вычисления изолируют и шифруют области оперативной памяти, защищая данные непосредственно во время их обработки.'
      },
      {
        num: 35,
        section: 'Access, Risk & Governance',
        topicRef: 'm22',
        qEn: 'A legacy university accounting web app cannot be patched until next month\'s maintenance window, so the security team deploys a virtual patching rule on the Web Application Firewall (WAF) in front of it. What type of control is this?',
        qRu: 'Устаревшее веб-приложение университетской бухгалтерии нельзя обновить до планового окна в следующем месяце, поэтому команда ИБ настраивает виртуальное правило на WAF перед ним. Какой это тип меры контроля?',
        options: [
          'Deterrent physical control',
          'Corrective recovery control',
          'Compensating control',
          'Directive policy control'
        ],
        optionsRu: [
          'Сдерживающая физическая мера',
          'Корректирующая мера восстановления',
          'Компенсирующая мера контроля (Compensating control)',
          'Директивная административная мера'
        ],
        answer: 2,
        expEn: 'A compensating control provides temporary or alternate risk reduction when the primary control—such as vendor patching—cannot yet be applied.',
        expRu: 'Компенсирующая мера временно или альтернативно снижает риск, когда основную меру (например, установку патча) пока невозможно применить.'
      },
      {
        num: 36,
        section: 'Access, Risk & Governance',
        topicRef: 'm22',
        qEn: 'After detecting ransomware activity on a finance workstation, the incident response team isolates the infected machine from the network and restores clean files from an immutable offline backup. Which control category best fits these actions?',
        qRu: 'После обнаружения программы-вымогателя на рабочей станции финансового отдела команда реагирования изолирует заражённый ПК от сети и восстанавливает чистые файлы из неизменяемой офлайн-копии. К какой категории мер относятся эти действия?',
        options: [
          'Corrective controls aimed at limiting damage and restoring normal operations',
          'Deterrent controls designed to scare potential trespassers away',
          'Preventive controls installed solely on external Wi-Fi antennas',
          'Compensating controls replacing annual employee security training'
        ],
        optionsRu: [
          'Корректирующие меры (Corrective controls), направленные на ограничение ущерба и восстановление нормальной работы',
          'Сдерживающие меры, призванные отпугнуть потенциальных нарушителей',
          'Превентивные меры, устанавливаемые только на внешние Wi-Fi антенны',
          'Компенсирующие меры, заменяющие ежегодное обучение сотрудников'
        ],
        answer: 0,
        expEn: 'Corrective controls act after an incident occurs to contain impact and return affected systems to a trusted baseline.',
        expRu: 'Корректирующие меры применяются после инцидента для локализации ущерба и возврата систем в доверенное состояние.'
      },
      {
        num: 37,
        section: 'Access, Risk & Governance',
        topicRef: 'm22',
        qEn: 'A bank posts a legal login warning banner stating all access is monitored and mounts clearly visible CCTV cameras above the data center entrance. What type of security control are these primarily?',
        qRu: 'Банк размещает юридический баннер предупреждения при входе о ведении мониторинга и устанавливает хорошо заметные камеры видеонаблюдения над входом в ЦОД. Каким типом мер безопасности они являются в первую очередь?',
        options: [
          'Detective cryptographic controls',
          'Corrective backup controls',
          'Redundant failover controls',
          'Deterrent controls intended to discourage unauthorized behavior'
        ],
        optionsRu: [
          'Детективные криптографические меры',
          'Корректирующие меры резервного копирования',
          'Избыточные меры отказоустойчивости',
          'Сдерживающие меры (Deterrent controls), призванные отбить желание совершать несанкционированные действия'
        ],
        answer: 3,
        expEn: 'Visible cameras and warning notices increase perceived risk of getting caught, discouraging casual or opportunistic violations.',
        expRu: 'Заметные камеры и предупреждающие баннеры повышают воспринимаемый риск быть раскрытым, удерживая от несанкционированных действий.'
      },
      {
        num: 38,
        section: 'Access, Risk & Governance',
        topicRef: 'm13',
        qEn: 'A SaaS company configures its payroll portal to grant access only when the requester is in the HR department, connects via the corporate VPN, logs in between 09:00 and 18:00 Almaty time, and uses a company-managed laptop. Which access control model is this?',
        qRu: 'SaaS-компания настраивает портал расчёта зарплаты так, чтобы доступ выдавался только сотрудникам HR, подключённым через корпоративный VPN, с 09:00 до 18:00 по времени Алматы и с управляемого корпоративного ноутбука. Какая модель контроля доступа используется?',
        options: [
          'Discretionary Access Control (DAC)',
          'Attribute-Based Access Control (ABAC)',
          'Unrestricted Anonymous Access Control',
          'Physical Keycard-Only Access Control'
        ],
        optionsRu: [
          'Дискреционное управление доступом (DAC)',
          'Атрибутивное управление доступом (ABAC)',
          'Неограниченный анонимный доступ',
          'Доступ исключительно по физическим пропускам'
        ],
        answer: 1,
        expEn: 'ABAC evaluates multiple dynamic attributes—user department, network, time window, and device posture—before permitting access.',
        expRu: 'Модель ABAC оценивает совокупность динамических атрибутов — отдел, сеть, время и статус устройства — перед выдачей доступа.'
      },
      {
        num: 39,
        section: 'Access, Risk & Governance',
        topicRef: 'm13',
        qEn: 'How does a Mandatory Access Control (MAC) system enforcing the Bell-LaPadula confidentiality model differ from Discretionary Access Control (DAC)?',
        qRu: 'Чем система мандатного контроля доступа (MAC), реализующая модель конфиденциальности Белла — ЛаПадулы, отличается от дискреционного контроля доступа (DAC)?',
        options: [
          'MAC enforces system-wide clearance labels centrally ("no read up, no write down"), whereas DAC lets resource owners decide permissions',
          'MAC allows any employee to share secret files freely with external contractors, whereas DAC bans file sharing entirely',
          'MAC applies exclusively to public marketing websites, whereas DAC is reserved for classified military networks',
          'MAC removes user authentication completely, whereas DAC requires hardware biometric tokens'
        ],
        optionsRu: [
          'MAC централизованно применяет системные метки допуска («не читай вверх, не пиши вниз»), тогда как в DAC правами распоряжается владелец ресурса',
          'MAC разрешает любому сотруднику свободно делиться секретными файлами с подрядчиками, а DAC полностью запрещает обмен',
          'MAC используется только на публичных рекламных сайтах, а DAC — исключительно в закрытых военных сетях',
          'MAC отменяет аутентификацию пользователей, а DAC требует аппаратных биометрических токенов'
        ],
        answer: 0,
        expEn: 'Bell-LaPadula MAC blocks unauthorized upward reads and downward writes using immutable labels instead of owner discretion.',
        expRu: 'Модель Белла — ЛаПадулы в MAC запрещает чтение более высоких уровней и запись на более низкие по строгим меткам, а не по усмотрению владельца.'
      },
      {
        num: 40,
        section: 'Access, Risk & Governance',
        topicRef: 'm13',
        qEn: 'In a fintech company\'s CI/CD deployment pipeline, a developer who writes payment-routing code is barred from approving their own pull request or pushing it directly to production without a separate peer reviewer. Which governance principle is enforced?',
        qRu: 'В конвейере CI/CD финтех-компании разработчик, пишущий код маршрутизации платежей, не может сам одобрить свой pull request или выкатить его в продакшн без отдельного ревьюера. Какой принцип управления здесь реализуется?',
        options: [
          'Security through obscurity',
          'Single point of failure optimization',
          'Data minimization for backup retention',
          'Separation of Duties (SoD)'
        ],
        optionsRu: [
          'Безопасность через неясность',
          'Оптимизация единой точки отказа',
          'Минимизация данных при хранении бэкапов',
          'Разделение обязанностей (Separation of Duties, SoD)'
        ],
        answer: 3,
        expEn: 'Separation of Duties splits critical tasks across distinct individuals to reduce the chance of unilateral error or insider fraud.',
        expRu: 'Разделение обязанностей распределяет критичные этапы между разными людьми, снижая риск единоличной ошибки или злоупотребления.'
      },
      {
        num: 41,
        section: 'Access, Risk & Governance',
        topicRef: 'm13',
        qEn: 'A summer marketing intern at an e-commerce platform is granted full production database administrator privileges just to download a weekly newsletter subscriber count. Which fundamental security principle is violated?',
        qRu: 'Летнему стажёру отдела маркетинга интернет-магазина выдают полные права администратора производственной базы данных только ради выгрузки еженедельного числа подписчиков рассылки. Какой фундаментальный принцип безопасности нарушен?',
        options: [
          'Kerckhoffs\'s principle of open design',
          'High availability clustering',
          'Principle of Least Privilege',
          'Non-repudiation of TLS logs'
        ],
        optionsRu: [
          'Принцип открытой архитектуры Керкгоффса',
          'Кластеризация высокой доступности',
          'Принцип наименьших привилегий (Least Privilege)',
          'Неотказуемость журналов TLS'
        ],
        answer: 2,
        expEn: 'Least Privilege grants only the minimum access necessary for a task, such as a read-only aggregate report rather than admin control.',
        expRu: 'Принцип наименьших привилегий требует выдавать только минимально необходимые права, например доступ на чтение сводного отчёта вместо прав администратора.'
      },
      {
        num: 42,
        section: 'Access, Risk & Governance',
        topicRef: 'm17',
        qEn: 'During a cloud audit, Daniyar discovers an active long-lived API/IAM access key belonging to a former DevOps contractor whose engagement ended eight months ago. What is the safest immediate risk-mitigation practice?',
        qRu: 'В ходе аудита облака Данияр находит активный долгоживущий ключ доступа API/IAM, принадлежащий бывшему DevOps-подрядчику, проект которого завершился восемь месяцев назад. Какая практика снижения риска является наиболее безопасной?',
        options: [
          'Leave the key active indefinitely in case a future project hires the same contractor again',
          'Revoke the orphaned key promptly, check recent audit history for misuse, and shift toward automated offboarding with short-lived federated credentials',
          'Share the old key with the current interns so it does not go unused',
          'Rename the IAM account label while keeping the exact same secret key string active'
        ],
        optionsRu: [
          'Оставить ключ активным навсегда на случай повторного найма того же подрядчика',
          'Немедленно отозвать бесхозный ключ, проверить историю его использования и внедрить автоматизированный offboarding с короткоживущими федеративными токенами',
          'Передать старый ключ текущим стажёрам, чтобы он не простаивал',
          'Переименовать учётную запись IAM, сохранив прежний активный секретный ключ'
        ],
        answer: 1,
        expEn: 'Orphaned credentials bypass normal lifecycle oversight; revoking them and adopting temporary tokens removes dormant backdoors.',
        expRu: 'Бесхозные ключи выпадают из контроля жизненного цикла; их отзыв и переход на временные токены устраняют скрытые лазейки доступа.'
      },
      {
        num: 43,
        section: 'Access, Risk & Governance',
        topicRef: 'm13',
        qEn: 'Employees who transfer between finance, operations, and IT roles at a university gradually accumulate legacy permissions from every former department over several years. Which periodic governance process specifically combats this privilege creep?',
        qRu: 'Сотрудники, переходящие между финансовым, операционным и ИТ-отделами университета, за несколько лет накапливают старые права от всех прежних должностей. Какой регулярный процесс управления конкретно борется с таким «расползанием» привилегий (privilege creep)?',
        options: [
          'Annual laptop hardware warranty renewal',
          'Monthly DNS TTL shortening',
          'Replacing HTTPS certificates with self-signed certificates',
          'Periodic user access recertification and entitlement reviews'
        ],
        optionsRu: [
          'Ежегодное продление аппаратной гарантии на ноутбуки',
          'Ежемесячное сокращение времени жизни DNS TTL',
          'Замена HTTPS-сертификатов на самоподписанные',
          'Периодическая ресертификация прав доступа и ревизия полномочий'
        ],
        answer: 3,
        expEn: 'Regular access reviews require managers to validate current needs and strip obsolete roles left over from past transfers.',
        expRu: 'Регулярная ревизия прав заставляет руководителей подтверждать актуальную необходимость доступа и удалять устаревшие полномочия.'
      },
      {
        num: 44,
        section: 'Access, Risk & Governance',
        topicRef: 'm14',
        qEn: 'A regional bank transitions from trusting all traffic inside its office LAN to a Zero Trust architecture. Which core principle defines Zero Trust?',
        qRu: 'Региональный банк переходит от безусловного доверия всему трафику внутри офисной LAN к архитектуре Zero Trust. Какой ключевой принцип определяет Zero Trust?',
        options: [
          'Assume breach, verify every request explicitly based on identity and context, and grant minimal access per resource',
          'Eliminate all encryption inside corporate offices to simplify packet troubleshooting',
          'Trust any laptop permanently once it successfully connects to the lobby Wi-Fi once',
          'Block every remote worker from accessing SaaS services regardless of authentication strength'
        ],
        optionsRu: [
          'Исходить из предположения о компрометации, явно проверять каждый запрос по личности и контексту и давать минимальный доступ к ресурсу',
          'Убрать всё шифрование внутри офиса для упрощения диагностики трафика',
          'Доверять любому ноутбуку бессрочно после одного подключения к Wi-Fi в фойе',
          'Запретить всем удалённым сотрудникам доступ к SaaS-сервисам независимо от надёжности аутентификации'
        ],
        answer: 0,
        expEn: 'Zero Trust replaces implicit perimeter trust with continuous per-request verification and minimal segmented privileges.',
        expRu: 'Zero Trust заменяет неявное доверие периметру непрерывной проверкой каждого запроса и минимальными сегментированными правами.'
      },
      {
        num: 45,
        section: 'Access, Risk & Governance',
        topicRef: 'ref-logic',
        qEn: 'During a STRIDE threat-modeling workshop for a payment transfer portal, Dana asks how to handle a threat where a customer denies ever approving a completed wire transfer. Which STRIDE category is this, and which controls mitigate it?',
        qRu: 'На сессии моделирования угроз STRIDE для платёжного портала Дана спрашивает, как защититься от ситуации, когда клиент отрицает факт подтверждения выполненного перевода. Какая это категория STRIDE и какие меры её снижают?',
        options: [
          'Information Disclosure; mitigated by increasing monitor brightness',
          'Elevation of Privilege; mitigated by disabling password complexity',
          'Repudiation; mitigated by immutable append-only audit logs and cryptographic digital signatures',
          'Denial of Service; mitigated by sharing administrator credentials across shifts'
        ],
        optionsRu: [
          'Раскрытие информации; снижается увеличением яркости мониторов',
          'Повышение привилегий; снижается отключением сложности паролей',
          'Отказ от авторства (Repudiation); снижается неизменяемыми журналами аудита и криптографическими цифровыми подписями',
          'Отказ в обслуживании; снижается передачей учётных данных администратора между сменами'
        ],
        answer: 2,
        expEn: 'Digital signatures and tamper-evident append-only logs establish reliable proof of who initiated a transaction, countering repudiation.',
        expRu: 'Цифровые подписи и защищённые от изменения журналы аудита дают доказуемое подтверждение инициатора операции, нейтрализуя отказ от авторства.'
      },
      {
        num: 46,
        section: 'Access, Risk & Governance',
        topicRef: 'ref-logic',
        qEn: 'In a microservices fintech architecture, Madina assesses the risk that an intermediary modifies invoice amounts inside an internal API message while in transit. Which STRIDE threat category and integrity control apply?',
        qRu: 'В микросервисной финтех-архитектуре Мадина оценивает риск того, что посредник изменит сумму счёта внутри внутреннего API-сообщения при передаче. Какая категория STRIDE и мера контроля целостности применимы?',
        options: [
          'Spoofing; mitigated exclusively by visible CCTV cameras in the lobby',
          'Tampering; mitigated by HMAC message authentication codes or digital signatures verifying integrity',
          'Repudiation; mitigated by shortening server backup retention to one day',
          'Denial of Service; mitigated by removing authentication checks on GET requests'
        ],
        optionsRu: [
          'Подмена (Spoofing); снижается исключительно камерами наблюдения в холле',
          'Фальсификация (Tampering); снижается кодами аутентификации сообщений HMAC или цифровыми подписями для проверки целостности',
          'Отказ от авторства; снижается сокращением срока хранения бэкапов до одного дня',
          'Отказ в обслуживании; снижается отключением аутентификации для GET-запросов'
        ],
        answer: 1,
        expEn: 'Tampering targets data integrity, and cryptographic integrity checks like HMAC or signatures reveal unauthorized alterations immediately.',
        expRu: 'Фальсификация нарушает целостность данных, а криптографическая проверка вроде HMAC или подписи немедленно выявляет искажение.'
      },
      {
        num: 47,
        section: 'Access, Risk & Governance',
        topicRef: 'm25',
        qEn: 'Timur\'s vulnerability team can patch only one system tonight: Server A has a very high CVSS score but sits isolated in an offline lab with no known attacks, while Server B has a moderately high CVSS score, is internet-facing, and appears on a Known Exploited Vulnerabilities (KEV) catalog. Which should be patched first and why?',
        qRu: 'Команда Тимура успевает обновить сегодня ночью только один сервер: у сервера A очень высокий балл CVSS, но он изолирован в офлайн-лаборатории без известных атак; у сервера B балл CVSS чуть ниже, но он доступен из интернета и включён в каталог активно эксплуатируемых уязвимостей (KEV). Что обновить первым и почему?',
        options: [
          'Server B, because real-world active exploitation combined with internet exposure drives much higher immediate risk than base severity score alone',
          'Server A, because base CVSS score is the only factor security teams are permitted to use',
          'Neither server, because vulnerabilities should be patched strictly in alphabetical hostname order',
          'Server A, because offline lab machines always face greater botnet traffic than public servers'
        ],
        optionsRu: [
          'Сервер B, так как реальная активная эксплуатация в сочетании с доступностью из интернета создаёт намного более высокий непосредственный риск, чем один только базовый балл',
          'Сервер A, так как базовый балл CVSS — единственный разрешённый критерий приоритизации',
          'Ни один из серверов, так как обновления должны ставиться строго по алфавиту имён хостов',
          'Сервер A, так как изолированные лабораторные машины всегда получают больше трафика ботнетов, чем публичные'
        ],
        answer: 0,
        expEn: 'Effective triage combines severity with threat activity (KEV) and asset exposure rather than relying solely on theoretical base scores.',
        expRu: 'Эффективная приоритизация сочетает оценку серьёзности с реальной активностью атак (KEV) и доступностью актива вместо опоры на один базовый балл.'
      },
      {
        num: 48,
        section: 'Access, Risk & Governance',
        topicRef: 'm26',
        qEn: 'An e-commerce asset is valued at $50,000 (AV), an outage incident damages 40 percent of it (EF = 0.40), and it occurs once every two years (ARO = 0.5). Using SLE = AV x EF and ALE = SLE x ARO, is buying a $15,000/year safeguard that completely prevents this loss financially justified?',
        qRu: 'Стоимость актива интернет-магазина составляет $50 000 (AV), инцидент приводит к потере 40 процентов (EF = 0,40) и случается раз в два года (ARO = 0,5). Используя SLE = AV x EF и ALE = SLE x ARO, оправдана ли финансово покупка защитной меры за $15 000 в год, полностью устраняющей этот риск?',
        options: [
          'Yes, because SLE equals $50,000 and justifies spending up to $45,000 annually',
          'Yes, because any security tool costing under $20,000 is automatically cost-effective',
          'No, because the annual expected loss (ALE) is $10,000, which is less than the $15,000 annual safeguard cost',
          'No, because quantitative risk formulas never apply to assets valued below $1 million'
        ],
        optionsRu: [
          'Да, так как SLE равен $50 000 и оправдывает ежегодные затраты до $45 000',
          'Да, так как любой инструмент дешевле $20 000 автоматически считается выгодным',
          'Нет, так как ожидаемый годовой ущерб (ALE) составляет $10 000, что меньше ежегодной стоимости меры защиты в $15 000',
          'Нет, так как количественные формулы оценки рисков не применяются к активам дешевле $1 млн'
        ],
        answer: 2,
        expEn: 'With SLE = $50,000 x 0.40 = $20,000 and ALE = $20,000 x 0.5 = $10,000/yr, paying $15,000/yr exceeds the expected annual loss.',
        expRu: 'При SLE = $50 000 x 0,40 = $20 000 и ALE = $20 000 x 0,5 = $10 000 в год расход $15 000 в год превышает ожидаемые годовые потери.'
      },
      {
        num: 49,
        section: 'Access, Risk & Governance',
        topicRef: 'm26',
        qEn: 'A board member proposes canceling MFA and backup investments because the company purchased a comprehensive cyber insurance policy. What key limitation of Risk Transfer must the CISO explain?',
        qRu: 'Член совета директоров предлагает отменить инвестиции в MFA и резервное копирование, поскольку компания купила расширенный полис киберстрахования. Какое ключевое ограничение передачи риска (Risk Transfer) должен объяснить CISO?',
        options: [
          'Cyber insurance automatically deploys firewalls to prevent every ransomware outbreak',
          'Cyber insurance can offset certain financial losses, but it cannot transfer legal accountability, regulatory duties, or reputational damage',
          'Risk transfer eliminates the need for incident response plans under Kazakhstan corporate law',
          'Insurers unconditionally reimburse breaches even when basic agreed security controls are intentionally removed'
        ],
        optionsRu: [
          'Киберстрахование автоматически разворачивает межсетевые экраны и предотвращает любые атаки вымогателей',
          'Киберстрахование может покрыть часть финансовых потерь, но не снимает юридическую ответственность, требования регуляторов и репутационный ущерб',
          'Передача риска отменяет необходимость планов реагирования на инциденты по закону',
          'Страховщики безусловно возмещают любые взломы, даже при намеренном отключении базовых мер защиты'
        ],
        answer: 1,
        expEn: 'Insurance shares financial exposure after an event but leaves operational, legal, compliance, and trust obligations with the organization.',
        expRu: 'Страховка частично компенсирует финансовые потери после инцидента, но не снимает с организации правовую, регуляторную и репутационную ответственность.'
      },
      {
        num: 50,
        section: 'Access, Risk & Governance',
        topicRef: 'm22',
        qEn: 'A Kazakhstani SaaS provider processes citizens\' personal data subject to Law of the Republic of Kazakhstan No. 94-V ("On Personal Data and Their Protection") and organizes governance under the Three Lines Model. Which statement accurately describes the three lines?',
        qRu: 'Казахстанский SaaS-провайдер обрабатывает персональные данные граждан согласно Закону РК № 94-V («О персональных данных и их защите») и выстраивает управление по модели трёх линий (Three Lines Model). Какое утверждение точно описывает эти три линии?',
        options: [
          '1st line is external regulators, 2nd line is competitors, and 3rd line is software vendors',
          '1st line is firewall rules, 2nd line is backup tapes, and 3rd line is physical door locks',
          '1st line handles internal audit exclusively, 2nd line writes code, and 3rd line owns customer marketing budgets',
          '1st line operates daily business processes and controls, 2nd line sets security/risk policies and oversight, and 3rd line provides independent internal audit assurance'
        ],
        optionsRu: [
          '1-я линия — внешние регуляторы, 2-я линия — конкуренты, 3-я линия — поставщики ПО',
          '1-я линия — правила файрвола, 2-я линия — резервные ленты, 3-я линия — дверные замки',
          '1-я линия проводит только внутренний аудит, 2-я пишет код, 3-я управляет маркетинговыми бюджетами',
          '1-я линия выполняет ежедневные операции и контроли, 2-я задаёт политики и надзор по ИБ/рискам, а 3-я обеспечивает независимую оценку внутреннего аудита'
        ],
        answer: 3,
        expEn: 'The Three Lines Model separates operational execution (1st), risk and compliance oversight (2nd), and independent internal audit (3rd) to protect governance integrity under requirements such as Law 94-V.',
        expRu: 'Модель трёх линий разделяет операционное исполнение (1-я), надзор за рисками и соответствием (2-я) и независимый внутренний аудит (3-я) для надлежащего соблюдения требований, включая Закон РК № 94-V.'
      }
    ]
  });
})();
