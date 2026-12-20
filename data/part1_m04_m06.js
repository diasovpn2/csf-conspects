(function () {
  'use strict';

  window.CSF_TOPICS = window.CSF_TOPICS || [];

  window.CSF_TOPICS.push(
    // =========================================================================
    // M04: Attacking What We Do
    // =========================================================================
    {
      id: 'm04',
      part: 'part1',
      code: 'M04',
      lectures: ['L02', 'L03', 'L06', 'L07', 'L10'],
      titleEn: 'Attacking What We Do',
      titleRu: 'Атаки на приложения и пользовательские процессы',
      summaryEn: 'Comprehensive analysis of Layer 7 web, application, database, client-side, and credential attacks: HTTP/HTTPS floods (THC-SSL-DoS, WordPress Pingback, Full Browser Stack & HTTPBot), Slow & Low (SlowLoris, R.U.D.Y.), SQL & NoSQL injection with real DB breaches (CVE-2025-1094, MOVEit, National Public Data, Snowflake), XSS vs. Malvertising & Magecart, CSRF, Clickjacking, Session Hijacking & Lumma cookie theft, client-side JS/CSP/meta-field rules & ShadyPanda, ClickFix Win+R traps, email/password attacks & NIST SP 800-63B-4 (2025), and OWASP Top 10:2025 with Supply Chain attacks and Secure SDLC.',
      summaryRu: 'Подробный разбор атак прикладного уровня (L7) на веб-приложения, базы данных, клиентскую сторону и учётные записи: HTTP/HTTPS-флуд (THC-SSL-DoS, WordPress Pingback, Full Browser Stack и HTTPBot), Slow & Low (SlowLoris, R.U.D.Y.), SQL/NoSQL-инъекции и реальные утечки БД (CVE-2025-1094, MOVEit, National Public Data, Snowflake), XSS против малвертайзинга и Magecart, CSRF, кликджекинг, захват сессий и кража cookie стиллером Lumma, защита клиентского JS/CSP, запрет секретов в метаполях и ShadyPanda, ловушка ClickFix (Win+R), атаки на пароли и стандарт NIST SP 800-63B-4 (2025), а также OWASP Top 10:2025, атаки на цепочки поставок и безопасный SDLC.',
      tags: ['l7-ddos', 'https-flood', 'slowloris', 'rudy', 'sqli', 'xss', 'malvertising', 'magecart', 'csrf', 'clickjacking', 'session-hijacking', 'lumma', 'csp', 'clickfix', 'nist-800-63b-4', 'owasp-2025', 'supply-chain', 'sdlc'],
      sections: [
        {
          id: 'm04-1',
          num: '4.1',
          titleEn: 'Web Application Threats & Layer 7 Floods (HTTP, HTTPS, THC-SSL-DoS, WordPress Pingback)',
          titleRu: 'Угрозы веб-приложениям и L7-флуд (HTTP, HTTPS, THC-SSL-DoS, WordPress Pingback)',
          en: '<p>Web applications are prime targets because they <strong>store sensitive customer data</strong> (PII, payment records, credentials) and expose interactive business logic directly to the public internet. Threats against web applications fall into two overarching categories: <strong>Denial-of-Service (DoS) attacks</strong> and <strong>data breaches</strong>. According to KBTU Lecture 3 (Slide 14), application-layer (Layer 7) attacks surged <strong>+104% over two years</strong>, while API attacks grew <strong>+113% in a single year</strong>.</p>' +
            '<p>Unlike Layer 3/4 volumetric floods that saturate bandwidth, <strong>Layer 7 attacks mimic legitimate user journeys</strong> (entering a URL, sending an HTTP request, triggering server-side database queries, and rendering HTML). Because each request looks syntactically valid, simple packet filters cannot distinguish an attacker from a customer:</p>' +
            '<ul>' +
            '<li><strong>HTTP Flood &amp; Business-Logic Attacks:</strong> Attackers flood thousands of <code>GET</code> or <code>POST</code> requests or abuse computationally expensive workflows—for example, bots repeatedly adding items to e-commerce carts without purchasing, flooding forums with fake threads to exhaust database I/O, or hammering login/search APIs. <strong>Defenses:</strong> Web Application Firewalls (<strong>WAF</strong>), strict <strong>rate limiting</strong>, <strong>CAPTCHA</strong> challenges on suspicious sessions, <strong>anomaly monitoring</strong> (flagging spikes from 50 to 5,000 req/min), horizontal <strong>application scaling</strong>, and <strong>CDNs</strong>.</li>' +
            '<li><strong>HTTPS Flood (Encryption as a Weapon):</strong> Any HTTP flood can be wrapped in TLS/SSL. Establishing a TLS handshake demands roughly <strong>15× more CPU resources on the server</strong> than on the client, and most legacy DoS mitigation appliances cannot inspect encrypted payloads without performing costly SSL/TLS decryption.</li>' +
            '<li><strong><code>THC-SSL-DoS</code>:</strong> Exploits TLS session key renegotiation rather than raw traffic volume. A tool completes a valid SSL connection and immediately requests repeated <strong>key renegotiations hundreds of times per second</strong>, exhausting server CPU using only a handful of bots or even a single machine.</li>' +
            '<li><strong>WordPress Pingback DDoS (Historical L7 Reflection):</strong> Sending an unauthenticated request of <strong>&lt;= 400 bytes</strong> to vulnerable older WordPress XML-RPC Pingback APIs forced thousands of innocent WordPress blogs to simultaneously fetch large files from a targeted victim server.</li>' +
            '</ul>',
          ru: '<p>Веб-приложения являются главной целью атак, поскольку они <strong>хранят конфиденциальные данные клиентов</strong> (ПДн, платёжные реквизиты, учётные записи) и открывают сложную бизнес-логику всему интернету. Все угрозы веб-приложениям делятся на две базовые категории: <strong>атаки отказа в обслуживании (DoS)</strong> и <strong>утечки данных (data breaches)</strong>. По данным лекции 3 КБТУ (слайд 14), количество атак уровня L7 выросло на <strong>+104% за два года</strong>, а атак на API — на <strong>+113% за один год</strong>.</p>' +
            '<p>В отличие от сетевого флуда уровней L3/L4, забивающего канал связи, <strong>атаки уровня L7 имитируют обычный путь пользователя</strong> (ввод URL, HTTP-запрос, обращение сервера к БД, генерация страницы). Поскольку каждый запрос выглядит корректным, обычные пакетные фильтры бессильны:</p>' +
            '<ul>' +
            '<li><strong>HTTP-флуд и атаки на бизнес-логику:</strong> тысячи запросов <code>GET</code>/<code>POST</code> или злоупотребление тяжёлыми операциями — боты массово кладут товары в корзину без оплаты, создают тысячи тем на форумах для перегрузки БД или атакуют API авторизации/поиска. <strong>Защита:</strong> <strong>WAF</strong>, <strong>Rate Limiting</strong>, <strong>CAPTCHA</strong> при подозрительной активности, <strong>мониторинг аномалий</strong> (резкий скачок с 50 до 5 000 запросов/мин), горизонтальное <strong>масштабирование</strong> и <strong>CDN</strong>.</li>' +
            '<li><strong>HTTPS-флуд («шифрование как оружие»):</strong> установка TLS-рукопожатия требует от сервера примерно в <strong>15 раз больше вычислительных ресурсов</strong>, чем от клиента, а большинство систем защиты от DoS не анализируют содержимое SSL-трафика без дорогой расшифровки.</li>' +
            '<li><strong><code>THC-SSL-DoS</code>:</strong> открывает легитимное SSL-соединение и сотни раз в секунду запрашивает <strong>повторное согласование ключей (key renegotiation)</strong>, выводя CPU сервера из строя силами всего нескольких ботов.</li>' +
            '<li><strong>WordPress Pingback DDoS (историческое отражение на L7):</strong> неаутентифицированный запрос размером до <strong>400 байт</strong> к старому API WordPress XML-RPC заставлял чужие сайты массово скачивать крупные файлы с сервера жертвы.</li>' +
            '</ul>',
          table: {
            captionEn: 'Layer 7 Volumetric, Cryptographic & Reflection Floods',
            captionRu: 'Сравнение объёмных, криптографических и отражённых L7-атак',
            headersEn: ['Attack Type', 'Mechanism Exploited', 'Resource Exhausted', 'Primary Mitigation'],
            headersRu: ['Тип атаки', 'Эксплуатируемый механизм', 'Истощаемый ресурс', 'Основная защита'],
            rows: [
              ['HTTP Flood', 'High-rate valid GET/POST requests', 'Web worker threads & bandwidth', 'WAF, rate limiting, CDN, auto-scaling'],
              ['Business-Logic Attack', 'Expensive workflows (carts, search, auth APIs)', 'Database I/O & app CPU', 'Anomaly detection (req/min), CAPTCHA, API throttling'],
              ['HTTPS Flood', 'Encrypted L7 traffic hiding payloads', 'TLS termination CPU (~15x server cost)', 'TLS offloading at CDN/WAF, SSL inspection'],
              ['THC-SSL-DoS', 'Repeated TLS key renegotiation requests', 'Server CPU cryptographic operations', 'Disable client-initiated TLS renegotiation, rate limits'],
              ['WordPress Pingback', '<=400B XML-RPC call forcing external fetch', 'Victim web bandwidth & sockets', 'Disable XML-RPC pingbacks, WAF filtering']
            ]
          },
          trap: {
            en: 'Why are HTTPS floods difficult to detect? Most DoS mitigation tools do not inspect SSL/TLS traffic because doing so requires resource-intensive decryption. Also memorize the two primary web-app threat categories: DoS attacks and data breaches.',
            ru: 'Почему HTTPS-флуд трудно обнаружить? Большинство систем защиты от DoS не анализируют SSL/TLS-трафик из-за необходимости ресурсоёмкой расшифровки. Запомните две главные категории угроз веб-приложениям: DoS-атаки и утечки данных.'
          },
          hook: {
            en: 'HTTPS costs the server ~15x more CPU than the client; THC-SSL-DoS hammers TLS renegotiation; WordPress Pingback turns <=400 bytes into a reflection weapon.',
            ru: 'TLS обходится серверу в ~15 раз дороже клиента; THC-SSL-DoS бьёт по пересогласованию ключей; WordPress Pingback превращает <=400 байт в отражённую атаку.'
          }
        },
        {
          id: 'm04-2',
          num: '4.2',
          titleEn: 'Slow & Low Attacks (SlowLoris, R.U.D.Y.), Full Browser Stack (HTTPBot) & Traffic Analysis',
          titleRu: 'Медленные атаки (SlowLoris, R.U.D.Y.), Full Browser Stack (HTTPBot) и анализ трафика',
          en: '<p><strong>Slow and Low</strong> attacks defeat servers not through gigabits of traffic, but through patience and protocol state exhaustion—allowing a <strong>single computer</strong> on a modest home connection to knock a poorly configured web server offline:</p>' +
            '<ul>' +
            '<li><strong>SlowLoris:</strong> Exploits standard HTTP header termination. Normally, an HTTP request ends with a blank line (<code>CRLF CRLF</code>) signaling the server to process the request and close or reuse the socket. SlowLoris opens hundreds of parallel TCP/HTTP connections, trickles partial headers every few seconds to reset idle timers, and <strong>never sends the closing sequence</strong>. The server keeps every connection open until its worker pool saturates, returning <code>HTTP 503 Service Unavailable</code> to real users.</li>' +
            '<li><strong>R.U.D.Y. (Are You Dead Yet):</strong> Abuses HTTP <code>POST</code> form submission on login, online banking, e-commerce checkout, and ticket-booking pages. The attacker sends a valid <code>POST</code> header declaring a large <code>Content-Length</code>, then transmits the body <strong>one byte at a time with long pauses</strong>. Because the server waits for the entire form payload, form-processing threads remain pinned indefinitely.</li>' +
            '</ul>' +
            '<p><strong>Full Browser Stack (FBS) &amp; Modern AI Bots (L3 Slides 12–13):</strong> Traditional simple bots fail against JavaScript challenges and cookie checks. Modern <strong>FBS</strong> bots such as <strong><code>HTTPBot</code></strong> launch full headless browsers or emulators that load CSS and images, follow redirects, execute JavaScript, support HTTP/2, carry realistic cookies, and insert human-like random delays. Next-generation AI-driven attacks in 2025–2026 map networks and adapt exploit selection in real time. Defending against FBS requires <strong>historical behavioral baselines</strong> and <strong>real-time server health telemetry</strong> (CPU, latency, session completion ratios).</p>' +
            '<p><strong>3-Step Incident Traffic Analysis (L3 Slide 18):</strong> When investigating network- and web-based attacks, traffic analysis supports three sequential goals: (1) <strong>Threat Detection</strong> (<em>Protocol-based</em> checking RFC compliance, <em>Traffic-based</em> tracking flow rates/volumes, and <em>Host-based</em> monitoring CPU/sockets), (2) <strong>Breach Analysis</strong> (reconstructing what the attacker accessed or exfiltrated), and (3) <strong>Remediation Prioritization</strong> (fixing highest-impact exposures first).</p>',
          ru: '<p>Атаки класса <strong>Slow and Low</strong> («медленно и тихо») обрушивают сервер не гигабитами мусора, а удержанием открытых соединений — их можно провести даже <strong>с одного компьютера</strong>:</p>' +
            '<ul>' +
            '<li><strong>SlowLoris:</strong> эксплуатирует правило завершения HTTP-заголовка. Обычный запрос заканчивается пустой строкой (<code>CRLF CRLF</code>), после чего сервер обрабатывает его. SlowLoris открывает множество соединений, периодически досылает по одному заголовку, чтобы не сработал таймаут, и <strong>никогда не отправляет завершающую последовательность</strong>. Пул потоков сервера переполняется, и пользователи видят ошибку <code>503 Service Unavailable</code>.</li>' +
            '<li><strong>R.U.D.Y. (Are You Dead Yet):</strong> атакует обработчики <code>POST</code>-форм (логин, банкинг, корзины магазинов, покупка билетов). Запрос объявляет большой заголовок <code>Content-Length</code>, но тело формы передаётся <strong>по одному байту с длинными паузами</strong>, намертво занимая потоки обработки форм.</li>' +
            '</ul>' +
            '<p><strong>Full Browser Stack (FBS) и ИИ-боты (лекция 3, слайды 12–13):</strong> простейших ботов легко отсечь проверкой JS или cookie. Но боты класса <strong>FBS</strong> (например, <strong><code>HTTPBot</code></strong>) запускают полноценный браузерный стек: грузят картинки и CSS, выполняют JavaScript, работают по HTTP/2 с правдоподобными cookie и случайными паузами. Атаки с ИИ в 2025–2026 гг. в реальном времени сканируют сеть и подбирают эксплойты. Защита строится на <strong>исторической статистике поведения</strong> и <strong>непрерывном мониторинге состояния сервера</strong>.</p>' +
            '<p><strong>3 этапа анализа трафика при расследовании (лекция 3, слайд 18):</strong> (1) <strong>Обнаружение угроз</strong> (на уровне протоколов, объёмов трафика и самого хоста), (2) <strong>Анализ взлома</strong> (что именно было затронуто) и (3) <strong>Приоритизация мер устранения</strong>.</p>',
          table: {
            captionEn: 'SlowLoris vs. R.U.D.Y. vs. Full Browser Stack (HTTPBot) vs. DNS Flood',
            captionRu: 'Сравнение SlowLoris, R.U.D.Y., Full Browser Stack (HTTPBot) и DNS-флуда',
            headersEn: ['Technique', 'Protocol / Request Phase', 'Bandwidth Required', 'Key Countermeasure'],
            headersRu: ['Техника', 'Фаза / протокол', 'Нужный канал', 'Ключевая защита'],
            rows: [
              ['SlowLoris', 'HTTP GET incomplete headers (never closes)', 'Minimal (1 host suffices)', 'Strict header timeout, connection-per-IP limits, reverse proxy buffering (Nginx)'],
              ['R.U.D.Y.', 'HTTP POST form body sent 1 byte at a time', 'Minimal (1 host suffices)', 'Minimum body data-rate limits, request body timeouts, WAF'],
              ['FBS / HTTPBot', 'Full browser execution (JS, CSS, HTTP/2, cookies)', 'Moderate to high (botnet)', 'Historical behavioral baselines, TLS/browser fingerprinting, server health telemetry'],
              ['DNS Flood', 'Massive queries or NXDOMAIN floods to DNS servers', 'High (often botnet)', 'Anycast DNS, rate limiting (RRL), caching, DNSSEC']
            ]
          },
          code: {
            label: 'Defensive Reverse-Proxy Timeouts (Nginx Countermeasure vs. SlowLoris & R.U.D.Y.)',
            content:
              '# Conceptual Nginx defense mitigating Slow & Low resource exhaustion:\n' +
              'server {\n' +
              '    client_header_timeout 10s;   # Drops SlowLoris clients taking too long to finish headers\n' +
              '    client_body_timeout   10s;   # Drops R.U.D.Y. clients dripping POST body 1 byte/sec\n' +
              '    send_timeout          10s;\n' +
              '    limit_conn addr 20;          # Caps concurrent connections per source IP\n' +
              '}'
          },
          trap: {
            en: 'Do not confuse SlowLoris (incomplete GET headers, never sends closing sequence) with R.U.D.Y. (slow POST body on forms, 1 byte at a time), or with TCP SYN Flood (Layer 4 half-open handshake).',
            ru: 'Не путайте SlowLoris (незакрытые GET-заголовки) с R.U.D.Y. (медленная передача тела POST по 1 байту) и с TCP SYN-флудом (полуоткрытые рукопожатия на уровне L4).'
          },
          hook: {
            en: 'SlowLoris = lazy GET headers that never say goodbye; R.U.D.Y. = torturing POST forms one byte at a time; FBS (HTTPBot) = bots wearing full browser disguises.',
            ru: 'SlowLoris = бесконечный GET-заголовок без прощания; R.U.D.Y. = мучение POST-форм по одному байту; FBS (HTTPBot) = бот в маске полноценного браузера.'
          }
        },
        {
          id: 'm04-3',
          num: '4.3',
          titleEn: 'SQL & NoSQL Injection, Input Validation & Real Database Incidents (L7)',
          titleRu: 'SQL- и NoSQL-инъекции, валидация ввода и реальные инциденты с БД (L7)',
          en: '<p>Almost every interactive website connects user forms, search bars, and API parameters to a back-end database. In <strong>SQL Injection (SQLi)</strong>, an attacker supplies specially crafted SQL syntax instead of ordinary text. When the application concatenates untrusted input directly into a database command, the database executes the attacker-supplied logic—bypassing authentication, dumping entire customer tables, altering balances, or deleting records. <strong>NoSQL Injection</strong> targets modern document, key-value, or Big Data stores (such as MongoDB) by manipulating JSON/object query operators when input types are unvalidated.</p>' +
            '<p><strong>Defensive Engineering — Validation &amp; Parameterized Queries:</strong></p>' +
            '<ul>' +
            '<li><strong>Input Validation Rules:</strong> Enforce strict data types (strings vs. integers vs. decimals), lengths, and allowed character sets on both data-entry screens and the server to guarantee <strong>completeness, accuracy, and consistency</strong> of data.</li>' +
            '<li><strong>Parameterized Queries (Prepared Statements):</strong> Separate SQL code structure from user data at the database driver level so user input is treated strictly as a literal value—never as executable SQL syntax.</li>' +
            '</ul>' +
            '<p><strong>Five Core Database Threats (L7 Slide 4):</strong> (1) <strong>Excessive/unused privileges &amp; "Dead souls"</strong> (active accounts belonging to employees who left months ago), (2) <strong>SQL &amp; NoSQL injection</strong>, (3) <strong>Weak authentication, default credentials &amp; lack of MFA</strong>, (4) <strong>Weak physical media &amp; publicly exposed backups</strong> on the internet, and (5) <strong>Denial of Service</strong>.</p>' +
            '<p><strong>Real-World Database Breaches (L7 Slides 5, 9–11):</strong></p>' +
            '<ul>' +
            '<li><strong>PostgreSQL <code>CVE-2025-1094</code> (Jan 2025):</strong> A high-impact SQL injection vulnerability in PostgreSQL exploited during the compromise of U.S. Department of the Treasury infrastructure.</li>' +
            '<li><strong>MOVEit / Cl0p Gang (2023):</strong> A single SQL injection vulnerability in Progress MOVEit Transfer allowed Cl0p to compromise <strong>2,700+ organizations</strong> and expose data on <strong>90 million+ people</strong> without attacking each company individually.</li>' +
            '<li><strong>National Public Data (2024):</strong> Database misconfiguration leaked names, addresses, and SSNs of <strong>1 billion+ individuals</strong>, driving the company into bankruptcy by October 2024.</li>' +
            '<li><strong>Snowflake (2024):</strong> Weak authentication (years-old infostealer credentials without MFA) compromised ~165 enterprise tenants (Ticketmaster 560M, AT&amp;T 100M+, Santander).</li>' +
            '</ul>',
          ru: '<p>Практически любой сайт связывает формы входа, строки поиска и API с базой данных. При <strong>SQL-инъекции (SQLi)</strong> злоумышленник вводит вместо обычного текста фрагмент SQL-команды. Если приложение склеивает ввод напрямую со строкой запроса, СУБД выполняет этот текст как инструкцию: пропускает без пароля, выдаёт таблицы клиентов, меняет суммы или удаляет данные. <strong>NoSQL-инъекция</strong> атакует документные и Big Data БД (например, MongoDB), подменяя операторы фильтрации при отсутствии проверки типов.</p>' +
            '<p><strong>Инженерная защита — валидация и параметризация:</strong></p>' +
            '<ul>' +
            '<li><strong>Правила валидации (validation rules):</strong> жёсткий контроль типов данных (строки, целые числа, десятичные дроби), длины и формата на уровне интерфейса и сервера обеспечивает <strong>полноту, точность и согласованность (completeness, accuracy, consistency)</strong> данных.</li>' +
            '<li><strong>Параметризованные запросы (Prepared Statements):</strong> драйвер БД отделяет шаблон SQL-команды от переданных значений, поэтому пользовательский ввод физически не может стать кодом.</li>' +
            '</ul>' +
            '<p><strong>Пять главных угроз базам данных (лекция 7, слайд 4):</strong> (1) <strong>избыточные/неиспользуемые привилегии и «мёртвые души»</strong> (учётки уволенных сотрудников), (2) <strong>SQL- и NoSQL-инъекции</strong>, (3) <strong>слабая аутентификация, пароли по умолчанию и отсутствие MFA</strong>, (4) <strong>незащищённые носители и открытые в интернет бэкапы</strong>, (5) <strong>DoS-атаки</strong>.</p>' +
            '<p><strong>Крупнейшие инциденты с БД (лекция 7):</strong></p>' +
            '<ul>' +
            '<li><strong>PostgreSQL <code>CVE-2025-1094</code> (январь 2025):</strong> уязвимость SQL-инъекции в PostgreSQL, использованная при компрометации инфраструктуры Минфина США.</li>' +
            '<li><strong>MOVEit и Cl0p (2023):</strong> одна SQL-инъекция в системе передачи файлов скомпрометировала <strong>2 700+ организаций</strong> и данные <strong>90 млн+ человек</strong>.</li>' +
            '<li><strong>National Public Data (2024):</strong> ошибка конфигурации БД привела к утечке записей <strong>более 1 миллиарда человек</strong> и банкротству компании в октябре 2024 г.</li>' +
            '<li><strong>Snowflake (2024):</strong> вход по утекшим паролям без MFA (560 млн записей Ticketmaster, 100 млн+ AT&amp;T).</li>' +
            '</ul>',
          code: {
            label: 'Insecure String Concatenation vs. Safe Parameterized Query (Conceptual Defense)',
            content:
              '// VULNERABLE: concatenates raw input into SQL syntax (never do this)\n' +
              'const query = "SELECT id, role FROM users WHERE username = \'" + userInput + "\'";\n\n' +
              '// SECURE: Parameterized / Prepared Statement separates code from data\n' +
              'const stmt = db.prepare("SELECT id, role FROM users WHERE username = ?");\n' +
              'const user = stmt.execute([validatedUsername]);\n\n' +
              '// Input validation types (Cisco Exam Q65):\n' +
              '// String: "female"  |  Integer: 9866  |  Decimal: "$125.50"'
          },
          trap: {
            en: 'On Cisco exams, the target of an SQL injection attack is always the DATABASE. Also remember why data entry screens restrict field types and sizes: to enforce a validation rule ensuring completeness, accuracy, and consistency of data.',
            ru: 'В тестах Cisco целью SQL-инъекции всегда является база данных (database). Ограничение типа и размера вводимых полей — это правило валидации для обеспечения полноты, точности и согласованности данных.'
          },
          hook: {
            en: 'SQLi hits the DATABASE through a form; Prepared Statements put user input in handcuffs as pure data. DB "Dead souls" = former staff accounts left active.',
            ru: 'SQLi бьёт по БАЗЕ ДАННЫХ через форму; параметризация намертво отделяет данные от кода. «Мёртвые души» в БД — незакрытые учётки уволенных.'
          }
        },
        {
          id: 'm04-4',
          num: '4.4',
          titleEn: 'XSS (Reflected, Stored, DOM) vs. Malvertising, Magecart & Buffer Overflow',
          titleRu: 'XSS (отражённый, хранимый, DOM) против малвертайзинга, Magecart и переполнения буфера',
          en: '<p>While SQL injection attacks the server-side database, <strong>Cross-Site Scripting (XSS)</strong> attacks the <strong>end user inside their browser</strong>. Attackers inject malicious JavaScript into a trusted website; the victim browser executes it with the site’s full permissions—enabling credential/keystroke theft, UI manipulation, and session cookie exfiltration:</p>' +
            '<ul>' +
            '<li><strong>Reflected XSS:</strong> Unsanitized input in a URL parameter or search box is immediately echoed back in the server response; triggered when a victim clicks a crafted link.</li>' +
            '<li><strong>Stored (Persistent) XSS:</strong> The malicious script is permanently saved in the website’s database (e.g., forum post, comment, or user bio) and runs automatically for every user who views the page.</li>' +
            '<li><strong>DOM-based XSS:</strong> Vulnerability lives entirely in client-side JavaScript that reads untrusted browser sources (like URL fragments) and writes them unsafely into the Document Object Model without server involvement.</li>' +
            '</ul>' +
            '<p><strong>XSS vs. Malvertising &amp; Magecart (Logic Map &amp; Midterm Drill):</strong></p>' +
            '<ul>' +
            '<li><strong>XSS vs. Malvertising:</strong> XSS enters via <strong>input fields or comments</strong>, whereas Malvertising enters via <strong>third-party advertising networks</strong>. What they share: <strong>both inject malicious code into legitimate websites</strong>, meaning users can be compromised even when visiting <strong>secure, trusted websites</strong>. Best defense: <strong>server-side security measures + user awareness</strong>.</li>' +
            '<li><strong>Magecart (Client-Side Web Skimming):</strong> Attackers tamper with third-party scripts or checkout pages to skim credit-card details in the browser (infamously hitting <strong>British Airways</strong> and <strong>Ticketmaster</strong>), exploiting the fact that modern web pages load <strong>30+ third-party scripts on average</strong>.</li>' +
            '<li><strong>Buffer Overflow:</strong> An application/memory flaw where input data exceeds the memory buffer allocated to it, overwriting adjacent memory to crash the service or hijack execution flow.</li>' +
            '</ul>',
          ru: '<p>Если SQL-инъекция атакует серверную базу данных, то <strong>межсайтовый скриптинг (XSS)</strong> бьёт по <strong>пользователю через его браузер</strong>. Злоумышленник внедряет вредоносный JavaScript на доверенный сайт, и браузер выполняет его с правами этого сайта, крадя пароли, ввод с клавиатуры или сессионные cookie:</p>' +
            '<ul>' +
            '<li><strong>Отражённый (Reflected) XSS:</strong> вредоносный параметр из ссылки или строки поиска без фильтрации «отражается» в ответе сервера и срабатывает при клике на ссылку.</li>' +
            '<li><strong>Хранимый (Stored) XSS:</strong> скрипт сохраняется в базе сайта (комментарий на форуме, профиль) и срабатывает у каждого посетителя страницы.</li>' +
            '<li><strong>DOM-based XSS:</strong> ошибка целиком в клиентском JavaScript, который берёт данные из URL/DOM и небезопасно вставляет их на страницу без участия сервера.</li>' +
            '</ul>' +
            '<p><strong>XSS против малвертайзинга (Malvertising) и Magecart:</strong></p>' +
            '<ul>' +
            '<li><strong>XSS и малвертайзинг:</strong> XSS внедряется через <strong>поля ввода и комментарии</strong>, малвертайзинг — через <strong>рекламные блоки</strong>. Общее: <strong>оба внедряют вредоносный код в легитимные сайты</strong>, поэтому жертвой можно стать даже на <strong>защищённых сайтах</strong>. Лучшая защита: <strong>серверные меры + обучение пользователей</strong>.</li>' +
            '<li><strong>Magecart (веб-скимминг):</strong> подмена клиентских платёжных форм для кражи банковских карт (громкие взломы <strong>British Airways</strong> и <strong>Ticketmaster</strong>), использующая то, что на странице в среднем загружается <strong>более 30 сторонних скриптов</strong>.</li>' +
            '<li><strong>Переполнение буфера (Buffer Overflow):</strong> запись данных за пределы выделенной приложению области памяти, что ведёт к аварийному завершению или выполнению чужого кода.</li>' +
            '</ul>',
          table: {
            captionEn: 'XSS Types vs. Malvertising vs. Magecart',
            captionRu: 'Сравнение видов XSS, малвертайзинга и Magecart',
            headersEn: ['Attack', 'Injection Channel', 'Shared Core Trait', 'Primary Defense'],
            headersRu: ['Атака', 'Канал внедрения', 'Общая суть', 'Основная защита'],
            rows: [
              ['Reflected XSS', 'Crafted URL / form parameter echoed once', 'Executes untrusted script in browser', 'Context-aware output encoding + CSP'],
              ['Stored XSS', 'Saved in DB (comments, profiles, tickets)', 'Persists and hits every page viewer', 'Server-side sanitization + output encoding + CSP'],
              ['DOM XSS', 'Client-side JS manipulating DOM unsafely', 'Never requires server reflection', 'Safe DOM APIs (textContent vs innerHTML) + CSP'],
              ['Malvertising', 'Compromised third-party ad networks', 'Injects malicious code into legitimate sites', 'Server-side vetting, CSP, ad-blocking, awareness'],
              ['Magecart', 'Compromised 3rd-party JS / payment forms', 'Client-side skimming of card data', 'Subresource Integrity (SRI), strict CSP, JS monitoring']
            ]
          },
          trap: {
            en: 'Logic Map Exam Rule: If a question asks what XSS and Malvertising have in common -> "Both inject malicious code into legitimate websites." If it asks why users should care -> they can be hit even on SECURE websites. Best defense -> "Server-side measures + user awareness."',
            ru: 'Правило из Logic Map: что общего у XSS и малвертайзинга? «Оба внедряют вредоносный код в легитимные сайты». Почему это важно пользователям? Пострадать можно даже на ЗАЩИЩЁННЫХ сайтах. Лучшая защита — серверные меры + осведомлённость пользователей.'
          },
          hook: {
            en: 'XSS = malicious code through input fields; Malvertising = malicious code through ads; Magecart = British Airways/Ticketmaster payment-form skimming.',
            ru: 'XSS = код через поля ввода; малвертайзинг = код через рекламу; Magecart = веб-скимминг карт на сайтах уровня British Airways и Ticketmaster.'
          }
        },
        {
          id: 'm04-5',
          num: '4.5',
          titleEn: 'CSRF, Clickjacking, Session Hijacking & Cookie Theft (Lumma Infostealer)',
          titleRu: 'CSRF, кликджекинг, захват сессий и кража cookie стиллером Lumma',
          en: '<p>Once a user logs in, web applications do not re-verify the password on every page click—they issue an internal ticket called a <strong>session cookie</strong> or session token. Attackers target these active sessions rather than cracking passwords:</p>' +
            '<ul>' +
            '<li><strong>CSRF (Cross-Site Request Forgery):</strong> Exploits the fact that browsers automatically attach session cookies to requests sent to a domain. If a logged-in banking user visits a malicious page, hidden HTML forms or scripts trigger unintended state-changing requests (e.g., changing an email or transferring funds) to the bank. <strong>Defenses:</strong> unpredictable <strong>anti-CSRF tokens</strong> per request, <code>SameSite=Strict/Lax</code> cookie attributes, and re-authentication for sensitive actions.</li>' +
            '<li><strong>Clickjacking (UI Redressing):</strong> An attacker loads a legitimate target page (e.g., "Delete Account" or "Confirm Transfer") inside an invisible or transparent <code>&lt;iframe&gt;</code> layered over an enticing decoy button ("Claim Free Prize"). The victim thinks they clicked the prize, but actually clicked inside the hidden trusted site. <strong>Defenses:</strong> HTTP header <code>X-Frame-Options: DENY</code> and CSP directive <code>frame-ancestors \'none\'</code>.</li>' +
            '<li><strong>Classic Network Session Hijacking:</strong> Sniffing unencrypted tokens on open Wi-Fi, replaying authentication packets, or spoofing a host’s IP and predicting TCP sequence numbers to hijack an open TCP stream.</li>' +
            '<li><strong>Infostealers &amp; Session Cookie Theft — <code>Lumma</code> (L10 Slide 9):</strong> Modern stealers such as <strong>Lumma</strong> (which infected <strong>394,000+ PCs</strong> between March and May 2025 before Microsoft, Europol, and the FBI seized ~2,300 domains) harvest saved browser passwords, crypto wallets, and <strong>active session cookies</strong> in seconds. Armed with a stolen session cookie—like stealing someone’s "all-inclusive" hotel wristband—an attacker logs straight into Gmail, corporate SaaS, or banking accounts <strong>bypassing both the password AND 2FA</strong>.</li>' +
            '</ul>',
          ru: '<p>После успешного входа веб-приложение не спрашивает пароль при каждом клике — оно выдаёт внутренний «пропуск» (<strong>сессионный cookie</strong> или токен). Современные атакующие охотятся именно за уже открытыми сессиями:</p>' +
            '<ul>' +
            '<li><strong>CSRF (подделка межсайтовых запросов):</strong> браузер автоматически прикладывает cookie к запросам на доверенный сайт. Если авторизованный пользователь откроет вредоносную страницу, та в фоне отправит запрос в банк или сервис от имени жертвы. <strong>Защита:</strong> одноразовые <strong>anti-CSRF токены</strong>, флаг cookie <code>SameSite=Strict/Lax</code> и повторное подтверждение критических операций.</li>' +
            '<li><strong>Кликджекинг (Clickjacking):</strong> подмена интерфейса — легитимная кнопка («Подтвердить перевод» или «Разрешить доступ») загружается в прозрачном <code>&lt;iframe&gt;</code> поверх фальшивой кнопки («Получить приз»). Жертва кликает по ловушке, но нажимает на реальное действие в доверенном сайте. <strong>Защита:</strong> заголовок <code>X-Frame-Options: DENY</code> и директива CSP <code>frame-ancestors \'none\'</code>.</li>' +
            '<li><strong>Классический захват сессии в сети:</strong> перехват открытых токенов в публичном Wi-Fi, повторная отправка аутентификационного пакета (replay) или подмена IP с угадыванием номеров последовательности TCP.</li>' +
            '<li><strong>Инфостилеры и кража cookie — <code>Lumma</code> (лекция 10, слайд 9):</strong> вирус <strong>Lumma</strong> (заразил <strong>394 000+ ПК</strong> в марте–мае 2025 г. до операции Microsoft, Европола и ФБР по закрытию ~2 300 доменов) за секунды выгружает пароли, криптокошельки и <strong>сессионные cookies</strong>. Украденный cookie работает как браслет «всё включено» — злоумышленник входит в аккаунт <strong>в обход и пароля, и 2FA</strong>.</li>' +
            '</ul>',
          code: {
            label: 'Defensive Cookie Flags & Anti-Clickjacking Headers',
            content:
              '# Secure session cookie attributes (mitigates XSS cookie theft, MitM sniffing & CSRF):\n' +
              'Set-Cookie: session_id=opaque_random_token; Secure; HttpOnly; SameSite=Strict; Path=/\n\n' +
              '# Anti-Clickjacking HTTP response headers:\n' +
              'X-Frame-Options: DENY\n' +
              'Content-Security-Policy: frame-ancestors \'none\';'
          },
          trap: {
            en: 'Exam Trap: How does an attacker bypass 2FA without phishing the OTP code or SIM-swapping? By using an infostealer (such as Lumma) to steal active browser session cookies after the victim already authenticated.',
            ru: 'Ловушка экзамена: как злоумышленник обходит 2FA без перехвата SMS и без подмены SIM? С помощью инфостилера (например, Lumma), который крадёт уже активный сессионный cookie из браузера жертвы.'
          },
          hook: {
            en: 'CSRF abuses trusted cookies from another site; Clickjacking hides trusted buttons under transparent iframes; Lumma steals the "all-inclusive" cookie wristband to walk past 2FA.',
            ru: 'CSRF использует чужую сессию по доверию браузера; кликджекинг прячет кнопки под прозрачным фреймом; Lumma крадёт «браслет от номера» (cookie) и входит мимо 2FA.'
          }
        },
        {
          id: 'm04-6',
          num: '4.6',
          titleEn: 'Client-Side Security: First-Party JS, Third-Party Scripts, CSP, Meta-Field Trap & ShadyPanda',
          titleRu: 'Клиентская безопасность: свой JS, сторонние скрипты, CSP, метаполя и ShadyPanda',
          en: '<p><strong>Why Client-Side Security Matters (Logic Map &amp; L10):</strong> Unlike back-end servers locked inside a data center, the user’s browser is a client device over which the organization has <strong>less control</strong>—yet that browser actively handles <strong>Personally Identifiable Information (PII)</strong>, credentials, and payment forms. Therefore, strong web security always <strong>requires protection on both the client and server sides</strong>.</p>' +
            '<ul>' +
            '<li><strong>Protecting First-Party JavaScript:</strong> Organizations must secure and verify their own first-party JS primarily to ensure <strong>proper functionality of application features</strong> without tampering.</li>' +
            '<li><strong>Third-Party Script Risk:</strong> Modern sites embed dozens of external analytics, chat, ad, and widget scripts. These third-party scripts <strong>may introduce vulnerabilities</strong> or supply-chain skimmers (like Magecart) straight into the trusted origin. Enforce <strong>Subresource Integrity (SRI)</strong> hashes and strict allowlisting.</li>' +
            '<li><strong>Content Security Policy (CSP):</strong> An HTTP response header defining an explicit allowlist of trusted script, style, image, and frame sources—blocking inline scripts and unauthorized external JS domains even if an XSS bug exists.</li>' +
            '<li><strong>Meta-Field Trap (Strictly NOT Recommended):</strong> Developers must <strong>never store sensitive data in an easily accessible meta field</strong> (such as HTML <code>&lt;meta&gt;</code> tags, hidden DOM attributes, or client-side comments), because anyone viewing page source or running a script can read it effortlessly.</li>' +
            '<li><strong>Malicious Browser Extensions — <code>ShadyPanda</code> (L10 Slide 8):</strong> Browser extensions run with high privileges and can read every visited URL, typed password, and online banking tab. In <strong>December 2025</strong>, the <strong>ShadyPanda</strong> campaign compromised <strong>4.3 million Chrome and Edge users</strong>: legitimate, helpful extensions carrying the official "Recommended" badge silently pushed spyware inside an automatic update.</li>' +
            '</ul>',
          ru: '<p><strong>Почему клиентская безопасность критична (Logic Map и лекция 10):</strong> в отличие от серверной инфраструктуры, браузер пользователя — это устройство, над которым у компании <strong>меньше контроля</strong>, хотя именно в нём обрабатываются <strong>персональные данные (PII)</strong> и платёжные формы. Поэтому надёжная защита требует <strong>мер с обеих сторон — и клиентской, и серверной</strong>.</p>' +
            '<ul>' +
            '<li><strong>Защита собственного (first-party) JavaScript:</strong> нужна прежде всего для гарантии <strong>корректной работы функций приложения</strong> без подмены кода.</li>' +
            '<li><strong>Риск сторонних (third-party) скриптов:</strong> виджеты аналитики, чатов и рекламы <strong>могут вносить уязвимости</strong> и скиммеры прямо в контекст доверенного сайта. Используйте <strong>Subresource Integrity (SRI)</strong> и жёсткие белые списки.</li>' +
            '<li><strong>Content Security Policy (CSP):</strong> HTTP-заголовок, задающий белый список доверенных источников скриптов, стилей и фреймов; блокирует запуск постороннего JS даже при наличии ошибки XSS.</li>' +
            '<li><strong>Запрет секретов в метаполях:</strong> категорически <strong>не рекомендуется хранить чувствительные данные в легко доступных метаполях</strong> (HTML-тегах <code>&lt;meta&gt;</code>, скрытых полях формы или комментариях кода) — они открыты любому пользователю и скрипту.</li>' +
            '<li><strong>Вредоносные расширения браузера — <code>ShadyPanda</code> (лекция 10, слайд 8):</strong> расширения видят все страницы, пароли и банковские сессии. В <strong>декабре 2025 г.</strong> кампания <strong>ShadyPanda</strong> поразила <strong>4,3 млн пользователей Chrome и Edge</strong>: полезные расширения со значком «Рекомендуется» в очередном автообновлении превратились в шпионов.</li>' +
            '</ul>',
          code: {
            label: 'Content-Security-Policy (CSP) & Subresource Integrity (SRI) Hardening Example',
            content:
              '# HTTP Response Header: strict CSP allowlist\n' +
              'Content-Security-Policy: default-src \'self\'; script-src \'self\' https://cdn.trusted.example; object-src \'none\'; frame-ancestors \'none\'; base-uri \'self\';\n\n' +
              '<!-- HTML: Pin external script with cryptographic SRI hash -->\n' +
              '<script src="https://cdn.trusted.example/app.js" integrity="sha384-BASE64_SHA384_HASH" crossorigin="anonymous"><\/script>'
          },
          trap: {
            en: 'Three high-frequency Logic Map exam answers: (1) Why client-side is risky -> "less control over user devices" (targets PII). (2) Third-party scripts -> "may introduce vulnerabilities". (3) What is NOT recommended? -> "Storing sensitive data in an easily accessible meta field."',
            ru: 'Три частых вопроса из Logic Map: (1) почему клиентская сторона уязвима -> меньше контроля над устройствами пользователей (цель — PII); (2) сторонние скрипты -> могут вносить уязвимости; (3) что НЕ рекомендуется -> хранить чувствительные данные в легко доступном метаполе.'
          },
          hook: {
            en: 'Client-side = Zero control over user browser + PII inside + 30+ 3rd-party scripts. Lock it with CSP + SRI, never hide secrets in meta fields, and audit browser extensions (ShadyPanda).',
            ru: 'Клиентская сторона = чужой браузер + PII внутри + десятки сторонних скриптов. Закрывайте CSP + SRI, не прячьте секреты в meta и чистите расширения (урок ShadyPanda).'
          }
        },
        {
          id: 'm04-7',
          num: '4.7',
          titleEn: 'ClickFix (Win+R) Traps, Weaponized Phishing Attachments & Social Engineering Vectors (L02, L10)',
          titleRu: 'Ловушка ClickFix (Win+R), вредоносные вложения и приёмы социнженерии (L02, L10)',
          en: '<p>Attackers frequently bypass technical perimeter filters by persuading users to execute commands or open payloads themselves:</p>' +
            '<ul>' +
            '<li><strong>ClickFix / Fake "I’m Not a Robot" Verification (L10 Slide 10):</strong> Appears on compromised or typosquatted pages as a CAPTCHA or "browser update/fix" prompt. Clicking "Verify" silently copies an encoded command to the system clipboard and tells the victim: <strong>"Press <code>Win+R</code>, press <code>Ctrl+V</code>, press <code>Enter</code>."</strong> Because the human user launches the command via the legitimate Windows Run dialog, endpoint security tools often treat it as intentional user behavior—infecting <strong>thousands of PCs per day</strong> (Microsoft Threat Intelligence, Aug 2025) with infostealers like Lumma. <em>Golden rule: A real CAPTCHA never asks you to press keyboard shortcuts or run commands!</em></li>' +
            '<li><strong>Typosquatting &amp; Homoglyphs (L02):</strong> Registering lookalike domains swapping an inconspicuous middle letter (<code>examplebank.kz</code> → <code>exanplebank.kz</code>) or changing the top-level domain (<code>.kz</code> → <code>.nz</code>).</li>' +
            '<li><strong>Top 4 Malicious Attachment Formats (L02 Slide 10):</strong> (1) <code>.xlsm</code> (Excel spreadsheets with VBA macros), (2) <code>.docx</code> (Word files fetching a remote template to leak the user’s <strong>NTLM password hash</strong> over SMB), (3) <code>.hta</code> (HTML Applications executing via Windows Script Host), and (4) signed <code>.exe</code> binaries—often disguised inside clickable HTML <code>&lt;img&gt;</code> links so users manually trigger the download.</li>' +
            '<li><strong>Abuse of Legitimate Remote Access Tools (L02):</strong> Persuading victims by phone (<strong>Vishing</strong>) or SMS (<strong>SMiShing</strong>) to install <strong>AnyDesk, TeamViewer, or ScreenConnect</strong>.</li>' +
            '<li><strong>Psychological Triggers &amp; Pentest Benchmarks (L02):</strong> Social engineering unfolds in 4 stages (Gather info → Prepare scenario → Build trust → Achieve goal), appealing primarily to <strong>fear and trust</strong> alongside authority, pity, intimidation, sympathy, and guilt/reverse SE. In a real corporate pentest ("Promotion in a cafe"), <strong>77% ignored</strong> the fake 20% discount email, <strong>5% clicked</strong> without entering credentials, and <strong>18% entered their corporate login and password</strong>. Dropped USB drives ("Traffic apple" / road apple) similarly exploit curiosity.</li>' +
            '</ul>',
          ru: '<p>Атакующие регулярно обходят технические фильтры, заставляя самого пользователя запустить вредоносный сценарий или открыть опасный файл:</p>' +
            '<ul>' +
            '<li><strong>Ловушка ClickFix / фальшивая капча «Я не робот» (лекция 10, слайд 10):</strong> окно «проверки» незаметно копирует команду в буфер обмена и просит: <strong>«Нажмите <code>Win+R</code>, <code>Ctrl+V</code>, <code>Enter</code>»</strong>. Так как команду запускает сам человек через системное окно «Выполнить», антивирусы часто пропускают запуск, что приводит к тысячам заражений стиллером Lumma в день (Microsoft, август 2025). <em>Правило: настоящая капча никогда не просит нажимать сочетания клавиш и вставлять команды!</em></li>' +
            '<li><strong>Тайпсквоттинг (лекция 2):</strong> подмена незаметной буквы в середине домена (<code>examplebank.kz</code> → <code>exanplebank.kz</code>) или доменной зоны (<code>.kz</code> → <code>.nz</code>).</li>' +
            '<li><strong>Четыре опасных формата вложений (лекция 2, слайд 10):</strong> <code>.xlsm</code> (Excel с макросами), <code>.docx</code> (Word, запрашивающий удалённый шаблон и сливающий <strong>NTLM-хеш</strong>), <code>.hta</code> (HTML-приложение) и подписанные <code>.exe</code>, часто спрятанные за кликабельной HTML-картинкой.</li>' +
            '<li><strong>Удалённый доступ (AnyDesk, TeamViewer, ScreenConnect):</strong> жертву по телефону (<strong>вишинг</strong>) или SMS (<strong>смишинг</strong>) уговаривают поставить легитимную программу удалённого управления.</li>' +
            '<li><strong>Психология и бенчмарк пентеста (лекция 2):</strong> 4 стадии СИ (сбор данных → сценарий → доверие → цель) бьют по <strong>страху и доверию</strong>, авторитету, жалости, запугиванию, симпатии и чувству вины. В тесте «Акция в кафе» <strong>77% проигнорировали</strong> письмо, <strong>5% перешли</strong> по ссылке, а <strong>18% ввели корпоративные логин и пароль</strong>.</li>' +
            '</ul>',
          table: {
            captionEn: 'User-Interaction Attack Vectors (L02 & L10)',
            captionRu: 'Векторы атак с вовлечением пользователя (лекции 2 и 10)',
            headersEn: ['Vector / Technique', 'Mechanism / Bait', 'Defensive Rule'],
            headersRu: ['Вектор / приём', 'Механизм / приманка', 'Правило защиты'],
            rows: [
              ['ClickFix (Win+R)', 'Fake CAPTCHA copies command to clipboard for user execution', 'Never paste/run clipboard commands from web popups; restrict Run/PowerShell'],
              ['Typosquatting', 'Swapped middle char or TLD (.kz -> .nz)', 'Verify full domain name; use password managers & FIDO2 (domain-bound)'],
              ['.docx NTLM leak / .xlsm / .hta', 'Remote template SMB fetch or embedded macro/script', 'Block macros from internet, block outbound SMB (TCP 445), filter .hta'],
              ['Traffic Apple (USB)', 'Malware-laced flash drive left in parking lot/hallway', 'Disable USB autorun/ports via MDM/GPO; hand unknown media to IT'],
              ['RMM Abuse (AnyDesk/TeamViewer)', 'Fake bank/IT call persuading user to share remote screen', 'Verify callers via official callback numbers; restrict RMM tools']
            ]
          },
          trap: {
            en: 'Exam Trap: Remember all three "Promotion in a cafe" figures (77% ignored / 5% clicked / 18% entered credentials) and that the TWO basic emotions exploited by social engineers are FEAR and TRUST.',
            ru: 'Ловушка экзамена: запомните цифры теста «Акция в кафе» (77% / 5% / 18%) и две базовые эмоции, к которым апеллируют социальные инженеры: СТРАХ И ДОВЕРИЕ (fear and trust).'
          },
          hook: {
            en: 'ClickFix = Win+R + Ctrl+V + Enter trap. Real CAPTCHAs test your eyes on traffic lights, never your keyboard shortcuts on a Run prompt.',
            ru: 'ClickFix = ловушка Win+R, Ctrl+V, Enter. Настоящая капча просит выбрать светофоры, а не вставлять команды в окно «Выполнить».'
          }
        },
        {
          id: 'm04-8',
          num: '4.8',
          titleEn: 'Email & Credential Attacks: Brute Force, Dictionary, Stuffing, Spraying & NIST SP 800-63B-4 (2025)',
          titleRu: 'Почтовые и парольные атаки: перебор, словарь, stuffing, spraying и NIST SP 800-63B-4 (2025)',
          en: '<p>Email protocols like <strong>IMAP</strong> pose corporate security threats primarily because <strong>an email can deliver malware to a host</strong> (attachments, links, HTML payloads). Meanwhile, credential theft remains the #1 initial access vector—accounting for <strong>22% of breaches in the 2025 Verizon DBIR</strong>, accelerated by the <strong>June 2025 compilation of 16 billion leaked credentials</strong> from 30 open infostealer databases (L11).</p>' +
            '<p><strong>Five Password &amp; Credential Attacks (L11 Slide 5):</strong></p>' +
            '<ul>' +
            '<li><strong>Brute Force:</strong> Systematically tries every character combination; defeated by long passwords and account lockout thresholds.</li>' +
            '<li><strong>Dictionary Attack:</strong> Tests lists of common words, names, and leaked phrases; defeated by rejecting known weak/breached passwords.</li>' +
            '<li><strong>Credential Stuffing:</strong> Automatically replays leaked username+password pairs from one breached site against banking, email, and SaaS logins—exploiting password reuse. Defeated by <strong>unique passwords per service + MFA</strong>.</li>' +
            '<li><strong>Password Spraying:</strong> Tests <em>one single popular password</em> (e.g., <code>Summer2025!</code> or <code>Qwerty123</code>) across thousands of different accounts at low speed so no single account triggers lockout. Defeated by banning common passwords + <strong>MFA</strong>.</li>' +
            '<li><strong>Phishing &amp; Infostealers:</strong> Harvest credentials or session tokens directly; password complexity offers zero protection—only <strong>phishing-resistant MFA / Passkeys</strong> stops it.</li>' +
            '</ul>' +
            '<p><strong>Offline Hash Cracking &amp; Salt Defense:</strong> When attackers dump password hash tables, they look for precomputed <strong>rainbow tables, lookup tables, and reverse lookup tables</strong> to invert unsalted hashes instantaneously. Defenders must store passwords using unique per-user random <strong>salting</strong> (producing completely different hashes for identical passwords) combined with slow, memory-hard KDFs (<code>Argon2</code>, <code>bcrypt</code>, <code>scrypt</code>).</p>' +
            '<p><strong>NIST SP 800-63B-4 (August 2025) Rules (L11 Slide 7):</strong> (1) Minimum <strong>15 characters</strong> for single-factor passwords (or >=8 with MFA; passphrases recommended), (2) <strong>Ban forced composition rules</strong> (no "1 upper + 1 digit + 1 symbol" because humans create predictable patterns like <code>Password1!</code>), (3) <strong>Ban arbitrary 60–90 day periodic rotation</strong> (change passwords only upon suspected compromise), (4) <strong>Screen against breached-password lists</strong>, and (5) <strong>Allow pasting</strong> so password managers work.</p>',
          ru: '<p>Почтовые протоколы (например, <strong>IMAP</strong>) несут корпоративный риск тем, что <strong>через письмо на хост может попасть вредоносное ПО</strong>. Кража учётных данных остаётся вектором взлома №1 — <strong>22% утечек в отчёте Verizon DBIR 2025</strong> (на фоне июньской базы утечек 2025 года из <strong>16 миллиардов записей</strong> с инфостилеров, лекция 11).</p>' +
            '<p><strong>Пять видов атак на учётные записи (лекция 11, слайд 5):</strong></p>' +
            '<ul>' +
            '<li><strong>Brute force (полный перебор):</strong> проверка всех комбинаций; защита — длина пароля и блокировка после неудачных попыток.</li>' +
            '<li><strong>Словарная атака (Dictionary):</strong> перебор слов и частых фраз; защита — отказ от словарных паролей.</li>' +
            '<li><strong>Credential stuffing (подстановка утечек):</strong> автоматическая проверка утекшей пары логин+пароль на других сервисах из-за привычки использовать один пароль везде; защита — <strong>уникальный пароль на каждый сайт + MFA</strong>.</li>' +
            '<li><strong>Password spraying («распыление паролей»):</strong> один популярный пароль пробуют на тысячах аккаунтов, чтобы обойти счётчик блокировки; защита — запрет частых паролей + <strong>MFA</strong>.</li>' +
            '<li><strong>Фишинг и стилеры:</strong> сложность пароля не спасает — нужна <strong>MFA или Passkeys (FIDO2)</strong>.</li>' +
            '</ul>' +
            '<p><strong>Взлом хешей и «соль» (Salting):</strong> для взлома таблиц хешей на машине атакующего используют <strong>радужные таблицы (rainbow tables), таблицы поиска (lookup tables) и обратные таблицы поиска (reverse lookup tables)</strong>. Защита — случайная <strong>соль</strong> для каждого пользователя (даёт разные хеши для одинаковых паролей) и медленные алгоритмы <code>Argon2</code>, <code>bcrypt</code>, <code>scrypt</code>.</p>' +
            '<p><strong>Новые правила NIST SP 800-63B-4 (август 2025, лекция 11):</strong> (1) минимум <strong>15 символов</strong> без MFA, (2) <strong>запрет правил состава</strong> (требования заглавных/цифр/символов ведут к предсказуемым паролям вроде <code>Password1!</code>), (3) <strong>запрет принудительной смены каждые 60–90 дней</strong> (менять только при компрометации), (4) <strong>проверка по базам утечек</strong> и (5) <strong>разрешение вставки (Paste)</strong> для менеджеров паролей.</p>',
          table: {
            captionEn: 'Credential Attacks & NIST SP 800-63B-4 (2025) Mitigations',
            captionRu: 'Атаки на пароли и меры по стандарту NIST SP 800-63B-4 (2025)',
            headersEn: ['Attack', 'Pattern (Many Passwords vs. Many Accounts)', 'Why Lockout Fails / Works', 'Primary Defense'],
            headersRu: ['Атака', 'Схема (много паролей vs много аккаунтов)', 'Работа блокировки', 'Главная защита'],
            rows: [
              ['Brute Force', 'Many combinations -> 1 account', 'Blocked by account lockout', 'Long passphrase (>=15 chars), lockout'],
              ['Dictionary Attack', 'Common words list -> 1 account', 'Blocked by lockout; fast offline on hashes', 'Reject leaked/dictionary passwords + Argon2/salt'],
              ['Credential Stuffing', 'Leaked login:pass pairs -> other sites', 'Valid creds succeed immediately', 'Unique passwords (password manager) + MFA'],
              ['Password Spraying', '1 common password -> 1,000+ accounts', 'Evades per-account lockout!', 'Block common passwords + MFA + IP anomaly rules'],
              ['Phishing / Stealer', 'Tricks user or steals browser store/cookies', 'Bypasses complexity & rotation', 'Hardware keys / Passkeys (FIDO2) + EDR']
            ]
          },
          trap: {
            en: 'Exam Traps: (1) Three cracking tools to look for on an attacker PC -> rainbow tables, lookup tables, reverse lookup tables. (2) Two causes of different hashes for identical passwords -> different algorithms, or one system uses salting. (3) Why password spraying evades lockouts -> it tries ONE password across MANY accounts.',
            ru: 'Ловушки: (1) 3 инструмента у взломщика паролей -> rainbow tables, lookup tables, reverse lookup tables; (2) 2 причины разных хешей одного пароля -> разные алгоритмы или добавление соли (salting); (3) почему spraying обходит блокировку -> 1 пароль пробуют на множестве аккаунтов.'
          },
          hook: {
            en: 'Stuffing = stuffing leaked pairs into new doors; Spraying = spraying 1 weak password over 1,000 doors; NIST 2025 = >=15 chars, NO complexity rules, NO 90-day rotation, YES paste.',
            ru: 'Stuffing = перенос утекших пар на другие сайты; Spraying = 1 частый пароль на 1 000 дверей. NIST 2025 = от 15 символов, без правил состава и 90-дневной ротации, с разрешением вставки.'
          }
        },
        {
          id: 'm04-9',
          num: '4.9',
          titleEn: 'OWASP Top 10:2025, Supply Chain Attacks, GenAI Risks & Secure SDLC',
          titleRu: 'OWASP Top 10:2025, атаки на цепочки поставок, риски GenAI и безопасный SDLC',
          en: '<p>Security organizations such as <strong>OWASP</strong> (Open Worldwide Application Security Project) and <strong>NIST</strong> exist to <strong>identify and rank common software flaws and threats</strong>. KBTU Lecture 10 highlights the top categories of <strong>OWASP Top 10:2025</strong>, stressing that most critical breaches stem from avoidable design and dependency negligence:</p>' +
            '<ul>' +
            '<li><strong>#1 Broken Access Control:</strong> Users view or modify records they should not access (e.g., changing an order/user ID in a URL—IDOR).</li>' +
            '<li><strong>#2 Security Misconfiguration:</strong> Extra doors left open—default admin credentials, verbose stack traces, exposed cloud buckets.</li>' +
            '<li><strong>#3 Supply Chain Failures (NEW in Top 5 for 2025):</strong> Poisoning upstream dependencies, build pipelines, or maintainers rather than hacking the target directly. Landmark cases (L10 Slide 11): (a) <strong>XZ Utils (<code>CVE-2024-3094</code>, March 2024)</strong>—an attacker spent two years gaining maintainer trust to plant an SSH backdoor in major Linux distributions, caught accidentally because of a <strong>0.5-second SSH login delay</strong>; (b) <strong>npm <code>chalk</code> &amp; <code>debug</code> (Sept 2025)</strong>—one phishing email to a maintainer injected crypto-draining code into packages downloaded <strong>2.6 billion times per week</strong>.</li>' +
            '<li><strong>#4 Cryptographic Failures:</strong> Unencrypted transit/storage or weak/unsalted password hashing.</li>' +
            '<li><strong>#5 Injection:</strong> Untrusted input interpreted as SQL, NoSQL, OS commands, or XSS.</li>' +
            '</ul>' +
            '<p><strong>GenAI Coding Hazard (Veracode, July 2025, L10 Slide 13):</strong> Testing 100+ AI coding models revealed that <strong>45% produced code with security flaws</strong> (&gt;70% vulnerable in Java) and <strong>86% failed to defend against XSS</strong>—because LLMs mimic insecure legacy code from public repositories.</p>' +
            '<p><strong>Secure SDLC &amp; Three Rules of a Good Programmer (L10 Slide 14):</strong> Embed security across all 6 SDLC stages (<strong>Requirements → Design → Coding → Code Review → Testing → Release</strong>) using SAST (static code scan), DAST (running app scan), SCA (dependency scan), and <strong>SDKs</strong> (whose primary role in development is providing a code repository that reduces development time and cost). Every programmer must follow three rules: (1) <strong>Never trust user input</strong>, (2) <strong>Apply least privilege</strong>, and (3) <strong>Never hardcode passwords or API keys in source code</strong>.</p>',
          ru: '<p>Такие организации, как <strong>OWASP</strong> и <strong>NIST</strong>, созданы для того, чтобы <strong>выявлять и ранжировать наиболее распространённые ошибки и уязвимости</strong>. В лекции 10 КБТУ разобрана актуальная пятёрка лидеров <strong>OWASP Top 10:2025</strong>:</p>' +
            '<ul>' +
            '<li><strong>№1 Broken Access Control:</strong> нарушение контроля доступа (подмена ID в URL открывает чужие данные).</li>' +
            '<li><strong>№2 Security Misconfiguration:</strong> ошибки конфигурации (заводские пароли, лишние открытые порты и сервисы).</li>' +
            '<li><strong>№3 Supply Chain Failures (НОВОЕ в топ-5 2025 г.):</strong> отравление библиотек и зависимостей. Два громких кейса (лекция 10, слайд 11): (а) <strong>XZ Utils (<code>CVE-2024-3094</code>, март 2024)</strong> — атакующий 2 года втирался в доверие как волонтёр-мейнтейнер и вшил SSH-бэкдор (случайно раскрыт по задержке входа на <strong>0,5 секунды</strong>); (б) <strong>npm <code>chalk</code> и <code>debug</code> (сентябрь 2025)</strong> — одно фишинговое письмо разработчику внедрило подмену криптокошельков в пакеты с <strong>2,6 млрд скачиваний в неделю</strong>.</li>' +
            '<li><strong>№4 Cryptographic Failures:</strong> слабое шифрование или хранение паролей без соли.</li>' +
            '<li><strong>№5 Injection:</strong> выполнение недоверенного ввода как кода (SQLi, NoSQLi, OS-команды, XSS).</li>' +
            '</ul>' +
            '<p><strong>Опасность кода от нейросетей (Veracode, июль 2025, лекция 10, слайд 13):</strong> проверка 100+ ИИ-моделей показала, что <strong>45% генерируют уязвимый код</strong> (в Java &gt;70%), а в <strong>86% случаев ИИ не защищает от XSS</strong>.</p>' +
            '<p><strong>Безопасный SDLC и 3 правила программиста (слайд 14):</strong> безопасность встраивается на всех 6 этапах (<strong>Требования → Проектирование → Код → Ревью → Тестирование → Релиз</strong>) с SAST/DAST/SCA; при этом <strong>SDK</strong> предоставляют готовые библиотеки кода, снижающие время и стоимость разработки. Три правила разработчика: (1) <strong>не доверяй вводу</strong>, (2) <strong>минимальные привилегии</strong>, (3) <strong>никаких паролей и ключей в коде</strong>.</p>',
          table: {
            captionEn: 'OWASP Top 10:2025 Top 5 & Secure SDLC Controls',
            captionRu: 'Топ-5 OWASP Top 10:2025 и меры безопасного SDLC',
            headersEn: ['Rank', 'OWASP 2025 Category', 'Example / Case Study', 'SDLC Countermeasure'],
            headersRu: ['Место', 'Категория OWASP 2025', 'Пример / кейс', 'Мера в SDLC'],
            rows: [
              ['1', 'Broken Access Control', 'Horizontal/vertical privilege bypass (IDOR)', 'Server-side authorization checks on every request'],
              ['2', 'Security Misconfiguration', 'Default creds, exposed debug/cloud buckets', 'Automated baseline hardening & config audits'],
              ['3', 'Supply Chain Failures (NEW)', 'XZ Utils (CVE-2024-3094), npm chalk/debug', 'SCA scanning, SBOM, signed commits, lockfiles'],
              ['4', 'Cryptographic Failures', 'Cleartext PII or fast unsalted hashes', 'TLS 1.3, AES-GCM, Argon2id + salt, secret vaults'],
              ['5', 'Injection', 'PostgreSQL CVE-2025-1094, MOVEit SQLi, XSS', 'Parameterized queries, strict validation, CSP']
            ]
          },
          trap: {
            en: 'Cisco Exam Quirks: (1) What is the function of SDKs in application development? "To provide a repository of code to reduce time and cost of application development." (2) What do OWASP and NIST do? "Identify and rank common flaws."',
            ru: 'Нюансы теста Cisco: (1) функция SDK в разработке — предоставить библиотеку кода для снижения времени и стоимости разработки; (2) задача OWASP и NIST — выявлять и ранжировать типичные уязвимости.'
          },
          hook: {
            en: 'OWASP 2025 added #3 Supply Chain Failures (XZ Utils 0.5s delay + npm 2.6B downloads). Veracode 2025 = 45% flawed AI code, 86% failing XSS!',
            ru: 'В OWASP 2025 на 3-е место вышли ошибки цепочки поставок (XZ Utils и npm). Veracode 2025: 45% уязвимого ИИ-кода и 86% провалов по XSS!'
          }
        },
        {
          id: 'm04-10',
          num: '4.10',
          titleEn: 'Application Defenses: WAF, Database Auditing (7×3 Matrix), SEO Poisoning & Double IP Flux',
          titleRu: 'Защита приложений: WAF, тестирование БД (матрица 7×3), SEO-отравление и Double IP Flux',
          en: '<p>Defending Layer 7 infrastructure requires layered controls across the network edge, application tier, DNS, and database:</p>' +
            '<ul>' +
            '<li><strong>Web Application Firewall (WAF):</strong> Examines HTTP/HTTPS traffic at Layer 7 to <strong>detect and block attacks targeting application vulnerabilities</strong> (SQLi, XSS) and <strong>analyze traffic for known malware signatures</strong>. Because no single control is sufficient, organizations pair WAFs with <strong>IDS sensors and network segmentation</strong>.</li>' +
            '<li><strong>Database Protection &amp; Testing (L7 Slides 12–22):</strong> Multi-layered database defense combines <strong>multi-level encryption</strong> (disk, column, transit), <strong>Role-Based Access Control (RBAC)</strong>, selective access &amp; DLP tiers, and continuous Database Activity Monitoring (DAM) via <strong>IBM Guardium, Imperva, or Oracle Data Safe</strong>. Database testing follows a four-stage cycle (<strong>Protect → Test → Investigate → Improve</strong>) using 4 test methods (<strong>Penetration test, Vulnerability scanner, Security audit, Risk assessment</strong>—note that <em>load testing</em> is NOT a DB security test) across <strong>7 tested properties</strong> (Authentication, Authorization, Accounting, Confidentiality, Integrity, Availability, Sustainability) × <strong>3 levels</strong> (business logic, access control, user interface), aided by <strong><code>sqlmap</code>, Nessus, and OWASP ZAP</strong>.</li>' +
            '<li><strong>Search &amp; DNS Evasion Attacks (Final Prep):</strong> <strong>SEO Poisoning</strong> manipulates search rankings so malicious sites appear higher in search results. <strong>Domain Shadowing</strong> compromises domain registrar credentials to silently spawn hundreds of malicious subdomains. <strong>Double IP Flux</strong> rapidly rotates both hostname-to-IP mappings <em>and</em> authoritative DNS servers to hide attack origins.</li>' +
            '</ul>',
          ru: '<p>Оборона прикладного уровня L7 строится эшелонированно — от веб-периметра до DNS и ядра баз данных:</p>' +
            '<ul>' +
            '<li><strong>Web Application Firewall (WAF):</strong> проверяет трафик HTTP/HTTPS на уровне L7, чтобы <strong>обнаруживать и блокировать атаки на уязвимости приложений</strong> (SQLi, XSS) и <strong>анализировать трафик на известные сигнатуры вредоносного ПО</strong>. Помимо WAF, обязательно применяют <strong>IDS и сегментацию сети</strong>.</li>' +
            '<li><strong>Защита и тестирование БД (лекция 7, слайды 12–22):</strong> многоуровневое шифрование, <strong>RBAC</strong>, избирательный доступ с DLP и системы мониторинга активности БД (<strong>IBM Guardium, Imperva, Oracle Data Safe</strong>). Цикл тестирования — <strong>Защита → Тест → Расследование → Улучшение</strong>; 4 типа проверок (<strong>пентест, сканер уязвимостей, аудит безопасности, оценка рисков</strong> — <em>нагрузочное тестирование сюда не относится!</em>) охватывают <strong>7 свойств</strong> (AAA + CIA + устойчивость) на <strong>3 уровнях</strong> (бизнес-логика, доступ, UI) с помощью <strong><code>sqlmap</code>, Nessus и OWASP ZAP</strong>.</li>' +
            '<li><strong>Маскировка веб-угроз в поиске и DNS:</strong> <strong>SEO-отравление (SEO poisoning)</strong> поднимает вредоносные сайты в топ выдачи; <strong>Domain shadowing</strong> крадёт учётку регистратора домена и тайно создаёт сотни поддоменов; <strong>Double IP Flux</strong> быстро меняет и привязки «имя → IP», и авторитетные DNS-серверы, скрывая источник атаки.</li>' +
            '</ul>',
          table: {
            captionEn: 'Database Security Testing Framework (Lecture 7: 7 Properties × 3 Levels & 4 Methods)',
            captionRu: 'Модель тестирования безопасности БД (лекция 7: 7 свойств × 3 уровня и 4 метода)',
            headersEn: ['Dimension', 'Elements Covered', 'Key Tools / Notes'],
            headersRu: ['Измерение', 'Состав элементов', 'Инструменты / примечания'],
            rows: [
              ['4 Testing Methods', 'Penetration test, Vulnerability scanner, Security audit, Risk assessment', 'Load testing is NOT one of the 4 security test types (Midterm Drill Q54)'],
              ['7 Tested Properties', 'Authentication, Authorization, Accounting, Confidentiality, Integrity, Availability, Sustainability', 'Covers full AAA + CIA + long-term resilience'],
              ['3 Testing Levels', 'Business logic level, Access level, User interface (UI) level', 'Checks both backend queries and frontend forms'],
              ['Primary DB Tools', 'sqlmap, Nessus, OWASP ZAP, IBM Guardium, Imperva, Oracle Data Safe', 'Testing + DAM/DLP continuous monitoring']
            ]
          },
          trap: {
            en: 'Midterm Drill Trap: Which is NOT one of the four types of database security testing in Lecture 7? Load testing! Also, which is NOT a DB protection method? Disabling database backups.',
            ru: 'Ловушка из тренажёра: что НЕ входит в 4 типа тестирования безопасности БД в лекции 7? Нагрузочное тестирование (Load testing). И что НЕ является методом защиты БД? Отключение резервного копирования.'
          },
          hook: {
            en: 'WAF guards the front door (paired with IDS + segmentation); DB testing checks 7 properties × 3 levels; Double IP Flux changes BOTH host IPs and authoritative NS.',
            ru: 'WAF защищает веб-вход (в паре с IDS и сегментацией); БД проверяют по 7 свойствам на 3 уровнях; Double IP Flux крутит и IP хостов, и авторитетные NS.'
          }
        }
      ],
      quiz: [
        {
          qEn: 'Explain how SlowLoris and R.U.D.Y. exhaust a web server using a single computer, and why THC-SSL-DoS is so effective against HTTPS.',
          qRu: 'Объясните, как SlowLoris и R.U.D.Y. выводят веб-сервер из строя с одного компьютера и почему атака THC-SSL-DoS так эффективна против HTTPS.',
          aEn: 'SlowLoris opens many HTTP connections and trickles partial GET headers without ever sending the closing sequence, pinning worker sockets until Error 503 occurs. R.U.D.Y. abuses HTTP POST forms by sending a large Content-Length and transmitting body bytes one at a time with long pauses. THC-SSL-DoS completes a valid SSL connection and spams hundreds of key renegotiation requests per second, exploiting the ~15x higher server CPU cost of TLS cryptography.',
          aRu: 'SlowLoris открывает много HTTP-соединений и шлёт неполные GET-заголовки без завершающей последовательности, занимая все сокеты до ошибки 503. R.U.D.Y. атакует POST-формы, передавая тело запроса по одному байту с длинными паузами. THC-SSL-DoS устанавливает SSL-соединение и сотни раз в секунду требует пересогласования ключей, используя 15-кратную нагрузку TLS на CPU сервера.'
        },
        {
          qEn: 'What do XSS and Malvertising have in common, why should users care even on secure websites, and what is the best defense?',
          qRu: 'Что общего у XSS и малвертайзинга (Malvertising), почему пользователи подвержены риску даже на защищённых сайтах и какова лучшая защита?',
          aEn: 'Both inject malicious code into legitimate websites (XSS via input fields/comments; Malvertising via ads). Users can be hit even on secure, trusted websites. The best defense combines server-side security measures (input validation, sanitization, CSP, ad vetting) with user awareness.',
          aRu: 'Оба внедряют вредоносный код в легитимные веб-сайты (XSS через поля ввода/комментарии, малвертайзинг через рекламу). Пользователи могут пострадать даже на защищённых сайтах. Лучшая защита — сочетание серверных мер и осведомлённости пользователей.'
        },
        {
          qEn: 'Compare CSRF, Clickjacking, and Lumma infostealer cookie theft. How does Lumma bypass 2FA?',
          qRu: 'Сравните CSRF, кликджекинг и кражу cookie инфостилером Lumma. Как Lumma обходит 2FA?',
          aEn: 'CSRF tricks an authenticated user’s browser into sending unintended state-changing requests using auto-attached cookies. Clickjacking hides trusted site buttons inside transparent iframes under decoy UI elements. Lumma steals active browser session cookies directly from the victim PC—letting the attacker impersonate the already-authenticated session without needing the password or 2FA code.',
          aRu: 'CSRF заставляет браузер авторизованного пользователя отправить нежелательный запрос со своими cookie. Кликджекинг прячет кнопки доверенного сайта в прозрачном iframe под приманкой. Lumma крадёт активные сессионные cookie с ПК жертвы и входит в уже открытую сессию без пароля и 2FA.'
        },
        {
          qEn: 'Why is client-side security challenging, why are third-party scripts dangerous, and what should NEVER be stored in HTML meta fields?',
          qRu: 'Почему клиентская безопасность сложна, чем опасны сторонние скрипты и что категорически нельзя хранить в метаполях?',
          aEn: 'Organizations have less control over user devices/browsers even though they process PII (so both client and server sides need protection). Third-party scripts may introduce vulnerabilities or skimmers (Magecart). Sensitive data must NEVER be stored in easily accessible meta fields, and first-party JS must be protected to ensure proper feature functionality.',
          aRu: 'Компания слабо контролирует устройство пользователя, хотя браузер обрабатывает ПДн (нужна защита обеих сторон). Сторонние скрипты могут вносить уязвимости (Magecart). В доступных метаполях нельзя хранить чувствительные данные, а собственный JS защищают для корректной работы функций.'
        },
        {
          qEn: 'Describe the ClickFix ("I’m not a robot") user trap and list the four dangerous email attachment formats from Lecture 2.',
          qRu: 'Опишите ловушку ClickFix («Я не робот») и назовите четыре опасных формата вложений из лекции 2.',
          aEn: 'ClickFix uses a fake CAPTCHA that silently copies a malicious command to the clipboard and instructs the user to press Win+R, Ctrl+V, Enter; because the user runs it manually, AV often treats it as normal. Lecture 2’s top 4 malicious attachment formats are .xlsm (macro Excel), .docx (remote template leaking NTLM hash), .hta (HTML application), and signed .exe files.',
          aRu: 'ClickFix через фальшивую капчу копирует команду в буфер и просит нажать Win+R, Ctrl+V, Enter — антивирус пропускает действие самого пользователя. Четыре формата вложений из лекции 2: .xlsm, .docx (утечка NTLM-хеша), .hta и подписанные .exe.'
        },
        {
          qEn: 'Distinguish Credential Stuffing from Password Spraying, and summarize the four key rules of NIST SP 800-63B-4 (August 2025).',
          qRu: 'Чем Credential Stuffing отличается от Password Spraying и каковы четыре главных правила NIST SP 800-63B-4 (август 2025)?',
          aEn: 'Credential stuffing replays leaked username+password pairs across other sites; password spraying tries one common password across thousands of accounts to evade lockouts. NIST SP 800-63B-4 mandates >=15 chars for single-factor passwords, bans forced composition rules and 60–90 day periodic rotation, requires checking breached password lists, and allows pasting for password managers.',
          aRu: 'Credential stuffing проверяет утекшие пары логин+пароль на других сайтах, а password spraying пробует один частый пароль на тысячах аккаунтов в обход блокировки. NIST SP 800-63B-4 требует от 15 символов без MFA, запрещает правила состава и смену каждые 60–90 дней, обязывает проверять утечки и разрешать вставку.'
        },
        {
          qEn: 'Which new category entered the Top 5 of OWASP Top 10:2025, what did Veracode (2025) find about AI-generated code, and what are the Three Rules of a Good Programmer?',
          qRu: 'Какая новая категория вошла в топ-5 OWASP Top 10:2025, что выявил отчёт Veracode (2025) об ИИ-коде и каковы три правила хорошего программиста?',
          aEn: 'Supply Chain Failures entered at #3 (illustrated by XZ Utils CVE-2024-3094 and npm chalk/debug in Sept 2025). Veracode found 45% of AI-generated code contained security flaws and 86% failed to prevent XSS. The three programmer rules (L10) are: (1) do not trust user input, (2) apply least privilege, and (3) never hardcode passwords or keys in code.',
          aRu: 'На 3-е место вошли ошибки цепочки поставок (Supply Chain Failures — кейсы XZ Utils CVE-2024-3094 и npm chalk/debug). Veracode выявил уязвимости в 45% ИИ-кода и провал защиты от XSS в 86% случаев. Три правила программиста: (1) не доверяй вводу, (2) минимальные привилегии, (3) никаких паролей и ключей в коде.'
        }
      ]
    },

    // =========================================================================
    // M05: Wireless Network Communication
    // =========================================================================
    {
      id: 'm05',
      part: 'part1',
      code: 'M05',
      lectures: ['L04', 'L06', 'L10'],
      titleEn: 'Wireless Network Communication',
      titleRu: 'Беспроводные сетевые коммуникации',
      summaryEn: 'Deep dive into wireless and mobile communication security: shared RF hub physics, CSMA/CA (RTS/CTS), SSID/BSSID/ESS & passive beacon frames, Wi-Fi encryption evolution (WEP 1999 -> WPA/TKIP 2003 -> WPA2/AES-CCMP 2004 -> WPA3/SAE 2018 -> Enhanced Open OWE IETF RFC 8110 -> Wi-Fi 7 mandatory WPA3 on 6 GHz), EAP & 4-way handshake, Hidden SSID (airodump-ng) & MAC filtering myths, KRACK (2017) & 2025 WPA3 downgrades, Rogue AP hunting & Evil Twin, RF perimeter confinement (3 weak APs vs. 1 circular AP), smart controller features (Client Steering 5 GHz, Auto-Healing, Auto-Scaling, Seamless Roaming), Bluetooth (BlueBugging/BlueBorne) & NFC skimming, and mobile Wi-Fi/charging MitM, fake certificates & deeplinks.',
      summaryRu: 'Подробный разбор безопасности беспроводных и мобильных коммуникаций: общая радиосреда (аналогия с концентратором hub), CSMA/CA (RTS/CTS), идентификаторы SSID/BSSID/ESS и пассивные маячки, эволюция шифрования (WEP 1999 -> WPA/TKIP 2003 -> WPA2/AES-CCMP 2004 -> WPA3/SAE 2018 -> Enhanced Open OWE по IETF RFC 8110 -> Wi-Fi 7 с обязательным WPA3 на 6 ГГц), EAP и 4-стороннее рукопожатие, мифы о скрытии SSID (airodump-ng) и MAC-фильтрации, атаки KRACK (2017) и даунгрейд WPA3 (2025), поиск Rogue AP и «Злой двойник» (Evil Twin), ограничение радиопериметра (3 слабые AP против 1 мощной), умные функции контроллера (Client Steering 5 ГГц, Auto-Healing, Auto-Scaling, Seamless Roaming), угрозы Bluetooth (BlueBugging/BlueBorne) и NFC/RFID, а также мобильные атаки через публичный Wi-Fi/зарядку, поддельные сертификаты и deeplinks.',
      tags: ['wifi', 'rf-hub', 'csma-ca', 'ssid-bssid-ess', 'wep-wpa2-wpa3', 'owe-rfc8110', 'wifi7', '4-way-handshake', 'eap', 'radius', 'krack', 'evil-twin', 'client-steering', 'blueborne', 'bluebugging', 'nfc', 'deeplinks'],
      sections: [
        {
          id: 'm05-1',
          num: '5.1',
          titleEn: 'Shared RF Medium (Ethernet Hub Analogy), CSMA/CA (RTS/CTS) & 3-Step Association',
          titleRu: 'Общая радиосреда (аналогия с хабом), CSMA/CA (RTS/CTS) и 3 шага подключения',
          en: '<p>Unlike wired Ethernet cables confined behind locked office walls, Wireless Local Area Networks (WLANs) transmit data across <strong>open radio frequency (RF) waves</strong> that pass freely through walls, windows, and ceilings. This creates the defining characteristic of WLAN security on Cisco exams: <strong>an attacker may not have to physically enter the workplace to gain access to a WLAN</strong>—anyone sitting in a parking lot or nearby cafe with a laptop can listen.</p>' +
            '<p><strong>The Ethernet Hub Analogy (Logic Map):</strong> Wi-Fi behaves exactly like an old shared <strong>Ethernet hub</strong>—every frame is broadcast into the shared air medium so every device within range hears it. Consequently, the <strong>main principle of securing Wi-Fi</strong> (Memorized Key Exception #1) is to <strong>make attacks less profitable and completely block unauthorized access</strong>, protecting sensitive data from eavesdropping and tampering.</p>' +
            '<p><strong>CSMA/CA vs. CSMA/CD (Why Wi-Fi Prevents Collisions):</strong> On wired Ethernet, a NIC can transmit and listen simultaneously to detect collisions (CSMA/CD). Over RF, a radio transmitter cannot hear itself collide over its own loud broadcast. Therefore, IEEE 802.11 uses <strong>CSMA/CA (Carrier Sense Multiple Access with Collision Avoidance)</strong>:</p>' +
            '<ol>' +
            '<li><strong>Listen:</strong> The wireless client listens to the RF channel for silence.</li>' +
            '<li><strong>RTS (Request to Send):</strong> The client asks the Access Point (AP): "May I transmit?"</li>' +
            '<li><strong>CTS (Clear to Send):</strong> The AP reserves the airtime and replies "Cleared," silencing neighboring stations.</li>' +
            '<li><strong>Transmit &amp; ACK:</strong> The client sends its frame and waits for a positive acknowledgment (<code>ACK</code>); if no ACK arrives, a collision occurred and the client waits a random backoff timer before retrying.</li>' +
            '</ol>' +
            '<p><strong>3-Step Wi-Fi Joining Process:</strong> Every wireless client joins an AP in three mandatory phases: (1) <strong>Discovery</strong> (scanning channels for beacons or sending probes), (2) <strong>Authentication</strong> (proving identity/knowledge of the key), and (3) <strong>Association</strong> (receiving an Association ID to pass data).</p>',
          ru: '<p>В отличие от проводного Ethernet, спрятанного внутри стен, беспроводная сеть (WLAN) передаёт сигналы по <strong>открытым радиоволнам</strong>, свободно проходящим через стены и окна. Отсюда главное свойство WLAN в тестах Cisco: <strong>злоумышленнику не нужно физически проникать в здание, чтобы получить доступ к беспроводной сети</strong> — достаточно находиться рядом с ноутбуком.</p>' +
            '<p><strong>Аналогия с Ethernet-концентратором (Hub):</strong> Wi-Fi работает как старый <strong>концентратор (hub)</strong> — вещает всем в общем эфире, и любой рядом может подслушивать. Поэтому <strong>главный принцип защиты Wi-Fi</strong> (исключение №1 из экзаменационного ключа): <strong>сделать атаку невыгодной (стоимостью выше выгоды) и полностью заблокировать несанкционированный доступ</strong>, защитив данные от перехвата.</p>' +
            '<p><strong>CSMA/CA вместо CSMA/CD:</strong> в кабеле сетевая карта может одновременно передавать и слушать коллизию (CSMA/CD), а в радиоэфире собственный передатчик «заглушает» приёмник. Поэтому стандарт IEEE 802.11 использует <strong>CSMA/CA (предотвращение коллизий)</strong>:</p>' +
            '<ol>' +
            '<li>Устройство слушает эфир («тихо ли вокруг?»).</li>' +
            '<li>Отправляет точке доступа запрос <strong>RTS (Request to Send)</strong> — «разрешите передачу».</li>' +
            '<li>Точка отвечает <strong>CTS (Clear to Send)</strong> — «разрешаю» (соседи замолкают на время передачи).</li>' +
            '<li>Устройство отправляет данные и ждёт подтверждения <code>ACK</code>; при отсутствии <code>ACK</code> выдерживает случайную паузу и повторяет попытку.</li>' +
            '</ol>' +
            '<p><strong>Три шага подключения к точке доступа:</strong> (1) <strong>Обнаружение (Discovery)</strong>, (2) <strong>Аутентификация (Authentication)</strong>, (3) <strong>Ассоциация (Association)</strong> — пропустить ни один этап нельзя.</p>',
          table: {
            captionEn: 'Wired Ethernet (CSMA/CD) vs. Wireless Wi-Fi (CSMA/CA)',
            captionRu: 'Сравнение проводного Ethernet (CSMA/CD) и Wi-Fi (CSMA/CA)',
            headersEn: ['Property', 'Wired Switch / Ethernet', 'Wireless LAN (802.11)'],
            headersRu: ['Параметр', 'Проводной Ethernet', 'Беспроводная сеть (802.11)'],
            rows: [
              ['Transmission Medium', 'Confined copper/fiber cable inside walls', 'Shared open-air RF waves (like a hub)'],
              ['Physical Access Needed?', 'Yes (must reach port/jack or tap cable)', 'No (attacker can listen from outside building)'],
              ['Collision Handling', 'CSMA/CD (Collision Detection)', 'CSMA/CA (Collision Avoidance via RTS/CTS + ACK)'],
              ['Band Interference (Cisco)', 'Shielded cabling; full-duplex switching', '2.4 GHz is MORE prone to interference than 5 GHz']
            ]
          },
          trap: {
            en: 'Exam Traps: (1) IEEE 802.11 uses CSMA/CA (Collision Avoidance), NOT CSMA/CD. (2) The 2.4 GHz band is MORE prone to interference than 5 GHz (NOT vice versa). (3) Tethering is NOT infrastructure mode—it turns a phone into a portable hotspot.',
            ru: 'Ловушки экзамена: (1) в IEEE 802.11 используется CSMA/CA (предотвращение), а НЕ CSMA/CD; (2) диапазон 2,4 ГГц БОЛЬШЕ подвержен помехам, чем 5 ГГц; (3) режим модема (tethering) — не инфраструктурный режим.'
          },
          hook: {
            en: 'Wi-Fi = Radio Hub -> CSMA/CA avoids collisions with "Request? Clear! Send -> ACK!" (RTS/CTS).',
            ru: 'Wi-Fi = радиохаб -> CSMA/CA избегает столкновений диалогом RTS («Можно?») -> CTS («Можно!») -> Данные -> ACK.'
          }
        },
        {
          id: 'm05-2',
          num: '5.2',
          titleEn: 'Wi-Fi Identifiers (SSID, BSSID, ESS, Passive Beacons) & Wi-Fi 6 Features',
          titleRu: 'Идентификаторы Wi-Fi (SSID, BSSID, ESS, пассивные маячки) и функции Wi-Fi 6',
          en: '<p>To diagnose wireless topologies and spot spoofed access points, administrators must distinguish three foundational 802.11 identifiers (L4 Slide 3):</p>' +
            '<ul>' +
            '<li><strong>SSID (Service Set Identifier):</strong> The human-readable network name shown in device Wi-Fi lists (e.g., <code>KBTU_Staff</code>). By default, an AP operates in <strong>passive mode</strong>, periodically broadcasting management <strong>Beacon frames</strong> containing the SSID so nearby clients can discover it automatically.</li>' +
            '<li><strong>BSSID (Basic Service Set Identifier):</strong> The unique 48-bit hardware MAC address ("serial number") of a single AP radio interface. Crucially, the <strong>BSSID is always broadcast</strong> in beacons and data frames—even when SSID broadcasting is turned off.</li>' +
            '<li><strong>ESS (Extended Service Set):</strong> Two or more APs connected to the same wired distribution system and configured with the <em>same SSID</em> (but different BSSIDs and non-overlapping channels), allowing users to roam seamlessly across floors or buildings without re-authenticating manually.</li>' +
            '</ul>' +
            '<p><strong>Modern Wi-Fi 6 (802.11ax) Efficiency &amp; Isolation Features (Midterm Drill):</strong></p>' +
            '<ul>' +
            '<li><strong>BSS Coloring:</strong> Assigns a 6-bit "color" tag to an AP’s frames so stations can immediately recognize and ignore co-channel transmissions from neighboring APs instead of waiting unnecessarily.</li>' +
            '<li><strong>OFDMA (Orthogonal Frequency-Division Multiple Access):</strong> Adopted from LTE cellular networks, dividing a single Wi-Fi channel by both time and frequency subcarriers (Resource Units) to serve multiple clients simultaneously with lower latency.</li>' +
            '</ul>',
          ru: '<p>Чтобы управлять беспроводной сетью и выявлять поддельные точки доступа, важно чётко различать три базовых идентификатора 802.11 (лекция 4, слайд 3):</p>' +
            '<ul>' +
            '<li><strong>SSID (Service Set Identifier):</strong> текстовое имя сети, видимое пользователю (например, <code>KBTU_Staff</code>). По умолчанию точка работает в <strong>пассивном режиме (passive mode)</strong> — сама регулярно рассылает кадры-маячки (<strong>Beacons</strong>) с SSID.</li>' +
            '<li><strong>BSSID (Basic Service Set Identifier):</strong> уникальный аппаратный MAC-адрес радиомодуля конкретной точки доступа («серийный номер»). <strong>BSSID передаётся в эфир всегда</strong>, даже если рассылка SSID отключена.</li>' +
            '<li><strong>ESS (Extended Service Set):</strong> группа из нескольких точек доступа, объединённых общим SSID (при разных BSSID), чтобы клиент мог свободно перемещаться по зданию (роуминг).</li>' +
            '</ul>' +
            '<p><strong>Ключевые технологии Wi-Fi 6 (802.11ax, из тренажёра):</strong></p>' +
            '<ul>' +
            '<li><strong>BSS Coloring:</strong> маркирует («раскрашивает») пакеты своей точки доступа, чтобы устройства могли игнорировать трафик соседних точек на том же канале.</li>' +
            '<li><strong>OFDMA:</strong> заимствовано из сотовой связи LTE — передаёт данные сразу нескольким клиентам на одном канале за счёт деления по времени и частоте.</li>' +
            '</ul>',
          table: {
            captionEn: 'SSID vs. BSSID vs. ESS & Wi-Fi 6 Identifiers',
            captionRu: 'Сравнение SSID, BSSID, ESS и технологий Wi-Fi 6',
            headersEn: ['Term', 'Definition', 'Key Technical Behavior'],
            headersRu: ['Термин', 'Определение', 'Техническая особенность'],
            rows: [
              ['SSID', 'Human-readable wireless network name', 'Broadcast in Beacon frames when AP is in passive mode'],
              ['BSSID', 'Unique MAC address of a single AP radio', 'Always broadcast in frames; cannot be hidden'],
              ['ESS', 'Multiple APs sharing one SSID across a site', 'Supports roaming; each AP keeps a distinct BSSID'],
              ['BSS Coloring', 'Wi-Fi 6 packet tag per BSS', 'Allows clients to ignore interfering neighbor AP traffic'],
              ['OFDMA', 'Wi-Fi 6 multi-user channel sharing (from LTE)', 'Subdivides channel by time & frequency subcarriers']
            ]
          },
          trap: {
            en: 'Cisco Exam Trap: Which wireless parameter is used by an AP to broadcast frames that include the SSID? Answer: PASSIVE MODE (not active mode, channel setting, or security mode).',
            ru: 'Ловушка теста Cisco: какой параметр используется точкой доступа для рассылки кадров, содержащих SSID? Пассивный режим (passive mode).'
          },
          hook: {
            en: 'SSID = Name on the shop sign; BSSID = Serial number etched on the door (always visible); ESS = Chain of stores with the same sign.',
            ru: 'SSID = вывеска с названием; BSSID = уникальный MAC-номер конкретной точки (виден всегда); ESS = сеть филиалов под одной вывеской.'
          }
        },
        {
          id: 'm05-3',
          num: '5.3',
          titleEn: 'Evolution of Wi-Fi Security: WEP (1999) -> WPA (2003) -> WPA2 (2004) -> WPA3 (2018) -> OWE (RFC 8110) -> Wi-Fi 7',
          titleRu: 'Эволюция стандартов Wi-Fi: WEP (1999) -> WPA (2003) -> WPA2 (2004) -> WPA3 (2018) -> OWE (RFC 8110) -> Wi-Fi 7',
          en: '<p>Every major Wi-Fi security generation was forged after real-world cryptanalysis broke its predecessor (L4 Slides 4, 7, 9):</p>' +
            '<ul>' +
            '<li><strong>WEP (Wired Equivalent Privacy, 1999):</strong> Used RC4 stream cipher with short static keys and a 24-bit Initialization Vector (IV) that repeated rapidly—allowing passive packet capture tools to recover the WEP key in minutes. <strong>Completely broken; never use.</strong></li>' +
            '<li><strong>WPA (Wi-Fi Protected Access, 2003):</strong> An interim software-upgradable fix introducing <strong>TKIP</strong> (Temporal Key Integrity Protocol) and per-packet key mixing atop legacy WEP hardware (while optionally supporting AES). Still vulnerable and deprecated.</li>' +
            '<li><strong>WPA2 (2004 / IEEE 802.11i):</strong> Replaced RC4/TKIP by making strong <strong>AES with CCMP (Counter Mode with CBC-MAC Protocol)</strong> mandatory. Available as <strong>WPA2-PSK (Personal)</strong>—simple for homes/SOHO via one shared security encryption key, though compromising one device exposes the whole network and rotating the key forces reconfiguration of every client—and <strong>WPA2-Enterprise</strong>, issuing dynamic per-user keys via a <strong>RADIUS</strong> server.</li>' +
            '<li><strong>WPA3 (2018):</strong> Replaces PSK’s vulnerable handshake with <strong>SAE (Simultaneous Authentication of Equals / Dragonfly)</strong>, defeating offline dictionary brute-forcing even on weak passwords, and mandates Protected Management Frames (PMF) plus Forward Secrecy.</li>' +
            '<li><strong>Enhanced Open — OWE (Opportunistic Wireless Encryption, IETF RFC 8110):</strong> Solves the public-Wi-Fi dilemma (cafes, airports, guest lobbies) where users do not have a shared password. Defined in <strong>IETF RFC 8110</strong>, OWE performs an unauthenticated Diffie-Hellman exchange so each user’s traffic is individually encrypted without typing a key—blocking passive eavesdropping from neighboring tables.</li>' +
            '<li><strong>Wi-Fi 7 (802.11be):</strong> Makes <strong>WPA3 mandatory on the 6 GHz band</strong> by standard specification, eliminating downgrade options to older weak protocols at the protocol level rather than relying on administrator discipline.</li>' +
            '</ul>',
          ru: '<p>Каждый новый стандарт безопасности Wi-Fi появлялся после того, как криптоаналитики взламывали предыдущий (лекция 4, слайды 4, 7, 9):</p>' +
            '<ul>' +
            '<li><strong>WEP (1999):</strong> поточный шифр RC4, короткий статический ключ и 24-битный вектор инициализации (IV) — взламывается за минуты по перехваченному трафику. <strong>Использовать запрещено.</strong></li>' +
            '<li><strong>WPA (2003):</strong> временная заплатка (протокол <strong>TKIP</strong>) поверх старого железа WEP, допускавшая также AES; сегодня признана слабой.</li>' +
            '<li><strong>WPA2 (2004 / IEEE 802.11i):</strong> сделал обязательными надёжный блочный шифр <strong>AES и режим CCM (CCMP)</strong>. Имеет два режима: <strong>WPA2-PSK</strong> (один общий ключ шифрования на всех: удобен для дома, но утечка открывает всю сеть, а смена требует перенастройки всех устройств) и <strong>WPA2-Enterprise</strong> (персональные динамические ключи через сервер <strong>RADIUS</strong>).</li>' +
            '<li><strong>WPA3 (2018):</strong> заменяет уязвимое рукопожатие PSK на протокол <strong>SAE (Simultaneous Authentication of Equals)</strong> — защищает от офлайн-перебора по словарю даже при слабом пароле и обеспечивает прямую секретность.</li>' +
            '<li><strong>Enhanced Open — OWE (IETF RFC 8110):</strong> описан в стандарте <strong>IETF RFC 8110</strong>; шифрует трафик на <strong>гостевых и публичных открытых сетях без пароля</strong> (кафе, аэропорты), защищая каждого клиента от пассивного перехвата.</li>' +
            '<li><strong>Wi-Fi 7 (802.11be):</strong> делает <strong>WPA3 обязательным в диапазоне 6 ГГц</strong> на уровне самого стандарта, исключая откат на устаревшие протоколы.</li>' +
            '</ul>',
          table: {
            captionEn: 'Complete Evolution of Wi-Fi Security Standards (1999–Wi-Fi 7)',
            captionRu: 'Полная эволюция стандартов безопасности Wi-Fi (1999–Wi-Fi 7)',
            headersEn: ['Standard & Year', 'Cipher / Key Exchange', 'Auth Model', 'Current Security Verdict'],
            headersRu: ['Стандарт и год', 'Шифр / обмен ключами', 'Модель аутентификации', 'Статус безопасности'],
            rows: [
              ['WEP (1999)', 'RC4 (40/104-bit static key + 24-bit IV)', 'Open / Shared static key', 'Broken in minutes; NEVER use'],
              ['WPA (2003)', 'TKIP (RC4 wrapper; optional AES)', 'PSK or 802.1X', 'Deprecated interim patch'],
              ['WPA2 (2004 / 802.11i)', 'Mandatory AES + CCM (CCMP)', 'PSK (single key) or Enterprise (RADIUS)', 'Secure if Enterprise or strong passphrase + patched'],
              ['WPA3 (2018)', 'AES-CCMP / GCMP-256 + SAE', 'SAE (Personal) or 192-bit Enterprise', 'Gold standard; blocks offline dictionary attacks'],
              ['Enhanced Open (OWE)', 'Diffie-Hellman per-client encryption', 'Open (no password, IETF RFC 8110)', 'Best choice for guest & public open hotspots'],
              ['Wi-Fi 7 (6 GHz)', 'Mandatory WPA3 enforcement', 'SAE / Enterprise required on 6 GHz', 'Eliminates downgrade at standard level']
            ]
          },
          trap: {
            en: 'Cisco & Logic Map Exam Traps: (1) Which wireless standard made AES and CCM mandatory? WPA2. (2) Which THREE protocols can use AES? WPA2, WPA, and 802.11i (NOT WEP, TKIP, or 802.11q). (3) Enhanced Open (OWE) is defined in IETF RFC 8110 for guest/public networks.',
            ru: 'Ловушки теста: (1) обязательными AES и CCM сделал WPA2; (2) использовать AES могут ТРИ протокола: WPA2, WPA и 802.11i (НЕ WEP, TKIP или 802.11q); (3) Enhanced Open (OWE) описан в IETF RFC 8110 и предназначен для гостевых/публичных сетей.'
          },
          hook: {
            en: '1999 WEP (broken) -> 2003 WPA/TKIP -> 2004 WPA2 (AES-CCMP) -> 2018 WPA3 (SAE) -> OWE (RFC 8110, no password yet encrypted) -> Wi-Fi 7 (mandatory WPA3 on 6 GHz).',
            ru: '1999 WEP (сломан) -> 2003 WPA/TKIP -> 2004 WPA2 (AES-CCMP) -> 2018 WPA3 (SAE) -> OWE (RFC 8110: без пароля, но с шифром) -> Wi-Fi 7 (WPA3 обязателен на 6 ГГц).'
          }
        },
        {
          id: 'm05-4',
          num: '5.4',
          titleEn: 'EAP Authentication & The 4-Way Handshake (PSK vs. Enterprise / RADIUS)',
          titleRu: 'Аутентификация EAP и 4-стороннее рукопожатие (PSK против Enterprise / RADIUS)',
          en: '<p>In secure Wi-Fi, the pre-shared password or user credential is <em>never</em> transmitted directly in plaintext and is <em>not</em> used raw to encrypt every frame. Instead, WPA2 and WPA3 derive temporary per-session encryption keys using a <strong>4-Way Handshake</strong> (Logic Map: <em>establishes secure connection with encryption keys</em>):</p>' +
            '<ol>' +
            '<li>Both the AP (Authenticator) and client (Supplicant) already hold a <strong>PMK (Pairwise Master Key)</strong>—derived either from the PSK passphrase + SSID or dynamically via <strong>EAP / RADIUS</strong> in Enterprise mode.</li>' +
            '<li><strong>Message 1 (AP → Client):</strong> AP sends a random number (<code>ANonce</code>).</li>' +
            '<li><strong>Message 2 (Client → AP):</strong> Client generates <code>SNonce</code>, computes the <strong>PTK (Pairwise Transient Key)</strong> from PMK + ANonce + SNonce + both MACs, and sends SNonce + a Message Integrity Code (MIC) proving it knows the PMK.</li>' +
            '<li><strong>Message 3 (AP → Client):</strong> AP verifies the MIC, computes the same PTK, and sends the encrypted <strong>GTK (Group Temporal Key)</strong> for broadcast/multicast traffic plus an installation signal.</li>' +
            '<li><strong>Message 4 (Client → AP):</strong> Client acknowledges and installs the keys; encrypted data frames begin flowing.</li>' +
            '</ol>' +
            '<p><strong>EAP &amp; WPA2-Enterprise (RADIUS):</strong> In corporate networks, WPA2-PSK is unsafe because one leaked password exposes everyone and rotating it requires touching every device. <strong>WPA2/WPA3-Enterprise</strong> uses <strong>IEEE 802.1X</strong> and <strong>EAP (Extensible Authentication Protocol)</strong>—such as <code>EAP-TLS</code> (mutual certificates) or <code>PEAP</code>—where the AP forwards credentials to a central <strong>RADIUS</strong> server, which issues a unique dynamic PMK per user session.</p>',
          ru: '<p>В защищённом Wi-Fi пароль сети никогда не передаётся открытым текстом по эфиру и не используется напрямую для шифрования каждого кадра. Вместо этого WPA2 и WPA3 формируют уникальные сеансовые ключи в ходе <strong>4-стороннего рукопожатия (4-Way Handshake)</strong> (из Logic Map: <em>устанавливает защищённое соединение с ключами шифрования</em>):</p>' +
            '<ol>' +
            '<li>Обе стороны уже имеют общий <strong>PMK (Pairwise Master Key)</strong> — вычисленный из пароля (PSK) или выданный сервером <strong>RADIUS</strong> при входе по <strong>EAP</strong>.</li>' +
            '<li><strong>Шаг 1 (AP → Клиент):</strong> точка присылает случайное число <code>ANonce</code>.</li>' +
            '<li><strong>Шаг 2 (Клиент → AP):</strong> клиент создаёт <code>SNonce</code>, вычисляет временный ключ <strong>PTK</strong> и отправляет <code>SNonce</code> + код целостности (MIC), доказывая знание PMK.</li>' +
            '<li><strong>Шаг 3 (AP → Клиент):</strong> точка проверяет MIC, вычисляет тот же PTK и передаёт групповой ключ <strong>GTK</strong> в зашифрованном виде.</li>' +
            '<li><strong>Шаг 4 (Клиент → AP):</strong> клиент подтверждает установку ключей — начинается шифрованный обмен.</li>' +
            '</ol>' +
            '<p><strong>EAP и WPA2-Enterprise (RADIUS):</strong> в компаниях общий ключ PSK неудобен и опасен (при увольнении сотрудника пароль пришлось бы менять на всех устройствах). <strong>WPA2/WPA3-Enterprise</strong> использует стандарт <strong>802.1X</strong> и протокол <strong>EAP</strong> (<code>EAP-TLS</code> с сертификатами, <code>PEAP</code>): точка доступа передаёт проверку центральному серверу авторизации <strong>RADIUS</strong>, который выдаёт каждому пользователю индивидуальный динамический ключ.</p>',
          code: {
            label: '802.1X / EAP + 4-Way Handshake Key Hierarchy',
            content:
              '[Enterprise Mode: Client (Supplicant) <--EAP--> AP (Authenticator) <--RADIUS--> Auth Server]\n' +
              '  -> Mutual auth (e.g. EAP-TLS / PEAP) generates unique per-session PMK\n\n' +
              '[4-Way Handshake (PSK or Enterprise)]:\n' +
              '  Msg 1: AP     ---> Client : ANonce\n' +
              '  Msg 2: Client ---> AP     : SNonce + MIC  (Client derives PTK = f(PMK, ANonce, SNonce, MACs))\n' +
              '  Msg 3: AP     ---> Client : Encrypted GTK + Install PTK + MIC\n' +
              '  Msg 4: Client ---> AP     : ACK (Encrypted AES-CCMP/GCMP traffic begins)'
          },
          trap: {
            en: 'Exam Trap: Before WPA3, WPA2-Enterprise was the strongest wireless mode—which server manages its dynamic per-user encryption keys? Answer: RADIUS (not DNS, DHCP, or SNMP). And what does a laptop need to join a WPA-secured network? A security encryption key (not a username/password unless Enterprise is specified).',
            ru: 'Ловушка экзамена: какой сервер управляет динамическими ключами в WPA2-Enterprise? Сервер RADIUS (а НЕ DNS, DHCP или SNMP). А для обычного подключения ноутбука к WPA-сети в базовом тесте требуется ключ шифрования (security encryption key).'
          },
          hook: {
            en: '4-Way Handshake = ANonce -> SNonce -> GTK -> ACK. Enterprise = EAP + RADIUS so every user gets their own private key instead of sharing one office password.',
            ru: '4-Way Handshake = 4 шага обмена случайными числами (ANonce/SNonce) ради сеансовых ключей PTK/GTK. Enterprise = EAP + RADIUS: у каждого сотрудника свой ключ.'
          }
        },
        {
          id: 'm05-5',
          num: '5.5',
          titleEn: 'Wi-Fi Security Myths (Hidden SSID & airodump-ng, MAC Filtering) vs. Direct/Indirect Protection',
          titleRu: 'Мифы защиты Wi-Fi (скрытый SSID и airodump-ng, MAC-фильтр) против прямой и косвенной защиты',
          en: '<p>Many administrators rely on two popular router checkboxes that provide security theater rather than real protection (L4 Slide 5):</p>' +
            '<ul>' +
            '<li><strong>Myth 1 — Hiding the SSID:</strong> Disabling SSID broadcast removes the network name from passive Beacon frames, forcing legitimate wireless clients to <strong>manually configure the SSID</strong> to connect (which slightly raises effort for casual onlookers, and does <em>not</em> free RF bandwidth or improve throughput). However, the AP <em>still broadcasts its BSSID (MAC)</em>, and previously connected client devices actively broadcast Probe Requests containing the hidden SSID whenever searching for the network. Tools such as <strong><code>airodump-ng</code></strong> uncover a hidden SSID in seconds.</li>' +
            '<li><strong>Myth 2 — MAC Address Filtering:</strong> Creating an allowlist of approved hardware MAC addresses looks strict, yet Layer 2 MAC headers in Wi-Fi frames are always unencrypted. Any nearby attacker sniffs an authorized client’s MAC address from the air and spoofs that MAC address in software on their own wireless card.</li>' +
            '</ul>' +
            '<p><strong>Cisco Exam Categorization — Direct vs. Indirect Wi-Fi Protection (Logic Map):</strong></p>' +
            '<ul>' +
            '<li><strong>Direct protection:</strong> <strong>Encryption (WPA2/WPA3) + MAC filtering</strong> (note: on the Cisco Final exam key, hiding SSID is NOT real protection, while encryption + MAC filtering are grouped as direct protections!).</li>' +
            '<li><strong>Indirect protection:</strong> Deploying <strong>more access points</strong> (to confine RF power inside walls) and <strong>disabling unused AP features</strong> (reducing attack surface).</li>' +
            '</ul>',
          ru: '<p>Две популярные настройки роутеров создают лишь иллюзию безопасности против подготовленного атакующего (лекция 4, слайд 5):</p>' +
            '<ul>' +
            '<li><strong>Миф 1 — Скрытие SSID:</strong> отключение трансляции имени сети лишь убирает его из маячков, из-за чего <strong>клиентам приходится вводить SSID вручную</strong> (это не освобождает радиоканал и не ускоряет сеть). Однако точка доступа <em>продолжает вещать свой BSSID</em>, а телефоны и ноутбуки сами передают имя сети в Probe-запросах при поиске. Программа <strong><code>airodump-ng</code></strong> раскрывает скрытый SSID за секунды.</li>' +
            '<li><strong>Миф 2 — Фильтрация по MAC-адресу:</strong> список разрешённых MAC легко обходится, потому что MAC-адреса в кадрах Wi-Fi передаются в открытом виде. Злоумышленник подслушивает разрешённый MAC в эфире и программно подменяет свой MAC-адрес.</li>' +
            '</ul>' +
            '<p><strong>Классификация мер защиты в экзаменационном ключе (Logic Map):</strong></p>' +
            '<ul>' +
            '<li><strong>Прямая защита (Direct protection):</strong> <strong>шифрование + MAC-фильтрация</strong> (скрытие SSID защитой не является!).</li>' +
            '<li><strong>Косвенная защита (Indirect protection):</strong> установка <strong>большего числа точек доступа</strong> (с пониженной мощностью) и <strong>отключение неиспользуемых функций AP</strong>.</li>' +
            '</ul>',
          table: {
            captionEn: 'Myths vs. Real Controls & Direct vs. Indirect Wi-Fi Protections',
            captionRu: 'Мифы, реальность и прямая/косвенная защита Wi-Fi',
            headersEn: ['Control / Setting', 'Reality / Bypass', 'Cisco Exam Role'],
            headersRu: ['Настройка / мера', 'Реальность / способ обхода', 'Роль в тесте Cisco'],
            rows: [
              ['Disable SSID Broadcast', 'AP still broadcasts BSSID; airodump-ng reveals SSID fast', 'NOT real protection; forces manual client SSID entry'],
              ['MAC Address Filtering', 'Plaintext MAC sniffed in air & spoofed in software', 'Direct protection (alongside encryption), weak alone'],
              ['WPA2/WPA3 Encryption', 'Protects payload confidentiality & integrity', 'Direct protection (essential core control)'],
              ['More Low-Power APs + Disable Unused Features', 'Confines RF inside walls & shrinks attack surface', 'Indirect protection']
            ]
          },
          trap: {
            en: 'Two distinct exam angles: (1) Why disable SSID broadcast? "Wireless clients must then have the SSID manually configured to connect" (NOT to stop broadcasting its own MAC or free RF bandwidth). (2) Logic Map: Direct = Encryption + MAC filtering; Indirect = More APs + disable unused features.',
            ru: 'Два ракурса экзамена: (1) зачем отключают рассылку SSID в вопросе Cisco? Чтобы клиенты вводили SSID вручную (это НЕ скрывает MAC точки и НЕ освобождает полосу частот); (2) по Logic Map: прямая защита = шифрование + MAC-фильтр, косвенная = больше AP + отключение лишних функций.'
          },
          hook: {
            en: 'Hiding SSID = removing the house street sign while the house still sits on the street (airodump-ng sees it instantly). MAC filter = cardboard VIP pass easily copied.',
            ru: 'Скрыть SSID — всё равно что снять табличку с дома (airodump-ng найдёт адрес мгновенно). MAC-фильтр — бумажный пропуск, который легко перерисовать.'
          }
        },
        {
          id: 'm05-6',
          num: '5.6',
          titleEn: 'Protocol Attacks (KRACK 2017 & 2025 WPA3 Downgrades), Rogue AP Hunting & Evil Twin',
          titleRu: 'Атаки на протокол (KRACK 2017 и даунгрейд WPA3 2025), поиск Rogue AP и Evil Twin',
          en: '<p>Even strong encryption algorithms fail if the handshake protocol or surrounding trust assumptions are flawed (L4 Slides 6 &amp; 8):</p>' +
            '<ul>' +
            '<li><strong>KRACK (Key Reinstallation Attack, 2017):</strong> Discovered by Mathy Vanhoef, KRACK targeted a state-machine flaw in the <strong>WPA2 4-Way Handshake</strong> (specifically replaying/manipulating Message 3) rather than guessing the Wi-Fi password. By tricking a client into reinstalling an already-used key and resetting its packet nonce counter, an attacker could decrypt, replay, or forge Wi-Fi frames. <strong>Critical lesson:</strong> <em>Changing the Wi-Fi password—even to a 64-character random passphrase—helped zero percent!</em> Only <strong>firmware and OS security patches</strong> fixed KRACK.</li>' +
            '<li><strong>2025 WPA3 Downgrade &amp; Mesh Vulnerabilities (L4 Slide 9):</strong> In 2025, researchers demonstrated practical <strong>WPA3 downgrade attacks</strong> (tricking dual-mode WPA2/WPA3 clients into connecting over weaker WPA2) and implementation bugs in WPA3 mesh networks—proving why Wi-Fi 7’s mandatory WPA3 on 6 GHz and continuous firmware patching are vital.</li>' +
            '<li><strong>Rogue AP &amp; Rogue AP Hunting:</strong> A <strong>Rogue AP</strong> is any unauthorized wireless access point plugged into a corporate LAN or operating outside admin control (either planted by an attacker or plugged in by an employee). Enterprise APs (e.g., Zyxel APs) and WIPS platforms perform continuous <strong>Rogue AP hunting</strong> via built-in RF radio scanning to detect and contain fake APs before employees connect.</li>' +
            '<li><strong>Evil Twin Attack:</strong> The deadliest Rogue AP attack in public spaces (cafes, airports, conferences). An attacker sets up a laptop or portable hotspot broadcasting the exact legitimate SSID (e.g., <code>Free_Airport_WiFi</code>) at a higher transmit power. Victim phones automatically pick the stronger signal, routing all traffic through the attacker’s machine for full <strong>Man-in-the-Middle (MitM)</strong> credential and cookie interception.</li>' +
            '</ul>',
          ru: '<p>Даже стойкие шифры уязвимы при ошибках в самом протоколе согласования ключей или при подмене точки доступа (лекция 4, слайды 6 и 8):</p>' +
            '<ul>' +
            '<li><strong>KRACK (Key Reinstallation Attack, 2017):</strong> атаковала не пароль от Wi-Fi, а логику <strong>4-стороннего рукопожатия WPA2</strong> (повторная отправка сообщения 3 заставляла клиента переустановить уже использованный ключ и сбросить счётчик пакетов, позволяя расшифровывать трафик). <strong>Главный урок:</strong> <em>смена пароля на самый сложный вообще не помогала</em> — проблему закрыли только <strong>патчи прошивок и ОС</strong>.</li>' +
            '<li><strong>Уязвимости даунгрейда WPA3 и mesh-сетей (2025, слайд 9):</strong> атаки принудительного отката устройств с WPA3 обратно на WPA2 и ошибки в реализации mesh-сетей WPA3 подтверждают необходимость регулярных обновлений и стандарта Wi-Fi 7 (где WPA3 обязателен на 6 ГГц).</li>' +
            '<li><strong>Rogue AP и охота на чужие точки (Rogue AP hunting):</strong> <strong>Rogue AP</strong> — любая несанкционированная точка доступа, не контролируемая администратором. Корпоративные точки (например, Zyxel со встроенным RF-сканированием) ведут непрерывный поиск (<strong>Rogue AP hunting</strong>) и автоматически блокируют подделки.</li>' +
            '<li><strong>«Злой двойник» (Evil Twin):</strong> в кафе или аэропорту злоумышленник раздаёт сеть с тем же именем (<code>Cafe_WiFi</code>), но с более сильным сигналом. Смартфон жертвы автоматически подключается к более мощной точке, и весь трафик проходит через ноутбук атакующего (классический <strong>MitM</strong>).</li>' +
            '</ul>',
          table: {
            captionEn: 'Major Wi-Fi Attacks & Required Mitigations',
            captionRu: 'Основные атаки на Wi-Fi и меры защиты',
            headersEn: ['Attack / Threat', 'How It Works', 'Effective Defense'],
            headersRu: ['Атака / угроза', 'Принцип действия', 'Эффективная защита'],
            rows: [
              ['KRACK (2017)', 'Forces key reinstallation in WPA2 4-way handshake', 'Patch AP firmware & client OS (password change does NOT help)'],
              ['WPA3 Downgrade (2025)', 'Forces dual-mode client to fall back to WPA2', 'Disable legacy WPA2 fallback where possible; Wi-Fi 7 (6 GHz); patch'],
              ['Rogue AP', 'Unauthorized AP inside/near corporate network', 'Rogue AP hunting (RF scanning), 802.1X NAC, WIPS'],
              ['Evil Twin', 'Fake AP copying legitimate SSID with stronger signal', 'Disable Wi-Fi auto-connect, verify SSID, always use VPN on public Wi-Fi']
            ]
          },
          trap: {
            en: 'Exam Trap: Did changing the Wi-Fi password stop KRACK (2017)? NO—KRACK exploited the WPA2 handshake protocol itself, so only firmware/OS patches worked! And what detects fake access points? Rogue AP hunting.',
            ru: 'Ловушка экзамена: помогала ли смена пароля от атаки KRACK (2017)? НЕТ — атака била по самому протоколу рукопожатия WPA2, спасали только обновления прошивки! А поиск поддельных точек доступа называется Rogue AP hunting.'
          },
          hook: {
            en: 'KRACK = Key Reinstallation (patch firmware, not password!). Evil Twin = Wolf wearing the cafe Wi-Fi’s sheep clothing (always wear a VPN!).',
            ru: 'KRACK = переустановка ключа (лечится прошивкой, а не сменой пароля!). Evil Twin = волк в овечьей шкуре с вывеской «Cafe_WiFi» (спасает VPN!).'
          }
        },
        {
          id: 'm05-7',
          num: '5.7',
          titleEn: 'RF Perimeter Power Confinement (3 Weak APs vs. 1 Circular AP) & Smart Controller Features',
          titleRu: 'Ограничение радиопериметра (3 слабые AP vs 1 мощная) и умные функции контроллера',
          en: '<p>Physical wireless engineering directly determines whether an attacker can eavesdrop from outside your building (L4 Slides 10–11):</p>' +
            '<ul>' +
            '<li><strong>1 High-Power Circular AP (Bad Practice):</strong> Placing a single high-power AP in the center of an office blasts a huge circular radio footprint far beyond exterior walls into parking lots, sidewalks, and neighboring buildings—allowing passive sniffing or Evil Twin attacks from a parked car.</li>' +
            '<li><strong>3+ Low-Power APs (Best Practice — RF Perimeter Confinement):</strong> Deploying multiple APs (e.g., 3 weaker APs spaced across the office) with <strong>deliberately reduced transmit power</strong> shapes coverage tightly inside the building’s physical perimeter. Any attacker attempting to receive the signal must step directly next to the building under physical security and CCTV cameras.</li>' +
            '</ul>' +
            '<p><strong>Four Smart Controller Features (L4 Slide 11 &amp; Logic Map):</strong></p>' +
            '<ul>' +
            '<li><strong>Client Steering:</strong> Actively guides capable dual-band devices away from crowded/noisy 2.4 GHz onto the cleaner, faster <strong>5 GHz band</strong>.</li>' +
            '<li><strong>Auto-Healing:</strong> Continuously <strong>adjusts AP transmit power</strong> to optimize coverage and balance cell sizes dynamically.</li>' +
            '<li><strong>Auto-Scaling:</strong> When an AP fails or degrades, <strong>neighboring APs boost their signal</strong> automatically to cover resulting "white spots" (dead zones) without dropping connectivity.</li>' +
            '<li><strong>Seamless Roaming:</strong> Transfers active client sessions smoothly between APs (802.11r/k/v) so encrypted VPN tunnels and VoIP calls stay uninterrupted while walking through the building.</li>' +
            '</ul>',
          ru: '<p>Физическое проектирование радиопокрытия напрямую влияет на границу атаки (лекция 4, слайды 10–11):</p>' +
            '<ul>' +
            '<li><strong>Одна мощная точка с круговым сигналом (ошибка):</strong> пробивает стены офиса и «светит» далеко на улицу и парковку — перехватывать трафик можно прямо из припаркованного автомобиля.</li>' +
            '<li><strong>Несколько точек с пониженной мощностью (3 слабые AP — правильно):</strong> равномерно покрывают помещения и удерживают радиосигнал строго внутри стен здания. Чтобы поймать сигнал, злоумышленник вынужден подойти вплотную под камеры наблюдения.</li>' +
            '</ul>' +
            '<p><strong>Четыре умные функции контроллера Wi-Fi (лекция 4 и Logic Map):</strong></p>' +
            '<ul>' +
            '<li><strong>Client Steering:</strong> переводит совместимые устройства на более свободный диапазон <strong>5 ГГц</strong>.</li>' +
            '<li><strong>Auto-Healing:</strong> динамически <strong>подстраивает мощность передатчиков AP</strong> для оптимального покрытия.</li>' +
            '<li><strong>Auto-Scaling:</strong> при сбое одной точки <strong>соседние AP автоматически усиливают сигнал</strong>, закрывая образовавшиеся «белые пятна» (мёртвые зоны).</li>' +
            '<li><strong>Seamless Roaming:</strong> обеспечивает бесшовное переключение между точками при движении без обрыва VPN-туннеля и звонков.</li>' +
            '</ul>',
          table: {
            captionEn: 'Smart Wireless Controller Features & RF Design Comparison',
            captionRu: 'Умные функции контроллера Wi-Fi и сравнение RF-дизайна',
            headersEn: ['Feature / Design', 'Exact Technical Action', 'Security / Reliability Benefit'],
            headersRu: ['Функция / схема', 'Точное действие', 'Польза для безопасности / надёжности'],
            rows: [
              ['3 Weak APs vs. 1 Strong AP', 'Lower Tx power across multiple distributed APs', 'Confines RF strictly inside walls; blocks street sniffing'],
              ['Client Steering', 'Moves dual-band devices to 5 GHz', 'Avoids crowded/noisy 2.4 GHz interference'],
              ['Auto-Healing', 'Dynamically adjusts AP transmit power', 'Prevents unintended RF bleed or weak cells'],
              ['Auto-Scaling', 'Neighboring APs boost signal to fill white spots', 'Eliminates dead zones if one AP fails'],
              ['Seamless Roaming', 'Fast inter-AP handoff across an ESS', 'Keeps VPN tunnels & auth sessions alive']
            ]
          },
          trap: {
            en: 'Logic Map Distinction: Do NOT confuse Auto-Healing (adjusts AP power to optimize coverage) with Auto-Scaling (neighboring APs boost signal in white spots) or Client Steering (moves devices to 5 GHz).',
            ru: 'Разграничение из Logic Map: НЕ путайте Auto-Healing (регулировка мощности AP для оптимального покрытия), Auto-Scaling (соседние AP усиливают сигнал в «белых пятнах») и Client Steering (перевод на 5 ГГц).'
          },
          hook: {
            en: 'Logic Map Mnemonic: Steering = Band (5 GHz), Healing = Power, Scaling = Neighbours. And 3 weak APs keep your Wi-Fi inside the office walls!',
            ru: 'Мнемоника из Logic Map: Steering = диапазон (5 ГГц), Healing = мощность, Scaling = соседи. А 3 слабые точки не выпускают сигнал на парковку!'
          }
        },
        {
          id: 'm05-8',
          num: '5.8',
          titleEn: 'Short-Range Wireless Threats: Bluetooth (Bluejacking, Bluesnarfing, BlueBugging, BlueBorne) & NFC/RFID',
          titleRu: 'Угрозы ближней беспроводной связи: Bluetooth (Bluejacking, Bluesnarfing, BlueBugging, BlueBorne) и NFC/RFID',
          en: '<p>Wireless security extends well beyond Wi-Fi. Modern smartphones, laptops, and payment cards carry short-range radios frequently targeted in crowded malls, transit hubs, airports, and conferences (L6 Slides 4–9):</p>' +
            '<ul>' +
            '<li><strong>Bluejacking:</strong> Sending unsolicited spam messages, vCards, or phishing prompts over Bluetooth to nearby discoverable devices (annoying rather than full compromise).</li>' +
            '<li><strong>Bluesnarfing:</strong> Exploiting Bluetooth flaws to silently steal contacts, calendars, emails, or files without user consent.</li>' +
            '<li><strong>BlueBugging:</strong> Establishing covert unauthorized control over a vulnerable Bluetooth connection—allowing an attacker to <strong>read/send SMS messages, eavesdrop on phone calls, steal files, and install malware</strong> remotely.</li>' +
            '<li><strong>BlueBorne:</strong> A severe airborne vulnerability class that spreads and executes code <strong>without any device pairing or user interaction</strong>—it requires <em>only that Bluetooth is turned ON</em>, turning nearby devices into self-propagating attack relays.</li>' +
            '<li><strong>NFC &amp; RFID Skimming / Counterfeit Tags:</strong> Near Field Communication powers contactless tap-to-pay (Apple Pay, Google Pay, bank cards) and access badges within <strong>a few centimeters</strong>. In crowded metro cars or queues, attackers attempt close-proximity skimming or cloning, or plant <strong>counterfeit NFC stickers/tags</strong> over legitimate posters to redirect smartphones to malicious links.</li>' +
            '</ul>' +
            '<p><strong>Defenses:</strong> Turn off Bluetooth and NFC when not actively needed, keep Bluetooth non-discoverable with a generic device name, reject unexpected pairing prompts, store contactless cards in <strong>RFID/NFC-blocking wallets or cases</strong>, never tap unknown public NFC tags, and apply OS radio-stack security patches promptly.</p>',
          ru: '<p>Беспроводные угрозы не ограничиваются Wi-Fi. Смартфоны и банковские карты оснащены модулями ближнего радиуса, которые атакуют в ТЦ, метро, аэропортах и на конференциях (лекция 6, слайды 4–9):</p>' +
            '<ul>' +
            '<li><strong>Bluejacking:</strong> отправка навязчивых сообщений или фишинговых визиток по Bluetooth на видимые устройства поблизости.</li>' +
            '<li><strong>Bluesnarfing:</strong> несанкционированная кража контактов, календаря, переписки и файлов через уязвимый Bluetooth.</li>' +
            '<li><strong>BlueBugging:</strong> скрытый удалённый контроль над смартфоном через Bluetooth — злоумышленник может <strong>читать SMS, прослушивать звонки, скачивать файлы и устанавливать вредоносное ПО</strong>.</li>' +
            '<li><strong>BlueBorne:</strong> критическая атака «по воздуху», которая распространяется <strong>без сопряжения (pairing) и без действий пользователя</strong> — достаточно лишь того, что <strong>Bluetooth включён</strong>.</li>' +
            '<li><strong>NFC / RFID скимминг и поддельные метки:</strong> бесконтактная оплата (Apple Pay, Google Pay, карты) и пропуска работают на расстоянии <strong>нескольких сантиметров</strong>. В давке возможны считывание/подмена сигнала или наклеивание <strong>поддельных NFC-меток</strong> поверх легитимных объявлений для перенаправления на фишинг.</li>' +
            '</ul>' +
            '<p><strong>Защита:</strong> выключать Bluetooth и NFC, когда они не используются; скрывать видимость и имя устройства; отклонять чужие запросы сопряжения; использовать <strong>экранирующие RFID/NFC-чехлы</strong>; не сканировать незнакомые NFC-метки и своевременно обновлять ОС.</p>',
          table: {
            captionEn: 'Bluetooth & NFC Short-Range Wireless Attacks',
            captionRu: 'Классификация атак через Bluetooth и NFC/RFID',
            headersEn: ['Attack', 'Prerequisites', 'Attacker Capability', 'Primary Defense'],
            headersRu: ['Атака', 'Необходимое условие', 'Возможности атакующего', 'Основная защита'],
            rows: [
              ['Bluejacking', 'Bluetooth discoverable nearby', 'Sends unsolicited messages/prompts', 'Set Bluetooth non-discoverable / off'],
              ['Bluesnarfing', 'Vulnerable Bluetooth stack nearby', 'Steals contacts, calendar & files', 'Patch OS; disable BT when unused'],
              ['BlueBugging', 'Vulnerable Bluetooth connection', 'Covert control: read SMS, tap calls, install malware', 'Disable BT when unused; reject pairing'],
              ['BlueBorne', 'Bluetooth merely turned ON (NO pairing!)', 'Zero-click RCE & worm propagation', 'OS/firmware patches; turn off BT'],
              ['NFC Skimming / Fake Tag', 'Few centimeters proximity or tag tap', 'Reads/spoofs contactless data or opens phishing URL', 'RFID-blocking case; disable NFC; avoid random tags']
            ]
          },
          trap: {
            en: 'Do not confuse SMiShing (SMS text phishing—the Cisco exam answer for fake insurance SMS links!) with Bluejacking/Bluesnarfing, and remember BlueBorne requires ZERO pairing—just Bluetooth left turned ON.',
            ru: 'Не путайте SMiShing (фишинг через SMS — верный ответ в тесте про поддельные ссылки на страховку в SMS) с атаками Bluetooth, и помните: BlueBorne не требует сопряжения — достаточно включённого Bluetooth.'
          },
          hook: {
            en: 'Bluejacking = spam; Bluesnarfing = snarf/steal data; BlueBugging = bugging/taking over the phone (calls/SMS/malware); BlueBorne = airborne with NO pairing.',
            ru: 'Bluejacking = спам; Bluesnarfing = кража данных; BlueBugging = «жучок» и полный контроль (звонки, SMS, вирусы); BlueBorne = заражение без сопряжения.'
          }
        },
        {
          id: 'm05-9',
          num: '5.9',
          titleEn: 'Mobile Device Security: Untrusted Wi-Fi/Charging MitM, Fake Certificates, Deeplinks & Forensics (L06)',
          titleRu: 'Безопасность мобильных устройств: MitM через Wi-Fi/зарядку, поддельные сертификаты, deeplinks и криминалистика (L06)',
          en: '<p>Mobile security revolves around three weak links (Logic Map &amp; L6): <strong>the app</strong>, <strong>the communication channel</strong>, and <strong>the backend server</strong> (note: mobile servers are generally <em>less susceptible to business-logic bugs</em> than web applications, whereas client apps and wireless channels carry intense exposure).</p>' +
            '<ul>' +
            '<li><strong>Untrusted Wi-Fi &amp; Public Charging MitM:</strong> Connecting to untrusted public Wi-Fi or plugging into compromised public USB charging kiosks ("juice jacking") enables attackers to <strong>intercept your data</strong>. When an attacker controls the communication channel, their goal is to <strong>steal login credentials and sensitive data</strong>.</li>' +
            '<li><strong>How Mobile MitM Works (Fake Certificate Trap):</strong> To decrypt HTTPS traffic on a smartphone, an Evil Twin or rogue hotspot tricks the user into <strong>installing a fake root CA certificate</strong> ("Install network profile to access free Wi-Fi"). Once trusted, the attacker silently decrypts TLS sessions.</li>' +
            '<li><strong>Deeplink Exploits:</strong> Mobile apps register custom URL schemes (deeplinks) so web links open specific app screens. Attackers exploit deeplinks by targeting <strong>bugs in the code that processes deeplinks</strong> (improper URI validation).</li>' +
            '<li><strong>Malicious Apps &amp; 2025–2026 Mobile Threat Landscape (L6):</strong> Malicious apps are <em>rare in official stores, though still possible</em> (Google Play blocked <strong>1.75M malicious apps</strong> and 80,000+ developer accounts in 2025), and also arrive via phishing links, USB sideloading (<code>.apk</code>), or hijacked auto-updates. Real 2025–2026 threats include <strong>Pegasus zero-click</strong> spyware patched in <strong>iOS 18.4.1</strong> (Serbia), <strong>Mamont &amp; Creduz</strong> Android banking trojans (+271% banking trojan packages), and <strong>Triada / Keenadu</strong> factory-firmware backdoors pre-installed in budget Android devices.</li>' +
            '<li><strong>Best Practices &amp; Mobile Forensics (L6):</strong> The #1 practice for <strong>developers</strong> is <strong>SDL (Secure Development Lifecycle) + regular security testing</strong>; the #1 practice for <strong>users</strong> is <strong>updating OS and apps</strong> to patch known vulnerabilities. Enterprises enforce <strong>MDM</strong> (Mobile Device Management—to push security policies, configurations, and remote wipe). Investigators use <strong>Logical extraction</strong> (active files via OS APIs) vs. <strong>Physical extraction</strong> (bit-for-bit flash dump recovering deleted artifacts) with tools like <strong>MobSF, Cellebrite, Frida, and Drozer</strong>.</li>' +
            '</ul>',
          ru: '<p>Мобильная безопасность опирается на три звена (Logic Map и лекция 6): <strong>приложение</strong>, <strong>канал связи</strong> и <strong>сервер</strong> (мобильные серверы в среднем <em>менее подвержены ошибкам бизнес-логики</em>, чем веб-приложения, тогда как каналы и клиентский код крайне уязвимы).</p>' +
            '<ul>' +
            '<li><strong>Публичный Wi-Fi и зарядные станции:</strong> подключение к недоверенному Wi-Fi или публичному USB-порту позволяет <strong>перехватывать данные пользователя</strong>; контролируя канал, атакующий стремится <strong>украсть логины, пароли и данные</strong>.</li>' +
            '<li><strong>Механизм мобильного MitM (поддельный сертификат):</strong> чтобы расшифровать HTTPS на телефоне, злоумышленник обманом заставляет пользователя <strong>установить поддельный корневой сертификат (fake certificate)</strong> под предлогом входа в бесплатный Wi-Fi.</li>' +
            '<li><strong>Эксплойты Deeplink:</strong> диплинки открывают нужный экран приложения по ссылке; их эксплуатация основана на <strong>ошибках в коде, обрабатывающем deeplink</strong>.</li>' +
            '<li><strong>Вредоносные приложения (лекция 6, 2025–2026):</strong> в официальных магазинах встречаются редко, но бывают (в 2025 г. Google Play заблокировал <strong>1,75 млн</strong> вредоносов и 80 000+ аккаунтов разработчиков), а также попадают через ссылки, USB (sideloading <code>.apk</code>) и автообновления. Актуальные кейсы: zero-click <strong>Pegasus на iOS 18.4.1</strong>, банковские трояны <strong>Mamont и Creduz</strong> (+271% пакетов в 2025 г.) и заводские бэкдоры в прошивке <strong>Triada / Keenadu</strong>.</li>' +
            '<li><strong>Защита и мобильная криминалистика:</strong> практика №1 для <strong>разработчика</strong> — <strong>SDL и регулярное тестирование безопасности</strong>; для <strong>пользователя</strong> — <strong>обновление ОС и приложений</strong>. В компаниях используется <strong>MDM</strong> (применение политик, настроек и удалённое стирание). При расследовании различают <strong>логическое извлечение</strong> (активные файлы через API ОС) и <strong>физическое извлечение</strong> (побитовый дамп флеш-памяти с удалёнными данными) с помощью <strong>MobSF, Cellebrite, Frida и Drozer</strong>.</li>' +
            '</ul>',
          table: {
            captionEn: 'Mobile Weak Links, Threats & Forensic/Security Tools (L06 & Logic Map)',
            captionRu: 'Слабые звенья мобильной безопасности и инструменты (L06 и Logic Map)',
            headersEn: ['Mobile Aspect', 'Exam / Lecture Fact', 'Key Defense / Tool'],
            headersRu: ['Аспект мобильной ИБ', 'Факт из лекции / экзамена', 'Защита / инструмент'],
            rows: [
              ['Public Wi-Fi / USB Charging', 'May intercept your data; channel control steals logins/data', 'VPN, own power adapter/data blocker, disable auto-join'],
              ['Mobile MitM Mechanism', 'Tricks user into installing a fake certificate', 'Never install unknown root CA profiles; certificate pinning'],
              ['Deeplink Vulnerability', 'Bugs in code that processes deeplinks', 'Strict URI validation & SDL code testing'],
              ['Android vs. iOS (L6)', 'Android AOSP (sideloading, OEM patch lag) vs iOS (sandbox, jailbreak risk)', 'MDM, Google Play Protect AI, timely OS updates'],
              ['Mobile Forensics & AppSec', 'Logical vs Physical (bit-for-bit deleted data) extraction + chain of custody', 'MobSF, Cellebrite, Frida, Drozer']
            ]
          },
          trap: {
            en: 'Logic Map Quick Checks: (1) Mobile MitM works by tricking the user into installing a FAKE CERTIFICATE. (2) Deeplinks are exploited via BUGS IN CODE THAT PROCESSES DEEPLINKS. (3) Developer #1 practice = SDL + regular security testing; User #1 practice = update OS & apps. (4) Purpose of MDM = implement security policies, settings, and software configs on mobile devices.',
            ru: 'Проверьте ключевые формулировки Logic Map: (1) мобильный MitM работает через установку ПОДДЕЛЬНОГО СЕРТИФИКАТА; (2) deeplink эксплуатируют через ОШИБКИ В КОДЕ ОБРАБОТКИ; (3) для разработчика №1 — SDL + регулярные тесты, для пользователя №1 — обновления; (4) задача MDM — применение политик, настроек и конфигураций ПО на мобильных устройствах.'
          },
          hook: {
            en: 'Mobile 3 Weak Links: App (deeplink bugs, SDL), Channel (Wi-Fi/charging MitM + fake certificate), Server (fewer business-logic bugs than web).',
            ru: 'Три звена мобильной безопасности: Приложение (ошибки deeplink, SDL), Канал (Wi-Fi/зарядка + фейковый сертификат), Сервер (меньше ошибок бизнес-логики, чем в вебе).'
          }
        }
      ],
      quiz: [
        {
          qEn: 'Why is Wi-Fi compared to an Ethernet hub, which collision-handling protocol does 802.11 use, and what is the main principle of securing Wi-Fi?',
          qRu: 'Почему Wi-Fi сравнивают с Ethernet-концентратором (hub), какой протокол предотвращения коллизий он использует и каков главный принцип защиты Wi-Fi?',
          aEn: 'Wi-Fi broadcasts frames over open radio waves to everyone nearby just like a hub, meaning attackers do not need physical building entry to eavesdrop. Because wireless transmitters cannot hear collisions while sending, 802.11 uses CSMA/CA (RTS/CTS/ACK) rather than CSMA/CD. The main principle of securing Wi-Fi is to make attacks less profitable and completely block unauthorized access.',
          aRu: 'Wi-Fi вещает в открытом радиоэфире всем вокруг, как hub, поэтому атакующему не нужно входить в здание. Поскольку передатчик не слышит коллизий во время передачи, 802.11 использует CSMA/CA (RTS/CTS/ACK) вместо CSMA/CD. Главный принцип защиты Wi-Fi — сделать атаки невыгодными и полностью заблокировать несанкционированный доступ.'
        },
        {
          qEn: 'Distinguish SSID, BSSID, and ESS, and explain why disabling SSID broadcasting does not hide a network.',
          qRu: 'Различите SSID, BSSID и ESS и объясните, почему отключение рассылки SSID не скрывает сеть.',
          aEn: 'SSID is the human-readable network name (broadcast in passive mode beacons), BSSID is a single AP’s unique MAC address, and ESS is a multi-AP roaming set sharing one SSID. Disabling SSID broadcast only forces clients to enter the SSID manually; the AP still constantly broadcasts its BSSID and scanners like airodump-ng capture the SSID from client probe frames in seconds.',
          aRu: 'SSID — имя сети (рассылается в пассивном режиме через маячки), BSSID — уникальный MAC-адрес конкретной точки доступа, ESS — группа точек с общим SSID для роуминга. Скрытие SSID лишь заставляет клиентов вводить имя вручную, но BSSID продолжает вещаться, а сканеры вроде airodump-ng находят сеть за секунды.'
        },
        {
          qEn: 'Trace the Wi-Fi security evolution from WEP to Wi-Fi 7, including which standard mandated AES/CCM and what IETF RFC 8110 defines.',
          qRu: 'Проследите эволюцию стандартов Wi-Fi от WEP до Wi-Fi 7: какой стандарт сделал AES/CCM обязательными и что определяет IETF RFC 8110?',
          aEn: 'WEP (1999, static RC4) -> WPA (2003, TKIP) -> WPA2 (2004 / 802.11i, mandated AES + CCM, offering PSK or Enterprise/RADIUS) -> WPA3 (2018, SAE against offline cracking) -> Enhanced Open / OWE (defined in IETF RFC 8110 for encrypting passwordless public/guest Wi-Fi) -> Wi-Fi 7 (mandates WPA3 on 6 GHz). Note: WPA2, WPA, and 802.11i can all use AES.',
          aRu: 'WEP (1999, RC4) -> WPA (2003, TKIP) -> WPA2 (2004 / 802.11i, обязательные AES и CCM; режимы PSK и Enterprise с RADIUS) -> WPA3 (2018, протокол SAE) -> Enhanced Open / OWE (описан в IETF RFC 8110 для шифрования публичных сетей без пароля) -> Wi-Fi 7 (обязательный WPA3 на 6 ГГц).'
        },
        {
          qEn: 'Why did changing the Wi-Fi password fail to stop KRACK (2017), and what are the 2025 WPA3 vulnerabilities?',
          qRu: 'Почему смена пароля не спасала от атаки KRACK (2017) и какие угрозы для WPA3 появились в 2025 году?',
          aEn: 'KRACK exploited a flaw in the WPA2 4-way handshake (forcing key reinstallation and nonce reuse), not the password itself—so only device firmware/OS patches fixed it. In 2025, researchers demonstrated WPA3 downgrade attacks (forcing fallback to WPA2) and WPA3 mesh implementation flaws.',
          aRu: 'KRACK атаковала сам протокол 4-стороннего рукопожатия WPA2 (переустановка ключа), а не пароль — помогали только обновления прошивок/ОС. В 2025 г. появились атаки даунгрейда WPA3 на WPA2 и уязвимости в mesh-сетях WPA3.'
        },
        {
          qEn: 'Explain RF perimeter confinement (3 weak APs vs. 1 strong circular AP) and define Client Steering, Auto-Healing, and Auto-Scaling.',
          qRu: 'Объясните принцип ограничения радиопериметра (3 слабые AP против 1 мощной) и различите Client Steering, Auto-Healing и Auto-Scaling.',
          aEn: 'One central high-power AP leaks circular RF signal past exterior walls into streets/parking lots; deploying multiple (e.g., 3) reduced-power APs confines RF inside the building. Client Steering moves devices to 5 GHz; Auto-Healing adjusts AP transmit power to optimize coverage; Auto-Scaling has neighboring APs boost signal to cover white spots.',
          aRu: 'Одна мощная AP излучает сигнал далеко за пределы стен на улицу и парковку; несколько маломощных точек (например, 3) удерживают покрытие строго внутри здания. Client Steering переводит устройства на 5 ГГц; Auto-Healing подстраивает мощность AP; Auto-Scaling заставляет соседние AP усиливать сигнал для закрытия «белых пятен».'
        },
        {
          qEn: 'Compare Bluejacking, Bluesnarfing, BlueBugging, and BlueBorne, and explain how NFC/RFID threats occur.',
          qRu: 'Сравните Bluejacking, Bluesnarfing, BlueBugging и BlueBorne, а также опишите угрозы для NFC/RFID.',
          aEn: 'Bluejacking sends unsolicited messages; Bluesnarfing steals data/contacts; BlueBugging gains covert control (read SMS, listen to calls, steal files, install malware); BlueBorne spreads without any pairing as long as Bluetooth is ON. NFC/RFID attacks occur within a few centimeters in crowds (skimming/cloning contactless payment or access cards) or via counterfeit public NFC tags.',
          aRu: 'Bluejacking рассылает навязчивые сообщения; Bluesnarfing крадёт контакты/данные; BlueBugging даёт скрытый контроль (чтение SMS, прослушка звонков, установка вирусов); BlueBorne атакует без сопряжения при просто включённом Bluetooth. NFC/RFID-атаки происходят на расстоянии нескольких сантиметров в толпе (скимминг) или через поддельные публичные NFC-метки.'
        },
        {
          qEn: 'How do attackers execute a mobile MitM attack on public Wi-Fi/charging stations, and what causes mobile deeplink exploits?',
          qRu: 'Как злоумышленники проводят мобильную атаку MitM в публичном Wi-Fi или через зарядку и в чём причина эксплойтов deeplink?',
          aEn: 'Attackers intercept traffic on untrusted Wi-Fi or charging stations and trick users into installing a fake root certificate, allowing TLS decryption and credential theft. Deeplink exploits stem from bugs in the app code that processes deeplinks. Developers defend via SDL + regular testing; users defend by updating OS/apps and using VPN.',
          aRu: 'В недоверенном Wi-Fi или публичной зарядке атакующий перехватывает трафик и обманом заставляет установить поддельный сертификат для расшифровки HTTPS и кражи логинов. Эксплойты deeplink возникают из-за ошибок в коде обработки диплинков. Главная защита: SDL и тесты для разработчиков, обновления ОС/приложений и VPN для пользователей.'
        }
      ]
    },

    // =========================================================================
    // M06: Network Security Infrastructure
    // =========================================================================
    {
      id: 'm06',
      part: 'part1',
      code: 'M06',
      lectures: ['L05'],
      titleEn: 'Network Security Infrastructure',
      titleRu: 'Инфраструктура сетевой безопасности',
      summaryEn: 'Comprehensive network defense and administration infrastructure: perimeter firewalls (stateless, stateful, application gateway, NGFW, distributed, Cisco ZPF & ACLs), DMZ & screened subnets vs. Zero Trust, IDS vs. IPS (HIPS/NIPS, atomic/composite signatures, anomaly baselines), Forward Proxy vs. Reverse Proxy, VPNs & HMAC tunneling, SIEM/Syslog & consistent NTP time synchronization, NAC (802.1X) & Whitelist vs. Blacklist, Network Management Platforms (NMP 3 categories, holistic business-process shift, 3-tier vs. manager-agent), ISO FCAPS & SNMP v1/v2c/v3, CIS Control 7, Netwrix 5-step methodology, automated TCP RESET, monthly audits, Network Admin vs. Network Engineer roles, and VLAN/SDN/RAID/Hot-Cold redundancy.',
      summaryRu: 'Полная архитектура сетевой защиты и администрирования: межсетевые экраны (stateless, stateful, шлюзы приложений, NGFW, распределённые, Cisco ZPF и ACL), DMZ и экранированные подсети против Zero Trust, IDS против IPS (HIPS/NIPS, атомарные/составные сигнатуры, аномалии), прямой и обратный прокси (Forward vs Reverse Proxy), VPN и туннелирование (HMAC), SIEM/Syslog и единый источник времени NTP, NAC (802.1X), белый и чёрный списки, платформы управления сетью (NMP: 3 категории, переход к целостному управлению бизнес-процессами, 3-уровневая архитектура против «менеджер-агент»), ISO FCAPS и SNMP v1/v2c/v3, CIS Control 7, 5-шаговая методология Netwrix, автоматический TCP RESET, ежемесячный аудит, роли сетевого администратора и сетевого инженера, а также VLAN, SDN, RAID и горячее/холодное резервирование.',
      tags: ['firewall', 'stateful', 'dmz', 'screened-subnet', 'zero-trust', 'ids-ips', 'forward-reverse-proxy', 'vpn', 'siem', 'ntp', 'nac-8021x', 'whitelist', 'nmp', 'fcaps', 'snmpv3', 'cis-control-7', 'netwrix', 'tcp-reset', 'redundancy'],
      sections: [
        {
          id: 'm06-1',
          num: '6.1',
          titleEn: 'Perimeter Architecture: DMZ, Screened Subnets & Transition to Zero Trust',
          titleRu: 'Периметр сети: DMZ, экранированные подсети и переход к модели Zero Trust',
          en: '<p>Every organization needs external visitors (customers, partners, email relays) to reach public-facing servers such as websites and mail gateways—without exposing internal employee workstations, HR systems, or financial databases. Placing public servers inside the internal LAN compromises the whole enterprise; placing them completely outside surrenders control.</p>' +
            '<p><strong>DMZ &amp; Screened Subnet Design:</strong> The architectural solution is a <strong>DMZ (Demilitarized Zone)</strong> or <strong>screened subnet</strong>—an isolated "entry hall" buffer zone between the untrusted internet and the trusted internal network. Visitors enter the entry hall to access the public web or DNS server, but cannot walk directly into the living room (the internal LAN). Firewalls typically implement perimeter zoning via three patterns: (1) a two-zone border (inside vs. outside), (2) a middle DMZ / screened subnet (either a single three-legged firewall or two firewalls sandwiching the DMZ for defense-in-depth), or (3) independent security zones per interface (the most flexible).</p>' +
            '<p><strong>Three Lines of Perimeter Defense (Final Prep):</strong> In classic defense-in-depth network design: <strong>Line 1 = Edge Router</strong> (basic border ACLs), <strong>Line 2 = Firewall</strong> (stateful/deep inspection &amp; DMZ enforcement), and <strong>Line 3 = Internal Router</strong> (internal subnet isolation).</p>' +
            '<p><strong>Transition to Zero Trust (Midterm Drill &amp; Cisco Bank):</strong> Traditional perimeter models treated everything inside the firewall as trusted (<em>trust / DMZ / untrust</em>). Modern cloud apps, remote VPNs, branch offices, and BYOD have dissolved that single boundary. Under <strong>Zero Trust</strong>: (1) <strong>internal systems inside the perimeter can no longer be considered trusted by default</strong>, and (2) <strong>a user must re-authenticate and be verified continuously even after passing initial access control</strong>.</p>',
          ru: '<p>Организации необходимо, чтобы внешние пользователи (клиенты, партнёры, почта) могли подключаться к публичным серверам (сайту, почтовому шлюзу), но при этом не получали доступа к внутренним ПК сотрудников и базам данных. Ставить веб-сервер во внутреннюю сеть смертельно опасно, а выносить наружу без экрана — потерять контроль.</p>' +
            '<p><strong>DMZ и экранированная подсеть (Screened Subnet):</strong> решение — <strong>демилитаризованная зона (DMZ)</strong>, или экранированная подсеть: изолированная «прихожая» между недоверенным интернетом и внутренней сетью. Гости заходят в прихожую к веб-серверу, но дверь в гостиную (внутреннюю LAN) для них закрыта. Зонирование строится в трёх вариантах: (1) две зоны (внутри/снаружи), (2) промежуточная DMZ / экранированная подсеть (через один трёхпортовый файрвол или два файрвола вокруг DMZ), (3) отдельная зона на каждом интерфейсе (самый гибкий вариант).</p>' +
            '<p><strong>Три линии эшелонированной сетевой защиты (из теста Cisco):</strong> <strong>1-я линия — пограничный маршрутизатор (edge router)</strong> → <strong>2-я линия — межсетевой экран (firewall)</strong> → <strong>3-я линия — внутренний маршрутизатор (internal router)</strong>.</p>' +
            '<p><strong>Переход к модели Zero Trust (нулевое доверие):</strong> классический периметр (<em>trust / DMZ / untrust</em>) устарел из-за облаков, удалённой работы (VPN), филиалов и BYOD. Концепция <strong>Zero Trust</strong> устанавливает два правила: (1) <strong>внутренним системам внутри периметра больше нельзя доверять по умолчанию</strong>; (2) <strong>пользователь обязан проходить повторную аутентификацию, даже если уже прошёл первичный контроль доступа</strong>.</p>',
          table: {
            captionEn: 'Perimeter Zoning & Defense-in-Depth Layers',
            captionRu: 'Зоны периметра и эшелоны сетевой защиты',
            headersEn: ['Zone / Layer', 'Trust Level & Hosted Assets', 'Allowed Traffic Rule'],
            headersRu: ['Зона / эшелон', 'Уровень доверия и ресурсы', 'Правило прохождения трафика'],
            rows: [
              ['Outside (Untrusted)', 'Public internet, external attackers', 'Blocked by default; only specific DMZ ports permitted inbound'],
              ['DMZ / Screened Subnet', 'Public web, mail, DNS, reverse proxy servers', 'Reachable from internet; strict firewall blocks DMZ -> Internal initiation'],
              ['Inside (Trusted / Zero Trust)', 'Internal workstations, HR, DBs, AD', 'Zero Trust: micro-segmented; requires re-authentication & least privilege'],
              ['3 Lines (Defense-in-Depth)', '1st: Edge Router -> 2nd: Firewall -> 3rd: Internal Router', 'Layered filtering so no single failure exposes the core']
            ]
          },
          trap: {
            en: 'Cisco Exam Traps: (1) First line of defense = edge router; third line = internal router (second = firewall). (2) In Zero Trust, internal systems inside the perimeter are NOT trusted, and users must re-authenticate even after passing initial access control.',
            ru: 'Ловушки теста Cisco: (1) 1-я линия обороны — пограничный маршрутизатор (edge router), 3-я — внутренний маршрутизатор (internal router); (2) в Zero Trust внутренним системам внутри периметра нельзя доверять, а пользователь должен переаутентифицироваться даже после прохождения контроля доступа.'
          },
          hook: {
            en: 'DMZ = house entry hall (guests take off shoes there, never entering the living room). Zero Trust = even guests inside the hallway show ID at every room door.',
            ru: 'DMZ = прихожая дома (гости не проходят в гостиную). Zero Trust = даже внутри дома предъявляй пропуск перед каждой комнатой.'
          }
        },
        {
          id: 'm06-2',
          num: '6.2',
          titleEn: 'Firewalls (Stateless, Stateful, Application Gateway, NGFW, Distributed) & Cisco ZPF/ACLs',
          titleRu: 'Межсетевые экраны (Stateless, Stateful, Application Gateway, NGFW) и Cisco ZPF / ACL',
          en: '<p>A <strong>firewall</strong> is a network security system that <strong>enforces an access control policy between internal corporate networks and external networks</strong> (Logic Map: its ONE job is to filter inbound/outbound traffic by predefined rules—never claiming to "completely prevent all attacks" or "encrypt traffic"). Four generations exist:</p>' +
            '<ul>' +
            '<li><strong>Stateless Firewall (Packet Filtering / ACLs):</strong> Examines each packet <strong>individually</strong> using static Layer 3/4 rules (source/destination IP, protocol, ports). Very fast, but blind to connection state and vulnerable to header spoofing.</li>' +
            '<li><strong>Stateful Firewall:</strong> Maintains a dynamic state table tracking active connections. It <strong>prevents spoofing by determining whether inbound packets belong to an existing established connection</strong> (dropping unsolicited replies), while stateless firewalls simply follow pre-configured rule sets.</li>' +
            '<li><strong>Application Gateway Firewall (Proxy Firewall):</strong> Inspects Layer 7 protocols and <strong>connects to remote servers on behalf of internal clients via a proxy server</strong>, breaking direct end-to-end exposure and logging full application requests.</li>' +
            '<li><strong>Next-Generation Firewall (NGFW) &amp; Distributed Firewalls:</strong> NGFWs add deep application awareness, IPS, identity integration, and malware inspection. <strong>Distributed firewalls</strong> combine <strong>host-based firewalls with centralized management</strong> across endpoints.</li>' +
            '</ul>' +
            '<p><strong>Cisco IOS Zone-Based Policy Firewall (ZPF) &amp; ACL Essentials:</strong></p>' +
            '<ul>' +
            '<li><strong>ZPF 4-Step Configuration Order:</strong> (1) Create zones → (2) Create policies → (3) Apply policies to zone-pairs → (4) Assign interfaces to zones.</li>' +
            '<li><strong>ZPF Actions &amp; Defaults:</strong> <code>inspect</code> performs stateful inspection (tracking sessions for return traffic); <code>pass</code> forwards traffic statelessly in <strong>only one direction</strong>; <code>drop</code> blocks traffic. Traffic between two interfaces in the <strong>same zone passes freely</strong> without policy; in the <strong><code>self</code> zone</strong> (router as source or destination), <strong>all traffic is permitted</strong> by default; and <strong><code>class class-default</code></strong> drops all traffic not belonging to any specified class.</li>' +
            '<li><strong>ACL Rules &amp; Placement:</strong> Evaluated top-down until first match, ending with implicit deny. Over-relying on ACLs creates risk because <strong>attackers can probe which IPs, protocols, and ports are allowed</strong>. To insert a specific host deny above an existing subnet permit (e.g., <code>172.16.0.0</code>), manually assign a lower sequence number (e.g., <strong>sequence number 5</strong>). Apply an <strong>outbound ACL</strong> when filtering traffic arriving from multiple inbound interfaces in one place. On an outside border ACL, <strong>block inbound ICMP <code>echo</code></strong> but <strong>permit inbound ICMP <code>echo-reply</code></strong> (troubleshooting) and <strong><code>source quench</code></strong> (both in/out per Cisco bank).</li>' +
            '</ul>',
          ru: '<p><strong>Межсетевой экран (Firewall)</strong> — это система, <strong>применяющая политику контроля доступа между внутренней корпоративной сетью и внешними сетями</strong> (в тестах его главная функция — фильтрация входящего и исходящего трафика по правилам, но он не шифрует данные и не даёт 100% гарантии). Выделяют 4 поколения:</p>' +
            '<ul>' +
            '<li><strong>Stateless (пакетный фильтр / ACL):</strong> проверяет <strong>каждый пакет отдельно</strong> по статическим правилам L3/L4 — высокая скорость, но нет памяти о сессиях.</li>' +
            '<li><strong>Stateful (с отслеживанием состояния):</strong> отслеживает таблицу соединений и <strong>предотвращает спуфинг, проверяя, принадлежит ли пакет уже существующему соединению</strong>, тогда как stateless просто следует заданному списку правил.</li>' +
            '<li><strong>Шлюз уровня приложений (Application Gateway):</strong> подключается к удалённым серверам <strong>от имени клиентов через прокси-сервер</strong>, глубоко проверяя уровень L7.</li>' +
            '<li><strong>NGFW и распределённые экраны:</strong> NGFW объединяет stateful-фильтрацию, контроль приложений, IPS, антивирус и учёт пользователей; <strong>распределённые файрволы</strong> сочетают <strong>хостовые файрволы с централизованным управлением</strong>.</li>' +
            '</ul>' +
            '<p><strong>Cisco IOS Zone-Based Policy Firewall (ZPF) и правила ACL:</strong></p>' +
            '<ul>' +
            '<li><strong>Порядок настройки ZPF:</strong> (1) создать зоны → (2) создать политики → (3) применить политики к парам зон → (4) назначить интерфейсы зонам.</li>' +
            '<li><strong>Действия и правила ZPF:</strong> <code>inspect</code> (проверка с состоянием), <code>pass</code> (пересылка <strong>только в одном направлении</strong> без состояния), <code>drop</code> (сброс). Трафик между интерфейсами одной зоны идёт свободно; в зоне <strong><code>self</code></strong> (источник или получатель — сам роутер) <strong>разрешён весь трафик</strong>; сегмент <strong><code>class class-default</code></strong> отбрасывает весь несовпавший трафик.</li>' +
            '<li><strong>ACL:</strong> обрабатываются сверху вниз до первого совпадения с неявным отказом в конце. Излишняя ставка на ACL опасна тем, что <strong>атакующие могут вычислить разрешённые IP, протоколы и порты</strong>. Для вставки блокировки перед разрешающей строкой укажите меньший порядковый номер (например, <strong>sequence 5</strong>). Исходящий ACL удобен при фильтрации потоков с нескольких входных интерфейсов. На внешнем интерфейсе блокируют входящий ICMP <code>echo</code>, но разрешают <code>echo-reply</code> (для диагностики) и <code>source quench</code>.</li>' +
            '</ul>',
          table: {
            captionEn: 'Firewall Types & Cisco ZPF Actions Comparison',
            captionRu: 'Сравнение типов файрволов и действий Cisco ZPF',
            headersEn: ['Technology / Action', 'Inspection & State', 'Key Exam Fact / Behavior'],
            headersRu: ['Технология / действие', 'Глубина и состояние', 'Ключевой факт для экзамена'],
            rows: [
              ['Stateless Firewall', 'L3/L4 headers per packet (no state)', 'Follows pre-configured rules without connection awareness'],
              ['Stateful Firewall', 'L3/L4 + connection state table', 'Prevents spoofing by checking existing connections'],
              ['Application Gateway', 'L7 payload via proxy server', 'Connects to remote servers on behalf of clients'],
              ['Distributed Firewall', 'Host-based + central console', 'Combines host firewalls with centralized management'],
              ['ZPF: inspect / pass', 'inspect = stateful; pass = stateless', 'pass works in ONLY ONE direction; same-zone passes freely'],
              ['ZPF: self & class-default', 'Router zone / fallback class', 'self permits all router traffic; class-default drops unmatched traffic']
            ]
          },
          code: {
            label: 'Cisco IOS ZPF 4-Step Workflow & ACL Sequence Insertion',
            content:
              '! 1. Create zones -> 2. Create policies -> 3. Apply policies (zone-pair) -> 4. Assign interfaces\n' +
              'zone security INSIDE\n' +
              'zone security OUTSIDE\n' +
              'policy-map type inspect IN-TO-OUT\n' +
              ' class type inspect ALLOWED-WEB\n' +
              '  inspect\n' +
              ' class class-default\n' +
              '  drop\n' +
              'zone-pair security ZP-IN-OUT source INSIDE destination OUTSIDE\n' +
              ' service-policy type inspect IN-TO-OUT\n\n' +
              '! Insert specific deny BEFORE existing permit 172.16.0.0 at sequence 10:\n' +
              'ip access-list standard 1\n' +
              ' 5 deny host 172.16.0.1'
          },
          trap: {
            en: 'Exam Traps: (1) Stateful vs Stateless: choose BOTH "examines each packet individually vs observes connection state" AND "prevents spoofing by checking existing connection". (2) ZPF: pass = ONE direction only; same zone = passes freely; self zone = all traffic permitted; class class-default = drops non-matching traffic.',
            ru: 'Ловушки теста: (1) отличия stateful от stateless — проверка каждого пакета отдельно против отслеживания состояния И защита от спуфинга проверкой существующего соединения; (2) в ZPF pass работает в одном направлении, в одной зоне трафик идёт свободно, self разрешает весь трафик роутера, class-default всё сбрасывает.'
          },
          hook: {
            en: 'Stateless = checks ticket on every step without memory; Stateful = remembers you entered the room; ZPF order = Zones -> Policies -> Pair -> Interfaces (Z-P-P-I).',
            ru: 'Stateless = смотрит билет на каждом шаге без памяти; Stateful = помнит открытую сессию; порядок ZPF = Зоны -> Политики -> Пары -> Интерфейсы.'
          }
        },
        {
          id: 'm06-3',
          num: '6.3',
          titleEn: 'Forward Proxy vs. Reverse Proxy & VPN Tunneling (IPsec / HMAC & TLS)',
          titleRu: 'Прямой и обратный прокси (Forward vs Reverse Proxy) и VPN-туннелирование',
          en: '<p>Proxies and VPNs both sit in the communication path, yet serve completely different architectural purposes—a frequent target of "swapped tool" exam traps:</p>' +
            '<ul>' +
            '<li><strong>Forward Proxy (Client-Side Outbound Gatekeeper):</strong> Sits in front of internal users and mediates their <strong>outgoing</strong> requests to the internet. Its primary security purpose (Logic Map) is <strong>centralized control and monitoring of outgoing traffic</strong>—enforcing URL/content filtering, hiding internal workstation IPs, caching, and generating <strong>proxy logs</strong> that reveal whether web packets were responses to legitimate requests or part of an exploit. <em>Remember: a proxy does NOT encrypt all traffic by itself (that is VPN), nor does it translate routing NAT pools like a router.</em></li>' +
            '<li><strong>Reverse Proxy (Server-Side Inbound Shield):</strong> Sits in front of backend web/API servers (typically in the DMZ) and intercepts <strong>incoming</strong> client connections on behalf of the servers. It hides real backend server IPs, terminates TLS/HTTPS (offloading the ~15× TLS CPU cost), balances load across backend nodes, caches static assets, and integrates WAF rules.</li>' +
            '<li><strong>VPN (Virtual Private Network) &amp; Tunneling:</strong> Creates an <strong>encrypted tunnel over a public/untrusted network</strong> (essential for employees working from home two days a week or connecting over cafe Wi-Fi). Crucially, a VPN guarantees data confidentiality in transit—making data unreadable if intercepted—<strong>without eliminating the need for firewalls</strong>.</li>' +
            '<li><strong>IPsec &amp; HMAC Integrity:</strong> In enterprise IPsec VPNs, encryption (AES) ensures confidentiality, while <strong>HMAC (Hashed Message Authentication Code)</strong> uses a shared secret key to <strong>authenticate the origin of every packet and provide data integrity checking</strong>.</li>' +
            '</ul>',
          ru: '<p>Прокси-серверы и VPN работают как посредники в передаче трафика, но решают совершенно разные задачи (экзамен любит путать их функции):</p>' +
            '<ul>' +
            '<li><strong>Прямой прокси (Forward Proxy):</strong> стоит перед внутренними пользователями и обслуживает их <strong>исходящие</strong> запросы в интернет. Главная цель (Logic Map) — <strong>централизованный контроль и мониторинг исходящего трафика</strong>: фильтрация сайтов, скрытие внутренних адресов и ведение <strong>логов прокси (proxy logs)</strong>, по которым аналитик определяет, был ли пакет ответом на легитимный запрос или частью эксплойта. <em>Важно: сам по себе прокси не шифрует весь трафик (это делает VPN) и не ускоряет сеть ради скорости.</em></li>' +
            '<li><strong>Обратный прокси (Reverse Proxy):</strong> стоит перед серверами организации (обычно в DMZ) и принимает <strong>входящие</strong> подключения клиентов от имени серверов. Скрывает реальные IP серверов, берёт на себя расшифровку TLS/HTTPS (разгружая серверы), балансирует нагрузку и совмещается с WAF.</li>' +
            '<li><strong>VPN и туннелирование:</strong> строит <strong>зашифрованный туннель поверх открытой сети</strong> (для удалённой работы из дома 2 дня в неделю или защиты в публичном Wi-Fi). VPN делает перехваченные данные нечитаемыми, но <strong>не отменяет необходимости в межсетевых экранах</strong>.</li>' +
            '<li><strong>IPsec и HMAC:</strong> в корпоративных VPN на базе IPsec шифрование (AES) даёт конфиденциальность, а <strong>HMAC</strong> подтверждает <strong>подлинность источника каждого пакета и целостность данных</strong>.</li>' +
            '</ul>',
          table: {
            captionEn: 'Forward Proxy vs. Reverse Proxy vs. VPN vs. NAT',
            captionRu: 'Сравнение Forward Proxy, Reverse Proxy, VPN и NAT',
            headersEn: ['Technology', 'Position & Direction', 'Primary Security Job (Exam)', 'Common Exam Trap (NOT Its Job)'],
            headersRu: ['Технология', 'Позиция и направление', 'Главная задача на экзамене', 'Типовая ловушка (НЕ её задача)'],
            rows: [
              ['Forward Proxy', 'Front of internal clients (outbound)', 'Centralized control & monitoring of outgoing traffic + proxy logs', 'Does NOT encrypt all traffic or replace VPN/NAT'],
              ['Reverse Proxy', 'Front of DMZ/backend servers (inbound)', 'Protects/hides backend servers, TLS offload, load balancing, WAF', 'Not for monitoring employee outbound browsing'],
              ['VPN (IPsec / TLS)', 'Endpoint/gateway across public internet', 'Encrypted tunnel ensuring transit confidentiality (+ HMAC auth)', 'Does NOT eliminate the need for firewalls'],
              ['NAT', 'Border router/firewall translation', 'Fewer public IPs -> harder to identify specific internal targets', 'Does NOT encrypt traffic or beat VPN security']
            ]
          },
          trap: {
            en: 'Exam Traps: (1) Which logs tell a security analyst whether received web packets were in response to legitimate requests or part of an exploit? PROXY LOGS. (2) What does IPsec use to authenticate packet origin and verify integrity? HMAC. (3) Which technology protects employees working from home two days a week? VPN.',
            ru: 'Ловушки теста: (1) какие логи показывают, является ли ответ из веба результатом легитимного запроса или частью атаки? Логи прокси (proxy logs); (2) чем IPsec проверяет источник каждого пакета и целостность? HMAC; (3) что защищает сотрудников при удалёнке 2 дня в неделю? VPN.'
          },
          hook: {
            en: 'Forward Proxy = guards employees going OUT; Reverse Proxy = shields servers from traffic coming IN; VPN = armored tunnel across the public street.',
            ru: 'Forward Proxy = контролирует выход сотрудников НАРУЖУ; Reverse Proxy = прикрывает серверы СНАРУЖИ; VPN = бронированный туннель через общую дорогу.'
          }
        },
        {
          id: 'm06-4',
          num: '6.4',
          titleEn: 'IDS vs. IPS, HIPS vs. NIPS, Signatures (Atomic/Composite) & Alert Matrix',
          titleRu: 'IDS против IPS, HIPS против NIPS, сигнатуры (атомарные/составные) и матрица тревог',
          en: '<p><strong>IDS (Intrusion Detection System)</strong> and <strong>IPS (Intrusion Prevention System)</strong> are both deployed as <strong>sensors</strong> and share the use of <strong>signatures</strong> to detect malicious traffic—yet their placement creates a critical operational distinction:</p>' +
            '<ul>' +
            '<li><strong>IDS (Guard with a Camera — Passive):</strong> Placed <strong>out-of-band</strong> (watching a mirrored SPAN copy of traffic). It continuously monitors for suspicious behavior and raises alerts, but cannot block packets already in flight. <em>Benefit:</em> <strong>IDS technology has no impact on network performance</strong>—even if it crashes, traffic flows uninterrupted.</li>' +
            '<li><strong>IPS (Inline Gatekeeper — Active):</strong> Placed <strong>inline</strong> directly in the traffic path. It inspects and immediately drops/blocks malicious packets before they reach the target. <em>Risk:</em> <strong>IPS technology can impact network traffic</strong> (adding latency or causing an outage if overloaded).</li>' +
            '<li><strong>Signature Detection — Atomic vs. Composite:</strong> An <strong>atomic signature</strong> matches a single packet that looks suspicious on its own; a <strong>composite signature</strong> correlates multiple packets over time (like puzzle pieces forming a multi-step attack).</li>' +
            '<li><strong>Anomaly-Based Detection:</strong> Compares a host’s or network’s live behavior against an established <strong>baseline</strong> ("normal" profile built via server/network profiling) to flag previously unknown zero-day intrusions.</li>' +
            '<li><strong>HIPS vs. NIPS:</strong> <strong>HIPS</strong> (Host-based IPS) runs directly on the endpoint—seeing registry edits, unknown process launches, and memory overflows, but blind to neighboring machines. <strong>NIPS</strong> (Network-based IPS) watches wire traffic across subnets, but cannot see inside host OS internals. Deploying both provides layered visibility.</li>' +
            '<li><strong>Alert Classification Matrix:</strong> Analysts prefer <strong>True Positives</strong> (real incident detected) and <strong>True Negatives</strong> (normal traffic ignored). A <strong>False Positive</strong> alerts on benign activity (e.g., an admin downloading a valid internal file); a <strong>False Negative</strong> misses a real attack (the most dangerous error).</li>' +
            '</ul>',
          ru: '<p>И <strong>IDS</strong> (обнаружение вторжений), и <strong>IPS</strong> (предотвращение вторжений) разворачиваются как <strong>сенсоры</strong> и используют <strong>сигнатуры</strong> для поиска вредоносного трафика, но отличаются точкой включения и влиянием на сеть:</p>' +
            '<ul>' +
            '<li><strong>IDS (охранник с камерой — пассивная):</strong> ставится <strong>сбоку (out-of-band)</strong> на копии трафика. Непрерывно следит за подозрительным поведением и шлёт тревоги, но остановить пакет не успевает. <em>Плюс:</em> <strong>IDS никак не влияет на производительность сети</strong>.</li>' +
            '<li><strong>IPS (стоит в разрыве / inline — активная):</strong> весь трафик проходит сквозь неё, и вредоносные пакеты сбрасываются на лету. <em>Риск:</em> <strong>IPS может влиять на трафик и замедлять сеть</strong> при перегрузке или сбое.</li>' +
            '<li><strong>Сигнатуры — атомарные и составные:</strong> <strong>атомарная (atomic)</strong> выявляет один подозрительный пакет; <strong>составная (composite)</strong> анализирует цепочку из нескольких пакетов.</li>' +
            '<li><strong>Обнаружение аномалий (Anomaly-based):</strong> сравнивает поведение хоста с заранее построенной <strong>базовой линией (baseline)</strong>, чтобы ловить неизвестные атаки.</li>' +
            '<li><strong>HIPS и NIPS:</strong> <strong>HIPS</strong> на хосте видит изменения реестра, процессы и переполнения памяти, но не видит соседей; <strong>NIPS</strong> в сети видит общий трафик, но не процессы внутри ОС — поэтому их ставят вместе.</li>' +
            '<li><strong>Классификация срабатываний:</strong> аналитики предпочитают <strong>True Positive</strong> (реальная атака подтверждена) и <strong>True Negative</strong> (нормальный трафик не вызвал тревогу). <strong>False Positive</strong> — ложная тревога на обычный файл; <strong>False Negative</strong> — пропуск реальной атаки (хуже всего).</li>' +
            '</ul>',
          table: {
            captionEn: 'IDS vs. IPS & Security Alert Classification Matrix',
            captionRu: 'Сравнение IDS/IPS и матрица классификации срабатываний',
            headersEn: ['Concept', 'Comparison / Condition', 'Key Exam Answer'],
            headersRu: ['Понятие', 'Сравнение / условие', 'Ключевой ответ на экзамене'],
            rows: [
              ['IDS vs. IPS Shared Traits', 'Architecture & detection engine', 'Both deployed as sensors; both use signatures'],
              ['IDS vs. IPS Network Impact', 'Out-of-band vs. Inline', 'IDS has NO impact on network; IPS may impact traffic'],
              ['Anomaly-Based IDS', 'Baseline comparison', 'Compares host behavior to established baseline'],
              ['True Positive / True Negative', 'Accurate alerts / accurate silence', 'The TWO alert classifications analysts prefer'],
              ['False Positive', 'Valid internal download triggers NMS/IDS alert', 'False alarm on legitimate activity']
            ]
          },
          trap: {
            en: 'Logic Map Trap: Never pick "IDS filters traffic" (filtering is a firewall’s job). On Cisco exams, both IDS and IPS are deployed as sensors and use signatures; IDS has zero network impact while IPS may impact traffic.',
            ru: 'Ловушка из Logic Map: никогда не выбирайте «IDS фильтрует трафик» (фильтрация — задача файрвола). В тесте Cisco оба работают как сенсоры с сигнатурами, причём IDS не влияет на сеть, а IPS может влиять на трафик.'
          },
          hook: {
            en: 'IDS = D for Detect (watches a copy, zero impact); IPS = P for Prevent (stands inline, blocks packets, can slow traffic).',
            ru: 'IDS = Detect (наблюдает копию сбоку, 0 задержки); IPS = Prevent (стоит в разрыве, блокирует, может тормозить сеть).'
          }
        },
        {
          id: 'm06-5',
          num: '6.5',
          titleEn: 'NAC (IEEE 802.1X), Whitelist vs. Blacklist & Cloud Honeypots',
          titleRu: 'NAC (IEEE 802.1X), белый и чёрный списки (Whitelist vs Blacklist) и облачные ханипоты',
          en: '<p>Preventing compromised laptops and unauthorized endpoints from entering the LAN requires gatekeeping at the switch port or wireless controller before IP access is granted:</p>' +
            '<ul>' +
            '<li><strong>NAC (Network Access Control) &amp; IEEE 802.1X:</strong> NAC enforces endpoint compliance before network admission—for example, <strong>checking that a device has the latest antivirus updates and OS patches before allowing it onto the campus network</strong>. Technically, port-based NAC relies on <strong>IEEE 802.1X</strong> with three roles: the <strong>Supplicant</strong> (endpoint agent), the <strong>Authenticator</strong> (access switch or wireless AP blocking all traffic except EAP until verified), and the <strong>Authentication Server</strong> (e.g., Cisco ISE / RADIUS verifying credentials and posture). Non-compliant devices are placed into a restricted remediation/quarantine VLAN.</li>' +
            '<li><strong>Whitelist vs. Blacklist (Logic Map):</strong> A <strong>Whitelist</strong> (allowlist) permits <em>only pre-approved</em> applications, hosts, or domains and blocks everything else by default—providing <strong>stronger security</strong> (asset standardization applies this by installing only approved apps and removing all others). A <strong>Blacklist</strong> (blocklist) allows everything <em>except</em> known bad items—weaker because unknown/zero-day items pass right through.</li>' +
            '<li><strong>Honeypots &amp; The Honeynet Project:</strong> Decoy systems intentionally deployed as <strong>early-warning traps</strong> to lure attackers and study their tools and indicators of compromise. Best practice positions honeypots <strong>in the cloud</strong> specifically to <strong>isolate them from production networks</strong> so a compromised trap never pivots into corporate servers.</li>' +
            '</ul>',
          ru: '<p>Чтобы заражённые ноутбуки и чужие устройства не попали во внутреннюю сеть, доступ проверяется ещё на порту коммутатора или контроллере Wi-Fi:</p>' +
            '<ul>' +
            '<li><strong>NAC (Network Access Control) и IEEE 802.1X:</strong> технология NAC проверяет соответствие устройства политике безопасности — например, <strong>наличие свежих обновлений антивируса перед допуском в сеть кампуса</strong>. На канальном уровне работает стандарт <strong>IEEE 802.1X</strong> с тремя ролями: <strong>Supplicant</strong> (клиент на устройстве), <strong>Authenticator</strong> (коммутатор/AP, блокирующий трафик кроме EAP до проверки) и <strong>Authentication Server</strong> (RADIUS / Cisco ISE). Нарушители отправляются в карантинный VLAN.</li>' +
            '<li><strong>Whitelist против Blacklist (Logic Map):</strong> <strong>белый список (Whitelist)</strong> разрешает <em>только заранее одобренное</em> («только своих») и всё остальное блокирует — это <strong>более сильная защита</strong> (пример — стандартизация активов). <strong>Чёрный список (Blacklist)</strong> пускает всех, кроме известных угроз, пропуская новые атаки.</li>' +
            '<li><strong>Ханипоты (Honeypots / Honeynet Project):</strong> приманки и системы <strong>раннего предупреждения</strong> для изучения тактик атакующих. Их размещают <strong>в облаке</strong> именно для того, чтобы <strong>изолировать от рабочих (production) сетей</strong>.</li>' +
            '</ul>',
          table: {
            captionEn: 'Whitelist vs. Blacklist & NAC / Honeypot Exam Facts',
            captionRu: 'Сравнение Whitelist и Blacklist и ключевые факты о NAC/ханипотах',
            headersEn: ['Control', 'Core Mechanism', 'Exam Answer / Security Verdict'],
            headersRu: ['Механизм', 'Принцип работы', 'Ответ экзамена / оценка'],
            rows: [
              ['Whitelist (Allowlist)', 'Only explicitly approved items allowed; all else blocked', 'Stronger security (e.g., asset standardization)'],
              ['Blacklist (Blocklist)', 'All allowed except known blocked items', 'Weaker; misses unknown/new threats'],
              ['NAC (802.1X)', 'Posture check (AV updates, patches) + Supplicant/Switch/RADIUS', 'Verifies AV updates before campus LAN admission'],
              ['Cloud Honeypots', 'Decoy traps (Honeynet Project early warning)', 'Placed in cloud to isolate from production networks']
            ]
          },
          trap: {
            en: 'Exam Traps: (1) Which technology checks AV updates before admitting a device to the campus network? NAC (NOT SAN, NAS, or VPN). (2) Why place honeypots in the cloud? To isolate them from production networks. (3) Which is stronger: Whitelist or Blacklist? Whitelist.',
            ru: 'Ловушки теста: (1) проверка обновлений антивируса перед входом в сеть кампуса = NAC (не путать с NAS и SAN!); (2) зачем ханипоты в облаке? Изоляция от рабочих сетей; (3) что надёжнее — Whitelist или Blacklist? Whitelist.'
          },
          hook: {
            en: 'NAC = Club health check at the door ("Updated AV? Step inside; outdated? Quarantine VLAN!"). Whitelist = VIP-only list (stronger); Blacklist = "everyone except banned faces" (weaker).',
            ru: 'NAC = медосмотр на входе («Антивирус свежий? Проходи. Нет — в карантинный VLAN!»). Whitelist = пускаем только своих (надёжнее).'
          }
        },
        {
          id: 'm06-6',
          num: '6.6',
          titleEn: 'Centralized Logging (Syslog), SIEM, Consistent NTP Time Source, NetFlow & SPAN',
          titleRu: 'Централизованное логирование (Syslog), SIEM, единое время NTP, NetFlow и SPAN',
          en: '<p>Visibility across infrastructure turns blind alarms into actionable forensics. Five telemetry pillars anchor security operations:</p>' +
            '<ul>' +
            '<li><strong>Centralized Logging (Syslog):</strong> Collects event logs from routers, switches, firewalls, and servers into a hardened central collector so an organization can <strong>record suspicious activity to identify and investigate threats</strong>. Because <strong>Syslog servers contain logs that could lead to the detection of an exploit</strong>, attackers specifically target them to erase tracks. During scheduled daily non-emergency reviews, Lecture 6 notes admins can filter for <strong>Syslog severity levels 0 (Emergency), 1 (Alert), and 2 (Critical)</strong> alongside selected patterns and ignore-list scripts.</li>' +
            '<li><strong>SIEM (Security Information and Event Management):</strong> Aggregates Syslog, NetFlow, firewall, IDS/IPS, proxy, and endpoint telemetry (including host <strong>telemetry</strong> providing comprehensive logging) into a single correlation engine. In Security Onion, analysts check <strong>Sguil</strong> first to verify and triage alerts.</li>' +
            '<li><strong>Consistent Time Source (NTP — Network Time Protocol):</strong> Synchronizing every server, firewall, switch, and sensor to a single authoritative time source is vital for <strong>real-time log analysis and forensic investigation</strong>. Even a 60-second clock skew scrambles cross-device incident timelines.</li>' +
            '<li><strong>NetFlow:</strong> Records IP flow metadata (src/dst IP, ports, bytes, timestamps) to reveal <strong>peak usage times and traffic routing</strong>, helping spot anomalous spikes and C&amp;C beacons without capturing payloads.</li>' +
            '<li><strong>Port Mirroring (SPAN) &amp; Full Packet Capture:</strong> Copies live switch traffic onto a monitoring port for GUI packet analyzers such as <strong>Wireshark</strong> and <strong>Cisco Prime Network Analysis Module</strong> (whereas <code>tcpdump</code> is CLI).</li>' +
            '</ul>',
          ru: '<p>Наблюдаемость инфраструктуры превращает разрозненные события в доказательную хронологию расследования. Пять опор телеметрии:</p>' +
            '<ul>' +
            '<li><strong>Централизованное логирование (Syslog):</strong> собирает журналы с роутеров, коммутаторов, файрволов и серверов, чтобы <strong>фиксировать подозрительную активность для выявления и расследования атак</strong>. Злоумышленники атакуют <strong>Syslog-серверы</strong> именно потому, что те хранят следы, позволяющие раскрыть взлом. При плановом ежедневном просмотре логов (лекция 6) достаточно проверять уровни критичности <strong>0 (Emergency), 1 (Alert) и 2 (Critical)</strong> плюс скрипты фильтрации шума.</li>' +
            '<li><strong>SIEM:</strong> объединяет логи Syslog, NetFlow, файрволов, прокси и конечных устройств (телеметрия хоста даёт полное журналирование) для корреляции событий. В Security Onion для первичной проверки алертов открывают <strong>Sguil</strong>.</li>' +
            '<li><strong>Единый источник времени (NTP):</strong> синхронизация часов на всех узлах критически нужна для <strong>анализа логов в реальном времени и криминалистических расследований</strong> — без него невозможно восстановить последовательность событий.</li>' +
            '<li><strong>NetFlow:</strong> фиксирует метаданные потоков, показывая <strong>часы пиковой нагрузки и маршрутизацию трафика</strong> (без записи содержимого пакетов).</li>' +
            '<li><strong>Зеркалирование портов (SPAN):</strong> копирует трафик на порт анализатора с графическим интерфейсом (<strong>Wireshark</strong> и <strong>Cisco Prime Network Analysis Module</strong>; консольный вариант — <code>tcpdump</code>).</li>' +
            '</ul>',
          code: {
            label: 'Cisco IOS — Consistent NTP, Centralized Syslog & NetFlow Reference',
            content:
              '! Synchronize clocks to consistent NTP time source for forensics & SIEM correlation:\n' +
              'ntp server 10.10.10.5\n' +
              'service timestamps log datetime msec localtime show-timezone\n\n' +
              '! Send Syslog events centrally (scheduled daily review focuses on levels 0, 1, 2):\n' +
              'logging host 10.10.10.20\n' +
              'logging trap informational\n\n' +
              '! Syslog Severity Levels: 0=Emergency, 1=Alert, 2=Critical | 3=Error, 4=Warning, 5=Notice, 6=Info, 7=Debug'
          },
          trap: {
            en: 'Exam Traps: (1) Why is a consistent time source (NTP) important? Real-time log analysis + forensic investigation (NOT speed/productivity). (2) Why do attackers target Syslog servers? They contain info that could lead to detection of an exploit. (3) Which two GUI tools view full packet captures? Wireshark and Cisco Prime Network Analysis Module (NOT tcpdump, nfdump, or Splunk). (4) What info does Cisco NetFlow provide? Peak usage times and traffic routing.',
            ru: 'Ловушки теста: (1) зачем единый источник времени (NTP)? Анализ логов в реальном времени + расследования; (2) зачем атакуют Syslog? В них сведения, выдающие взлом; (3) два GUI-инструмента полного захвата пакетов? Wireshark и Cisco Prime Network Analysis Module; (4) что даёт Cisco NetFlow? Часы пиковой нагрузки и маршрутизацию трафика.'
          },
          hook: {
            en: 'NTP = synchronized watches before a heist investigation; Syslog 0-1-2 = daily red-alert triage; NetFlow = call bill (who, when, routing); SPAN + Wireshark = recording the full call.',
            ru: 'NTP = сверка часов перед расследованием; Syslog 0-1-2 = ежедневный разбор критичных тревог; NetFlow = статистика звонков (пики и маршруты); SPAN + Wireshark = полная запись пакетов.'
          }
        },
        {
          id: 'm06-7',
          num: '6.7',
          titleEn: 'Network Management Platforms (NMP): 3 Categories, Holistic Shift & 3-Tier vs. Manager-Agent',
          titleRu: 'Платформы управления сетью (NMP): 3 категории, целостный подход и 3-уровневая архитектура',
          en: '<p>Large enterprise infrastructures rely on structured management software—a frequent source of architecture questions in both Cisco exams and Lecture 5:</p>' +
            '<ul>' +
            '<li><strong>What an NMP Is:</strong> A <strong>Network Management Platform (NMP)</strong> is a centralized platform (typically built atop SNMP) designed to monitor devices, push configurations, and automate operational network tasks.</li>' +
            '<li><strong>Why Traditional NMPs Are Considered Outdated (Logic Map):</strong> Classic NMPs focused on monitoring isolated switches or routers one box at a time. Modern enterprise IT has shifted toward a <strong>holistic approach centered on end-to-end business processes</strong> rather than individual devices—and in corporate networks, network administration has evolved into part of <strong>overall systems management</strong>.</li>' +
            '<li><strong>Three Categories of Network Management Tools (Logic Map):</strong> (1) <strong>Network Management Platforms (NMPs)</strong>, (2) <strong>Vendor (hardware-specific) applications</strong> built by equipment makers, and (3) <strong>Third-party tools</strong> (specialized monitors, change trackers, SIEM/scanners).</li>' +
            '<li><strong>Three-Tier Architecture vs. Manager-Agent Architecture:</strong> In a basic <strong>Manager-Agent</strong> design, one central manager polls every network agent directly, creating CPU/network bottlenecks at scale. A <strong>Three-Tier Architecture</strong> separates presentation/console, intermediate management/mediation servers, and device agents—its key advantage is that it <strong>distributes responsibilities across nodes</strong> for scalability and fault isolation.</li>' +
            '</ul>',
          ru: '<p>Управление крупной корпоративной инфраструктурой опирается на специализированные платформы — это частая тема вопросов в Logic Map и лекции 5:</p>' +
            '<ul>' +
            '<li><strong>Что такое NMP:</strong> <strong>Network Management Platform (NMP)</strong> — централизованная платформа (обычно на базе SNMP) для мониторинга узлов и автоматизации задач администрирования сети.</li>' +
            '<li><strong>Почему классические NMP считают устаревшими (Logic Map):</strong> старые NMP управляли отдельными устройствами поштучно, тогда как современное управление стало <strong>целостным (holistic) — ориентированным на бизнес-процессы</strong> целиком. В корпоративных сетях сетевое администрирование стало частью <strong>общего управления системами (overall systems management)</strong>.</li>' +
            '<li><strong>Три категории инструментов управления сетью:</strong> (1) <strong>платформы NMP</strong>, (2) <strong>приложения вендоров (производителей оборудования)</strong> и (3) <strong>сторонние инструменты (third-party tools)</strong>.</li>' +
            '<li><strong>Трёхуровневая архитектура (3-Tier) против «Менеджер–Агент»:</strong> в простой модели <em>Менеджер–Агент</em> один центральный сервер напрямую опрашивает все устройства, создавая узкое место. <strong>Трёхуровневая архитектура (3-Tier)</strong> разделяет интерфейс, промежуточный слой серверов сбора/обработки и агенты, тем самым <strong>распределяя обязанности между узлами (distributes responsibilities across nodes)</strong>.</li>' +
            '</ul>',
          table: {
            captionEn: 'Network Management Architectures & Tool Categories',
            captionRu: 'Архитектуры управления сетью и категории инструментов',
            headersEn: ['Concept', 'Definition / Comparison', 'Key Exam Takeaway'],
            headersRu: ['Понятие', 'Определение / сравнение', 'Ключевой вывод для экзамена'],
            rows: [
              ['NMP Purpose', 'Centralized platform to manage & automate network tasks', 'Usually built on SNMP'],
              ['Why NMPs Are Outdated', 'Single-device focus vs. modern holistic management', 'Modern management focuses on business processes holistically'],
              ['Corporate Network Evolution', 'Admin role integration across IT stack', 'Network admin became part of overall systems management'],
              ['3 Tool Categories', 'NMP + vendor (hardware) apps + third-party tools', 'Combines platform, OEM tools, and specialized utilities'],
              ['3-Tier vs. Manager-Agent', 'Presentation tier + mediation tier + agent tier', '3-tier distributes responsibilities across nodes']
            ]
          },
          trap: {
            en: 'Logic Map Traps: (1) Why are traditional NMPs outdated? Modern management is HOLISTIC — focused on BUSINESS PROCESSES, not single devices. (2) How does 3-tier differ from manager-agent? It DISTRIBUTES responsibilities across nodes. (3) Corporate network admin became part of OVERALL SYSTEMS MANAGEMENT.',
            ru: 'Ловушки из Logic Map: (1) почему NMP устарели? Современный подход ЦЕЛОСТНЫЙ (holistic) и смотрит на БИЗНЕС-ПРОЦЕССЫ; (2) отличие 3-tier от «менеджер–агент» — РАСПРЕДЕЛЯЕТ обязанности между узлами; (3) администрирование в корпорациях стало частью ОБЩЕГО УПРАВЛЕНИЯ СИСТЕМАМИ.'
          },
          hook: {
            en: 'Old NMP = staring at one router blinking; Modern Holistic = tracking the entire business process; 3-Tier = delegating across 3 floors instead of 1 overloaded manager.',
            ru: 'Старый NMP = смотреть на одну железку; современный подход = видеть весь бизнес-процесс; 3-tier = распределение работы по трём этажам вместо одного перегруженного менеджера.'
          }
        },
        {
          id: 'm06-8',
          num: '6.8',
          titleEn: 'ISO FCAPS Model & SNMP v1 / v2c / v3 Security Evolution (L05)',
          titleRu: 'Модель ISO FCAPS и эволюция безопасности протокола SNMP v1 / v2c / v3 (L05)',
          en: '<p>International network management standards (ISO) organize every network administration duty into five pillars known as <strong>FCAPS</strong> (L5 &amp; Midterm Drill Q61):</p>' +
            '<ul>' +
            '<li><strong>F — Fault (Failure) Management:</strong> Detecting, isolating, logging, and resolving hardware, cable, and service failures.</li>' +
            '<li><strong>C — Configuration Management:</strong> Tracking device configs, firmware versions, backups, and unauthorized changes.</li>' +
            '<li><strong>A — Accounting Management:</strong> Measuring resource and bandwidth utilization per user, department, or service.</li>' +
            '<li><strong>P — Performance Management:</strong> Monitoring latency, throughput, CPU/RAM load, and SLA compliance.</li>' +
            '<li><strong>S — Security Management:</strong> Controlling access, enforcing baselines, managing keys/ACLs, and auditing security events.</li>' +
            '</ul>' +
            '<p><strong>SNMP (Simple Network Management Protocol) Architecture &amp; Versions:</strong> Network management platforms rely heavily on <strong>SNMP</strong> (UDP port <strong>161</strong> for manager-to-agent <code>Get</code>/<code>Set</code> polling; UDP port <strong>162</strong> for asynchronous agent-to-manager <code>Trap</code>/<code>Inform</code> alerts; organized via hierarchical <strong>MIB</strong> databases):</p>' +
            '<ul>' +
            '<li><strong>SNMPv1:</strong> Original protocol using plaintext "community strings" (<code>public</code> read-only, <code>private</code> read-write) with zero encryption—trivially sniffed on the wire.</li>' +
            '<li><strong>SNMPv2c:</strong> Added 64-bit counters and efficient <code>GetBulk</code> polling for high-speed links, but <em>still transmitted plaintext community strings</em>.</li>' +
            '<li><strong>SNMPv3 (Secure Standard):</strong> Introduces real user-based security models (USM) with cryptographic authentication (<strong>HMAC-SHA / MD5</strong>) and payload encryption (<strong>AES / DES</strong>) across three security levels: <code>noAuthNoPriv</code> (username only), <code>authNoPriv</code> (authentication, no encryption), and <strong><code>authPriv</code></strong> (full authentication + encryption—mandatory for production).</li>' +
            '</ul>',
          ru: '<p>Международный стандарт ISO разделяет все задачи администрирования сетей на пять функций — модель <strong>FCAPS</strong> (лекция 5 и тренажёр, вопрос 61):</p>' +
            '<ul>' +
            '<li><strong>F — Fault (управление сбоями / отказами):</strong> поиск, изоляция и устранение неполадок оборудования и каналов.</li>' +
            '<li><strong>C — Configuration (управление конфигурациями):</strong> учёт версий прошивок, резервные копии конфигов и контроль изменений.</li>' +
            '<li><strong>A — Accounting (учёт ресурсов):</strong> подсчёт потребления трафика и ресурсов по отделам и сервисам.</li>' +
            '<li><strong>P — Performance (управление производительностью):</strong> контроль задержек, загрузки CPU/RAM и пропускной способности.</li>' +
            '<li><strong>S — Security (управление безопасностью):</strong> контроль доступа, политики, аудит событий и защита устройств.</li>' +
            '</ul>' +
            '<p><strong>Эволюция SNMP (порты UDP 161 для опроса и UDP 162 для Trap-уведомлений, база MIB):</strong></p>' +
            '<ul>' +
            '<li><strong>SNMPv1:</strong> ранняя версия с открытыми паролями (community strings: <code>public</code>/<code>private</code>) без шифрования.</li>' +
            '<li><strong>SNMPv2c:</strong> добавил 64-битные счётчики и массовый запрос <code>GetBulk</code>, но сохранил <em>незашифрованные community-строки</em>.</li>' +
            '<li><strong>SNMPv3 (безопасный стандарт):</strong> внедрил проверку подлинности (<strong>HMAC-SHA</strong>) и шифрование (<strong>AES</strong>) в трёх режимах: <code>noAuthNoPriv</code> (без проверки и шифра), <code>authNoPriv</code> (только подпись) и <strong><code>authPriv</code></strong> (и аутентификация, и шифрование — обязателен в работе).</li>' +
            '</ul>',
          table: {
            captionEn: 'SNMP v1 vs. v2c vs. v3 Security Comparison',
            captionRu: 'Сравнение версий SNMP v1, v2c и v3 по безопасности',
            headersEn: ['Version', 'Authentication', 'Encryption', 'Production Verdict'],
            headersRu: ['Версия', 'Аутентификация', 'Шифрование', 'Статус в эксплуатации'],
            rows: [
              ['SNMPv1', 'Plaintext community string', 'None', 'Insecure; disable immediately'],
              ['SNMPv2c', 'Plaintext community string (adds GetBulk/64-bit)', 'None', 'Insecure; exposes read/write strings on LAN'],
              ['SNMPv3 (noAuthNoPriv)', 'Username only', 'None', 'Weak; avoid in production'],
              ['SNMPv3 (authNoPriv)', 'HMAC-MD5 / HMAC-SHA', 'None', 'Integrity only; data still readable'],
              ['SNMPv3 (authPriv)', 'HMAC-SHA authentication', 'AES / 3DES encryption', 'Recommended secure standard (full protection)']
            ]
          },
          code: {
            label: 'Cisco IOS — Secure SNMPv3 (authPriv) Configuration',
            content:
              'snmp-server group SECURE_MON v3 priv read VIEW_RO\n' +
              'snmp-server user netadmin SECURE_MON v3 auth sha <AUTH_PASS> priv aes 128 <PRIV_PASS>\n' +
              'snmp-server host 10.10.10.25 version 3 priv netadmin'
          },
          trap: {
            en: 'Midterm Drill Trap: Which is NOT a core network administration function under international standards (FCAPS)? Marketing management! Remember the 5 real letters: Fault, Configuration, Accounting, Performance, Security.',
            ru: 'Ловушка тренажёра: что НЕ входит в основные функции администрирования по международным стандартам (FCAPS)? Маркетинг (Marketing management)! Пять верных букв: Fault, Configuration, Accounting, Performance, Security.'
          },
          hook: {
            en: 'FCAPS = Fault, Config, Accounting, Performance, Security. SNMPv3 "authPriv" = Auth (SHA) + Privacy (AES), finally killing plaintext "public/private" strings.',
            ru: 'FCAPS = Сбои, Конфиг, Учёт, Производительность, Безопасность. В SNMPv3 режим authPriv даёт и подпись (SHA), и шифр (AES) вместо открытых паролей public/private.'
          }
        },
        {
          id: 'm06-9',
          num: '6.9',
          titleEn: 'CIS Control 7, Netwrix 5-Step Methodology, Automated TCP RESET, Monthly Audits & Admin vs. Engineer (L05)',
          titleRu: 'CIS Control 7, 5 шагов Netwrix, TCP RESET, ежемесячный аудит и Админ против Инженера (L05)',
          en: '<p>KBTU Lecture 5 ("Administering a Secure Network", 15 slides) bridges operational network administration with continuous compliance and incident containment:</p>' +
            '<ul>' +
            '<li><strong>4 Device Monitoring Issues (L5):</strong> Administrators struggle with configuration drift/human errors, lack of real-time change visibility, multi-vendor tool fragmentation, and alert noise across distributed hardware.</li>' +
            '<li><strong>CIS Control 7 (7 Operational Steps):</strong> Focuses on continuous vulnerability &amp; secure configuration management—progressing from asset/software inventory and automated vulnerability scanning against baselines, through remediation tracking and risk prioritization, to continuous verification.</li>' +
            '<li><strong>Netwrix 5-Step Methodology (<code>Netwrix Change Tracker</code>, L5):</strong> (1) Discover assets &amp; establish a known-good baseline, (2) Continuously monitor configuration and file changes, (3) Detect unauthorized or suspicious modifications, (4) Trigger real-time alerts and automated containment, and (5) <strong>Audit &amp; verify iteratively</strong>.</li>' +
            '<li><strong>Automated <code>TCP RESET</code> Active Response (L5):</strong> When an inline IPS or security sensor detects a malicious session or policy violation, active response injects forged <strong><code>TCP RST</code></strong> packets toward both endpoints, severing the rogue TCP connection instantaneously before data exfiltration completes.</li>' +
            '<li><strong>Minimum Auditing Cadence:</strong> Step 5 emphasizes that network security is iterative—device configurations and logs must be audited <strong>at least once a month</strong> to catch unauthorized drift or stealth backdoors.</li>' +
            '<li><strong>Network Engineer vs. Network Administrator (L5):</strong> A <strong>Network Engineer</strong> <em>designs and architects</em> new network infrastructure (balancing cost, security, scalability, manageability, and availability); a <strong>Network Administrator</strong> <em>operates, monitors, patches, and enforces</em> daily security baselines on existing networks.</li>' +
            '</ul>',
          ru: '<p>Лекция 5 КБТУ («Администрирование защищённой сети», 15 слайдов) связывает ежедневную эксплуатацию сетей с непрерывным контролем изменений и активным реагированием:</p>' +
            '<ul>' +
            '<li><strong>4 проблемы мониторинга устройств (лекция 5):</strong> ручные ошибки и расползание конфигураций, отсутствие видимости изменений в реальном времени, разнородность оборудования и шум оповещений.</li>' +
            '<li><strong>CIS Control 7 (7 шагов):</strong> непрерывное управление уязвимостями и конфигурациями — от инвентаризации и автоматического сканирования относительно эталонов до устранения проблем и повторной проверки.</li>' +
            '<li><strong>5-шаговая методология Netwrix (<code>Netwrix Change Tracker</code>):</strong> (1) инвентаризация и эталонный профиль (baseline), (2) мониторинг изменений, (3) выявление несанкционированных правок, (4) оповещение и активная реакция, (5) <strong>итеративный аудит</strong>.</li>' +
            '<li><strong>Автоматическое активное реагирование <code>TCP RESET</code>:</strong> при обнаружении атаки или нарушения политики сенсор/IPS отправляет обеим сторонам пакеты <strong><code>TCP RST</code></strong>, мгновенно разрывая вредоносную сессию.</li>' +
            '<li><strong>Периодичность аудита:</strong> на шаге 5 подчёркивается, что безопасность итеративна — аудит сетевых устройств нужно проводить <strong>не реже одного раза в месяц (at least once a month)</strong>.</li>' +
            '<li><strong>Сетевой администратор против сетевого инженера:</strong> <strong>сетевой инженер (Network Engineer)</strong> <em>проектирует и строит</em> архитектуру сети (учитывая цену, безопасность, масштабируемость, управляемость и доступность), а <strong>сетевой администратор (Network Administrator)</strong> <em>обслуживает, мониторит, обновляет и контролирует</em> ежедневную работу сети.</li>' +
            '</ul>',
          table: {
            captionEn: 'Network Engineer vs. Network Administrator & Lecture 5 Governance Controls',
            captionRu: 'Сетевой инженер против сетевого администратора и меры из лекции 5',
            headersEn: ['Role / Control', 'Primary Responsibility / Mechanism', 'Key Exam Benchmark'],
            headersRu: ['Роль / контроль', 'Главная задача / механизм', 'Ключевой ориентир на экзамене'],
            rows: [
              ['Network Engineer', 'Designs, plans & architects new network infrastructure', 'Balances price, security + scalability, manageability, availability'],
              ['Network Administrator', 'Operates, monitors, patches & enforces daily baselines', 'Uses SNMP/NMP, Syslog, NetFlow & monthly audits'],
              ['CIS Control 7', '7-step continuous vulnerability & config management', 'Inventory -> baseline -> scan -> remediate -> verify'],
              ['Netwrix 5-Step (Change Tracker)', 'Baseline -> monitor -> detect drift -> alert -> audit', 'Step 5 requires auditing at least once a month'],
              ['Automated TCP RESET', 'Injects TCP RST flags to both endpoints', 'Instantly severs detected malicious TCP sessions']
            ]
          },
          trap: {
            en: 'Midterm Drill Traps: (1) How often should network devices be audited at minimum? AT LEAST ONCE A MONTH (not quarterly or yearly). (2) Besides price and security, which THREE criteria must be considered when designing an office network? SCALABILITY, MANAGEABILITY, and AVAILABILITY.',
            ru: 'Ловушки тренажёра: (1) как часто минимум проводить аудит сетевых устройств? НЕ РЕЖЕ РАЗА В МЕСЯЦ (once a month); (2) помимо цены и безопасности, какие 3 критерия учитываются при проектировании сети? Масштабируемость, управляемость и доступность (scalability, manageability, availability).'
          },
          hook: {
            en: 'Engineer = Architect designing the building; Admin = Building manager running monthly inspections (at least 1x/month) and hitting the TCP RESET emergency brake.',
            ru: 'Инженер = архитектор, проектирующий здание; Админ = управляющий, проводящий проверку минимум раз в месяц и жмущий стоп-кран TCP RESET.'
          }
        },
        {
          id: 'm06-10',
          num: '6.10',
          titleEn: 'Network Segmentation (VLAN, SDN), RAID, Five Nines (99.999%) & Hot vs. Cold Redundancy',
          titleRu: 'Сегментация (VLAN, SDN), RAID, «пять девяток» (99,999%) и горячее/холодное резервирование',
          en: '<p>Containment and high availability ensure that neither a breach nor a hardware failure halts organizational operations:</p>' +
            '<ul>' +
            '<li><strong>Network Segmentation (Logic Map):</strong> Divides a flat network into isolated zones so that <strong>a breach is contained and damage is limited to a single segment</strong> (rather than "simplifying troubleshooting" or "eliminating firewalls").</li>' +
            '<li><strong>VLANs (Virtual LANs):</strong> Provide <strong>logical segmentation by creating multiple isolated broadcast domains on a single physical switch</strong> (separating HR, finance, servers, guest Wi-Fi, and IoT; inter-VLAN communication is disabled by default without a router/L3 switch).</li>' +
            '<li><strong>Software-Defined Networking (SDN):</strong> Offers two decisive security advantages over traditional hardware firewalls: (1) policies <strong>apply to assets based on more flexible criteria than hardware firewalls</strong>, and (2) <strong>easier network isolation without constraints of physical hardware</strong>.</li>' +
            '<li><strong>High Availability &amp; Five Nines (<code>99.999%</code>):</strong> A five-nines program focuses on <strong>improving reliability and uptime of servers</strong> (~5.26 minutes of downtime per year), though it can be cost-prohibitive outside mission-critical environments such as the <strong>New York Stock Exchange</strong> (Cisco exam key). <strong>System resiliency</strong> is the ability to maintain availability during disruptive events; storage HA uses <strong>RAID</strong>.</li>' +
            '<li><strong>Hot vs. Cold Redundancy (Midterm Drill):</strong> <strong>Hot redundancy</strong> keeps a live, powered-on standby device ready for automatic failover; <strong>Cold redundancy</strong> keeps a spare unit (e.g., a third switch) <em>on the shelf</em> to manually replace a failed unit. Crucially, the decision on acceptable risk and redundancy budget belongs to <strong>management</strong>, not the engineer.</li>' +
            '</ul>',
          ru: '<p>Сегментация и отказоустойчивость гарантируют, что ни взлом одного узла, ни поломка железа не остановят организацию:</p>' +
            '<ul>' +
            '<li><strong>Сегментация сети (Logic Map):</strong> делит сеть на изолированные участки, чтобы <strong>ограничить ущерб от взлома одним сегментом</strong> (а не ради упрощения отладки и не вместо файрволов).</li>' +
            '<li><strong>VLAN (виртуальные локальные сети):</strong> обеспечивают <strong>логическое разделение за счёт создания нескольких изолированных широковещательных доменов на одном физическом коммутаторе</strong> (отделение кадров, серверов, гостевого Wi-Fi и IoT).</li>' +
            '<li><strong>SDN (программно-определяемые сети):</strong> два преимущества перед аппаратными файрволами — правила применяются <strong>по более гибким критериям</strong>, а <strong>изоляция участков сети выполняется проще без ограничений физического «железа»</strong>.</li>' +
            '<li><strong>Высокая доступность и «пять девяток» (<code>99,999%</code>):</strong> программа «пяти девяток» направлена на <strong>повышение надёжности и времени безотказной работы (uptime) серверов</strong> (~5,26 мин простоя в год), но может быть финансово оправдана только в критических средах вроде <strong>Нью-Йоркской фондовой биржи (New York Stock Exchange)</strong>. <strong>Устойчивость системы (system resiliency)</strong> — сохранение доступности при сбоях; для дисков используется <strong>RAID</strong>.</li>' +
            '<li><strong>Горячее и холодное резервирование:</strong> <strong>горячий резерв (hot)</strong> — работающее запасное устройство для мгновенного переключения; <strong>холодный резерв (cold)</strong> — запасной коммутатор на полке для ручной замены. Решение о допустимом риске принимает <strong>руководство (management)</strong>, а не инженер.</li>' +
            '</ul>',
          table: {
            captionEn: 'Segmentation, Redundancy & Availability Concepts',
            captionRu: 'Сегментация, резервирование и высокая доступность',
            headersEn: ['Concept', 'Exact Definition / Exam Answer', 'Key Detail'],
            headersRu: ['Понятие', 'Точное определение / ответ экзамена', 'Ключевая деталь'],
            rows: [
              ['Segmentation', 'Limits damage of a breach to one segment', 'Does NOT eliminate the need for firewalls'],
              ['VLAN', 'Logical segmentation: multiple broadcast domains on one switch', 'Default inter-VLAN communication is disabled'],
              ['SDN Security Advantage', 'Flexible rule criteria + easier isolation without hardware limits', 'Decouples control plane from hardware ports'],
              ['Five Nines (99.999%)', 'Improves server reliability and uptime (~5.26 min/yr downtime)', 'Cisco key example: New York Stock Exchange'],
              ['System Resiliency & RAID', 'Maintain availability during disruptions; RAID for storage HA', 'Reduces single points of failure'],
              ['Hot vs. Cold Redundancy', 'Hot = active standby; Cold = spare switch on shelf', 'Management (not engineer) decides acceptable risk']
            ]
          },
          trap: {
            en: 'Cisco & Midterm Traps: (1) Keeping a spare third switch on the shelf = COLD redundancy (not hot). (2) Who decides acceptable risk? MANAGEMENT (not the engineer). (3) Which technology provides HA for data storage? RAID (not hot standby or N+1 in Q37).',
            ru: 'Ловушки экзамена: (1) запасной третий коммутатор на полке = ХОЛОДНОЕ резервирование (cold redundancy); (2) кто принимает решение о допустимом риске? РУКОВОДСТВО (management); (3) технология высокой доступности для хранения данных — RAID.'
          },
          hook: {
            en: 'Hot = engine running on the runway; Cold = spare tire in the trunk (on the shelf). 99.999% = ~5.26 minutes downtime/year.',
            ru: 'Горячий резерв = двигатель уже заведён; Холодный резерв = запаска в багажнике на полке. Пять девяток = ~5,26 минуты простоя в год.'
          }
        }
      ],
      quiz: [
        {
          qEn: 'Compare a Stateless Firewall, a Stateful Firewall, and an Application Gateway (Proxy Firewall), and state the four Cisco ZPF configuration steps.',
          qRu: 'Сравните stateless-файрвол, stateful-файрвол и шлюз приложений (Application Gateway), а также назовите четыре шага настройки Cisco ZPF.',
          aEn: 'A stateless firewall checks each packet individually against static rules; a stateful firewall tracks connection state to block spoofing by verifying packets belong to an existing session; an application gateway connects to remote servers on behalf of clients via a proxy server. Cisco ZPF steps: (1) create zones -> (2) create policies -> (3) apply policies to zone-pairs -> (4) assign interfaces to zones.',
          aRu: 'Stateless проверяет каждый пакет отдельно по правилам; stateful отслеживает состояние соединений и мешает спуфингу, проверяя принадлежность открытой сессии; шлюз приложений подключается к удалённым серверам от имени клиентов через прокси. Шаги настройки ZPF: (1) создать зоны -> (2) создать политики -> (3) применить к парам зон -> (4) назначить интерфейсы зонам.'
        },
        {
          qEn: 'What distinguishes a Forward Proxy from a Reverse Proxy, and what do IDS and IPS share vs. how do they differ?',
          qRu: 'Чем прямой прокси (Forward Proxy) отличается от обратного (Reverse Proxy) и что общего/разного у систем IDS и IPS?',
          aEn: 'A Forward Proxy controls and monitors outgoing client traffic (generating proxy logs); a Reverse Proxy shields backend servers from inbound internet requests (TLS offload, load balancing, WAF). Both IDS and IPS are deployed as sensors using signatures, but IDS sits out-of-band with zero network impact (alerts only) while IPS sits inline and may impact traffic while blocking malicious packets.',
          aRu: 'Прямой прокси контролирует исходящий трафик клиентов (и ведёт proxy-логи); обратный прокси защищает серверы от входящих запросов (разгрузка TLS, балансировка, WAF). И IDS, и IPS работают как сенсоры с сигнатурами, но IDS стоит сбоку без влияния на сеть (только тревоги), а IPS стоит в разрыве и может влиять на трафик, блокируя пакеты.'
        },
        {
          qEn: 'Why are traditional Network Management Platforms (NMPs) considered outdated, what are the 3 tool categories, and why is 3-tier architecture superior to manager-agent?',
          qRu: 'Почему традиционные платформы NMP считаются устаревшими, каковы 3 категории инструментов управления и в чём преимущество 3-уровневой архитектуры перед моделью «менеджер–агент»?',
          aEn: 'Traditional NMPs focused on isolated devices, whereas modern management is holistic—focused on end-to-end business processes (and corporate network admin is now part of overall systems management). The 3 categories are NMPs, vendor (hardware) apps, and third-party tools. A 3-tier architecture improves on manager-agent by distributing responsibilities across nodes.',
          aRu: 'Классические NMP устарели, так как современный подход целостный (holistic) и ориентирован на бизнес-процессы, а сетевое администрирование стало частью общего управления системами. Три категории: NMP, приложения вендоров оборудования и сторонние инструменты. Трёхуровневая архитектура распределяет обязанности между узлами.'
        },
        {
          qEn: 'List the five pillars of ISO FCAPS and explain how SNMPv3 (authPriv) secures network management compared to SNMPv1/v2c.',
          qRu: 'Назовите пять компонентов модели ISO FCAPS и объясните, как SNMPv3 (authPriv) защищает управление сетью по сравнению с SNMPv1/v2c.',
          aEn: 'FCAPS stands for Fault (Failure), Configuration, Accounting, Performance, and Security management. SNMPv1 and v2c transmit plaintext community strings (public/private) with no encryption, whereas SNMPv3 in authPriv mode enforces cryptographic authentication (HMAC-SHA) and payload encryption (AES).',
          aRu: 'FCAPS: управление сбоями (Fault), конфигурациями (Configuration), учётом (Accounting), производительностью (Performance) и безопасностью (Security). SNMPv1/v2c передают открытые community-строки без шифрования, а SNMPv3 в режиме authPriv обеспечивает криптографическую аутентификацию (HMAC-SHA) и шифрование (AES).'
        },
        {
          qEn: 'Explain CIS Control 7, the Netwrix 5-step methodology, automated TCP RESET, the required audit frequency, and Network Engineer vs. Network Administrator.',
          qRu: 'Опишите CIS Control 7, 5-шаговую методологию Netwrix, автоматический TCP RESET, частоту аудита и отличие сетевого инженера от сетевого администратора.',
          aEn: 'CIS Control 7 governs 7-step continuous vulnerability/configuration management; Netwrix 5-step (Change Tracker) baselines, monitors, detects unauthorized changes, alerts, and audits iteratively at least once a month. Automated TCP RESET injects RST packets to both endpoints to sever malicious connections immediately. A Network Engineer designs/architects networks (scalability, manageability, availability, security, cost), while a Network Administrator operates, monitors, and patches them daily.',
          aRu: 'CIS Control 7 задаёт 7 шагов непрерывного управления уязвимостями; Netwrix за 5 шагов строит эталон, отслеживает изменения, выявляет отклонения, оповещает и проводит аудит минимум раз в месяц. Автоматический TCP RESET разрывает вредоносную сессию отправкой RST-пакетов обеим сторонам. Сетевой инженер проектирует сеть, а сетевой администратор обслуживает и защищает её ежедневно.'
        },
        {
          qEn: 'Why are NAC (802.1X), a consistent NTP time source, Whitelisting, and Cloud Honeypots critical infrastructure controls?',
          qRu: 'Почему NAC (802.1X), единый источник времени NTP, белые списки (Whitelist) и облачные ханипоты критически важны для инфраструктуры?',
          aEn: 'NAC (802.1X) verifies endpoint posture (such as latest AV updates) before admitting a device to the LAN. A consistent NTP time source is essential for real-time log analysis and forensic investigation across devices. Whitelisting provides stronger security by allowing only pre-approved items. Cloud honeypots serve as early-warning decoys isolated from production networks.',
          aRu: 'NAC (802.1X) проверяет соответствие устройства (например, актуальность антивируса) до допуска в сеть. Единое время NTP необходимо для анализа логов в реальном времени и расследований. Whitelist надёжнее, так как пускает только заранее одобренное. Облачные ханипоты служат ранним предупреждением и изолированы от рабочих сетей.'
        },
        {
          qEn: 'Distinguish Hot vs. Cold Redundancy, explain how VLANs and SDN isolate networks, and identify who decides acceptable risk.',
          qRu: 'Различите горячее и холодное резервирование, объясните роль VLAN и SDN в изоляции сетей и укажите, кто принимает решение о допустимом риске.',
          aEn: 'Hot redundancy uses a running standby unit, while cold redundancy keeps a spare unit (such as a third switch) on the shelf for manual replacement; management—not the engineer—decides acceptable risk. VLANs provide logical segmentation via multiple broadcast domains on one switch, while SDN applies rules by more flexible criteria and isolates networks without physical hardware constraints.',
          aRu: 'Горячий резерв — работающее запасное устройство, холодный — запасной коммутатор на полке; допустимый риск определяет руководство (management), а не инженер. VLAN создают логическую сегментацию с несколькими широковещательными доменами на одном коммутаторе, а SDN применяет гибкие политики и изолирует сети без ограничений физического оборудования.'
        }
      ]
    }
  );
})();
