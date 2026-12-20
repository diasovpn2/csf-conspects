(function () {
  'use strict';

  window.CSF_TOPICS = window.CSF_TOPICS || [];

  // =========================================================================
  // M16: Zone-Based Policy Firewalls (ZPF)
  // =========================================================================
  window.CSF_TOPICS.push({
    id: 'm16',
    part: 'part3',
    code: 'M16',
    lectures: [],
    titleEn: 'Zone-Based Policy Firewalls (ZPF)',
    titleRu: 'Межсетевые экраны на основе зон (ZPF)',
    summaryEn: 'Exhaustive Cisco IOS Zone-Based Policy Firewall (ZPF) guide: evolution from Classic CBAC and coexistence rules, five ZPF benefits and C3PL architecture, security zones, unidirectional zone-pairs, and the system-defined self zone, complete transit and self-zone decision matrices, inspect/drop/pass actions and silent class-default, 4 design steps with 5 reference topologies, 5 CLI configuration steps with exact IOS prompts, verification commands, 7 configuration considerations, and oral defense Q&A.',
    summaryRu: 'Исчерпывающий конспект по Zone-Based Policy Firewall (ZPF) в Cisco IOS: эволюция от Classic CBAC и правила совместимости, пять преимуществ ZPF и архитектура C3PL, зоны безопасности, однонаправленные пары зон и системная зона self, полная матрица решений для транзита и self, действия inspect/drop/pass и молчаливый class-default, 4 шага проектирования и 5 типовых топологий, 5 шагов настройки в CLI с промптами IOS, команды проверки, 7 критических правил конфигурации и вопросы к устной защите.',
    tags: ['zpf', 'cbac', 'c3pl', 'security-zone', 'zone-pair', 'self-zone', 'inspect-drop-pass', 'class-map', 'policy-map', 'class-default'],
    sections: [
      {
        id: 'm16-1',
        num: '16.1',
        titleEn: 'Evolution from Classic CBAC to ZPF & Coexistence Rules',
        titleRu: 'Эволюция от Classic Firewall (CBAC) к ZPF и правила совместимости',
        en: '<p>In legacy Cisco IOS deployments, the <strong>Classic Firewall</strong>—formally known as <strong>Context-Based Access Control (CBAC)</strong>—required administrators to apply inbound/outbound ACLs and <code>ip inspect</code> commands individually on <strong>every router interface</strong>. While manageable on a two-interface router, scaling to ten or more interfaces (LAN, guest Wi-Fi, DMZ, branch VPNs, multiple WAN links) turned interface-by-interface ACLs into an unreadable, error-prone web of rules.</p>' +
          '<p>In 2006 (Cisco IOS <strong>12.4(6)T</strong>), Cisco introduced the <strong>Zone-Based Policy Firewall (ZPF)</strong>. Instead of attaching firewall policies to individual interfaces, ZPF groups interfaces with shared trust levels into <strong>security zones</strong> and applies firewall policies to traffic moving <strong>between zones</strong>. The Cisco curriculum highlights two primary motivations for migrating from Classic CBAC to ZPF: <strong>structure</strong> (clear documentation and team communication) and <strong>ease of use</strong> (adding a new interface to an existing zone immediately inherits all zone policies without rewriting ACLs).</p>' +
          '<p><strong>Coexistence Rules (Crucial Exam Distinction):</strong> Classic CBAC and ZPF can run <strong>concurrently on the same router</strong> (useful during phased migrations), but they can <strong>NEVER be active on the same interface simultaneously</strong>. An interface cannot be configured as a <code>zone-member</code> while it still has <code>ip inspect</code> applied—you must remove <code>ip inspect</code> from the interface <em>before</em> assigning it to a ZPF security zone.</p>',
        ru: '<p>В традиционной модели <strong>Classic Firewall</strong> — исторически известной как <strong>CBAC (Context-Based Access Control)</strong> — администратор настраивал списки ACL (<code>in</code>/<code>out</code>) и команды <code>ip inspect</code> отдельно на <strong>каждом интерфейсе маршрутизатора</strong>. Пока интерфейсов два, это терпимо; но при десятке сегментов (офисная LAN, гостевой Wi-Fi, DMZ, VPN-туннели, несколько провайдеров) правила превращаются в запутанную паутину, которую сложно читать и менять.</p>' +
          '<p>В 2006 году (Cisco IOS <strong>12.4(6)T</strong>) компания Cisco представила <strong>Zone-Based Policy Firewall (ZPF)</strong>. В этой модели интерфейсы с одинаковым уровнем доверия объединяются в <strong>зоны безопасности (security zones)</strong>, а политика применяется к трафику, проходящему <strong>между зонами</strong>. Учебный курс выделяет два главных мотива перехода с Classic на ZPF: <strong>структурированность (structure)</strong> и <strong>простота использования (ease of use)</strong> — при добавлении нового интерфейса в существующую зону его хосты сразу получают нужные правила.</p>' +
          '<p><strong>Правила сосуществования (важно для экзамена):</strong> модели Classic CBAC и ZPF могут работать <strong>одновременно на одном маршрутизаторе</strong> (например, при поэтапной миграции), однако их <strong>НЕЛЬЗЯ смешивать на одном и том же интерфейсе</strong>. Интерфейс не может одновременно быть членом зоны (<code>zone-member</code>) и использовать <code>ip inspect</code>: перед назначением зоны старую команду <code>ip inspect</code> необходимо удалить.</p>',
        table: {
          captionEn: 'Classic IOS Firewall (CBAC) vs. Zone-Based Policy Firewall (ZPF)',
          captionRu: 'Сравнение Classic Firewall (CBAC) и Zone-Based Policy Firewall (ZPF)',
          headersEn: ['Feature', 'Classic Firewall (CBAC)', 'Zone-Based Policy Firewall (ZPF)'],
          headersRu: ['Параметр', 'Classic Firewall (CBAC)', 'Zone-Based Policy Firewall (ZPF)'],
          rows: [
            ['Where policy is applied', 'Directly on individual interfaces (ACLs + ip inspect)', 'Between security zones via unidirectional zone-pairs'],
            ['Policy language', 'Flat ACLs + interface ip inspect statements', 'Structured C3PL (class-map, policy-map, service-policy)'],
            ['Default posture', 'Permit unless ACL explicitly denies', 'Block unless explicitly allowed (inter-zone default drop)'],
            ['Adding a new interface', 'Must configure ACLs and inspection rules manually', 'Assign zone-member security; inherits zone policies immediately'],
            ['Dropped packet behavior', 'ACLs may send ICMP unreachable replies', 'Silent drop by default (no ICMP unreachable)'],
            ['Coexistence', 'Can run on the same router as ZPF, NEVER on the same interface', 'Remove ip inspect from interface before applying zone-member']
          ]
        },
        trap: {
          en: 'Exam trap: "Firewall policy is applied on interfaces" describes Classic Firewall; "Interfaces are assigned to security zones and policy is applied between zones" describes ZPF. Coexistence is YES on the same router, NO on the same interface.',
          ru: 'Ловушка экзамена: формулировка «policy applied on interfaces» относится к Classic Firewall, а «interfaces assigned to zones, policy between zones» — к ZPF. На одном роутере сосуществовать могут, на одном интерфейсе — нет.'
        },
        hook: {
          en: 'Classic CBAC = a security guard posted at every individual doorway with a clipboard. ZPF = floor-by-floor security: add a new door to Floor 2 and it automatically follows Floor 2 rules. Coexistence = same apartment building (router) yes, same apartment (interface) no.',
          ru: 'Classic CBAC — охранник с отдельным списком у каждой двери. ZPF — охрана по этажам: добавил новую дверь на этаж, и она сразу живёт по правилам этажа. Совместимость: «один дом — да, одна квартира — нет».'
        }
      },
      {
        id: 'm16-2',
        num: '16.2',
        titleEn: 'Five ZPF Benefits & C3PL Policy Architecture',
        titleRu: 'Пять преимуществ ZPF и архитектура языка политик C3PL',
        en: '<p>Cisco specifies <strong>five core benefits</strong> that distinguish ZPF from Classic Firewall architectures:</p>' +
          '<ol>' +
          '<li><strong>Not dependent on ACLs:</strong> ZPF does not require interface ACLs to enforce stateful perimeter rules (though an ACL can optionally be referenced inside a <code>class-map</code> via <code>match access-group</code> to match IP subnets/hosts).</li>' +
          '<li><strong>Block unless explicitly allowed:</strong> The router adopts a strict default-deny security posture for inter-zone traffic—everything between different zones is blocked until an explicit policy permits it.</li>' +
          '<li><strong>Easy to read and troubleshoot via C3PL:</strong> Policies are authored using the <strong>Cisco Common Classification Policy Language (C3PL)</strong>, making intent transparent and modular.</li>' +
          '<li><strong>Groups both virtual and physical interfaces:</strong> Physical ports (<code>GigabitEthernet0/0</code>, <code>Serial0/0/0</code>) and virtual interfaces (subinterfaces, VLAN SVIs, tunnel/loopback interfaces) can be assigned to zones uniformly.</li>' +
          '<li><strong>Unidirectional policies:</strong> Firewall policies apply strictly in <strong>one direction</strong> between a source zone and a destination zone.</li>' +
          '</ol>' +
          '<p><strong>How C3PL Works:</strong> C3PL is a structured Cisco IOS policy framework modeled on <strong>events, conditions, and actions</strong> (the same modular paradigm used in Cisco QoS). Instead of repeating identical ACL lines across dozens of interfaces, C3PL separates <em>what traffic to match</em> (<code>class-map</code>) from <em>what action to execute</em> (<code>policy-map</code>) and <em>where to apply it</em> (<code>zone-pair</code>). This delivers high <strong>scalability</strong>: a single policy controls traffic across any number of interfaces placed in those zones.</p>',
        ru: '<p>Курс Cisco выделяет ровно <strong>пять ключевых преимуществ ZPF</strong>:</p>' +
          '<ol>' +
          '<li><strong>Не зависит от ACL:</strong> для работы межсетевого экрана не требуются интерфейсные ACL (хотя при необходимости ACL можно подключить внутрь <code>class-map</code> командой <code>match access-group</code> для отбора конкретных подсетей).</li>' +
          '<li><strong>Блокировать всё, что явно не разрешено (block unless explicitly allowed):</strong> позиция по умолчанию для межзонного трафика — строгий запрет.</li>' +
          '<li><strong>Простота чтения и отладки благодаря C3PL:</strong> политики пишутся на языке <strong>Cisco Common Classification Policy Language (C3PL)</strong>, что делает конфигурацию прозрачной и модульной.</li>' +
          '<li><strong>Объединение физических и виртуальных интерфейсов:</strong> в зоны одинаково включаются физические порты и виртуальные интерфейсы (субинтерфейсы, SVI, туннели).</li>' +
          '<li><strong>Однонаправленность политик (unidirectional):</strong> правила применяются только в одном направлении — от зоны-источника к зоне назначения.</li>' +
          '</ol>' +
          '<p><strong>Архитектура C3PL:</strong> C3PL — это структурированный способ построения политик трафика по схеме <strong>события (events), условия (conditions) и действия (actions)</strong>. Он отделяет <em>описание трафика</em> (<code>class-map</code>) от <em>действия</em> (<code>policy-map</code>) и <em>направления применения</em> (<code>zone-pair</code>), обеспечивая высокую <strong>масштабируемость (scalability)</strong>: одна политика охватывает сразу все интерфейсы внутри зон.</p>',
        table: {
          captionEn: 'C3PL Building Blocks & Structural Mapping',
          captionRu: 'Компоненты архитектуры C3PL и их назначение',
          headersEn: ['C3PL Component', 'Role in Policy', 'Cisco IOS Construct', 'Does It Filter Alone?'],
          headersRu: ['Компонент C3PL', 'Роль в политике', 'Команда Cisco IOS', 'Фильтрует само по себе?'],
          rows: [
            ['Zone', 'Defines a trust boundary for interfaces', 'zone security NAME', 'No (grouping label only until interfaces join)'],
            ['Condition (Traffic ID)', 'Identifies packets by protocol, ACL, or nested class-map', 'class-map type inspect', 'No (classification only)'],
            ['Action', 'Assigns inspect, drop, or pass (+ class-default drop)', 'policy-map type inspect', 'No (rule template only)'],
            ['Event / Direction', 'Binds policy-map to one-way Source -> Destination zone pair', 'zone-pair security + service-policy', 'No (dormant until interfaces are zoned)'],
            ['Enforcement Trigger', 'Binds physical/virtual interface to a zone', 'zone-member security ZONE', 'Yes (activates policy immediately!)']
          ]
        },
        trap: {
          en: 'Exam trap: ZPF posture is "block unless explicitly allowed" (NOT "allow unless blocked"), and ZPF policies are always "unidirectional" (NOT bidirectional). Remember C3PL stands for Cisco Common Classification Policy Language (events, conditions, actions).',
          ru: 'Ловушка: позиция ZPF — «block unless explicitly allowed» (не «allow unless blocked»), а политики всегда однонаправленные (unidirectional). Расшифровка C3PL: Cisco Common Classification Policy Language (events, conditions, actions).'
        },
        hook: {
          en: 'Five Benefits = Five Fingers: (1) No ACLs, (2) Closed fist = block by default, (3) Readable C3PL, (4) Virtual + physical interfaces, (5) One finger pointing one way = unidirectional.',
          ru: 'Пять плюсов — пять пальцев руки: (1) без ACL, (2) сжатый кулак (блок по умолчанию), (3) читаемый C3PL, (4) любые интерфейсы (виртуальные и физические), (5) палец указывает в одну сторону (однонаправленность).'
        }
      },
      {
        id: 'm16-3',
        num: '16.3',
        titleEn: 'Security Zones, Unidirectional Zone-Pairs & the Built-in self Zone',
        titleRu: 'Зоны безопасности, однонаправленные пары зон и системная зона self',
        en: '<p>A <strong>security zone</strong> is a logical group of interfaces with similar security requirements that establishes a <strong>boundary where traffic is subjected to policy restrictions</strong> when crossing to another region (e.g., <code>PRIVATE</code> for internal LAN, <code>DMZ</code>/<code>Perimeter</code> for public servers, <code>PUBLIC</code>/<code>INTERNET</code> for WAN). Interfaces inside the same zone share full implicit trust.</p>' +
          '<p>A <strong>zone-pair</strong> specifies a strictly <strong>unidirectional</strong> path from one <em>source zone</em> (originating traffic) to one <em>destination zone</em> (destined traffic), to which a <code>service-policy</code> is attached. For example, <code>PRIV-PUB</code> (<code>source PRIVATE destination PUBLIC</code>) governs only sessions initiated from <code>PRIVATE</code> toward <code>PUBLIC</code>. Return traffic for those sessions does <em>not</em> need a reverse zone-pair if the policy uses stateful <code>inspect</code>; however, if you want external hosts in <code>PUBLIC</code> to initiate new connections inward (or if you use stateless <code>pass</code>), you must explicitly configure a second zone-pair in the opposite direction.</p>' +
          '<p><strong>The Built-in <code>self</code> Zone:</strong> Cisco IOS automatically includes one predefined, <strong>system-defined zone</strong> called <strong><code>self</code></strong> (visible in <code>show zone security</code> even before you configure anything). The <code>self</code> zone represents <strong>the router itself and all IP addresses assigned to its interfaces</strong>. Traffic in the <code>self</code> zone consists of:</p>' +
          '<ul>' +
          '<li><strong>Device management traffic</strong> originated by or destined to the router (e.g., SSH, HTTPS/ASDM, SNMP, Syslog, NTP, Telnet).</li>' +
          '<li><strong>Traffic forwarding control-plane traffic</strong> terminated on the router (e.g., OSPF, EIGRP, BGP, RIP routing updates).</li>' +
          '</ul>' +
          '<p>You <strong>never</strong> manually assign management or physical interfaces to the <code>self</code> zone with <code>zone-member</code>; IOS binds all router interface IPs to <code>self</code> automatically.</p>',
        ru: '<p><strong>Зона безопасности (security zone)</strong> — логическая группа интерфейсов со схожими требованиями к защите, задающая <strong>границу, на которой трафик подвергается ограничениям политики</strong> при переходе в другую область (например, <code>PRIVATE</code> для внутренней сети, <code>DMZ</code>/<code>Perimeter</code> для публичных серверов, <code>PUBLIC</code>/<code>INTERNET</code> для внешней сети). Интерфейсы внутри одной зоны полностью доверяют друг другу.</p>' +
          '<p><strong>Пара зон (zone-pair)</strong> задаёт строго <strong>одностороннее</strong> направление от зоны-источника (<code>source</code>) к зоне назначения (<code>destination</code>), к которому привязывается <code>service-policy</code>. Например, пара <code>PRIV-PUB</code> (<code>source PRIVATE destination PUBLIC</code>) контролирует только трафик, начатый из <code>PRIVATE</code> в <code>PUBLIC</code>. Обратная пара не нужна при использовании stateful-действия <code>inspect</code> (ответы пройдут автоматически), но при необходимости принимать новые подключения снаружи или при использовании <code>pass</code> создаётся вторая, обратная пара.</p>' +
          '<p><strong>Системная зона <code>self</code>:</strong> в Cisco IOS заранее встроена одна <strong>системная (system-defined)</strong> зона <strong><code>self</code></strong> (она отображается в <code>show zone security</code> по умолчанию). Зона <code>self</code> представляет <strong>сам маршрутизатор со всеми IP-адресами его интерфейсов</strong>. Трафик <code>self</code> включает:</p>' +
          '<ul>' +
          '<li><strong>Трафик управления устройством (device management):</strong> SSH, SNMP, Syslog, NTP, направленные к роутеру или исходящие от него.</li>' +
          '<li><strong>Управляющий трафик пересылки (control plane):</strong> протоколы маршрутизации OSPF, EIGRP, BGP, RIP, обменивающиеся сообщениями с самим роутером.</li>' +
          '</ul>' +
          '<p>Назначать интерфейсы в зону <code>self</code> вручную <strong>не нужно</strong> — роутер автоматически включает в неё все свои локальные IP-адреса.</p>',
        table: {
          captionEn: 'User-Defined Zones vs. System-Defined self Zone',
          captionRu: 'Пользовательские зоны против системной зоны self',
          headersEn: ['Property', 'User-Defined Zones (e.g., PRIVATE, PUBLIC)', 'Built-in self Zone'],
          headersRu: ['Характеристика', 'Пользовательские зоны (PRIVATE, PUBLIC)', 'Встроенная зона self'],
          rows: [
            ['Creation', 'Created manually via zone security NAME', 'Predefined by Cisco IOS (System Defined Zone)'],
            ['Membership', 'Assigned manually via zone-member security', 'Automatically includes router itself & all interface IPs'],
            ['Traffic Type', 'Transit traffic passing THROUGH the router', 'Control & management traffic TO or FROM the router'],
            ['Default Behavior (no zone-pair)', 'Inter-zone transit traffic is DROPPED', 'All self-zone traffic is PERMITTED (PASS)'],
            ['How to Restrict', 'Create zone-pair A -> B with service-policy', 'Create zone-pair A -> self (or self -> A) with service-policy']
          ]
        },
        trap: {
          en: 'Exam traps: (1) The router-itself zone is strictly named "self" and is "system-defined"—never pick "system zone", "local zone", or "inside zone". (2) It covers ALL interfaces with IP addresses, not just the "outward facing interface". (3) Management interfaces are NEVER manually assigned to self.',
          ru: 'Ловушки: (1) зона самого роутера называется строго «self» и имеет тип system-defined (не «system zone» и не «local zone»); (2) она включает ВСЕ интерфейсы с IP-адресами, а не только внешний; (3) management-интерфейсы не добавляются в self вручную.'
        },
        hook: {
          en: 'Zone-pair = a one-way turnstile between two rooms. Self zone = the building warden’s own office containing all the keys and routing maps—you never assign a door to the warden’s office, it is built into the blueprint.',
          ru: 'Zone-pair — улица с односторонним движением между залами. Self zone — кабинет коменданта с ключами и картами маршрутов: его не нужно создавать или назначать, он уже есть в плане здания.'
        }
      },
      {
        id: 'm16-4',
        num: '16.4',
        titleEn: 'Complete Transit & self-Zone Decision Matrix',
        titleRu: 'Полная матрица решений для транзитного трафика и зоны self',
        en: '<p>Nearly half of all Module 16 exam questions test whether a packet is <strong>PASS</strong>, <strong>DROP</strong>, or <strong>INSPECT</strong> under specific combinations of zone membership, zone-pairs, and policies. You must distinguish <strong>transit traffic</strong> (passing <em>through</em> the router from ingress to egress interface) from <strong>self-zone traffic</strong> (originating at or destined to the router itself).</p>' +
          '<p><strong>Transit Traffic Rules:</strong></p>' +
          '<ul>' +
          '<li><strong>Unzoned ↔ Unzoned:</strong> <strong>PASS</strong> — ZPF does not touch traffic between interfaces that are not assigned to any zone.</li>' +
          '<li><strong>Zoned ↔ Unzoned (either direction):</strong> <strong>DROP</strong> — traffic can <em>never</em> flow between a zoned interface and an unzoned interface, even if a zone-pair exists elsewhere. This prevents forgotten interfaces from bypassing policy.</li>' +
          '<li><strong>Same Zone ↔ Same Zone:</strong> <strong>PASS</strong> — intra-zone traffic between interfaces in the same zone is <em>never filtered</em>.</li>' +
          '<li><strong>Different Zones, NO Zone-Pair:</strong> <strong>DROP</strong> — inter-zone default is block unless explicitly allowed.</li>' +
          '<li><strong>Different Zones, Zone-Pair exists, NO Service-Policy:</strong> <strong>DROP</strong> in real Cisco IOS and Cisco Course Activity 16.2.4! <em>(Important curriculum note: the static text table in section 16.2.2 contains a known typo listing PASS in this row, whereas Activity 16.2.4 and actual IOS enforce DROP—always answer DROP on Activity 16.2.4.)</em></li>' +
          '<li><strong>Different Zones, Zone-Pair + Service-Policy:</strong> Policy decides (<code>INSPECT</code>, <code>PASS</code>, or <code>DROP</code>).</li>' +
          '</ul>' +
          '<p><strong><code>self</code> Zone Rules (The Lone Exception):</strong> If the router itself is either the source or destination, all traffic is <strong>PASS by default</strong>—even across zoned interfaces without a zone-pair, or with a zone-pair lacking a service-policy. Why? If turning on ZPF dropped router control/management traffic by default, OSPF/BGP adjacencies and admin SSH would break immediately. The <em>only</em> time <code>self</code> traffic is restricted is when a zone-pair involving <code>self</code> has an active <code>service-policy</code> attached; then that policy governs (and everything not matched falls into <code>class-default</code> drop!).</p>',
        ru: '<p>Значительная часть экзаменационных вопросов по Модулю 16 проверяет, пропустит ли ZPF пакет (<strong>PASS</strong>), отбросит (<strong>DROP</strong>) или проинспектирует (<strong>INSPECT</strong>). Необходимо чётко разделять <strong>транзитный трафик</strong> (идущий <em>через</em> роутер с одного интерфейса на другой) и <strong>трафик зоны <code>self</code></strong> (начинающийся на роутере или адресованный его IP).</p>' +
          '<p><strong>Правила для транзитного трафика:</strong></p>' +
          '<ul>' +
          '<li><strong>Без зоны ↔ Без зоны:</strong> <strong>PASS</strong> — ZPF никак не влияет на незонированные интерфейсы.</li>' +
          '<li><strong>В зоне ↔ Без зоны (в любую сторону):</strong> <strong>DROP</strong> — трафик <em>никогда</em> не ходит между зонированным и незонированным интерфейсом, даже при наличии пар зон. Это защита от забытых интерфейсов.</li>' +
          '<li><strong>Одна и та же зона ↔ Та же зона:</strong> <strong>PASS</strong> — внутризонный трафик <em>никогда не фильтруется</em>.</li>' +
          '<li><strong>Разные зоны, НЕТ zone-pair:</strong> <strong>DROP</strong> — межзонный запрет по умолчанию.</li>' +
          '<li><strong>Разные зоны, ЕСТЬ zone-pair, НЕТ service-policy:</strong> <strong>DROP</strong> в реальной Cisco IOS и в интерактивном задании курса 16.2.4! <em>(Примечание: в таблице раздела 16.2.2 курса есть известная опечатка PASS, но активность 16.2.4 и реальная IOS требуют DROP — в тесте 16.2.4 отвечай DROP.)</em></li>' +
          '<li><strong>Разные зоны, ЕСТЬ zone-pair и service-policy:</strong> решает политика (<code>INSPECT</code>, <code>PASS</code> или <code>DROP</code>).</li>' +
          '</ul>' +
          '<p><strong>Правила для зоны <code>self</code> (единственное исключение):</strong> если источником или назначением является сам роутер, весь трафик <strong>разрешён (PASS) по умолчанию</strong> — как без пары зон, так и при наличии пары без политики. Это сделано, чтобы при включении ZPF роутер мгновенно не потерял маршрутизацию (OSPF/BGP) и доступ администратора по SSH. Единственный случай фильтрации <code>self</code> — когда создана пара зон с участием <code>self</code> и к ней привязана конкретная <code>service-policy</code>.</p>',
        table: {
          captionEn: 'Complete ZPF Transit & Self-Zone Decision Matrix (Sections 16.2.2–16.2.4)',
          captionRu: 'Полная таблица решений ZPF для транзитного трафика и зоны self',
          headersEn: ['Source', 'Destination', 'Zone-Pair?', 'Service-Policy?', 'Decision'],
          headersRu: ['Источник', 'Назначение', 'Zone-Pair?', 'Service-Policy?', 'Результат'],
          rows: [
            ['No zone (unzoned)', 'No zone (unzoned)', 'N/A', 'N/A', 'PASS'],
            ['In zone (YES)', 'No zone (NO)', 'N/A', 'N/A', 'DROP'],
            ['No zone (NO)', 'In zone (YES)', 'N/A', 'N/A', 'DROP'],
            ['Zone PRIVATE', 'Zone PRIVATE (same)', 'N/A', 'N/A', 'PASS (never filtered)'],
            ['Zone PRIVATE', 'Zone PUBLIC', 'NO', 'N/A', 'DROP'],
            ['Zone PRIVATE', 'Zone PUBLIC', 'YES', 'NO', 'DROP (IOS & Activity 16.2.4; table 16.2.2 typo says PASS)'],
            ['Zone PRIVATE', 'Zone PUBLIC', 'YES', 'YES', 'INSPECT / Policy action'],
            ['self (router)', 'Zoned (YES)', 'NO', 'N/A', 'PASS'],
            ['self (router)', 'Zoned (YES)', 'YES', 'NO', 'PASS'],
            ['self (router)', 'Zoned (YES)', 'YES', 'YES', 'INSPECT / Policy action'],
            ['Zoned (YES)', 'self (router)', 'NO or (YES + Policy NO)', 'NO', 'PASS'],
            ['Zoned (YES)', 'self (router)', 'YES', 'YES', 'INSPECT / Policy action']
          ]
        },
        trap: {
          en: 'Exam traps: (1) "Policy YES" ALWAYS implies "Zone-pair YES" (a policy cannot exist without a zone-pair). (2) In the self-zone table, INSPECT only occurs when BOTH Zone-pair=YES and Policy=YES; every other row is PASS (ignore the course table typo showing "PASS" in Row 1’s Policy column—read it as N/A). (3) Different zones, no pair -> DROP for transit, PASS for self.',
          ru: 'Ловушки: (1) «Policy YES» всегда означает «Zone-pair YES» (политика не существует без пары). (2) В таблице self действие INSPECT бывает только при наличии и пары, и политики; остальные строки — PASS (в 1-й строке таблицы курса в колонке Policy опечатка «PASS» вместо N/A). (3) Разные зоны без пары: транзит = DROP, self = PASS.'
        },
        hook: {
          en: 'Transit = "NO until allowed"; Self = "YES until forbidden". Apartment building: two unhoused people (no zones) are ignored; flatmates talk freely; a resident and an unhoused person NEVER talk; neighbors in different flats need a door (zone-pair) + rule (policy); the warden’s room (self) stays open until the warden puts a lock on it.',
          ru: 'Транзит — «нельзя, пока не разрешат»; Self — «можно, пока не запретят». Многоквартирный дом: бездомные (без зон) ZPF не волнуют; соседи по квартире общаются свободно; жилец с бездомным — никогда; разные квартиры — через дверь (пару) с правилом; комната коменданта (self) открыта, пока он сам не повесит замок.'
        }
      },
      {
        id: 'm16-5',
        num: '16.5',
        titleEn: 'Policy Actions (inspect, drop, pass) & Silent class-default',
        titleRu: 'Действия политики (inspect, drop, pass) и молчаливый class-default',
        en: '<p>Inside a <code>policy-map type inspect</code>, Cisco ZPF supports <strong>exactly three actions</strong> for classified traffic:</p>' +
          '<ul>' +
          '<li><strong><code>inspect</code> (Stateful Packet Inspection):</strong> Performs Cisco IOS state-based inspection. The router tracks TCP and UDP connection state (5-tuple, sequence numbers/timeouts) in a session table and <strong>automatically permits return traffic</strong> for sessions originated from the source zone. No reverse zone-pair is needed for replies. Used for almost all client-server traffic (HTTP, HTTPS, DNS, FTP, SMTP, ICMP echo).</li>' +
          '<li><strong><code>drop [log]</code> (ACL <code>deny</code> equivalent):</strong> Discards unwanted traffic. Includes an optional <code>log</code> keyword to syslog dropped packets for auditing/SIEM. Crucially, unlike standard ACLs which may generate ICMP unreachable messages, ZPF drops packets <strong>silently</strong> (no ICMP unreachable sent), denying reconnaissance scanners feedback on open/filtered ports.</li>' +
          '<li><strong><code>pass</code> (ACL <code>permit</code> equivalent):</strong> Forwards traffic <strong>statelessly</strong> without tracking connection state, in <strong>one direction only</strong>. Because it creates no session entry, return traffic is NOT automatically permitted—a separate reverse zone-pair and policy are required for replies. Ideal for predictable, already-secured protocols such as <strong>IPsec</strong> (ESP/AH) between offices, where stateful inspection is unnecessary or incompatible.</li>' +
          '</ul>' +
          '<p><strong>Automatic <code>class class-default</code>:</strong> Just as every ACL ends with an invisible implicit <code>deny any</code>, Cisco IOS automatically appends an explicit <strong><code>class class-default</code></strong> with action <strong><code>drop</code></strong> at the bottom of every <code>policy-map type inspect</code>. Any traffic between the zone-pair that fails to match an earlier user-defined class falls into <code>class-default</code> and is silently dropped.</p>' +
          '<p><strong>Why <code>inspect</code> beats ACL <code>established</code>:</strong> An ACL’s <code>established</code> keyword is <em>not</em> truly stateful—it only inspects TCP <code>ACK</code>/<code>RST</code> header flags per packet, works solely for TCP, and can be bypassed by a spoofed packet with the <code>ACK</code> bit set. ZPF <code>inspect</code> verifies real session initiation and tracks both TCP and UDP flows.</p>',
        ru: '<p>Внутри <code>policy-map type inspect</code> межсетевой экран ZPF поддерживает ровно <strong>три действия</strong>:</p>' +
          '<ul>' +
          '<li><strong><code>inspect</code> (контроль с учётом состояния / stateful):</strong> роутер ведёт таблицу сессий TCP и UDP и <strong>автоматически пропускает ответный трафик (return traffic)</strong> для соединений, начатых из зоны-источника. Обратная пара зон для ответов не нужна. Применяется для веба, DNS, почты и большинства приложений.</li>' +
          '<li><strong><code>drop [log]</code> (аналог <code>deny</code> в ACL):</strong> отбрасывает нежелательный трафик. Опция <code>log</code> позволяет записывать отброшенные пакеты в журнал. В отличие от ACL, ZPF сбрасывает пакеты <strong>молча (silently)</strong> — сообщение ICMP unreachable не отправляется, чтобы сканеры не получали информацию о состоянии портов.</li>' +
          '<li><strong><code>pass</code> (аналог <code>permit</code> в ACL):</strong> пересылает трафик <strong>без отслеживания состояния (stateless)</strong> и строго <strong>в одну сторону</strong>. Для ответного трафика требуется отдельная политика в обратном направлении. Идеально подходит для предсказуемых защищённых протоколов вроде <strong>IPsec</strong>.</li>' +
          '</ul>' +
          '<p><strong>Автоматический класс <code>class class-default</code>:</strong> подобно неявному <code>deny any</code> в ACL, Cisco IOS автоматически добавляет в конец каждой <code>policy-map</code> явную строку <code>class class-default</code> с действием <code>drop</code>. Всё, что не совпало ни с одним классом выше, попадает сюда и молча отбрасывается.</p>' +
          '<p><strong>Чем <code>inspect</code> лучше <code>established</code> в ACL:</strong> параметр <code>established</code> проверяет только флаги TCP <code>ACK</code>/<code>RST</code> (не работает для UDP и обманывается поддельным пакетом с флагом ACK), тогда как <code>inspect</code> отслеживает реальные открытые сессии TCP и UDP.</p>',
        table: {
          captionEn: 'Comparison of the Three ZPF Policy Actions',
          captionRu: 'Сравнение трёх действий политики ZPF',
          headersEn: ['Action', 'Stateful?', 'Return Traffic', 'ACL Analogue', 'Typical Use Case'],
          headersRu: ['Действие', 'Учёт состояния?', 'Ответный трафик', 'Аналог в ACL', 'Типовое применение'],
          rows: [
            ['inspect', 'Yes (TCP & UDP session table)', 'Automatically permitted back', 'None (true stateful)', 'Web (HTTP/HTTPS), DNS, mail, general client-server'],
            ['drop [log]', 'N/A (discards silently)', 'Blocked (no ICMP unreachable)', 'deny', 'Default action (class-default), blocking unwanted traffic'],
            ['pass', 'No (stateless)', 'One-way only (needs reverse policy)', 'permit', 'Predictable secure protocols such as IPsec']
          ]
        },
        trap: {
          en: 'Exam traps: (1) There are ONLY three actions: inspect, drop, pass. Distractors like "forward", "log", "copy", "hold", "shape", "reroute", or "queue" are wrong ("log" is merely an option for drop). (2) "Does not track state", "one direction", "ideal for IPsec" -> pass. (3) ZPF drops silently with NO ICMP unreachable.',
          ru: 'Ловушки: (1) действий ровно три — inspect, drop, pass («forward», «log», «copy», «reroute» — дистракторы; log — только опция для drop); (2) «без состояния, в одну сторону, для IPsec» -> pass; (3) ZPF отбрасывает молча, без ICMP unreachable.'
        },
        hook: {
          en: 'Three guard buttons ("I Don’t Panic" = Inspect, Drop, Pass): Inspect = "Go ahead, I wrote your badge down and will let you back in." Drop = door shut silently (optional logbook note). Pass = one-way diplomatic turnstile (IPsec)—you need a second turnstile to return. class-default = the silent rubbish bin at the bottom of every policy-map.',
          ru: 'Три кнопки охранника: Inspect — «проходи, я записал, обратно пущу»; Drop — дверь перед носом молча (при желании запись в лог); Pass — турникет в одну сторону («паспорт дипломата» для IPsec). class-default — молчаливая мусорная корзина в конце каждого списка.'
        }
      },
      {
        id: 'm16-6',
        num: '16.6',
        titleEn: 'Four ZPF Design Steps & Five Reference Topologies',
        titleRu: 'Четыре шага проектирования ZPF и пять типовых топологий',
        en: '<p>Before typing CLI commands—which can immediately sever connectivity if an interface is zoned prematurely—administrators plan the firewall architecture on paper using <strong>four design steps</strong> (do not confuse these 4 design steps with the 5 CLI configuration steps!):</p>' +
          '<ol>' +
          '<li><strong>Determine the zones:</strong> Partition the network into trust zones. A zone defines a <em>boundary where traffic is subjected to policy restrictions</em> as it crosses to another region (e.g., internal vs. public network).</li>' +
          '<li><strong>Establish policies between zones:</strong> For each source-to-destination pair, specify which <em>sessions</em> clients may initiate to servers (typically TCP, UDP, and ICMP echo). For non-session traffic, define <em>unidirectional flows</em> in each direction. Policies are mapped onto <strong>zone-pairs</strong>.</li>' +
          '<li><strong>Design the physical infrastructure:</strong> Factor in both <strong>security</strong> and <strong>availability</strong>—determine <em>the number of firewall devices</em> between the most-secure and least-secure zones and identify which devices must be <strong>redundant</strong> to avoid single points of failure.</li>' +
          '<li><strong>Identify subsets within zones and merge traffic requirements:</strong> For each physical firewall, determine which zone subsets attach to its interfaces and merge their traffic requirements into a device-specific policy. <em>(Explicitly noted as beyond the scope of the Cisco course.)</em></li>' +
          '</ol>' +
          '<p><strong>Five Reference Firewall Designs:</strong> Notice that Cisco’s ZPF design diagrams refer to the DMZ as the <strong>Perimeter</strong> zone.</p>',
        ru: '<p>Поскольку ошибки при настройке зон мгновенно прерывают связь, архитектуру планируют заранее в <strong>четыре шага проектирования</strong> (не путай с 5 шагами настройки CLI!):</p>' +
          '<ol>' +
          '<li><strong>Determine the zones (определить зоны):</strong> разделить сеть на зоны. Зона задаёт <em>границу, где трафик подвергается ограничениям политики</em> при переходе в другую область (например, внутренняя и публичная сети).</li>' +
          '<li><strong>Establish policies between zones (задать политики между зонами):</strong> для каждой пары «источник → назначение» описать разрешённые клиентские сессии (TCP, UDP, ICMP echo), а для бессессионного трафика — однонаправленные потоки в обе стороны через <strong>пары зон (zone-pairs)</strong>.</li>' +
          '<li><strong>Design the physical infrastructure (спроектировать физическую инфраструктуру):</strong> учесть безопасность и доступность (availability) — решить, <em>сколько устройств</em> стоит между самой защищённой и самой открытой зоной и какие устройства нужно <em>резервировать (redundant devices)</em>.</li>' +
          '<li><strong>Identify subsets within zones and merge traffic requirements (выделить подмножества и объединить требования):</strong> определить фрагменты зон на интерфейсах каждого конкретного файрвола. <em>(Отмечено в курсе как выходящее за рамки программы.)</em></li>' +
          '</ol>' +
          '<p><strong>Пять типовых архитектур дизайна:</strong> на схемах курса демилитаризованная зона (DMZ) называется <strong>Perimeter</strong>.</p>',
        table: {
          captionEn: 'Five Reference ZPF Design Topologies (Section 16.1.2)',
          captionRu: 'Пять типовых топологий проектирования ZPF (раздел 16.1.2)',
          headersEn: ['Design Topology', 'Zones Included', 'Firewall Devices', 'Architectural Purpose'],
          headersRu: ['Типовой дизайн', 'Используемые зоны', 'Число файрволов', 'Архитектурный смысл'],
          rows: [
            ['1. LAN-to-Internet', 'Inside, Outside', '1 firewall', 'Basic branch/office perimeter: Inside <-> FW <-> Outside'],
            ['2. Firewall with public servers 1', 'Inside, Outside, Perimeter', '1 firewall (3 interfaces)', 'Single 3-legged FW hosting Web/Mail in Perimeter (DMZ)'],
            ['3. Firewall with public servers 2', 'Inside, Perimeter, Outside', '2 firewalls in series', 'Defense-in-depth: Inside <-> FW1 <-> Perimeter <-> FW2 <-> Outside'],
            ['4. Redundant firewalls', 'Inside, Perimeter, Outside', '4 firewalls (2 + 2 pairs)', 'High availability: doubles FW1 and FW2 against hardware failure'],
            ['5. Complex firewall', 'Administrator, E-Commerce, Inside, VPN Users, VPN Offices, Perimeter, Outside (7 zones)', '2 firewalls', 'Enterprise segmentation separating admin, e-commerce DB, VPNs & DMZ']
          ]
        },
        trap: {
          en: 'Exam traps: (1) "Defining boundaries where traffic is subjected to policy restrictions" -> Design Step 1 (determine the zones). (2) Immediately after determining zones -> Step 2 (establish policies between zones). (3) "Number of devices between most-secure and least-secure zones" and "redundant devices" -> Step 3 (design the physical infrastructure). (4) Do not confuse 4 design steps with 5 CLI steps.',
          ru: 'Ловушки: (1) «задание границ ограничений политики» -> Шаг 1 дизайна (determine the zones); (2) следующий шаг после выбора зон -> Шаг 2 (establish policies between zones); (3) «число устройств и резервирование» -> Шаг 3 (physical infrastructure); (4) не путай 4 шага дизайна с 5 шагами CLI.'
        },
        hook: {
          en: 'Building a house: (1) Draw rooms (zones = boundaries), (2) Decide who walks from which room to which (policies), (3) Walls, doors & emergency exits (physical devices & redundancy), (4) Furniture placement (subsets = out of scope). Note DMZ = Perimeter.',
          ru: 'Строим дом: (1) нарисовать комнаты (зоны), (2) решить, кто куда ходит (политики), (3) стены и запасной выход (физическая инфраструктура и резервирование), (4) расстановка мебели (подмножества — вне рамок курса). DMZ на схемах = Perimeter.'
        }
      },
      {
        id: 'm16-7',
        num: '16.7',
        titleEn: 'Five C3PL CLI Configuration Steps, Prompts & Matching Logic',
        titleRu: 'Пять шагов настройки в CLI (C3PL), промпты и логика match',
        en: '<p>ZPF is configured on a Cisco IOS router in <strong>five CLI steps</strong>. While IOS does not strictly enforce typing them in one sequence, <strong>object dependencies</strong> are mandatory—you will receive an error if you reference an object before creating it (<code>class-map</code> must exist before <code>policy-map</code>; <code>policy-map</code> before <code>zone-pair</code>; <code>zone</code> before <code>zone-member</code>):</p>' +
          '<ol>' +
          '<li><strong>Create the zones:</strong> Enter global config <code>R1(config)# zone security ZONE-NAME</code> → prompt changes to <code>R1(config-sec-zone)#</code>. Decide beforehand which interfaces belong where, zone names, and directional traffic needs.</li>' +
          '<li><strong>Identify traffic with a <code>class-map</code>:</strong> <code>R1(config)# class-map type inspect [match-any | match-all] NAME</code> → prompt <code>R1(config-cmap)#</code>. Always include the <code>inspect</code> keyword for ZPF. Match criteria can be <code>match protocol</code>, <code>match access-group {acl-# | acl-name}</code>, or nested <code>match class-map</code>. Use <strong><code>match-any</code> (logical OR)</strong> when listing multiple protocols (e.g., <code>http</code>, <code>https</code>, <code>dns</code>—a single packet cannot be HTTP and DNS at once; using <code>match-all</code> would match zero packets!). Use <strong><code>match-all</code> (logical AND)</strong> only when all conditions must hold simultaneously (e.g., source ACL + specific protocol). When permitting web browsing, always include <strong>HTTP, HTTPS, and DNS</strong> (sites will not resolve without DNS).</li>' +
          '<li><strong>Define an action with a <code>policy-map</code>:</strong> <code>R1(config)# policy-map type inspect NAME</code> → <code>R1(config-pmap)#</code> → <code>class type inspect CLASS-NAME</code> → <code>R1(config-pmap-c)#</code> → enter <code>inspect</code>, <code>drop [log]</code>, or <code>pass</code>. Leaving a policy-map back to global config requires <strong>two <code>exit</code> commands</strong> (or <code>end</code> straight to <code>#</code>).</li>' +
          '<li><strong>Create a <code>zone-pair</code> and attach <code>service-policy</code>:</strong> <code>R1(config)# zone-pair security PAIR-NAME source {SRC | self} destination {DST | self}</code> → <code>R1(config-sec-zone-pair)#</code> → <code>service-policy type inspect POLICY-NAME</code>.</li>' +
          '<li><strong>Assign zones to interfaces:</strong> <code>R1(config-if)# zone-member security ZONE-NAME</code>. Takes effect <strong>immediately</strong>—if no policy exists yet, all transit traffic drops at once.</li>' +
          '</ol>' +
          '<p><strong>Three-Zone Video Extension:</strong> The Cisco video expands the topology to <strong>INTERNET</strong> (<code>S0/0/0</code>), <strong>PRIVATE</strong> (<code>G0/1</code>), and <strong>DMZ</strong> (<code>G0/0</code>), assigns interfaces before writing class-maps (proving strict order is not required), uses <code>match access-group 100</code> in <code>PRIVATE-ACL-CLASS</code>, and adds <code>match protocol icmp</code> alongside <code>http/https/dns/ftp/ssh</code> in <code>PRIVATE-INTERNET-CLASS</code> so pings no longer drop in <code>class-default</code>.</p>',
        ru: '<p>Настройка ZPF через CLI состоит из <strong>пяти шагов</strong>. Строгая последовательность ввода не обязательна, но строго обязательны <strong>зависимости между объектами</strong> (при ссылке на несуществующий объект IOS выдаст ошибку: <code>class-map</code> до <code>policy-map</code>, <code>policy-map</code> до <code>zone-pair</code>, <code>zone</code> до <code>zone-member</code>):</p>' +
          '<ol>' +
          '<li><strong>Создать зоны:</strong> <code>R1(config)# zone security ИМЯ</code> → промпт меняется на <code>R1(config-sec-zone)#</code>. Заранее определи интерфейсы, имена зон и направления трафика.</li>' +
          '<li><strong>Описать трафик (<code>class-map</code>):</strong> <code>R1(config)# class-map type inspect [match-any | match-all] ИМЯ</code> → промпт <code>R1(config-cmap)#</code>. Ключевое слово <code>inspect</code> обязательно. Условия: <code>match protocol</code>, <code>match access-group</code> (по ACL) или <code>match class-map</code>. Для списка протоколов (например, <code>http</code>, <code>https</code>, <code>dns</code> — сайт без DNS не откроется!) используй <strong><code>match-any</code> (логическое ИЛИ)</strong>, так как пакет не может быть одновременно HTTP и DNS; при <code>match-all</code> (логическое И) не совпадёт ни один пакет.</li>' +
          '<li><strong>Задать действие (<code>policy-map</code>):</strong> <code>R1(config)# policy-map type inspect ИМЯ</code> → <code>R1(config-pmap)#</code> → <code>class type inspect КЛАСС</code> → <code>R1(config-pmap-c)#</code> → команда <code>inspect</code>, <code>drop [log]</code> или <code>pass</code>. Выход из policy-map в global config требует <strong>два <code>exit</code></strong>.</li>' +
          '<li><strong>Создать пару зон и привязать <code>service-policy</code>:</strong> <code>R1(config)# zone-pair security ИМЯ source {SRC | self} destination {DST | self}</code> → <code>R1(config-sec-zone-pair)#</code> → <code>service-policy type inspect ИМЯ-ПОЛИТИКИ</code>.</li>' +
          '<li><strong>Назначить зоны интерфейсам:</strong> <code>R1(config-if)# zone-member security ИМЯ-ЗОНЫ</code>. Действует <strong>немедленно</strong> — пока нет политики, весь транзитный трафик отбрасывается.</li>' +
          '</ol>' +
          '<p><strong>Расширение до трёх зон (видео курса):</strong> зоны <strong>INTERNET</strong> (<code>S0/0/0</code>), <strong>PRIVATE</strong> (<code>G0/1</code>) и <strong>DMZ</strong> (<code>G0/0</code>). Интерфейсы назначаются до создания class-map, используется <code>match access-group 100</code>, а в интернет-класс добавлен <code>match protocol icmp</code>, чтобы ping не падал в <code>class-default</code>.</p>',
        table: {
          captionEn: '5-Step ZPF CLI Configuration & Exact IOS Prompts',
          captionRu: 'Пять шагов настройки ZPF в CLI и точные промпты Cisco IOS',
          headersEn: ['Step', 'Command Entered', 'Resulting / Required IOS Prompt'],
          headersRu: ['Шаг', 'Команда CLI', 'Промпт Cisco IOS'],
          rows: [
            ['1. Create zones', 'zone security PRIVATE', 'R1(config)# -> R1(config-sec-zone)#'],
            ['2. Identify traffic', 'class-map type inspect match-any HTTP-TRAFFIC / match protocol https', 'R1(config)# -> R1(config-cmap)#'],
            ['3. Define action', 'policy-map type inspect PRIV-TO-PUB-POLICY / class type inspect ... / inspect', 'R1(config-pmap)# -> R1(config-pmap-c)#'],
            ['4. Zone-pair + policy', 'zone-pair security PRIV-PUB source PRIVATE destination PUBLIC / service-policy type inspect ...', 'R1(config)# -> R1(config-sec-zone-pair)#'],
            ['5. Assign interfaces', 'interface g0/0 / zone-member security PRIVATE', 'R1(config-if)# (active immediately!)']
          ]
        },
        code: {
          label: 'Cisco IOS C3PL — 2-Zone Complete Config & 3-Zone ACL/ICMP Extension',
          content: '! === Course 2-Zone Reference Configuration ===\nR1(config)# zone security PRIVATE\nR1(config-sec-zone)# exit\nR1(config)# zone security PUBLIC\nR1(config-sec-zone)# exit\n\nR1(config)# class-map type inspect match-any HTTP-TRAFFIC\nR1(config-cmap)# match protocol http\nR1(config-cmap)# match protocol https\nR1(config-cmap)# match protocol dns\nR1(config-cmap)# exit\n\nR1(config)# policy-map type inspect PRIV-TO-PUB-POLICY\nR1(config-pmap)# class type inspect HTTP-TRAFFIC\nR1(config-pmap-c)# inspect\nR1(config-pmap-c)# exit\nR1(config-pmap)# exit\n\nR1(config)# zone-pair security PRIV-PUB source PRIVATE destination PUBLIC\nR1(config-sec-zone-pair)# service-policy type inspect PRIV-TO-PUB-POLICY\nR1(config-sec-zone-pair)# exit\n\nR1(config)# interface GigabitEthernet0/0\nR1(config-if)# zone-member security PRIVATE\nR1(config-if)# interface Serial0/0/0\nR1(config-if)# zone-member security PUBLIC\nR1(config-if)# end\n\n! === 3-Zone Video Excerpt (ACL 100 + ICMP) ===\nR1(config)# class-map type inspect match-all PRIVATE-ACL-CLASS\nR1(config-cmap)# match access-group 100\nR1(config)# class-map type inspect match-any PRIVATE-INTERNET-CLASS\nR1(config-cmap)# match protocol http\nR1(config-cmap)# match protocol https\nR1(config-cmap)# match protocol dns\nR1(config-cmap)# match protocol ftp\nR1(config-cmap)# match protocol icmp\nR1(config-cmap)# match protocol ssh'
        },
        trap: {
          en: 'Exam traps: (1) Command is "zone security" (NOT "security zone"). (2) First CLI step = create zones. (3) "service-policy type inspect" is entered in (config-sec-zone-pair)#, NEVER in (config-if)# or (config-sec-zone)#. (4) Actions (inspect/drop/pass) are entered in (config-pmap-c)#, NOT (config-pmap)#.',
          ru: 'Ловушки: (1) команда zone security (не security zone); (2) первый шаг CLI — создание зон; (3) service-policy вводится в (config-sec-zone-pair)#, а не в интерфейсе или зоне; (4) действие inspect/drop/pass вводится в (config-pmap-c)#, а не (config-pmap)#.'
        },
        hook: {
          en: '"Zebras Can Play Piano Indoors" = Zones -> Class-map -> Policy-map -> Pair -> Interface. You cannot put vegetables into the soup (policy-map) before chopping them (class-map). Prompt mirrors the command: sec-zone, cmap, pmap -> pmap-c, sec-zone-pair, if.',
          ru: '«Злой Кот Пьёт Пиво Иногда» — Зоны, Класс, Политика, Пара, Интерфейс. Нельзя положить в суп (policy-map) то, что не нарезано (class-map). Промпт повторяет команду: sec-zone, cmap, pmap -> pmap-c, sec-zone-pair, if.'
        }
      },
      {
        id: 'm16-8',
        num: '16.8',
        titleEn: 'Verification & Troubleshooting Commands + Branch Deployment Workflow',
        titleRu: 'Команды проверки, отладка сессий и сценарий внедрения в филиале',
        en: '<p>Once ZPF is deployed, Cisco IOS provides six primary commands to verify configuration structure, zone bindings, and live stateful session tables:</p>' +
          '<ul>' +
          '<li><strong><code>show running-config</code></strong> (or <code>show run | begin class-map</code>) — displays the complete ZPF configuration, including the automatically inserted <code>class class-default</code> / <code>drop</code> at the end of every policy-map.</li>' +
          '<li><strong><code>show class-map type inspect</code></strong> — verifies match logic (<code>match-any</code> vs <code>match-all</code>) and matched protocols/ACLs.</li>' +
          '<li><strong><code>show policy-map type inspect</code></strong> — verifies classes and configured actions (<code>inspect</code>, <code>drop</code>, <code>pass</code>).</li>' +
          '<li><strong><code>show zone security</code></strong> — lists all configured security zones, member interfaces, and the built-in <strong><code>zone self</code> (System Defined Zone)</strong>.</li>' +
          '<li><strong><code>show zone-pair security</code></strong> — confirms source zone, destination zone, and attached <code>service-policy</code>.</li>' +
          '<li><strong><code>show policy-map type inspect zone-pair sessions</code></strong> — shows live established sessions, 5-tuple endpoints, packet/byte counters, and <code>class-default</code> drops. In the course verification test, host <code>192.168.1.3</code> opens an HTTPS session to <code>10.1.1.2:443</code> (shown as <code>Number of Established Sessions = 1</code> under <code>HTTP-TRAFFIC</code>) and then runs <code>ping</code>—because ICMP is not in <code>HTTP-TRAFFIC</code>, those 4 ping packets increment the <code>Drop</code> counter under <code>class-default</code>!</li>' +
          '</ul>' +
          '<p><strong>Practical Branch Rollout (@Apollo Scenario):</strong> (1) Design zones on paper (<code>PRIVATE</code>, <code>GUEST</code>, <code>PUBLIC</code>) with one-way pairs <code>PRIVATE -> PUBLIC</code> and <code>GUEST -> PUBLIC</code> (no <code>GUEST -> PRIVATE</code>). (2) Remove legacy <code>ip inspect</code> from interfaces. (3) Create zones, class-maps (include <code>dns</code> with web!), policy-maps (<code>inspect</code> for web/mail, <code>pass</code> + reverse policy for predictable IPsec VPN), and zone-pairs. (4) Zone all interfaces together during a maintenance window so no zoned↔unzoned outage occurs. (5) Add a <code>PUBLIC -> self</code> policy restricting SSH to admin IPs while explicitly permitting routing protocols (OSPF/BGP). (6) Verify live sessions and drops.</p>',
        ru: '<p>После настройки ZPF в Cisco IOS используют шесть ключевых команд проверки конфигурации и живых сессий:</p>' +
          '<ul>' +
          '<li><strong><code>show running-config</code></strong> (или <code>show run | begin class-map</code>) — выводит всю конфигурацию ZPF, включая автоматически добавленный <code>class class-default</code> / <code>drop</code> в конце каждой <code>policy-map</code>.</li>' +
          '<li><strong><code>show class-map type inspect</code></strong> — проверяет тип совпадения (<code>match-any</code>/<code>match-all</code>) и критерии <code>match</code>.</li>' +
          '<li><strong><code>show policy-map type inspect</code></strong> — показывает классы и назначенные действия.</li>' +
          '<li><strong><code>show zone security</code></strong> — выводит все зоны и назначенные интерфейсы, включая встроенную <strong><code>zone self</code> (System Defined Zone)</strong>.</li>' +
          '<li><strong><code>show zone-pair security</code></strong> — показывает пары зон (источник, назначение) и привязанные политики.</li>' +
          '<li><strong><code>show policy-map type inspect zone-pair sessions</code></strong> — отображает живые установленные сессии, адреса/порты, счётчики пакетов и сбросы в <code>class-default</code>. В тесте курса хост <code>192.168.1.3</code> открывает HTTPS к <code>10.1.1.2:443</code> (<code>Established Sessions = 1</code> в <code>HTTP-TRAFFIC</code>), а затем делает <code>ping</code> — поскольку ICMP не указан в классе, 4 пакета ping попадают в <code>class-default</code> со статусом <code>Drop</code>!</li>' +
          '</ul>' +
          '<p><strong>Практическое внедрение в филиале (сценарий @Apollo):</strong> (1) Спроектировать зоны (<code>PRIVATE</code>, <code>GUEST</code>, <code>PUBLIC</code>) без пары <code>GUEST -> PRIVATE</code>. (2) Удалить старый <code>ip inspect</code>. (3) Создать зоны, class-map (не забыть <code>dns</code> для веба!), policy-map (<code>inspect</code> для веба/почты; <code>pass</code> + обратная пара для IPsec) и zone-pair. (4) Назначить <code>zone-member</code> всем интерфейсам сразу в окно обслуживания. (5) Защитить роутер парой <code>PUBLIC -> self</code> (только админский SSH и нужная маршрутизация OSPF/BGP). (6) Проверить сессии командами <code>show</code>.</p>',
        table: {
          captionEn: 'ZPF Verification & Troubleshooting Command Reference',
          captionRu: 'Справочник команд проверки и диагностики ZPF',
          headersEn: ['Command', 'What It Displays', 'Troubleshooting Use'],
          headersRu: ['Команда', 'Что отображает', 'Применение в диагностике'],
          rows: [
            ['show running-config', 'Full ZPF config incl. class-default drop', 'Required answer for "verify ZPF configuration"'],
            ['show class-map type inspect', 'Class-maps, match-any/all, match rules', 'Verify missing protocols (e.g., DNS or ICMP)'],
            ['show policy-map type inspect', 'Policy-maps, classes, inspect/drop/pass', 'Confirm inspect vs pass and class-default'],
            ['show zone security', 'All zones + interfaces + zone self', 'Spot unzoned interfaces causing outages'],
            ['show zone-pair security', 'Source -> Destination + service-policy', 'Confirm direction & attached policy-map'],
            ['show policy-map type inspect zone-pair sessions', 'Active stateful sessions & Drop counters', 'See live HTTPS flows & class-default drops']
          ]
        },
        code: {
          label: 'Cisco IOS — Verification Output (Live HTTPS Session & ICMP Drop)',
          content: 'R1# show run | begin class-map\nclass-map type inspect match-any HTTP-TRAFFIC\n match protocol http\n match protocol https\n match protocol dns\n!\npolicy-map type inspect PRIV-TO-PUB-POLICY\n class type inspect HTTP-TRAFFIC\n  inspect\n class class-default\n  drop\n!\nR1# show policy-map type inspect zone-pair sessions\n  Zone-pair: PRIV-PUB\n  Service-policy inspect : PRIV-TO-PUB-POLICY\n   Class-map: HTTP-TRAFFIC (match-any)\n      Match: protocol https\n        5 packets, 160 bytes\n   Inspect\n     Number of Established Sessions = 1\n     Session 2204E220 (192.168.1.3:1049)=>(10.1.1.2:443) https:tcp\n   Class-map: class-default (match-any)\n     Match: any\n     Drop\n       4 packets, 160 bytes   ! Ping (ICMP) not in HTTP-TRAFFIC -> silent drop'
        },
        trap: {
          en: 'Exam traps: (1) On the question "Which command verifies a ZPF configuration?", the Cisco answer is "show running-config" (distractors: "show zones", "show protocols", "show interfaces"). (2) Only "... zone-pair sessions" displays live established sessions and drop counters. (3) "show zone security" displays "zone self" even if you never created it.',
          ru: 'Ловушки: (1) на вопрос «какой командой проверить конфигурацию ZPF?» правильный ответ курса — show running-config («show zones», «show protocols», «show interfaces» — дистракторы); (2) живые сессии показывает только команда ... zone-pair sessions; (3) show zone security всегда показывает self.'
        },
        hook: {
          en: '4 dropped ping packets in class-default are live proof of the silent trash bin. "Sessions" at the end of the long show command = "show me who is talking right now".',
          ru: '4 сброшенных пакета ping в class-default — живое доказательство «мусорной корзины». Слово «sessions» в конце длинной команды = «покажи, кто сейчас разговаривает».'
        }
      },
      {
        id: 'm16-9',
        num: '16.9',
        titleEn: 'Seven ZPF Considerations, Operational Pitfalls & Teacher Defense Q&A',
        titleRu: 'Семь правил настройки, операционные нюансы и вопросы защиты',
        en: '<p>Section 16.3.9 lists <strong>seven mandatory ZPF configuration considerations</strong> that generate the majority of scenario and troubleshooting questions:</p>' +
          '<ol>' +
          '<li>Traffic between interfaces in the <strong>same security zone</strong> is <strong>never filtered</strong> by the router.</li>' +
          '<li>An interface can belong to <strong>only one security zone</strong>. If you need a "union of security zones", create a brand-new zone with its own policy-map and zone-pairs.</li>' +
          '<li>ZPF and Classic Firewall can coexist on the same router, but <strong>not on the same interface</strong>: remove <code>ip inspect</code> before applying <code>zone-member security</code>.</li>' +
          '<li>Traffic can <strong>never</strong> flow between a zoned interface and an unzoned interface. Consequently, issuing <code>zone-member</code> on one interface causes a <strong>temporary interruption of service</strong> until the peer interface is also zoned (always zone all interfaces together during a maintenance window!).</li>' +
          '<li>The default inter-zone policy is <strong>drop</strong> unless the zone-pair’s <code>service-policy</code> explicitly allows traffic.</li>' +
          '<li><code>zone-member</code> <strong>does not protect the router itself</strong>—you must configure zone-pairs with the predefined <strong><code>self</code></strong> zone.</li>' +
          '<li>For traffic to flow between all router interfaces, <strong>every interface</strong> must belong to a zone (<code>pass</code>, <code>inspect</code>, and <code>drop</code> apply only between two zones).</li>' +
          '</ol>' +
          '<p><strong>Advanced Operational Caveats (NAT, Routing, Multicast, Asymmetric Routing):</strong></p>' +
          '<ul>' +
          '<li><strong>No NAT/ACL Conflicts:</strong> Understand Cisco IOS order of operations—inbound NAT (outside-to-inside) translates destination IPs <em>before</em> ZPF checks, whereas outbound NAT (inside-to-outside) translates source IPs <em>after</em> ZPF routing/inspection. If matching inside hosts via <code>match access-group</code>, write the ACL using pre-NAT internal addresses and avoid conflicting interface ACLs that drop traffic before ZPF sees it.</li>' +
          '<li><strong>Control-Plane / Routing to <code>self</code>:</strong> If you add a <code>PUBLIC -> self</code> or <code>PRIVATE -> self</code> zone-pair, <em>everything unmatched drops</em>—explicitly permit OSPF/BGP/EIGRP/ICMP/admin-SSH or the router will lose neighbor adjacencies and lock you out.</li>' +
          '<li><strong>Multicast &amp; Asymmetric Routing:</strong> Multicast (e.g., OSPF <code>224.0.0.5/6</code>, PIM) targeting <code>self</code> must be explicitly handled when <code>self</code> policies exist, and transit multicast requires explicit handling because stateful inspection expects unicast 5-tuple replies. Furthermore, <strong>asymmetric routing</strong> breaks stateful <code>inspect</code>: if outbound SYN leaves Router A while return SYN-ACK arrives via Router B, Router B lacks the session entry and drops the reply.</li>' +
          '</ul>' +
          '<p><strong>Teacher Oral Defense Q&amp;A Highlights:</strong> (a) <em>Why does ZPF drop silently?</em> To starve port scanners of "port closed" ICMP feedback. (b) <em>How does ZPF relate to Module 15 &amp; 17?</em> ZPF implements Module 15’s DMZ/layered perimeter designs directly on IOS routers (<code>PRIVATE/DMZ/PUBLIC</code>) and mirrors cloud VPC/Security Group segmentation in Module 17. (c) <em>How does ZPF differ from NGFW?</em> ZPF is a router-based stateful firewall; NGFW adds deep L7 application awareness, integrated IPS, and threat intelligence feeds.</p>',
        ru: '<p>Раздел 16.3.9 формулирует <strong>семь обязательных правил конфигурации ZPF</strong> — главный источник экзаменационных сценариев:</p>' +
          '<ol>' +
          '<li>Трафик между интерфейсами <strong>одной зоны</strong> маршрутизатор <strong>никогда не фильтрует</strong>.</li>' +
          '<li>Интерфейс может входить <strong>только в одну зону</strong>. Для «объединения зон» (union of security zones) создают новую зону со своей политикой и парами зон.</li>' +
          '<li>ZPF и Classic Firewall сосуществуют на одном роутере, но <strong>не на одном интерфейсе</strong>: сначала удалите <code>ip inspect</code>, затем вводите <code>zone-member security</code>.</li>' +
          '<li>Трафик <strong>никогда</strong> не ходит между зонированным и незонированным интерфейсами. Поэтому ввод <code>zone-member</code> вызывает <strong>временный перерыв связи</strong>, пока не настроен второй интерфейс (зонируйте в окно обслуживания!).</li>' +
          '<li>Межзонная политика по умолчанию — <strong>drop</strong>, пока <code>service-policy</code> явно не разрешит трафик.</li>' +
          '<li><code>zone-member</code> <strong>не защищает сам роутер</strong> — для этого нужны пары с предопределённой зоной <strong><code>self</code></strong>.</li>' +
          '<li>Для обмена между всеми интерфейсами <strong>каждый интерфейс</strong> должен быть в зоне (<code>pass</code>, <code>inspect</code>, <code>drop</code> работают только между двумя зонами).</li>' +
          '</ol>' +
          '<p><strong>Дополнительные нюансы эксплуатации (NAT, маршрутизация, multicast, асимметрия):</strong></p>' +
          '<ul>' +
          '<li><strong>Отсутствие конфликтов NAT/ACL:</strong> учитывайте порядок операций IOS — входящий NAT (outside-to-inside) меняет адрес назначения <em>до</em> ZPF, а исходящий NAT (inside-to-outside) меняет адрес источника <em>после</em> инспекции ZPF. ACL для <code>match access-group</code> пишется под внутренние (pre-NAT) адреса; интерфейсные ACL не должны блокировать возврат раньше ZPF.</li>' +
          '<li><strong>Протоколы маршрутизации к <code>self</code>:</strong> при создании пары с <code>self</code> и привязке политики отбрасывается всё несовпавшее — обязательно разрешите OSPF/BGP/EIGRP и админский SSH, иначе роутер потеряет соседей и заблокирует управление.</li>' +
          '<li><strong>Multicast и асимметричная маршрутизация:</strong> мультикаст (например, <code>224.0.0.5</code> для OSPF) к <code>self</code> нужно явно разрешать в политике <code>self</code>. <strong>Асимметричная маршрутизация</strong> ломает stateful <code>inspect</code>: если запрос ушёл через роутер R1, а ответ вернулся через R2, у R2 нет записи о сессии в таблице состояний, и ответ будет отброшен.</li>' +
          '</ul>' +
          '<p><strong>Ключевые ответы к устной защите:</strong> (а) <em>Почему ZPF сбрасывает пакеты молча?</em> Чтобы не помогать сканерам портов сообщениями ICMP unreachable. (б) <em>Связь с M15 и M17:</em> ZPF реализует схемы DMZ из M15 на роутере (<code>PRIVATE/DMZ/PUBLIC</code>) и идейно перекликается с VPC и Security Groups в облаке M17. (в) <em>Отличие от NGFW:</em> ZPF — stateful-файрвол на роутере, тогда как NGFW добавляет распознавание приложений L7, встроенный IPS и фиды угроз.</p>',
        table: {
          captionEn: 'Quick Troubleshooting & Teacher Defense Decision Map',
          captionRu: 'Быстрая карта диагностики и устной защиты по ZPF',
          headersEn: ['Symptom / Teacher Question', 'Root Cause / Exact Answer'],
          headersRu: ['Симптом / вопрос преподавателя', 'Причина / точный ответ'],
          rows: [
            ['Internet drops right after zone-member on G0/0', 'G0/0 is zoned while WAN interface is still unzoned (zoned <-> unzoned = DROP)'],
            ['Web works, ping fails between PRIVATE & PUBLIC', 'ICMP missing from class-map; falls into class-default Drop (add match protocol icmp)'],
            ['Admin locked out / OSPF drops after adding PUBLIC -> self', 'Self-zone policy blocks unmatched traffic; explicitly permit admin SSH & routing protocols'],
            ['Need an interface in two zones', 'Impossible (1 interface = 1 zone); create a new union zone with combined policies'],
            ['Asymmetric WAN return path breaks TCP', 'Stateful inspect requires symmetric routing so the same firewall tracks both directions']
          ]
        },
        trap: {
          en: 'Exam traps: (1) Same zone = NEVER filtered (NOT blocked by default). (2) Zoned <-> unzoned = NEVER flows (NOT allowed by default). (3) Remove "ip inspect" FIRST before "zone-member security". (4) "zone-member" alone does NOT protect the router—only "self" zone-pairs do.',
          ru: 'Ловушки: (1) внутри одной зоны трафик НИКОГДА не фильтруется; (2) между зонированным и незонированным интерфейсами трафик НИКОГДА не идёт; (3) сначала удаляют ip inspect, потом вводят zone-member; (4) zone-member не защищает роутер — нужны пары с self.'
        },
        hook: {
          en: 'Seven Dorm Rules: (1) Roommates never inspect each other; (2) Live in only one room; (3) Remove old lock (ip inspect) before new lock; (4) Resident and unhoused outsider never speak; (5) Between rooms = closed by default; (6) Warden’s room (self) needs its own rules; (7) Everyone must have a room to talk.',
          ru: '«Семь правил общежития»: (1) соседи по комнате друг друга не проверяют; (2) жить можно только в одной комнате; (3) сними старый замок (ip inspect) перед новым; (4) жилец и бездомный не общаются; (5) между комнатами закрыто по умолчанию; (6) кабинет коменданта (self) защищается своими правилами; (7) чтобы все общались, засели всех.'
        }
      }
    ],
    quiz: [
      {
        qEn: 'What are the five ZPF benefits over Classic IOS Firewall (CBAC), and what is the coexistence rule on a router vs. an interface?',
        qRu: 'Назови пять преимуществ ZPF перед Classic Firewall (CBAC) и правила их совместимости на одном роутере и интерфейсе.',
        aEn: 'Five benefits: (1) not dependent on ACLs, (2) block-unless-explicitly-allowed posture, (3) easy to read and troubleshoot via C3PL, (4) groups both virtual and physical interfaces, (5) unidirectional policies. Classic and ZPF can coexist concurrently on the same router, but NEVER on the same interface (remove ip inspect before zone-member security).',
        aRu: 'Пять плюсов: (1) не зависит от ACL, (2) позиция block unless explicitly allowed, (3) читаемость и отладка благодаря C3PL, (4) объединение виртуальных и физических интерфейсов, (5) однонаправленные политики. На одном роутере работать могут одновременно, на одном интерфейсе — нет (сначала удали ip inspect).'
      },
      {
        qEn: 'Distinguish between the three ZPF actions (inspect, drop, pass) and explain what happens to traffic that matches no user-defined class.',
        qRu: 'Чем отличаются три действия ZPF (inspect, drop, pass) и что происходит с трафиком, не попавшим ни в один пользовательский класс?',
        aEn: 'Inspect tracks TCP/UDP session state and automatically permits return traffic. Drop discards traffic silently (no ICMP unreachable) with an optional log parameter. Pass forwards traffic statelessly in one direction only (ideal for IPsec; needs a reverse policy for return flows). Unmatched traffic falls into class class-default at the end of every policy-map and is silently dropped.',
        aRu: 'Inspect ведёт таблицу сессий TCP/UDP и сам пропускает ответный трафик. Drop отбрасывает пакеты молча (без ICMP unreachable) с опцией log. Pass пропускает без состояния и в одну сторону (идеален для IPsec). Всё несовпавшее падает в class class-default в конце policy-map и молча сбрасывается.'
      },
      {
        qEn: 'Evaluate the ZPF decision for: (a) unzoned <-> unzoned, (b) zoned <-> unzoned, (c) same zone <-> same zone, (d) different zones with no pair, and (e) traffic to/from the self zone with no policy.',
        qRu: 'Какое решение примет ZPF для случаев: (а) оба без зоны, (б) зона <-> без зоны, (в) одна и та же зона, (г) разные зоны без пары, (д) трафик к/от self zone без политики?',
        aEn: '(a) PASS, (b) DROP (always, even if zone-pairs exist elsewhere), (c) PASS (intra-zone traffic is never filtered), (d) DROP (default inter-zone deny), (e) PASS (the system-defined self zone is open by default until a zone-pair involving self has an active service-policy).',
        aRu: '(а) PASS, (б) DROP (всегда, даже при наличии пар), (в) PASS (внутри зоны не фильтруется), (г) DROP (межзонный запрет по умолчанию), (д) PASS (системная зона self открыта, пока для неё не создана пара с активной service-policy).'
      },
      {
        qEn: 'Contrast the 4 ZPF design steps with the 5 ZPF CLI configuration steps and state the mandatory CLI dependencies.',
        qRu: 'Сравни 4 шага проектирования ZPF и 5 шагов настройки в CLI и назови обязательные зависимости объектов.',
        aEn: 'Design (4): (1) Determine zones, (2) Establish policies between zones, (3) Design physical infrastructure (device count + redundancy), (4) Identify subsets within zones (out of scope). CLI (5): (1) zone security, (2) class-map type inspect, (3) policy-map type inspect, (4) zone-pair security + service-policy, (5) zone-member security. Dependencies: class-map before policy-map, policy-map before zone-pair, zone before zone-member.',
        aRu: 'Дизайн (4): (1) зоны, (2) политики между зонами, (3) физическая инфраструктура (число устройств и резервирование), (4) подмножества (вне курса). CLI (5): (1) zone security, (2) class-map, (3) policy-map, (4) zone-pair + service-policy, (5) zone-member. Зависимости: class-map до policy-map, policy-map до zone-pair, зона до zone-member.'
      },
      {
        qEn: 'Why must match-any be used in a class-map listing http, https, and dns, and why is DNS included when allowing web access?',
        qRu: 'Почему в class-map со списком http, https и dns нужно указывать match-any, а не match-all, и зачем добавлять DNS для веб-доступа?',
        aEn: 'match-any acts as logical OR (one criterion suffices), whereas match-all acts as logical AND (all criteria must match simultaneously). A single packet cannot be HTTP, HTTPS, and DNS at the same time, so match-all would match zero traffic. DNS is included because browsers cannot resolve website domain names without DNS queries.',
        aRu: 'match-any — логическое ИЛИ (хватит одного условия), а match-all — логическое И (нужны все сразу). Один пакет не бывает одновременно HTTP, HTTPS и DNS, поэтому match-all не пропустит ничего. DNS необходим, так как без разрешения доменных имён сайты не откроются.'
      },
      {
        qEn: 'Which IOS verification command shows active stateful sessions and drop counters, and why might ping fail when HTTPS works?',
        qRu: 'Какая команда проверки IOS показывает активные сессии и счётчики сброса, и почему ping может не работать при работающем HTTPS?',
        aEn: '"show policy-map type inspect zone-pair sessions" displays live established sessions (e.g., HTTPS tcp) and counters per class. If ICMP is omitted from the inspected class-map, ping packets fall into class-default and increment its Drop counter; adding "match protocol icmp" fixes it.',
        aRu: 'Команда «show policy-map type inspect zone-pair sessions» показывает установленные сессии и счётчики по классам. Если ICMP забыли добавить в class-map, пакеты ping падают в class-default со статусом Drop — нужно добавить «match protocol icmp».'
      },
      {
        qEn: 'What happens to OSPF/BGP and admin SSH if you create a PUBLIC -> self zone-pair with an HTTP-only policy, and why does asymmetric routing break ZPF inspect?',
        qRu: 'Что произойдёт с OSPF/BGP и админским SSH при создании пары PUBLIC -> self с политикой только для HTTP, и почему асимметричная маршрутизация ломает inspect?',
        aEn: 'Once a zone-pair involving self has a service-policy, the self zone is no longer open by default—everything unmatched falls into class-default and drops, breaking routing adjacencies and SSH unless explicitly permitted. Asymmetric routing breaks inspect because outbound and return packets traverse different firewalls, and the second firewall lacks the stateful session entry.',
        aRu: 'Как только у пары с self появляется service-policy, зона self закрывается для всего несовпавшего — без явного разрешения в политике упадут OSPF/BGP и SSH. Асимметричная маршрутизация ломает inspect, так как ответ возвращается через другой файрвол, у которого нет записи о сессии в таблице состояний.'
      }
    ]
  });

  // =========================================================================
  // M17: Cloud Security (with KBTU Lectures L04, L07, L09)
  // =========================================================================
  window.CSF_TOPICS.push({
    id: 'm17',
    part: 'part3',
    code: 'M17',
    lectures: ['L04', 'L07', 'L09'],
    titleEn: 'Cloud Security',
    titleRu: 'Безопасность облачных вычислений (Cloud Security)',
    summaryEn: 'Comprehensive Cloud Security & Virtualization conspect: SaaS/PaaS/IaaS (XaaS) and Private/Public/Hybrid/Community clouds, Fog vs. Edge computing, Type 1 vs. Type II hypervisors and VDI, Containers/Microservices (Docker & Kubernetes), VM Sprawl/Escape and 5 VM protections, the Shared Responsibility Matrix and all 14 CSA v4 domains, Top 7 Cloud Threats and Shadow IT, SDN/NFV/VPC/Security Groups/NACLs/Microsegmentation/CASB/IAM/OAuth, Dev->Staging->Prod pipelines, Secure Coding, Input Validation (ISBN-10 check digit), 3 States of Data & Cryptography, plus KBTU L04/L07/L09 cloud & signing-key breaches.',
    summaryRu: 'Исчерпывающий конспект по облачной безопасности и виртуализации: модели SaaS/PaaS/IaaS (XaaS) и развёртывания (Private/Public/Hybrid/Community), Fog и Edge computing, гипервизоры Type 1 и Type II и VDI, контейнеры и микросервисы (Docker/Kubernetes), риски VM Sprawl/Escape и 5 мер защиты VM, матрица разделённой ответственности и все 14 доменов CSA v4, 7 угроз облаку и Shadow IT, SDN/NFV/VPC/Security Groups/NACL/микросегментация/CASB/IAM/OAuth, цикл Dev->Staging->Prod, безопасный код и валидация (контрольная цифра ISBN-10), 3 состояния данных и криптография, а также реальные инциденты из лекций КБТУ L04, L07 и L09.',
    tags: ['cloud-security', 'saas-paas-iaas', 'shared-responsibility', 'csa-v4', 'hypervisor', 'containers', 'vm-sprawl', 'sdn-nfv', 'casb', 'oauth', 'capital-one', 'snowflake'],
    sections: [
      {
        id: 'm17-1',
        num: '17.1',
        titleEn: 'Cloud Service Models (SaaS, PaaS, IaaS), Deployment Models & Fog/Edge',
        titleRu: 'Модели обслуживания (SaaS/PaaS/IaaS), развёртывания и Fog/Edge',
        en: '<p>Cloud computing transfers technology components from an organization’s local hardware to a <strong>Cloud Service Provider (CSP)</strong> over the internet on a subscription/pay-as-you-go basis. Together, the three cloud service models are called <strong>XaaS</strong> (<em>Anything as a Service</em>):</p>' +
          '<ul>' +
          '<li><strong>SaaS (Software as a Service):</strong> Users access ready-to-use <em>application software and databases</em> over the web (e.g., Microsoft 365, Google Docs, Zoom, Salesforce). The CSP manages infrastructure and stores data on its servers.</li>' +
          '<li><strong>PaaS (Platform as a Service):</strong> An organization remotely accesses <em>development tools and services</em> by subscription to build and deploy custom apps without managing underlying servers or OS patching (e.g., Heroku, Vercel, Google App Engine).</li>' +
          '<li><strong>IaaS (Infrastructure as a Service):</strong> Delivers <em>virtualized computing resources</em>—hardware, servers, networking, and storage—over the internet while the customer manages the OS, middleware, and applications (e.g., AWS EC2, Azure VMs).</li>' +
          '</ul>' +
          '<p>As you move <em>up</em> the pyramid from IaaS → PaaS → SaaS, the customer manages less and the CSP manages more.</p>' +
          '<p><strong>Four Cloud Deployment Models:</strong> (1) <strong>Private cloud</strong> (also called <em>internal, corporate, or enterprise cloud</em>—hosted on a private platform; offers <em>more control over data</em> but costs more for hardware, maintenance, and admin). (2) <strong>Public cloud</strong> (offsite CSP platform, monthly/yearly fee—<em>reduces infrastructure costs</em> but gives <em>less control over data</em>). (3) <strong>Hybrid cloud</strong> (combines private and public to retain control over sensitive organizational data hosted in/linked with a public cloud). (4) <strong>Community cloud</strong> (shared by multiple organizations on a single platform tailored to one industry, such as healthcare or energy).</p>' +
          '<p><strong>Fog Computing vs. Edge Computing:</strong> Driven by IoT latency constraints (billions of sensors cannot wait for distant data-center round trips). <strong>Fog computing</strong> processes data in an <em>IoT gateway or fog node inside the local network (LAN)</em> between the sensor and the cloud—critical where milliseconds count (autonomous vehicles, airlines, factory floors). <strong>Edge computing</strong> processes data directly <em>on the device or sensor itself</em> without sending raw data to a data center.</p>',
        ru: '<p>Облачные вычисления переносят ИТ-компоненты с собственного оборудования компании к <strong>облачному провайдеру (CSP)</strong> через интернет по подписке. Три базовые модели обслуживания объединяют термином <strong>XaaS</strong> (<em>Anything as a Service</em>):</p>' +
          '<ul>' +
          '<li><strong>SaaS (Software as a Service):</strong> пользователи получают доступ к готовому <em>прикладному ПО и базам данных</em> (Microsoft 365, Google Docs, Zoom, Salesforce). Провайдер управляет инфраструктурой и хранит данные на своих серверах.</li>' +
          '<li><strong>PaaS (Platform as a Service):</strong> организация удалённо арендует <em>инструменты и сервисы разработки</em> для создания и выпуска приложений без администрирования серверов и ОС (Heroku, Vercel, Google App Engine).</li>' +
          '<li><strong>IaaS (Infrastructure as a Service):</strong> предоставление <em>виртуализированных вычислительных ресурсов</em> (оборудование, серверы, сеть, хранилище), где клиент сам управляет ОС и ПО (AWS EC2, Azure VMs).</li>' +
          '</ul>' +
          '<p>Чем выше модель в пирамиде (IaaS → PaaS → SaaS), тем меньше настраивает клиент и тем больше — провайдер.</p>' +
          '<p><strong>Четыре модели развёртывания:</strong> (1) <strong>Private cloud</strong> (также <em>internal, corporate или enterprise cloud</em> — больше контроля над данными, но дороже в содержании); (2) <strong>Public cloud</strong> (внешний провайдер по подписке — <em>снижает затраты</em>, но <em>меньше контроля над данными</em>); (3) <strong>Hybrid cloud</strong> (сочетание private и public); (4) <strong>Community cloud</strong> (несколько организаций одной отрасли — например, медицины или энергетики — на общей платформе).</p>' +
          '<p><strong>Fog против Edge Computing:</strong> рост IoT требует минимальных задержек. <strong>Fog computing</strong> обрабатывает данные на <em>IoT-шлюзе или fog-узле в локальной сети (LAN)</em> между датчиком и облаком (беспилотники, авиация, промышленность). <strong>Edge computing</strong> выполняет вычисления прямо <em>на самом устройстве или датчике</em> без передачи в дата-центр.</p>',
        table: {
          captionEn: 'Cloud Service Models (XaaS), Deployment Models & Fog/Edge Summary',
          captionRu: 'Сводная таблица моделей облака (XaaS), развёртывания и Fog/Edge',
          headersEn: ['Category', 'Model', 'Course Keywords', 'Control vs. Cost / Location'],
          headersRu: ['Категория', 'Модель', 'Ключевые слова курса', 'Контроль / цена / размещение'],
          rows: [
            ['Service (XaaS)', 'SaaS', 'Application software and databases', 'Lowest client effort; CSP manages app & infra'],
            ['Service (XaaS)', 'PaaS', 'Development tools and services', 'Client manages code & data; CSP manages OS/HW'],
            ['Service (XaaS)', 'IaaS', 'Virtualized computing resources (servers, storage)', 'Highest client control in cloud; client manages OS'],
            ['Deployment', 'Private', 'Internal / corporate / enterprise cloud', 'More data control, higher cost'],
            ['Deployment', 'Public', 'Offsite provider, monthly/yearly fee', 'Reduces costs, less control over data'],
            ['Deployment', 'Hybrid', 'Combines private and public', 'Balances sensitive control & public scale'],
            ['Deployment', 'Community', 'Several organizations, single industry platform', 'Shared regulatory/industry compliance'],
            ['IoT Processing', 'Fog vs. Edge', 'Fog: IoT gateway / fog node in LAN; Edge: on device/sensor', 'Milliseconds matter; minimizes WAN latency']
          ]
        },
        trap: {
          en: 'Exam traps: (1) In CYU 17.1.8 Q4, the stem mistakenly asks for a "service model" that reduces costs with less data control, while the options are deployment models—always answer Public cloud by meaning. (2) "Several organizations sharing a platform for one industry" = Community cloud (NOT Hybrid). (3) Fog = fog node in LAN; Edge = on the sensor itself.',
          ru: 'Ловушки: (1) в тесте CYU 17.1.8 вопрос №4 ошибочно спрашивает «service model» про снижение затрат при меньшем контроле, но варианты — модели развёртывания: отвечай Public cloud; (2) несколько компаний одной отрасли на одной платформе — Community cloud (не Hybrid); (3) Fog — в шлюзе LAN, Edge — на самом датчике.'
        },
        hook: {
          en: 'Transport analogy: IaaS = renting a car (you drive & refuel); PaaS = taxi (car & driver included, you give the destination/code); SaaS = city bus (fixed route, just sit down). Fog lies low over the ground (LAN); Edge is a fingertip reflex.',
          ru: 'Транспорт: IaaS — аренда авто (едешь и заправляешь сам); PaaS — такси (машина и водитель есть, говоришь куда ехать — твой код); SaaS — автобус (просто сел и поехал). Туман (fog) стелется низко (LAN), Edge — мгновенный рефлекс на самом датчике.'
        }
      },
      {
        id: 'm17-2',
        num: '17.2',
        titleEn: 'Virtualization, Hypervisors (Type 1 vs. Type II) & VDI',
        titleRu: 'Виртуализация, гипервизоры Type 1 и Type II и инфраструктура VDI',
        en: '<p>Before virtualization, enterprise servers sat 10–15% utilized under a "one server, one application" model. Virtualization consolidates many virtual servers onto a single physical host to cut hardware, power, and rack costs.</p>' +
          '<p>A <strong>hypervisor</strong> is a software or hardware program that runs <strong>multiple independent operating systems on one physical system</strong>. Cisco categorizes virtualization into two hypervisor methods:</p>' +
          '<ul>' +
          '<li><strong>Type 1 — Hardware Virtualization (Bare-Metal):</strong> The guest OS runs <strong>directly on the hardware platform</strong> under control of the host system (e.g., <strong>VMware ESXi, Microsoft Hyper-V, KVM, Xen</strong>). Standard for data centers and public cloud IaaS.</li>' +
          '<li><strong>Type II — Hosted Virtualization:</strong> An <strong>application installed on the host machine</strong> creates VMs composed entirely of software with no direct hardware access (e.g., <strong>Oracle VirtualBox, VMware Workstation</strong>). Ideal for labs and laptops.</li>' +
          '</ul>' +
          '<p><strong>VM Security Implications:</strong> Every Virtual Machine contains a complete <strong>guest OS</strong> (<code>Infrastructure -> Hypervisor -> Guest OS -> Bins/Libs -> App</code>), so it <strong>must be patched and updated</strong> just like a physical server. Because VMs share underlying hardware and operate with high privileges, compromising a guest VM creates risk to the <strong>host machine</strong>.</p>' +
          '<p><strong>VDI (Virtual Desktop Infrastructure):</strong> Stores and runs user desktops centrally on a server while users connect via lightweight <strong>thin clients</strong>. Desktop images are easy to provision, copy, and delete, and sensitive data stays inside the data center. However, VDI critically depends on <strong>high availability network access</strong> and substantial <strong>storage capacity</strong> (not powerful local PCs).</p>',
        ru: '<p>До виртуализации корпоративные серверы были загружены лишь на 10–15% по принципу «один сервер — одно приложение». Виртуализация позволила запускать множество виртуальных серверов на одной физической машине, экономя железо, электричество и место.</p>' +
          '<p><strong>Гипервизор (hypervisor)</strong> — программа или аппаратный слой, запускающий <strong>несколько независимых ОС на одной физической системе</strong>. Выделяют два типа:</p>' +
          '<ul>' +
          '<li><strong>Type 1 — Hardware Virtualization (Bare-Metal):</strong> гостевая ОС работает <strong>прямо на аппаратной платформе</strong> под управлением хост-системы (<strong>VMware ESXi, Microsoft Hyper-V, KVM, Xen</strong>). Стандарт дата-центров и публичных облаков.</li>' +
          '<li><strong>Type II — Hosted Virtualization:</strong> <strong>приложение на хост-машине</strong> создаёт чисто программные виртуальные машины поверх основной ОС (<strong>VirtualBox, VMware Workstation</strong>). Используется на ноутбуках и в лабораториях.</li>' +
          '</ul>' +
          '<p><strong>Риски безопасности VM:</strong> каждая виртуальная машина включает полноценную <strong>гостевую ОС</strong> (<code>Infrastructure -> Hypervisor -> Guest OS -> Bins/Libs -> App</code>), поэтому её <strong>обязательно нужно патчить</strong>. Поскольку VM делят общее железо с высокими привилегиями, компрометация VM может угрожать <strong>хост-машине</strong>.</p>' +
          '<p><strong>VDI (Virtual Desktop Infrastructure):</strong> рабочие столы хранятся и исполняются на сервере, а пользователь подключается через тонкий клиент (thin client). Данные не покидают ЦОД, но VDI критически требует <strong>высокой доступности сети (high availability)</strong> и значительной <strong>ёмкости хранилища (storage capacity)</strong>.</p>',
        table: {
          captionEn: 'Hypervisor Types (Type 1 vs. Type II) & VDI Requirements',
          captionRu: 'Сравнение гипервизоров Type 1 и Type II и требования VDI',
          headersEn: ['Component', 'Architecture / Course Definition', 'Examples', 'Key Security / Operational Fact'],
          headersRu: ['Компонент', 'Архитектура / определение курса', 'Примеры', 'Ключевой факт / риск'],
          rows: [
            ['Type 1 (Hardware / Bare-Metal)', 'Guest OS runs directly on hardware platform', 'VMware ESXi, Hyper-V, KVM, Xen', 'Data center standard; hypervisor breach impacts all VMs'],
            ['Type II (Hosted Virtualization)', 'Application on host machine creates software VMs', 'VirtualBox, VMware Workstation', 'Depends on host OS security; higher overhead'],
            ['Virtual Machine (VM)', 'Full Guest OS + Bins/Libs + App per VM', 'AWS EC2, Azure VMs', 'Must patch Guest OS; compromise threatens host machine'],
            ['VDI', 'Server-hosted virtual desktops accessed via thin client', 'Citrix, VMware Horizon, AVD', 'Requires high availability network access & storage capacity']
          ]
        },
        trap: {
          en: 'Exam traps: (1) "An application on the host machine creates the VMs" -> Hosted virtualization (Type II), NOT "hardware", "server", or "software" virtualization. (2) "Virtual" does NOT mean "no patching needed". (3) VDI requires high availability network access and storage capacity, NOT powerful local workstations.',
          ru: 'Ловушки: (1) «приложение на хост-машине создаёт VM» -> Hosted virtualization (Type II), а не hardware или software virtualization; (2) «виртуальная» не отменяет необходимость патчей; (3) VDI требует high availability сети и storage capacity, а не мощных локальных ПК.'
        },
        hook: {
          en: 'Type 1 = "First" directly on bare-metal hardware. Type II = "Second floor" sitting on top of a host OS ("application on the host"). VDI = Netflix for your desktop: if Wi-Fi drops (availability) or server disks fill (storage), your desktop stops.',
          ru: 'Type 1 — «первый» прямо на железе. Type II — «второй этаж» поверх обычной ОС («приложение на хосте»). VDI — как Netflix для рабочего стола: без сети (high availability) и диска на сервере (storage) не работает.'
        }
      },
      {
        id: 'm17-3',
        num: '17.3',
        titleEn: 'Containers & Microservices (Docker, Kubernetes & Kernel Isolation)',
        titleRu: 'Контейнеры и микросервисы (Docker, Kubernetes и изоляция ядра)',
        en: '<p><strong>Containers</strong> provide OS-level virtualization for lightweight <strong>microservices</strong> architectures. Unlike VMs, a container packages <em>only</em> an application and its binaries/libraries (<code>Infrastructure -> Host OS -> Container Engine -> [Bins/Lib -> App]</code>)—there is <strong>no separate guest OS</strong>. All containers on a host share the <strong>same underlying host OS kernel</strong> through a container engine such as <strong>Docker</strong>, and clusters of containers are orchestrated at scale by <strong>Kubernetes</strong>.</p>' +
          '<p><strong>VM Isolation vs. Container Sharing:</strong> Because containers skip booting a full guest OS, they start in milliseconds, consume minimal RAM/disk, and are highly portable across developer laptops, staging, and public cloud clusters. However, sharing one OS kernel narrows the isolation boundary compared to a Type 1 hypervisor: as the Cisco course warns, if a user or application runs with <strong>elevated privileges inside a container</strong>, an attacker can exploit kernel syscalls or misconfigured namespaces/cgroups to <strong>compromise the underlying host OS</strong>—and with it, every neighboring container.</p>' +
          '<p><strong>Container &amp; Microservice Hardening Practices:</strong> (1) Never run containers as <code>root</code>—drop Linux capabilities and enforce read-only root filesystems. (2) Build <strong>minimal immutable images</strong> (e.g., distroless/Alpine) so attackers lack shells/tools inside the runtime. (3) Continuously <strong>scan container registries</strong> (e.g., Trivy) for vulnerable third-party libraries and enforce signed images. (4) Isolate microservices using Kubernetes Network Policies and service meshes (mTLS).</p>',
        ru: '<p><strong>Контейнеры</strong> обеспечивают лёгкую изоляцию для <strong>микросервисной архитектуры</strong>. В отличие от VM, контейнер упаковывает только приложение и его зависимости/библиотеки (<code>Infrastructure -> Host OS -> Container Engine -> [Bins/Lib -> App]</code>) — собственной <strong>гостевой ОС нет</strong>. Все контейнеры на сервере делят <strong>общее ядро ОС хоста</strong> через движок контейнеров (например, <strong>Docker</strong>), а управление тысячами контейнеров автоматизирует <strong>Kubernetes</strong>.</p>' +
          '<p><strong>Изоляция VM против общего ядра контейнеров:</strong> благодаря отсутствию гостевой ОС контейнеры запускаются за миллисекунды и легко переносятся между средами. Однако плата за лёгкость — более слабая граница изоляции: если процесс или пользователь внутри контейнера имеет <strong>повышенные привилегии</strong>, злоумышленник может скомпрометировать <strong>базовую ОС хоста</strong> и получить доступ ко всем соседним контейнерам.</p>' +
          '<p><strong>Меры защиты контейнеров и микросервисов:</strong> (1) запрет запуска от <code>root</code>, урезание системных привилегий и файловая система read-only; (2) использование <strong>минимальных неизменяемых образов (immutable images)</strong>; (3) регулярное <strong>сканирование реестров образов (registry scanning)</strong> на уязвимые библиотеки и проверка цифровых подписей; (4) сетевая изоляция микросервисов (Kubernetes Network Policies и mTLS).</p>',
        table: {
          captionEn: 'Virtual Machines vs. Containers (Microservices)',
          captionRu: 'Сравнение виртуальных машин (VM) и контейнеров (микросервисы)',
          headersEn: ['Dimension', 'Virtual Machines (VMs)', 'Containers (Docker / Kubernetes)'],
          headersRu: ['Критерий', 'Виртуальные машины (VM)', 'Контейнеры (Docker / Kubernetes)'],
          rows: [
            ['Stack', 'Infrastructure -> Hypervisor -> Guest OS -> App', 'Infrastructure -> Host OS -> Container Engine -> App'],
            ['Operating System', 'Separate full Guest OS per VM', 'No Guest OS; shares one underlying Host OS kernel'],
            ['Startup & Footprint', 'Minutes to boot; gigabytes per VM', 'Milliseconds to start; megabytes per container'],
            ['Primary Security Boundary', 'Hardware/hypervisor virtualization', 'OS namespaces, cgroups & capabilities (weaker than VM)'],
            ['Course Risk Focus', 'Compromised VM can threaten host machine', 'Elevated privileges in container can compromise underlying OS']
          ]
        },
        trap: {
          en: 'Exam trap: Distinguish the two risks precisely—a compromised VM may compromise the "host machine" (hypervisor boundary), whereas elevated privileges inside a container threaten the "underlying OS" (shared kernel).',
          ru: 'Ловушка: различай формулировки курса — взломанная VM угрожает «хост-машине» (host machine), а повышенные привилегии внутри контейнера угрожают «базовой ОС» (underlying OS).'
        },
        hook: {
          en: 'VMs = detached houses on one street (each has its own Guest OS foundation). Containers = apartments in one high-rise (shared Host OS foundation: cheaper and faster, but a crack in the foundation affects every apartment).',
          ru: 'VM — отдельные дома на участке (у каждого свой фундамент — гостевая ОС). Контейнеры — квартиры в одном доме (общий фундамент-ядро: быстрее и дешевле, но трещина в фундаменте бьёт по всем).'
        }
      },
      {
        id: 'm17-4',
        num: '17.4',
        titleEn: 'Virtualization Threats (VM Sprawl, VM Escape) & Five VM Protections',
        titleRu: 'Угрозы виртуализации (VM Sprawl, VM Escape) и пять мер защиты VM',
        en: '<p>Because spinning up virtual servers in a cloud or hypervisor cluster takes seconds, virtualization introduces two signature operational/security hazards:</p>' +
          '<ul>' +
          '<li><strong>VM Sprawl:</strong> Occurs when <strong>too many virtualized, underutilized, or unmanaged VM servers</strong> accumulate, consuming more compute, storage, and <strong>unassigned public IP addresses</strong> than needed. Forgotten test VMs created "just to try options" go unmonitored and unpatched—becoming outdated, vulnerable entry points <em>and</em> wasting cloud budget. <strong>Client Remediation:</strong> Enforce policies to <strong>log, monitor, and audit</strong> all cloud/VM resources (plus tagging with owner and expiry dates).</li>' +
          '<li><strong>VM Escape:</strong> Occurs when malware or an attacker inside a guest VM <strong>breaks out</strong> of hypervisor isolation and interacts directly with the <strong>host operating system</strong> (e.g., the 2015 <em>VENOM</em> vulnerability in QEMU’s virtual floppy controller).</li>' +
          '<li><strong>Hypervisor Attacks &amp; East-West Blind Spots:</strong> Compromising the hypervisor yields total control over all hosted VMs, while traffic moving laterally between VMs inside the same virtual switch often bypasses traditional perimeter firewalls (creating East-West blind spots).</li>' +
          '</ul>' +
          '<p><strong>Five Course Measures to Protect Virtual Machines (17.6.1):</strong> Just like physical hosts, VMs require OS patches, updates, and antimalware, plus five specific cloud/VM protections:</p>' +
          '<ol>' +
          '<li><strong>Plan subnet placement:</strong> Place each VM in a subnet (preferably private) granting only the <em>necessary access</em> to the outside world.</li>' +
          '<li><strong>Disable unneeded ports and services:</strong> Minimize attack surface exposure.</li>' +
          '<li><strong>Enforce account management and policies:</strong> <strong>Deactivate default accounts</strong> on the VM OS and enforce strong password policies and least privilege.</li>' +
          '<li><strong>Install antivirus/antimalware</strong> and keep signatures updated.</li>' +
          '<li><strong>Install a host-based/software firewall and IDP/IPS</strong> (measures 4 and 5 can be installed inside the VM OS or consumed as a cloud platform service).</li>' +
          '</ol>',
        ru: '<p>Лёгкость создания виртуальных машин порождает два характерных риска виртуализации и облака:</p>' +
          '<ul>' +
          '<li><strong>VM Sprawl (расползание VM):</strong> ситуация, когда в организации накапливается <strong>слишком много недогруженных и неуправляемых виртуальных серверов</strong>, расходующих больше ресурсов, хранилища и <strong>неиспользуемых публичных IP</strong>, чем нужно. Забытые тестовые VM не обновляются, устаревают и становятся лазейкой для взлома, одновременно раздувая счета. <strong>Лечение на стороне клиента:</strong> политики <strong>логирования, мониторинга и аудита (log → monitor → audit)</strong>.</li>' +
          '<li><strong>VM Escape (побег из VM):</strong> ситуация, когда виртуальная машина <strong>вырывается за пределы изоляции</strong> и взаимодействует с <strong>ОС хоста</strong> (пример — уязвимость <em>VENOM</em> 2015 года в QEMU).</li>' +
          '<li><strong>Атаки на гипервизор и слепые зоны East-West:</strong> взлом гипервизора открывает все гостевые машины, а трафик между VM на одном виртуальном коммутаторе часто не виден классическим периметровым файрволам.</li>' +
          '</ul>' +
          '<p><strong>Пять мер защиты виртуальных машин по курсу (17.6.1):</strong> помимо регулярных патчей ОС, необходимы:</p>' +
          '<ol>' +
          '<li><strong>Планирование подсети (subnet placement):</strong> размещать VM в подсети с минимально необходимым доступом наружу.</li>' +
          '<li><strong>Отключение лишних портов и сервисов</strong> для сокращения поверхности атаки.</li>' +
          '<li><strong>Управление учётными записями и политиками:</strong> <strong>отключить встроенные учётки по умолчанию (default accounts)</strong>, внедрить сложные пароли и принцип наименьших привилегий.</li>' +
          '<li><strong>Установка антивируса / antimalware</strong> с регулярным обновлением.</li>' +
          '<li><strong>Установка программного host-based файрвола и IDP/IPS</strong> (меры 4 и 5 можно реализовать в ОС самой VM либо подключить как сервис облачной платформы).</li>' +
          '</ol>',
        table: {
          captionEn: 'Virtualization Threats & the 5 VM Protection Measures',
          captionRu: 'Угрозы виртуализации и 5 мер защиты виртуальных машин',
          headersEn: ['Threat / Measure', 'Course Definition / Exact Action', 'Exam Trap to Avoid'],
          headersRu: ['Угроза / мера', 'Определение курса / точное действие', 'Чего избегать на экзамене'],
          rows: [
            ['VM Sprawl', 'Too many underutilized, unmanaged VMs wasting space & unassigned IPs', 'NOT "fewer resources than allocated"; fix via log/monitor/audit'],
            ['VM Escape', 'VM breaks out and interacts with the host operating system', 'NOT "creates additional nefarious VM instances"'],
            ['VM Protect 1–2', 'Plan subnet placement + disable unneeded ports and services', 'Do NOT pick "Configure RAID"'],
            ['VM Protect 3', 'Deactivate default OS accounts + enforce password policies & least privilege', 'Default accounts are DEACTIVATED, not merely renamed'],
            ['VM Protect 4–5', 'Install antivirus + host-based/software firewall and IDP/IPS', 'NOT "deploy hardware firewall/IPS appliance inside VM"']
          ]
        },
        trap: {
          en: 'Exam traps: (1) VM sprawl = too many underutilized/unmanaged VMs (both a security risk AND wasted money/unassigned public IPs), fixed by the CLIENT via logging, monitoring, and auditing. (2) "Configure RAID", "advanced firewall appliance", and "IPS appliance in the VM" are NOT in the 5 VM measures—look for "host-based/software firewall and IDP/IPS" and "deactivate default accounts".',
          ru: 'Ловушки: (1) VM sprawl — одновременно риск безопасности и лишние траты (включая неназначенные публичные IP); исправляет КЛИЕНТ через логирование, мониторинг и аудит. (2) RAID и аппаратный IPS внутри VM не входят в 5 мер защиты VM — нужны программные host-based firewall/IPS и отключение default-учёток.'
        },
        hook: {
          en: 'VM Sprawl = forgotten leftovers in a dorm fridge (label = log, check = monitor, throw out = audit). VM Escape = prisoner breaks out into the warden’s office. 5 VM Protections = moving into a flat: pick neighborhood (subnet), board windows (ports), change old locks (default accounts), pest control (AV), alarm (host firewall + IPS).',
          ru: 'VM Sprawl — забытые контейнеры в холодильнике общежития: подписывай (log), проверяй (monitor), выкидывай (audit). VM Escape — побег в кабинет начальника тюрьмы. 5 мер защиты VM — заселение в квартиру: район (подсеть), окна (порты), смена старых замков (default-учётки), дезинсекция (антивирус), сигнализация (host firewall + IPS).'
        }
      },
      {
        id: 'm17-5',
        num: '17.5',
        titleEn: 'Shared Responsibility Matrix & All 14 Domains of CSA Security Guidance v4',
        titleRu: 'Матрица разделённой ответственности и все 14 доменов CSA Guidance v4',
        en: '<p>Cloud security relies on the <strong>Shared Responsibility Model</strong>: the <strong>Cloud Service Provider (CSP)</strong> secures the cloud services it delivers ("security <em>of</em> the cloud"), while the <strong>Client</strong> secures everything else ("security <em>in</em> the cloud"). The dividing line shifts across <strong>On-Premises, IaaS, PaaS, and SaaS</strong>, governed by <strong>three invariable rules</strong>:</p>' +
          '<ul>' +
          '<li><strong>Rule 1: Data</strong> is <strong>ALWAYS the Client’s responsibility</strong>—even in SaaS, only the client knows who should access its files or shares a folder publicly.</li>' +
          '<li><strong>Rule 2: Physical Infrastructure</strong> in any cloud model (IaaS, PaaS, SaaS) is <strong>ALWAYS the CSP’s responsibility</strong>.</li>' +
          '<li><strong>Rule 3: Operating System</strong> is <strong>NEVER Shared</strong>—owned by the Client in On-Premises and IaaS, and owned by the CSP in PaaS and SaaS.</li>' +
          '</ul>' +
          '<p>Note two signature transitions: the client retains <strong>exclusive control of Identity Management</strong> in the cloud <em>only</em> in <strong>IaaS</strong> (becomes Shared in PaaS and SaaS), and <strong>Endpoints</strong> remain purely Client-owned in IaaS and PaaS, becoming <strong>Shared</strong> only in <strong>SaaS</strong>.</p>' +
          '<p><strong>CSA Security Guidance v4 (14 Domains):</strong> Founded in 2008, the non-profit <strong>Cloud Security Alliance (CSA)</strong> publishes <em>Security Guidance for Critical Areas of Focus in Cloud Computing</em> (foundation for the CCSK certification). Version 4 defines <strong>14 domains</strong> spanning basics, governance/legal paperwork, management/infrastructure, and operations.</p>',
        ru: '<p>Безопасность облака строится по <strong>модели разделённой ответственности (Shared Responsibility Model)</strong>: <strong>CSP (провайдер)</strong> отвечает за предоставляемые облачные сервисы («безопасность <em>самого</em> облака»), а <strong>клиент</strong> — за всё остальное («безопасность <em>внутри</em> облака»). Граница меняется в моделях <strong>On-Premises, IaaS, PaaS, SaaS</strong> и подчиняется <strong>трём железным правилам</strong>:</p>' +
          '<ul>' +
          '<li><strong>Правило 1: Данные (Data)</strong> — <strong>ВСЕГДА ответственность клиента</strong> (даже в SaaS провайдер не решает, кому вы открыли доступ к документам).</li>' +
          '<li><strong>Правило 2: Физическая инфраструктура</strong> в любом облаке (IaaS, PaaS, SaaS) — <strong>ВСЕГДА на CSP</strong>.</li>' +
          '<li><strong>Правило 3: Операционная система (OS)</strong> — <strong>НИКОГДА не бывает Shared</strong> (клиент в On-Premises и IaaS; провайдер в PaaS и SaaS).</li>' +
          '</ul>' +
          '<p>Важные детали: исключительный контроль клиента над <strong>Identity Management</strong> в облаке сохраняется <em>только</em> в <strong>IaaS</strong> (в PaaS и SaaS — Shared), а <strong>Endpoints</strong> становятся Shared только в <strong>SaaS</strong>.</p>' +
          '<p><strong>14 доменов CSA Security Guidance v4:</strong> некоммерческая организация <strong>Cloud Security Alliance (CSA)</strong>, основанная в 2008 году, выпустила руководство по облачной безопасности (база сертификата CCSK). Курс Cisco опирается на <strong>версию 4</strong>, включающую ровно <strong>14 доменов</strong>.</p>',
        table: {
          captionEn: 'Shared Responsibility Matrix & Complete 14 CSA v4 Domains',
          captionRu: 'Матрица разделённой ответственности и все 14 доменов CSA v4',
          headersEn: ['Layer / CSA Domain #', 'On-Premises / Domain Name', 'IaaS / Focus', 'PaaS / Exam Keyword', 'SaaS / Scope'],
          headersRu: ['Слой / Домен CSA №', 'On-Premises / Название домена', 'IaaS / Суть', 'PaaS / Ключ экзамена', 'SaaS / Область'],
          rows: [
            ['Data', 'Client', 'Client', 'Client (ALWAYS Client)', 'Client (ALWAYS Client)'],
            ['Endpoints', 'Client', 'Client', 'Client', 'Shared'],
            ['Identity Management', 'Client', 'Client (exclusive)', 'Shared', 'Shared'],
            ['Application', 'Client', 'Client', 'Shared', 'CSP'],
            ['Network Control', 'Client', 'Client', 'Shared', 'CSP'],
            ['Operating System', 'Client', 'Client (NEVER Shared)', 'CSP', 'CSP'],
            ['Physical Infrastructure', 'Client', 'CSP (ALWAYS CSP)', 'CSP', 'CSP'],
            ['CSA Domains 1–4', '1. Cloud Concepts & Arch', '2. Governance & ERM', '3. Legal, Contracts & eDiscovery', '4. Compliance & Audit Mgmt'],
            ['CSA Domains 5–8', '5. Info Governance', '6. Management Plane & BC', '7. Security as a Service', '8. Infrastructure Security (foundation)'],
            ['CSA Domains 9–12', '9. Virtualization & Containers', '10. Incident Response', '11. Application Security (PaaS/IaaS)', '12. Data Security & Encryption (risk-based)'],
            ['CSA Domains 13–14', '13. IAM (Identity, Entitlement, Access)', '14. Related Technologies', 'Source: CSA Guidance v4', '14 total domains (CCSK base)']
          ]
        },
        trap: {
          en: 'Exam traps: (1) "Exclusive control of identity management" -> IaaS. (2) "Software development on a public cloud" -> PaaS (client solely owns Data and Endpoints). (3) Source of the 14 domains -> CSA Security Guidance v4 (NOT NIST or ISO). (4) CSA Application Security specifically targets PaaS and IaaS (not SaaS); CSA Infrastructure Security = "foundation for operating securely"; CSA Data Security = "securing the data itself, risk-based".',
          ru: 'Ловушки: (1) «исключительный контроль identity management» -> IaaS; (2) разработка ПО в публичном облаке -> PaaS (данные и endpoints единолично на клиенте); (3) источник 14 доменов — CSA Security Guidance v4 (не NIST и не ISO); (4) домен Application Security нацелен на PaaS и IaaS, а не SaaS.'
        },
        hook: {
          en: 'Shared Responsibility Staircase (bottom-up): IaaS = CSP takes Hardware; PaaS = CSP also takes OS (Net/App/Identity go Shared); SaaS = CSP takes App & Net (Identity & Endpoints stay Shared). Three Nevers: Data never leaves Client; Cloud HW never on Client; OS never Shared. CSA 14 domains in 4 piles: Basics (1), Paperwork (2–5), Mgmt/HW (6–9), Operations (10–14).',
          ru: 'Лестница снизу вверх: в IaaS провайдер забирает железо; в PaaS — ещё и ОС; в SaaS — ещё и сеть с приложением. Три «никогда»: данные всегда клиент, железо облака всегда CSP, ОС никогда не shared. 14 доменов CSA в 4 кучках: Основы (1), Бумаги (2–5), Управление/железо (6–9), Операции (10–14).'
        }
      },
      {
        id: 'm17-6',
        num: '17.6',
        titleEn: 'Top 7 Cloud Threats & Shadow IT (Un-Sanctioned Apps)',
        titleRu: 'Семь главных угроз облаку и теневое ИТ (Shadow IT)',
        en: '<p>Beyond inheriting traditional network threats, cloud workloads are attractive targets because attackers can hijack a tenant on a reputable CSP to <strong>host malware that appears legitimate</strong>, launch <strong>DDoS</strong> attacks, store pirated content, or run spam/phishing campaigns. Cisco and CSA highlight <strong>seven top cloud threats</strong>:</p>' +
          '<ol>' +
          '<li><strong>Data Breaches:</strong> Unauthorized entities obtain protected confidential data (frequently the downstream result of the threats below).</li>' +
          '<li><strong>Cloud Misconfiguration:</strong> A cloud resource is <em>set up incorrectly</em> and left exposed (e.g., public S3 buckets, open firewall/WAF rules).</li>' +
          '<li><strong>Poor Cloud Security Architecture Strategy:</strong> While the client owns private cloud security, public/hybrid/community clouds rely on shared responsibility—vulnerabilities emerge when that architecture is <em>not understood or not correctly implemented</em>.</li>' +
          '<li><strong>Compromised Account Credentials:</strong> Weakly protected accounts or privileges are hijacked. In a public cloud, the <strong>service account</strong> holds the <em>highest privileges</em>—compromising it gives an attacker control over all cloud resources!</li>' +
          '<li><strong>Insider Threat:</strong> Employees, contractors, or partners compromise a cloud service either <em>maliciously or unintentionally</em> (e.g., accidentally uploading customer exports into a public folder).</li>' +
          '<li><strong>Insecure Software UI or API:</strong> Web consoles and APIs used by customers to manage and integrate cloud services are the <em>most exposed points to the internet</em>.</li>' +
          '<li><strong>Limited Cloud Usage Visibility:</strong> Clients lack full visibility into cloud environments, making it harder to separate safe files from malicious ones.</li>' +
          '</ol>' +
          '<p><strong>Shadow IT (Un-Sanctioned Apps):</strong> Employees frequently adopt unauthorized third-party cloud tools (e.g., free PDF converters, personal cloud drives, external mailing apps) on their own. While <strong>un-sanctioned apps improve productivity</strong>, they bypass IT oversight and create severe <strong>security gaps and blind spots</strong>. The recommended remedy is <em>not</em> rigid blind prohibition alone, but <strong>well-defined company security policies</strong> paired with continuous <strong>user education</strong> (plus technical CASB discovery).</p>',
        ru: '<p>Помимо обычных сетевых атак, захваченные облачные ресурсы опасны тем, что злоумышленник может <strong>разместить вредоносное ПО у уважаемого провайдера</strong> (оно выглядит легитимно), запускать <strong>DDoS</strong>, спам и фишинг. Курс выделяет <strong>семь главных угроз облаку</strong>:</p>' +
          '<ol>' +
          '<li><strong>Data Breaches (утечки данных):</strong> конфиденциальные данные попадают к посторонним — частый итог прочих угроз.</li>' +
          '<li><strong>Cloud Misconfiguration:</strong> облачный ресурс <em>настроен неправильно (set up incorrectly)</em> — открытые бакеты, ошибки правил WAF.</li>' +
          '<li><strong>Poor Cloud Security Architecture Strategy:</strong> непонимание или <em>неверная реализация (not correctly implemented)</em> модели разделённой ответственности в публичных, гибридных или отраслевых облаках.</li>' +
          '<li><strong>Compromised Account Credentials:</strong> перехват учётных данных и привилегий. В публичном облаке наивысшие привилегии имеет <strong>service account</strong> — его захват даёт контроль над всеми ресурсами.</li>' +
          '<li><strong>Insider Threat (инсайдерская угроза):</strong> сотрудник, подрядчик или партнёр компрометирует сервис <em>намеренно или случайно</em>.</li>' +
          '<li><strong>Insecure Software UI or API:</strong> интерфейсы и API — <em>самые открытые для интернета точки</em> взаимодействия с облаком.</li>' +
          '<li><strong>Limited Cloud Usage Visibility:</strong> недостаток видимости усложняет отличие безопасных файлов от вредоносных.</li>' +
          '</ol>' +
          '<p><strong>Shadow IT (неразрешённые приложения / un-sanctioned apps):</strong> сотрудники сами используют сторонние облачные сервисы. Это повышает продуктивность, но создаёт <strong>пробелы безопасности и слепые зоны (security gaps and blind spots)</strong>. Решение по курсу: чёткие <strong>политики безопасности компании</strong> и <strong>обучение пользователей</strong>.</p>',
        table: {
          captionEn: 'Top 7 Cloud Threats & Shadow IT Keywords',
          captionRu: 'Семь угроз облаку и ключевые формулировки экзамена',
          headersEn: ['Threat / Concept', 'Exact Course Trigger Phrase', 'Primary Mitigation'],
          headersRu: ['Угроза / понятие', 'Точная фраза курса', 'Основная мера защиты'],
          rows: [
            ['Data Breaches', 'Protected sensitive data accessed by unauthorized entity', 'Encryption, DLP, IAM, least privilege'],
            ['Cloud Misconfiguration', 'Cloud resource is set up incorrectly', 'CSPM, config audits, IaC policy checks'],
            ['Poor Architecture Strategy', 'Shared responsibility misunderstood / not correctly implemented', 'Clear RACI / responsibility governance'],
            ['Compromised Credentials', 'Service account holds highest privilege in public cloud', 'Phishing-resistant MFA, vaulting, key rotation'],
            ['Insider Threat', 'Employee/contractor compromises maliciously OR unintentionally', 'Least privilege, UEBA, audit logs, training'],
            ['Insecure UI / API', 'Most exposed points to the internet', 'API gateway, WAF, scoped OAuth, pentesting'],
            ['Limited Visibility / Shadow IT', 'Un-sanctioned apps boost productivity but create gaps/blind spots', 'Clear company policies + user education + CASB']
          ]
        },
        trap: {
          en: 'Exam traps: (1) Distinguish "set up incorrectly" (Misconfiguration) from "shared responsibility not implemented correctly" (Poor architecture strategy). (2) Highest privilege account in public cloud = service account. (3) Most internet-exposed points = UIs and APIs. (4) Insider threats can be UNINTENTIONAL.',
          ru: 'Ловушки: (1) не путай «ресурс настроен неправильно» (Misconfiguration) и «разделённая ответственность реализована неверно» (Poor architecture strategy); (2) наивысшие привилегии в public cloud у service account; (3) самые открытые точки — UI и API; (4) инсайдер бывает случайным.'
        },
        hook: {
          en: 'Misconfiguration = installed the lock crookedly. Poor architecture = nobody agreed who locks the door. Service account = master key to the whole building. Shadow IT = secret electric kettle in the office—don’t just ban it, set rules and educate.',
          ru: 'Misconfiguration — криво поставил замок. Poor architecture — не договорились, кто запирает дверь. Service account — мастер-ключ от всего здания. Shadow IT — тайный чайник в офисе: нужны правила и обучение, а не слепой запрет.'
        }
      },
      {
        id: 'm17-7',
        num: '17.7',
        titleEn: 'Cloud Network Controls: SDN, NFV, VPC, Security Groups vs. NACLs, Microsegmentation, CASB & IAM',
        titleRu: 'Сетевой контроль в облаке: SDN, NFV, VPC, Security Groups vs NACL, микросегментация, CASB и IAM',
        en: '<p><strong>Why Traditional Controls Fail in the Cloud:</strong> Cloud infrastructure spans two layers: <em>physical and logical resources</em> (CPU, memory, networks, storage owned by the CSP) and <em>virtual infrastructure</em> drawn from resource pools (managed by the cloud user). Traditional hardware controls that tap cables or control physical communication paths fail because the cloud client has <strong>no direct access to the physical network infrastructure</strong>. Replacing hardware appliances with <strong>virtual appliances</strong> (virtual firewalls/IPS) and <strong>software agents</strong> works, but administrators must monitor for <strong>bottlenecks and processor overloading</strong>.</p>' +
          '<p><strong>SDN, NFV &amp; Layered Cloud Networking (Hardware, Infrastructure, Platform, Application):</strong></p>' +
          '<ul>' +
          '<li><strong>SDN (Software-Defined Networking):</strong> Decouples control and data planes to build agile software topologies without hardware limits, creating <strong>SDN firewalls</strong> called <strong>security groups</strong>.</li>' +
          '<li><strong>NFV (Network Functions Virtualization):</strong> Replaces dedicated hardware boxes (routers, firewalls, load balancers) with virtualized network functions (VNFs) running on standard x86 servers.</li>' +
          '<li><strong>VPC (Virtual Private Cloud):</strong> Private subnets logically isolated from the public internet.</li>' +
          '<li><strong>Security Groups vs. Network ACLs (NACLs):</strong> In cloud VPCs, <strong>Security Groups</strong> act as <em>stateful</em> instance/host-level SDN firewalls (allow rules only; return traffic automatically allowed), whereas <strong>NACLs</strong> act as <em>stateless</em> subnet-level packet filters (support explicit allow/deny rules; require explicit inbound &amp; outbound rules for replies).</li>' +
          '<li><strong>Microsegmentation (Hypersegregation):</strong> Uses virtual software topologies to maintain <strong>many small, isolated networks without hardware expense</strong>, delivering <strong>granular control</strong> over East-West traffic and workflows inside the cloud.</li>' +
          '<li><strong>Flow Logs, Built-in Security &amp; VPNs:</strong> <strong>Flow logs</strong> monitor traffic crossing individual network interfaces; <strong>built-in platform security</strong> provides automatic DDoS protection; and VPNs provide remote user access plus <strong>site-to-site VPNs</strong> linking clouds together or connecting a public cloud to an <strong>on-premises data center</strong>.</li>' +
          '</ul>' +
          '<p><strong>CASB &amp; IAM/MFA/OAuth Governance:</strong> A <strong>Cloud Access Security Broker (CASB)</strong> enforces security policies between users and cloud/SaaS providers across four pillars: <strong>Visibility</strong> (Shadow IT discovery), <strong>Compliance</strong> (auditing/PCI/GDPR), <strong>Data Security</strong> (DLP/encryption), and <strong>Threat Protection</strong> (malware/anomalous logins). Robust <strong>IAM</strong> enforces least privilege, phishing-resistant <strong>MFA</strong> (FIDO2/passkeys over SMS), secret-vault storage for service accounts, and strict <strong>OAuth token governance</strong> (minimal scopes, consent review, short lifetimes).</p>',
        ru: '<p><strong>Почему старые меры не работают в облаке:</strong> облачная инфраструктура делится на <em>физические/логические ресурсы</em> (управляет провайдер) и <em>виртуальную инфраструктуру</em> из пулов ресурсов (управляет клиент). Классические аппаратные экраны «в разрыв кабеля» невозможны, поскольку у клиента <strong>нет прямого доступа к физической сети</strong>. Виртуальные устройства (virtual firewalls/IPS) и программные агенты решают эту задачу, но могут вызывать <strong>узкие места (bottlenecks) и перегрузку процессора (processor overloading)</strong>.</p>' +
          '<p><strong>SDN, NFV и четырёхслойная защита (Hardware, Infrastructure, Platform, Application):</strong></p>' +
          '<ul>' +
          '<li><strong>SDN (программно-определяемые сети):</strong> разделяет уровень управления и передачи данных, позволяя изолировать сети программно и создавать <strong>SDN-файрволы — security groups</strong>.</li>' +
          '<li><strong>NFV (виртуализация сетевых функций):</strong> переносит функции маршрутизаторов, балансировщиков и файрволов в программные модули (VNF) на стандартных серверах.</li>' +
          '<li><strong>VPC (Virtual Private Cloud):</strong> частные подсети, логически изолированные от интернета.</li>' +
          '<li><strong>Security Groups против Network ACL (NACL):</strong> <strong>Security Groups</strong> работают как <em>stateful</em> SDN-файрволы на уровне хоста/инстанса (только разрешающие правила, ответы проходят сами), а <strong>NACL</strong> — как <em>stateless</em> фильтры на уровне подсети (поддерживают allow и deny, но требуют отдельных правил для обратного трафика).</li>' +
          '<li><strong>Микросегментация (Microsegmentation / Hypersegregation):</strong> создание <strong>множества мелких программно-изолированных сетей без затрат на железо</strong> для детального контроля (granular control) внутреннего трафика East-West.</li>' +
          '<li><strong>Flow Logs, встроенная защита и VPN:</strong> <strong>flow logs</strong> отслеживают трафик отдельных интерфейсов; встроенная защита платформы гасит DDoS; <strong>site-to-site VPN</strong> соединяет облако с <strong>on-premises дата-центром</strong> или другим облаком.</li>' +
          '</ul>' +
          '<p><strong>CASB и управление IAM/MFA/OAuth:</strong> <strong>CASB (Cloud Access Security Broker)</strong> контролирует доступ к облакам по <strong>четырём опорам</strong>: <strong>Visibility</strong> (обнаружение Shadow IT), <strong>Compliance</strong> (аудит соответствия), <strong>Data Security</strong> (DLP и шифрование) и <strong>Threat Protection</strong> (защита от угроз и аномалий). Зрелый <strong>IAM</strong> требует принципа наименьших привилегий, стойкой <strong>MFA</strong> (FIDO2), защиты сервисных ключей и контроля прав (scopes) <strong>OAuth-токенов</strong>.</p>',
        table: {
          captionEn: 'Cloud Network & Access Security Controls (Security Groups vs. NACLs & CASB)',
          captionRu: 'Сетевые и идентификационные меры защиты в облаке',
          headersEn: ['Control / Mechanism', 'Scope / Statefulness', 'Primary Function in Cloud'],
          headersRu: ['Механизм / контроль', 'Уровень / состояние', 'Назначение в облаке'],
          rows: [
            ['Security Groups (SDN FW)', 'Instance / ENI level · Stateful', 'Allow-only software rules; return traffic permitted automatically'],
            ['Network ACLs (NACLs)', 'Subnet boundary · Stateless', 'Allow & deny rules; requires explicit inbound + outbound rules'],
            ['VPC & Site-to-Site VPN', 'Virtual network perimeter', 'Private isolated subnets + encrypted tunnel to on-premises DC'],
            ['Microsegmentation', 'Workload / micro-perimeter', 'Many small software networks for granular East-West control'],
            ['SDN vs. NFV', 'Control/data separation vs. VNF', 'Programmable network isolation vs. virtualized routers/FWs/LBs'],
            ['CASB (4 Pillars)', 'SaaS / Cloud proxy & API broker', 'Visibility (Shadow IT), Compliance, Data Security (DLP), Threat Protection']
          ]
        },
        trap: {
          en: 'Exam traps: (1) Traditional controls fail in the cloud because there is NO direct access to physical network infrastructure (NOT because virtual appliances, subnets, or layered networks are missing). (2) Virtual firewall/IPS downsides = bottlenecks & processor overloading. (3) Linking public cloud with on-premises DC = site-to-site VPN (NOT remote access). (4) SDN firewalls = security groups.',
          ru: 'Ловушки: (1) старые меры не работают из-за отсутствия прямого доступа к физической сети (неверные варианты — «нет подсетей» или «нет virtual appliances»); (2) минусы виртуальных экранов/IPS — bottlenecks и нагрузка на CPU; (3) связь облака с офисным ЦОД — site-to-site VPN; (4) SDN-файрволы = security groups.'
        },
        hook: {
          en: 'VPC = your private fence inside the cloud hotel. Security Group = stateful bouncer at your room door (remembers guests); NACL = stateless guard at the floor stairs (checks both entering and leaving). Microsegmentation = separate lock on every room. CASB = concierge enforcing 4 rules: Visibility, Compliance, Data, Threats.',
          ru: 'VPC — собственный забор внутри большого облака. Security Group — stateful-охранник у двери сервера; NACL — stateless-пропускник на входе в подсеть. Микросегментация — отдельный замок на каждой комнате. CASB — консьерж с 4 задачами: видимость, соответствие, данные, угрозы.'
        }
      },
      {
        id: 'm17-8',
        num: '17.8',
        titleEn: 'Secure Cloud App Lifecycle, Coding, Input Validation, Checksums & Cookies',
        titleRu: 'Безопасный цикл облачных приложений: среды, код, валидация, checksum и cookies',
        en: '<p><strong>Development Lifecycle Environments (17.4.1):</strong> Cloud apps progress across three environments: (1) <strong>Development</strong> (less restrictive, <em>lower security level</em>; uses <em>version control</em>, isolated developer <em>sandboxes</em> so code is not overwritten, and <em>QA</em> testing where defects are easiest to fix). (2) <strong>Staging</strong> (<em>closely matches production</em> to verify the application runs properly under production security settings). (3) <strong>Production</strong> (live customer environment). <strong>Provisioning</strong> creates <em>or updates</em> software (automatable via self-service portals); <strong>deprovisioning</strong> removes it.</p>' +
          '<p><strong>Secure Coding Techniques (17.4.2):</strong></p>' +
          '<ul>' +
          '<li><strong>Normalization:</strong> Organizes DB data for integrity and converts input strings to their <em>simplest known form</em> with a <em>unique binary representation</em> so encoded/obfuscated attacks are exposed.</li>' +
          '<li><strong>Stored Procedures:</strong> Precompiled SQL statements stored in the database accepting client parameters—faster, less network traffic, primary defense against SQL injection.</li>' +
          '<li><strong>Obfuscation vs. Camouflage:</strong> Both thwart <em>reverse engineering</em>—<strong>obfuscation</strong> hides data with <em>random characters</em>, while <strong>camouflage</strong> replaces sensitive data with <em>realistic fictional data</em>.</li>' +
          '<li><strong>Code Reuse &amp; Third-Party SDKs/Libraries:</strong> Speed development, but a single flaw in a shared library (e.g., <em>Log4Shell</em> 2021) impacts <em>many applications simultaneously</em>.</li>' +
          '</ul>' +
          '<p><strong>Input Validation &amp; Validation Rules (17.4.3–17.4.4):</strong> Malformed input (such as forging newsletter confirmation URLs to flood a DB with fake accounts) is blocked by a <strong>validation rule</strong>, ensuring <strong>completeness, accuracy, and consistency</strong> via five criteria: <strong>Size</strong> (character count), <strong>Format</strong> (e.g., date/email pattern), <strong>Consistency</strong> (city matches country code), <strong>Range</strong> (min–max bounds), and <strong>Check digit</strong> (calculated verification digit). <strong>Worked ISBN-10 Example (<code>158714373</code>):</strong> Multiply digits by descending weights <code>10..2</code>: <code>1×10 + 5×9 + 8×8 + 7×7 + 1×6 + 4×5 + 3×4 + 7×3 + 3×2 = 233</code>. Compute <code>233 mod 11 = 2</code>; subtract from 11: <code>(11 − 2) mod 11 = 9</code> (<code>233 + 9 = 242 = 11 × 22</code>), so check digit = <strong><code>9</code></strong>!</p>' +
          '<p><strong>Integrity, Code Signing &amp; Secure Cookies (17.4.5–17.4.6):</strong> An <strong>integrity check</strong> uses a hash function to take a <strong>snapshot</strong> of data—a <strong>checksum</strong> confirms files were not altered in transit. Additional integrity controls include <strong>version control</strong> (locking a file read-only against simultaneous edits), verified <strong>backups</strong>, and need-to-know <strong>authorization</strong>. <strong>Code signing</strong> digitally signs executables to prove the <em>author’s identity</em> and verify code <em>has not changed since signing</em>. <strong>Secure cookies</strong> store session state for future requests (browser-created per server HTTP response) and must travel <strong>only over HTTPS</strong>.</p>',
        ru: '<p><strong>Среды жизненного цикла ПО (17.4.1):</strong> приложение проходит путь: (1) <strong>Development</strong> (менее строгая, <em>пониженный уровень безопасности</em>; <em>version control</em>, песочницы <em>sandbox</em>, тестирование <em>QA</em>); (2) <strong>Staging</strong> (<em>максимально совпадает с production</em> для проверки с реальными настройками безопасности); (3) <strong>Production</strong> (боевая эксплуатация). <strong>Provisioning</strong> создаёт <em>или обновляет</em> ПО; <strong>deprovisioning</strong> — удаляет.</p>' +
          '<p><strong>Техники безопасного программирования (17.4.2):</strong></p>' +
          '<ul>' +
          '<li><strong>Normalization:</strong> приводит входную строку к <em>простейшей известной форме</em> с <em>уникальным двоичным представлением</em>, чтобы фильтры видели скрытые инъекции.</li>' +
          '<li><strong>Stored Procedures:</strong> группа предкомпилированных SQL-запросов в БД, принимающая параметры (быстрее и защищает от SQL-инъекций).</li>' +
          '<li><strong>Obfuscation и Camouflage:</strong> защита от <em>reverse engineering</em> — <strong>obfuscation</strong> скрывает данные <em>случайными символами</em>, а <strong>camouflage</strong> заменяет секреты <em>реалистичными вымышленными данными</em>.</li>' +
          '<li><strong>Code Reuse и SDK/библиотеки:</strong> ускоряют выпуск кода, но уязвимость в библиотеке (как <em>Log4Shell</em>) поражает <em>множество приложений сразу</em>.</li>' +
          '</ul>' +
          '<p><strong>Валидация ввода и Validation Rules (17.4.3–17.4.4):</strong> защита от malformed data обеспечивается правилами валидации, гарантирующими <strong>полноту, точность и согласованность (completeness, accuracy, consistency)</strong> по 5 критериям: <strong>Size</strong> (длина), <strong>Format</strong> (шаблон), <strong>Consistency</strong> (согласованность полей, например город и страна), <strong>Range</strong> (диапазон), <strong>Check digit</strong> (контрольная цифра). <strong>Расчёт ISBN-10 из курса (<code>158714373</code>):</strong> умножаем цифры на веса <code>10..2</code>: <code>1×10 + 5×9 + 8×8 + 7×7 + 1×6 + 4×5 + 3×4 + 7×3 + 3×2 = 233</code>. Остаток <code>233 mod 11 = 2</code>; до кратного 11 не хватает <code>11 − 2 = 9</code> (<code>233 + 9 = 242 = 11 × 22</code>), контрольная цифра = <strong><code>9</code></strong>.</p>' +
          '<p><strong>Целостность, Code Signing и Secure Cookies (17.4.5–17.4.6):</strong> <strong>Integrity check</strong> делает хеш-снимок данных; <strong>checksum</strong> подтверждает неизменность файла при передаче. Целостность также поддерживают <strong>version control</strong> (запрет одновременной правки), проверяемые <strong>бэкапы</strong> и авторизация need-to-know. <strong>Code signing</strong> цифровой подписью подтверждает <em>автора</em> и <em>неизменность кода</em>. <strong>Secure cookies</strong> хранят данные для будущих запросов и передаются <strong>только по HTTPS</strong>.</p>',
        table: {
          captionEn: 'Cloud Application Security Controls & CYU Disambiguation',
          captionRu: 'Инструменты защиты облачных приложений и разграничение терминов CYU',
          headersEn: ['Control / Stage', 'Course Keyword / Definition', 'Disambiguation Trap'],
          headersRu: ['Контроль / этап', 'Ключевое слово / определение курса', 'Ловушка разграничения'],
          rows: [
            ['Staging', 'Closely matches production; verifies security settings', 'NOT sandbox, development, or testing'],
            ['Normalization', 'Simplest known form / unique binary representation', 'Detects hidden/encoded malicious input'],
            ['Obfuscation vs. Camouflage', 'Random characters vs. realistic fictional data', 'Both deter reverse engineering'],
            ['Validation Rules', 'Completeness, accuracy, consistency within parameters', '5 criteria: Size, Format, Consistency, Range, Check digit'],
            ['Integrity Checks / Checksum', 'Snapshot confirming file/data consistency in transit', 'NOT asymmetric encryption or secure cookies'],
            ['Code Signing', 'Digitally proves author identity & unchanged executable', 'Applies to software code, not transfer snapshot'],
            ['Secure Cookies', 'Stores data for future requests; HTTPS only', 'Browser creates cookie per server instruction']
          ]
        },
        trap: {
          en: 'Exam traps: (1) "Consistency" appears twice in CYU 17.4.7: "snapshot" consistency -> Integrity checks; "predefined parameters" consistency -> Validation rules. (2) "Unchanged" appears twice: data snapshot -> Integrity checks; digitally signed software -> Code signing. (3) ISBN-10 uses weights 10 down to 2 mod 11 (NOT mod 10).',
          ru: 'Ловушки: (1) слово «consistency» в CYU 17.4.7 встречается дважды: через «снимок» (snapshot) -> Integrity checks, через «заданные рамки» (parameters) -> Validation rules; (2) «неизменность» для файла при передаче -> checksum/integrity, для подписи ПО -> Code signing; (3) в ISBN-10 веса от 10 до 2 по модулю 11.'
        },
        hook: {
          en: 'Theater stages: Dev = street-clothes rehearsal; Staging = full dress rehearsal; Prod = opening night. 5 Validation checks: S-F-C-R-C (Size, Format, Consistency, Range, Check digit). Checksum = count cash before & after bank trip; Code signing = manufacturer tamper seal; Secure cookie = cloakroom ticket in a sealed HTTPS envelope.',
          ru: 'Театр: Dev — репетиция в зале; Staging — генеральная репетиция в костюмах; Prod — премьера. 5 проверок: Размер, Формат, Согласие, Диапазон, Контроль. Checksum — пересчёт денег до и после поездки; Code signing — заводская пломба; Secure cookie — номерок в закрытом конверте HTTPS.'
        }
      },
      {
        id: 'm17-9',
        num: '17.9',
        titleEn: 'Three States of Data, Cloud Cryptography, Hashing & eCommerce Cloud Lab',
        titleRu: 'Три состояния данных, криптография в облаке, хеширование и кейс-лабораторная',
        en: '<p>Customer cloud data must be secured in <strong>three states</strong> (with <strong>data in transit</strong> being especially critical in cloud environments):</p>' +
          '<ul>' +
          '<li><strong>Data at Rest:</strong> Stored data not currently accessed by any user or process (hard drives, servers, cloud object/block storage, backups). Everything not in transit or in process is at rest.</li>' +
          '<li><strong>Data in Transit:</strong> Data actively moving—across the internet, between networks, between LAN devices, and even <strong>along a server motherboard’s bus between the CPU and hard drive</strong>!</li>' +
          '<li><strong>Data in Process (at process):</strong> Data during <strong>initial input, modification, computation, or output</strong> (e.g., typing a card number, calculating totals, printing a receipt).</li>' +
          '</ul>' +
          '<p><strong>Encryption vs. Hashing (17.5.2–17.5.3):</strong></p>' +
          '<ul>' +
          '<li><strong>Symmetric Encryption (<em>Private Key Encryption</em>):</strong> Uses one <strong>pre-shared key</strong> to convert readable <em>plaintext</em> into unreadable <em>ciphertext</em> and back (two-way). Course example: <strong>AES</strong> (fixed <strong>128-bit block size</strong>; key sizes <strong>128, 192, or 256 bits</strong>; approved by the U.S. government for classified data).</li>' +
          '<li><strong>Asymmetric Encryption (<em>Public Key Encryption</em>):</strong> Uses a key pair—one key encrypts, a different key decrypts. Course list: <strong>RSA</strong> (Rivest-Shamir-Adleman), <strong>Diffie-Hellman</strong>, <strong>ElGamal</strong>, and <strong>ECC</strong> (Elliptic Curve Cryptography).</li>' +
          '<li><strong>Cryptographic Hashing:</strong> Ensures <strong>integrity</strong> (and password authentication) by producing a fixed-length <em>message digest</em>. Four properties: (1) input of <em>any length</em>, (2) <em>fixed-length output</em>, (3) <em>one-way</em> (irreversible), and (4) two different inputs <em>almost never</em> produce the same hash. Course families: <strong>SHA</strong> (developed by <strong>NIST</strong> in SHS; course dates SHA-1 to <strong>1994</strong>), <strong>SHA-2</strong> (<code>SHA-224, SHA-256, SHA-384, SHA-512</code>—the last three are <em>next-generation</em>), and legacy <strong>MD5</strong> (no longer secure).</li>' +
          '</ul>' +
          '<p><strong>Cloud eCommerce Lab Summary (17.4.8):</strong> A global clothing/decor startup selects <strong>Public cloud + SaaS</strong> (worldwide scale, low start-up cost, standard eCommerce features). Under SaaS shared responsibility, <strong>Data stays with the startup</strong> (Identity &amp; Endpoints shared); defenses include a formal security policy, IAM with least privilege + MFA, virtual firewall/IPS, encryption at rest &amp; in transit, code signing, and HTTPS-only cookies.</p>',
        ru: '<p>Облачные данные защищают в <strong>трёх состояниях</strong> (для облака особенно критична защита <strong>data in transit</strong>):</p>' +
          '<ul>' +
          '<li><strong>Data at Rest (хранение):</strong> данные на диске или в облачном хранилище, к которым сейчас не обращается пользователь или процесс (включая бэкапы).</li>' +
          '<li><strong>Data in Transit (передача):</strong> данные в движении — в интернете, между сетями, внутри сети и даже <strong>по шине материнской платы сервера между CPU и жёстким диском</strong>!</li>' +
          '<li><strong>Data in Process (обработка):</strong> данные в момент <strong>ввода, изменения, вычисления или вывода</strong> (ввод карты, расчёт, печать чека).</li>' +
          '</ul>' +
          '<p><strong>Шифрование и хеширование (17.5.2–17.5.3):</strong></p>' +
          '<ul>' +
          '<li><strong>Симметричное шифрование (<em>Private Key Encryption</em>):</strong> один общий <strong>pre-shared key</strong> шифрует <em>plaintext</em> в <em>ciphertext</em> и расшифровывает обратно. В курсе: <strong>AES</strong> (фиксированный блок <strong>128 бит</strong>, ключи <strong>128, 192 или 256 бит</strong>; применяется правительством США для секретных данных).</li>' +
          '<li><strong>Асимметричное шифрование (<em>Public Key Encryption</em>):</strong> пара разных ключей — один шифрует, другой расшифровывает. Список курса: <strong>RSA, Diffie-Hellman, ElGamal, ECC</strong>.</li>' +
          '<li><strong>Хеширование:</strong> обеспечивает <strong>целостность</strong> и хранение паролей. 4 свойства: (1) вход <em>любой длины</em>, (2) <em>фиксированный выход</em> (message digest), (3) <em>односторонность</em>, (4) разные входы <em>почти никогда</em> не дают одинаковый хеш. Алгоритмы: <strong>SHA</strong> (разработан <strong>NIST</strong>; SHA-1 в курсе датирован <strong>1994</strong> г.), <strong>SHA-2</strong> (<code>SHA-224, SHA-256, SHA-384, SHA-512</code> — последние три <em>next-generation</em>) и <strong>MD5</strong> (больше не безопасен).</li>' +
          '</ul>' +
          '<p><strong>Итог лабораторной работы для интернет-магазина (17.4.8):</strong> глобальный стартап выбирает <strong>Public cloud + SaaS</strong>, но <em>не может полностью переложить безопасность на провайдера</em>: данные остаются на клиенте, а к мерам защиты относят IAM с MFA, виртуальные файрволы/IPS, шифрование at rest и in transit, подписи и HTTPS-cookies.</p>',
        table: {
          captionEn: 'Data States & Cryptographic Algorithm Classification Ladder',
          captionRu: 'Состояния данных и таблица классификации алгоритмов',
          headersEn: ['Category', 'Items / Course Details', 'Critical Exam Trap'],
          headersRu: ['Категория', 'Элементы / детали курса', 'Критическая ловушка экзамена'],
          rows: [
            ['Data at Rest', 'Hard drive, cloud storage, backups', 'Everything not in transit or in process'],
            ['Data in Transit', 'Internet, LAN, CPU <-> hard drive motherboard bus', 'CPU <-> disk over motherboard bus is IN TRANSIT!'],
            ['Data in Process', 'Input, modification, computation, output', 'Called "data at process" in CYU 17.5.4'],
            ['Symmetric (Private Key)', 'AES (128-bit block; 128/192/256-bit key)', '"Private key encryption" = symmetric; block is ALWAYS 128 bits'],
            ['Asymmetric (Public Key)', 'RSA, Diffie-Hellman, ElGamal, ECC', 'Key pair; NOT hashes'],
            ['Cryptographic Hash', 'MD5, SHA-1 (1994), SHA-2 (224/256/384/512)', 'Fixed OUTPUT; "almost never" collide; RC4 is a stream cipher, NOT hash']
          ]
        },
        trap: {
          en: 'Exam traps: (1) Data moving between CPU and hard drive = IN TRANSIT. (2) AES block size is ALWAYS 128 bits; 128/192/256 are key sizes. (3) "Private key encryption" = Symmetric. (4) Fixed OUTPUT (not input), "almost never" same hash (not "never"), SHA-224 is SHA-2 but not "next-generation", and RC4 is a stream cipher (NOT a hash).',
          ru: 'Ловушки: (1) передача между CPU и жёстким диском = IN TRANSIT; (2) блок AES всегда 128 бит; (3) «Private key encryption» = симметричное шифрование; (4) у хеша фиксирован ВЫХОД, коллизия «почти никогда» (almost never), SHA-224 не входит в next-gen, а RC4 — потоковый шифр, не хеш.'
        },
        hook: {
          en: 'Money: At rest = in the vault; In transit = in the armored van (even driving between rooms inside the bank = motherboard bus); In process = counted by the cashier. Encryption = door with a key (two-way); Hash = meat grinder (any chunk in -> fixed portion out, one-way). AES = "A for Alone" (one key).',
          ru: 'Деньги: At rest — в сейфе; In transit — в инкассаторской машине (даже по коридору банка = шина платы); In process — считает кассир. Шифрование — дверь с ключом (туда и обратно), хеш — мясорубка (только в одну сторону). AES — «A = Alone» (один ключ).'
        }
      },
      {
        id: 'm17-10',
        num: '17.10',
        titleEn: 'KBTU Lectures (L04, L07, L09): Real Cloud Breaches, Hotel Principle & Key Lifecycle',
        titleRu: 'Лекции КБТУ (L04, L07, L09): реальные взломы облаков, принцип отеля и жизненный цикл ключей',
        en: '<p>KBTU Lectures <strong>L04</strong> (Wireless &amp; Cloud Incidents), <strong>L07</strong> (Database Incidents), and <strong>L09</strong> (Applied Cryptography) reinforce Module 17 with five landmark cloud breaches and cryptographic key-governance principles:</p>' +
          '<ul>' +
          '<li><strong>Capital One (2019 — L04):</strong> A misconfigured <strong>AWS Web Application Firewall (WAF)</strong> combined with Server-Side Request Forgery (SSRF) let the attacker query the EC2 instance metadata service, steal over-privileged IAM role credentials, and exfiltrate ~100M+ customer records from S3. Classic <em>Cloud Misconfiguration</em> + excessive IAM privileges under the client’s Shared Responsibility.</li>' +
          '<li><strong>Snowflake (2024 — L04 &amp; L07):</strong> Attackers used credentials harvested by infostealers to compromise ~165+ enterprise cloud data-warehouse tenants (including Ticketmaster, Santander, AT&amp;T) where <strong>MFA was not enforced</strong> on customer accounts. Proves that even a hardened cloud platform cannot protect customer data when client-side IAM/MFA is neglected.</li>' +
          '<li><strong>Salesforce OAuth Token Breach (2025 — L04):</strong> Threat actors compromised third-party SaaS integrations and abused valid <strong>OAuth tokens</strong> across <strong>700+ companies</strong>, reading CRM data via APIs while completely bypassing password logins and MFA prompts—underscoring OAuth scope minimization, CASB monitoring, and token revocation.</li>' +
          '<li><strong>Oracle E-Business Suite / Cloud Breach (2025 — L04):</strong> Exploitation of exposed enterprise cloud/EBS web interfaces and APIs led to widespread extortion and data theft, illustrating <em>Insecure Software UI/API</em> risks.</li>' +
          '<li><strong>Microsoft Signing Key Breach (2023 — L09):</strong> Threat actor Storm-0558 obtained an inactive <strong>MSA consumer signing key</strong> (via a crash dump and scope-validation error) and forged authentication tokens to access enterprise/government Exchange Online mailboxes.</li>' +
          '</ul>' +
          '<p><strong>Hotel Principle &amp; 5-Stage Key Lifecycle (L09):</strong> To prevent catastrophic key breaches like Microsoft 2023, Lecture 9 teaches the <strong>Hotel Principle</strong>: keep a heavily protected <strong>Master Key</strong> (like the hotel manager’s master key in an HSM) separate from short-lived, strictly scoped <strong>Working Keys</strong> (room keys that open only one door for a limited stay—so a compromised consumer key can never unlock enterprise rooms). Every key follows the <strong>5-stage Key Lifecycle</strong>: <strong>1. Create → 2. Store → 3. Change (Rotate) → 4. Revoke → 5. Destroy</strong>.</p>',
        ru: '<p>Лекции КБТУ <strong>L04</strong> (инциденты в облачных приложениях), <strong>L07</strong> (инциденты БД) и <strong>L09</strong> (прикладная криптография) связывают Модуль 17 с пятью крупнейшими реальными инцидентами и правилами управления ключами:</p>' +
          '<ul>' +
          '<li><strong>Capital One (2019 — L04):</strong> ошибка настройки <strong>AWS WAF</strong> в связке с SSRF позволила получить временные ключи избыточно привилегированной IAM-роли через метаданные EC2 и выгрузить из S3 данные ~100 млн клиентов. Классическая <em>Cloud Misconfiguration</em> на стороне клиента.</li>' +
          '<li><strong>Snowflake (2024 — L04 и L07):</strong> злоумышленники вошли в облачные хранилища данных ~165+ компаний по паролям из инфостилеров, так как на аккаунтах клиентов <strong>не была включена MFA</strong>. Урок: клиент отвечает за IAM и MFA даже в управляемом облаке.</li>' +
          '<li><strong>Salesforce OAuth (2025 — L04):</strong> компрометация сторонних <strong>OAuth-токенов</strong> затронула <strong>более 700 компаний</strong> — атакующие читали данные CRM через API в обход паролей и MFA. Требует минимальных OAuth-прав (scopes), аудита подключённых приложений и CASB.</li>' +
          '<li><strong>Oracle E-Business Suite (2025 — L04):</strong> эксплуатация открытых корпоративных веб-интерфейсов и API привела к массовой утечке и вымогательству (угроза <em>Insecure Software UI/API</em>).</li>' +
          '<li><strong>Microsoft Signing Key Breach (2023 — L09):</strong> группировка Storm-0558 получила неактивный <strong>ключ подписи (MSA signing key)</strong> из дампа сбоя и из-за ошибки проверки области действия подделала токены доступа к почте Exchange Online.</li>' +
          '</ul>' +
          '<p><strong>«Принцип отеля» и жизненный цикл ключей (L09):</strong> для предотвращения атак вроде взлома Microsoft 2023 применяют <strong>принцип отеля (Hotel Principle)</strong>: защищённый <strong>мастер-ключ</strong> хранится изолированно (в HSM), а для операций выдаются временные, строго ограниченные <strong>рабочие ключи</strong> (как ключ от одного номера на время проживания — потребительский ключ не должен открывать корпоративные почтовые ящики). Управление ключами проходит <strong>5 этапов жизненного цикла</strong>: <strong>1. Создание (Create) → 2. Хранение (Store) → 3. Смена/ротация (Change) → 4. Отзыв (Revoke) → 5. Уничтожение (Destroy)</strong>.</p>',
        table: {
          captionEn: 'KBTU L04/L07/L09 Cloud Breaches & Key-Governance Matrix',
          captionRu: 'Матрица облачных инцидентов L04/L07/L09 и жизненного цикла ключей',
          headersEn: ['Case / Principle (Lecture)', 'Technical Root Cause / Mechanism', 'M17 Concept & Defensive Lesson'],
          headersRu: ['Кейс / принцип (Лекция)', 'Техническая причина / механизм', 'Связь с M17 и урок защиты'],
          rows: [
            ['Capital One (2019, L04)', 'Misconfigured AWS WAF + SSRF + EC2 IMDS IAM role', 'Cloud Misconfiguration + IAM least privilege + IMDSv2'],
            ['Snowflake (2024, L04/L07)', 'Infostealer passwords used where MFA was not enforced', 'Compromised Credentials + Client Shared Responsibility (MFA)'],
            ['Salesforce OAuth (2025, L04)', 'Stolen/abused 3rd-party OAuth tokens (700+ firms)', 'Insecure API + Token Scope Minimization + CASB'],
            ['Oracle EBS (2025, L04)', 'Exposed/unpatched enterprise UI & APIs exploited', 'Insecure Software UI or API + Timely Patching'],
            ['Microsoft Key Breach (2023, L09)', 'Leaked MSA consumer signing key forged Exchange tokens', 'Hotel Principle + Key Scoping + HSM Isolation'],
            ['5-Stage Key Lifecycle (L09)', 'Create -> Store -> Change -> Revoke -> Destroy', 'Prevents stale/inactive keys from surviving in crash dumps']
          ]
        },
        trap: {
          en: 'Exam traps: (1) Match each case cleanly: Capital One (2019) = AWS WAF misconfig; Snowflake (2024) = no MFA; Salesforce (2025) = OAuth tokens (700+ firms); Oracle EBS (2025) = exposed enterprise UI/API; Microsoft (2023) = MSA signing key forging tokens. (2) Hotel Principle = Master Key vs. scoped Working Keys.',
          ru: 'Ловушки: (1) точно сопоставляй кейсы: Capital One (2019) — ошибка AWS WAF; Snowflake (2024) — отсутствие MFA; Salesforce (2025) — OAuth-токены (700+ компаний); Oracle EBS (2025) — уязвимые UI/API; Microsoft (2023) — ключ подписи MSA; (2) Принцип отеля — мастер-ключ против ограниченных рабочих ключей.'
        },
        hook: {
          en: 'Hotel Principle: the hotel master key stays locked in the vault (HSM), while guests get temporary room cards (Working Keys) valid only for Room 304 until checkout—if lost, they can’t open the presidential suite! 5 Key Stages: "Cool Cats Stay Real Cool" -> Create, Store, Change, Revoke, Destroy.',
          ru: 'Принцип отеля: мастер-ключ заперт в сейфе (HSM), а гость получает временную карту только от номера 304 до выезда — украденная карта от эконом-класса не откроет президентский люкс! 5 этапов ключа: Создание → Хранение → Смена → Отзыв → Уничтожение.'
        }
      }
    ],
    quiz: [
      {
        qEn: 'Compare SaaS, PaaS, and IaaS (XaaS) and explain the three invariable rules of the Shared Responsibility Matrix.',
        qRu: 'Сравни SaaS, PaaS и IaaS (XaaS) и сформулируй три железных правила матрицы разделённой ответственности.',
        aEn: 'SaaS delivers application software and databases; PaaS delivers development tools and services; IaaS delivers virtualized computing resources (hardware, servers, storage). Three invariable rules: (1) Data is ALWAYS the client’s responsibility (even in SaaS), (2) Cloud physical infrastructure is ALWAYS the CSP’s responsibility, and (3) the Operating System is NEVER shared (Client in IaaS; CSP in PaaS/SaaS).',
        aRu: 'SaaS даёт готовое прикладное ПО и базы данных; PaaS — инструменты разработки; IaaS — виртуальные серверы, сеть и хранилище. Три правила: (1) данные ВСЕГДА на клиенте (даже в SaaS), (2) физическая инфраструктура облака ВСЕГДА на провайдере, (3) ОС НИКОГДА не бывает shared (в IaaS — клиент, в PaaS/SaaS — CSP).'
      },
      {
        qEn: 'How do Type 1 and Type II hypervisors differ from containers, and what are VM sprawl vs. VM escape?',
        qRu: 'Чем гипервизоры Type 1 и Type II отличаются от контейнеров и в чём разница между VM sprawl и VM escape?',
        aEn: 'Type 1 (hardware virtualization, e.g., ESXi/Hyper-V) runs guest OSs directly on hardware; Type II (hosted virtualization, e.g., VirtualBox) is an application on the host machine. VMs each have a full guest OS that must be patched; containers (Docker/Kubernetes) have no guest OS and share one underlying host OS kernel (lighter, but elevated container privileges threaten the base OS). VM sprawl is too many underutilized/unmanaged VMs (fixed by log, monitor, audit); VM escape is when a VM breaks out to interact with the host OS.',
        aRu: 'Type 1 (ESXi/Hyper-V) работает прямо на железе; Type II (VirtualBox) — приложение на хост-ОС. У VM своя гостевая ОС (нужно патчить); контейнеры (Docker/Kubernetes) делят общее ядро хост-ОС (легче, но повышенные привилегии угрожают базовой ОС). VM sprawl — избыток забытых недогруженных VM (лечится log, monitor, audit); VM escape — побег VM к ОС хоста.'
      },
      {
        qEn: 'Why do traditional physical security controls fail in the cloud, and how do Security Groups, NACLs, VPCs, Microsegmentation, and CASB replace them?',
        qRu: 'Почему традиционные аппаратные меры защиты не работают в облаке и какую роль выполняют Security Groups, NACL, VPC, микросегментация и CASB?',
        aEn: 'Traditional controls fail because the client has no direct access to the physical network infrastructure (virtual appliances can also cause bottlenecks and CPU overload). Software replacements include VPCs (isolated private subnets), Security Groups (stateful SDN host firewalls), NACLs (stateless subnet ACLs), Microsegmentation/hypersegregation (many small software-isolated networks for granular control), Site-to-Site VPNs (cloud <-> on-prem), and CASB (4 pillars: Visibility, Compliance, Data Security, Threat Protection).',
        aRu: 'Старые меры не работают из-за отсутствия прямого доступа к физической сети (а виртуальные устройства могут создавать bottlenecks и перегрузку CPU). Их заменяют VPC (изолированные частные подсети), Security Groups (stateful SDN-файрволы), NACL (stateless-фильтры подсетей), микросегментация (множество мелких изолированных сетей), Site-to-Site VPN (связь с офисным ЦОД) и CASB (видимость, соответствие, защита данных, защита от угроз).'
      },
      {
        qEn: 'Distinguish Cloud Misconfiguration from Poor Cloud Security Architecture Strategy, and explain the highest-privilege account and Shadow IT.',
        qRu: 'Чем Cloud Misconfiguration отличается от Poor Cloud Security Architecture Strategy, какая учётка наиболее опасна в public cloud и как лечат Shadow IT?',
        aEn: 'Cloud misconfiguration means a resource is set up incorrectly (e.g., open bucket/WAF). Poor cloud security architecture strategy means shared responsibility is misunderstood or not implemented correctly. The highest-privilege account in a public cloud is the service account. Shadow IT (un-sanctioned apps) boosts productivity but creates gaps and blind spots—managed via clear security policies and user education.',
        aRu: 'Misconfiguration — ошибка настройки ресурса (открытый бакет/WAF). Poor architecture strategy — непонимание или неверная реализация разделённой ответственности. Наивысшие привилегии в public cloud у service account. Shadow IT (неразрешённые приложения) повышает продуктивность, но создаёт слепые зоны — лечится политиками компании и обучением пользователей.'
      },
      {
        qEn: 'Explain the role of Staging, Normalization, Obfuscation vs. Camouflage, Checksums, Code Signing, and Secure Cookies, and calculate the ISBN-10 check digit for 158714373.',
        qRu: 'Объясни роль Staging, Normalization, Obfuscation против Camouflage, Checksum, Code Signing и Secure Cookies, а также рассчитай контрольную цифру ISBN-10 для 158714373.',
        aEn: 'Staging closely matches production to verify security settings. Normalization converts input to its simplest known form with a unique binary representation. Against reverse engineering, obfuscation uses random characters while camouflage uses realistic fake data. Checksum takes a hash snapshot to verify transfer integrity; code signing proves author identity and unchanged code; secure cookies work only over HTTPS. For 158714373: weights 10..2 sum = 10+45+64+49+6+20+12+21+6 = 233; 233 mod 11 = 2; (11-2) mod 11 = 9 (233+9=242 = 11x22).',
        aRu: 'Staging — копия production для проверки настроек безопасности. Normalization приводит ввод к простейшей форме с уникальным двоичным представлением. От reverse engineering: obfuscation — случайные символы, camouflage — реалистичные вымышленные данные. Checksum проверяет целостность при передаче; code signing подтверждает автора и неизменность кода; secure cookies работают только по HTTPS. Для 158714373: сумма с весами 10..2 = 233; 233 mod 11 = 2; до кратного 11 нужно добавить 9 (242 = 11x22).'
      },
      {
        qEn: 'Classify AES, RSA, ECC, Diffie-Hellman, ElGamal, SHA-256, MD5, and RC4, and identify the data state when moving between a server’s CPU and hard drive.',
        qRu: 'Классифицируй AES, RSA, ECC, Diffie-Hellman, ElGamal, SHA-256, MD5 и RC4, а также определи состояние данных при передаче между CPU и жёстким диском сервера.',
        aEn: 'Symmetric (private key): AES (128-bit block; 128/192/256-bit key). Asymmetric (public key): RSA, ECC, Diffie-Hellman, ElGamal. Hashing (one-way): SHA-256 (next-gen SHA-2) and MD5 (insecure). RC4 is a symmetric stream cipher (NOT a hash). Data traveling along a server motherboard’s bus between CPU and hard drive is Data in Transit!',
        aRu: 'Симметричное: AES (блок 128 бит, ключ 128/192/256 бит). Асимметричное: RSA, ECC, Diffie-Hellman, ElGamal. Хеши: SHA-256 (SHA-2) и MD5 (небезопасен). RC4 — потоковый шифр, не хеш. Данные на шине материнской платы между CPU и диском находятся в состоянии Data in Transit!'
      },
      {
        qEn: 'How do the Capital One (2019), Snowflake (2024), Salesforce OAuth (2025), and Microsoft Signing Key (2023) breaches map to Module 17 and KBTU Lectures L04/L07/L09?',
        qRu: 'Как инциденты Capital One (2019), Snowflake (2024), Salesforce OAuth (2025) и Microsoft (2023) связаны с Модулем 17 и лекциями КБТУ L04/L07/L09?',
        aEn: 'Capital One (L04): AWS WAF misconfiguration + SSRF exposed IAM metadata credentials (~100M records). Snowflake (L04/L07): infostealer credentials exploited accounts lacking client-enforced MFA. Salesforce (L04): compromised 3rd-party OAuth tokens bypassed passwords/MFA across 700+ companies. Microsoft (L09): leaked consumer MSA signing key forged Exchange Online tokens—prevented by the Hotel Principle (Master Key vs. scoped Working Keys) and the 5-stage Key Lifecycle (Create -> Store -> Change -> Revoke -> Destroy).',
        aRu: 'Capital One (L04): ошибка AWS WAF + SSRF открыли IAM-учётку в метаданных EC2 (~100 млн записей). Snowflake (L04/L07): украденные инфостилерами пароли без обязательной MFA у клиентов. Salesforce (L04): скомпрометированные сторонние OAuth-токены в обход паролей и MFA у 700+ компаний. Microsoft (L09): утечка неактивного ключа подписи MSA позволила подделать токены Exchange Online — защита строится на «принципе отеля» (мастер-ключ vs ограниченные рабочие ключи) и 5 этапах жизненного цикла ключа (Create -> Store -> Change -> Revoke -> Destroy).'
      }
    ]
  });
})();
