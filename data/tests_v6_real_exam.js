(function () {
  'use strict';
  window.CSF_TESTS = window.CSF_TESTS || [];
  window.CSF_TESTS.push({
    id: 'v6',
    code: 'V6',
    titleEn: 'Variant 6 — Real 2026 Exam Paper (Photographed Q4–Q48)',
    titleRu: 'Вариант 6 — Реальный экзамен 2026 (фото билета Q4–Q48)',
    descEn: '45 exact questions (Q4–Q48) transcribed verbatim from the 10 photographed exam pages, with verified answer key, Russian translations, and explanations. Note: Q1–Q3, Q4 original stem, and Q49–Q50 were not in the uploaded photos.',
    descRu: '45 точных вопросов (Q4–Q48), переписанных с 10 сфотографированных страниц реального экзамена, с проверенными ответами, переводом и пояснениями. Примечание: вопросы Q1–Q3, текст вопроса Q4 и Q49–Q50 отсутствовали на фото.',
    sections: ['All', 'Real Exam (Q4–Q25)', 'Real Exam (Q26–Q48)'],
    questions: [
      {
        num: 4,
        section: 'Real Exam (Q4–Q25)',
        topicRef: 'lec02',
        qEn: "Which scenario best describes a supply chain attack? [Stem reconstructed from photographed options]",
        qRu: "Какой сценарий наиболее точно описывает атаку на цепочку поставок? [Формулировка восстановлена по вариантам на фото]",
        options: [
          "The theft of a device while it is being delivered to a customer",
          "The injection of malicious code into a legitimate program or one of its components at the developer's end",
          "A user downloading a program from an unofficial website found via a search engine ad, rather than the official one",
          "Hacking into an online store's stock management system to alter product prices"
        ],
        optionsRu: [
          "Кража устройства во время его доставки клиенту",
          "Внедрение вредоносного кода в легитимную программу или один из её компонентов на стороне разработчика",
          "Загрузка пользователем программы с неофициального сайта из рекламы в поисковике вместо официального",
          "Взлом системы складского учёта интернет-магазина с целью изменения цен на товары"
        ],
        answer: 1,
        expEn: "A supply chain attack compromises trusted software or dependencies upstream at the vendor so malicious changes reach downstream users.",
        expRu: "Атака на цепочку поставок компрометирует доверенное ПО или его компоненты на стороне поставщика, из-за чего вред доставляется конечным пользователям."
      },
      {
        num: 5,
        section: 'Real Exam (Q4–Q25)',
        topicRef: 'lec02',
        qEn: "What is the name of the attack in which an attacker uses 'username–password' pairs stolen from one site to attempt to log in to numerous others, relying on the reuse of passwords?",
        qRu: "Как называется атака, при которой злоумышленник использует пары «логин–пароль», украденные с одного сайта, для попыток входа на множество других, рассчитывая на повторное использование паролей?",
        options: [
          "SIM swapping",
          "Brute force",
          "Password spraying",
          "Credential stuffing"
        ],
        optionsRu: [
          "Подмена SIM-карты (SIM swapping)",
          "Полный перебор (Brute force)",
          "Распыление паролей (Password spraying)",
          "Подстановка учётных данных (Credential stuffing)"
        ],
        answer: 3,
        expEn: "Credential stuffing replays leaked username-password pairs across unrelated services and is mitigated by unique passwords and multi-factor authentication.",
        expRu: "Credential stuffing проверяет утёкшие пары логин-пароль на других сервисах, а защищают от него уникальные пароли и многофакторная аутентификация."
      },
      {
        num: 6,
        section: 'Real Exam (Q4–Q25)',
        topicRef: 'lec10',
        qEn: "A web page displays the familiar 'I'm not a robot' verification window and instructs the user to press Win+R, Ctrl+V and Enter in sequence. What happens when these instructions are followed?",
        qRu: "Веб-страница показывает привычное окно проверки «Я не робот» и предлагает пользователю последовательно нажать Win+R, Ctrl+V и Enter. Что произойдёт при выполнении этих инструкций?",
        options: [
          "The operating system scans the computer for viruses before accessing the website",
          "The website measures the visitor's reaction time to distinguish a human from a program",
          "The user manually executes the attacker's command, which has been placed in the clipboard beforehand",
          "The browser updates the security certificate for the visited website in the background, having first requested the user's permission"
        ],
        optionsRu: [
          "Операционная система проверит компьютер на вирусы перед открытием сайта",
          "Сайт измерит время реакции посетителя, чтобы отличить человека от программы",
          "Пользователь вручную выполнит команду злоумышленника, заранее помещённую в буфер обмена",
          "Браузер в фоновом режиме обновит сертификат безопасности посещаемого сайта, предварительно запросив разрешение пользователя"
        ],
        answer: 2,
        expEn: "This deceptive verification prompt tricks users into launching untrusted clipboard content through the system Run dialog.",
        expRu: "Такая поддельная проверка обманом заставляет пользователя запустить недоверенный текст из буфера обмена через системное окно «Выполнить»."
      },
      {
        num: 7,
        section: 'Real Exam (Q4–Q25)',
        topicRef: 'lec05',
        qEn: "Which mechanism became widely adopted in response to the incident in which the compromised DigiNotar certification authority issued hundreds of forged certificates?",
        qRu: "Какой механизм получил широкое распространение в ответ на инцидент, когда скомпрометированный центр сертификации DigiNotar выпустил сотни поддельных сертификатов?",
        options: [
          "Browsers ceasing to verify certificates in favor of verifying only the domain name",
          "A requirement that websites must obtain certificates exclusively from authorities located in the country where they are registered",
          "The transfer of authority to issue certificates exclusively to government bodies",
          "The mandatory recording of every issued certificate in a public ledger that prevents covert alterations"
        ],
        optionsRu: [
          "Отказ браузеров от проверки сертификатов в пользу проверки только доменного имени",
          "Требование к сайтам получать сертификаты исключительно в центрах сертификации той страны, где они зарегистрированы",
          "Передача права выдачи сертификатов исключительно государственным органам",
          "Обязательная запись каждого выданного сертификата в публичный журнал, предотвращающий скрытые изменения"
        ],
        answer: 3,
        expEn: "Public append-only certificate logs (Certificate Transparency) improve visibility and help detect unauthorized certificate issuance promptly.",
        expRu: "Публичные журналы сертификатов (Certificate Transparency) повышают прозрачность и позволяют быстро выявлять несанкционированный выпуск сертификатов."
      },
      {
        num: 8,
        section: 'Real Exam (Q4–Q25)',
        topicRef: 'lec05',
        qEn: "What mistake did Sony make when signing PlayStation 3 programs that allowed third parties to work out its secret key?",
        qRu: "Какую ошибку допустила компания Sony при подписании программ для PlayStation 3, что позволило третьим лицам вычислить её закрытый ключ?",
        options: [
          "The key was passed on to the attackers by a company employee who fell victim to a targeted phishing campaign",
          "A number that was supposed to be unique was reused when generating each signature",
          "The secret key was stored in unencrypted form on the game discs distributed",
          "The key was cracked by brute-forcing all possible combinations using a rented computing cluster"
        ],
        optionsRu: [
          "Ключ передал злоумышленникам сотрудник компании, ставший жертвой целевого фишинга",
          "Число, которое должно было быть уникальным, повторно использовалось при создании каждой подписи",
          "Закрытый ключ хранился в незашифрованном виде на распространяемых игровых дисках",
          "Ключ взломали полным перебором всех комбинаций на арендованном вычислительном кластере"
        ],
        answer: 1,
        expEn: "Reusing a per-signature random nonce undermines digital signature security and exposes the signing private key mathematically.",
        expRu: "Повторное использование одноразового случайного числа при подписании нарушает стойкость электронной подписи и позволяет восстановить закрытый ключ."
      },
      {
        num: 9,
        section: 'Real Exam (Q4–Q25)',
        topicRef: 'm13',
        qEn: "Which measure is 'detective' rather than preventive or corrective?",
        qRu: "Какая мера является «обнаруживающей» (detective), а не превентивной или корректирующей?",
        options: [
          "Training staff on information security policies",
          "Multi-factor authentication when logging in",
          "Analyzing event logs to flag unusual login attempts",
          "Restoring the system from a backup following an incident, followed by a check on the integrity of the restored data"
        ],
        optionsRu: [
          "Обучение персонала политикам информационной безопасности",
          "Многофакторная аутентификация при входе в систему",
          "Анализ журналов событий для выявления необычных попыток входа",
          "Восстановление системы из резервной копии после инцидента с последующей проверкой целостности восстановленных данных"
        ],
        answer: 2,
        expEn: "Detective controls identify suspicious or unauthorized activity after it starts, whereas preventive controls block it and corrective controls restore operations.",
        expRu: "Обнаруживающие меры выявляют подозрительные действия уже после их начала, тогда как превентивные предотвращают их, а корректирующие восстанавливают работу."
      },
      {
        num: 10,
        section: 'Real Exam (Q4–Q25)',
        topicRef: 'm18',
        qEn: "Which description correctly reflects the sequence of steps the author follows to confirm the authorship and integrity of an electronic document?",
        qRu: "Какое описание правильно отражает последовательность действий автора для подтверждения авторства и целостности электронного документа?",
        options: [
          "The document is encrypted in its entirety using the recipient's public key, which, in the parties' view, simultaneously confirms both authorship and integrity",
          "The hash calculated from the document is encrypted using the author's private key, and the recipient verifies the result using the author's public key",
          "A scanned image of the signature and seal, authenticated by a password from the portal, is attached to the document",
          "The document is encrypted using the recipient's private key, which has been provided to the author in advance by a certification authority"
        ],
        optionsRu: [
          "Документ полностью шифруется открытым ключом получателя, что, по мнению сторон, одновременно подтверждает и авторство, и целостность",
          "Вычисленный от документа хеш шифруется закрытым ключом автора, а получатель проверяет результат с помощью открытого ключа автора",
          "К документу прикрепляется отсканированное изображение подписи и печати, подтверждённое паролем от портала",
          "Документ шифруется закрытым ключом получателя, заранее переданным автору центром сертификации"
        ],
        answer: 1,
        expEn: "Signing a document digest with the author's private key allows anyone with the corresponding public key to verify integrity and origin.",
        expRu: "Подписание хеша документа закрытым ключом автора позволяет любому получателю проверить целостность и подлинность источника открытым ключом."
      },
      {
        num: 11,
        section: 'Real Exam (Q4–Q25)',
        topicRef: 'lec09',
        qEn: "What conclusion did organizations draw regarding the roll-out of updates following the widespread outage caused by an incorrect update to CrowdStrike security software in July 2024?",
        qRu: "Какой вывод сделали организации о развёртывании обновлений после масштабного сбоя, вызванного некорректным обновлением ПО безопасности CrowdStrike в июле 2024 года?",
        options: [
          "Updates must be rolled out in stages, with a pre-prepared recovery plan in place",
          "Such failures can only be prevented by completely abandoning anti-virus software",
          "Updates should be installed simultaneously on all devices so that none remain unprotected",
          "It is advisable not to install security software updates at all"
        ],
        optionsRu: [
          "Обновления должны раскатываться поэтапно при наличии заранее подготовленного плана восстановления",
          "Подобные сбои можно предотвратить только полным отказом от антивирусного ПО",
          "Обновления следует устанавливать одновременно на все устройства, чтобы ни одно не оставалось без защиты",
          "Рекомендуется вообще не устанавливать обновления программ безопасности"
        ],
        answer: 0,
        expEn: "Phased rollouts paired with tested rollback and recovery plans contain faulty updates before they disrupt an entire fleet.",
        expRu: "Поэтапное развёртывание вместе с проверенным планом отката и восстановления ограничивает масштаб сбоя от неудачного обновления."
      },
      {
        num: 12,
        section: 'Real Exam (Q4–Q25)',
        topicRef: 'm25',
        qEn: "Under what condition, according to a 'cost–benefit' analysis, is the implementation of a security measure deemed economically justified?",
        qRu: "При каком условии, согласно анализу «затраты–выгоды», внедрение меры безопасности считается экономически оправданным?",
        options: [
          "If its implementation is required by an auditor, even where the risk level is extremely low",
          "If its cost exceeds the value of the asset being protected, which indicates a high level of reliability",
          "If the measure reduces the risk to zero, regardless of its cost",
          "If the annual cost of the measure does not exceed the value of the losses it prevents"
        ],
        optionsRu: [
          "Если её внедрения требует аудитор, даже при крайне низком уровне риска",
          "Если её стоимость превышает ценность защищаемого актива, что говорит о высокой надёжности",
          "Если мера снижает риск до нуля независимо от её стоимости",
          "Если годовая стоимость меры не превышает величину потерь, которые она предотвращает"
        ],
        answer: 3,
        expEn: "A control is cost-effective when its annualized cost is lower than or equal to the expected annual loss reduction it provides.",
        expRu: "Защитная мера экономически оправдана, когда её годовая стоимость не превышает ожидаемую экономию от снижения годовых потерь."
      },
      {
        num: 13,
        section: 'Real Exam (Q4–Q25)',
        topicRef: 'm23',
        qEn: "What is the fundamental difference between penetration testing and vulnerability scanning?",
        qRu: "В чём заключается принципиальная разница между тестированием на проникновение и сканированием уязвимостей?",
        options: [
          "Penetration testing is fully automated, requires no specialist involvement and is carried out weekly",
          "Penetration testing is cheaper and is carried out much more frequently",
          "The specialist does not merely identify vulnerabilities, but attempts to exploit them",
          "Vulnerability scanning is carried out by ethical hackers, predominantly manually"
        ],
        optionsRu: [
          "Тестирование на проникновение полностью автоматизировано, не требует участия специалистов и проводится еженедельно",
          "Тестирование на проникновение дешевле и проводится значительно чаще",
          "Специалист не просто выявляет уязвимости, а пытается их эксплуатировать",
          "Сканирование уязвимостей выполняется этичными хакерами преимущественно вручную"
        ],
        answer: 2,
        expEn: "Vulnerability scanning catalogs potential weaknesses automatically, while authorized penetration testing actively validates whether those weaknesses pose real-world risk.",
        expRu: "Сканирование уязвимостей автоматически выявляет потенциальные слабые места, а авторизованное тестирование на проникновение проверяет их реальную реализуемость."
      },
      {
        num: 14,
        section: 'Real Exam (Q4–Q25)',
        topicRef: 'lec07',
        qEn: "Which principle underpins the 'Zero Trust' concept?",
        qRu: "Какой принцип лежит в основе концепции «нулевого доверия» (Zero Trust)?",
        options: [
          "Verifying a user once upon login, followed by granting them broad access to all resources",
          "Concentrating all security measures exclusively on the external network perimeter",
          "Unconditional trust in all users within the corporate network",
          "No trust by default and verifying every request regardless of its source"
        ],
        optionsRu: [
          "Однократная проверка пользователя при входе с последующим предоставлением широкого доступа ко всем ресурсам",
          "Сосредоточение всех мер защиты исключительно на внешнем периметре сети",
          "Безусловное доверие ко всем пользователям внутри корпоративной сети",
          "Отсутствие доверия по умолчанию и проверка каждого запроса независимо от его источника"
        ],
        answer: 3,
        expEn: "Zero Trust removes implicit network trust and continuously verifies identity, device posture, and authorization for every access request.",
        expRu: "Модель Zero Trust исключает неявное доверие к сети и требует постоянной проверки личности, устройства и прав для каждого запроса."
      },
      {
        num: 15,
        section: 'Real Exam (Q4–Q25)',
        topicRef: 'm13',
        qEn: "Why does the use of a single account by several employees undermine accountability, even with robust authentication?",
        qRu: "Почему использование одной учётной записи несколькими сотрудниками подрывает подотчётность даже при надёжной аутентификации?",
        options: [
          "It is impossible to determine from the logs exactly who carried out a particular action",
          "It is technically impossible to protect such accounts with a password",
          "Such accounts are automatically granted administrator rights",
          "Actions carried out under such accounts are not recorded in the logs at all"
        ],
        optionsRu: [
          "По журналам невозможно определить, кто именно выполнил конкретное действие",
          "Такие учётные записи технически невозможно защитить паролем",
          "Таким учётным записям автоматически выдаются права администратора",
          "Действия под такими учётными записями вообще не фиксируются в журналах"
        ],
        answer: 0,
        expEn: "Individual accounts are required for non-repudiation and audit trails so actions in logs can be tied to a specific person.",
        expRu: "Индивидуальные учётные записи необходимы для аудита и подотчётности, чтобы каждое действие в журналах можно было соотнести с конкретным человеком."
      },
      {
        num: 16,
        section: 'Real Exam (Q4–Q25)',
        topicRef: 'lec07',
        qEn: "An employee who had been transferred to other departments on two occasions was granted new permissions each time, but the permissions previously granted to them were not revoked. What is the name of the problem that arose?",
        qRu: "Сотрудник, которого дважды переводили в другие отделы, каждый раз получал новые права, но прежние полномочия у него не отзывались. Как называется возникшая проблема?",
        options: [
          "Privilege creep",
          "Privilege escalation via a vulnerability",
          "Separation of duties",
          "Session hijacking"
        ],
        optionsRu: [
          "Расползание привилегий (Privilege creep)",
          "Повышение привилегий через уязвимость",
          "Разделение обязанностей",
          "Перехват сессии"
        ],
        answer: 0,
        expEn: "Privilege creep occurs when outdated permissions accumulate over time without periodic access reviews and timely revocation upon role changes.",
        expRu: "Расползание привилегий возникает при накоплении устаревших прав без регулярного пересмотра доступа и отзыва полномочий при смене роли."
      },
      {
        num: 17,
        section: 'Real Exam (Q4–Q25)',
        topicRef: 'lec07',
        qEn: "Which account is referred to as 'orphaned' and why does it pose a particular risk?",
        qRu: "Какая учётная запись называется «осиротевшей» (orphaned) и почему она представляет особую угрозу?",
        options: [
          "An administrator's account with excessive privileges, not protected by two-factor authentication, and used to check email",
          "A remaining account belonging to a former employee or a completed project, which is not being monitored by anyone",
          "The account of a new employee who has not yet been assigned a password",
          "A shared departmental account used by several employees at once"
        ],
        optionsRu: [
          "Учётная запись администратора с избыточными правами, не защищённая двухфакторной аутентификацией и используемая для проверки почты",
          "Оставшаяся учётная запись бывшего сотрудника или завершённого проекта, за которой никто не следит",
          "Учётная запись нового сотрудника, которому ещё не назначен пароль",
          "Общая учётная запись отдела, используемая сразу несколькими сотрудниками"
        ],
        answer: 1,
        expEn: "Orphaned accounts lack active owners and monitoring, making them attractive targets for unauthorized reuse unless promptly deprovisioned.",
        expRu: "Осиротевшие учётные записи остаются без владельца и контроля, поэтому их необходимо своевременно блокировать или удалять."
      },
      {
        num: 18,
        section: 'Real Exam (Q4–Q25)',
        topicRef: 'lec02',
        qEn: "A browser extension, which had been functioning reliably for several years and was marked as recommended, subsequently began collecting information about users' activities. How is this most likely to have happened?",
        qRu: "Расширение браузера, которое несколько лет надёжно работало и было отмечено как рекомендуемое, впоследствии начало собирать сведения об активности пользователей. Как это вероятнее всего произошло?",
        options: [
          "The user reinstalled the extension from an unauthorized source",
          "The browser stopped verifying extensions following a recent operating system update",
          "The user inadvertently changed the extension's settings themselves",
          "Malicious code was introduced via an automatic update to the extension"
        ],
        optionsRu: [
          "Пользователь переустановил расширение из неавторизованного источника",
          "Браузер перестал проверять расширения после недавнего обновления операционной системы",
          "Пользователь сам случайно изменил настройки расширения",
          "Вредоносный код был внедрён через автоматическое обновление расширения"
        ],
        answer: 3,
        expEn: "Even legitimate extensions can turn harmful after ownership changes or compromised developer accounts push unwanted code via automatic updates.",
        expRu: "Даже проверенное расширение может стать опасным, если после смены владельца или взлома разработчика нежелательный код попадёт через автообновление."
      },
      {
        num: 19,
        section: 'Real Exam (Q4–Q25)',
        topicRef: 'm13',
        qEn: "Once identity verification has been completed, a student can view their grades but is not authorized to change them, whereas a lecturer does have this right. Which stage of access control accounts for this difference?",
        qRu: "После подтверждения личности студент может просматривать свои оценки, но не вправе их изменять, тогда как преподаватель таким правом обладает. Какой этап контроля доступа отвечает за это различие?",
        options: [
          "Authentication",
          "Authorization",
          "Accounting",
          "Identification"
        ],
        optionsRu: [
          "Аутентификация",
          "Авторизация",
          "Учёт и аудит (Accounting)",
          "Идентификация"
        ],
        answer: 1,
        expEn: "Authorization determines which resources and actions an authenticated identity is allowed to access based on assigned permissions or roles.",
        expRu: "Авторизация определяет, какие ресурсы и действия разрешены уже аутентифицированному пользователю согласно его ролям и правам."
      },
      {
        num: 20,
        section: 'Real Exam (Q4–Q25)',
        topicRef: 'lec06',
        qEn: "Which statement is consistent with the updated NIST (2025) guidelines on password policy?",
        qRu: "Какое утверждение соответствует обновлённым рекомендациям NIST (2025) по парольной политике?",
        options: [
          "Priority is given to password length, and a password change is only required if there are signs of compromise",
          "A password must contain a capital letter, a number and a special character",
          "Pasting a password from the clipboard is prohibited to prevent it from being intercepted by malware",
          "Passwords must be changed every 60–90 days regardless of the circumstances, and the reuse of old passwords is prohibited"
        ],
        optionsRu: [
          "Приоритет отдаётся длине пароля, а его смена требуется только при признаках компрометации",
          "Пароль обязательно должен содержать заглавную букву, цифру и специальный символ",
          "Вставка пароля из буфера обмена запрещена для предотвращения его перехвата вредоносным ПО",
          "Пароли необходимо менять каждые 60–90 дней независимо от обстоятельств, а повторное использование старых паролей запрещено"
        ],
        answer: 0,
        expEn: "Modern NIST guidance favors longer passwords, password-manager support such as pasting, and event-driven rotation upon compromise instead of arbitrary periodic changes.",
        expRu: "Современные рекомендации NIST делают ставку на длину пароля, поддержку менеджеров паролей и смену при компрометации вместо регулярной ротации."
      },
      {
        num: 21,
        section: 'Real Exam (Q4–Q25)',
        topicRef: 'lec08',
        qEn: "By altering the reference number of their application in the address bar, a student gained access to another student's application. Which category of vulnerabilities from the OWASP Top 10 list was evident in this case?",
        qRu: "Изменив номер своей заявки в адресной строке, студент получил доступ к заявке другого студента. Какая категория уязвимостей из списка OWASP Top 10 проявилась в этом случае?",
        options: [
          "Broken access control",
          "Supply chain failures",
          "Cryptographic failures",
          "Injection"
        ],
        optionsRu: [
          "Нарушение контроля доступа (Broken access control)",
          "Сбои в цепочке поставок (Supply chain failures)",
          "Ошибки криптографии (Cryptographic failures)",
          "Инъекции (Injection)"
        ],
        answer: 0,
        expEn: "Accessing another user's record by changing an identifier reflects missing server-side authorization checks, categorized under broken access control.",
        expRu: "Доступ к чужой записи путём изменения идентификатора указывает на отсутствие серверной проверки прав и относится к нарушению контроля доступа."
      },
      {
        num: 22,
        section: 'Real Exam (Q4–Q25)',
        topicRef: 'lec06',
        qEn: "Why is a code sent via SMS considered the least secure of the commonly used second factors?",
        qRu: "Почему код, отправляемый по SMS, считается наименее безопасным из распространённых вторых факторов?",
        options: [
          "The code remains valid for several days, which makes it considerably easier to crack using a brute-force attack",
          "Codes delivered via SMS are not supported by modern smartphones",
          "The content of the message is accessible only to the mobile network operator and no one else",
          "The message can be intercepted, and the phone number can be transferred by a malicious actor to a new SIM card"
        ],
        optionsRu: [
          "Код действует несколько дней, что значительно упрощает его подбор перебором",
          "Коды в SMS не поддерживаются современными смартфонами",
          "Содержимое сообщения доступно только оператору связи и больше никому",
          "Сообщение можно перехватить, а номер телефона злоумышленник может перенести на новую SIM-карту"
        ],
        answer: 3,
        expEn: "SMS one-time codes are exposed to telecom interception and SIM swapping, making app-based authenticators or hardware keys safer choices.",
        expRu: "Одноразовые SMS-коды подвержены перехвату и подмене SIM-карты, поэтому приложения-аутентификаторы или аппаратные ключи надёжнее."
      },
      {
        num: 23,
        section: 'Real Exam (Q4–Q25)',
        topicRef: 'm18',
        qEn: "Why are algorithms once considered reliable for generating data 'fingerprints' (MD5, SHA-1) now deemed unsuitable for ensuring security?",
        qRu: "Почему алгоритмы, некогда считавшиеся надёжными для создания «отпечатков» данных (MD5, SHA-1), сегодня признаны непригодными для обеспечения безопасности?",
        options: [
          "They produce results of varying lengths for the same input data",
          "It has become practically feasible to find two different files with identical results",
          "Calculating them has become excessively resource-intensive for modern devices and mobile phones",
          "Their use requires a key pair, the storage of which carries a risk"
        ],
        optionsRu: [
          "Они выдают результаты разной длины для одних и тех же входных данных",
          "Стало практически осуществимо найти два разных файла с одинаковым результатом",
          "Их вычисление стало чрезмерно ресурсоёмким для современных устройств и мобильных телефонов",
          "Для их использования требуется пара ключей, хранение которой несёт риск"
        ],
        answer: 1,
        expEn: "Practical collision weaknesses broke collision resistance in MD5 and SHA-1, so modern systems migrate to SHA-256 or newer hash families.",
        expRu: "Практическая уязвимость к коллизиям лишила MD5 и SHA-1 стойкости, поэтому современные системы переходят на SHA-256 и более новые алгоритмы."
      },
      {
        num: 24,
        section: 'Real Exam (Q4–Q25)',
        topicRef: 'lec09',
        qEn: "What is the main threat to a user who continues to use Windows 10 after the end of support and has not enrolled in the Extended Security Updates (ESU) program?",
        qRu: "Какова главная угроза для пользователя, продолжающего использовать Windows 10 после окончания поддержки и не подключившего программу расширенных обновлений безопасности (ESU)?",
        options: [
          "Newly discovered vulnerabilities are not patched, and such devices become deliberate targets",
          "Files stored on the hard drive are automatically deleted by the manufacturer",
          "The device loses the ability to boot from the first day after the end of support, and data becomes inaccessible",
          "The operating system loses the ability to connect to the Internet"
        ],
        optionsRu: [
          "Вновь обнаруженные уязвимости не исправляются, и такие устройства становятся целенаправленной мишенью",
          "Файлы на жёстком диске автоматически удаляются производителем",
          "Устройство перестаёт загружаться с первого дня после окончания поддержки, и данные становятся недоступны",
          "Операционная система теряет возможность подключаться к Интернету"
        ],
        answer: 0,
        expEn: "Unsupported operating systems stop receiving vendor security patches, leaving known flaws permanently exposed unless upgraded or isolated.",
        expRu: "Неподдерживаемые операционные системы перестают получать обновления безопасности, из-за чего новые уязвимости остаются открытыми."
      },
      {
        num: 25,
        section: 'Real Exam (Q4–Q25)',
        topicRef: 'm13',
        qEn: "In which access control model is the decision made by the system based on confidentiality labels and clearance levels, and the user is not permitted to change it?",
        qRu: "В какой модели контроля доступа решение принимается системой на основе меток конфиденциальности и уровней допуска, а пользователь не имеет права его изменять?",
        options: [
          "MAC - mandatory access control",
          "RBAC - role-based access control",
          "DAC - discretionary access control",
          "ABAC - attribute-based access control"
        ],
        optionsRu: [
          "MAC — мандатный контроль доступа",
          "RBAC — ролевой контроль доступа",
          "DAC — дискреционный контроль доступа",
          "ABAC — атрибутивный контроль доступа"
        ],
        answer: 0,
        expEn: "Mandatory Access Control enforces centrally defined security labels and clearances that resource owners cannot override.",
        expRu: "Мандатный контроль доступа (MAC) применяет централизованные метки секретности и уровни допуска, которые владельцы ресурсов не могут изменять."
      },
      {
        num: 26,
        section: 'Real Exam (Q26–Q48)',
        topicRef: 'lec08',
        qEn: "At which stage of a vulnerability's life cycle is the risk to the end user generally greatest?",
        qRu: "На каком этапе жизненного цикла уязвимости риск для конечного пользователя, как правило, наибольший?",
        options: [
          "The vulnerable program has already been uninstalled from the user's device",
          "A patch has already been released by the manufacturer but has not yet been installed by the user",
          "The developer has made an error in the code, but the program has not yet been released",
          "The user has installed the update but has not yet restarted the program to which it applies"
        ],
        optionsRu: [
          "Уязвимая программа уже удалена с устройства пользователя",
          "Производитель уже выпустил исправление, но пользователь ещё не установил его",
          "Разработчик допустил ошибку в коде, но программа ещё не выпущена",
          "Пользователь установил обновление, но ещё не перезапустил соответствующую программу"
        ],
        answer: 1,
        expEn: "Once a vendor releases a patch, vulnerability details become public and easy to analyze, leaving unpatched systems acutely exposed.",
        expRu: "После выхода исправления сведения об уязвимости становятся известны широкому кругу лиц, поэтому необновлённые системы подвергаются максимальному риску."
      },
      {
        num: 27,
        section: 'Real Exam (Q26–Q48)',
        topicRef: 'lec12',
        qEn: "An employee has deleted important files and denies any involvement, while the system does not maintain activity logs. Which category of threats in the STRIDE model does this situation illustrate?",
        qRu: "Сотрудник удалил важные файлы и отрицает свою причастность, при этом система не ведёт журналы активности. Какую категорию угроз в модели STRIDE иллюстрирует эта ситуация?",
        options: [
          "Spoofing",
          "Repudiation",
          "Tampering",
          "Elevation of Privilege"
        ],
        optionsRu: [
          "Подмена личности (Spoofing)",
          "Отказ от авторства / отречение (Repudiation)",
          "Подделка / искажение данных (Tampering)",
          "Повышение привилегий (Elevation of Privilege)"
        ],
        answer: 1,
        expEn: "Repudiation occurs when a party can deny performing an action because reliable, tamper-evident audit logging is missing.",
        expRu: "Угроза отречения (Repudiation) возникает, когда пользователь может отрицать свои действия из-за отсутствия надёжных журналов аудита."
      },
      {
        num: 28,
        section: 'Real Exam (Q26–Q48)',
        topicRef: 'lec05',
        qEn: "What strategy employed by cybercriminals does the phrase 'harvest now, decrypt later' describe, when considered in the context of developments in computing technology?",
        qRu: "Какую стратегию киберпреступников описывает выражение «собрать сейчас, расшифровать позже» в контексте развития вычислительных технологий?",
        options: [
          "Storing intercepted encrypted data in the hope that it will be decrypted by quantum computers",
          "Accumulating unencrypted files to encrypt them later and demand a ransom for their recovery",
          "Stealing passwords and delaying their use until the breach has been forgotten and the passwords are no longer checked",
          "Collecting backup copies to subsequently verify their integrity and discreetly replace their contents"
        ],
        optionsRu: [
          "Сохранение перехваченных зашифрованных данных в расчёте на их расшифровку квантовыми компьютерами",
          "Накопление незашифрованных файлов для последующего шифрования и требования выкупа",
          "Кража паролей с отложенным использованием, когда об утечке забудут и перестанут их проверять",
          "Сбор резервных копий для последующей проверки их целостности и незаметной подмены содержимого"
        ],
        answer: 0,
        expEn: "Long-lived encrypted traffic intercepted today could be exposed by future quantum capabilities, motivating adoption of post-quantum cryptography.",
        expRu: "Перехваченный сегодня долгоживущий зашифрованный трафик может быть раскрыт квантовыми компьютерами в будущем, что стимулирует переход к постквантовой криптографии."
      },
      {
        num: 29,
        section: 'Real Exam (Q26–Q48)',
        topicRef: 'lec06',
        qEn: "Why is it impossible to steal a passkey by luring a user to a fake website?",
        qRu: "Почему невозможно украсть ключ доступа (passkey), заманив пользователя на поддельный сайт?",
        options: [
          "The passkey is stored on the website's server exclusively in encrypted form",
          "The passkey is sent to the user via SMS every time they log in",
          "The private key never leaves the device and is linked to the genuine website, so it does not work on a fake site",
          "The passkey is such a long and complex password that a fraudster is unable to either memorize or reproduce it"
        ],
        optionsRu: [
          "Ключ доступа хранится на сервере сайта исключительно в зашифрованном виде",
          "Ключ доступа отправляется пользователю по SMS при каждом входе",
          "Закрытый ключ никогда не покидает устройство и привязан к подлинному сайту, поэтому не работает на поддельном",
          "Ключ доступа представляет собой настолько длинный и сложный пароль, что мошенник не может его запомнить или воспроизвести"
        ],
        answer: 2,
        expEn: "Passkeys bind public-key authentication directly to the legitimate domain origin, giving built-in protection against phishing sites.",
        expRu: "Ключи доступа (passkeys) криптографически привязаны к домену подлинного сайта, что обеспечивает встроенную защиту от фишинга."
      },
      {
        num: 30,
        section: 'Real Exam (Q26–Q48)',
        topicRef: 'm18',
        qEn: "The parties use the same secret for both encryption and decryption. What problem does this pose, particularly when there are many participants?",
        qRu: "Стороны используют один и тот же секрет как для шифрования, так и для расшифрования. Какую проблему это создаёт, особенно при большом количестве участников?",
        options: [
          "The need to generate a linked key pair, one of which must be published",
          "A significant reduction in processing speed, rendering the scheme unsuitable for large volumes of data",
          "The inability to use such a scheme to protect information stored long-term on external and internal storage media",
          "The need to securely deliver the shared secret to each party in advance, while preventing it from being intercepted"
        ],
        optionsRu: [
          "Необходимость создания связанной пары ключей, один из которых должен быть опубликован",
          "Значительное снижение скорости обработки, делающее схему непригодной для больших объёмов данных",
          "Невозможность использования такой схемы для долгосрочной защиты информации на внешних и внутренних носителях",
          "Необходимость заранее безопасно доставить общий секрет каждой стороне, не допустив его перехвата"
        ],
        answer: 3,
        expEn: "Symmetric encryption scales poorly for key exchange because shared secrets must be distributed securely to every pair of participants.",
        expRu: "Симметричное шифрование затрудняет распределение ключей, так как общий секрет нужно безопасно передать всем участникам заранее."
      },
      {
        num: 31,
        section: 'Real Exam (Q26–Q48)',
        topicRef: 'm25',
        qEn: "An organization takes out a cyber insurance policy to cover the risk of a ransomware attack. Which risk treatment method is being applied in this case?",
        qRu: "Организация оформляет полис киберстрахования для покрытия риска атаки программ-вымогателей. Какой метод обработки риска применяется в данном случае?",
        options: [
          "Acceptance",
          "Mitigation",
          "Transfer",
          "Avoidance"
        ],
        optionsRu: [
          "Принятие (Acceptance)",
          "Смягчение (Mitigation)",
          "Передача (Transfer)",
          "Избегание (Avoidance)"
        ],
        answer: 2,
        expEn: "Cyber insurance shifts part of the financial impact of an incident to a third party, which is classified as risk transfer.",
        expRu: "Киберстрахование переносит часть финансовых последствий инцидента на третью сторону, что относится к передаче риска."
      },
      {
        num: 32,
        section: 'Real Exam (Q26–Q48)',
        topicRef: 'm18',
        qEn: "Why is a unique random sequence appended to each user's password before hashing, and stored alongside the result?",
        qRu: "Зачем перед хешированием к паролю каждого пользователя добавляется уникальная случайная последовательность, которая хранится рядом с результатом?",
        options: [
          "To reduce the length of the resulting hash and thus minimize the space occupied by the database",
          "To ensure that the original password can be recovered should the user forget it",
          "To ensure that identical passwords do not produce identical hashes, thereby rendering pre-computed tables useless",
          "To enable the password to be transmitted securely over a network without the use of encryption"
        ],
        optionsRu: [
          "Чтобы уменьшить длину итогового хеша и сократить объём базы данных",
          "Чтобы можно было восстановить исходный пароль, если пользователь его забудет",
          "Чтобы одинаковые пароли давали разные хеши, делая предвычисленные таблицы бесполезными",
          "Чтобы пароль можно было безопасно передавать по сети без использования шифрования"
        ],
        answer: 2,
        expEn: "A unique per-user salt prevents duplicate passwords from sharing the same hash and defeats precomputed lookup tables.",
        expRu: "Уникальная соль для каждого пользователя гарантирует разные хеши для одинаковых паролей и защищает от предвычисленных таблиц."
      },
      {
        num: 33,
        section: 'Real Exam (Q26–Q48)',
        topicRef: 'm25',
        qEn: "What definition corresponds to the concept of residual risk?",
        qRu: "Какое определение соответствует понятию остаточного риска?",
        options: [
          "The risk that remains after the implementation of protective measures",
          "A risk that has been eliminated and removed from further consideration",
          "The overall level of risk that the organization's management is prepared to accept",
          "The risk that exists prior to the implementation of any protective measures"
        ],
        optionsRu: [
          "Риск, который остаётся после внедрения защитных мер",
          "Риск, который был полностью устранён и снят с дальнейшего рассмотрения",
          "Общий уровень риска, который руководство организации готово принять",
          "Риск, существующий до внедрения каких-либо защитных мер"
        ],
        answer: 0,
        expEn: "Residual risk is the remaining exposure left after controls are applied, which management decides to accept, reduce further, or transfer.",
        expRu: "Остаточный риск — это уровень риска, сохраняющийся после внедрения мер защиты; руководство решает принять его или снижать далее."
      },
      {
        num: 34,
        section: 'Real Exam (Q26–Q48)',
        topicRef: 'lec08',
        qEn: "Which vulnerability should be remediated first, given its CVSS score, exploit status and asset criticality?",
        qRu: "Какую уязвимость следует устранить в первую очередь с учётом её оценки CVSS, статуса эксплуатации и критичности актива?",
        options: [
          "Score 8.1, the vulnerability is actively being exploited (Attacked), payment server",
          "Score 9.8, no attacks reported (Unreported), isolated test server",
          "Score 7.5, only a proof-of-concept (PoC) exploit exists, internal wiki",
          "Score 5.0, no attacks reported (Unreported), internal printer"
        ],
        optionsRu: [
          "Оценка 8.1, уязвимость активно эксплуатируется (Attacked), платёжный сервер",
          "Оценка 9.8, атак не зафиксировано (Unreported), изолированный тестовый сервер",
          "Оценка 7.5, существует только демонстрационный прототип (PoC), внутренняя вики",
          "Оценка 5.0, атак не зафиксировано (Unreported), внутренний принтер"
        ],
        answer: 0,
        expEn: "Risk-based patching prioritizes active real-world threats on critical production assets ahead of higher base scores on isolated systems.",
        expRu: "Риск-ориентированное обновление ставит в приоритет активные угрозы на критически важных серверах, а не более высокие баллы на изолированных системах."
      },
      {
        num: 35,
        section: 'Real Exam (Q26–Q48)',
        topicRef: 'lec06',
        qEn: "An attacker who had obtained an employee's password repeatedly sent them login confirmation requests until the employee agreed. What is this technique called?",
        qRu: "Злоумышленник, получивший пароль сотрудника, неоднократно отправлял ему запросы на подтверждение входа, пока сотрудник не согласился. Как называется этот приём?",
        options: [
          "Phishing proxy",
          "Credential stuffing",
          "MFA fatigue",
          "Dictionary attack"
        ],
        optionsRu: [
          "Фишинговый прокси (Phishing proxy)",
          "Подстановка учётных данных (Credential stuffing)",
          "Усталость от MFA (MFA fatigue)",
          "Атака по словарю (Dictionary attack)"
        ],
        answer: 2,
        expEn: "MFA fatigue abuses repeated approval prompts to wear down users; number matching, rate limits, and password resets help prevent it.",
        expRu: "MFA fatigue использует множество повторяющихся запросов, чтобы утомить пользователя; против этого помогают сопоставление чисел и ограничение запросов."
      },
      {
        num: 36,
        section: 'Real Exam (Q26–Q48)',
        topicRef: 'lec06',
        qEn: "Why can the combination of a password and the answer to a security question not be considered two-factor authentication, despite the presence of two consecutive checks?",
        qRu: "Почему сочетание пароля и ответа на контрольный вопрос нельзя считать двухфакторной аутентификацией, несмотря на наличие двух последовательных проверок?",
        options: [
          "A security question is more reliable than a password, thereby rendering the password redundant",
          "Two-factor authentication requires the mandatory use of biometric data",
          "Both checks belong to the same category - something the user knows",
          "The answer to the security question is stored on the user's device rather than on the server"
        ],
        optionsRu: [
          "Контрольный вопрос надёжнее пароля, поэтому делает пароль лишним",
          "Двухфакторная аутентификация требует обязательного использования биометрических данных",
          "Обе проверки относятся к одной категории — то, что пользователь знает",
          "Ответ на контрольный вопрос хранится на устройстве пользователя, а не на сервере"
        ],
        answer: 2,
        expEn: "True multi-factor authentication combines distinct categories such as knowledge, possession, and inherence rather than two knowledge-based secrets.",
        expRu: "Настоящая многофакторная аутентификация объединяет разные категории факторов (знание, владение, биометрия), а не два секрета из одной группы."
      },
      {
        num: 37,
        section: 'Real Exam (Q26–Q48)',
        topicRef: 'lec04',
        qEn: "In a typical four-level data classification scheme, which level applies to bank card numbers and biometric data, whose disclosure carries the most severe legal and financial liability?",
        qRu: "В типовой четырёхуровневой схеме классификации данных какой уровень применяется к номерам банковских карт и биометрическим данным, раскрытие которых влечёт наиболее тяжёлую правовую и финансовую ответственность?",
        options: [
          "Public",
          "Restricted",
          "Confidential",
          "Internal"
        ],
        optionsRu: [
          "Публичный (Public)",
          "Строго конфиденциальный / Ограниченный (Restricted)",
          "Конфиденциальный (Confidential)",
          "Внутренний (Internal)"
        ],
        answer: 1,
        expEn: "Restricted is typically the highest classification tier reserved for regulated, highly sensitive data requiring the strictest protective controls.",
        expRu: "Уровень «Restricted» обычно является высшим уровнем классификации для особо чувствительных регулируемых данных, требующих максимально строгой защиты."
      },
      {
        num: 38,
        section: 'Real Exam (Q26–Q48)',
        topicRef: 'm26',
        qEn: "What is the main purpose of a Business Impact Analysis?",
        qRu: "Какова основная цель анализа влияния на бизнес (Business Impact Analysis)?",
        options: [
          "To assess the consequences of failures for key business processes and determine recovery priorities",
          "To compile a list of employees who have breached information security rules, for the subsequent application of disciplinary measures",
          "To identify vulnerabilities in the source code of programs under development",
          "To select the least expensive antivirus solution for the organization"
        ],
        optionsRu: [
          "Оценить последствия сбоев для ключевых бизнес-процессов и определить приоритеты восстановления",
          "Составить список сотрудников, нарушивших правила ИБ, для последующего применения дисциплинарных мер",
          "Выявить уязвимости в исходном коде разрабатываемых программ",
          "Выбрать наиболее дешёвое антивирусное решение для организации"
        ],
        answer: 0,
        expEn: "A Business Impact Analysis identifies critical operations and sets recovery objectives to guide continuity and disaster recovery planning.",
        expRu: "Анализ влияния на бизнес выявляет критически важные процессы и задаёт целевые показатели и очерёдность их восстановления при сбоях."
      },
      {
        num: 39,
        section: 'Real Exam (Q26–Q48)',
        topicRef: 'lec05',
        qEn: "What is the main reason for the decision of leading browser developers to revoke trust in the root certificate, the installation of which was required of users in Kazakhstan in 2019?",
        qRu: "Какова главная причина решения ведущих разработчиков браузеров отозвать доверие к корневому сертификату, установку которого требовали от пользователей в Казахстане в 2019 году?",
        options: [
          "The certificate's validity period exceeded the maximum permitted by browsers",
          "Installing the certificate led to a significant slowdown in web page loading times across the whole country",
          "Its holder was able to secretly decrypt users' secure traffic",
          "The certificate did not contain a digital signature from the certification authority"
        ],
        optionsRu: [
          "Срок действия сертификата превышал максимально допустимый для браузеров",
          "Установка сертификата привела к заметному замедлению загрузки веб-страниц по всей стране",
          "Его владелец получал возможность скрыто расшифровывать защищённый трафик пользователей",
          "Сертификат не содержал цифровой подписи центра сертификации"
        ],
        answer: 2,
        expEn: "Installing an untrusted root certificate lets its holder impersonate any site and silently inspect encrypted user traffic.",
        expRu: "Установка недоверенного корневого сертификата позволяет его владельцу подменять любые сайты и скрыто просматривать зашифрованный трафик пользователей."
      },
      {
        num: 40,
        section: 'Real Exam (Q26–Q48)',
        topicRef: 'm18',
        qEn: "Aigerim wants to send Arman a message in such a way that only Arman can read it. She uses asymmetric encryption. Which key should she use to encrypt the message?",
        qRu: "Айгерим хочет отправить Арману сообщение так, чтобы прочитать его мог только Арман. Она использует асимметричное шифрование. Какой ключ ей следует применить для шифрования сообщения?",
        options: [
          "A key that is kept exclusively by Aigerim herself and confirms her authorship",
          "A key that is kept exclusively by Arman and is never disclosed by him",
          "A key agreed upon in advance by both parties and sent by email",
          "A key that Arman has published, and which may be known to anyone"
        ],
        optionsRu: [
          "Ключ, который хранится исключительно у самой Айгерим и подтверждает её авторство",
          "Ключ, который хранится исключительно у Армана и никогда им не раскрывается",
          "Ключ, заранее согласованный обеими сторонами и отправленный по электронной почте",
          "Ключ, который Арман опубликовал и который может быть известен любому"
        ],
        answer: 3,
        expEn: "For confidentiality in asymmetric encryption, the sender encrypts with the recipient's public key so only the recipient's private key can decrypt it.",
        expRu: "Для конфиденциальности при асимметричном шифровании отправитель шифрует данные открытым ключом получателя, а расшифровать их может только закрытый ключ получателя."
      },
      {
        num: 41,
        section: 'Real Exam (Q26–Q48)',
        topicRef: 'lec05',
        qEn: "An attacker stored the website's encrypted traffic for a year, after which they gained hold of its current key. Why, provided the website supports forward secrecy, does the previously intercepted correspondence remain inaccessible to them?",
        qRu: "Злоумышленник год сохранял зашифрованный трафик сайта, после чего получил его текущий ключ. Почему при поддержке прямой секретности (forward secrecy) ранее перехваченная переписка остаётся для него недоступной?",
        options: [
          "The forward secrecy mechanism technically prevents third parties situated between the client and the server from recording traffic",
          "A unique temporary key was generated for each session, which was destroyed upon its completion",
          "The website transfers all past correspondence to a separate archive, encrypted with a different key",
          "Messages are automatically deleted from the server one year after they were sent"
        ],
        optionsRu: [
          "Механизм прямой секретности технически запрещает третьим лицам между клиентом и сервером записывать трафик",
          "Для каждой сессии создавался уникальный временный ключ, который уничтожался после её завершения",
          "Сайт переносит всю прошлую переписку в отдельный архив, зашифрованный другим ключом",
          "Сообщения автоматически удаляются с сервера через год после отправки"
        ],
        answer: 1,
        expEn: "Perfect forward secrecy derives ephemeral session keys so compromising a long-term key later cannot decrypt archived sessions.",
        expRu: "Прямая секретность (forward secrecy) использует одноразовые сеансовые ключи, поэтому компрометация долговременного ключа не раскрывает прошлые сессии."
      },
      {
        num: 42,
        section: 'Real Exam (Q26–Q48)',
        topicRef: 'lec04',
        qEn: "Why is ensuring the security of data while it is being processed (data in use) considered the most challenging task?",
        qRu: "Почему обеспечение безопасности данных во время их обработки (data in use) считается наиболее сложной задачей?",
        options: [
          "Such data is invariably transmitted over an open network without the use of TLS and is therefore accessible to anyone who intercepts the traffic",
          "It is fundamentally impossible to create backups of such data",
          "Such data exists exclusively on paper",
          "To perform calculations, the data is usually decrypted in main memory"
        ],
        optionsRu: [
          "Такие данные неизменно передаются по открытой сети без использования TLS и потому доступны любому перехватчику",
          "Создавать резервные копии таких данных принципиально невозможно",
          "Такие данные существуют исключительно на бумаге",
          "Для выполнения вычислений данные обычно расшифровываются в оперативной памяти"
        ],
        answer: 3,
        expEn: "Standard computation requires plaintext in memory, making data in use harder to shield than encrypted data at rest or in transit.",
        expRu: "Обычные вычисления требуют наличия данных в открытом виде в оперативной памяти, поэтому защищать их сложнее, чем при хранении или передаче."
      },
      {
        num: 43,
        section: 'Real Exam (Q26–Q48)',
        topicRef: 'lec06',
        qEn: "What is the fundamental drawback of biometric data compared to a password, which becomes apparent in the event of a data breach?",
        qRu: "Какой фундаментальный недостаток биометрических данных по сравнению с паролем проявляется в случае утечки данных?",
        options: [
          "Biometrics is supported only by desktop computers, but not by mobile devices",
          "Biometrics cannot be used without a constant internet connection",
          "A compromised fingerprint or facial image cannot be replaced with a new one",
          "Biometrics is not used in either banking apps or government portals"
        ],
        optionsRu: [
          "Биометрия поддерживается только настольными компьютерами, но не мобильными устройствами",
          "Биометрию невозможно использовать без постоянного подключения к интернету",
          "Скомпрометированный отпечаток пальца или изображение лица нельзя заменить новым",
          "Биометрия не применяется ни в банковских приложениях, ни на государственных порталах"
        ],
        answer: 2,
        expEn: "Unlike passwords or tokens, biometric traits are permanent and cannot be revoked or rotated if leaked.",
        expRu: "В отличие от паролей и токенов, биометрические признаки постоянны и не могут быть отозваны или заменены при утечке."
      },
      {
        num: 44,
        section: 'Real Exam (Q26–Q48)',
        topicRef: 'lec05',
        qEn: "The master key to the vault is divided into five parts, distributed among five managers, and any three of them are sufficient to open it. What are the consequences if one of the parts falls into the hands of an unauthorized person?",
        qRu: "Мастер-ключ от хранилища разделён на пять частей, распределённых между пятью руководителями, и для его открытия достаточно любых трёх из них. Каковы последствия, если одна из частей попадёт в руки постороннего?",
        options: [
          "The vault becomes inaccessible to everyone, including its rightful owners",
          "The unauthorized person can reconstruct the missing parts using the fragment in their possession",
          "The unauthorized person can access the vault, as they already possess a fragment of the key",
          "There are no significant consequences, as a single part does not reveal any information about the key"
        ],
        optionsRu: [
          "Хранилище становится недоступным для всех, включая законных владельцев",
          "Посторонний может восстановить недостающие части по имеющемуся у него фрагменту",
          "Посторонний получает доступ к хранилищу, так как уже обладает фрагментом ключа",
          "Существенных последствий нет, поскольку одна часть не раскрывает никакой информации о ключе"
        ],
        answer: 3,
        expEn: "Threshold secret sharing protects the key unless the required quorum of shares is gathered, keeping a single leaked share useless by itself.",
        expRu: "Пороговое разделение секрета защищает ключ до тех пор, пока не собран необходимый кворум частей, поэтому одна доля сама по себе бесполезна."
      },
      {
        num: 45,
        section: 'Real Exam (Q26–Q48)',
        topicRef: 'lec05',
        qEn: "Kerckhoffs's principle states that the strength of a cipher should not depend on whether the adversary knows the algorithm's design. Which statement most accurately conveys this principle?",
        qRu: "Принцип Керкхоффса гласит, что стойкость шифра не должна зависеть от того, знает ли противник устройство алгоритма. Какое утверждение наиболее точно передаёт этот принцип?",
        options: [
          "The security of encryption is achieved primarily by concealing the algorithm, while the key may be transmitted openly",
          "The system's resilience is ensured only by keeping both the algorithm and the key secret, as the disclosure of either is equivalent to a breach",
          "The algorithm should be periodically replaced with a proprietary version so that an adversary does not have time to study its structure",
          "The confidentiality of a message is ensured solely by keeping the key secret, while the algorithm may be in the public domain"
        ],
        optionsRu: [
          "Безопасность шифрования достигается прежде всего сокрытием алгоритма, тогда как ключ можно передавать открыто",
          "Устойчивость системы обеспечивается только хранением в тайне и алгоритма, и ключа, так как раскрытие любого из них равносильно взлому",
          "Алгоритм следует периодически заменять проприетарной версией, чтобы противник не успел изучить его структуру",
          "Конфиденциальность сообщения обеспечивается исключительно сохранением ключа в тайне, тогда как сам алгоритм может быть общедоступным"
        ],
        answer: 3,
        expEn: "Openly scrutinized algorithms remain trustworthy because cryptographic security relies solely on keeping keys confidential rather than hiding the design.",
        expRu: "Открыто проверенные алгоритмы надёжнее, поскольку стойкость шифрования должна опираться исключительно на секретность ключа, а не на скрытность схемы."
      },
      {
        num: 46,
        section: 'Real Exam (Q26–Q48)',
        topicRef: 'm18',
        qEn: "Why is it not possible to recover the password itself from its hash?",
        qRu: "Почему невозможно восстановить сам пароль по его хешу?",
        options: [
          "Because the reverse conversion requires a private key accessible only to the database administrator",
          "Because the hash is stored in encrypted form on a separate server",
          "Because the transformation is irreversible by its very nature and does not allow for reverse calculation",
          "Because the hash is destroyed immediately after successful authentication"
        ],
        optionsRu: [
          "Потому что для обратного преобразования требуется закрытый ключ, доступный только администратору базы данных",
          "Потому что хеш хранится в зашифрованном виде на отдельном сервере",
          "Потому что само преобразование необратимо по своей природе и не допускает обратного вычисления",
          "Потому что хеш уничтожается сразу после успешной аутентификации"
        ],
        answer: 2,
        expEn: "Cryptographic hash functions are designed to be one-way mathematical mappings, so stored digests cannot be inverted back into plaintext passwords.",
        expRu: "Криптографические хеш-функции являются односторонними, поэтому по сохранённому дайджесту невозможно математически восстановить исходный пароль."
      },
      {
        num: 47,
        section: 'Real Exam (Q26–Q48)',
        topicRef: 'm01',
        qEn: "What correctly describes the concept of a 'zero-day attack'?",
        qRu: "Что правильно описывает понятие «атака нулевого дня» (zero-day attack)?",
        options: [
          "An attack that is detected and blocked by antivirus software on the day it begins",
          "An attack lasting no longer than 24 hours",
          "The exploitation of a vulnerability of which the manufacturer is unaware at the time of the attack",
          "An attack on a device carried out within the first 24 hours of purchase, while security measures have not yet been configured"
        ],
        optionsRu: [
          "Атака, которая обнаруживается и блокируется антивирусом в день её начала",
          "Атака продолжительностью не более 24 часов",
          "Эксплуатация уязвимости, о которой производитель не знает на момент атаки",
          "Атака на устройство в первые 24 часа после покупки, пока меры безопасности ещё не настроены"
        ],
        answer: 2,
        expEn: "Zero-day threats target previously unknown flaws without an available vendor patch, increasing reliance on defense-in-depth and monitoring.",
        expRu: "Угрозы нулевого дня используют неизвестные производителю уязвимости без готовых исправлений, поэтому важны эшелонированная защита и мониторинг."
      },
      {
        num: 48,
        section: 'Real Exam (Q26–Q48)',
        topicRef: 'm13',
        qEn: "Within an organization, one member of staff is responsible for registering a new supplier, while another is responsible for approving payments to that supplier. Which principle is implemented by this division of responsibilities?",
        qRu: "В организации один сотрудник отвечает за регистрацию нового поставщика, а другой — за утверждение платежей этому поставщику. Какой принцип реализуется таким разделением обязанностей?",
        options: [
          "Separation of duties",
          "Need-to-know",
          "Least privilege",
          "Default deny"
        ],
        optionsRu: [
          "Разделение обязанностей (Separation of duties)",
          "Принцип необходимой осведомлённости (Need-to-know)",
          "Принцип минимальных привилегий (Least privilege)",
          "Запрет по умолчанию (Default deny)"
        ],
        answer: 0,
        expEn: "Separation of duties splits sensitive workflows across multiple people to reduce fraud and error risk from unchecked single-user control.",
        expRu: "Разделение обязанностей распределяет критичные этапы процесса между разными сотрудниками, снижая риск мошенничества и ошибок."
      }
    ]
  });
})();
