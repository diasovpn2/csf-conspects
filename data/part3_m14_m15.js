(function () {
  'use strict';

  window.CSF_TOPICS = window.CSF_TOPICS || [];

  // =========================================================================
  // M14: Access Control Lists (ACLs)
  // =========================================================================
  window.CSF_TOPICS.push({
    id: 'm14',
    part: 'part3',
    code: 'M14',
    lectures: [],
    titleEn: 'Access Control Lists (ACLs)',
    titleRu: 'Списки контроля доступа (ACL)',
    summaryEn: 'Sequential lists of permit and deny statements (ACEs) used by Cisco routers for stateless Layer 3-4 packet filtering. Covers the six ACL tasks, top-down first-match processing, implicit deny any, inbound vs. outbound logic and the 3P rule, standard vs. extended IPv4 ranges and placement, wildcard masks and subnet summarization, numbered and named CLI, TCP established, editing via sequence numbers, VTY access-class, anti-spoofing, ICMP/SNMP hardening, and IPv6 ACLs.',
    summaryRu: 'Последовательные списки правил permit и deny (ACE), с помощью которых маршрутизаторы Cisco выполняют фильтрацию пакетов без учёта состояния (stateless) на уровнях 3-4. Разбираются шесть задач ACL, обработка сверху вниз до первого совпадения, неявный запрет (implicit deny), логика inbound/outbound и правило 3P, стандартные и расширенные диапазоны и размещение, wildcard-маски и суммирование подсетей, номерной и именованный CLI, TCP established, редактирование по sequence numbers, защита VTY, anti-spoofing, фильтрация ICMP/SNMP и IPv6 ACL.',
    tags: ['acl', 'ace', 'wildcard', 'packet-filtering', 'implicit-deny', '3p-rule', 'established', 'access-class', 'anti-spoofing', 'ipv6-acl'],
    sections: [
      {
        id: 'm14-1',
        num: '14.1',
        titleEn: 'Purpose, 6 ACL Tasks, ACEs & Top-Down Decision Flowchart',
        titleRu: 'Назначение ACL, 6 задач, ACE и алгоритм принятия решения сверху вниз',
        en: '<p>An <strong>Access Control List (ACL)</strong> is an ordered, sequential series of Cisco IOS commands (<code>permit</code> or <code>deny</code> statements) that filter packets based on information found in the packet header. By default, a router has <strong>no ACLs configured</strong>, and creating an ACL globally does nothing until it is applied to an interface or line. Each individual statement inside an ACL is called an <strong>Access Control Entry (ACE)</strong> (also referred to as an ACL statement). The act of comparing a packet against each ACE in order to decide whether to forward or drop it is called <strong>packet filtering</strong>, operating at <strong>Layer 3 (Network)</strong> and <strong>Layer 4 (Transport)</strong>.</p>' +
          '<p><strong>The 6 core tasks of ACLs (per Cisco):</strong></p>' +
          '<ol>' +
          '<li><strong>Limit network traffic to increase network performance:</strong> For example, blocking high-bandwidth video traffic to reduce link congestion.</li>' +
          '<li><strong>Provide traffic flow control:</strong> Restricting routing updates so they are accepted only from known, trusted routing neighbors on designated links.</li>' +
          '<li><strong>Provide a basic level of security for network access:</strong> Restricting access to sensitive internal networks (e.g., only authorized hosts reach HR).</li>' +
          '<li><strong>Filter traffic based on traffic type:</strong> Permitting business protocols like email while denying insecure ones like Telnet.</li>' +
          '<li><strong>Screen hosts to permit or deny access to network services:</strong> Allowing or blocking FTP or HTTP access for specific user groups.</li>' +
          '<li><strong>Provide priority to certain classes of network traffic:</strong> When paired with <strong>QoS</strong>, the ACL <em>identifies/classifies</em> priority traffic such as voice, and QoS performs the prioritization.</li>' +
          '</ol>' +
          '<p>Beyond packet filtering, ACLs are an integral building block inside <strong>NAT</strong> (identifying addresses to translate), <strong>Zone-Based Policy Firewalls (ZPF)</strong> (via <code>match access-group</code>), and <strong>VPNs</strong> (defining interesting traffic to encrypt).</p>' +
          '<p><strong>Router Routing vs. ACL Decision Logic (3 Ironclad Rules):</strong></p>' +
          '<ul>' +
          '<li><strong>Top-down sequential evaluation:</strong> The router compares packet header fields against ACEs strictly from the first line downward.</li>' +
          '<li><strong>First match wins:</strong> As soon as a packet matches an ACE, the router immediately executes that <code>permit</code> or <code>deny</code> and <strong>stops evaluating the rest of the list</strong>. A packet denied by an earlier ACE can never be rescued by a later <code>permit</code>, so ACEs must be ordered from <em>most specific to most general</em>.</li>' +
          '<li><strong>Implicit deny any:</strong> Every ACL ends with an invisible, unshown final rule: <code>deny any</code> (standard) or <code>deny ip any any</code> (extended). Any packet matching none of the explicit ACEs is discarded. Therefore, every ACL must contain at least one <code>permit</code> statement, or it blocks 100% of traffic.</li>' +
          '</ul>',
        ru: '<p><strong>Список контроля доступа (Access Control List, ACL)</strong> — это упорядоченный последовательный набор команд Cisco IOS (строк <code>permit</code> или <code>deny</code>), который фильтрует пакеты на основе информации в заголовке пакета. По умолчанию на маршрутизаторе <strong>ACL нет</strong>, а просто созданный список ничего не фильтрует, пока не применён к интерфейсу или линии. Каждая отдельная строка списка называется <strong>ACE (Access Control Entry)</strong> или ACL statement. Сравнение пакета с каждой ACE по порядку называется <strong>пакетной фильтрацией (packet filtering)</strong> и работает на <strong>уровне 3 (Network)</strong> и <strong>уровне 4 (Transport)</strong>.</p>' +
          '<p><strong>Шесть основных задач ACL (по курсу Cisco):</strong></p>' +
          '<ol>' +
          '<li><strong>Ограничение трафика ради повышения производительности сети:</strong> например, блокировка тяжёлого видеопотока для разгрузки канала.</li>' +
          '<li><strong>Управление потоком трафика (flow control):</strong> разрешение обновлений маршрутизации только от известных источников на нужных каналах.</li>' +
          '<li><strong>Базовый уровень безопасности доступа к сетям:</strong> разрешение входа в конфиденциальную подсеть (например, HR) только авторизованным хостам.</li>' +
          '<li><strong>Фильтрация по типу трафика:</strong> разрешение почтового трафика при запрете Telnet.</li>' +
          '<li><strong>Контроль доступа хостов к сетевым сервисам:</strong> предоставление или запрет FTP/HTTP определённым группам пользователей.</li>' +
          '<li><strong>Приоритизация классов трафика:</strong> в связке с <strong>QoS</strong> список ACL только <em>распознаёт/классифицирует</em> голосовой трафик, а ускоряет его уже сам QoS.</li>' +
          '</ol>' +
          '<p>Помимо фильтрации пакетов, ACL являются неотъемлемой частью <strong>NAT</strong> (какие адреса транслировать), <strong>Zone-Based Firewall (ZPF)</strong> (внутри class-map) и <strong>VPN</strong> (какой трафик шифровать).</p>' +
          '<p><strong>Маршрутизация против ACL — три железных правила обработки:</strong></p>' +
          '<ul>' +
          '<li><strong>Сверху вниз (top-down):</strong> роутер сравнивает поля пакета со строками ACE строго по порядку сверху вниз.</li>' +
          '<li><strong>Первое совпадение окончательно (first match wins):</strong> при первом совпадении роутер сразу выполняет <code>permit</code> или <code>deny</code> и <strong>прекращает чтение списка</strong>. Пакет, отброшенный верхней строкой, никогда не будет разрешён нижней, поэтому строки пишут <em>от самого конкретного к самому общему</em>.</li>' +
          '<li><strong>Неявный запрет (implicit deny any):</strong> в конце каждого ACL находится невидимая строка <code>deny any</code> (или <code>deny ip any any</code>). Любой пакет, не совпавший ни с одной строкой, отбрасывается. Поэтому в ACL нужен хотя бы один <code>permit</code>, иначе заблокируется весь трафик.</li>' +
          '</ul>',
        table: {
          captionEn: 'The 6 Core Tasks of ACLs & Core Terminology',
          captionRu: 'Шесть основных задач ACL и базовые определения',
          headersEn: ['Task / Term', 'Role in Cisco IOS', 'Key Exam Distinction'],
          headersRu: ['Задача / Термин', 'Роль в Cisco IOS', 'Важный нюанс на экзамене'],
          rows: [
            ['ACL vs. ACE', 'ACL = full sequential list; ACE = single permit/deny line', 'Router has NO ACLs out of the box; unapplied ACL does nothing'],
            ['Task 1: Performance', 'Limit traffic (e.g., drop video)', 'ACLs filter packets; routing table still picks the best path'],
            ['Task 2: Flow Control', 'Restrict routing protocol updates', 'Permits updates only from known neighbors'],
            ['Task 3-5: Security & Services', 'Access to networks, traffic types (mail vs Telnet), FTP/HTTP', 'Operates at L3 (IP) and L4 (TCP/UDP ports), NOT L2 MAC or L7 payload'],
            ['Task 6: Priority / QoS', 'Identifies traffic classes (e.g., voice)', 'ACL only classifies traffic; QoS performs prioritization'],
            ['Implicit Deny', 'Hidden final deny any / deny ip any any', 'ACL with only deny lines blocks 100% of traffic']
          ]
        },
        code: {
          label: 'Router Routing + ACL Decision Flowchart',
          content: 'Packet arrives on Interface X\n' +
            '  |\n' +
            '  +--> [Inbound ACL configured on X?] --NO--> [Routing Table Lookup]\n' +
            '  |                                                    |\n' +
            ' YES                                                   v\n' +
            '  |                                          Determine Exit Interface Y\n' +
            '  v                                                    |\n' +
            'Read ACE 1 -> ACE 2 -> ... -> ACE N                    v\n' +
            '  |-- First Match = PERMIT -----------------> [Routing Table Lookup]\n' +
            '  |-- First Match = DENY   --> DROP (no routing lookup!)\n' +
            '  |-- No Match (Implicit Deny) --> DROP\n\n' +
            '[After Routing Lookup] -> Packet routed to Exit Interface Y\n' +
            '  |\n' +
            '  +--> [Outbound ACL configured on Y?] --NO--> Transmit out Interface Y\n' +
            '  |\n' +
            ' YES (Note: Router-originated packets BYPASS outbound ACL checks)\n' +
            '  v\n' +
            'Read ACE 1 -> ACE 2 -> ... -> Implicit Deny --> PERMIT (Transmit) or DROP'
        },
        trap: {
          en: 'An ACL does NOT choose the best path (that is the routing table), and in Task 6 the ACL only identifies voice traffic while QoS prioritizes it. An ACL made strictly of deny lines blocks everything because of the hidden implicit deny.',
          ru: 'ACL не выбирает лучший путь (это делает таблица маршрутизации), а в задаче 6 ACL только распознаёт голосовой трафик — ускоряет его QoS. Список только из deny блокирует весь трафик из-за неявного запрета в конце.'
        },
        hook: {
          en: 'Club bouncer with a guest list: ACL = the entire list, ACE = one line on it. The bouncer reads top-down, decides on the first match and stops reading; if you are not on the list, you do not get in (implicit deny). A list in the bouncer\'s pocket (unapplied) filters nobody.',
          ru: 'Охранник у входа в клуб: ACL — весь список гостей, ACE — одна строка. Читает строго сверху вниз, при первом совпадении решает и дальше не читает; кого нет в списке — не пускает (implicit deny). Список в кармане (не применённый) никого не проверяет.'
        }
      },
      {
        id: 'm14-2',
        num: '14.2',
        titleEn: 'Inbound vs. Outbound ACLs & the Golden 3P Rule',
        titleRu: 'Inbound и Outbound ACL и золотое правило трёх P (3P)',
        en: '<p>ACL direction (<code>in</code> or <code>out</code>) is always defined <strong>from the router\'s point of view</strong>:</p>' +
          '<ul>' +
          '<li><strong>Inbound ACL (<code>in</code>):</strong> Evaluates packets <em>as they enter</em> the router interface, <strong>before</strong> the routing table lookup. Inbound filtering is <strong>more efficient</strong> because if a packet is denied, the router drops it immediately without wasting CPU cycles on a routing lookup. Best used when the network connected to that inbound interface is the sole source being filtered.</li>' +
          '<li><strong>Outbound ACL (<code>out</code>):</strong> Evaluates packets <em>after</em> the routing decision has selected the exit interface, just before the packet leaves the router. Outbound is ideal when you want a single filter governing packets arriving from <strong>multiple</strong> different inbound interfaces before they exit a shared outbound interface.</li>' +
          '<li><strong>Router-originated traffic exception:</strong> Packets generated by the router itself (such as a <code>ping</code> or SSH session initiated from the router CLI, or routing protocol hellos) are <strong>NOT filtered by outbound ACLs</strong> on that router.</li>' +
          '</ul>' +
          '<p><strong>The Golden 3P Rule ("One ACL Per Protocol, Per Direction, Per Interface"):</strong></p>' +
          '<ul>' +
          '<li><strong>Per Protocol:</strong> You can apply one ACL for IPv4 and a separate ACL for IPv6 on the same interface and direction.</li>' +
          '<li><strong>Per Direction:</strong> You can apply one ACL for inbound (<code>in</code>) and one ACL for outbound (<code>out</code>) traffic.</li>' +
          '<li><strong>Per Interface:</strong> Each interface has its own independent slots. Applying a second ACL to the same interface, protocol, and direction <strong>silently replaces/overwrites</strong> the first one.</li>' +
          '</ul>' +
          '<p><strong>Maximum ACLs formula:</strong> <code>Max ACLs = Interfaces × L3 Protocols × 2 Directions</code>. For example, a dual-stack (IPv4 + IPv6) router with 2 interfaces supports up to <code>2 × 2 × 2 = 8</code> applied ACLs; with 4 interfaces, <code>4 × 2 × 2 = 16</code> ACLs.</p>',
        ru: '<p>Направление ACL (<code>in</code> или <code>out</code>) всегда определяется <strong>с точки зрения маршрутизатора</strong>:</p>' +
          '<ul>' +
          '<li><strong>Inbound ACL (<code>in</code>):</strong> проверяет пакеты при <em>входе</em> в интерфейс, <strong>до</strong> обращения к таблице маршрутизации. Это <strong>эффективнее</strong>: если пакет запрещён, роутер сразу его отбрасывает и не тратит ресурсы на поиск маршрута. Лучше всего подходит, когда проверяемый источник — только сеть за этим входным интерфейсом.</li>' +
          '<li><strong>Outbound ACL (<code>out</code>):</strong> проверяет пакеты <strong>после</strong> маршрутизации, непосредственно перед выходом из выбранного интерфейса. Удобен, когда нужен один общий фильтр для трафика, пришедшего с <strong>нескольких</strong> разных входных интерфейсов.</li>' +
          '<li><strong>Исключение для трафика самого роутера:</strong> пакеты, созданные самим маршрутизатором (например, <code>ping</code>, набранный в консоли роутера), <strong>не фильтруются его outbound ACL</strong>.</li>' +
          '</ul>' +
          '<p><strong>Золотое правило трёх P (3P — Per Protocol, Per Direction, Per Interface):</strong></p>' +
          '<ul>' +
          '<li><strong>Per Protocol (на протокол):</strong> отдельный ACL для IPv4 и отдельный для IPv6.</li>' +
          '<li><strong>Per Direction (на направление):</strong> один на вход (<code>in</code>) и один на выход (<code>out</code>).</li>' +
          '<li><strong>Per Interface (на интерфейс):</strong> у каждого интерфейса свои слоты. Повторное применение команды для того же протокола и направления молча <strong>перезаписывает</strong> предыдущий ACL.</li>' +
          '</ul>' +
          '<p><strong>Формула максимума ACL:</strong> <code>Максимум = Интерфейсы × Протоколы L3 × 2 направления</code>. Так, на dual-stack роутере с 2 интерфейсами можно повесить до <code>2 × 2 × 2 = 8</code> списков, а с 4 интерфейсами — до <code>4 × 2 × 2 = 16</code>.</p>',
        table: {
          captionEn: 'Inbound vs. Outbound Evaluation & the 3P Capacity Rule',
          captionRu: 'Inbound против Outbound и расчёт лимитов по правилу 3P',
          headersEn: ['Criterion', 'Inbound ACL (in)', 'Outbound ACL (out)'],
          headersRu: ['Критерий', 'Inbound ACL (in)', 'Outbound ACL (out)'],
          rows: [
            ['Timing vs. Routing', 'Before routing table lookup', 'After routing table lookup'],
            ['CPU / Efficiency', 'Higher (drops unwanted packets before routing)', 'Lower (routed first, then dropped)'],
            ['Ideal Use Case', 'Single source network entering this interface', 'Consolidating filters for traffic from several inbound interfaces'],
            ['Router-Generated Packets', 'N/A (originates inside router)', 'Bypass outbound ACL completely'],
            ['3P Max per Interface', '1 IPv4 + 1 IPv6 (2 total)', '1 IPv4 + 1 IPv6 (2 total)']
          ]
        },
        code: {
          label: '3P Rule Verification & Overwrite Behavior',
          content: '! Two interfaces (G0/0, G0/1) x 2 protocols (IPv4, IPv6) x 2 directions = 8 max ACLs\n' +
            'R1(config)# interface gigabitEthernet 0/0\n' +
            'R1(config-if)# ip access-group SURFING in         ! Slot 1: IPv4 Inbound\n' +
            'R1(config-if)# ip access-group BROWSING out       ! Slot 2: IPv4 Outbound\n' +
            'R1(config-if)# ipv6 traffic-filter V6_IN in       ! Slot 3: IPv6 Inbound\n' +
            'R1(config-if)# ipv6 traffic-filter V6_OUT out     ! Slot 4: IPv6 Outbound\n' +
            '! WARNING: Adding another IPv4 inbound ACL silently OVERWRITES SURFING:\n' +
            'R1(config-if)# ip access-group NEW_IN in          ! SURFING is detached!'
        },
        trap: {
          en: '"Multiple ACLs per protocol and direction on one interface" is ALWAYS false. An outbound ACL does NOT filter a ping issued from the router itself, and "outbound" means traffic leaving the router toward the destination.',
          ru: 'Утверждение «несколько ACL на один протокол и направление на интерфейсе» — ложное. Outbound ACL не фильтрует ping, запущенный с самого роутера, а слово «outbound» всегда означает выход из роутера.'
        },
        hook: {
          en: 'Inbound = security at the building entrance (if denied, nobody wastes time finding you an office). Outbound = guard at the rear exit checking everyone leaving toward the parking lot. 3P = one guard per Protocol, per Path (in/out), per Port (interface).',
          ru: 'Inbound — охрана на входе в здание (не пустил — не нужно искать кабинет). Outbound — охрана на выходе. 3P: «Протокол, Путь (in/out), Порт-интерфейс».'
        }
      },
      {
        id: 'm14-3',
        num: '14.3',
        titleEn: 'Standard vs. Extended IPv4 ACLs, Ranges & Placement Rules',
        titleRu: 'Standard и Extended IPv4 ACL: диапазоны, имена и правила размещения',
        en: '<p>IPv4 ACLs are divided into two functional categories based on header inspection depth:</p>' +
          '<ul>' +
          '<li><strong>Standard IPv4 ACLs (Layer 3 only):</strong> Filter strictly on the <strong>source IPv4 address</strong>. They cannot inspect destination IP, protocol, or TCP/UDP port numbers. Numbered ranges: <strong>1–99</strong> and <strong>1300–1999</strong> (expanded range).</li>' +
          '<li><strong>Extended IPv4 ACLs (Layers 3 &amp; 4):</strong> Filter on <strong>source IP, destination IP, Layer 3/4 protocol</strong> (IP, TCP, UDP, ICMP, etc.), <strong>source/destination ports</strong>, and TCP flags, delivering the greatest flexibility and finest control. Numbered ranges: <strong>100–199</strong> and <strong>2000–2699</strong> (expanded range).</li>' +
          '</ul>' +
          '<p>Note: Running <code>access-list ?</code> reveals legacy ranges such as 200–299 (protocol type-code), 700–799 (48-bit MAC), and 1100–1199 (extended MAC)—these are NOT IPv4 standard/extended ACLs.</p>' +
          '<p><strong>Named ACLs (Preferred Best Practice):</strong> Both standard and extended ACLs can be numbered or named, but <strong>named ACLs are preferred</strong> because the name self-documents the purpose (e.g., <code>FTP-FILTER</code> vs. <code>100</code>) and individual ACEs can be edited easily. Naming rules: alphanumeric, <strong>case-sensitive</strong> (<code>NO-ACCESS</code> and <code>no-access</code> are distinct ACLs), <strong>no spaces or punctuation</strong>, uppercase suggested. Prompts: <code>(config-std-nacl)#</code> for standard and <code>(config-ext-nacl)#</code> for extended.</p>' +
          '<p><strong>Golden Placement Rules ("S-D, E-S"):</strong></p>' +
          '<ul>' +
          '<li><strong>Standard ACL → Place as close to the DESTINATION as possible:</strong> Because standard ACLs inspect only the source IP, placing one near the source would block that source from reaching <em>all</em> destinations instead of only the restricted one. Example: To block <code>192.168.10.0/24</code> from reaching <code>192.168.30.0/24</code> on R3 (which also serves <code>192.168.31.0/24</code>), do NOT place it on R3 <code>S0/1/1 in</code> (that breaks <code>.31</code> too); place it on R3 <code>G0/0/0 out</code> facing <code>.30</code>.</li>' +
          '<li><strong>Extended ACL → Place as close to the SOURCE as possible:</strong> Because extended ACLs inspect destination and ports too, placing them near the source drops unwanted traffic immediately before it wastes bandwidth traversing the network—limited only by <strong>organizational control</strong> (you cannot place ACLs on routers you do not own). Example: Company A blocking Telnet/FTP from <code>192.168.11.0/24</code> to Company B (<code>192.168.30.0/24</code>) places the extended ACL on its own router R1 <code>G0/0/1 in</code> rather than R1 <code>S0/1/0 out</code> (which would wastefully inspect <code>192.168.10.0/24</code> too) or R3 (outside Company A control).</li>' +
          '</ul>' +
          '<p><strong>Three Placement Factors (Exam List):</strong> (1) <em>Extent of organizational control</em>, (2) <em>Bandwidth of the networks involved</em> (filter heavy traffic before slow WAN links), and (3) <em>Ease of configuration</em>.</p>',
        ru: '<p>IPv4 ACL делятся на два типа в зависимости от глубины анализа заголовка:</p>' +
          '<ul>' +
          '<li><strong>Стандартные ACL (Standard, только уровень 3):</strong> фильтруют исключительно по <strong>IPv4-адресу источника</strong>. Не видят назначение, протокол и порты. Диапазоны номеров: <strong>1–99</strong> и <strong>1300–1999</strong> (расширенный диапазон).</li>' +
          '<li><strong>Расширенные ACL (Extended, уровни 3 и 4):</strong> фильтруют по <strong>IP источника и назначения, типу протокола</strong> (IP, TCP, UDP, ICMP и др.), <strong>портам TCP/UDP</strong> и флагам TCP, обеспечивая максимальную гибкость и точность. Диапазоны номеров: <strong>100–199</strong> и <strong>2000–2699</strong>.</li>' +
          '</ul>' +
          '<p>Примечание: по команде <code>access-list ?</code> видны и устаревшие диапазоны (200–299 type-code, 700–799 MAC, 1100–1199 extended MAC) — они не относятся к IPv4 standard/extended ACL.</p>' +
          '<p><strong>Именованные ACL (Named ACL — предпочтительный способ):</strong> И standard, и extended бывают номерными и именованными, но <strong>именованные предпочтительнее</strong>: имя сразу объясняет назначение (<code>FTP-FILTER</code> понятнее, чем <code>100</code>). Правила имён: буквы и цифры, <strong>чувствительность к регистру</strong> (<code>NO-ACCESS</code> и <code>no-access</code> — два разных ACL), <strong>без пробелов и знаков препинания</strong>, заглавные рекомендуются. Промпты: <code>(config-std-nacl)#</code> и <code>(config-ext-nacl)#</code>.</p>' +
          '<p><strong>Правила размещения («S-D, E-S»):</strong></p>' +
          '<ul>' +
          '<li><strong>Standard ACL → как можно ближе к ПОЛУЧАТЕЛЮ (Destination):</strong> так как standard видит только источник, установка у источника закроет этот источник ото <em>всех</em> сетей сразу. Пример: чтобы запретить <code>192.168.10.0/24</code> доступ к <code>192.168.30.0/24</code> на R3 (который обслуживает ещё и <code>192.168.31.0/24</code>), нельзя ставить ACL на R3 <code>S0/1/1 in</code> (отрежет и <code>.31</code>) — нужно ставить на R3 <code>G0/0/0 out</code> к <code>.30</code>.</li>' +
          '<li><strong>Extended ACL → как можно ближе к ИСТОЧНИКУ (Source):</strong> extended видит и назначение, и порты, поэтому отсекает лишний трафик сразу, не гоняя его через всю сеть. Ограничение — зона контроля организации. Пример: компания A запрещает Telnet/FTP из <code>192.168.11.0/24</code> в сеть <code>192.168.30.0/24</code> компании B — ACL ставится на собственном роутере R1 на <code>G0/0/1 in</code> (лучше, чем <code>S0/1/0 out</code>, где проверялась бы и сеть <code>.10</code>, и нельзя поставить на чужой R3).</li>' +
          '</ul>' +
          '<p><strong>Три фактора размещения на экзамене:</strong> (1) <em>Extent of organizational control</em> (контроль над сетями), (2) <em>Bandwidth</em> (фильтровать тяжёлый трафик до медленных каналов), (3) <em>Ease of configuration</em> (удобство настройки).</p>',
        table: {
          captionEn: 'Standard vs. Extended IPv4 ACL Ranges, Features & Placement',
          captionRu: 'Сравнение Standard и Extended IPv4 ACL: номера, возможности и размещение',
          headersEn: ['Property', 'Standard IPv4 ACL', 'Extended IPv4 ACL'],
          headersRu: ['Свойство', 'Standard IPv4 ACL', 'Extended IPv4 ACL'],
          rows: [
            ['Number Ranges', '1–99 and 1300–1999', '100–199 and 2000–2699'],
            ['OSI Inspection', 'Layer 3 (Source IPv4 only)', 'Layers 3 & 4 (Src/Dst IP, Protocol, Ports, TCP Flags)'],
            ['Named Prompt', '(config-std-nacl)#', '(config-ext-nacl)#'],
            ['IOS Ordering', 'Host statements may be internally reordered above subnets', 'Processed strictly in exact order entered'],
            ['Placement Rule', 'Near DESTINATION (typically outbound on dest LAN)', 'Near SOURCE (typically inbound on source LAN)'],
            ['When Required', 'Simple subnet/host blocking or VTY access-class', 'Telnet, HTTP, HTTPS, FTP, SSH, ICMP types, "to this server"']
          ]
        },
        code: {
          label: 'Number Ranges & Placement Verification Examples',
          content: '! Examples of Standard vs Extended numbers:\n' +
            '! access-list 10 ...    -> Standard (1-99)\n' +
            '! access-list 1500 ...  -> Standard (1300-1999)\n' +
            '! access-list 150 ...   -> Extended (100-199)\n' +
            '! access-list 2100 ...  -> Extended (2000-2699)\n' +
            '! access-list 750 ...   -> MAC ACL (700-799), NOT IPv4\n\n' +
            '! Standard placement (near destination: R3 G0/0/0 out toward 192.168.30.0/24):\n' +
            'R3(config)# interface g0/0/0\n' +
            'R3(config-if)# ip access-group 10 out\n\n' +
            '! Extended placement (near source: R1 G0/0/1 in from 192.168.11.0/24):\n' +
            'R1(config)# interface g0/0/1\n' +
            'R1(config-if)# ip access-group NO-TELNET-FTP in'
        },
        trap: {
          en: 'ACL 1500 is Standard; ACL 2100 is Extended ("below 2000 standard, 2000+ extended"). "Web Filter" is invalid due to the space. If a question mentions Telnet, web, FTP, or "to this server", use Extended. The three placement factors are organizational control, bandwidth, and ease of configuration—NOT "cost" or "security level".',
          ru: 'ACL 1500 — Standard, ACL 2100 — Extended («до 2000 стандартные, с 2000 расширенные»). Имя «Web Filter» недопустимо из-за пробела. Если в условии есть Telnet, web, FTP или «к этому серверу» — только Extended. Три фактора размещения: контроль, полоса (bandwidth) и простота настройки.'
        },
        hook: {
          en: 'Two digits (1-99) = Standard, three digits (100-199) = Extended; below 2000 = Standard, 2000+ = Extended. Placement: "S-D, E-S" (Standard-Destination, Extended-Source). Standard only asks "Where are you from?"; Extended asks "From where, to where, why, and which door (port)?"',
          ru: 'Двузначные — standard, трёхзначные — extended; до 2000 — standard, с 2000 — extended. Размещение: «S-D, E-S» (Standard — Destination, Extended — Source).'
        }
      },
      {
        id: 'm14-4',
        num: '14.4',
        titleEn: 'Wildcard Masks, Bitwise Math, Summarization & host/any Keywords',
        titleRu: 'Wildcard-маски, побитовый расчёт, суммирование и ключевые слова host/any',
        en: '<p>Every IPv4 ACE uses a 32-bit <strong>wildcard mask</strong> (also used by <strong>OSPF</strong>) to tell the router which address bits to examine. Wildcard bits have the <strong>exact opposite meaning</strong> of subnet mask bits:</p>' +
          '<ul>' +
          '<li><strong><code>0</code> bit = MATCH:</strong> This bit position must match the specified IP address bit exactly.</li>' +
          '<li><strong><code>1</code> bit = IGNORE:</strong> This bit position is a "don\'t care" (can be 0 or 1).</li>' +
          '</ul>' +
          '<p>Unlike subnet masks, wildcard masks do <strong>not</strong> have to be contiguous (for example, <code>0.0.0.252</code> = <code>11111100</code> ignores the left 6 bits and matches only the last 2 bits—useful for matching even/odd or specific sub-patterns).</p>' +
          '<p><strong>Quick Calculation Shortcut:</strong> Subtract the subnet mask octet-by-octet from <code>255.255.255.255</code>. For a range of consecutive subnets, <strong>summarize them into a single supernet prefix first, then subtract</strong>:</p>' +
          '<ul>' +
          '<li>Single host <code>192.168.1.1</code> (/32, mask <code>255.255.255.255</code>) → wildcard <code>0.0.0.0</code>.</li>' +
          '<li><code>192.168.3.32/28</code> (mask <code>255.255.255.240</code>) → <code>255-240 = 15</code> → wildcard <code>0.0.0.15</code> (first 28 bits match, last 4 ignored).</li>' +
          '<li><code>/27</code> (<code>255.255.255.224</code>) → <code>0.0.0.31</code>; <code>/26</code> (<code>255.255.255.192</code>) → <code>0.0.0.63</code>; <code>/24</code> (<code>255.255.255.0</code>) → <code>0.0.0.255</code>.</li>' +
          '<li><code>192.168.10.0</code> &amp; <code>192.168.11.0</code> (2 subnets = <code>/23</code>, mask <code>255.255.254.0</code>) → <code>0.0.1.255</code>.</li>' +
          '<li><code>192.168.16.0</code>–<code>192.168.19.0</code> (4 subnets = <code>/22</code>, mask <code>255.255.252.0</code>) → <code>0.0.3.255</code>.</li>' +
          '<li><code>192.168.16.0</code>–<code>192.168.31.0</code> (16 subnets = <code>/20</code>, mask <code>255.255.240.0</code>) → <code>0.0.15.255</code> (3rd octet <code>00010000</code> to <code>00011111</code>).</li>' +
          '<li><code>172.16.0.0</code>–<code>172.19.255.255</code> (4 /16s = <code>/14</code>, mask <code>255.252.0.0</code>) → <code>0.3.255.255</code>.</li>' +
          '<li><code>10.120.160.0</code> with wildcard <code>0.0.7.255</code> → covers <code>10.120.160.0</code>–<code>10.120.167.255</code> (8 /24s).</li>' +
          '</ul>' +
          '<p><strong>The <code>host</code> and <code>any</code> Keywords:</strong> Only two keywords replace masks in Cisco ACLs, and their primary benefit is <strong>making ACEs easier to read</strong>: <code>host 192.168.10.10</code> (written <em>before</em> the IP) replaces <code>192.168.10.10 0.0.0.0</code>, and <code>any</code> replaces <code>0.0.0.0 255.255.255.255</code>. In a standard ACE, if you omit the wildcard mask completely, <code>0.0.0.0</code> (single host) is assumed.</p>',
        ru: '<p>Каждая IPv4 ACE использует 32-битную <strong>wildcard-маску</strong> (она же применяется в <strong>OSPF</strong>), чтобы указать, какие биты адреса проверять. Смысл битов <strong>обратен</strong> маске подсети:</p>' +
          '<ul>' +
          '<li><strong>Бит <code>0</code> = ПРОВЕРЯТЬ (match):</strong> этот бит должен точно совпадать с битом адреса в ACE.</li>' +
          '<li><strong>Бит <code>1</code> = ИГНОРИРОВАТЬ (ignore):</strong> этот бит может быть любым (0 или 1).</li>' +
          '</ul>' +
          '<p>В отличие от маски подсети, wildcard-маска <strong>не обязана быть непрерывной</strong> (например, <code>0.0.0.252</code> = <code>11111100</code> игнорирует первые 6 бит и проверяет только 2 последних бита).</p>' +
          '<p><strong>Быстрый расчёт:</strong> вычти маску подсети по октетам из <code>255.255.255.255</code>. Для диапазона из нескольких сетей <strong>сначала объедини их в одну суперсеть (summarize), а затем вычитай</strong>:</p>' +
          '<ul>' +
          '<li>Один хост <code>192.168.1.1</code> (/32, маска <code>255.255.255.255</code>) → wildcard <code>0.0.0.0</code>.</li>' +
          '<li><code>192.168.3.32/28</code> (маска <code>255.255.255.240</code>) → <code>255-240 = 15</code> → <code>0.0.0.15</code> (28 бит совпадают, 4 игнорируются).</li>' +
          '<li><code>/27</code> (<code>255.255.255.224</code>) → <code>0.0.0.31</code>; <code>/26</code> (<code>255.255.255.192</code>) → <code>0.0.0.63</code>; <code>/24</code> (<code>255.255.255.0</code>) → <code>0.0.0.255</code>.</li>' +
          '<li><code>192.168.10.0</code> и <code>192.168.11.0</code> (2 сети = <code>/23</code>, маска <code>255.255.254.0</code>) → <code>0.0.1.255</code>.</li>' +
          '<li><code>192.168.16.0</code>–<code>192.168.19.0</code> (4 сети = <code>/22</code>, маска <code>255.255.252.0</code>) → <code>0.0.3.255</code>.</li>' +
          '<li><code>192.168.16.0</code>–<code>192.168.31.0</code> (16 сетей = <code>/20</code>, маска <code>255.255.240.0</code>) → <code>0.0.15.255</code> (3-й октет от <code>00010000</code> до <code>00011111</code>).</li>' +
          '<li><code>172.16.0.0</code>–<code>172.19.255.255</code> (4 сети /16 = <code>/14</code>, маска <code>255.252.0.0</code>) → <code>0.3.255.255</code>.</li>' +
          '<li><code>10.120.160.0 0.0.7.255</code> → покрывает <code>10.120.160.0</code>–<code>10.120.167.255</code> (8 сетей /24).</li>' +
          '</ul>' +
          '<p><strong>Ключевые слова <code>host</code> и <code>any</code>:</strong> Заменять маску могут только эти два слова, и главная их польза — <strong>повышение читаемости ACE</strong>: <code>host 192.168.10.10</code> (пишется <em>перед</em> адресом) заменяет <code>192.168.10.10 0.0.0.0</code>, а <code>any</code> заменяет <code>0.0.0.0 255.255.255.255</code>. Если в standard ACE маску вообще не указать, подразумевается <code>0.0.0.0</code>.</p>',
        table: {
          captionEn: 'Subnet Mask Octet to Wildcard Octet & Common Prefix Reference',
          captionRu: 'Таблица перевода октетов маски подсети в wildcard и типовые префиксы',
          headersEn: ['Subnet Octet / Prefix', 'Wildcard Octet / Mask', 'Binary Pattern / Scope'],
          headersRu: ['Октет маски / Префикс', 'Октет Wildcard / Маска', 'Двоичный вид / Охват'],
          rows: [
            ['255 / 254 / 252 / 248 / 240', '0 / 1 / 3 / 7 / 15', '255 minus subnet octet'],
            ['224 / 192 / 128 / 0', '31 / 63 / 127 / 255', '255 minus subnet octet'],
            ['/32 (single host)', '0.0.0.0 (or keyword: host)', 'All 32 bits must match'],
            ['/28 (16 IPs / 14 hosts)', '0.0.0.15', 'First 28 bits match; last 4 ignored (00001111)'],
            ['/27 (32 IPs / 30 hosts)', '0.0.0.31', 'First 27 bits match; last 5 ignored (00011111)'],
            ['/24 (256 IPs)', '0.0.0.255', 'First 3 octets match; 4th ignored'],
            ['/20 (192.168.16.0 - 31.0)', '0.0.15.255', 'First 20 bits match (16 networks in 3rd octet)'],
            ['/14 (172.16.0.0 - 19.0)', '0.3.255.255', 'First 14 bits match (4 /16 networks)'],
            ['/0 (all hosts)', '0.0.0.0 255.255.255.255 (keyword: any)', 'All 32 bits ignored']
          ]
        },
        code: {
          label: 'Worked Wildcard Math & Keyword Equivalence',
          content: '! Subtract subnet mask from 255.255.255.255:\n' +
            '!   255.255.255.255\n' +
            '! - 255.255.252.0    (/22 covering 192.168.16.0 - 192.168.19.255)\n' +
            '! -----------------\n' +
            '!     0.  0.  3.255\n' +
            'R1(config)# access-list 10 permit 192.168.16.0 0.0.3.255\n\n' +
            '! Equivalent single-host and all-hosts ACEs:\n' +
            'R1(config)# access-list 10 permit 192.168.10.10 0.0.0.0\n' +
            'R1(config)# access-list 10 permit host 192.168.10.10\n' +
            'R1(config)# access-list 10 permit 192.168.10.10          ! omitted mask = 0.0.0.0\n' +
            'R1(config)# access-list 11 permit 0.0.0.0 255.255.255.255\n' +
            'R1(config)# access-list 11 permit any'
        },
        trap: {
          en: 'Subnet masks (e.g., 255.255.255.0) are NEVER valid in Cisco ACEs. Only host and any are valid mask-replacement keywords ("all", "most", "some", "gt" are distractors). For multiple subnets, summarize FIRST (e.g., 172.16-172.19 is /14 -> 0.3.255.255, NOT 0.0.255.255).',
          ru: 'Маска подсети (например, 255.255.255.0) НИКОГДА не допускается в ACE. Заменять маску могут только host и any («all», «some» — ложные варианты). Для нескольких сетей сначала суммируй (172.16–172.19 это /14 -> 0.3.255.255, а не 0.0.255.255).'
        },
        hook: {
          en: 'Wildcard = a playing card joker (wild card): wherever there is a 1, anything goes; wherever there is a 0, "zero freedom" (must match). Formula: "255 minus the mask; summarize first for multiple nets."',
          ru: 'Wildcard — джокер в картах: где единица — подходит любая карта, где ноль — «ноль свободы» (точное совпадение). Формула: «255 минус маска; несколько сетей — сначала объедини».'
        }
      },
      {
        id: 'm14-5',
        num: '14.5',
        titleEn: 'Numbered & Named Standard IPv4 ACL CLI',
        titleRu: 'Синтаксис и CLI номерных и именованных Standard IPv4 ACL',
        en: '<p><strong>Numbered Standard ACL Syntax:</strong> Configured in global configuration mode using ranges <strong>1–99</strong> or <strong>1300–1999</strong>:</p>' +
          '<p><code>Router(config)# access-list <em>number</em> {deny | permit | remark <em>text</em>} <em>source</em> [<em>source-wildcard</em>] [log]</code></p>' +
          '<ul>' +
          '<li><strong><code>remark text</code>:</strong> Adds a descriptive comment (up to 100 characters) saved in <code>running-config</code> (note: remarks do <em>not</em> display in <code>show access-lists</code>).</li>' +
          '<li><strong><code>source-wildcard</code>:</strong> Optional; if omitted, IOS assumes <code>0.0.0.0</code> (single host).</li>' +
          '<li><strong><code>log</code>:</strong> Generates an informational syslog message (e.g., <code>%SEC-6-IPACCESSLOGNP</code>) on the first matching packet and periodic summaries showing ACL number, permit/deny, source IP, and packet count. Because <code>log</code> forces process switching and is <strong>CPU intensive</strong>, use it only for troubleshooting or active security monitoring.</li>' +
          '<li><strong>Delete numbered ACL:</strong> <code>no access-list <em>number</em></code>.</li>' +
          '</ul>' +
          '<p><strong>Named Standard ACL Syntax:</strong> Created with <code>ip access-list standard <em>name</em></code>, entering <code>(config-std-nacl)#</code> submode where you enter <code>permit</code>, <code>deny</code>, or <code>remark</code> without repeating the ACL name. Delete with <code>no ip access-list standard <em>name</em></code>.</p>' +
          '<p><strong>Applying &amp; Removing on an Interface:</strong> Apply via <code>ip access-group {<em>number</em> | <em>name</em>} {in | out}</code>. Removing via <code>no ip access-group</code> only detaches the ACL from the interface (the ACL remains in config); <code>no access-list</code> deletes the ACL itself. Note that IOS may internally optimize/reorder standard ACL host entries above subnet entries—unlike extended ACLs, which always process in exact entry order.</p>',
        ru: '<p><strong>Синтаксис номерного Standard ACL:</strong> задаётся в глобальной конфигурации с номером <strong>1–99</strong> или <strong>1300–1999</strong>:</p>' +
          '<p><code>Router(config)# access-list <em>number</em> {deny | permit | remark <em>text</em>} <em>source</em> [<em>source-wildcard</em>] [log]</code></p>' +
          '<ul>' +
          '<li><strong><code>remark text</code>:</strong> комментарий до 100 символов (хранится в <code>running-config</code>, но <em>не показывается</em> в <code>show access-lists</code>).</li>' +
          '<li><strong><code>source-wildcard</code>:</strong> необязателен; если опущен, IOS подставляет <code>0.0.0.0</code> (один хост).</li>' +
          '<li><strong><code>log</code>:</strong> выводит сообщение (например, <code>%SEC-6-IPACCESSLOGNP</code>) при первом совпадении и периодически подсчитывает пакеты. Сильно <strong>нагружает CPU</strong>, поэтому включается только для отладки или при расследовании атак.</li>' +
          '<li><strong>Удаление номерного ACL:</strong> <code>no access-list <em>number</em></code>.</li>' +
          '</ul>' +
          '<p><strong>Синтаксис именованного Standard ACL:</strong> создаётся командой <code>ip access-list standard <em>name</em></code>, переводящей в режим <code>(config-std-nacl)#</code>, где не нужно повторять префикс <code>access-list</code> на каждой строке. Удаление: <code>no ip access-list standard <em>name</em></code>.</p>' +
          '<p><strong>Применение и снятие с интерфейса:</strong> <code>ip access-group {<em>number</em> | <em>name</em>} {in | out}</code>. Команда <code>no ip access-group</code> только снимает ACL с интерфейса (список остаётся в памяти), а <code>no access-list</code> удаляет сам список. Важная особенность: IOS может внутренне переставлять одиночные хосты standard ACL выше подсетей (в отличие от extended ACL).</p>',
        table: {
          captionEn: 'Standard ACL Parameters & Packet Tracer Lab Configurations',
          captionRu: 'Параметры Standard ACL и примеры из лабораторных Packet Tracer',
          headersEn: ['Element / Lab', 'Syntax / Configuration', 'Notes'],
          headersRu: ['Элемент / Лаба', 'Синтаксис / Конфигурация', 'Примечание'],
          rows: [
            ['access-list-number', '1–99 or 1300–1999', 'Standard IPv4 ranges only'],
            ['remark text', 'Up to 100 characters', 'Visible in show running-config; NOT in show access-lists'],
            ['omitted wildcard', 'access-list 10 permit 192.168.10.5', 'Assumes 0.0.0.0 (single host)'],
            ['log keyword', 'CPU intensive (%SEC-6-IPACCESSLOGNP)', 'Troubleshooting / attack tracking only'],
            ['PT 14.5.5 (Named Std)', 'File_Server_Restrictions: permit host .20.4, permit host .100.100, deny any', 'Applied R1 F0/1 out (near destination)'],
            ['PT 14.5.6 (Numbered Std)', 'R2: deny 192.168.11.0 0.0.0.255 + permit any', 'Applied G0/0 out (toward destination)']
          ]
        },
        code: {
          label: 'Numbered & Named Standard IPv4 ACL CLI',
          content: '! 1) Numbered Standard ACL (PT 14.5.6 pattern: deny one LAN, permit all others)\n' +
            'R2(config)# access-list 1 remark Block 192.168.11.0 LAN from R2 LAN\n' +
            'R2(config)# access-list 1 deny 192.168.11.0 0.0.0.255 log\n' +
            'R2(config)# access-list 1 permit any\n' +
            'R2(config)# interface g0/0\n' +
            'R2(config-if)# ip access-group 1 out\n\n' +
            '! 2) Named Standard ACL (PT 14.5.5 File_Server_Restrictions)\n' +
            'R1(config)# ip access-list standard File_Server_Restrictions\n' +
            'R1(config-std-nacl)# remark Allow only PC1 and Web Server to File Server\n' +
            'R1(config-std-nacl)# permit host 192.168.20.4\n' +
            'R1(config-std-nacl)# permit host 192.168.100.100\n' +
            'R1(config-std-nacl)# deny any\n' +
            'R1(config-std-nacl)# exit\n' +
            'R1(config)# interface f0/1\n' +
            'R1(config-if)# ip access-group File_Server_Restrictions out'
        },
        trap: {
          en: 'A standard ACE NEVER has a destination field—for example, "access-list 10 permit 10.20.5.0 0.255.255.255 any" is an INVALID standard ACE! Also, NO-ACCESS and no-access are two different named ACLs because names are case-sensitive.',
          ru: 'В standard ACE НИКОГДА не бывает адреса назначения: строка «access-list 10 permit 10.20.5.0 0.255.255.255 any» синтаксически неверна! Кроме того, имена регистрозависимы: NO-ACCESS и no-access — два разных списка.'
        },
        hook: {
          en: '"No mask = one host" (0.0.0.0). Prompts: std-nacl = standard named ACL, ext-nacl = extended named ACL. Remember: no ip access-group just takes the guard off the door; no access-list tears up the guest list.',
          ru: 'Нет маски — значит один хост (0.0.0.0). Промпты: std-nacl — standard, ext-nacl — extended. Команда no ip access-group снимает охранника с двери, но список остаётся; no access-list уничтожает сам список.'
        }
      },
      {
        id: 'm14-6',
        num: '14.6',
        titleEn: 'Extended ACL CLI, Ports/Protocols, TCP established & SURFING/BROWSING',
        titleRu: 'Extended ACL CLI, порты/протоколы, TCP established и пример SURFING/BROWSING',
        en: '<p><strong>Numbered &amp; Named Extended ACL Syntax:</strong> Uses numbers <strong>100–199</strong> or <strong>2000–2699</strong>, or <code>ip access-list extended <em>name</em></code> (prompt <code>(config-ext-nacl)#</code>). Extended ACLs are always processed strictly <strong>in the order entered</strong>:</p>' +
          '<p><code>access-list <em>num</em> {deny | permit | remark <em>text</em>} <em>protocol source src-wc</em> [<em>op port</em>] <em>dest dst-wc</em> [<em>op port</em>] [established] [log]</code></p>' +
          '<ul>' +
          '<li><strong>Protocols:</strong> Common keywords are <code>ip</code> (all IP traffic—never takes a port!), <code>tcp</code>, <code>udp</code>, <code>icmp</code> (plus <code>ahp, eigrp, esp, gre, igmp, ospf, pim</code>). You may also specify protocol numbers: <strong>ICMP = 1, TCP = 6, UDP = 17</strong>.</li>' +
          '<li><strong>Port Operators:</strong> <code>eq</code> (equal—matches a specific application), <code>lt</code> (less than), <code>gt</code> (greater than), <code>neq</code> (not equal), and <code>range</code> (inclusive port range). A port specified after the destination matches the <em>destination port</em>.</li>' +
          '<li><strong>Port Keywords vs. Numbers:</strong> Memorize Cisco keywords: <code>ftp-data</code> (<strong>20</strong>), <code>ftp</code> (<strong>21</strong>), <code>telnet</code> (<strong>23</strong>), <code>smtp</code> (<strong>25</strong>), <code>domain</code> (<strong>53</strong>, DNS), <code>bootps</code>/<code>bootpc</code> (<strong>67/68</strong>, DHCP), <code>tftp</code> (<strong>69</strong>), <code>www</code> (<strong>80</strong>, HTTP), <code>pop3</code> (<strong>110</strong>), <code>imap</code> (143), <code>snmptrap</code> (162), <code>syslog</code> (514). Newer secure protocols <strong>SSH (22)</strong> and <strong>HTTPS (443)</strong> have <em>no keyword</em> and must be entered by number (IOS displays <code>eq 80</code> back as <code>eq www</code>).</li>' +
          '</ul>' +
          '<p><strong>TCP <code>established</code> (First-Generation Stateful Filter):</strong> Valid only for <strong>TCP</strong>, <code>established</code> matches segments that have the <strong>ACK or RST flag bit set</strong>—meaning replies belonging to an existing TCP connection initiated from inside. New inbound TCP connection attempts from outside start with a lone <strong>SYN</strong> flag and are dropped. Limitation: <code>established</code> remembers no real sessions; an attacker can craft a packet with ACK set to bypass the check (though it cannot complete a 3-way handshake). True session state requires a stateful firewall (M15) or ZPF <code>inspect</code> (M16).</p>' +
          '<p><strong>Classic <code>SURFING</code> / <code>BROWSING</code> Named Extended Pattern &amp; Reading ACL 104:</strong> On <code>G0/0/0</code> (LAN interface), <code>SURFING in</code> permits internal PCs out to TCP 80/443, while <code>BROWSING out</code> permits returning <code>tcp any 192.168.10.0 0.0.0.255 established</code> back toward the LAN. Read every ACE as three questions: <em>From this source? → To this destination? → This protocol/port?</em> Three yeses = ACE fires and stops evaluation.</p>',
        ru: '<p><strong>Синтаксис Extended ACL:</strong> использует номера <strong>100–199</strong> или <strong>2000–2699</strong>, либо <code>ip access-list extended <em>name</em></code> (промпт <code>(config-ext-nacl)#</code>). В отличие от standard, extended ACL всегда выполняются <strong>строго в порядке ввода</strong>:</p>' +
          '<p><code>access-list <em>num</em> {deny | permit | remark <em>text</em>} <em>protocol source src-wc</em> [<em>op port</em>] <em>dest dst-wc</em> [<em>op port</em>] [established] [log]</code></p>' +
          '<ul>' +
          '<li><strong>Протоколы:</strong> ключевые слова <code>ip</code> (весь IP-трафик — к нему нельзя дописать порт!), <code>tcp</code>, <code>udp</code>, <code>icmp</code> (а также <code>ahp, eigrp, esp, gre, igmp, ospf, pim</code>) или номера протоколов: <strong>ICMP = 1, TCP = 6, UDP = 17</strong>.</li>' +
          '<li><strong>Операторы портов:</strong> <code>eq</code> (равно — конкретное приложение), <code>lt</code> (меньше), <code>gt</code> (больше), <code>neq</code> (не равно), <code>range</code> (диапазон). Порт после адреса назначения проверяет <em>порт назначения</em>.</li>' +
          '<li><strong>Ключевые слова портов и числа:</strong> <code>ftp-data</code> (<strong>20</strong>), <code>ftp</code> (<strong>21</strong>), <code>telnet</code> (<strong>23</strong>), <code>smtp</code> (<strong>25</strong>), <code>domain</code> (<strong>53</strong>, DNS), <code>bootps</code>/<code>bootpc</code> (<strong>67/68</strong>, DHCP), <code>tftp</code> (<strong>69</strong>), <code>www</code> (<strong>80</strong>, HTTP), <code>pop3</code> (<strong>110</strong>), <code>imap</code> (143), <code>snmptrap</code> (162), <code>syslog</code> (514). У <strong>SSH (22)</strong> и <strong>HTTPS (443)</strong> ключевых слов нет — вводятся <em>только числом</em> (при этом <code>eq 80</code> IOS выводит как <code>eq www</code>).</li>' +
          '</ul>' +
          '<p><strong>Ключевое слово TCP <code>established</code> (файрвол 1-го поколения):</strong> работает только для <strong>TCP</strong> и пропускает сегменты с выставленным флагом <strong>ACK или RST</strong> — то есть ответы на соединения, начатые изнутри. Новое соединение снаружи начинается с одиночного <strong>SYN</strong> и блокируется. Ограничение: <code>established</code> не хранит таблицу сессий — атакующий может подделать флаг ACK (полную сессию не откроет, но фильтр пройдёт). Настоящее состояние отслеживают stateful-файрволы (M15) и ZPF <code>inspect</code> (M16).</p>' +
          '<p><strong>Шаблон <code>SURFING</code> / <code>BROWSING</code> и чтение ACL 104:</strong> На LAN-интерфейсе <code>G0/0/0</code> список <code>SURFING in</code> выпускает ПК в веб (80/443), а <code>BROWSING out</code> впускает в LAN только ответный <code>tcp any 192.168.10.0 0.0.0.255 established</code>. Любую ACE читай как 3 вопроса: <em>от этого источника? → к этому назначению? → этот протокол/порт?</em> Три «да» — строка срабатывает, ниже не читается.</p>',
        table: {
          captionEn: 'Key Protocol Numbers, Port Keywords & ACL 104 Evaluation Examples',
          captionRu: 'Номера протоколов, ключевые слова портов и разбор ACL 104',
          headersEn: ['Service / Case', 'Protocol & Port / Keyword', 'Rule / Exam Note'],
          headersRu: ['Сервис / Кейс', 'Протокол и порт / Keyword', 'Правило / Заметка к экзамену'],
          rows: [
            ['FTP Data / Control', 'TCP 20 (ftp-data) / TCP 21 (ftp)', 'FTP is an app over TCP, NOT a protocol keyword'],
            ['SSH / Telnet', 'TCP 22 (number only) / TCP 23 (telnet)', 'SSH has no keyword in IOS; Telnet uses telnet or 23'],
            ['SMTP / POP3 / IMAP', 'TCP 25 (smtp) / 110 (pop3) / 143', 'Email send (25) and retrieve (110/143)'],
            ['DNS / DHCP / TFTP', 'UDP 53 (domain) / 67-68 / UDP 69 (tftp)', 'DNS uses keyword domain (UDP 53 / TCP 53 zone transfers)'],
            ['HTTP / HTTPS', 'TCP 80 (www) / TCP 443 (number only)', 'IOS displays eq 80 as eq www; 443 has no keyword'],
            ['ACL 104 Trace', '1.66 -> 3.200:80 (Deny L1); 1.77 -> 3.75:22 (Permit L2)', '1.77 -> 3.75:80 skips L2 (port 22 only) and hits L3 deny ip; 1.88 -> 2.75 hits implicit deny']
          ]
        },
        code: {
          label: 'SURFING/BROWSING, ACL 104 & PT 14.5.12 Extended CLI',
          content: '! Named Extended ACLs: SURFING (in) + BROWSING (out) on LAN G0/0/0\n' +
            'R1(config)# ip access-list extended SURFING\n' +
            'R1(config-ext-nacl)# remark Permits inside HTTP and HTTPS traffic\n' +
            'R1(config-ext-nacl)# permit tcp 192.168.10.0 0.0.0.255 any eq 80\n' +
            'R1(config-ext-nacl)# permit tcp 192.168.10.0 0.0.0.255 any eq 443\n' +
            'R1(config-ext-nacl)# exit\n' +
            'R1(config)# ip access-list extended BROWSING\n' +
            'R1(config-ext-nacl)# remark Only permit returning HTTP and HTTPS traffic\n' +
            'R1(config-ext-nacl)# permit tcp any 192.168.10.0 0.0.0.255 established\n' +
            'R1(config-ext-nacl)# exit\n' +
            'R1(config)# interface g0/0/0\n' +
            'R1(config-if)# ip access-group SURFING in\n' +
            'R1(config-if)# ip access-group BROWSING out\n\n' +
            '! Reading ACL 104 (top-down 3-question check):\n' +
            'access-list 104 deny   tcp host 192.168.1.66 host 192.168.3.200 eq 80\n' +
            'access-list 104 permit tcp host 192.168.1.77 host 192.168.3.75 eq 22\n' +
            'access-list 104 deny   ip 192.168.1.0 0.0.0.255 192.168.3.0 0.0.0.255\n' +
            'access-list 104 permit ip 192.168.1.0 0.0.0.255 192.168.4.0 0.0.0.255\n\n' +
            '! PT 14.5.12 (/27 = 0.0.0.31): Permit FTP and ICMP to server\n' +
            'R1(config)# access-list 100 permit tcp 172.22.34.64 0.0.0.31 host 172.22.34.62 eq ftp\n' +
            'R1(config)# access-list 100 permit icmp 172.22.34.64 0.0.0.31 host 172.22.34.62'
        },
        trap: {
          en: 'Never place a port after "permit ip ..." (ip covers all protocols so ports are illegal), and never put an application name like www/ftp right after permit/deny (protocol comes first!). HTTP = www, DNS = domain; SSH (22) and HTTPS (443) take numbers only. In BROWSING, source is ANY (internet servers) and destination is the LAN.',
          ru: 'После «permit ip ...» порт ставить нельзя (ip включает все протоколы), а сразу после permit/deny всегда идёт протокол (ip, tcp, udp, icmp), но не www или ftp! HTTP = www, DNS = domain; SSH (22) и HTTPS (443) — только числами. В BROWSING источник — any (серверы), назначение — LAN.'
        },
        hook: {
          en: 'Envelope address order: "What we carry (protocol) -> From -> To -> Which door (port)". established = "Re:" on a reply letter (ACK/RST passes, new letter without Re:/SYN blocked). SURFING = go out to browse (in on LAN); BROWSING = let replies back in (out on LAN).',
          ru: 'Конверт: «Что везём (протокол) -> От кого -> Кому -> В какую дверь (порт)». established = пометка «Re:» на ответе (ACK/RST пропускаем, новый SYN от незнакомца — нет). SURFING — выйти погулять (in на LAN); BROWSING — впустить ответы (out на LAN).'
        }
      },
      {
        id: 'm14-7',
        num: '14.7',
        titleEn: 'Planning & Modifying ACLs: Text Editor vs. Sequence Numbers',
        titleRu: 'Планирование и редактирование ACL: текстовый редактор и Sequence Numbers',
        en: '<p>Complex ACLs require careful planning (Section 14.3.1): (1) write the policy in a text editor, (2) translate into IOS commands, (3) add descriptive <code>remark</code> statements, (4) paste onto the router, and (5) test thoroughly. When an existing ACL has a typo or missing line, Cisco provides <strong>two modification methods</strong>:</p>' +
          '<ol>' +
          '<li><strong>Text Editor Method:</strong> Copy the ACL from <code>show running-config</code> into a text editor, fix the error, <strong>remove the old ACL from the router first</strong> (<code>no access-list <em>N</em></code> or <code>no ip access-list ...</code>), and paste the corrected version back. <em>Crucial warning:</em> If you omit deleting the old ACL first, new lines simply append to the bottom while the erroneous line at the top continues matching first.</li>' +
          '<li><strong>Sequence Numbers Method (Preferred on Live Networks):</strong> IOS automatically assigns line numbers (<code>10, 20, 30...</code>) visible in <strong><code>show access-lists</code></strong> (NOT in <code>show running-config</code>). Even a numbered ACL can be opened in named mode (e.g., <code>ip access-list standard 1</code>) to edit individual lines without downtime: delete the bad line with <code>no 10</code> and re-enter <code>10 deny host 192.168.10.10</code>. You cannot overwrite an existing sequence number directly without deleting it first (IOS returns "part of the existing rule at sequence num 10"). To insert a line above sequence <code>10</code>, enter a lower number such as <code>5</code>. To restore neat 10-step spacing, use <code>ip access-list resequence <em>acl</em> 10 10</code>. Reset match counters anytime with <code>clear access-list counters</code>.</li>' +
          '</ol>',
        ru: '<p>Сложный ACL требует планирования (14.3.1): (1) расписать политику в текстовом редакторе, (2) добавить команды IOS, (3) вставить комментарии <code>remark</code>, (4) скопировать на устройство и (5) тщательно протестировать. Для исправления ошибок в готовом ACL есть <strong>два способа</strong>:</p>' +
          '<ol>' +
          '<li><strong>Метод текстового редактора:</strong> скопировать ACL из <code>show running-config</code> в блокнот, исправить строку, <strong>обязательно удалить старый ACL с роутера</strong> (<code>no access-list <em>N</em></code>) и вставить исправленный список. Если не удалить старый ACL, новые строки просто добавятся в конец, а ошибка сверху продолжит срабатывать первой.</li>' +
          '<li><strong>Метод Sequence Numbers (предпочтителен в рабочей сети):</strong> IOS автоматически нумерует строки (<code>10, 20, 30...</code>), и эти номера видны в <strong><code>show access-lists</code></strong> (в <code>show running-config</code> их нет!). Даже номерной ACL можно открыть в именованном режиме (<code>ip access-list standard 1</code>), удалить неверную строку командой <code>no 10</code> и заново ввести <code>10 deny host 192.168.10.10</code>. Перезаписать занятый номер без предварительного <code>no</code> нельзя. Чтобы вставить строку перед <code>10</code>, задай меньший номер (например, <code>5</code>). Восстановить шаг нумерации можно командой <code>ip access-list resequence <em>acl</em> 10 10</code>, а сбросить счётчики совпадений — <code>clear access-list counters</code>.</li>' +
          '</ol>',
        table: {
          captionEn: 'Comparison of ACL Modification Methods & Verification Commands',
          captionRu: 'Сравнение способов редактирования ACL и команды проверки',
          headersEn: ['Method / Command', 'Where / How Used', 'Key Behavior / Pitfall'],
          headersRu: ['Метод / Команда', 'Где и как используется', 'Важное поведение / Подвох'],
          rows: [
            ['Text Editor Method', 'Copy from show run -> edit -> no access-list -> paste', 'Must delete old ACL first, or pasted lines append to bottom'],
            ['Sequence Numbers', 'ip access-list standard|extended <num|name>', 'Delete line with "no 10", then re-enter "10 ..."; zero downtime'],
            ['Insert Above Line 10', 'Use sequence number < 10 (e.g., 5)', '15 or 25 would insert BELOW line 10'],
            ['show access-lists', 'Privileged EXEC (R1#)', 'Shows sequence numbers & match counters; hides remarks'],
            ['show running-config', 'Privileged EXEC (R1#)', 'Shows remarks; does NOT show sequence numbers'],
            ['ip access-list resequence', 'Global config: resequence <acl> <start> <step>', 'Renumbers lines cleanly (e.g., 10, 20, 30...)'],
            ['clear access-list counters', 'Privileged EXEC (R1#)', 'Resets match counters to 0 while keeping ACL intact']
          ]
        },
        code: {
          label: 'Fixing Typo (19.168.10.10 -> 192.168.10.10) via Both Methods',
          content: '! Inspect sequence numbers first (NOT visible in show running-config):\n' +
            'R1# show access-lists\n' +
            'Standard IP access list 1\n' +
            '    10 deny   19.168.10.10\n' +
            '    20 permit 192.168.10.0, wildcard bits 0.0.0.255\n\n' +
            '! Method A: Sequence Numbers (live edit without dropping traffic)\n' +
            'R1(config)# ip access-list standard 1\n' +
            'R1(config-std-nacl)# no 10\n' +
            'R1(config-std-nacl)# 10 deny host 192.168.10.10\n' +
            'R1(config-std-nacl)# 5 remark Specific host block inserted above line 10\n' +
            'R1(config-std-nacl)# end\n' +
            'R1(config)# ip access-list resequence 1 10 10\n\n' +
            '! Method B: Text Editor (must delete old ACL first!)\n' +
            'R1(config)# no access-list 1\n' +
            'R1(config)# access-list 1 deny host 192.168.10.10\n' +
            'R1(config)# access-list 1 permit 192.168.10.0 0.0.0.255'
        },
        trap: {
          en: 'Sequence numbers appear ONLY in show access-lists (never show running-config), while remarks appear in show running-config (not show access-lists). To insert a rule above sequence 10, pick a number BELOW 10 (such as 5)—never 15 or 25. Remember: "end" returns straight to R1#, whereas "exit" moves back one config level.',
          ru: 'Номера строк (sequence numbers) видны только в show access-lists (в show run их нет), а комментарии remark видны в show run (но не в show access-lists). Для вставки перед строкой 10 нужен номер МЕНЬШЕ 10 (например, 5). Команда end сразу возвращает в R1#, а exit — на один уровень назад.'
        },
        hook: {
          en: 'Text editor = "wipe the chalkboard clean before rewriting." Sequence numbers = old BASIC line numbers (10, 20, 30) leaving intentional gaps so you can squeeze in 5 or 15.',
          ru: 'Текстовый редактор = «сотри с доски, прежде чем писать заново». Sequence numbers = как строки в старом BASIC (10, 20, 30), чтобы между ними можно было втиснуть 5 или 15.'
        }
      },
      {
        id: 'm14-8',
        num: '14.8',
        titleEn: 'Securing VTY Lines (access-class) & 10 Best Practices for ACLs',
        titleRu: 'Защита линий VTY (access-class) и 10 правил настройки ACL',
        en: '<p><strong>Securing Router Remote Access (<code>access-class</code> vs. <code>ip access-group</code>):</strong> To restrict who can establish Telnet or SSH sessions <em>to the router itself</em>, do <strong>not</strong> rely on interface ACLs alone—apply a standard (or extended) ACL directly to all VTY lines using <strong><code>access-class <em>acl</em> in</code></strong> inside line configuration mode (<code>line vty 0 4</code> or <code>0 15</code>). Adding <code>log</code> generates <code>%SEC-6-IPACCESSLOGNP</code> messages, and the match counter on a VTY permit line indicates how many administrative login attempts matched (e.g., "2 matches" = two devices logged in). Always pair <code>access-class</code> with SSH instead of cleartext Telnet.</p>' +
          '<p><strong>Cisco\'s 10 Golden Guidelines for Configuring ACLs (Section 14.5.1):</strong></p>' +
          '<ol>' +
          '<li>Create ACLs globally, then apply them to interfaces/lines.</li>' +
          '<li>Remember the hidden <strong>implicit deny</strong> (<code>deny any</code> / <code>deny ip any any</code>) at the end of every ACL.</li>' +
          '<li><strong>Order matters:</strong> ACLs are processed top-down.</li>' +
          '<li><strong>First match exits:</strong> As soon as a statement matches, remaining ACEs are ignored.</li>' +
          '<li>Order ACEs from <strong>most specific to most general</strong> (e.g., deny a single host before permitting its subnet).</li>' +
          '<li>Follow the <strong>3P rule</strong>: one ACL per interface, per protocol, per direction (one ACL may be reused across multiple interfaces).</li>' +
          '<li>New ACEs entered without a sequence number are always appended to the <strong>bottom</strong>.</li>' +
          '<li>Outbound ACLs do <strong>not</strong> filter packets generated by the router itself.</li>' +
          '<li>Place <strong>standard ACLs</strong> as close to the <strong>destination</strong> as possible.</li>' +
          '<li>Place <strong>extended ACLs</strong> as close to the <strong>source</strong> as possible (always test thoroughly—applying <code>in</code> instead of <code>out</code> breaks traffic!).</li>' +
          '</ol>',
        ru: '<p><strong>Защита удалённого доступа к роутеру (<code>access-class</code> против <code>ip access-group</code>):</strong> Чтобы ограничить, кто может подключаться по Telnet или SSH <em>к самому маршрутизатору</em>, применяют ACL непосредственно ко всем линиям VTY (<code>line vty 0 4</code> или <code>0 15</code>) командой <strong><code>access-class <em>acl</em> in</code></strong>. Добавление <code>log</code> фиксирует попытки входа сообщением <code>%SEC-6-IPACCESSLOGNP</code>, а счётчик совпадений показывает количество подключений (например, «2 matches» = два устройства зашли по SSH/Telnet). Всегда используй SSH вместо открытого Telnet.</p>' +
          '<p><strong>10 золотых правил настройки ACL по курсу Cisco (14.5.1):</strong></p>' +
          '<ol>' +
          '<li>Сначала создай ACL глобально, затем примени к интерфейсу или линии.</li>' +
          '<li>Помни о невидимом <strong>implicit deny</strong> в конце любого ACL.</li>' +
          '<li><strong>Порядок важен:</strong> обработка идёт строго сверху вниз.</li>' +
          '<li><strong>Первое совпадение завершает проверку:</strong> остальные строки не читаются.</li>' +
          '<li>Располагай строки <strong>от самого конкретного к самому общему</strong> (сначала точечный deny хоста, потом permit подсети).</li>' +
          '<li>Соблюдай <strong>правило 3P</strong>: один ACL на интерфейс, на протокол, на направление (один ACL можно вешать на разные интерфейсы).</li>' +
          '<li>Новые строки без указания sequence number всегда добавляются в <strong>конец</strong>.</li>' +
          '<li>Outbound ACL <strong>не фильтрует</strong> пакеты, созданные самим роутером.</li>' +
          '<li><strong>Standard ACL</strong> ставь как можно ближе к <strong>получателю</strong>.</li>' +
          '<li><strong>Extended ACL</strong> ставь как можно ближе к <strong>источнику</strong> (и обязательно тестируй — перепутанные <code>in</code> и <code>out</code> сломают связь).</li>' +
          '</ol>',
        table: {
          captionEn: 'ip access-group vs. access-class & Troubleshooting Checklist',
          captionRu: 'ip access-group против access-class и диагностика пропавшего трафика',
          headersEn: ['Scenario / Symptom', 'Command / Check', 'Expected Action'],
          headersRu: ['Сценарий / Симптом', 'Команда / Проверка', 'Что делать'],
          rows: [
            ['Transit traffic across router', 'Interface mode: ip access-group <acl> in|out', 'Filters packets routed through the interface'],
            ['Remote SSH/Telnet to router', 'Line mode (line vty 0 4): access-class <acl> in', 'Filters management connections to the router itself'],
            ['All traffic drops after applying ACL', '1) show access-lists; 2) check in/out & wildcard; 3) implicit deny', 'Ensure at least one permit any / permit ip any any if needed'],
            ['Specific deny never increments', 'show access-lists counters', 'Broad permit above it matched first; move specific deny above it']
          ]
        },
        code: {
          label: 'Securing VTY Lines with VTY_ACCESS & SSH Only',
          content: 'R1(config)# ip access-list standard VTY_ACCESS\n' +
            'R1(config-std-nacl)# remark Permit only admin workstation to SSH into router\n' +
            'R1(config-std-nacl)# permit host 192.168.10.10 log\n' +
            'R1(config-std-nacl)# deny any log\n' +
            'R1(config-std-nacl)# exit\n' +
            'R1(config)# line vty 0 4\n' +
            'R1(config-line)# transport input ssh\n' +
            'R1(config-line)# access-class VTY_ACCESS in\n' +
            'R1(config-line)# exit\n\n' +
            '! Verify login match counters:\n' +
            'R1# show access-lists VTY_ACCESS'
        },
        trap: {
          en: 'Never use "ip access-group" on VTY lines or "access-class" on physical interfaces! Always apply access-class across ALL VTY lines (e.g., 0 4 or 0 15). A single ACL can be applied to multiple interfaces without needing a unique ACL number per interface.',
          ru: 'Никогда не пиши ip access-group на линиях VTY и access-class на интерфейсах! Применяй access-class ко всем линиям VTY (например, 0 4 или 0 15). Один и тот же ACL можно повесить на несколько интерфейсов.'
        },
        hook: {
          en: 'access-group = checkpoint on the road through town (transit). access-class = guest list for the mayor\'s office (logging into the router via VTY). Rule #5: "Sniper first, then the net"—specific deny above broad permit.',
          ru: 'access-group — КПП на дороге через город (транзит); access-class — список допуска в кабинет мэра (вход на роутер). Правило 5: «Сначала снайпер, потом сеть».'
        }
      },
      {
        id: 'm14-9',
        num: '14.9',
        titleEn: 'Mitigating Attacks: Anti-Spoofing, Necessary Services, ICMP & SNMP',
        titleRu: 'Защита периметра с помощью ACL: Anti-Spoofing, сервисы, ICMP и SNMP',
        en: '<p>Section 14.6 applies ACLs to mitigate common perimeter attacks:</p>' +
          '<ul>' +
          '<li><strong>14.6.1 Anti-Spoofing (Ingress Filtering):</strong> Most DoS attacks forge (spoof) the source IP. An inbound ACL on the internet interface (e.g., <code>ACL 150 in</code> on <code>S0/0/0</code>) must drop source addresses that can <em>never legitimately arrive from the internet</em>: all zeros (<code>0.0.0.0</code>), broadcast (<code>255.255.255.255</code>), localhost (<code>127.0.0.0/8</code>), APIPA (<code>169.254.0.0/16</code>), RFC 1918 private networks (<code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, <code>192.168.0.0/16</code>), multicast (<code>224.0.0.0/4</code>, wildcard <code>15.255.255.255</code>), and your own internal public IP space. Conversely, an inbound ACL on the LAN interface (e.g., <code>ACL 105 in</code> on <code>G0/0</code>) permits outbound traffic only if sourced from your valid LAN subnet (<code>192.168.1.0/24</code>)—the same principle as ISP <strong>BCP 38</strong> ingress filtering.</li>' +
          '<li><strong>14.6.2 Permit Only Necessary Traffic:</strong> Explicitly permit required public services (e.g., UDP <code>domain</code>, TCP <code>smtp</code>, TCP <code>ftp</code>) from <code>any</code> to the public server (<code>192.168.20.2</code>), while restricting management services (TCP <code>22</code> SSH, UDP <code>syslog</code>, UDP <code>snmptrap</code>) strictly from the admin IP (<code>200.5.5.5</code>) to the router itself (<code>10.0.1.1</code>).</li>' +
          '<li><strong>14.6.3 Mitigating ICMP Attacks:</strong> Attackers abuse ICMP <strong>echo</strong> (ping) for host/subnet discovery and DoS floods (like the classic <strong>Smurf attack</strong>), and ICMP <strong>redirect</strong> to poison host routing tables. Block inbound <code>echo</code> and <code>redirect</code>! Permit <strong>inbound</strong> (ACL 112): <code>echo-reply</code> (so internal users can ping outside &amp; troubleshoot), <code>source-quench</code>, and <code>unreachable</code>. Permit <strong>outbound</strong> (ACL 114): <code>echo</code>, <code>parameter-problem</code>, <code>packet-too-big</code> (PMTUD), and <code>source-quench</code>. Notice <strong><code>source-quench</code></strong> is the only type permitted in both directions, and the template ends with <code>deny icmp any any</code> followed by <code>permit ip any any</code>.</li>' +
          '<li><strong>14.6.4 Mitigating SNMP Attacks:</strong> Although an ACL can filter SNMP, an attacker can still exploit SNMP by <strong>spoofing a permitted source address</strong>. Therefore, the <strong>most effective</strong> prevention on devices that do not need SNMP is to disable it completely: <strong><code>no snmp-server</code></strong> (where SNMP is needed, use SNMPv3 with auth/encryption).</li>' +
          '</ul>',
        ru: '<p>Раздел 14.6 применяет ACL для защиты границы сети от типовых атак:</p>' +
          '<ul>' +
          '<li><strong>14.6.1 Anti-Spoofing:</strong> большинство DoS-атак используют подмену адреса источника. Входящий ACL на интернет-интерфейсе (<code>ACL 150 in</code> на <code>S0/0/0</code>) блокирует адреса, которые <em>никогда не должны приходить из интернета</em>: <code>0.0.0.0</code>, broadcast (<code>255.255.255.255</code>), localhost (<code>127.0.0.0/8</code>), APIPA (<code>169.254.0.0/16</code>), частные RFC 1918 (<code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, <code>192.168.0.0/16</code>), multicast (<code>224.0.0.0/4</code> с wildcard <code>15.255.255.255</code>) и свои же публичные адреса. На LAN-интерфейсе <code>ACL 105 in</code> выпускает наружу только пакеты с адресом источника из своей подсети (<code>192.168.1.0/24</code>) — принцип провайдерской фильтрации <strong>BCP 38</strong>.</li>' +
          '<li><strong>14.6.2 Только нужные сервисы:</strong> к публичному серверу (<code>192.168.20.2</code>) разрешаются извне (<code>any</code>) только UDP <code>domain</code>, TCP <code>smtp</code> и TCP <code>ftp</code>; а управление (TCP <code>22</code> SSH, UDP <code>syslog</code>, UDP <code>snmptrap</code>) к самому роутеру (<code>10.0.1.1</code>) — строго с IP администратора (<code>200.5.5.5</code>).</li>' +
          '<li><strong>14.6.3 Защита от ICMP-атак:</strong> злоумышленники используют ICMP <strong>echo</strong> для разведки и флуда (классическая <strong>Smurf-атака</strong>), а ICMP <strong>redirect</strong> — для подмены маршрутов на хостах. Входящие <code>echo</code> и <code>redirect</code> блокируются. <strong>Внутрь (ACL 112)</strong> разрешают: <code>echo-reply</code> (чтобы внутренние хосты могли пинговать наружу и для отладки), <code>source-quench</code> и <code>unreachable</code>. <strong>Наружу (ACL 114)</strong> разрешают: <code>echo</code>, <code>parameter-problem</code>, <code>packet-too-big</code> (MTU) и <code>source-quench</code>. Единственное сообщение, разрешённое в обе стороны — <strong><code>source-quench</code></strong>. Шаблон: нужные ICMP → <code>deny icmp any any</code> → <code>permit ip any any</code>.</li>' +
          '<li><strong>14.6.4 Защита от атак на SNMP:</strong> ACL не спасает, если злоумышленник <strong>подделает разрешённый IP источника</strong>. Самый надёжный способ защиты, если SNMP не нужен — выключить его командой <strong><code>no snmp-server</code></strong> (а если нужен — применять SNMPv3).</li>' +
          '</ul>',
        table: {
          captionEn: 'Anti-Spoofing Ranges & Bidirectional ICMP Filtering Policy',
          captionRu: 'Адреса для Anti-Spoofing и матрица разрешённых ICMP-сообщений',
          headersEn: ['Category', 'Inbound from Internet (Allow / Block)', 'Outbound from LAN / Wildcard Note'],
          headersRu: ['Категория', 'Вход из интернета (Разрешить / Запретить)', 'Выход из LAN / Wildcard'],
          rows: [
            ['Anti-Spoofing (RFC 1918)', 'DENY 10/8, 172.16/12, 192.168/16', 'Wildcards: 0.255.255.255, 0.15.255.255, 0.0.255.255'],
            ['Special / Multicast', 'DENY 0.0.0.0, 127/8, 169.254/16, 224/4, 255.255.255.255', '224.0.0.0/4 wildcard is 15.255.255.255'],
            ['ICMP Echo vs Echo-Reply', 'DENY echo (and redirect); PERMIT echo-reply', 'PERMIT echo outbound (LAN can ping outside)'],
            ['ICMP Control / Errors', 'PERMIT unreachable, source-quench', 'PERMIT parameter-problem, packet-too-big, source-quench'],
            ['SNMP Hardening', 'Filter only if needed; spoofed source still works', 'Most effective defense: no snmp-server']
          ]
        },
        code: {
          label: 'ACL 150 (Anti-Spoof), ACL 180 (Services), ACL 112/114 (ICMP) & SNMP',
          content: '! 14.6.1 Anti-spoofing inbound on S0/0/0 (note: add final permit in production!)\n' +
            'R1(config)# access-list 150 deny ip host 0.0.0.0 any\n' +
            'R1(config)# access-list 150 deny ip 10.0.0.0 0.255.255.255 any\n' +
            'R1(config)# access-list 150 deny ip 127.0.0.0 0.255.255.255 any\n' +
            'R1(config)# access-list 150 deny ip 172.16.0.0 0.15.255.255 any\n' +
            'R1(config)# access-list 150 deny ip 192.168.0.0 0.0.255.255 any\n' +
            'R1(config)# access-list 150 deny ip 224.0.0.0 15.255.255.255 any\n' +
            'R1(config)# access-list 150 deny ip host 255.255.255.255 any\n' +
            '! 14.6.1 Outbound source validation inbound on G0/0:\n' +
            'R1(config)# access-list 105 permit ip 192.168.1.0 0.0.0.255 any\n\n' +
            '! 14.6.2 Only necessary services (S0/0/0 in):\n' +
            'R1(config)# access-list 180 permit udp any host 192.168.20.2 eq domain\n' +
            'R1(config)# access-list 180 permit tcp any host 192.168.20.2 eq smtp\n' +
            'R1(config)# access-list 180 permit tcp any host 192.168.20.2 eq ftp\n' +
            'R1(config)# access-list 180 permit tcp host 200.5.5.5 host 10.0.1.1 eq 22\n' +
            'R1(config)# access-list 180 permit udp host 200.5.5.5 host 10.0.1.1 eq syslog\n' +
            'R1(config)# access-list 180 permit udp host 200.5.5.5 host 10.0.1.1 eq snmptrap\n\n' +
            '! 14.6.3 ICMP Inbound (ACL 112 on S0/0/0 in) & Outbound (ACL 114 on G0/0 in):\n' +
            'R1(config)# access-list 112 permit icmp any any echo-reply\n' +
            'R1(config)# access-list 112 permit icmp any any source-quench\n' +
            'R1(config)# access-list 112 permit icmp any any unreachable\n' +
            'R1(config)# access-list 112 deny icmp any any\n' +
            'R1(config)# access-list 112 permit ip any any\n' +
            'R1(config)# access-list 114 permit icmp 192.168.1.0 0.0.0.255 any echo\n' +
            'R1(config)# access-list 114 permit icmp 192.168.1.0 0.0.0.255 any parameter-problem\n' +
            'R1(config)# access-list 114 permit icmp 192.168.1.0 0.0.0.255 any packet-too-big\n' +
            'R1(config)# access-list 114 permit icmp 192.168.1.0 0.0.0.255 any source-quench\n' +
            'R1(config)# access-list 114 deny icmp any any\n' +
            'R1(config)# access-list 114 permit ip any any\n\n' +
            '! 14.6.4 Most effective SNMP mitigation:\n' +
            'R1(config)# no snmp-server'
        },
        trap: {
          en: 'Exam traps: (1) Most effective way to prevent SNMP exploitation = "no snmp-server" (NOT an ACL, which can be bypassed by a spoofed permitted IP). (2) To allow outbound ping and troubleshooting, permit inbound "echo-reply" (NOT inbound echo). (3) source-quench is the only ICMP type permitted both inbound and outbound. (4) Course ACL 150 omits APIPA (169.254/16) and a trailing permit in its diagram, and ACL 114 has a typo omitting the prefix on the final line—remember to include "permit ip any any".',
          ru: 'Ловушки: (1) лучшая защита от атак на SNMP — «no snmp-server», а не ACL (разрешённый IP можно подделать); (2) для отладки и ping изнутри разрешают входящий «echo-reply» (а не echo); (3) source-quench разрешён в обе стороны; (4) на схеме ACL 150 в курсе пропущена строка APIPA и финальный permit, а в ACL 114 опечатка в последней строке — пиши «permit ip any any».'
        },
        hook: {
          en: 'Spoofing = a letter "from our own accounting department" arriving from the street—clearly fake. ICMP: inbound = replies & signals ("reply to your ping", "slow down", "can\'t go there"); outbound = your own questions ("may I ping?", "packet too big"). SNMP: the strongest lock on an unused door is bricking it up (no snmp-server).',
          ru: 'Спуфинг — письмо «из нашей бухгалтерии», пришедшее с улицы. ICMP: внутрь — ответы и сигналы (echo-reply, source-quench, unreachable), наружу — свои вопросы (echo, packet-too-big, parameter-problem), source-quench — туда и обратно. SNMP: ненужную дверь лучше заложить кирпичом (no snmp-server).'
        }
      },
      {
        id: 'm14-10',
        num: '14.10',
        titleEn: 'IPv6 ACLs: Dual-Stack/Teredo Risks, Syntax & Implicit ND Rules',
        titleRu: 'IPv6 ACL: угрозы Dual-Stack и Teredo, синтаксис и неявные правила ND',
        en: '<p><strong>IPv6 Dual-Stack &amp; Teredo Stealth Risks (14.7.1):</strong> Because IPv4 and IPv6 coexist for a long transition period, attackers exploit IPv4 to attack IPv6 in <strong>dual-stack</strong> environments (devices running both stacks simultaneously). Using <strong>Teredo tunneling</strong> (which wraps IPv6 inside <strong>IPv4 UDP</strong> packets to traverse IPv4 NAT), an attacker with an IPv4 foothold sends <strong>rogue Router Advertisements (RAs)</strong>; dual-stack hosts receive IPv6 addresses, silently establish Teredo tunnels right past IPv4-only firewalls, and let the attacker <strong>pivot</strong> internally before any traffic ever leaves the edge. Edge filtering with <strong>IPv6 ACLs</strong> mitigates this threat.</p>' +
          '<p><strong>How IPv6 ACLs Differ from IPv4 ACLs (14.7.2):</strong></p>' +
          '<ul>' +
          '<li><strong>No standard ACLs:</strong> All IPv6 ACLs filter source, destination, protocol, and ports (like IPv4 extended ACLs, plus optional IPv6 extension headers, <code>dscp 0-63</code>, <code>fragments</code>, <code>log</code>/<code>log-input</code>, <code>sequence 1-4294967295</code>, and <code>time-range</code>).</li>' +
          '<li><strong>Named only:</strong> No numbered ranges exist; created with <code>ipv6 access-list <em>name</em></code> (prompt <code>(config-ipv6-acl)#</code>).</li>' +
          '<li><strong>Prefix/length notation:</strong> Uses CIDR prefix/length (e.g., <code>2001:db8:1:1::/64</code>, <code>any</code> = <code>::/0</code>, or <code>host <em>addr</em></code>) instead of wildcard masks.</li>' +
          '<li><strong>Applied with <code>ipv6 traffic-filter</code>:</strong> Configured on interfaces via <code>ipv6 traffic-filter <em>name</em> {in | out}</code> (NOT <code>ip access-group</code>!).</li>' +
          '</ul>' +
          '<p><strong>Implicit Neighbor Discovery (ND) Rules (14.7.3):</strong> In IPv4, ARP works at Layer 2 so ACLs never touch it. In IPv6, Neighbor Discovery Protocol (NDP) runs over <strong>ICMPv6 (Layer 3)</strong>. Therefore, every IPv6 ACL automatically appends two implicit permits <em>before</em> the implicit <code>deny ipv6 any any</code>: <code>permit icmp any any nd-na</code> and <code>permit icmp any any nd-ns</code>. <strong>Critical trap:</strong> If an administrator manually writes <code>deny ipv6 any any</code> at the end without first explicitly permitting <code>nd-na</code> and <code>nd-ns</code>, NDP breaks and neighbor resolution fails! Verify with <code>show ipv6 access-list</code> (note sequence numbers appear at the <em>end</em> of each line).</p>',
        ru: '<p><strong>Угрозы Dual-Stack и туннелирования Teredo (14.7.1):</strong> Долгое сосуществование IPv4 и IPv6 создаёт скрытые угрозы в сетях <strong>dual stack</strong> (где устройства одновременно используют оба стека). Технология <strong>Teredo</strong> упаковывает пакеты IPv6 внутрь <strong>IPv4 UDP</strong> для прохождения через IPv4 NAT. Атакующий внутри IPv4-сети рассылает <strong>поддельные Router Advertisements (RA)</strong> — dual-stack хосты получают IPv6-адреса, незаметно поднимают туннели Teredo в обход IPv4-файрвола и позволяют злоумышленнику <strong>перемещаться (pivot)</strong> по внутренней сети. Защита — пограничная фильтрация через <strong>IPv6 ACL</strong>.</p>' +
          '<p><strong>Чем IPv6 ACL отличаются от IPv4 ACL (14.7.2):</strong></p>' +
          '<ul>' +
          '<li><strong>Нет стандартных ACL:</strong> все IPv6 ACL работают по принципу extended (проверяют источник, назначение, протокол, порты, а также заголовки опций, <code>dscp 0-63</code>, <code>fragments</code>, <code>log</code>/<code>log-input</code>, <code>sequence</code> и <code>time-range</code>).</li>' +
          '<li><strong>Только именованные:</strong> номеров нет; создаются командой <code>ipv6 access-list <em>name</em></code> (промпт <code>(config-ipv6-acl)#</code>).</li>' +
          '<li><strong>Префикс/длина вместо wildcard:</strong> например, <code>2001:db8:1:1::/64</code>, <code>any</code> (= <code>::/0</code>) или <code>host <em>addr</em></code>.</li>' +
          '<li><strong>Применение командой <code>ipv6 traffic-filter</code>:</strong> на интерфейсе вводится <code>ipv6 traffic-filter <em>name</em> {in | out}</code> (а НЕ <code>ip access-group</code>!).</li>' +
          '</ul>' +
          '<p><strong>Неявные правила Neighbor Discovery (14.7.3):</strong> В IPv4 протокол ARP работает на уровне 2, и ACL его не затрагивают. В IPv6 ту же роль выполняет NDP поверх <strong>ICMPv6 (уровень 3)</strong>. Поэтому каждый IPv6 ACL неявно содержит две строки <code>permit icmp any any nd-na</code> и <code>permit icmp any any nd-ns</code> прямо <em>перед</em> неявным <code>deny ipv6 any any</code>. <strong>Опасная ловушка:</strong> если вручную дописать в конце <code>deny ipv6 any any</code>, не разрешив предварительно <code>nd-na</code> и <code>nd-ns</code>, работа NDP отключится! Проверка: <code>show ipv6 access-list</code> (номера <code>sequence</code> выводятся в <em>конце</em> каждой строки).</p>',
        table: {
          captionEn: 'IPv4 ACL vs. IPv6 ACL Feature Comparison',
          captionRu: 'Сравнение IPv4 ACL и IPv6 ACL',
          headersEn: ['Feature', 'IPv4 ACL', 'IPv6 ACL'],
          headersRu: ['Характеристика', 'IPv4 ACL', 'IPv6 ACL'],
          rows: [
            ['Types Available', 'Standard & Extended', 'Extended-like ONLY (no standard)'],
            ['Naming', 'Numbered or Named', 'Named ONLY'],
            ['Address Format', 'IPv4 address + wildcard mask', 'IPv6 prefix/length (any = ::/0)'],
            ['Creation Command', 'access-list / ip access-list', 'ipv6 access-list <name>'],
            ['Submode Prompt', 'config-std-nacl / config-ext-nacl', 'config-ipv6-acl'],
            ['Interface Application', 'ip access-group <acl> in|out', 'ipv6 traffic-filter <name> in|out'],
            ['Implicit Ending', 'deny any / deny ip any any', 'permit nd-na, permit nd-ns, THEN deny ipv6 any any'],
            ['Verification', 'show access-lists', 'show ipv6 access-list (sequence number at end of line)']
          ]
        },
        code: {
          label: 'IPv6 ACL Configuration & Implicit ND Preservation (14.7.3)',
          content: 'R1(config)# ipv6 access-list LAN_ONLY\n' +
            'R1(config-ipv6-acl)# permit ipv6 2001:db8:1:1::/64 any\n' +
            '! Good practice: explicitly include ND rules before explicit deny ipv6 any any!\n' +
            'R1(config-ipv6-acl)# permit icmp any any nd-na\n' +
            'R1(config-ipv6-acl)# permit icmp any any nd-ns\n' +
            'R1(config-ipv6-acl)# deny ipv6 any any\n' +
            'R1(config-ipv6-acl)# exit\n' +
            'R1(config)# interface gigabitEthernet 0/0\n' +
            'R1(config-if)# ipv6 traffic-filter LAN_ONLY in\n\n' +
            'R1# show ipv6 access-list\n' +
            'IPv6 access list LAN_ONLY\n' +
            '    permit ipv6 2001:DB8:1:1::/64 any sequence 10\n' +
            '    permit icmp any any nd-na sequence 20\n' +
            '    permit icmp any any nd-ns sequence 30\n' +
            '    deny ipv6 any any sequence 40'
        },
        trap: {
          en: 'Apply IPv6 ACLs with "ipv6 traffic-filter NAME in|out" (NOT ipv6 access-group or ip access-group). Teredo wraps IPv6 inside IPv4 UDP (not TCP or GRE). Implicit nd-na and nd-ns permit Neighbor Discovery (not routing); writing an explicit "deny ipv6 any any" without them disables NDP! Watch for the Deny_WEB ordering bug: a specific deny placed after a broad permit never triggers.',
          ru: 'IPv6 ACL применяется командой «ipv6 traffic-filter NAME in|out» (не ipv6 access-group!). Teredo инкапсулирует IPv6 в IPv4 UDP (не TCP и не GRE). Неявные nd-na/nd-ns обеспечивают Neighbor Discovery, а явный deny ipv6 any any без них ломает NDP. Ошибка Deny_WEB: конкретный deny после широкого permit никогда не сработает.'
        },
        hook: {
          en: 'IPv6 ACL "grew up": it only uses real names (no number nicknames), only the full extended format, and attaches as a "traffic-filter". Teredo = a letter in a foreign language inside a regular envelope (IPv4 UDP). nd-na / nd-ns = "ARP for IPv6"—never block them.',
          ru: 'IPv6 ACL «повзрослел»: только по имени (никаких номерных кличек), только extended-формат и применяется как «traffic-filter». Teredo — письмо на другом языке в обычном конверте (IPv4 UDP). nd-na и nd-ns — «ARP для IPv6», запрещать нельзя.'
        }
      }
    ],
    quiz: [
      {
        qEn: 'What are the three rules governing how a router processes an ACL, and what happens if an ACL contains only deny statements?',
        qRu: 'Назови три правила обработки ACL маршрутизатором и объясни, что произойдёт, если ACL состоит только из строк deny.',
        aEn: '(1) ACEs are evaluated top-down sequentially; (2) First match wins—once a line matches, its action executes and the router stops reading the list; (3) Every ACL ends with an invisible implicit deny any / deny ip any any. An ACL with only deny statements drops 100% of traffic because everything not matched by explicit denies hits the implicit deny.',
        aRu: '(1) Строки проверяются сверху вниз; (2) действует правило первого совпадения (first match wins) — после совпадения чтение прекращается; (3) в конце всегда есть неявный implicit deny. ACL только из deny блокирует весь трафик, так как всё остальное падает в implicit deny.'
      },
      {
        qEn: 'State the 3P rule and calculate the maximum number of ACLs on a dual-stack (IPv4 + IPv6) router with 3 interfaces. Also, which packets bypass outbound ACLs?',
        qRu: 'Сформулируй правило 3P, посчитай максимум ACL для dual-stack роутера с 3 интерфейсами и укажи, какие пакеты не проверяются outbound ACL.',
        aEn: 'The 3P rule allows only ONE ACL per protocol, per direction, per interface. With 3 interfaces, 2 L3 protocols (IPv4/IPv6), and 2 directions (in/out), the maximum is 3 x 2 x 2 = 12 applied ACLs. Packets originated by the router itself bypass outbound ACL checks.',
        aRu: 'Правило 3P: только ОДИН ACL на протокол, на направление, на интерфейс. Для 3 интерфейсов, 2 протоколов и 2 направлений максимум равен 3 x 2 x 2 = 12 ACL. Пакеты, созданные самим роутером, не фильтруются его outbound ACL.'
      },
      {
        qEn: 'What are the number ranges and placement rules for Standard vs. Extended IPv4 ACLs, and what happens if you swap their placement?',
        qRu: 'Какие диапазоны номеров и правила размещения действуют для Standard и Extended IPv4 ACL, и что будет, если перепутать места?',
        aEn: 'Standard: 1-99 and 1300-1999, placed near the DESTINATION (because checking only source IP near the source would block that source to all networks). Extended: 100-199 and 2000-2699, placed near the SOURCE (to drop unwanted traffic early and save bandwidth; placing near destination works but wastes network bandwidth).',
        aRu: 'Standard: 1-99 и 1300-1999, ставятся ближе к ПОЛУЧАТЕЛЮ (иначе у источника они закроют источник для всех сетей). Extended: 100-199 и 2000-2699, ставятся ближе к ИСТОЧНИКУ (чтобы сразу отсекать мусор и экономить полосу; у получателя сработает, но напрасно нагрузит сеть).'
      },
      {
        qEn: 'Calculate the wildcard masks for: (a) 192.168.3.32/28, (b) 192.168.16.0 - 192.168.19.0, and (c) 172.16.0.0 - 172.19.255.255.',
        qRu: 'Вычисли wildcard-маски для: (а) 192.168.3.32/28, (б) 192.168.16.0 - 192.168.19.0 и (в) 172.16.0.0 - 172.19.255.255.',
        aEn: '(a) /28 mask is 255.255.255.240 -> 255.255.255.255 - 255.255.255.240 = 0.0.0.15. (b) Four /24 networks (16-19) summarize to /22 (255.255.252.0) -> wildcard 0.0.3.255. (c) Four /16 networks (16-19) summarize to /14 (255.252.0.0) -> wildcard 0.3.255.255.',
        aRu: '(а) Маска /28 равна 255.255.255.240 -> 255.255.255.255 минус маска = 0.0.0.15. (б) Четыре сети /24 (16-19) суммируются в /22 (255.255.252.0) -> 0.0.3.255. (в) Четыре сети /16 (16-19) суммируются в /14 (255.252.0.0) -> 0.3.255.255.'
      },
      {
        qEn: 'How does TCP "established" work, why is it NOT a true stateful firewall, and which ports in Cisco ACLs lack keywords?',
        qRu: 'Как работает ключевое слово TCP established, почему оно не является настоящим stateful-файрволом и какие порты не имеют ключевых слов в IOS?',
        aEn: 'established matches TCP segments with the ACK or RST flag set (blocking lone SYN packets from outside). It is NOT true stateful because it keeps no session table—an attacker can set ACK on a crafted packet to bypass the filter. SSH (22) and HTTPS (443) have no keywords and must be entered by number, whereas HTTP uses www (80) and DNS uses domain (53).',
        aRu: 'established пропускает TCP-сегменты с флагами ACK или RST (блокируя входящие SYN). Это не настоящий stateful, так как таблица сессий не ведётся и флаг ACK можно подделать. У SSH (22) и HTTPS (443) нет ключевых слов (только числа), тогда как HTTP = www, DNS = domain.'
      },
      {
        qEn: 'How do you fix an erroneous line 20 in a live ACL without dropping traffic, and how do you insert a new line above sequence 10?',
        qRu: 'Как исправить ошибочную строку 20 в работающем ACL без прерывания трафика и как вставить новую строку перед строкой 10?',
        aEn: 'Verify sequence numbers with "show access-lists" (not show running-config). Enter named mode (e.g., "ip access-list extended NAME"), remove line 20 with "no 20", and re-enter "20 <corrected ACE>". To insert above line 10, enter a lower sequence number such as "5 <new ACE>".',
        aRu: 'Посмотри номера через show access-lists (в show run их нет). Зайди в режим списка (ip access-list extended NAME), удали строку командой no 20 и введи 20 <исправленная строка>. Для вставки выше строки 10 используй меньший номер, например 5.'
      },
      {
        qEn: 'How do you protect VTY access and SNMP on a Cisco router, and which ICMP types are allowed inbound vs. outbound?',
        qRu: 'Как защитить VTY и SNMP на роутере Cisco, и какие типы ICMP разрешаются на вход и на выход?',
        aEn: 'Apply a standard ACL to all VTY lines with "access-class <acl> in" (never ip access-group) plus SSH. Disable unused SNMP with "no snmp-server" (more effective than an ACL because permitted source IPs can be spoofed). Permit inbound ICMP echo-reply, source-quench, and unreachable (block inbound echo & redirect); permit outbound echo, parameter-problem, packet-too-big, and source-quench.',
        aRu: 'На все линии VTY ставится access-class <acl> in (не ip access-group) и SSH. Ненужный SNMP выключается командой no snmp-server (надёжнее ACL, так как разрешённый IP можно подделать). Внутрь разрешают echo-reply, source-quench, unreachable (блокируя echo и redirect); наружу — echo, parameter-problem, packet-too-big, source-quench.'
      },
      {
        qEn: 'How are IPv6 ACLs applied, why do they include implicit nd-na and nd-ns permits, and how does Teredo abuse dual-stack networks?',
        qRu: 'Как применяются IPv6 ACL, зачем там неявные разрешения nd-na и nd-ns и как Teredo угрожает сетям dual-stack?',
        aEn: 'IPv6 ACLs are named-only, extended-like, use prefix/length, and are applied via "ipv6 traffic-filter NAME in|out". Because IPv6 Neighbor Discovery runs over L3 ICMPv6 (unlike L2 ARP in IPv4), every IPv6 ACL implicitly permits nd-na and nd-ns before implicit deny ipv6 any any; manually adding deny ipv6 any any without ND breaks NDP. Teredo encapsulates IPv6 inside IPv4 UDP so rogue RAs can let attackers pivot internally past IPv4-only firewalls.',
        aRu: 'IPv6 ACL бывают только именованными, работают как extended по префиксу/длине и применяются через ipv6 traffic-filter NAME in|out. Так как NDP работает поверх L3 ICMPv6 (а не L2 ARP), в конце перед deny ipv6 any any неявно разрешены nd-na и nd-ns (явный deny без них сломает NDP). Teredo прячет IPv6 внутри IPv4 UDP, позволяя после поддельного RA обходить IPv4-файрволы и перемещаться (pivot) внутри сети.'
      }
    ]
  });

  // =========================================================================
  // M15: Firewall Technologies
  // =========================================================================
  window.CSF_TOPICS.push({
    id: 'm15',
    part: 'part3',
    code: 'M15',
    lectures: [],
    titleEn: 'Firewall Technologies',
    titleRu: 'Технологии межсетевых экранов (Firewall)',
    summaryEn: 'Comprehensive examination of network firewalls: definition, the three shared properties of all firewalls, benefits vs. business risks/limitations, all seven firewall types and their OSI inspection depth, stateless packet filtering vs. stateful packet inspection (fragmentation, spoofing, dynamic ports, UDP/ICMP), Private/Public vs. DMZ traffic matrices, 4-layer defense-in-depth and screened subnets, Cisco firewall architectures (CBAC, ZPF & self zone, ASA security levels), real-world @Apollo scenario, limitations, and best practices.',
    summaryRu: 'Полный разбор межсетевых экранов: определение, три общих свойства всех файрволов, преимущества и бизнес-риски/ограничения, все семь типов файрволов и их глубина по OSI, сравнение stateless-фильтра и stateful-инспекции (фрагментация, спуфинг, динамические порты, UDP/ICMP), матрицы трафика Private/Public и DMZ, 4-уровневая защита (layered defense) и screened subnet, архитектуры Cisco (CBAC, ZPF и self zone, уровни безопасности ASA), сценарий @Apollo, ограничения и лучшие практики.',
    tags: ['firewall', 'stateless', 'stateful', 'proxy', 'ngfw', 'dmz', 'screened-subnet', 'bastion-host', 'zpf', 'layered-defense'],
    sections: [
      {
        id: 'm15-1',
        num: '15.1',
        titleEn: 'Definition, 3 Core Properties, Benefits & Business Risks',
        titleRu: 'Определение, 3 обязательных свойства, плюсы и бизнес-риски файрволов',
        en: '<p>Born after the 1988 Morris worm demonstrated that open networks needed segmentation (with early packet filters built at DEC in the late 1980s), a <strong>firewall</strong> is defined by Cisco as <strong>a system, or group of systems, that enforces an access control policy between networks</strong>. Two key details: a firewall need not be a single hardware box, and it sits at a network boundary controlling what crosses.</p>' +
          '<p><strong>Three Core Properties Shared by ALL Firewalls:</strong></p>' +
          '<ol>' +
          '<li><strong>All traffic passes through it (Only Transit Point):</strong> All communications between internal and external networks must traverse the firewall—there are no uninspected backdoors.</li>' +
          '<li><strong>Only authorized traffic is allowed (Enforces Access Control Policy):</strong> Traffic is permitted or denied strictly according to the security policy (e.g., allow external HTTP/FTP/SMTP/IMAP to designated servers while denying spoofed internal source IPs, inbound ICMP <code>echo request</code>, and inbound MS Active Directory/SQL/Domain Local Broadcasts).</li>' +
          '<li><strong>The firewall itself is immune/resistant to penetration (Resistant to Network Attacks):</strong> The device itself is hardened against direct attacks and compromise.</li>' +
          '</ol>' +
          '<p><strong>Benefits vs. Limitations (Business &amp; Operational Risks):</strong></p>' +
          '<ul>' +
          '<li><strong>Benefits:</strong> (1) Prevent exposure of sensitive hosts, resources, and applications to untrusted users; (2) <strong>sanitize protocol flow</strong> to stop protocol-flaw exploits; (3) block malicious data from servers and clients; and (4) <strong>reduce security management complexity</strong> by centralizing access control at a few firewalls.</li>' +
          '<li><strong>Limitations / Risks:</strong> (1) A misconfigured firewall becomes a <strong>single point of failure</strong>; (2) data from many applications cannot pass securely; (3) users search for ways around the firewall (e.g., unauthorized VPNs), exposing the network; (4) network performance can slow down due to inspection latency; and (5) unauthorized traffic can be <strong>tunneled or hidden as legitimate traffic</strong>.</li>' +
          '</ul>',
        ru: '<p>Появившись после эпидемии червя Морриса (1988), показавшей необходимость изоляции сетей (первые пакетные фильтры создали в DEC в конце 1980-х), <strong>межсетевой экран (firewall)</strong> определяется в курсе Cisco как <strong>система или группа систем, обеспечивающая политику контроля доступа между сетями</strong>. Это не обязательно одна «коробка», и она стоит на границе сетей, контролируя пересекающий её трафик.</p>' +
          '<p><strong>Три обязательных свойства ЛЮБОГО файрвола:</strong></p>' +
          '<ol>' +
          '<li><strong>Единственная точка транзита (all traffic passes through it):</strong> весь трафик между внутренней и внешней сетью обязан проходить через файрвол.</li>' +
          '<li><strong>Исполнение политики (only authorized traffic allowed):</strong> пропускает трафик строго по правилам (например, разрешает трафик к веб-, FTP-, SMTP- и IMAP-серверам, но режет входящий anti-spoofing, входящий ICMP <code>echo request</code>, запросы MS Active Directory, MS SQL и широковещательные MS Domain Local Broadcasts).</li>' +
          '<li><strong>Устойчивость к взлому и атакам (immune/resistant to penetration):</strong> сам файрвол укреплён и устойчив к сетевым атакам.</li>' +
          '</ol>' +
          '<p><strong>Плюсы и бизнес-риски (ограничения):</strong></p>' +
          '<ul>' +
          '<li><strong>Плюсы:</strong> (1) скрывает чувствительные хосты и приложения от недоверенных пользователей; (2) <strong>очищает поток протоколов (sanitize protocol flow)</strong>, пресекая эксплуатацию ошибок протоколов; (3) блокирует вредоносные данные; (4) <strong>упрощает управление безопасностью</strong> за счёт централизации контроля.</li>' +
          '<li><strong>Минусы / риски:</strong> (1) ошибка настройки превращает файрвол в <strong>единую точку отказа (single point of failure)</strong>; (2) данные многих приложений не могут безопасно проходить через него; (3) пользователи ищут обходы (ставят личные VPN), открывая сеть атакам; (4) производительность сети может снижаться; (5) неразрешённый трафик можно <strong>туннелировать или замаскировать под легитимный</strong>.</li>' +
          '</ul>',
        table: {
          captionEn: 'Firewall Benefits vs. Limitations & Sample Allow/Deny Rules',
          captionRu: 'Преимущества, ограничения файрволов и типовые правила фильтрации',
          headersEn: ['Benefits (Pros)', 'Limitations / Risks (Cons)', 'Perimeter Allow vs. Deny Examples'],
          headersRu: ['Преимущества (Плюсы)', 'Ограничения / Риски (Минусы)', 'Примеры Allow и Deny на границе'],
          rows: [
            ['Hides sensitive hosts & apps', 'Misconfigured = single point of failure', 'ALLOW: External traffic to web, FTP, SMTP, IMAP servers'],
            ['Sanitizes protocol flow', 'Some app data cannot pass securely', 'DENY: Inbound packets with internal source IPs (anti-spoofing)'],
            ['Blocks malicious data', 'Users bypass it (e.g., rogue VPNs)', 'DENY: Inbound ICMP echo request (external ping)'],
            ['Reduces management complexity', 'Network performance can slow down', 'DENY: Inbound MS Active Directory, MS SQL & Domain broadcasts'],
            ['Centralized policy enforcement', 'Traffic can be tunneled / hidden as legit', 'Note: Firewalls do NOT forward solely on L2 MAC addresses']
          ]
        },
        trap: {
          en: '"Single point of failure" is a LIMITATION caused by misconfiguration. "Sanitize protocol flow" and "reduce security management complexity" are BENEFITS; "traffic tunneled or hidden as legitimate" is a LIMITATION. Firewalls block inbound ICMP echo REQUEST, not echo reply.',
          ru: '«Единая точка отказа» (single point of failure) — это МИНУС (следствие ошибки настройки). «Sanitize protocol flow» и «упрощение управления» — ПЛЮСЫ; «туннелирование трафика» — МИНУС. Блокируется входящий ICMP echo REQUEST, а не echo reply.'
        },
        hook: {
          en: 'A fire wall in a building: strong wall (resistant to attacks), one door (only transit point), strict guard (enforces policy). The risks are the flip side of "one door": if it jams, nobody passes (single point of failure) and a queue forms (slowdown); people climb windows (user bypass) or hide contraband in false-bottomed bags (tunneling).',
          ru: 'Противопожарная стена с одной дверью: крепкая стена (устойчива к атакам), одна дверь (единственный транзит), строгий вахтёр (политика). Минусы — обратная сторона одной двери: заклинило — отказ, очередь — падение скорости, люди лезут в окно (обходы), контрабанда в двойном дне (туннели).'
        }
      },
      {
        id: 'm15-2',
        num: '15.2',
        titleEn: 'All 7 Firewall Types & OSI Inspection Depth',
        titleRu: 'Все 7 типов файрволов и глубина инспекции по модели OSI',
        en: '<p>Firewalls evolved as attackers defeated each prior generation. Cisco classifies <strong>seven firewall types</strong> (memorize the exact OSI layers and exam phrases):</p>' +
          '<ol>' +
          '<li><strong>Packet Filtering Firewall (Stateless, Layers 3 &amp; 4):</strong> Usually part of a router firewall (e.g., Cisco ACLs, AWS Network ACLs). Performs a simple policy table look-up on source/destination IP, protocol, source/destination ports, and TCP <code>SYN</code> receipt.</li>' +
          '<li><strong>Stateful Firewall / SPI (Layers 3, 4 &amp; 5, classified at L3):</strong> Tracks connection status in a <strong>state table</strong> (emerged early 1990s, e.g., Check Point FireWall-1, AWS Security Groups). Permits return packets only if they belong to an existing connection; the <strong>most versatile and most common</strong> firewall technology.</li>' +
          '<li><strong>Application Gateway / Proxy Firewall (Layers 3, 4, 5 &amp; 7):</strong> Filters mostly in software up to the application layer. The client connects to the proxy, and the proxy opens a separate connection to the remote server <strong>on behalf of the client</strong>—so the remote server sees only the proxy (e.g., Squid, Zscaler). <em>Note: Cisco explicitly lists Layers 3, 4, 5, and 7 (skipping Layer 6!).</em></li>' +
          '<li><strong>Next-Generation Firewall / NGFW ("Beyond Stateful"):</strong> Goes beyond stateful inspection by adding <strong>integrated intrusion prevention (IPS)</strong>, <strong>application awareness and control</strong> (identifying apps like BitTorrent even disguised on port 443), upgrade paths for future threat intelligence feeds, and techniques for evolving threats (e.g., Cisco Firepower, Palo Alto, FortiGate).</li>' +
          '<li><strong>Host-Based Firewall:</strong> A PC or server running local firewall software (e.g., Windows Defender Firewall, Linux <code>ufw</code>/<code>iptables</code>, macOS firewall). Crucial when laptops leave the corporate perimeter.</li>' +
          '<li><strong>Transparent Firewall:</strong> Filters IP traffic between a pair of <strong>bridged interfaces</strong> ("bump in the wire"), allowing insertion into an existing network without re-IP addressing (e.g., Cisco ASA in transparent mode).</li>' +
          '<li><strong>Hybrid Firewall:</strong> A combination of various firewall types. Course example: an <em>application inspection firewall</em> combining stateful inspection with an application gateway/proxy.</li>' +
          '</ol>',
        ru: '<p>Типы файрволов появлялись по мере того, как злоумышленники учились обходить предыдущее поколение. Курс Cisco выделяет <strong>семь типов межсетевых экранов</strong> (выучи точные уровни OSI и ключевые слова экзамена):</p>' +
          '<ol>' +
          '<li><strong>Packet Filtering (Stateless, уровни 3 и 4):</strong> обычно встроен в маршрутизатор (Cisco ACL, AWS NACL). Простой поиск в таблице политики (policy table look-up) по IP источника/назначения, протоколу, портам и получению флага <code>SYN</code>.</li>' +
          '<li><strong>Stateful Firewall / SPI (уровни 3, 4 и 5, классифицируется на L3):</strong> ведёт таблицу открытых соединений (<strong>state table</strong>). Пропускает ответы только для существующих сессий; <strong>самый универсальный и распространённый</strong> тип (домашний роутер с NAT, AWS Security Groups).</li>' +
          '<li><strong>Application Gateway / Proxy Firewall (уровни 3, 4, 5 и 7):</strong> работает преимущественно программно. Клиент соединяется с прокси, а прокси обращается к серверу <strong>от имени клиента (on behalf of the client)</strong> — сервер видит только прокси (Squid, Zscaler). <em>Важно: в учебнике указаны уровни 3, 4, 5 и 7 — уровень 6 пропущен!</em></li>' +
          '<li><strong>Next-Generation Firewall / NGFW («beyond stateful»):</strong> добавляет к stateful <strong>встроенную IPS</strong> (integrated intrusion prevention), <strong>распознавание и контроль приложений</strong> (application awareness — отличает BitTorrent внутри порта 443), каналы обновления фидов угроз и защиту от новых атак (Cisco Firepower, Palo Alto, FortiGate).</li>' +
          '<li><strong>Host-Based Firewall:</strong> ПК или сервер с локальным программным файрволом (Windows Defender Firewall, Ubuntu <code>ufw</code>, macOS firewall). Защищает ноутбуки вне офиса.</li>' +
          '<li><strong>Transparent Firewall:</strong> фильтрует IP-трафик между парой <strong>bridged-интерфейсов</strong> (режим моста «bump in the wire» без смены IP-адресации, например Cisco ASA transparent mode).</li>' +
          '<li><strong>Hybrid Firewall:</strong> комбинация различных типов файрволов. Пример курса: <em>application inspection firewall</em> = stateful + application gateway.</li>' +
          '</ol>',
        table: {
          captionEn: 'The 7 Firewall Types, OSI Layers & Exam Keywords (CYU 15.1.3)',
          captionRu: 'Семь типов файрволов, уровни OSI и ключевые слова экзамена (CYU 15.1.3)',
          headersEn: ['Firewall Type', 'OSI Layers', 'Core Mechanism & Exam Keywords'],
          headersRu: ['Тип файрвола', 'Уровни OSI', 'Механизм и ключевые фразы на экзамене'],
          rows: [
            ['Packet Filtering', 'Layers 3 & 4', 'Stateless; "part of a router firewall"; simple policy table look-up (IP, proto, ports, SYN)'],
            ['Stateful (SPI)', 'Layers 3, 4 & 5', 'Uses a "state table"; "most versatile and most common"; primary means of defense'],
            ['Application Gateway (Proxy)', 'Layers 3, 4, 5 & 7', 'Connects "on behalf of the client"; "server sees only the proxy"; done in software'],
            ['Next-Generation (NGFW)', 'Beyond stateful (up to L7)', '"Integrated intrusion prevention" (IPS), "application awareness and control", upgrade feeds'],
            ['Host-Based', 'Host OS level', '"PC or server with firewall software running on it" (Windows Defender, ufw)'],
            ['Transparent', 'L2 bridge inspecting L3 IP', 'Filters IP traffic "between a pair of bridged interfaces"'],
            ['Hybrid', 'Combined layers', '"Combination of various firewall types" (e.g., application inspection = stateful + proxy)']
          ]
        },
        trap: {
          en: 'Application gateway = Layers 3, 4, 5, and 7 ("Layers 3 to 7" is marked WRONG in Cisco exams because Layer 6 is excluded!). Application gateway and proxy are synonyms; stateless and packet filtering are synonyms. "Application inspection firewall" is an example of HYBRID, while "combination of various types" is HYBRID (not NGFW).',
          ru: 'Application gateway = уровни 3, 4, 5 и 7 (вариант «с 3 по 7» в тесте Cisco неверный, так как 6-й не назван!). Proxy = Application gateway; Stateless = Packet filtering. «Application inspection firewall» и «комбинация разных типов» — это HYBRID, а не NGFW.'
        },
        hook: {
          en: 'Elevator floors: Packet filter stops at 3-4; Stateful reaches 5; Proxy goes 3-4-5 and jumps straight to 7 (skipping floor 6!). Hybrid = hybrid car (gas + electric = stateful + proxy). Transparent = glass pane (bridged, invisible IP). Host-based = personal bodyguard.',
          ru: 'Этажи в лифте: Packet filter (3-4), Stateful (3-4-5), Proxy (3-4-5 и сразу 7 без 6-го!). Hybrid — гибридный авто (stateful + proxy). Transparent — прозрачное стекло (bridge без своих IP). Host-based — личный телохранитель.'
        }
      },
      {
        id: 'm15-3',
        num: '15.3',
        titleEn: 'Stateless Packet Filtering vs. Stateful Inspection (Deep Comparison)',
        titleRu: 'Сравнение Packet Filtering (Stateless) и Stateful Inspection',
        en: '<p>Understanding why organizations migrated from stateless packet filters to stateful firewalls—and where both still fall short—is heavily tested:</p>' +
          '<p><strong>Packet Filtering (Stateless) Advantages &amp; Disadvantages:</strong></p>' +
          '<ul>' +
          '<li><strong>Advantages:</strong> Simple <code>permit</code>/<code>deny</code> rule sets; <strong>low impact</strong> on network performance; easy to implement and supported by most routers; initial degree of L3 security; performs nearly all tasks of high-end firewalls at much lower cost.</li>' +
          '<li><strong>Disadvantages:</strong> (1) <strong>Susceptible to IP spoofing</strong> (a forged packet matching the ACL gets through); (2) <strong>Cannot reliably filter fragmented packets</strong>—the TCP header containing port numbers exists <em>only in the first fragment</em>, so subsequent fragments pass unconditionally (exploited by RFC 1858 tiny-fragment attacks); (3) <strong>Complex ACLs</strong> become hard to maintain at scale; (4) <strong>Cannot dynamically filter</strong>—protocols using <strong>dynamic port negotiation</strong> require opening huge port ranges.</li>' +
          '</ul>' +
          '<p><strong>Stateful Inspection (SPI) Benefits &amp; Limitations:</strong></p>' +
          '<ul>' +
          '<li><strong>Benefits:</strong> Often the <strong>primary means of defense</strong>; strengthens packet filtering with stricter connection control; <strong>improved performance</strong> over packet filters or proxies; <strong>defends against IP spoofing and DoS</strong> by verifying each packet against the state table; provides richer log data.</li>' +
          '<li><strong>Limitations:</strong> (1) <strong>Cannot stop application-layer (L7) attacks</strong> (blind to HTTP payloads); (2) <strong>Not all protocols are stateful</strong>—per Cisco, <strong>UDP and ICMP</strong> lack connection-setup flags (like TCP SYN/ACK) for the state table (note: real products create timer-based pseudo-states for DNS/ping, but answer "UDP and ICMP" on the exam); (3) still struggles with <strong>dynamic port negotiation</strong>; (4) <strong>no user authentication</strong>.</li>' +
          '</ul>',
        ru: '<p>На экзамене постоянно проверяют причины перехода от пакетных фильтров к stateful-файрволам и общие слабости обоих подходов:</p>' +
          '<p><strong>Packet Filtering (Stateless) — плюсы и минусы:</strong></p>' +
          '<ul>' +
          '<li><strong>Плюсы:</strong> простые правила <code>permit</code>/<code>deny</code>; <strong>низкое влияние</strong> на производительность сети; простота внедрения и поддержка большинством роутеров; базовая защита на L3; низкая цена.</li>' +
          '<li><strong>Минусы:</strong> (1) <strong>уязвим к IP-спуфингу</strong> (поддельный пакет с подходящим IP пройдёт); (2) <strong>ненадёжная фильтрация фрагментированных пакетов</strong> — TCP-заголовок с портами есть только в <em>первом фрагменте</em>, а остальные пропускаются безусловно (атака «tiny fragment», RFC 1858); (3) <strong>сложные ACL</strong> трудно поддерживать в большой сети; (4) <strong>не умеет динамически фильтровать</strong> — при согласовании динамических портов приходится открывать широкие диапазоны.</li>' +
          '</ul>' +
          '<p><strong>Stateful Inspection (SPI) — плюсы и минусы:</strong></p>' +
          '<ul>' +
          '<li><strong>Плюсы:</strong> часто выступает <strong>основным средством защиты (primary means of defense)</strong>; усиливает пакетную фильтрацию; <strong>быстрее</strong> (improved performance) пакетных фильтров и прокси; <strong>защищает от IP-спуфинга и DoS</strong>, сверяя пакет со state table; даёт больше информации в логах.</li>' +
          '<li><strong>Минусы:</strong> (1) <strong>не останавливает атаки уровня приложений (L7)</strong> (не видит содержимое HTTP); (2) <strong>не все протоколы stateful</strong> — по курсу <strong>UDP и ICMP</strong> не имеют флагов установления соединения для таблицы состояний (хотя в реальных продуктах используют «псевдосостояние» по таймерам, на экзамене отвечай строго по учебнику); (3) трудно отслеживать <strong>dynamic port negotiation</strong>; (4) <strong>нет аутентификации пользователей</strong>.</li>' +
          '</ul>',
        table: {
          captionEn: 'Stateless Packet Filter vs. Stateful Inspection Comparison Matrix',
          captionRu: 'Сравнительная матрица Stateless Packet Filter и Stateful Firewall',
          headersEn: ['Feature / Vulnerability', 'Packet Filter (Stateless)', 'Stateful Firewall (SPI)'],
          headersRu: ['Параметр / Уязвимость', 'Packet Filter (Stateless)', 'Stateful Firewall (SPI)'],
          rows: [
            ['Connection Memory', 'None (examines each packet alone)', 'State table of active connections'],
            ['OSI Layers', 'Layers 3 & 4', 'Layers 3, 4 & 5 (classified at L3)'],
            ['IP Spoofing', 'Susceptible (can be fooled by fake headers)', 'Defends (must belong to existing connection)'],
            ['Fragmented Packets', 'Passes fragments 2..N unconditionally', 'Reassembles / tracks session state'],
            ['DoS & Logging', 'Basic / poorer logs', 'Defends against DoS; richer connection logs'],
            ['Dynamic Port Negotiation', 'Weakness (must open broad port ranges)', 'Weakness (still difficult to track)'],
            ['UDP & ICMP Tracking', 'Stateless', 'Course rule: UDP and ICMP are NOT stateful'],
            ['L7 Payloads & User Auth', 'Blind to L7; no user authentication', 'Blind to L7; no user authentication (use Proxy/NGFW)']
          ]
        },
        trap: {
          en: 'Two classic pairs of traps: (1) "Simple permit or deny rule sets" is a packet filter ADVANTAGE, while "complex ACLs" is a DISADVANTAGE; (2) Packet filter is SUSCEPTIBLE to spoofing, Stateful DEFENDS against it—yet DYNAMIC PORT NEGOTIATION is a limitation of BOTH! Also, performance impact of packet filters is LOW (not high), and the "non-stateful" protocols are UDP and ICMP.',
          ru: 'Две пары ловушек: (1) «простые правила permit/deny» — ПЛЮС пакетного фильтра, а «сложные ACL» — МИНУС; (2) фильтр УЯЗВИМ к спуфингу, а stateful ЗАЩИЩАЕТ, но динамическое согласование портов — слабость ОБОИХ! Влияние пакетного фильтра на сеть — НИЗКОЕ, а не-stateful протоколы по курсу — UDP и ICMP.'
        },
        hook: {
          en: 'Packet filter = customs checking only the train locomotive (first fragment carries the TCP ports; remaining cars roll through unchecked). Stateful = guard with a logbook who records "Ivanov went out for coffee" and lets only Ivanov back in—but never looks inside the coffee cup (no L7), never checks ID (no user auth), and skips UDP/ICMP couriers.',
          ru: 'Пакетный фильтр — таможенник, проверяющий только локомотив (порты лишь в первом фрагменте, остальные вагоны едут без досмотра). Stateful — охранник с журналом: впустит Иванова обратно, но не заглянет в стакан (нет L7), не спросит паспорт (нет аутентификации) и не запишет курьеров UDP/ICMP.'
        }
      },
      {
        id: 'm15-4',
        num: '15.4',
        titleEn: 'Network Topologies: Private/Public (2-Interface) vs. DMZ (3-Interface)',
        titleRu: 'Топологии сети: Private/Public (2 интерфейса) и DMZ (3 интерфейса)',
        en: '<p>Firewall network design defines how <strong>device interfaces</strong> permit or deny traffic based on source, destination, and traffic type across trusted and untrusted regions:</p>' +
          '<ul>' +
          '<li><strong>Private and Public Design (Two-Interface Firewall):</strong> One <strong>Private (inside, trusted)</strong> interface and one <strong>Public (outside, untrusted)</strong> interface. Traffic from <code>Private → Public</code> is permitted and inspected (related return traffic is allowed back); traffic from <code>Public → Private</code> is generally blocked.</li>' +
          '<li><strong>Demilitarized Zone (DMZ) Design (Three-Interface Firewall):</strong> Named after the buffer strip between North and South Korea (1953), a DMZ adds a third interface isolating publicly accessible servers (web, email, DNS) from the internal LAN. <strong>Crucial rule: The DMZ is NOT a trusted zone.</strong> If an attacker compromises the public web server in the DMZ, strict rules stop them from pivoting into the internal network:</li>' +
          '<li><code>Private → Public or DMZ</code>: Inspected and permitted with <strong>little or no restriction</strong>; return traffic is permitted.</li>' +
          '<li><code>DMZ → Private</code>: <strong>Usually blocked</strong> (isolates internal databases/clients if a DMZ server is hacked).</li>' +
          '<li><code>DMZ → Public</code>: <strong>Selectively permitted</strong> based on service requirements.</li>' +
          '<li><code>Public → DMZ</code>: <strong>Selectively permitted and inspected</strong> (typically email, DNS, HTTP, HTTPS), with return traffic dynamically permitted.</li>' +
          '<li><code>Public → Private</code>: <strong>Blocked</strong>.</li>' +
          '</ul>' +
          '<p><em>Real-world warning:</em> Consumer home routers often label a "DMZ host" setting—that is NOT a true isolated DMZ; it simply forwards all unsolicited inbound ports to a single host sitting inside your trusted LAN.</p>',
        ru: '<p>Сетевой дизайн файрвола строится вокруг <strong>интерфейсов устройства</strong>, разделяющих сеть на доверенные (trusted) и недоверенные (untrusted) сегменты:</p>' +
          '<ul>' +
          '<li><strong>Схема Private и Public (файрвол с 2 интерфейсами):</strong> один внутренний интерфейс (<strong>Private / inside, доверенный</strong>) и один внешний (<strong>Public / outside, недоверенный</strong>). Трафик <code>Private → Public</code> разрешён и инспектируется (ответы пропускаются); трафик <code>Public → Private</code>, как правило, блокируется.</li>' +
          '<li><strong>Схема с DMZ (файрвол с 3 интерфейсами: Inside, Outside, DMZ):</strong> демилитаризованная зона (DMZ) выносит публичные серверы (web, почта, DNS) в отдельный буферный сегмент. <strong>Критично: DMZ НЕ является доверенной зоной!</strong> При взломе веб-сервера в DMZ злоумышленник остаётся изолированным от внутренней сети:</li>' +
          '<li><code>Private → Public или DMZ</code>: проверяется и разрешается <strong>почти без ограничений (little or no restriction)</strong>; ответ пропускается.</li>' +
          '<li><code>DMZ → Private</code>: <strong>обычно блокируется</strong> (защита внутренних баз при взломе сервера в DMZ).</li>' +
          '<li><code>DMZ → Public</code>: <strong>выборочно разрешается</strong> по потребностям сервисов.</li>' +
          '<li><code>Public → DMZ</code>: <strong>выборочно разрешается и инспектируется</strong> (обычно почта, DNS, HTTP, HTTPS), обратный трафик разрешается динамически.</li>' +
          '<li><code>Public → Private</code>: <strong>блокируется</strong>.</li>' +
          '</ul>' +
          '<p><em>Реальная оговорка:</em> функция «DMZ host» в домашнем Wi-Fi роутере — это не настоящая DMZ, а просто проброс всех входящих портов на один ПК внутри домашней сети.</p>',
        table: {
          captionEn: 'Private/Public vs. Three-Interface DMZ Traffic Policy Matrix',
          captionRu: 'Матрица правил трафика для Private/Public и DMZ (3 интерфейса)',
          headersEn: ['Direction', 'Design', 'Policy & Rationale'],
          headersRu: ['Направление', 'Дизайн', 'Правило и обоснование'],
          rows: [
            ['Private -> Public', '2-Interface & DMZ', 'Permitted & inspected; return traffic permitted'],
            ['Private -> DMZ', '3-Interface DMZ', 'Inspected & permitted with little or no restriction (admins manage servers)'],
            ['DMZ -> Private', '3-Interface DMZ', 'USUALLY BLOCKED (prevents hacked public server from reaching internal LAN)'],
            ['DMZ -> Public', '3-Interface DMZ', 'Selectively permitted based on service requirements'],
            ['Public -> DMZ', '3-Interface DMZ', 'Selectively permitted & inspected (email, DNS, HTTP, HTTPS); dynamic return'],
            ['Public -> Private', '2-Interface & DMZ', 'BLOCKED (untrusted internet cannot initiate inward connections)']
          ]
        },
        trap: {
          en: 'Exam traps: "Two-interface firewall" = Private/Public (NOT DMZ). DMZ is NOT trusted (CYU 15.2.3!). Memorize exact phrasing: Private -> DMZ has "little or no restriction", Public -> DMZ is "selectively permitted and inspected", and DMZ -> Private is "usually blocked".',
          ru: 'Ловушки: «двухинтерфейсный файрвол» — это Private/Public, не DMZ. DMZ НЕ является доверенной зоной (CYU 15.2.3). Формулировки: Private -> DMZ («почти без ограничений»), Public -> DMZ («выборочно разрешено и проверяется»), DMZ -> Private («обычно блокируется»).'
        },
        hook: {
          en: 'DMZ = hallway of an apartment. A courier (internet) can enter the hallway on business (email/DNS/web) but NEVER the bedroom (private). Even items left in the hallway cannot walk into the bedroom by themselves (DMZ -> private blocked). Count doors: 2 = private/public, 3 = DMZ.',
          ru: 'DMZ — прихожая квартиры: курьера (интернет) пускают только в прихожую и по делу, в спальню (private) нельзя, и из прихожей в спальню само ничего не ходит. Считай двери: 2 = private/public, 3 = DMZ.'
        }
      },
      {
        id: 'm15-5',
        num: '15.5',
        titleEn: 'Layered Defense (Defense-in-Depth), Screened Subnet & Bastion Host',
        titleRu: 'Многоуровневая защита (Layered Defense), Screened Subnet и Bastion Host',
        en: '<p>Relying on a single perimeter firewall creates a single line of failure. <strong>Layered defense (defense-in-depth)</strong> combines different types of firewalls and security controls across multiple areas of the network to add depth—if one layer is misconfigured or bypassed, inner layers still protect critical assets.</p>' +
          '<p><strong>Cisco\'s 4 Security Layers (Numbered STRICTLY from the INSIDE OUT):</strong></p>' +
          '<ol>' +
          '<li><strong>Layer 1 — Network Core Security (Innermost):</strong> Focuses on <strong>survivability</strong>, high availability, and core routing/switching protection.</li>' +
          '<li><strong>Layer 2 — Perimeter Security:</strong> Protects <strong>boundaries between security zones</strong> (e.g., internet edge, DMZ isolation).</li>' +
          '<li><strong>Layer 3 — Communications Security:</strong> Focuses on <strong>information assurance</strong> (encryption, IPsec/TLS VPNs, secure transport).</li>' +
          '<li><strong>Layer 4 — Endpoint Security (Outermost):</strong> Focuses on <strong>identity and device compliance</strong> (host-based firewalls, NAC, antimalware/EDR).</li>' +
          '</ol>' +
          '<p><strong>Screened Subnet &amp; Bastion Host Hardening:</strong> A <strong>screened subnet</strong> is a multi-layered DMZ setup placing a <strong>bastion host</strong>—a heavily <strong>hardened computer</strong> (unused services removed, patched, strict host firewall, minimal accounts, logged)—inside the DMZ between two filtering routers. External traffic must pass <strong>three policy enforcement points</strong> in sequence: (1) <strong>Edge Router</strong> (outer packet filter allowing only traffic destined for the DMZ bastion), (2) <strong>Bastion Host</strong> (hardened DMZ server/proxy), and (3) <strong>Interior Screening Router</strong> (inner packet filter blocking unauthorized DMZ-to-inside flows) before reaching (4) the <strong>Internal Host</strong>.</p>',
        ru: '<p>Один пограничный файрвол — это всего одна линия обороны. <strong>Многоуровневая защита (layered defense / эшелонированная оборона)</strong> комбинирует разные типы файрволов и механизмы защиты в разных точках сети, чтобы ошибка на одном рубеже не открыла всю организацию.</p>' +
          '<p><strong>Четыре слоя защиты Cisco (нумеруются СТРОГО ИЗНУТРИ НАРУЖУ):</strong></p>' +
          '<ol>' +
          '<li><strong>Слой 1 — Network Core Security (ядро сети, самый внутренний):</strong> отвечает за <strong>живучесть (survivability)</strong> и целостность ядра маршрутизации/коммутации.</li>' +
          '<li><strong>Слой 2 — Perimeter Security (периметр):</strong> защищает <strong>границы между зонами безопасности (boundaries between zones)</strong>.</li>' +
          '<li><strong>Слой 3 — Communications Security (коммуникации):</strong> обеспечивает <strong>защиту передаваемой информации (information assurance)</strong> — шифрование, VPN.</li>' +
          '<li><strong>Слой 4 — Endpoint Security (конечные устройства, внешний рубеж):</strong> отвечает за <strong>идентификацию и соответствие устройств (identity and device compliance)</strong> — локальные файрволы, NAC, антивирус.</li>' +
          '</ol>' +
          '<p><strong>Screened Subnet и укрепление Bastion Host:</strong> <strong>Screened subnet</strong> («экранированная подсеть») — классическая архитектура DMZ, в которой <strong>bastion host</strong> (максимально укреплённый — <em>hardened</em> — компьютер в DMZ: отключены все лишние сервисы и порты, минимум учётных записей, актуальные патчи, аудит) размещается между двумя фильтрующими маршрутизаторами. Трафик из интернета должен пройти <strong>три точки применения политики</strong>: (1) <strong>Edge Router</strong> (внешний пакетный фильтр), (2) <strong>Bastion Host</strong> (в DMZ) и (3) <strong>Interior Screening Router</strong> (внутренний фильтр) на пути к (4) <strong>Internal Host</strong>.</p>',
        table: {
          captionEn: 'The 4 Defense-in-Depth Layers (Inside-Out) & Exam Keyword Mapping',
          captionRu: 'Четыре слоя эшелонированной защиты (изнутри наружу) и ключевые слова',
          headersEn: ['Layer # (Inside-Out)', 'Layer Name', 'Primary Security Focus (Exam Match)'],
          headersRu: ['Слой # (Изнутри наружу)', 'Название слоя', 'Ключевой фокус (на экзамене)'],
          rows: [
            ['Layer 1 (Innermost)', 'Network Core Security', 'Survivability & core infrastructure resilience'],
            ['Layer 2', 'Perimeter Security', 'Boundaries between zones (edge & DMZ isolation)'],
            ['Layer 3', 'Communications Security', 'Information assurance (confidentiality/integrity in transit)'],
            ['Layer 4 (Outermost)', 'Endpoint Security', 'Identity and device compliance (hosts, NAC, host firewalls)'],
            ['DMZ Pattern', 'Bastion Host in Screened Subnet', 'Hardened computer in DMZ between edge router & interior screening router']
          ]
        },
        code: {
          label: '4-Layer Screened Subnet Packet Walk',
          content: '[Untrusted Internet]\n' +
            '        |\n' +
            '        v  (Policy Enforcement Point 1)\n' +
            '[Edge Router — Packet Filter]  --> Drops spoofed IPs, blocks direct access to Internal LAN\n' +
            '        |\n' +
            '        v  (Policy Enforcement Point 2: DMZ)\n' +
            '[Bastion Host — Hardened Server/Proxy]  --> Minimized OS, no extra services, terminates external session\n' +
            '        |\n' +
            '        v  (Policy Enforcement Point 3)\n' +
            '[Interior Screening Router]  --> Blocks DMZ -> Internal except strictly required DB/app ports\n' +
            '        |\n' +
            '        v\n' +
            '[Internal Trusted Host]'
        },
        trap: {
          en: 'Exam traps: Numbering runs INSIDE-OUT (1 = Core, 4 = Endpoint—NOT outside-in!). Match exact terms: "boundaries between zones" = Perimeter; "information assurance" = Communications; "identity and device compliance" = Endpoint; "survivability" = Network Core. No security layer "requires no security measures".',
          ru: 'Ловушки: нумерация идёт ИЗНУТРИ НАРУЖУ (1 — Core, 4 — Endpoint!). Ключевые соответствия: boundaries between zones = Perimeter; information assurance = Communications; identity & device compliance = Endpoint; survivability = Core. Не бывает слоя, не требующего мер безопасности.'
        },
        hook: {
          en: 'Inside-out layers: "Cats Prefer Cream Everyday" = Core -> Perimeter -> Communications -> Endpoint. A bastion is the fortified outer tower of a castle wall placed in front (in the DMZ) to take the first hit; a screened subnet places it behind a protective screen of two routers.',
          ru: 'Слои изнутри наружу: «Я Пошёл Кушать Эклер» (Ядро -> Периметр -> Коммуникации -> Эклер/Endpoint). Бастион — укреплённая передовая башня крепости в DMZ; screened subnet — подсеть «за ширмой» между двумя фильтрующими роутерами.'
        }
      },
      {
        id: 'm15-6',
        num: '15.6',
        titleEn: 'Cisco Firewall Architectures: Classic (CBAC), ZPF + Self Zone & ASA Levels',
        titleRu: 'Архитектуры Cisco: Classic IOS Firewall (CBAC), ZPF + Self Zone и уровни ASA',
        en: '<p>Cisco implements stateful and zone-based firewalling across three key architectures referenced in Modules 15–16:</p>' +
          '<ul>' +
          '<li><strong>1. Classic IOS Firewall (CBAC — Context-Based Access Control):</strong> Combines extended ACLs and per-interface <code>ip inspect</code> commands. Because rules live on individual interfaces, large multi-interface routers become complex to manage.</li>' +
          '<li><strong>2. Zone-Based Policy Firewall (ZPF) &amp; the <code>self</code> Zone (Section 15.2.1):</strong> Replaces per-interface rules by grouping interfaces with <em>similar functions or features</em> into <strong>security zones</strong> (e.g., <code>INSIDE</code>, <code>GUEST</code>, <code>DMZ</code>, <code>OUTSIDE</code>). Core ZPF rules: (a) traffic <strong>within the same zone passes freely</strong> (not subject to policy); (b) traffic <strong>between different zones is blocked by default</strong> until a unidirectional <code>zone-pair</code> policy explicitly allows (<code>pass</code>) or statefully tracks (<code>inspect</code>) it using C3PL (<code>class-map</code>/<code>policy-map</code>); (c) the <strong><code>self</code> zone</strong> represents the router itself (all of its interface IP addresses—traffic destined to or sourced from the router). It is the <strong>only exception to the default deny-any rule</strong> (by default, router management/control-plane traffic is permitted until you explicitly configure a policy with <code>self</code> for SSH, SNMP, and routing protocols). Classic CBAC and ZPF can coexist on the same router, but never on the same interface.</li>' +
          '<li><strong>3. Cisco ASA (Adaptive Security Appliance) Security Levels:</strong> Dedicated stateful firewall hardware assigning each interface a numeric <strong>security level from 0 to 100</strong> (e.g., <code>Inside = 100</code> most trusted, <code>DMZ = 50</code>, <code>Outside = 0</code> least trusted). By default, traffic is permitted from a <strong>higher security level to a lower security level</strong> (100 → 0 or 100 → 50) with return traffic allowed statefully, while lower-to-higher traffic (0 → 50 or 0 → 100) and same-level traffic are denied unless explicitly permitted by an ACL.</li>' +
          '</ul>',
        ru: '<p>В экосистеме Cisco применяются три основные архитектуры межсетевых экранов, связывающие модули 15 и 16:</p>' +
          '<ul>' +
          '<li><strong>1. Classic IOS Firewall (CBAC — Context-Based Access Control):</strong> комбинирует расширенные ACL и команды <code>ip inspect</code> непосредственно на каждом интерфейсе. При большом количестве интерфейсов превращается в сложную «паутину» правил.</li>' +
          '<li><strong>2. Zone-Based Policy Firewall (ZPF) и зона <code>self</code> (15.2.1):</strong> группирует интерфейсы со <em>схожими функциями</em> в <strong>зоны безопасности</strong> (<code>INSIDE</code>, <code>GUEST</code>, <code>DMZ</code>, <code>OUTSIDE</code>). Правила ZPF: (а) трафик <strong>внутри одной зоны ходит свободно</strong>; (б) трафик <strong>между зонами заблокирован по умолчанию</strong>, пока не настроена однонаправленная политика на паре зон (<code>zone-pair</code>) с действием <code>inspect</code> или <code>pass</code> на языке C3PL; (в) <strong>зона <code>self</code></strong> — это сам роутер со всеми его IP-адресами (трафик к роутеру и от роутера). Это <strong>единственное исключение из политики «deny any»</strong>: по умолчанию трафик управления (SSH, SNMP, маршрутизация) не блокируется, пока для <code>self</code> не задана отдельная пара зон. Classic и ZPF могут работать на одном роутере, но никогда на одном интерфейсе.</li>' +
          '<li><strong>3. Cisco ASA Security Levels (уровни безопасности 0–100):</strong> выделенный аппаратный stateful-файрвол, где каждому интерфейсу назначается числовой уровень доверия (обычно <code>Inside = 100</code>, <code>DMZ = 50</code>, <code>Outside = 0</code>). По умолчанию трафик от <strong>более высокого уровня к более низкому разрешён</strong> (100 → 0, 100 → 50) со stateful-возвратом, а от меньшего к большему (0 → 50, 0 → 100) — запрещён без явного ACL.</li>' +
          '</ul>',
        table: {
          captionEn: 'Cisco Firewall Architectures: Classic CBAC vs. IOS ZPF vs. Cisco ASA',
          captionRu: 'Сравнение архитектур Cisco: Classic CBAC, IOS ZPF и Cisco ASA',
          headersEn: ['Feature', 'Classic IOS Firewall (CBAC)', 'Cisco IOS ZPF', 'Cisco ASA'],
          headersRu: ['Параметр', 'Classic IOS Firewall (CBAC)', 'Cisco IOS ZPF', 'Cisco ASA'],
          rows: [
            ['Platform', 'Cisco IOS Router', 'Cisco IOS Router (12.4(6)T+)', 'Dedicated ASA Appliance'],
            ['Grouping Concept', 'Per-interface ACL + ip inspect', 'Security Zones (similar functions)', 'Security Levels (0 to 100)'],
            ['Default Behavior', 'Permits unless blocked by ACL', 'Same zone = pass; Inter-zone = drop', 'Higher -> Lower permitted; Lower -> Higher denied'],
            ['Router / Self Traffic', 'Interface/VTY ACLs', 'self zone (only exception to deny any)', 'Control-plane / management ACLs'],
            ['Policy Language', 'Extended ACLs + ip inspect', 'C3PL (class-map, policy-map, zone-pair)', 'ACL + MPF (Modular Policy Framework)']
          ]
        },
        code: {
          label: 'IOS ZPF + Self Zone & Cisco ASA Security Level Concepts',
          content: '! Cisco IOS ZPF: group interfaces into zones & protect self zone\n' +
            'R1(config)# zone security INSIDE\n' +
            'R1(config)# zone security OUTSIDE\n' +
            'R1(config)# zone-pair security IN-OUT source INSIDE destination OUTSIDE\n' +
            'R1(config-sec-zone-pair)# service-policy type inspect IN-TO-OUT-POLICY\n' +
            '! Restrict SSH to router itself (self zone) from OUTSIDE:\n' +
            'R1(config)# zone-pair security OUT-SELF source OUTSIDE destination self\n' +
            'R1(config-sec-zone-pair)# service-policy type inspect PROTECT-ROUTER\n\n' +
            '! Cisco ASA Security Levels (Higher -> Lower allowed by default):\n' +
            '! interface GigabitEthernet0/0 -> nameif inside  -> security-level 100\n' +
            '! interface GigabitEthernet0/1 -> nameif dmz     -> security-level 50\n' +
            '! interface GigabitEthernet0/2 -> nameif outside -> security-level 0'
        },
        trap: {
          en: '"Groups interfaces into zones with similar functions" = ZPF (NOT self zone). The self zone is ONLY the router itself (and is the only exception to default deny-any). Within the same ZPF zone, traffic passes freely; between zones, it is blocked until a policy exists. On Cisco ASA, higher-to-lower (100 -> 0) is permitted by default, NOT lower-to-higher.',
          ru: '«Группирует интерфейсы со схожими функциями в зоны» — это ZPF, не self zone. Self zone — это ТОЛЬКО сам роутер (единственное исключение из deny any). Внутри одной зоны ZPF трафик ходит свободно, между зонами — заблокирован. На Cisco ASA по умолчанию разрешён переход от большего уровня (100) к меньшему (0).'
        },
        hook: {
          en: 'ZPF = dormitory: your own floor (zone) is free to walk; another floor requires a pass (zone-pair policy); the warden\'s own room is the self zone (exempt from the general lock unless you write specific rules for it). ASA = water flowing downhill from 100 (inside) to 50 (DMZ) to 0 (outside), never uphill without a pump (ACL).',
          ru: 'ZPF — общежитие: по своему этажу (зоне) ходишь свободно, на чужой — по пропуску (политика), а self zone — комната коменданта. ASA — вода течёт сверху вниз: с высоты 100 (inside) на 50 (DMZ) и 0 (outside) сама, а снизу вверх — только по явному ACL.'
        }
      },
      {
        id: 'm15-7',
        num: '15.7',
        titleEn: '@Apollo Real-World Design, Firewall Limitations & Best Practices',
        titleRu: 'Сценарий @Apollo, чего файрвол НЕ умеет и лучшие практики',
        en: '<p><strong>A Day at @Apollo (Putting M15 Together):</strong> At 08:30 in a café, an employee\'s laptop relies on its <strong>host-based firewall</strong> (Windows Defender Public profile) because the corporate perimeter cannot protect it off-site. At 09:00 in the office, outbound web browsing crosses a <strong>stateful firewall</strong> (<code>Private → Public</code>, state table tracks replies) and an <strong>application gateway / web proxy</strong> (hiding internal IPs and filtering URL categories). At 10:00, external customers reach the company website in the <strong>DMZ</strong> (<code>Public → DMZ</code> permitted selectively on HTTPS/DNS/SMTP), while internet scanners targeting accounting (<code>Public → Private</code>) are dropped. At 11:00, an attacker who exploits a bug in the DMZ web app fails to pivot to the customer database because <code>DMZ → Private</code> is blocked. At 12:00, an intern\'s BitTorrent disguised on port 443 is caught by the <strong>NGFW</strong> via <em>application awareness</em> and its integrated <strong>IPS</strong>. At 14:00, the Almaty branch uses <strong>ZPF</strong> (<code>INSIDE</code>, <code>GUEST</code>, <code>OUTSIDE</code> + restricted <code>self</code> zone SSH). Yet at 17:00, someone plugs a personal Wi-Fi router under a desk—proving why perimeter firewalls alone are never enough.</p>' +
          '<p><strong>What Firewalls Do NOT Do (Critical Blind Spots):</strong></p>' +
          '<ul>' +
          '<li>Stop intrusions originating from <strong>hosts inside</strong> the same network/zone (insiders, compromised contractors—e.g., the 2013 Target breach via HVAC vendor credentials).</li>' +
          '<li>Protect against <strong>rogue access point</strong> installations, unauthorized modems, USB drives, or uninspected cloud bypasses.</li>' +
          '<li>Stop zero-day exploits or malicious payloads hidden inside an explicitly allowed port (without NGFW/IPS decryption &amp; inspection).</li>' +
          '<li>Replace <strong>backups and disaster recovery</strong> plans, or replace <strong>informed administrators and users</strong> (social engineering/phishing tricks users into opening the door).</li>' +
          '</ul>' +
          '<p><strong>Firewall Security Best Practices (Section 15.2.2 &amp; CYU 15.2.3):</strong> (1) Position firewalls at security boundaries, but <strong>never rely exclusively</strong> on them; (2) enforce <strong>deny all traffic by default</strong> and permit only explicitly needed services (disable unnecessary network services); (3) strictly control <strong>physical access</strong> to firewall devices; (4) regularly <strong>monitor firewall logs</strong>; (5) apply formal <strong>change management</strong> before modifying rules; and (6) remember firewalls primarily defend against <strong>technical attacks from the outside</strong>. In CYU 15.2.3, remember: internal networks (except DMZ) are <em>trusted</em>, the public internet is <em>untrusted</em>, and ZPF intra-zone traffic is <em>trusted</em>.</p>',
        ru: '<p><strong>Один день в компании @Apollo (все темы модуля в действии):</strong> В 08:30 ноутбук сотрудницы в кафе защищает только <strong>host-based firewall</strong> (Windows Defender в профиле Public). В 09:00 в офисе сотрудники выходят в веб через <strong>stateful firewall</strong> (<code>Private → Public</code> по state table) и <strong>web-прокси</strong> (application gateway скрывает внутренние IP). В 10:00 клиенты заходят на сайт в <strong>DMZ</strong> (<code>Public → DMZ</code> только HTTPS/SMTP/DNS), а сканер портов бухгалтерии (<code>Public → Private</code>) блокируется. В 11:00 взломанный веб-сервер в DMZ не даёт злоумышленнику пройти к базе клиентов из-за запрета <code>DMZ → Private</code>. В 12:00 стажёр запускает торрент под видом HTTPS на порту 443 — <strong>NGFW</strong> распознаёт приложение (<em>application awareness</em>) и блокирует его, а встроенный <strong>IPS</strong> ловит эксплойт. В 14:00 филиал в Алматы использует <strong>ZPF</strong> (зоны <code>INSIDE</code>, <code>GUEST</code>, <code>OUTSIDE</code> и SSH на <code>self</code> только для админов). В 17:00 сотрудник включает свой Wi-Fi роутер под столом — напоминание, что одного периметра мало.</p>' +
          '<p><strong>Чего файрвол НЕ умеет (слепые зоны):</strong></p>' +
          '<ul>' +
          '<li>Не останавливает атаки от <strong>хостов внутри</strong> сети или зоны (инсайдеры, подрядчики — как во взломе Target 2013 года).</li>' +
          '<li>Не защищает от <strong>rogue access point</strong>, неконтролируемых модемов, USB-накопителей и облачных обходов.</li>' +
          '<li>Не спасает от эксплойтов нулевого дня (zero-day) внутри легально открытого порта без глубокой инспекции IPS/NGFW.</li>' +
          '<li>Не заменяет <strong>резервное копирование (backup) и аварийное восстановление (DR)</strong>, а также <strong>обученных администраторов и пользователей</strong> (социальная инженерия обходит любые правила).</li>' +
          '</ul>' +
          '<p><strong>Лучшие практики эксплуатации (15.2.2 и CYU 15.2.3):</strong> (1) ставить файрволы на границах, но <strong>не полагаться только</strong> на них; (2) политика <strong>deny all by default</strong> и разрешение только нужных сервисов (отключать ненужные сетевые сервисы); (3) строгий контроль <strong>физического доступа</strong>; (4) регулярный <strong>мониторинг логов</strong>; (5) <strong>change management</strong> для всех изменений правил; (6) помнить, что файрвол защищает в основном от <strong>внешних технических атак</strong>. В тесте CYU 15.2.3: внутренние сети (кроме DMZ) — <em>trusted</em>, интернет — <em>untrusted</em>, трафик внутри одной зоны ZPF — <em>trusted</em>.</p>',
        table: {
          captionEn: 'Firewall Best Practices vs. Incorrect Exam Anti-Patterns',
          captionRu: 'Лучшие практики и ошибочные утверждения на экзамене',
          headersEn: ['Best Practice / Trust Rule (Correct)', 'Exam Distractor / Anti-Pattern (Wrong)'],
          headersRu: ['Правильная практика / Доверие', 'Ошибочный вариант на экзамене'],
          rows: [
            ['Deny all traffic by default; permit only needed services', 'Permit all traffic by default, then block specific bad traffic'],
            ['Disable unnecessary network services & harden devices', 'Keep all services enabled and filter only at the edge'],
            ['Strictly control physical access to firewall devices', 'Physical security is unrelated to network firewalls'],
            ['Regularly monitor logs & enforce change management', 'Logging is not required; edit production rules ad hoc'],
            ['Internal LANs (except DMZ) & intra-zone ZPF = trusted', 'DMZ is a trusted zone; firewalls stop insider attacks'],
            ['Layered defense: NAC, segmentation, backups, training', 'Rely exclusively on edge firewalls (and ignore rogue APs)']
          ]
        },
        trap: {
          en: 'Exam traps: "Permit all, then block specific traffic", "Logging is not required", "Firewalls only at the network edge", and "DMZ is trusted" are ALWAYS WRONG. Firewalls do NOT stop insiders or rogue APs.',
          ru: 'Ловушки: «Permit all, затем блокировать плохое», «логи не требуются», «файрволы только на границе» и «DMZ — доверенная зона» — всегда НЕВЕРНО. Файрвол НЕ останавливает инсайдеров и rogue AP.'
        },
        hook: {
          en: 'A firewall is a fence around a house: useless if the thief already lives inside (insider), if someone cuts a gate in the back fence (rogue AP), if the house burns down (backups/DR), or if the owner invites a scammer inside (user training). Deny by default = a strict party guest list.',
          ru: 'Файрвол — забор вокруг дома: бессилен, если вор уже внутри (инсайдер), кто-то прорубил калитку (rogue AP), дом сгорел (бэкапы) или хозяин сам открыл дверь мошеннику (обучение). Deny by default — строгий список гостей на входе.'
        }
      },
      {
        id: 'm15-8',
        num: '15.8',
        titleEn: 'Teacher Open-Ended Defense Questions & Master Memory Hooks',
        titleRu: 'Открытые вопросы преподавателя на защиту и сводная шпаргалка крючков',
        en: '<p>Oral exams rarely stop at definitions; instructors test deeper understanding with <strong>"Why?", "Where are the limits?", and "How would you design/respond?"</strong> questions using the 4-step structure: <em>What → How → Example → Why/Weakness</em>:</p>' +
          '<ul>' +
          '<li><strong>Why is a stateful firewall the primary defense if a proxy inspects deeper (L7)?</strong> Speed vs. depth balance. Proxies parse L7 payloads per protocol (slow/expensive), whereas stateful operates at L3–L5 faster than both packet filters and proxies while still blocking spoofing and DoS. Deep L7 inspection (proxy/NGFW) is layered where needed.</li>' +
          '<li><strong>Why can a firewall become a single point of failure, and how is it mitigated?</strong> Because it is the <em>only transit point</em>; failure or misconfiguration either halts all traffic or exposes the network. Mitigate with High Availability (HA) redundant pairs, formal change management, pre-deployment testing, and log monitoring.</li>' +
          '<li><strong>Compare Packet Filter, Stateful, and NGFW when a user runs BitTorrent over TCP port 443:</strong> Packet filter sees TCP 443 and passes it ("web"); Stateful sees an active outbound session and passes it; only the <strong>NGFW</strong> uses <em>application awareness</em> to identify BitTorrent inside port 443 and block it (while integrated IPS inspects for exploits).</li>' +
          '<li><strong>Scenario — E-commerce DMZ Design &amp; Breach Response:</strong> Place the public web server in the <strong>DMZ</strong> (<code>Public → DMZ</code> allows HTTPS only), and keep the customer database + staff in <strong>Private</strong>. Block <code>DMZ → Private</code> except one narrow port exception from web server to DB. If the web server is hacked, <code>DMZ → Private</code> blocks lateral movement; check firewall logs &amp; IPS alerts, isolate the host, and rebuild from clean backups.</li>' +
          '<li><strong>How do M14 ACLs, M15 Firewalls, M16 ZPF, and Zero Trust connect?</strong> An ACL (M14) is a stateless L3–L4 packet filter—the first rough edge layer (and building block inside NAT/ZPF/VPN). Stateful, proxy, and NGFW (M15) add connection state and L7 awareness. ZPF (M16) turns router interfaces into stateful zones. Today, remote work, cloud, and ubiquitous HTTPS blur the perimeter, pushing organizations toward NGFW decryption, endpoint EDR, microsegmentation, and <strong>Zero Trust</strong> (verify every user and device continuously).</li>' +
          '</ul>',
        ru: '<p>На устном экзамене преподаватель проверяет понимание вопросами <strong>«Почему?», «Где границы?» и «Как бы ты спроектировал?»</strong>. Отвечай за 40–60 секунд по формуле: <em>Что → Как → Пример → Зачем/слабость</em>:</p>' +
          '<ul>' +
          '<li><strong>Почему stateful считают основным средством защиты, если proxy смотрит глубже (L7)?</strong> Баланс скорости и защиты: proxy разбирает каждый протокол на L7 (медленно и ресурсоёмко), а stateful работает на L3–L5 быстрее и фильтра, и прокси, уже защищая от спуфинга и DoS. Глубокий L7-анализ (proxy/NGFW) добавляют точечно.</li>' +
          '<li><strong>Почему файрвол может стать единой точкой отказа и как это смягчают?</strong> Весь трафик идёт через одну точку (only transit point): поломка или ошибка правила либо остановит сеть, либо откроет её. Смягчают резервированием (пара HA), change management, тестированием правил и мониторингом логов.</li>' +
          '<li><strong>Сравни packet filter, stateful и NGFW на примере торрента через TCP-порт 443:</strong> Пакетный фильтр видит порт 443 и пропускает («веб»); stateful видит открытую сессию и тоже пропускает; только <strong>NGFW</strong> за счёт <em>application awareness</em> распознаёт BitTorrent внутри 443-го порта и блокирует его (а встроенный IPS ловит эксплойты).</li>' +
          '<li><strong>Сценарий — интернет-магазин и взлом сервера в DMZ:</strong> Веб-сервер ставится в <strong>DMZ</strong> (<code>Public → DMZ</code> только HTTPS), база клиентов и сотрудники — в <strong>Private</strong>. <code>DMZ → Private</code> закрыто, кроме одного узкого исключения с веб-сервера на порт БД. При взломе сайта запрет <code>DMZ → Private</code> и укреплённый bastion host останавливают злоумышленника; аналитик проверяет логи и IPS-алерты, изолирует сервер и восстанавливает из чистого бэкапа.</li>' +
          '<li><strong>Как связаны M14 ACL, M15 Firewall, M16 ZPF и Zero Trust?</strong> ACL (M14) — это stateless пакетный фильтр L3–L4 (первый грубый слой и компонент ZPF/NAT/VPN). Stateful, proxy и NGFW (M15) добавляют память о сессиях и знание приложений. ZPF (M16) переводит интерфейсы роутера в stateful-зоны. Сегодня из-за облаков, удалёнки и шифрования HTTPS одного периметра мало — компании переходят к расшифровке на NGFW, защите endpoint, сегментации и <strong>Zero Trust</strong>.</li>' +
          '</ul>',
        table: {
          captionEn: 'Master Memory Hooks Cheat Sheet (M14 & M15)',
          captionRu: 'Сводная таблица крючков памяти (M14 и M15)',
          headersEn: ['Concept', 'English Memory Hook', 'Russian Memory Hook'],
          headersRu: ['Понятие', 'Английский крючок', 'Русский крючок'],
          rows: [
            ['ACL & Placement', 'Club bouncer top-down; "S-D, E-S" (Standard-Dest, Extended-Source)', 'Охранник у входа; «S-D, E-S»; «Сначала снайпер, потом сеть»'],
            ['Wildcard & Ports', 'Joker (1=ignore, 0=match); "255 minus mask"; SSH 22 & HTTPS 443 = numbers', 'Джокер (1=любой, 0=точно); «255 минус маска»; SSH 22 и HTTPS 443 — без имени'],
            ['4 Firewall Guards', 'Envelope (Filter) | Logbook (Stateful) | Secretary (Proxy) | Logbook+Apps+IPS (NGFW)', 'Конверт (Filter) | Журнал (Stateful) | Секретарь (Proxy) | Журнал+Apps+IPS (NGFW)'],
            ['OSI Layers', 'Filter 3-4 | Stateful 3-5 | Proxy 3-4-5 then 7 (skips 6)', 'Filter 3-4 | Stateful 3-5 | Proxy 3-4-5 и сразу 7 (без 6)'],
            ['DMZ & ZPF', 'Hallway (courier enters, never bedroom) | Dormitory floors + Warden room (self)', 'Прихожая (в спальню нельзя) | Этажи общежития + комната коменданта (self)'],
            ['4 Layers (Inside-Out)', '"Cats Prefer Cream Everyday": Core -> Perimeter -> Comms -> Endpoint', '«Я Пошёл Кушать Эклер»: Ядро -> Периметр -> Коммуникации -> Endpoint']
          ]
        },
        code: {
          label: '40-Second Oral Defense Formula ("What -> How -> Example -> Why/Weakness")',
          content: '1. WHAT (1 sentence):   Define the concept clearly (e.g., "A stateful firewall tracks active connections in a state table...").\n' +
            '2. HOW (2-3 sentences): Explain the mechanism (e.g., "It inspects L3-L5 headers, records outbound sessions, and permits only matching return packets.").\n' +
            '3. EXAMPLE (1 line):    Give a concrete case (e.g., "Employees browse HTTPS; external scanners without a session entry are dropped.").\n' +
            '4. WHY / WEAKNESS:      State value & limit (e.g., "Blocks spoofing/DoS fast, but cannot inspect L7 HTTP payloads or track UDP/ICMP statefully per Cisco.").'
        },
        trap: {
          en: 'Remember exam-vs-reality distinctions: in real life NGFWs/firewalls keep timer-based pseudo-states for UDP/ICMP DNS/ping, and home routers call port-forwarding a "DMZ host"—but on the Cisco exam answer strictly by the curriculum: UDP and ICMP are "not stateful", and a DMZ is a 3-interface isolated segment.',
          ru: 'Не путай реальность и рамки учебника на экзамене: в жизни файрволы держат таймерное псевдосостояние для UDP/ICMP, а домашние роутеры называют проброс портов «DMZ» — но в тесте Cisco отвечай строго по курсу: UDP и ICMP не stateful, а DMZ — это изолированный сегмент с 3-м интерфейсом.'
        },
        hook: {
          en: 'Oral defense formula: "What -> How -> Example -> Why/Weakness" (40-60 seconds, structured and crisp).',
          ru: 'Формула устного ответа: «Что -> Как -> Пример -> Зачем/слабость» («Чай, Кофе, Пирог, Зефир» — 40-60 секунд).'
        }
      }
    ],
    quiz: [
      {
        qEn: 'What are the three properties shared by ALL firewalls, and list two benefits and two limitations of firewalls.',
        qRu: 'Назови три общих свойства любого файрвола, а также два преимущества и два ограничения файрволов.',
        aEn: 'Three properties: (1) all traffic passes through it (only transit point), (2) only authorized traffic is allowed (enforces access control policy), and (3) the firewall itself is immune/resistant to penetration. Benefits: hide sensitive hosts, sanitize protocol flow, block malicious data, reduce management complexity. Limitations: misconfiguration creates a single point of failure, users bypass it, network slows down, some apps cannot pass, traffic can be tunneled.',
        aRu: 'Три свойства: (1) весь трафик проходит через него (единственная точка транзита), (2) пропускается только разрешённый трафик (исполняет политику), (3) сам файрвол устойчив к атакам/проникновению. Плюсы: прячет чувствительные хосты, sanitize protocol flow, блокирует вредоносные данные, упрощает управление. Минусы: единая точка отказа при ошибке, обходы пользователями, замедление сети, туннелирование.'
      },
      {
        qEn: 'List all 7 firewall types and state the exact OSI layers of Packet Filtering, Stateful, and Application Gateway (Proxy).',
        qRu: 'Перечисли все 7 типов файрволов и укажи точные уровни OSI для Packet Filtering, Stateful и Application Gateway (Proxy).',
        aEn: 'The 7 types: Packet filtering, Stateful, Application gateway (proxy), Next-generation (NGFW), Host-based, Transparent, Hybrid. OSI layers per Cisco: Packet filtering = Layers 3 & 4; Stateful = Layers 3, 4 & 5 (classified at L3); Application gateway (proxy) = Layers 3, 4, 5 & 7 (Layer 6 is omitted).',
        aRu: '7 типов: Packet filtering, Stateful, Application gateway (proxy), Next-generation (NGFW), Host-based, Transparent, Hybrid. Уровни OSI по курсу: Packet filtering = 3 и 4; Stateful = 3, 4 и 5; Application gateway (proxy) = 3, 4, 5 и 7 (уровень 6 пропущен!).'
      },
      {
        qEn: 'How do Fragmented Packet attacks fool stateless packet filters, and which limitation is shared by BOTH packet filters and stateful firewalls?',
        qRu: 'Почему фрагментированные пакеты обманывают пакетный фильтр, и какая общая слабость есть и у пакетного фильтра, и у stateful-файрвола?',
        aEn: 'In fragmented traffic, the TCP header containing port numbers is only in the first fragment; a stateless packet filter checks fragment 1 and passes subsequent fragments unconditionally. Both packet filters and stateful firewalls struggle with dynamic port negotiation (and both are blind to L7 application payloads).',
        aRu: 'TCP-заголовок с портами есть только в первом фрагменте — пакетный фильтр проверяет его и безусловно пропускает все последующие фрагменты. Общая слабость обоих (packet filter и stateful) — трудность обработки динамического согласования портов (dynamic port negotiation) и слепота к содержимому уровня L7.'
      },
      {
        qEn: 'In a 3-interface DMZ topology, state the policy for Private -> DMZ, Public -> DMZ, and DMZ -> Private. Is the DMZ trusted?',
        qRu: 'В топологии с DMZ (3 интерфейса) какие правила действуют для Private -> DMZ, Public -> DMZ и DMZ -> Private? Является ли DMZ доверенной зоной?',
        aEn: 'No, the DMZ is NOT trusted. Private -> DMZ is inspected and permitted with little or no restriction; Public -> DMZ is selectively permitted and inspected (e.g., email, DNS, HTTP/HTTPS) with dynamic return; DMZ -> Private is usually blocked so a compromised public server cannot pivot into the internal network.',
        aRu: 'Нет, DMZ НЕ является доверенной зоной. Private -> DMZ разрешается и инспектируется почти без ограничений; Public -> DMZ разрешается выборочно и инспектируется (почта, DNS, HTTP/HTTPS); DMZ -> Private обычно блокируется, чтобы взломанный сервер не стал ступенькой во внутреннюю сеть.'
      },
      {
        qEn: 'List the 4 layers of Layered Defense from the inside out and trace a packet through a Screened Subnet.',
        qRu: 'Назови 4 слоя многоуровневой защиты изнутри наружу и опиши путь пакета в схеме Screened Subnet.',
        aEn: 'From inside out: (1) Network Core Security (survivability), (2) Perimeter Security (boundaries between zones), (3) Communications Security (information assurance), (4) Endpoint Security (identity & device compliance). Screened subnet walk: Internet -> Edge Router (packet filter) -> Bastion Host (hardened server in DMZ) -> Interior Screening Router -> Internal Host.',
        aRu: 'Изнутри наружу: (1) Network Core (живучесть), (2) Perimeter (границы между зонами), (3) Communications (защита передачи), (4) Endpoint (идентификация и соответствие устройств). Screened subnet: Интернет -> Edge Router (packet filter) -> Bastion Host (укреплённый сервер в DMZ) -> Interior Screening Router -> Внутренний хост.'
      },
      {
        qEn: 'Compare Cisco IOS ZPF (and the self zone) against Cisco ASA security levels.',
        qRu: 'Сравни Cisco IOS ZPF (включая self zone) с уровнями безопасности Cisco ASA.',
        aEn: 'IOS ZPF groups interfaces with similar functions into zones: intra-zone traffic passes freely, inter-zone traffic is blocked until a unidirectional zone-pair policy (inspect/drop/pass) is configured, and the self zone (the router itself) is the only exception to default deny-any. Cisco ASA assigns interfaces numeric security levels (0-100, e.g., Inside 100, DMZ 50, Outside 0) and permits higher-to-lower traffic by default while blocking lower-to-higher unless explicitly permitted by an ACL.',
        aRu: 'IOS ZPF объединяет интерфейсы со схожими функциями в зоны: внутри зоны трафик ходит свободно, между зонами блокируется до настройки однонаправленной политики (inspect/drop/pass), а self zone (сам роутер) — единственное исключение из deny any. Cisco ASA задаёт интерфейсам уровни безопасности (0-100: Inside 100, DMZ 50, Outside 0), по умолчанию пропуская трафик сверху вниз (100->0) и блокируя снизу вверх без явного ACL.'
      },
      {
        qEn: 'If a user runs BitTorrent disguised over TCP port 443, how do Packet Filter, Stateful, and NGFW react?',
        qRu: 'Если пользователь запускает BitTorrent под видом трафика на порту TCP 443, как отреагируют Packet Filter, Stateful и NGFW?',
        aEn: 'Packet filter sees TCP port 443 and permits it as web traffic. Stateful sees packets belonging to an open session and also permits it. Only the NGFW uses application awareness and control to identify BitTorrent inside port 443 and block it (while its integrated IPS inspects for exploits).',
        aRu: 'Packet filter видит порт TCP 443 и пропускает его как веб. Stateful видит принадлежность к открытой сессии и тоже пропускает. Только NGFW с помощью application awareness распознаёт BitTorrent внутри 443-го порта и блокирует его (а встроенный IPS проверяет на эксплойты).'
      },
      {
        qEn: 'Name four things firewalls cannot stop/replace and five firewall best practices.',
        qRu: 'Назови четыре угрозы/задачи, с которыми файрвол не справляется, и пять лучших практик эксплуатации файрволов.',
        aEn: 'Firewalls do NOT stop internal/insider attacks, protect against rogue access points (or uninspected USB/modems), replace backups and disaster recovery, or replace informed admins and users (social engineering). Best practices: deny all by default (permit only needed services), disable unused services, control physical access, regularly monitor logs, enforce change management, and use layered defense rather than relying solely on edge firewalls.',
        aRu: 'Файрвол НЕ останавливает инсайдеров, не защищает от rogue AP (и неконтролируемых модемов/USB), не заменяет бэкапы и disaster recovery, не заменяет обученных людей (социальная инженерия). Лучшие практики: deny by default, отключение лишних сервисов, строгий физический доступ, регулярный мониторинг логов, change management и эшелонированная защита.'
      }
    ]
  });

})();
