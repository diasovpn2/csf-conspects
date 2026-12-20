(function () {
  'use strict';
  window.CSF_TESTS = window.CSF_TESTS || [];
  window.CSF_TESTS.push({
    id: 'v3',
    code: 'V3',
    titleEn: 'Variant 3: SOC, Governance, Testing, Risk & Incident Response (M20–M27)',
    titleRu: 'Вариант 3: SOC, управление, тестирование, риски и реагирование на инциденты (M20–M27)',
    descEn: '50 exam-style questions covering M20–M27 and Lectures L07, L12, and L13: SOC telemetry, SIEM/SOAR, compliance laws, testing/CTI, CVSS v4.0, quantitative risk, forensics, and IR.',
    descRu: '50 экзаменационных вопросов по модулям M20–M27 и лекциям L07, L12, L13: телеметрия SOC, SIEM/SOAR, законы и стандарты, тестирование и CTI, CVSS v4.0, оценка рисков, форензика и IR.',
    sections: ['All', 'M20–M21 SOC & Alerts', 'M22–M24 Gov/Test/CTI', 'M25–M27 CVSS/Risk/IR'],
    questions: [
      {
        num: 1,
        section: 'M20–M21 SOC & Alerts',
        topicRef: 'm20',
        qEn: 'Among the six security monitoring data types, which type records structured summary metadata about network conversations—such as source/destination IPs, ports, protocol, and byte counts—without capturing packet payloads?',
        qRu: 'Какой из шести типов данных мониторинга безопасности фиксирует структурированные метаданные о сетевых соединениях (IP-адреса, порты, протокол и объём байтов) без захвата полезной нагрузки пакетов?',
        options: [
          'Full packet capture data',
          'Extracted content data',
          'Session data',
          'Alert data'
        ],
        optionsRu: [
          'Данные полного захвата пакетов',
          'Извлечённый контент (extracted content)',
          'Сессионные данные (session data)',
          'Данные оповещений (alert data)'
        ],
        answer: 2,
        expEn: 'Session data (such as NetFlow or Zeek conn logs) summarizes network conversations with endpoints, ports, timestamps, and volume without storing full payloads.',
        expRu: 'Сессионные данные (например, NetFlow или conn-логи Zeek) описывают метаданные соединений — адреса, порты, время и объём — без сохранения содержимого пакетов.'
      },
      {
        num: 2,
        section: 'M20–M21 SOC & Alerts',
        topicRef: 'm20',
        qEn: 'Why do SOC analysts closely monitor Windows Event Viewer logs for unexpected processes accessing or reading memory from lsass.exe?',
        qRu: 'Почему аналитики SOC внимательно отслеживают в журнале событий Windows обращения посторонних процессов к памяти процесса lsass.exe?',
        options: [
          'LSASS holds authentication credentials and session tokens in memory that attackers target for credential dumping.',
          'LSASS manages Windows Update patches and disables endpoint firewall rules automatically.',
          'LSASS serves as the primary DNS resolver cache for outbound browser connections.',
          'LSASS encrypts all NTFS disk partitions and stores BitLocker recovery keys in plain text.'
        ],
        optionsRu: [
          'LSASS хранит в памяти учётные данные и токены аутентификации, которые злоумышленники пытаются извлечь.',
          'LSASS управляет обновлениями Windows и автоматически отключает правила брандмауэра.',
          'LSASS служит основным кэшем DNS-запросов для исходящих подключений браузера.',
          'LSASS шифрует разделы NTFS и хранит ключи восстановления BitLocker в открытом виде.'
        ],
        answer: 0,
        expEn: 'The Local Security Authority Subsystem Service (lsass.exe) handles logins and caches credentials or tokens in memory, making unauthorized memory access a key sign of credential theft.',
        expRu: 'Процесс lsass.exe отвечает за проверку подлинности и хранит кэшированные учётные данные и токены в памяти, поэтому несанкционированный доступ к нему указывает на попытку кражи учётных данных.'
      },
      {
        num: 3,
        section: 'M20–M21 SOC & Alerts',
        topicRef: 'm20',
        qEn: 'A Syslog message arrives with a PRI value of <35>. Using PRI = Facility * 8 + Severity (where Severity 0 is Emergency and 7 is Debug), what are the Facility and Severity?',
        qRu: 'Получено сообщение Syslog со значением PRI = <35>. Используя формулу PRI = Facility * 8 + Severity (где 0 — Emergency, 7 — Debug), определите Facility и Severity.',
        options: [
          'Facility 3, Severity 11',
          'Facility 5, Severity 5',
          'Facility 4, Severity 7',
          'Facility 4, Severity 3'
        ],
        optionsRu: [
          'Facility 3, Severity 11',
          'Facility 5, Severity 5',
          'Facility 4, Severity 7',
          'Facility 4, Severity 3'
        ],
        answer: 3,
        expEn: 'Dividing 35 by 8 yields a quotient of 4 (Facility 4, security/auth) and a remainder of 3 (Severity 3, Error).',
        expRu: 'При делении 35 на 8 получаем целую часть 4 (Facility 4 — аутентификация/безопасность) и остаток 3 (Severity 3 — Error).'
      },
      {
        num: 4,
        section: 'M20–M21 SOC & Alerts',
        topicRef: 'm20',
        qEn: 'How does IPFIX (IP Flow Information Export) relate to NetFlow in network telemetry?',
        qRu: 'Как протокол IPFIX (IP Flow Information Export) связан с NetFlow в сетевой телеметрии?',
        options: [
          'IPFIX is a proprietary replacement for SNMP traps that blocks malicious flows inline.',
          'IPFIX is an IETF open standard derived from NetFlow v9 for exporting flow records.',
          'IPFIX compresses full PCAP payloads so SIEM platforms can reconstruct encrypted TLS streams.',
          'IPFIX operates exclusively at Layer 2 to replace Spanning Tree Protocol switches.'
        ],
        optionsRu: [
          'IPFIX — проприетарная замена SNMP-трапов, блокирующая вредоносные потоки на лету.',
          'IPFIX — открытый стандарт IETF, созданный на базе NetFlow v9 для экспорта записей о потоках.',
          'IPFIX сжимает полные PCAP-дампы, позволяя SIEM расшифровывать трафик TLS.',
          'IPFIX работает исключительно на канальном уровне (L2) вместо протокола STP.'
        ],
        answer: 1,
        expEn: 'IPFIX was standardized by the IETF based on Cisco NetFlow version 9 to provide a vendor-neutral, template-driven format for exporting network flow telemetry.',
        expRu: 'IPFIX был стандартизирован IETF на основе Cisco NetFlow v9 как унифицированный и расширяемый формат экспорта метаданных о сетевых потоках.'
      },
      {
        num: 5,
        section: 'M20–M21 SOC & Alerts',
        topicRef: 'm20',
        qEn: 'What is the primary distinction between a SIEM platform and a SOAR platform in a modern Security Operations Center?',
        qRu: 'В чём состоит основное отличие платформы SIEM от платформы SOAR в современном центре мониторинга безопасности (SOC)?',
        options: [
          'SIEM isolates compromised endpoints automatically, whereas SOAR only stores raw archival logs.',
          'SIEM replaces firewalls at the perimeter, whereas SOAR encrypts internal database backups.',
          'SIEM collects, normalizes, and correlates logs to generate alerts, whereas SOAR orchestrates playbooks and automates response workflows.',
          'SIEM scans source code for logic bugs, whereas SOAR performs manual social engineering tests.'
        ],
        optionsRu: [
          'SIEM автоматически изолирует заражённые хосты, а SOAR лишь архивирует сырые журналы.',
          'SIEM заменяет межсетевые экраны на периметре, а SOAR шифрует резервные копии БД.',
          'SIEM собирает, нормализует и коррелирует логи для выявления инцидентов, а SOAR оркестрирует плейбуки и автоматизирует реагирование.',
          'SIEM проверяет исходный код на ошибки, а SOAR проводит тесты социальной инженерии.'
        ],
        answer: 2,
        expEn: 'SIEM focuses on log aggregation, correlation, and alerting, while SOAR integrates security tools through playbooks to automate enrichment, triage, and response actions.',
        expRu: 'SIEM отвечает за сбор, корреляцию логов и генерацию оповещений, тогда как SOAR связывает инструменты безопасности через плейбуки для автоматизации расследования и реагирования.'
      },
      {
        num: 6,
        section: 'M20–M21 SOC & Alerts',
        topicRef: 'm20',
        qEn: 'Within the Security Onion suite, what is the role of PulledPork?',
        qRu: 'Какую роль выполняет инструмент PulledPork в составе платформы Security Onion?',
        options: [
          'It automatically downloads, updates, and manages intrusion detection rulesets for Snort or Suricata.',
          'It reconstructs HTTP sessions from captured PCAP files into readable web pages.',
          'It acts as an inline Layer 7 web application firewall that blocks SQL injection.',
          'It provides an interactive console for analysts to close and escalate Sguil alerts.'
        ],
        optionsRu: [
          'Он автоматически загружает, обновляет и управляет наборами сигнатурных правил для Snort или Suricata.',
          'Он восстанавливает HTTP-сессии из захваченных PCAP-файлов в читаемый вид.',
          'Он работает как встроенный WAF уровня L7, блокирующий SQL-инъекции.',
          'Он служит интерактивной консолью аналитика для закрытия и эскалации тревог Sguil.'
        ],
        answer: 0,
        expEn: 'PulledPork automates fetching, merging, and modifying NIDS signature rulesets so detection engines stay current.',
        expRu: 'PulledPork автоматизирует загрузку, объединение и настройку наборов правил для систем обнаружения вторжений (Snort/Suricata).'
      },
      {
        num: 7,
        section: 'M20–M21 SOC & Alerts',
        topicRef: 'm21',
        qEn: 'Which Security Onion component generates detailed protocol transaction logs and extracts transferred files, and which tool renders a readable TCP stream transcript from a PCAP?',
        qRu: 'Какой компонент Security Onion формирует подробные протокольные журналы и извлекает переданные файлы, а какой отображает читаемую расшифровку TCP-сессии из PCAP?',
        options: [
          'Sguil generates transaction logs, and Snort renders TCP transcripts.',
          'Zeek generates transaction logs and extracts files, and CapME renders TCP session transcripts.',
          'CapME generates transaction logs, and PulledPork renders TCP transcripts.',
          'Syslog-ng extracts transferred files, and NetFlow renders TCP transcripts.'
        ],
        optionsRu: [
          'Sguil создаёт протокольные журналы, а Snort отображает расшифровку TCP.',
          'Zeek формирует протокольные журналы и извлекает файлы, а CapME строит читаемую стенограмму TCP-сессии.',
          'CapME формирует протокольные журналы, а PulledPork отображает стенограмму TCP.',
          'Syslog-ng извлекает переданные файлы, а NetFlow отображает стенограмму TCP.'
        ],
        answer: 1,
        expEn: 'Zeek (formerly Bro) produces structured network protocol logs and file extractions, while CapME provides a web interface showing client/server TCP transcripts from PCAPs.',
        expRu: 'Zeek (ранее Bro) создаёт структурированные журналы сетевых протоколов и извлекает файлы, а CapME визуализирует переписку клиента и сервера из PCAP.'
      },
      {
        num: 8,
        section: 'M20–M21 SOC & Alerts',
        topicRef: 'm20',
        qEn: 'What is the effect of executing a Linux firewall command starting with "iptables -I FORWARD ..."?',
        qRu: 'Что происходит при выполнении команды межсетевого экрана Linux, начинающейся с "iptables -I FORWARD ..."?',
        options: [
          'It appends a rule to the end of the INPUT chain for packets addressed to the local host.',
          'It deletes all NAT translation rules for outbound traffic leaving the server.',
          'It logs kernel panics generated by local user-space applications.',
          'It inserts a rule at the top of the FORWARD chain for traffic routed through the host between interfaces.'
        ],
        optionsRu: [
          'Правило добавляется в конец цепочки INPUT для пакетов, адресованных самому хосту.',
          'Удаляются все правила трансляции NAT для исходящего трафика сервера.',
          'Включается журналирование сбоев ядра от локальных пользовательских приложений.',
          'Правило вставляется в начало цепочки FORWARD для транзитного трафика, проходящего через хост.'
        ],
        answer: 3,
        expEn: 'In iptables, -I inserts the rule at position 1 (top of the chain), and FORWARD governs packets routed through the system rather than terminating locally.',
        expRu: 'Флаг -I вставляет правило в начало цепочки (на первую позицию), а цепочка FORWARD управляет транзитным трафиком, маршрутизируемым через хост.'
      },
      {
        num: 9,
        section: 'M20–M21 SOC & Alerts',
        topicRef: 'm21',
        qEn: 'An IDS triggers an alert on legitimate automated vulnerability scanning authorized by the IT team, while a stealthy attacker exfiltrates data without raising any alert. How are these two outcomes classified?',
        qRu: 'IDS срабатывает на легитимное плановое сканирование, разрешённое ИТ-отделом, а скрытная кража данных злоумышленником остаётся незамеченной. Как классифицируются эти два исхода?',
        options: [
          'The authorized scan alert is a False Positive (FP); the missed exfiltration is a False Negative (FN).',
          'The authorized scan alert is a True Negative (TN); the missed exfiltration is a False Positive (FP).',
          'The authorized scan alert is a True Positive (TP); the missed exfiltration is a True Negative (TN).',
          'The authorized scan alert is a False Negative (FN); the missed exfiltration is a True Positive (TP).'
        ],
        optionsRu: [
          'Срабатывание на разрешённое сканирование — ложноположительное (FP); пропущенная кража — ложноотрицательное (FN).',
          'Срабатывание на сканирование — истинно отрицательное (TN); пропущенная кража — ложноположительное (FP).',
          'Срабатывание на сканирование — истинно положительное (TP); пропущенная кража — истинно отрицательное (TN).',
          'Срабатывание на сканирование — ложноотрицательное (FN); пропущенная кража — истинно положительное (TP).'
        ],
        answer: 0,
        expEn: 'Alerting on benign/authorized activity is a False Positive, whereas failing to alert on a genuine malicious incident is a False Negative.',
        expRu: 'Тревога при отсутствии реальной атаки — это ложноположительное срабатывание (FP), а пропуск реального инцидента — ложноотрицательное (FN).'
      },
      {
        num: 10,
        section: 'M20–M21 SOC & Alerts',
        topicRef: 'm21',
        qEn: 'How does deterministic security analysis differ from probabilistic security analysis in alert evaluation?',
        qRu: 'Чем детерминированный анализ безопасности отличается от вероятностного анализа при оценке оповещений?',
        options: [
          'Deterministic analysis relies solely on machine learning, while probabilistic analysis uses static allowlists.',
          'Deterministic analysis only inspects encrypted payloads, while probabilistic analysis drops all UDP traffic.',
          'Deterministic analysis evaluates strict predefined conditions with binary outcomes, while probabilistic analysis estimates likelihood based on statistical patterns and anomalies.',
          'Deterministic analysis eliminates all false negatives, while probabilistic analysis guarantees zero false positives.'
        ],
        optionsRu: [
          'Детерминированный анализ опирается только на машинное обучение, а вероятностный — на статические белые списки.',
          'Детерминированный анализ проверяет только шифрованный трафик, а вероятностный отбрасывает весь UDP.',
          'Детерминированный анализ опирается на строгие заранее заданные условия с однозначным исходом, а вероятностный оценивает степень вероятности по статистическим отклонениям.',
          'Детерминированный анализ полностью исключает FN, а вероятностный гарантирует отсутствие FP.'
        ],
        answer: 2,
        expEn: 'Deterministic analysis uses exact rules or signatures where every step is predictable, whereas probabilistic analysis weighs statistical likelihoods to flag anomalous behavior.',
        expRu: 'Детерминированный анализ работает по жёстким правилам и сигнатурам с бинарным результатом, а вероятностный оценивает вероятность угрозы на основе статистики и аномалий.'
      },
      {
        num: 11,
        section: 'M20–M21 SOC & Alerts',
        topicRef: 'm21',
        qEn: 'Which operational problem occurs when a SIEM generates thousands of low-value alerts daily, and how do risk-based alerting (RBA) approaches mitigate it?',
        qRu: 'Какая проблема возникает, когда SIEM генерирует тысячи малозначимых оповещений в день, и как подход Risk-Based Alerting (RBA) помогает её снизить?',
        options: [
          'Packet fragmentation; RBA mitigates it by increasing the MTU size on core switches.',
          'Alert fatigue; RBA mitigates it by aggregating risk scores across weak signals and asset criticality before notifying analysts.',
          'Clock skew; RBA mitigates it by disabling NTP synchronization on domain controllers.',
          'Buffer overflow; RBA mitigates it by switching all firewalls from stateful to stateless inspection.'
        ],
        optionsRu: [
          'Фрагментация пакетов; RBA решает её увеличением MTU на магистральных коммутаторах.',
          'Усталость от оповещений (alert fatigue); RBA объединяет слабые сигналы и критичность активов в риск-скор перед уведомлением аналитика.',
          'Рассинхронизация времени; RBA решает её отключением NTP на контроллерах домена.',
          'Переполнение буфера; RBA решает её переводом межсетевых экранов в режим без сохранения состояния.'
        ],
        answer: 1,
        expEn: 'Excessive false positives cause alert fatigue, leading analysts to miss real attacks; RBA correlates lower-confidence events with asset risk to surface only high-priority incidents.',
        expRu: 'Избыток ложных срабатываний вызывает усталость аналитиков (alert fatigue); риск-ориентированный подход (RBA) агрегирует риск по событиям и важности активов, снижая шум.'
      },
      {
        num: 12,
        section: 'M20–M21 SOC & Alerts',
        topicRef: 'ref-logic',
        qEn: 'Why must all servers, network devices, and security sensors synchronize with a reliable central time source (such as NTP)?',
        qRu: 'Почему все серверы, сетевые устройства и сенсоры безопасности должны синхронизироваться с единым надёжным источником времени (например, NTP)?',
        options: [
          'To increase network throughput by compressing Syslog headers.',
          'To allow NAT gateways to encrypt outbound HTTPS sessions automatically.',
          'To eliminate the need for intrusion detection sensors on internal segments.',
          'To support accurate real-time log correlation and reliable forensic timeline reconstruction.'
        ],
        optionsRu: [
          'Чтобы повысить пропускную способность сети за счёт сжатия заголовков Syslog.',
          'Чтобы шлюзы NAT могли автоматически шифровать исходящие сессии HTTPS.',
          'Чтобы полностью отказаться от сенсоров IDS во внутренних сегментах сети.',
          'Чтобы обеспечить точную корреляцию логов в реальном времени и восстановление хронологии при расследовании.'
        ],
        answer: 3,
        expEn: 'Without synchronized timestamps across systems, SIEM correlation rules and forensic timelines cannot accurately establish the sequence of events during an investigation.',
        expRu: 'Без синхронизированных меток времени невозможно корректно коррелировать события в реальном времени и выстраивать хронологию инцидента при форензике.'
      },
      {
        num: 13,
        section: 'M22–M24 Gov/Test/CTI',
        topicRef: 'm22',
        qEn: 'In corporate cybersecurity, how does Security Governance differ from Security Management?',
        qRu: 'В чём заключается различие между управлением безопасностью на уровне Governance и операционным менеджментом (Security Management)?',
        options: [
          'Governance configures firewall rules daily, while Management signs international privacy treaties.',
          'Governance sets strategic direction, risk appetite, and accountability, while Management plans, implements, and monitors controls to meet those objectives.',
          'Governance handles incident eradication on endpoints, while Management conducts external penetration tests.',
          'Governance applies only to government agencies, while Management applies only to private startups.'
        ],
        optionsRu: [
          'Governance ежедневно настраивает правила брандмауэров, а Management подписывает международные соглашения.',
          'Governance задаёт стратегическое направление, риск-аппетит и подотчётность, а Management планирует, внедряет и контролирует меры для достижения этих целей.',
          'Governance занимается устранением вредоносного ПО на хостах, а Management проводит внешние пентесты.',
          'Governance применимо только к госорганам, а Management — только к частным компаниям.'
        ],
        answer: 1,
        expEn: 'Governance (board/executive oversight) establishes direction, priorities, and accountability, whereas Management executes the day-to-day planning, operation, and monitoring.',
        expRu: 'Governance (руководство и совет директоров) определяет стратегию, допустимый уровень риска и ответственность, а Management реализует и контролирует меры защиты на практике.'
      },
      {
        num: 14,
        section: 'M22–M24 Gov/Test/CTI',
        topicRef: 'lec13',
        qEn: 'According to the IIA Three Lines Model, which line is responsible for providing independent and objective assurance to the governing body on the effectiveness of risk and security controls?',
        qRu: 'Согласно модели трёх линий (IIA Three Lines Model), какая линия обеспечивает независимую и объективную оценку эффективности мер защиты для высшего руководства?',
        options: [
          'The First Line (operational business and IT management)',
          'The Second Line (information security and compliance oversight)',
          'External cloud service providers under a shared responsibility agreement',
          'The Third Line (Internal Audit)'
        ],
        optionsRu: [
          'Первая линия (операционное руководство ИТ и бизнеса)',
          'Вторая линия (подразделения ИБ, риск-менеджмента и комплаенса)',
          'Внешние облачные провайдеры по модели разделённой ответственности',
          'Третья линия (внутренний аудит)'
        ],
        answer: 3,
        expEn: 'In the Three Lines Model, the 1st line owns operational risk/controls, the 2nd line provides risk/compliance oversight, and the 3rd line (Internal Audit) gives independent assurance.',
        expRu: 'В модели трёх линий первая линия отвечает за операционные контроли, вторая осуществляет надзор и методологическую поддержку, а третья (внутренний аудит) даёт независимую оценку.'
      },
      {
        num: 15,
        section: 'M22–M24 Gov/Test/CTI',
        topicRef: 'lec13',
        qEn: 'In data governance, what distinguishes the Data Owner from the Data Custodian?',
        qRu: 'В чём состоит различие между Владельцем данных (Data Owner) и Хранителем данных (Data Custodian)?',
        options: [
          'The Data Owner defines classification levels and approves access rights, while the Data Custodian implements technical controls, storage, and backups.',
          'The Data Owner maintains database server hardware, while the Data Custodian signs external vendor contracts.',
          'The Data Owner performs daily log reviews in the SOC, while the Data Custodian drafts national cybersecurity laws.',
          'The Data Owner deletes all legacy backups, while the Data Custodian decides which data is legally restricted.'
        ],
        optionsRu: [
          'Владелец данных определяет уровень классификации и утверждает права доступа, а Хранитель реализует технические меры защиты, хранение и резервное копирование.',
          'Владелец данных обслуживает серверное оборудование, а Хранитель подписывает договоры с подрядчиками.',
          'Владелец данных ежедневно проверяет логи в SOC, а Хранитель разрабатывает государственные законы об ИБ.',
          'Владелец данных удаляет устаревшие бэкапы, а Хранитель решает, какие данные являются конфиденциальными.'
        ],
        answer: 0,
        expEn: 'A Data Owner is a senior business stakeholder accountable for classification and access policy, whereas a Data Custodian (IT/DBA) handles day-to-day technical protection and backups.',
        expRu: 'Владелец данных (представитель бизнеса) задаёт уровень конфиденциальности и правила доступа, а Хранитель (ИТ/администратор) обеспечивает их техническую защиту и сохранность.'
      },
      {
        num: 16,
        section: 'M22–M24 Gov/Test/CTI',
        topicRef: 'm22',
        qEn: 'Which document type in the governance hierarchy provides recommended, non-mandatory best practices rather than enforceable rules or step-by-step instructions?',
        qRu: 'Какой тип документа в иерархии нормативной документации ИБ содержит рекомендуемые необязательные практики, а не обязательные требования или пошаговые инструкции?',
        options: [
          'Policy',
          'Standard',
          'Guideline',
          'Procedure'
        ],
        optionsRu: [
          'Политика (Policy)',
          'Стандарт (Standard)',
          'Руководство / Рекомендация (Guideline)',
          'Процедура (Procedure)'
        ],
        answer: 2,
        expEn: 'Policies, Standards, and Procedures are mandatory (high-level intent, specific control metrics, and step-by-step tasks respectively), whereas Guidelines offer flexible recommendations.',
        expRu: 'Политики, стандарты и процедуры носят обязательный характер, тогда как руководства (Guidelines) представляют собой гибкие рекомендации лучших практик.'
      },
      {
        num: 17,
        section: 'M22–M24 Gov/Test/CTI',
        topicRef: 'm22',
        qEn: 'Which pairing correctly matches a U.S. cybersecurity or privacy law with its primary regulated domain?',
        qRu: 'Какая пара верно сопоставляет закон США в сфере кибербезопасности или приватности с регулируемой областью?',
        options: [
          'GLBA — financial institutions protecting customer financial data; FERPA — student education records.',
          'HIPAA — children under age 13 online; COPPA — federal executive agency IT systems.',
          'FISMA — publicly traded corporate accounting audits; SOX — unauthorized computer intrusion penalties.',
          'CFAA — healthcare patient medical privacy; GLBA — university library borrowing logs.'
        ],
        optionsRu: [
          'GLBA — защита данных клиентов финансовых организаций; FERPA — защита образовательных записей студентов.',
          'HIPAA — дети до 13 лет в интернете; COPPA — информационные системы федеральных ведомств.',
          'FISMA — финансовая отчётность публичных компаний; SOX — уголовная ответственность за несанкционированный доступ.',
          'CFAA — медицинская тайна пациентов; GLBA — журналы выдачи книг в университетских библиотеках.'
        ],
        answer: 0,
        expEn: 'GLBA regulates financial institutions, FERPA protects student education records, HIPAA covers healthcare PHI, COPPA protects children under 13, SOX covers corporate finance, FISMA covers federal systems, and CFAA criminalizes unauthorized access.',
        expRu: 'GLBA регулирует финансовый сектор, FERPA защищает учебные данные студентов, HIPAA — медицину, COPPA — детей до 13 лет, SOX — финотчётность, FISMA — госсектор, а CFAA — компьютерные преступления.'
      },
      {
        num: 18,
        section: 'M22–M24 Gov/Test/CTI',
        topicRef: 'm22',
        qEn: 'An investigator needs to prosecute an attacker for unauthorized access to a protected corporate computer system in the United States, while an auditor evaluates a federal agency security program. Which two laws apply respectively?',
        qRu: 'Следователю необходимо квалифицировать несанкционированный доступ к защищённому корпоративному компьютеру в США, а аудитор проверяет программу ИБ федерального агентства. Какие два закона применяются соответственно?',
        options: [
          'HIPAA and FERPA',
          'GLBA and COPPA',
          'CFAA and FISMA',
          'SOX and PCI DSS'
        ],
        optionsRu: [
          'HIPAA и FERPA',
          'GLBA и COPPA',
          'CFAA и FISMA',
          'SOX и PCI DSS'
        ],
        answer: 2,
        expEn: 'The Computer Fraud and Abuse Act (CFAA) criminalizes unauthorized computer access, while the Federal Information Security Modernization Act (FISMA) governs federal agency security programs.',
        expRu: 'Закон CFAA устанавливает ответственность за несанкционированный доступ к компьютерам, а FISMA регулирует требования по ИБ для федеральных агентств США.'
      },
      {
        num: 19,
        section: 'M22–M24 Gov/Test/CTI',
        topicRef: 'lec12',
        qEn: 'How do incident notification deadlines compare between GDPR (Article 33) and the EU NIS2 Directive (Article 23)?',
        qRu: 'Как соотносятся сроки уведомления об инцидентах в GDPR (ст. 33) и директиве ЕС NIS2 (ст. 23)?',
        options: [
          'GDPR requires a single report within 24 hours, whereas NIS2 allows up to 90 days before any initial notice.',
          'GDPR requires notifying the supervisory authority within 72 hours, whereas NIS2 requires an early warning within 24 hours, an incident notification within 72 hours, and a final report within 1 month.',
          'Both GDPR and NIS2 require a single final report within 3 hours and prohibit preliminary updates.',
          'GDPR applies only to critical infrastructure operators, whereas NIS2 requires notifying affected individuals within 1 hour.'
        ],
        optionsRu: [
          'GDPR требует единый отчёт за 24 часа, а NIS2 допускает до 90 дней без первичного уведомления.',
          'GDPR требует уведомить надзорный орган в течение 72 часов, а NIS2 — раннее предупреждение за 24 часа, уведомление об инциденте за 72 часа и финальный отчёт в течение 1 месяца.',
          'Оба акта требуют один финальный отчёт в течение 3 часов и запрещают промежуточные обновления.',
          'GDPR касается только операторов КИИ, а NIS2 обязывает уведомлять граждан за 1 час.'
        ],
        answer: 1,
        expEn: 'GDPR Art. 33 sets a 72-hour window to notify the data protection authority, while NIS2 Art. 23 introduces a three-stage timeline: 24h early warning, 72h incident assessment, and 1-month final report.',
        expRu: 'Статья 33 GDPR отводит 72 часа на уведомление надзорного органа, тогда как статья 23 NIS2 задаёт трёхэтапный график: 24 часа, 72 часа и итоговый отчёт через 1 месяц.'
      },
      {
        num: 20,
        section: 'M22–M24 Gov/Test/CTI',
        topicRef: 'lec12',
        qEn: 'Under Kazakhstan legislation, what notification deadlines apply to a personal data breach under Law No. 94-V versus an information security incident under Law No. 418-V?',
        qRu: 'Какие сроки уведомления действуют по законодательству РК при утечке персональных данных (Закон № 94-V) и при инциденте информационной безопасности (Закон № 418-V)?',
        options: [
          'Law 94-V sets a 72-hour deadline to KZ-CERT; Law 418-V sets a 30-day deadline to the National Bank.',
          'Law 94-V requires notification within 3 hours; Law 418-V allows 1 working day.',
          'Both Law 94-V and Law 418-V allow up to 1 month before notifying any authority.',
          'Law 94-V requires notifying the authorized body within 1 working day; Law 418-V requires reporting IS incidents to KZ-CERT / NCC IS within 3 hours.'
        ],
        optionsRu: [
          'Закон № 94-V даёт 72 часа на уведомление KZ-CERT; Закон № 418-V — 30 дней для Нацбанка.',
          'Закон № 94-V требует уведомления за 3 часа; Закон № 418-V допускает 1 рабочий день.',
          'Оба закона РК разрешают уведомлять уполномоченные органы в срок до 1 месяца.',
          'Закон № 94-V требует уведомить уполномоченный орган в течение 1 рабочего дня, а Закон № 418-V — сообщить об инциденте в ГТС (KZ-CERT) / НКЦ ИБ в течение 3 часов.'
        ],
        answer: 3,
        expEn: 'RK Law 94-V (including confidentiality/protection duties in Art. 12) mandates reporting personal data breaches within 1 working day, while RK Law 418-V mandates reporting IS incidents to KZ-CERT / NCC IS within 3 hours.',
        expRu: 'По Закону РК № 94-V (включая обязанности по защите в ст. 12) об утечке ПД сообщают в течение 1 рабочего дня, а по Закону № 418-V об инциденте ИБ докладывают в KZ-CERT / НКЦ ИБ за 3 часа.'
      },
      {
        num: 21,
        section: 'M22–M24 Gov/Test/CTI',
        topicRef: 'm22',
        qEn: 'How do ISO/IEC 27001, ISO/IEC 27002, and the Statement of Applicability (SoA) work together in an Information Security Management System (ISMS)?',
        qRu: 'Как связаны между собой ISO/IEC 27001, ISO/IEC 27002 и Положение о применимости (SoA) в системе управления информационной безопасностью (СМИБ)?',
        options: [
          'ISO 27001 defines certifiable ISMS requirements, ISO 27002 gives implementation guidance for controls, and the SoA justifies which Annex A controls are selected or excluded.',
          'ISO 27002 is the only certifiable standard, while ISO 27001 lists hardware vendor prices and the SoA replaces risk assessment.',
          'The SoA is an optional marketing brochure, while ISO 27001 and ISO 27002 apply exclusively to physical locks.',
          'ISO 27001 covers software coding style, while ISO 27002 enforces criminal penalties for data leaks.'
        ],
        optionsRu: [
          'ISO 27001 задаёт сертифицируемые требования к СМИБ, ISO 27002 даёт методические указания по реализации мер, а SoA обосновывает выбор или исключение контролей из Приложения A.',
          'Сертификации подлежит только ISO 27002, ISO 27001 описывает цены оборудования, а SoA заменяет оценку рисков.',
          'SoA является необязательной брошюрой, а оба стандарта касаются только физической охраны.',
          'ISO 27001 регламентирует стиль кода, а ISO 27002 вводит уголовные наказания за утечки.'
        ],
        answer: 0,
        expEn: 'Organizations certify against ISO 27001, consult ISO 27002 for detailed guidance on implementing controls, and maintain the mandatory SoA to document Annex A control applicability.',
        expRu: 'Организация сертифицируется по ISO 27001, использует ISO 27002 как руководство по внедрению мер и оформляет обязательное SoA с обоснованием включённых и исключённых контролей Приложения A.'
      },
      {
        num: 22,
        section: 'M22–M24 Gov/Test/CTI',
        topicRef: 'm22',
        qEn: 'Which framework or standard is specifically designed to define cybersecurity workforce work roles, tasks, knowledge, and skills rather than technical safeguards or third-party service audits?',
        qRu: 'Какая модель или стандарт предназначена именно для описания ролей, задач, знаний и навыков кадров по кибербезопасности, а не технических мер защиты или аудита поставщиков?',
        options: [
          'CIS Critical Security Controls',
          'NIST NICE Workforce Framework',
          'SOC 2 Type II',
          'CMMC Level 2'
        ],
        optionsRu: [
          'CIS Critical Security Controls',
          'NIST NICE Workforce Framework',
          'SOC 2 Type II',
          'CMMC Level 2'
        ],
        answer: 1,
        expEn: 'The NICE Framework categorizes cybersecurity work roles and competencies; CIS Controls specify technical safeguards, SOC 2 audits service organizations against Trust Services Criteria, and CMMC certifies defense contractors.',
        expRu: 'Фреймворк NICE описывает профессиональные роли и компетенции в ИБ, тогда как CIS Controls — технические меры, SOC 2 — аудит сервис-провайдеров, а CMMC — сертификацию подрядчиков Минобороны США.'
      },
      {
        num: 23,
        section: 'M22–M24 Gov/Test/CTI',
        topicRef: 'm23',
        qEn: 'Why is a white-box penetration test considered more comprehensive than a black-box penetration test, and what is the primary limitation of black-box testing?',
        qRu: 'Почему тестирование по методу «белого ящика» (white-box) считается более полным, чем «чёрный ящик» (black-box), и в чём главный недостаток «чёрного ящика»?',
        options: [
          'White-box requires no authorization from management, whereas black-box always causes permanent server crashes.',
          'Black-box inspects all source code automatically, whereas white-box tests only external DNS records.',
          'Gray-box eliminates the need for reporting, whereas white-box omits all network scanning.',
          'White-box testers have full architecture and code visibility, whereas black-box testers have minimal prior knowledge and may miss hidden vulnerabilities within time limits.'
        ],
        optionsRu: [
          'White-box не требует разрешения руководства, а black-box всегда приводит к выходу серверов из строя.',
          'Black-box автоматически проверяет весь исходный код, а white-box анализирует только внешние DNS-записи.',
          'Gray-box избавляет от написания отчёта, а white-box исключает сетевое сканирование.',
          'В white-box у тестировщика есть полный доступ к коду и архитектуре, а в black-box знания минимальны, из-за чего за ограниченное время часть уязвимостей может быть пропущена.'
        ],
        answer: 3,
        expEn: 'White-box testing provides full internal visibility for thorough coverage, while black-box testing simulates an external attacker with no prior knowledge and risks missing deeper flaws due to time and information constraints.',
        expRu: 'White-box обеспечивает максимальную полноту благодаря доступу к архитектуре и коду, а black-box реалистично имитирует внешнего нарушителя, но ограничен временем и недостатком информации.'
      },
      {
        num: 24,
        section: 'M22–M24 Gov/Test/CTI',
        topicRef: 'lec13',
        qEn: 'A DevSecOps team wants to detect vulnerable third-party open-source libraries in package manifests alongside flaws found only when the web application is running. Which pair of testing methods should they combine?',
        qRu: 'Команда DevSecOps хочет выявлять уязвимые сторонние библиотеки с открытым кодом в зависимостях, а также ошибки, проявляющиеся только при запуске веб-приложения. Какие два метода нужно объединить?',
        options: [
          'SAST and Physical Extraction',
          'Social Engineering and Black-Box DNS Recon',
          'SCA and DAST',
          'DAST and Hardware Burn-In Testing'
        ],
        optionsRu: [
          'SAST и физическое извлечение',
          'Социальную инженерию и внешнюю DNS-разведку',
          'SCA и DAST',
          'DAST и нагрузочное тестирование оборудования'
        ],
        answer: 2,
        expEn: 'Software Composition Analysis (SCA) inspects third-party dependencies for known CVEs, while Dynamic Application Security Testing (DAST) probes the running application from the outside; SAST analyzes static source code.',
        expRu: 'SCA анализирует сторонние библиотеки и зависимости на известные CVE, а DAST тестирует уже запущенное приложение на уязвимости времени выполнения (тогда как SAST проверяет собственный исходный код).'
      },
      {
        num: 25,
        section: 'M22–M24 Gov/Test/CTI',
        topicRef: 'm23',
        qEn: 'Which statement accurately matches common security assessment tools to their primary function?',
        qRu: 'Какое утверждение корректно сопоставляет популярные инструменты оценки защищённости с их основным назначением?',
        options: [
          'Nessus discovers open ports only, while Nmap patches operating system kernels automatically.',
          'Nmap performs network/port discovery, Nessus conducts automated vulnerability scanning, OWASP ZAP tests running web apps, and sqlmap automates SQL injection testing.',
          'OWASP ZAP extracts RAM images for forensics, while sqlmap compiles static C++ code.',
          'Nmap acts as a SIEM log collector, while Nessus manages PKI certificate revocation lists.'
        ],
        optionsRu: [
          'Nessus только ищет открытые порты, а Nmap автоматически устанавливает патчи ядра ОС.',
          'Nmap выполняет сетевую разведку и сканирование портов, Nessus — автоматический поиск уязвимостей, OWASP ZAP тестирует веб-приложения, а sqlmap проверяет SQL-инъекции.',
          'OWASP ZAP снимает дампы ОЗУ для форензики, а sqlmap компилирует код на C++.',
          'Nmap служит коллектором логов SIEM, а Nessus управляет списками отзыва сертификатов PKI.'
        ],
        answer: 1,
        expEn: 'Each tool has a distinct role: Nmap maps hosts/ports/services, Nessus checks configurations and versions against vulnerability databases, OWASP ZAP proxies and tests web apps (DAST), and sqlmap tests SQL injection.',
        expRu: 'Каждый инструмент решает свою задачу: Nmap сканирует сеть и порты, Nessus сопоставляет конфигурации с базой уязвимостей, OWASP ZAP тестирует веб-приложения (DAST), а sqlmap автоматизирует проверку SQL-инъекций.'
      },
      {
        num: 26,
        section: 'M22–M24 Gov/Test/CTI',
        topicRef: 'ref-logic',
        qEn: 'What distinguishes a penetration test from a vulnerability assessment, and what must happen in the very first stage of a penetration test?',
        qRu: 'Чем тестирование на проникновение (пентест) отличается от оценки уязвимостей, и что происходит на самом первом этапе пентеста?',
        options: [
          'A pentest actively exploits weaknesses with permission rather than only identifying them, and its first stage is planning and defining scope.',
          'A vulnerability assessment exploits databases without permission, and a pentest starts directly with final report writing.',
          'A vulnerability assessment guarantees 100% immunity from attacks, while a pentest starts with hardware replacement.',
          'Both tools automatically patch every zero-day vulnerability during the initial port scan.'
        ],
        optionsRu: [
          'Пентест с официального разрешения активно эксплуатирует слабые места, а не только находит их, и начинается с планирования и определения границ (scope).',
          'Оценка уязвимостей взламывает базы без разрешения, а пентест сразу начинается с написания отчёта.',
          'Оценка уязвимостей даёт 100% защиту от атак, а пентест начинается с замены оборудования.',
          'Оба подхода автоматически закрывают все уязвимости нулевого дня во время первичного сканирования портов.'
        ],
        answer: 0,
        expEn: 'A vulnerability scanner identifies and ranks potential flaws, whereas a penetration test legally attempts exploitation after formal planning, authorization, and scoping.',
        expRu: 'Сканер уязвимостей лишь выявляет потенциальные слабые места, тогда как пентест легально проверяет возможность их эксплуатации, начиная с этапа планирования и согласования правил.'
      },
      {
        num: 27,
        section: 'M22–M24 Gov/Test/CTI',
        topicRef: 'm24',
        qEn: 'In Cyber Threat Intelligence (CTI), how do STIX and TAXII complement each other, and how does an Indicator of Attack (IoA) differ from an Indicator of Compromise (IoC)?',
        qRu: 'Как в киберразведке угроз (CTI) дополняют друг друга STIX и TAXII, и чем индикатор атаки (IoA) отличается от индикатора компрометации (IoC)?',
        options: [
          'STIX is a firewall rule format and TAXII is a disk imaging tool; IoA is a static file hash and IoC is an analyst hunch.',
          'TAXII defines JSON threat objects and STIX sends emails; IoC predicts future attacker intent and IoA records past malware hashes.',
          'STIX structures threat intelligence data and TAXII transports it; an IoC is a retrospective forensic artifact whereas an IoA focuses on real-time behavioral intent and execution.',
          'Both STIX and TAXII encrypt password databases; IoC and IoA are identical terms for IP blocklists.'
        ],
        optionsRu: [
          'STIX — формат правил брандмауэра, TAXII — утилита снятия образов диска; IoA — хеш файла, IoC — догадка аналитика.',
          'TAXII описывает JSON-объекты угроз, а STIX отправляет письма; IoC предсказывает намерения, а IoA фиксирует старые хеши.',
          'STIX структурирует данные разведки угроз, а TAXII служит протоколом их передачи; IoC — ретроспективный артефакт взлома, а IoA — поведенческий признак текущей атаки и намерений.',
          'Оба стандарта шифруют базы паролей; IoC и IoA — синонимы для чёрных списков IP.'
        ],
        answer: 2,
        expEn: 'STIX is the standardized representation format for CTI, TAXII is the application-layer transport protocol for exchanging STIX, IoCs capture static evidence of past intrusion, and IoAs detect active attacker behaviors.',
        expRu: 'STIX задаёт единый формат описания угроз, TAXII обеспечивает их обмен по сети, IoC фиксирует статические следы уже случившегося взлома, а IoA выявляет саму механику и поведение атаки в действии.'
      },
      {
        num: 28,
        section: 'M22–M24 Gov/Test/CTI',
        topicRef: 'm24',
        qEn: 'What are the primary roles of the MITRE ATT&CK knowledge base and sector-based ISACs (Information Sharing and Analysis Centers)?',
        qRu: 'Какую основную роль выполняют база знаний MITRE ATT&CK и отраслевые центры обмена информацией ISAC?',
        options: [
          'MITRE ATT&CK enforces GDPR fines in Europe, while ISACs manufacture hardware security modules.',
          'MITRE ATT&CK issues TLS certificates to banks, while ISACs operate public DNS root servers.',
          'MITRE ATT&CK replaces antivirus software on endpoints, while ISACs conduct criminal trials.',
          'MITRE ATT&CK catalogs observed adversary tactics and techniques, while ISACs enable trusted threat intelligence sharing across organizations in the same sector.'
        ],
        optionsRu: [
          'MITRE ATT&CK назначает штрафы по GDPR, а ISAC производят аппаратные модули HSM.',
          'MITRE ATT&CK выпускает сертификаты TLS для банков, а ISAC управляют корневыми серверами DNS.',
          'MITRE ATT&CK заменяет антивирусы на рабочих станциях, а ISAC проводят судебные процессы.',
          'MITRE ATT&CK систематизирует наблюдаемые тактики и техники злоумышленников, а ISAC обеспечивают доверенный обмен данными об угрозах внутри отрасли.'
        ],
        answer: 3,
        expEn: 'MITRE ATT&CK provides a common behavioral matrix of adversary tactics and techniques, while ISACs facilitate collaborative threat sharing among peers in sectors such as finance, health, or energy.',
        expRu: 'MITRE ATT&CK предоставляет общую матрицу тактик и техник атакующих, а отраслевые центры ISAC организуют доверенный обмен индикаторами и опытом между компаниями одного сектора.'
      },
      {
        num: 29,
        section: 'M25–M27 CVSS/Risk/IR',
        topicRef: 'm25',
        qEn: 'Why do security teams combine Server Profiling with Network Behavior Analysis (NBA) when monitoring production infrastructure?',
        qRu: 'Зачем команды ИБ сочетают профилирование серверов с анализом сетевого поведения (NBA) при мониторинге инфраструктуры?',
        options: [
          'To establish baselines of normal host and traffic behavior so unexpected ports, services, or lateral flows stand out quickly.',
          'To disable encryption on internal VLANs so packet inspection runs without certificates.',
          'To guarantee that zero-day vulnerabilities cannot execute in user space.',
          'To replace change management policies with automated daily server reboots.'
        ],
        optionsRu: [
          'Чтобы сформировать эталон нормальной работы хостов и трафика и быстро замечать аномальные порты, сервисы или боковое перемещение.',
          'Чтобы отключить шифрование во внутренних VLAN для ускорения инспекции пакетов.',
          'Чтобы гарантировать невозможность запуска уязвимостей нулевого дня в пространстве пользователя.',
          'Чтобы заменить регламент управления изменениями ежедневной автоматической перезагрузкой серверов.'
        ],
        answer: 0,
        expEn: 'Server profiling defines expected system baselines (open ports, processes, accounts), while NBA baselines network flows so deviations from normal patterns trigger investigation.',
        expRu: 'Профилирование серверов фиксирует эталонное состояние хоста (порты, процессы, учётки), а NBA отслеживает отклонения сетевых потоков от привычного профиля.'
      },
      {
        num: 30,
        section: 'M25–M27 CVSS/Risk/IR',
        topicRef: 'lec13',
        qEn: 'How do CVE, CWE, and the NVD differ in vulnerability management?',
        qRu: 'В чём различие между CVE, CWE и базой NVD в процессе управления уязвимостями?',
        options: [
          'CVE classifies abstract coding flaws, CWE lists specific product patches, and NVD issues exploit kits.',
          'NVD assigns proprietary vendor names, while CVE and CWE only track physical facility breaches.',
          'CVE identifies a specific disclosed vulnerability, CWE categorizes the underlying weakness type, and NVD enriches CVE records with severity scores and metadata.',
          'CWE replaces CVSS scoring entirely, while CVE and NVD track firewall rule changes.'
        ],
        optionsRu: [
          'CVE классифицирует абстрактные классы ошибок, CWE перечисляет патчи, а NVD публикует эксплойты.',
          'NVD присваивает коммерческие названия вендоров, а CVE и CWE фиксируют только физические взломы.',
          'CVE идентифицирует конкретную опубликованную уязвимость, CWE описывает класс лежащей в основе слабости, а NVD дополняет CVE оценками критичности и метаданными.',
          'CWE полностью заменяет шкалу CVSS, а CVE и NVD отслеживают изменения правил брандмауэров.'
        ],
        answer: 2,
        expEn: 'CVE assigns a unique ID to an individual vulnerability, CWE describes the general weakness category (e.g., SQL injection), and NIST NVD adds CVSS scores, CPEs, and references.',
        expRu: 'CVE даёт уникальный идентификатор конкретной уязвимости, CWE описывает общий тип слабости (например, SQL-инъекция), а NVD обогащает запись оценкой CVSS и списком затронутых продуктов.'
      },
      {
        num: 31,
        section: 'M25–M27 CVSS/Risk/IR',
        topicRef: 'lec13',
        qEn: 'Which structural enhancements distinguish CVSS v4.0 from CVSS v3.x?',
        qRu: 'Какие ключевые структурные изменения отличают CVSS v4.0 от CVSS v3.x?',
        options: [
          'CVSS v4.0 removes Environmental metrics and merges Confidentiality and Availability into a single field.',
          'CVSS v4.0 adds Attack Requirements (AT), splits Impact into Vulnerable System (VC/VI/VA) and Subsequent System (SC/SI/SA), and uses CVSS-BTE nomenclature.',
          'CVSS v4.0 eliminates the Base score and replaces it with annual financial loss estimates in dollars.',
          'CVSS v4.0 applies exclusively to cloud SaaS providers and removes Attack Vector (AV).'
        ],
        optionsRu: [
          'В CVSS v4.0 удалены метрики среды (Environmental), а конфиденциальность и доступность объединены в одно поле.',
          'В CVSS v4.0 добавлена метрика Attack Requirements (AT), воздействие разделено на уязвимую (VC/VI/VA) и последующую (SC/SI/SA) системы, а также введена номенклатура CVSS-BTE.',
          'CVSS v4.0 отменяет базовую оценку и заменяет её расчётом годового ущерба в долларах.',
          'CVSS v4.0 применяется только к облачным SaaS-сервисам и исключает вектор атаки (AV).'
        ],
        answer: 1,
        expEn: 'CVSS v4.0 introduces Attack Requirements (AT), separates Vulnerable vs Subsequent System impacts (VC/VI/VA and SC/SI/SA), renames Temporal to Threat, and labels composite scores such as CVSS-BTE.',
        expRu: 'CVSS v4.0 вводит требования к атаке (AT), разделяет ущерб для уязвимой (VC/VI/VA) и смежной/последующей (SC/SI/SA) систем, заменяет Temporal на Threat и использует обозначение CVSS-BTE.'
      },
      {
        num: 32,
        section: 'M25–M27 CVSS/Risk/IR',
        topicRef: 'lec13',
        qEn: 'Why do mature vulnerability management programs combine CVSS with EPSS, CISA KEV, and directives like BOD 26-04 rather than sorting solely by CVSS Base score?',
        qRu: 'Почему зрелые программы управления уязвимостями объединяют CVSS с EPSS, списком CISA KEV и директивами уровня BOD 26-04, а не сортируют патчи только по базовому баллу CVSS?',
        options: [
          'Because CVSS Base scores automatically expire after 30 days unless renewed by CISA.',
          'Because EPSS measures server CPU load while KEV tracks employee security awareness scores.',
          'Because BOD 26-04 prohibits patching any vulnerability rated below 9.0 on CVSS.',
          'Because CVSS Base measures theoretical technical severity, whereas EPSS predicts exploitation likelihood and KEV confirms active exploitation in the wild.'
        ],
        optionsRu: [
          'Потому что базовые оценки CVSS аннулируются через 30 дней без продления со стороны CISA.',
          'Потому что EPSS измеряет загрузку процессора, а KEV оценивает осведомлённость сотрудников.',
          'Потому что BOD 26-04 запрещает устранять любые уязвимости с оценкой CVSS ниже 9.0.',
          'Потому что базовый CVSS отражает теоретическую тяжесть, тогда как EPSS прогнозирует вероятность эксплуатации, а KEV фиксирует уже подтверждённые атаки в реальной среде.'
        ],
        answer: 3,
        expEn: 'Prioritizing by CVSS alone wastes effort on severe flaws nobody exploits; combining EPSS (probability), KEV (confirmed active abuse), and asset criticality directs remediation to real risk.',
        expRu: 'Сортировка только по CVSS не учитывает реальную активность угроз; сочетание EPSS (вероятность атаки), KEV (подтверждённая эксплуатация) и контекста актива фокусирует исправления на реальном риске.'
      },
      {
        num: 33,
        section: 'M25–M27 CVSS/Risk/IR',
        topicRef: 'lec13',
        qEn: 'What core vulnerability and operational failures caused the massive 2017 Equifax data breach?',
        qRu: 'Какие ключевые сбои в управлении уязвимостями и эксплуатации привели к масштабной утечке данных Equifax в 2017 году?',
        options: [
          'An unpatched Apache Struts vulnerability (CVE-2017-5638) combined with asset-inventory gaps and an expired inspection certificate that left intrusion traffic unseen for 76 days.',
          'An unencrypted USB drive left in a coffee shop that exposed all internal active directory passwords.',
          'A physical break-in at a cold recovery site where backup tapes were stolen before shredding.',
          'A misconfigured Wi-Fi guest network using WEP encryption at corporate headquarters.'
        ],
        optionsRu: [
          'Неустранённая уязвимость Apache Struts (CVE-2017-5638) в сочетании с пробелами в учёте активов и просроченным сертификатом инспекции трафика, из-за чего атака оставалась незамеченной 76 дней.',
          'Незашифрованная флешка, забытая сотрудником в кафе и содержавшая все пароли Active Directory.',
          'Физическое проникновение на холодный резервный объект и кража магнитных лент.',
          'Неверно настроенная гостевая сеть Wi-Fi с шифрованием WEP в главном офисе.'
        ],
        answer: 0,
        expEn: 'Equifax failed to locate and patch CVE-2017-5638 despite an available fix, and an expired TLS certificate on its traffic-inspection appliance blinded detection for 76 days.',
        expRu: 'Equifax не выявила и не обновила уязвимый компонент Apache Struts (CVE-2017-5638), а истёкший сертификат системы инспекции трафика скрывал эксфильтрацию на протяжении 76 дней.'
      },
      {
        num: 34,
        section: 'M25–M27 CVSS/Risk/IR',
        topicRef: 'm26',
        qEn: 'An asset is valued at $200,000. A specific outage threat has an Exposure Factor (EF) of 25% and an Annualized Rate of Occurrence (ARO) of 0.2 (once every 5 years). What are the SLE and ALE?',
        qRu: 'Стоимость актива составляет $200,000. Для угрозы сбоя коэффициент ущерба (EF) равен 25%, а годовая частота (ARO) — 0,2 (раз в 5 лет). Чему равны SLE и ALE?',
        options: [
          'SLE = $10,000; ALE = $50,000',
          'SLE = $50,000; ALE = $10,000',
          'SLE = $40,000; ALE = $8,000',
          'SLE = $200,000; ALE = $40,000'
        ],
        optionsRu: [
          'SLE = $10,000; ALE = $50,000',
          'SLE = $50,000; ALE = $10,000',
          'SLE = $40,000; ALE = $8,000',
          'SLE = $200,000; ALE = $40,000'
        ],
        answer: 1,
        expEn: 'Single Loss Expectancy (SLE) = Asset Value * EF = $200,000 * 0.25 = $50,000. Annualized Loss Expectancy (ALE) = SLE * ARO = $50,000 * 0.2 = $10,000.',
        expRu: 'Ожидание единичного ущерба (SLE) = $200,000 * 0,25 = $50,000. Ожидание годового ущерба (ALE) = SLE * ARO = $50,000 * 0,2 = $10,000.'
      },
      {
        num: 35,
        section: 'M25–M27 CVSS/Risk/IR',
        topicRef: 'm26',
        qEn: 'Before implementing a security control, a company calculates an ALE of $60,000. A proposed control reduces the ALE to $15,000 and costs $12,000 per year to operate. What is the net annual financial benefit of the control?',
        qRu: 'До внедрения меры защиты годовой ожидаемый ущерб (ALE) равен $60,000. Предлагаемый контроль снижает ALE до $15,000 и стоит $12,000 в год. Какова чистая годовая выгода от внедрения меры?',
        options: [
          '$15,000 net loss',
          '$45,000 net benefit',
          '$33,000 net benefit',
          '$27,000 net benefit'
        ],
        optionsRu: [
          'Чистый убыток $15,000',
          'Чистая выгода $45,000',
          'Чистая выгода $33,000',
          'Чистая выгода $27,000'
        ],
        answer: 2,
        expEn: 'Risk reduction value = ALE_before - ALE_after = $60,000 - $15,000 = $45,000. Subtracting the $12,000 annual safeguard cost gives a net annual benefit of $33,000.',
        expRu: 'Снижение ущерба составляет $60,000 - $15,000 = $45,000. После вычета годовой стоимости контроля ($12,000) чистая экономическая выгода равна $33,000.'
      },
      {
        num: 36,
        section: 'M25–M27 CVSS/Risk/IR',
        topicRef: 'ref-logic',
        qEn: 'Under the E-R-S-A risk treatment model, which action matches purchasing a cyber-insurance policy versus discontinuing an insecure legacy service completely?',
        qRu: 'Согласно модели обработки рисков E-R-S-A, какие варианты соответствуют покупке киберстрахования и полному отказу от небезопасного устаревшего сервиса?',
        options: [
          'Insurance = Eliminate; Discontinuing the service = Accept.',
          'Insurance = Reduce; Discontinuing the service = Share.',
          'Insurance = Accept; Discontinuing the service = Reduce.',
          'Insurance = Share; Discontinuing the service = Eliminate.'
        ],
        optionsRu: [
          'Страхование = Устранить (Eliminate); отказ от сервиса = Принять (Accept).',
          'Страхование = Снизить (Reduce); отказ от сервиса = Разделить (Share).',
          'Страхование = Принять (Accept); отказ от сервиса = Снизить (Reduce).',
          'Страхование = Разделить/передать (Share); отказ от сервиса = Устранить (Eliminate).'
        ],
        answer: 3,
        expEn: 'In E-R-S-A (Eliminate, Reduce, Share, Accept), cyber insurance transfers/shares financial impact with a third party, while removing the risky activity eliminates the risk source.',
        expRu: 'В схеме E-R-S-A (Eliminate, Reduce, Share, Accept) страхование передаёт/разделяет финансовый риск со страховщиком, а закрытие уязвимого сервиса полностью устраняет источник риска.'
      },
      {
        num: 37,
        section: 'M25–M27 CVSS/Risk/IR',
        topicRef: 'lec13',
        qEn: 'In a Business Impact Analysis (BIA), what do RPO, RTO, and MTD measure, and what mathematical relationship must hold for viable continuity planning?',
        qRu: 'Что измеряют показатели RPO, RTO и MTD в анализе влияния на бизнес (BIA), и какое соотношение должно выполняться при планировании непрерывности?',
        options: [
          'RPO is time to restore hardware, RTO is maximum tolerable data loss, and MTD must be smaller than RTO.',
          'RPO is maximum acceptable data loss, RTO is target time to restore operations, MTD is maximum tolerable downtime, and RTO must be less than MTD.',
          'RTO is backup frequency, RPO is insurance payout delay, and RPO must equal MTD.',
          'MTD measures network bandwidth, RTO measures encryption key length, and RPO must exceed RTO.'
        ],
        optionsRu: [
          'RPO — время замены серверов, RTO — допустимая потеря данных, а MTD должно быть меньше RTO.',
          'RPO — допустимая потеря данных во времени, RTO — целевое время восстановления сервиса, MTD — максимально допустимый простой, причём RTO < MTD.',
          'RTO — частота бэкапов, RPO — срок страховой выплаты, и RPO должно равняться MTD.',
          'MTD — пропускная способность сети, RTO — длина ключа шифрования, а RPO должно превышать RTO.'
        ],
        answer: 1,
        expEn: 'RPO defines how much data loss (time since last backup) is tolerable, RTO is the target recovery window, and MTD is the absolute outage ceiling—requiring RTO < MTD.',
        expRu: 'RPO задаёт допустимый интервал потери данных, RTO — целевое время восстановления работы, а MTD — предельный срок простоя до критического ущерба (обязательно RTO < MTD).'
      },
      {
        num: 38,
        section: 'M25–M27 CVSS/Risk/IR',
        topicRef: 'm26',
        qEn: 'How do Hot, Warm, and Cold disaster recovery sites differ in readiness, recovery speed, and ongoing cost?',
        qRu: 'Чем отличаются горячий (Hot), тёплый (Warm) и холодный (Cold) резервные объекты по готовности, скорости восстановления и стоимости содержания?',
        options: [
          'A Hot site has live equipment and synchronized data (fastest RTO, highest cost); a Warm site has hardware ready needing data restore; a Cold site is an empty powered facility (slowest RTO, lowest cost).',
          'A Cold site has real-time mirrored servers (fastest RTO); a Hot site has only empty desks and cooling.',
          'A Warm site requires building construction from scratch, whereas a Cold site switches over automatically within milliseconds.',
          'All three site types provide identical recovery speeds and differ only in physical building temperature.'
        ],
        optionsRu: [
          'Горячий объект оснащён работающим оборудованием и актуальными данными (минимальный RTO, максимальная цена); тёплый имеет технику, но требует загрузки бэкапов; холодный — лишь помещение с коммуникациями (долгий RTO, низкая цена).',
          'Холодный объект имеет зеркальные серверы в реальном времени (быстрейший RTO), а горячий — только пустые столы.',
          'Тёплый объект требует постройки здания с нуля, а холодный переключается автоматически за миллисекунды.',
          'Все три типа площадок дают одинаковую скорость восстановления и различаются лишь температурой в серверной.'
        ],
        answer: 0,
        expEn: 'Disaster recovery sites trade cost for recovery speed: Hot sites are pre-synced and ready immediately, Warm sites hold hardware needing backup restoration, and Cold sites provide only basic space and utilities.',
        expRu: 'Резервные площадки балансируют цену и скорость восстановления: Hot site готов к мгновенному переключению, Warm site содержит оборудование без свежих данных, а Cold site — только подготовленное помещение.'
      },
      {
        num: 39,
        section: 'M25–M27 CVSS/Risk/IR',
        topicRef: 'ref-logic',
        qEn: 'A security team uses multifactor authentication to stop credential misuse, an IDS to alert on suspicious lateral traffic, a patch script to fix breached hosts, and write-protected logs to support legal proceedings. Which control categories do these represent in order?',
        qRu: 'Команда использует MFA для предотвращения несанкционированного входа, IDS для обнаружения подозрительного трафика, скрипт обновления для восстановления систем и неизменяемые журналы для расследования. К каким категориям контролей они относятся по порядку?',
        options: [
          'Detective, Preventive, Forensic, Corrective',
          'Corrective, Forensic, Preventive, Detective',
          'Preventive, Detective, Corrective, Forensic',
          'Forensic, Corrective, Detective, Preventive'
        ],
        optionsRu: [
          'Детективный, превентивный, форензический, корректирующий',
          'Корректирующий, форензический, превентивный, детективный',
          'Превентивный, детективный, корректирующий, форензический',
          'Форензический, корректирующий, детективный, превентивный'
        ],
        answer: 2,
        expEn: 'MFA prevents unauthorized access beforehand (Preventive), IDS flags suspicious activity (Detective), patching repairs damaged state (Corrective), and tamper-evident logs preserve evidence (Forensic).',
        expRu: 'MFA предотвращает взлом заранее (превентивный), IDS выявляет аномалии (детективный), исправление устраняет последствия (корректирующий), а защищённые логи сохраняют доказательства (форензический).'
      },
      {
        num: 40,
        section: 'M25–M27 CVSS/Risk/IR',
        topicRef: 'lec13',
        qEn: 'In the STRIDE threat modeling framework, which threat category directly violates Non-repudiation, and which violates Authorization?',
        qRu: 'В модели угроз STRIDE какая категория угроз напрямую нарушает свойство неотказуемости (Non-repudiation), а какая — авторизацию (Authorization)?',
        options: [
          'Spoofing violates Non-repudiation; Information Disclosure violates Authorization.',
          'Tampering violates Non-repudiation; Denial of Service violates Authorization.',
          'Information Disclosure violates Non-repudiation; Spoofing violates Authorization.',
          'Repudiation violates Non-repudiation; Elevation of Privilege violates Authorization.'
        ],
        optionsRu: [
          'Spoofing (подмена) нарушает неотказуемость; Information Disclosure — авторизацию.',
          'Tampering (искажение) нарушает неотказуемость; Denial of Service — авторизацию.',
          'Information Disclosure нарушает неотказуемость; Spoofing — авторизацию.',
          'Repudiation (отказ от действий) нарушает неотказуемость; Elevation of Privilege (повышение привилегий) — авторизацию.'
        ],
        answer: 3,
        expEn: 'STRIDE maps cleanly to security properties: Spoofing -> Authentication, Tampering -> Integrity, Repudiation -> Non-repudiation, Info Disclosure -> Confidentiality, DoS -> Availability, Elevation of Privilege -> Authorization.',
        expRu: 'В STRIDE каждая угроза соответствует нарушаемому свойству: Repudiation — неотказуемость, Elevation of Privilege — авторизация (а Spoofing — аутентификация, Tampering — целостность, Info Disclosure — конфиденциальность, DoS — доступность).'
      },
      {
        num: 41,
        section: 'M25–M27 CVSS/Risk/IR',
        topicRef: 'lec13',
        qEn: 'What do the final two digits ("-1-0") represent in the modern 3-2-1-1-0 ransomware-resilient backup rule?',
        qRu: 'Что означают две последние цифры («-1-0») в современном правиле резервного копирования 3-2-1-1-0 для защиты от программ-вымогателей?',
        options: [
          'At least 1 immutable or offline (air-gapped) copy, and 0 errors verified during test restores.',
          'At most 1 unencrypted local copy, and 0 offsite backups required.',
          '1 annual full backup only, and 0 incremental backups per month.',
          '1 cloud provider administrator password shared by all teams, and 0 multi-factor prompts.'
        ],
        optionsRu: [
          'Как минимум 1 неизменяемая (immutable) или автономная (офлайн) копия и 0 ошибок при регулярном тестовом восстановлении.',
          'Максимум 1 незашифрованная локальная копия и 0 удалённых площадок.',
          '1 полный бэкап в год и 0 инкрементальных копий в месяц.',
          '1 общий пароль администратора облака и 0 проверок многофакторной аутентификации.'
        ],
        answer: 0,
        expEn: '3-2-1-1-0 stands for 3 copies of data, on 2 different media, 1 offsite, 1 offline or immutable copy that ransomware cannot encrypt, and 0 errors confirmed by restore testing.',
        expRu: 'Правило 3-2-1-1-0 требует 3 копии, на 2 типах носителей, 1 копию вне площадки, 1 изолированную или неизменяемую копию (защита от шифровальщиков) и 0 ошибок при проверке восстановления.'
      },
      {
        num: 42,
        section: 'M25–M27 CVSS/Risk/IR',
        topicRef: 'm27',
        qEn: 'According to RFC 3227 (Order of Volatility), in what sequence should a digital forensics responder collect evidence from a live compromised server?',
        qRu: 'Согласно RFC 3227 (порядок волатильности/летучести данных), в какой последовательности криминалист должен собирать доказательства с работающего взломанного сервера?',
        options: [
          'Archival tape backups -> hard disk -> temporary files -> RAM -> CPU registers/cache.',
          'CPU registers/cache -> RAM (routing/process tables) -> temporary file systems -> disk -> remote logs -> archival media.',
          'Hard disk -> remote SIEM logs -> CPU cache -> RAM.',
          'Physical photographs -> archival backups -> hard disk -> live network state.'
        ],
        optionsRu: [
          'Архивные ленты -> жёсткий диск -> временные файлы -> ОЗУ -> регистры и кэш ЦП.',
          'Регистры/кэш ЦП -> ОЗУ (таблицы маршрутизации и процессов) -> временные ФС -> диск -> удалённые логи -> архивные носители.',
          'Жёсткий диск -> удалённые логи SIEM -> кэш ЦП -> ОЗУ.',
          'Фотографии помещения -> архивные копии -> жёсткий диск -> активные сетевые соединения.'
        ],
        answer: 1,
        expEn: 'RFC 3227 mandates collecting the most volatile data first—registers/cache and main memory disappear immediately on power loss, whereas disks and archival media persist.',
        expRu: 'RFC 3227 предписывает начинать сбор с наиболее летучих данных (регистры, кэш, ОЗУ и активные таблицы), которые исчезнут при выключении, и лишь затем переходить к дискам и архивам.'
      },
      {
        num: 43,
        section: 'M25–M27 CVSS/Risk/IR',
        topicRef: 'lec07',
        qEn: 'Why might an incident responder perform live acquisition before shutting down a server for static sector-by-sector disk imaging?',
        qRu: 'Почему специалист по реагированию может сначала выполнить «живой» сбор данных (live acquisition), а уже затем выключить сервер для статического побитового копирования диска?',
        options: [
          'Because static imaging automatically deletes all unallocated disk sectors on Linux systems.',
          'Because live acquisition converts proprietary databases into readable CSV spreadsheets automatically.',
          'Because shutting down a server permanently erases BitLocker recovery partitions.',
          'Because live acquisition captures volatile RAM artifacts—such as running processes, active network sockets, and in-memory encryption keys—that are lost upon power-off.'
        ],
        optionsRu: [
          'Потому что статическое копирование автоматически удаляет нераспределённое пространство на дисках Linux.',
          'Потому что живой сбор автоматически преобразует любые базы данных в таблицы CSV.',
          'Потому что выключение сервера безвозвратно стирает разделы восстановления BitLocker.',
          'Потому что живой сбор позволяет сохранить содержимое ОЗУ — запущенные процессы, открытые сокеты и ключи шифрования в памяти, которые пропадут после отключения питания.'
        ],
        answer: 3,
        expEn: 'Powering off a machine destroys volatile RAM state (memory-resident malware, decrypted keys, open connections), so responders acquire RAM live before taking a static write-blocked disk image.',
        expRu: 'При выключении питания теряется содержимое ОЗУ (бесфайловые зловреды, ключи шифрования, сетевые сессии), поэтому сначала снимают дамп памяти, а затем делают побитовый образ диска через блокиратор записи.'
      },
      {
        num: 44,
        section: 'M25–M27 CVSS/Risk/IR',
        topicRef: 'm27',
        qEn: 'When examining a mobile device in forensic investigations, what is the key advantage of Physical extraction over Logical extraction?',
        qRu: 'В чём заключается главное преимущество физического извлечения данных (Physical extraction) мобильного устройства по сравнению с логическим (Logical extraction)?',
        options: [
          'Physical extraction requires zero specialized tools and can be performed remotely over SMS.',
          'Logical extraction copies unallocated flash sectors, whereas physical extraction only reads active contact lists.',
          'Physical extraction creates a raw bit-for-bit image that can recover deleted files and unallocated space, whereas logical extraction only pulls active OS-accessible data.',
          'Logical extraction bypasses hardware encryption automatically, whereas physical extraction alters user timestamps.'
        ],
        optionsRu: [
          'Физическое извлечение не требует специальных инструментов и выполняется удалённо по SMS.',
          'Логическое извлечение копирует нераспределённые секторы памяти, а физическое читает только список контактов.',
          'Физическое извлечение создаёт сырой побитовый образ и способно восстановить удалённые файлы и нераспределённое пространство, тогда как логическое получает лишь активные данные через API ОС.',
          'Логическое извлечение автоматически обходит аппаратное шифрование, а физическое меняет метки времени.'
        ],
        answer: 2,
        expEn: 'Logical extraction uses standard OS APIs to pull active user files, while physical extraction captures raw flash memory bits, enabling recovery of deleted artifacts and hidden partitions.',
        expRu: 'Логическое извлечение запрашивает активные данные через интерфейсы ОС, а физическое копирует сырую память устройства, позволяя восстанавливать удалённые файлы и скрытые области.'
      },
      {
        num: 45,
        section: 'M25–M27 CVSS/Risk/IR',
        topicRef: 'm27',
        qEn: 'What two practices ensure digital evidence remains authentic, unaltered, and legally admissible from collection through courtroom presentation?',
        qRu: 'Какие две практики обеспечивают подлинность, неизменность и юридическую допустимость цифровых доказательств от момента изъятия до представления в суде?',
        options: [
          'Maintaining a documented Chain of Custody and computing cryptographic hashes (such as SHA-256) at collection and verification.',
          'Editing timestamps into local time zones directly on the original hard drive and emailing screenshots.',
          'Formatting the suspect drive after copying selected PDFs and storing them in a shared folder.',
          'Running antivirus cleanup on the evidence disk before creating a forensic copy.'
        ],
        optionsRu: [
          'Ведение документированной цепочки сохранности (Chain of Custody) и расчёт криптографических хешей (например, SHA-256) при изъятии и каждой проверке.',
          'Перевод временных меток в локальный часовой пояс прямо на исходном диске и пересылка скриншотов по почте.',
          'Форматирование диска подозреваемого после копирования нужных PDF-файлов в общую папку.',
          'Запуск антивирусной очистки на диске с уликами до снятия криминалистического образа.'
        ],
        answer: 0,
        expEn: 'Chain of Custody tracks every person and transfer touching the evidence, while cryptographic hashing proves the forensic copy matches the original bit-for-bit without tampering.',
        expRu: 'Цепочка сохранности (Chain of Custody) фиксирует каждое перемещение и лицо, имевшее доступ к носителю, а криптографическое хеширование доказывает побитовую неизменность образа.'
      },
      {
        num: 46,
        section: 'M25–M27 CVSS/Risk/IR',
        topicRef: 'm27',
        qEn: 'In the 7-stage Lockheed Martin Cyber Kill Chain, which stage occurs immediately before Delivery, and why does defending early in the chain reduce organizational impact?',
        qRu: 'В 7-этапной модели Cyber Kill Chain какой этап предшествует этапу доставки (Delivery), и почему прерывание цепочки на ранних этапах снижает ущерб?',
        options: [
          'Installation precedes Delivery; stopping it early eliminates the need for network firewalls.',
          'Weaponization precedes Delivery; disrupting earlier stages blocks the attack before payload execution, persistence, or Actions on Objectives occur.',
          'Command and Control precedes Delivery; early disruption automatically patches all legacy software.',
          'Exploitation precedes Delivery; breaking it early encrypts all adversary external servers.'
        ],
        optionsRu: [
          'Установка (Installation) предшествует доставке; раннее прерывание отменяет необходимость в межсетевых экранах.',
          'Вооружение (Weaponization) предшествует доставке; блокировка на ранних этапах останавливает атаку до запуска полезной нагрузки, закрепления и достижения цели (Actions on Objectives).',
          'Управление (C2) предшествует доставке; раннее прерывание автоматически обновляет всё устаревшее ПО.',
          'Эксплуатация (Exploitation) предшествует доставке; её блокировка шифрует внешние серверы атакующего.'
        ],
        answer: 1,
        expEn: 'The 7 stages are Reconnaissance, Weaponization, Delivery, Exploitation, Installation, Command & Control, and Actions on Objectives; breaking the chain before Exploitation prevents persistence and data theft.',
        expRu: 'Семь этапов Cyber Kill Chain: разведка, вооружение, доставка, эксплуатация, установка, C2 и действия на цели; остановка атаки до эксплуатации предотвращает закрепление и ущерб.'
      },
      {
        num: 47,
        section: 'M25–M27 CVSS/Risk/IR',
        topicRef: 'm27',
        qEn: 'What are the four core vertices of the Diamond Model of Intrusion Analysis?',
        qRu: 'Какие четыре базовые вершины составляют «Бриллиантовую модель» анализа вторжений (Diamond Model)?',
        options: [
          'Prevention, Detection, Containment, and Recovery',
          'Confidentiality, Integrity, Availability, and Non-repudiation',
          'Adversary, Capability, Infrastructure, and Victim',
          'Planning, Scanning, Exploitation, and Reporting'
        ],
        optionsRu: [
          'Предотвращение, обнаружение, сдерживание и восстановление',
          'Конфиденциальность, целостность, доступность и неотказуемость',
          'Противник (Adversary), возможности/инструменты (Capability), инфраструктура (Infrastructure) и жертва (Victim)',
          'Планирование, сканирование, эксплуатация и отчётность'
        ],
        answer: 2,
        expEn: 'The Diamond Model connects four vertices—Adversary, Capability, Infrastructure, and Victim—so analysts can pivot from one known artifact (e.g., an IP or tool) to uncover related campaign elements.',
        expRu: 'Модель Diamond связывает четыре вершины — Противника, Возможности, Инфраструктуру и Жертву, — позволяя аналитикам переходить от одного известного артефакта к раскрытию всей кампании.'
      },
      {
        num: 48,
        section: 'M25–M27 CVSS/Risk/IR',
        topicRef: 'lec12',
        qEn: 'How do SANS PICERL and NIST SP 800-61 Rev. 3 (2025) structure incident response lifecycles?',
        qRu: 'Как модели SANS PICERL и NIST SP 800-61 Rev. 3 (2025) структурируют жизненный цикл реагирования на инциденты?',
        options: [
          'Both models consist of a single step called Containment and forbid post-incident reviews.',
          'SANS PICERL applies only to physical fires, while NIST SP 800-61r3 replaces all encryption standards.',
          'NIST SP 800-61r3 removes the Detect phase entirely, while SANS PICERL places Lessons Learned before Preparation.',
          'SANS PICERL defines 6 sequential phases (Preparation, Identification, Containment, Eradication, Recovery, Lessons Learned), while NIST SP 800-61r3 integrates incident response into the 6 functions of NIST CSF 2.0.'
        ],
        optionsRu: [
          'Обе модели состоят из одного шага сдерживания и запрещают пост-инцидентный разбор.',
          'SANS PICERL применяется только к пожарам, а NIST SP 800-61r3 заменяет все стандарты шифрования.',
          'NIST SP 800-61r3 полностью исключает обнаружение, а SANS PICERL ставит уроки раньше подготовки.',
          'SANS PICERL задаёт 6 последовательных этапов (подготовка, идентификация, сдерживание, устранение, восстановление, уроки), а NIST SP 800-61r3 встраивает IR в 6 функций NIST CSF 2.0.'
        ],
        answer: 3,
        expEn: 'SANS PICERL structures IR as Preparation, Identification, Containment, Eradication, Recovery, and Lessons Learned, while NIST SP 800-61 Rev. 3 aligns IR practices directly with NIST CSF 2.0 (Govern, Identify, Protect, Detect, Respond, Recover).',
        expRu: 'SANS PICERL описывает классические 6 фаз реагирования, тогда как обновлённый NIST SP 800-61 Rev. 3 (2025) интегрирует процессы управления инцидентами в 6 функций NIST CSF 2.0.'
      },
      {
        num: 49,
        section: 'M25–M27 CVSS/Risk/IR',
        topicRef: 'm27',
        qEn: 'During an active ransomware outbreak, a responder disconnects infected subnets to stop propagation, then removes persistence mechanisms and reimages compromised systems before bringing services back online under close monitoring. Which phases do these actions represent?',
        qRu: 'Во время атаки шифровальщика специалист отключает заражённые подсети для остановки распространения, удаляет механизмы закрепления и переустанавливает чистые образы, после чего возвращает сервисы под усиленным наблюдением. Какие фазы здесь описаны?',
        options: [
          'Preparation followed by Lessons Learned',
          'Containment, followed by Eradication and Recovery',
          'Reconnaissance followed by Weaponization',
          'Risk Acceptance followed by Static Hashing'
        ],
        optionsRu: [
          'Подготовка, а затем извлечение уроков',
          'Сдерживание (Containment), затем устранение (Eradication) и восстановление (Recovery)',
          'Разведка, а затем вооружение',
          'Принятие риска, а затем статическое хеширование'
        ],
        answer: 1,
        expEn: 'Isolating subnets limits blast radius (Containment), wiping persistence and malware removes the root cause (Eradication), and rebuilding/monitoring restores normal business operations (Recovery).',
        expRu: 'Изоляция подсетей ограничивает масштаб инцидента (Containment), удаление вредоноса и следов закрепления убирает причину (Eradication), а ввод чистых систем под мониторингом возвращает работу в норму (Recovery).'
      },
      {
        num: 50,
        section: 'M25–M27 CVSS/Risk/IR',
        topicRef: 'lec12',
        qEn: 'What key security and governance lessons emerge from the 2017 Maersk NotPetya incident and the 2016 Uber data breach cover-up?',
        qRu: 'Какие ключевые уроки в области безопасности и управления вытекают из инцидента Maersk (NotPetya, 2017) и сокрытия утечки Uber (2016)?',
        options: [
          'Maersk proved that antivirus software prevents all wiper attacks, while Uber proved bug bounties exempt firms from breach laws.',
          'Maersk showed that offline backups are unnecessary in cloud environments, while Uber showed encryption keys should be deleted after every shift.',
          'Maersk highlighted the critical value of network segmentation and offline/air-gapped Active Directory backups, while Uber showed that concealing a breach as a bug bounty brings severe legal and regulatory penalties.',
          'Both cases proved that cyber insurance eliminates the need for incident response playbooks and executive disclosure.'
        ],
        optionsRu: [
          'Случай Maersk доказал, что антивирус защищает от любых вайперов, а Uber — что программы bug bounty освобождают от законов об утечках.',
          'Maersk показал ненужность офлайн-бэкапов в облаке, а Uber — необходимость удалять ключи шифрования после каждой смены.',
          'Кейс Maersk показал жизненную важность сегментации сети и автономных резервных копий Active Directory, а кейс Uber — что маскировка утечки под выплату bug bounty ведёт к тяжёлым юридическим последствиям.',
          'Оба примера показали, что киберстрахование отменяет необходимость планов реагирования и уведомления регуляторов.'
        ],
        answer: 2,
        expEn: 'Maersk lost virtually its entire AD infrastructure except for one offline domain controller in Ghana, underscoring segmentation and offline backups; Uber faced criminal and regulatory fallout after disguising a 57M-record breach as a bug bounty payout.',
        expRu: 'Maersk потеряла почти всю инфраструктуру AD и восстановилась благодаря единственному отключённому от сети контроллеру в Гане (урок сегментации и офлайн-копий), а сокрытие утечки Uber 57 млн записей под видом bug bounty привело к судебному преследованию.'
      }
    ]
  });
})();
