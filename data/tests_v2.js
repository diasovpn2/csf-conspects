(function () {
  'use strict';
  window.CSF_TESTS = window.CSF_TESTS || [];
  window.CSF_TESTS.push({
    id: 'v2',
    code: 'V2',
    titleEn: 'Variant 2 — ACLs, Firewalls, Cloud & Cryptography',
    titleRu: 'Вариант 2 — ACL, межсетевые экраны, облако и криптография',
    descEn: '50 fresh exam-style questions covering M14–M19 (ACLs, Stateful/ZPF Firewalls, Cloud Security, Applied Cryptography, and Network Monitoring Protocols) plus Lectures L04, L08, and L09.',
    descRu: '50 новых экзаменационных вопросов по модулям M14–M19 (ACL, межсетевые экраны и ZPF, облачная безопасность, криптография и протоколы мониторинга) и лекциям L04, L08, L09.',
    sections: ['All', 'M14–M16 ACL & FW', 'M17 Cloud', 'M18–M19 Crypto & Protocols'],
    questions: [
      {
        num: 1,
        section: 'M14–M16 ACL & FW',
        topicRef: 'm14',
        qEn: 'Where should an extended IPv4 ACL (numbered 100–199) normally be placed, and for what primary reason?',
        qRu: 'Где обычно следует размещать расширенный список контроля доступа IPv4 (100–199) и по какой основной причине?',
        options: [
          'Closest to the destination so it only evaluates packets after routing completes',
          'On VTY lines only so it filters management traffic without affecting data forwarding',
          'Closest to the source so unwanted traffic is dropped before wasting network bandwidth',
          'On every intermediate transit link to encrypt packets across each router hop'
        ],
        optionsRu: [
          'Ближе к получателю, чтобы оценивать пакеты только после завершения маршрутизации',
          'Только на линиях VTY, чтобы фильтровать трафик управления без влияния на передачу данных',
          'Ближе к источнику, чтобы нежелательный трафик отбрасывался до расходования полосы пропускания',
          'На каждом промежуточном транзитном канале для шифрования пакетов на каждом переходе'
        ],
        answer: 2,
        expEn: 'Extended ACLs match source, destination, protocol, and ports, so placing them close to the source drops prohibited traffic early without consuming transit bandwidth.',
        expRu: 'Расширенные ACL проверяют источник, получателя, протокол и порты, поэтому их размещают ближе к источнику, чтобы отбрасывать лишний трафик до загрузки транзитных каналов.'
      },
      {
        num: 2,
        section: 'M14–M16 ACL & FW',
        topicRef: 'm14',
        qEn: 'Why is a standard IPv4 ACL (numbered 1–99) recommended to be placed as close to the destination as possible?',
        qRu: 'Почему стандартный IPv4 ACL (1–99) рекомендуется размещать как можно ближе к получателю?',
        options: [
          'It filters solely on the source IPv4 address, so placing it near the source would block access to other valid destinations',
          'It cannot inspect IPv4 headers unless NAT has already translated the destination address',
          'It evaluates Layer 7 application payloads and requires high router CPU near the core',
          'It automatically encrypts traffic between the source subnet and the first-hop gateway'
        ],
        optionsRu: [
          'Он фильтрует только по IPv4-адресу источника, поэтому размещение у источника заблокирует доступ к другим допустимым узлам',
          'Он не может проверять заголовки IPv4 до тех пор, пока NAT не преобразует адрес получателя',
          'Он анализирует полезную нагрузку уровня 7 и требует высокой нагрузки на процессор ближе к ядру сети',
          'Он автоматически шифрует трафик между подсетью источника и шлюзом первого перехода'
        ],
        answer: 0,
        expEn: 'Because standard ACLs only check the source IPv4 address, placing one near the source denies traffic to all destinations rather than just the intended target.',
        expRu: 'Поскольку стандартный ACL проверяет только IPv4-адрес источника, его установка у источника заблокирует трафик ко всем получателям, а не только к целевому.'
      },
      {
        num: 3,
        section: 'M14–M16 ACL & FW',
        topicRef: 'm14',
        qEn: 'An administrator configures an ACL containing only two explicit "permit" entries and applies it inbound on a router interface. What happens to packets that do not match either entry?',
        qRu: 'Администратор создаёт ACL только с двумя явными правилами «permit» и применяет его на вход интерфейса маршрутизатора. Что произойдёт с пакетами, не совпавшими ни с одним правилом?',
        options: [
          'They are forwarded with reduced priority because no deny rule was configured',
          'They are queued for stateful inspection until a session timeout expires',
          'They bypass the ACL and trigger a syslog warning to the administrator',
          'They are silently dropped by the implicit "deny any" rule at the end of the ACL'
        ],
        optionsRu: [
          'Они пересылаются с пониженным приоритетом, так как правило deny не задано',
          'Они ставятся в очередь на проверку состояния до истечения тайм-аута сессии',
          'Они обходят ACL и вызывают отправку предупреждения syslog администратору',
          'Они отбрасываются неявным правилом «deny any» в конце списка ACL'
        ],
        answer: 3,
        expEn: 'Every Cisco ACL ends with an invisible implicit "deny any" statement; any packet failing to match an explicit ACE is dropped.',
        expRu: 'Каждый список ACL в конце содержит невидимое правило «deny any», поэтому любой пакет, не совпавший с явными строками, отбрасывается.'
      },
      {
        num: 4,
        section: 'M14–M16 ACL & FW',
        topicRef: 'm14',
        qEn: 'Which wildcard mask matches the entire IPv4 subnet 172.16.32.0/21 in an ACL statement?',
        qRu: 'Какая обратная маска (wildcard mask) соответствует всей подсети IPv4 172.16.32.0/21 в правиле ACL?',
        options: [
          '0.0.15.255',
          '0.0.7.255',
          '0.0.3.255',
          '0.0.31.255'
        ],
        optionsRu: [
          '0.0.15.255',
          '0.0.7.255',
          '0.0.3.255',
          '0.0.31.255'
        ],
        answer: 1,
        expEn: 'A /21 prefix corresponds to subnet mask 255.255.248.0; subtracting from 255.255.255.255 yields wildcard mask 0.0.7.255.',
        expRu: 'Префикс /21 соответствует маске 255.255.248.0; вычитание из 255.255.255.255 даёт обратную маску 0.0.7.255.'
      },
      {
        num: 5,
        section: 'M14–M16 ACL & FW',
        topicRef: 'm14',
        qEn: 'In Cisco IOS ACL configuration, which address-and-mask pairs are equivalent to the "host 10.4.5.6" and "any" keywords?',
        qRu: 'В конфигурации Cisco IOS ACL каким парам адреса и обратной маски эквивалентны ключевые слова «host 10.4.5.6» и «any»?',
        options: [
          '10.4.5.6 255.255.255.255 and 0.0.0.0 0.0.0.0',
          '10.4.5.6 0.0.0.255 and 255.255.255.255 0.0.0.0',
          '10.4.5.6 0.0.0.0 and 0.0.0.0 255.255.255.255',
          '10.4.5.6 0.0.0.1 and 0.0.0.0 255.255.255.0'
        ],
        optionsRu: [
          '10.4.5.6 255.255.255.255 и 0.0.0.0 0.0.0.0',
          '10.4.5.6 0.0.0.255 и 255.255.255.255 0.0.0.0',
          '10.4.5.6 0.0.0.0 и 0.0.0.0 255.255.255.255',
          '10.4.5.6 0.0.0.1 и 0.0.0.0 255.255.255.0'
        ],
        answer: 2,
        expEn: 'In wildcard masks, 0 bits mean "must match" and 1 bits mean "ignore", so "host" uses 0.0.0.0 and "any" uses 0.0.0.0 255.255.255.255.',
        expRu: 'В обратной маске 0 означает точное совпадение, а 1 — игнорирование бита, поэтому «host» равен 0.0.0.0, а «any» — 0.0.0.0 255.255.255.255.'
      },
      {
        num: 6,
        section: 'M14–M16 ACL & FW',
        topicRef: 'm14',
        qEn: 'What does the "established" keyword verify in an inbound extended TCP ACL applied on an external router interface?',
        qRu: 'Что проверяет ключевое слово «established» во входящем расширенном TCP ACL на внешнем интерфейсе маршрутизатора?',
        options: [
          'Whether the incoming TCP segment has the ACK or RST flag set, indicating return traffic',
          'Whether the router maintains a full dynamic stateful session table for UDP and TCP flows',
          'Whether the external server holds a valid X.509 certificate signed by a trusted CA',
          'Whether the packet contains only a SYN flag to allow external hosts to initiate connections'
        ],
        optionsRu: [
          'Установлен ли во входящем TCP-сегменте флаг ACK или RST, что указывает на ответный трафик',
          'Ведёт ли маршрутизатор полноценную динамическую таблицу состояний для потоков UDP и TCP',
          'Имеет ли внешний сервер действительный сертификат X.509, подписанный доверенным УЦ',
          'Содержит ли пакет только флаг SYN для разрешения инициации соединений извне'
        ],
        answer: 0,
        expEn: 'The "established" keyword checks for the TCP ACK or RST bit, allowing return segments from outside servers while blocking unsolicited inbound TCP SYN connection attempts.',
        expRu: 'Ключевое слово «established» проверяет наличие флага ACK или RST в TCP, пропуская ответные пакеты и блокируя входящие попытки установки соединения (SYN).'
      },
      {
        num: 7,
        section: 'M14–M16 ACL & FW',
        topicRef: 'm14',
        qEn: 'An extended ACL has "10 deny tcp any any eq 22" followed by "20 permit tcp 10.10.1.0 0.0.0.255 any eq 22". How can the administrator allow SSH from 10.10.1.0/24 without rewriting the entire ACL?',
        qRu: 'В расширенном ACL строка 10 запрещает весь TCP-трафик на порт 22, а строка 20 разрешает его для 10.10.1.0/24. Как разрешить SSH этой подсети без полной перезаписи ACL?',
        options: [
          'Change the interface direction from inbound to outbound so rule 20 executes first',
          'Insert the permit statement at sequence number 5 so it is evaluated before sequence 10',
          'Add "established" to sequence 20 so it overrides sequence 10 automatically',
          'Apply a standard ACL on the same interface to bypass sequence 10'
        ],
        optionsRu: [
          'Изменить направление на интерфейсе с inbound на outbound, чтобы правило 20 срабатывало первым',
          'Вставить разрешающее правило с порядковым номером 5, чтобы оно проверялось до строки 10',
          'Добавить ключевое слово «established» к строке 20 для автоматического перекрытия строки 10',
          'Применить стандартный ACL на тот же интерфейс для обхода строки 10'
        ],
        answer: 1,
        expEn: 'ACLs process statements top-down and stop at the first match; adding a more specific permit rule at sequence 5 places it ahead of the broader deny at sequence 10.',
        expRu: 'ACL проверяет правила сверху вниз до первого совпадения; добавление более частного разрешающего правила с номером 5 ставит его перед запретом в строке 10.'
      },
      {
        num: 8,
        section: 'M14–M16 ACL & FW',
        topicRef: 'm14',
        qEn: 'Which Cisco IOS command applies an ACL to restrict SSH/Telnet management access on VTY lines rather than filtering transit packets on a data interface?',
        qRu: 'Какая команда Cisco IOS применяет ACL для ограничения удалённого доступа управления (SSH/Telnet) на линиях VTY, а не для фильтрации транзитного трафика на интерфейсе?',
        options: [
          'ip access-group 10 in on the GigabitEthernet interface',
          'ip inspect VTY_ACL out under global configuration mode',
          'zone-pair security VTY-IN source self destination any',
          'access-class 10 in under line vty 0 4 configuration mode'
        ],
        optionsRu: [
          'ip access-group 10 in в режиме настройки интерфейса GigabitEthernet',
          'ip inspect VTY_ACL out в режиме глобальной конфигурации',
          'zone-pair security VTY-IN source self destination any',
          'access-class 10 in в режиме настройки линий line vty 0 4'
        ],
        answer: 3,
        expEn: 'The "access-class" command binds an ACL to VTY lines for router management control, whereas "ip access-group" binds an ACL to a physical or virtual interface.',
        expRu: 'Команда «access-class» привязывает ACL к линиям VTY для контроля доступа управления, тогда как «ip access-group» применяется к интерфейсам передачи данных.'
      },
      {
        num: 9,
        section: 'M14–M16 ACL & FW',
        topicRef: 'm14',
        qEn: 'Why do IPv6 ACLs automatically include hidden "permit icmp any any nd-na" and "permit icmp any any nd-ns" rules ahead of the implicit deny?',
        qRu: 'Почему списки доступа IPv6 автоматически содержат скрытые правила «permit icmp any any nd-na» и «nd-ns» перед неявным запретом?',
        options: [
          'To encrypt Neighbor Discovery exchanges with IPsec AH on link-local interfaces',
          'To translate IPv6 global unicast addresses into IPv4 NAT pools',
          'To ensure Neighbor Discovery address resolution continues working when an IPv6 ACL is applied',
          'To allow external routers to bypass stateful firewall inspection for all ICMPv6 traffic'
        ],
        optionsRu: [
          'Для шифрования обмена Neighbor Discovery с помощью IPsec AH на локальных каналах',
          'Для трансляции глобальных адресов IPv6 в пулы IPv4 NAT',
          'Чтобы механизм Neighbor Discovery (аналог ARP) продолжал работать при применении IPv6 ACL',
          'Чтобы позволить внешним маршрутизаторам обходить инспекцию состояния для всего ICMPv6'
        ],
        answer: 2,
        expEn: 'IPv6 replaces ARP with ICMPv6 Neighbor Solicitation (nd-ns) and Neighbor Advertisement (nd-na); permitting them prevents an IPv6 ACL from breaking local Layer 2 address resolution.',
        expRu: 'В IPv6 вместо ARP используются сообщения ICMPv6 nd-ns и nd-na; их автоматическое разрешение не даёт ACL нарушить локальное разрешение адресов.'
      },
      {
        num: 10,
        section: 'M14–M16 ACL & FW',
        topicRef: 'm14',
        qEn: 'An administrator wants internal hosts (192.168.10.0/24) to ping external servers while blocking external hosts from initiating pings into the LAN using a stateless extended ACL inbound on the external interface. Which ACE achieves this?',
        qRu: 'Администратор хочет разрешить внутренним узлам (192.168.10.0/24) выполнять ping внешних серверов, но запретить внешним узлам инициировать ping внутрь сети с помощью входящего расширенного ACL на внешнем интерфейсе. Какое правило подходит?',
        options: [
          'permit icmp any 192.168.10.0 0.0.0.255 echo',
          'permit icmp any 192.168.10.0 0.0.0.255 echo-reply',
          'deny icmp 192.168.10.0 0.0.0.255 any echo-reply',
          'permit ip any 192.168.10.0 0.0.0.255 established'
        ],
        optionsRu: [
          'permit icmp any 192.168.10.0 0.0.0.255 echo',
          'permit icmp any 192.168.10.0 0.0.0.255 echo-reply',
          'deny icmp 192.168.10.0 0.0.0.255 any echo-reply',
          'permit ip any 192.168.10.0 0.0.0.255 established'
        ],
        answer: 1,
        expEn: 'Permitting inbound "echo-reply" lets responses to internal pings return, while inbound "echo" requests from external attackers hit the implicit deny.',
        expRu: 'Разрешение входящего «echo-reply» пропускает ответы на внутренние ping-запросы, а входящие «echo»-запросы извне блокируются неявным запретом.'
      },
      {
        num: 11,
        section: 'M14–M16 ACL & FW',
        topicRef: 'm14',
        qEn: 'Which source IPv4 addresses are matched by the ACE "permit ip 10.2.0.1 0.0.254.254 any"?',
        qRu: 'Какие IPv4-адреса источника соответствуют правилу «permit ip 10.2.0.1 0.0.254.254 any»?',
        options: [
          'Only hosts in 10.2.0.0/16 with a 0 in both the third and fourth octets',
          'All hosts in 10.2.0.0/16 except 10.2.0.1 and 10.2.254.254',
          'Hosts in 10.2.x.y where the third octet is odd and the fourth octet is even',
          'Hosts in 10.2.x.y where the third octet is even and the fourth octet is odd'
        ],
        optionsRu: [
          'Только узлы сети 10.2.0.0/16 с нулём в третьем и четвёртом октетах',
          'Все узлы сети 10.2.0.0/16, кроме 10.2.0.1 и 10.2.254.254',
          'Узлы 10.2.x.y, у которых третий октет нечётный, а четвёртый чётный',
          'Узлы 10.2.x.y, у которых третий октет чётный, а четвёртый нечётный'
        ],
        answer: 3,
        expEn: 'Wildcard 254 (11111110) checks only the least-significant bit: 0 requires an even third octet, and 1 requires an odd fourth octet.',
        expRu: 'Обратная маска 254 (11111110) проверяет только младший бит: 0 требует чётного третьего октета, а 1 — нечётного четвёртого.'
      },
      {
        num: 12,
        section: 'M14–M16 ACL & FW',
        topicRef: 'm14',
        qEn: 'An engineer creates an ACL with a single line "deny tcp any any eq 23" to block Telnet and applies it to an interface without adding any permit statement. What is the immediate consequence?',
        qRu: 'Инженер создаёт ACL с единственной строкой «deny tcp any any eq 23» для блокировки Telnet и применяет его на интерфейс без разрешающих правил. Каково немедленное последствие?',
        options: [
          'Only Telnet traffic is dropped while HTTP, DNS, and ICMP continue flowing normally',
          'The router automatically appends "permit ip any any" to prevent connectivity loss',
          'All traffic matching that interface direction is blocked because of the implicit deny any',
          'Telnet sessions are redirected to SSH on port 22 automatically'
        ],
        optionsRu: [
          'Отбрасывается только трафик Telnet, а HTTP, DNS и ICMP продолжают работать нормально',
          'Маршрутизатор автоматически добавляет «permit ip any any» во избежание потери связи',
          'Весь трафик в данном направлении блокируется из-за неявного правила deny any',
          'Сессии Telnet автоматически перенаправляются на SSH (порт 22)'
        ],
        answer: 2,
        expEn: 'An ACL must contain at least one permit statement to pass any traffic; otherwise the implicit "deny any" drops every packet.',
        expRu: 'Список ACL должен содержать хотя бы одно правило permit, иначе неявное правило «deny any» отбросит весь трафик на интерфейсе.'
      },
      {
        num: 13,
        section: 'M14–M16 ACL & FW',
        topicRef: 'm15',
        qEn: 'What is the primary limitation of a stateless packet-filtering firewall compared to a stateful inspection firewall?',
        qRu: 'В чём заключается основное ограничение фильтра пакетов без сохранения состояния (stateless) по сравнению с межсетевым экраном с инспекцией состояния (stateful)?',
        options: [
          'It examines each packet header independently without tracking active connection state',
          'It decrypts TLS payloads on every packet, reducing throughput on high-speed links',
          'It replaces NAT and prevents internal hosts from using private RFC 1918 addresses',
          'It operates exclusively at Layer 7 and cannot inspect IPv4 source addresses'
        ],
        optionsRu: [
          'Он проверяет заголовок каждого пакета изолированно, не отслеживая состояние активных соединений',
          'Он расшифровывает полезную нагрузку TLS в каждом пакете, снижая пропускную способность',
          'Он заменяет NAT и запрещает внутренним узлам использовать частные адреса RFC 1918',
          'Он работает исключительно на уровне 7 и не может проверять IPv4-адреса источника'
        ],
        answer: 0,
        expEn: 'Stateless filters evaluate packets one by one using static L3/L4 rules without a state table, making them less aware of legitimate return traffic and session context.',
        expRu: 'Stateless-фильтры оценивают каждый пакет отдельно по статическим правилам L3/L4 без таблицы сессий, не учитывая контекст установленного соединения.'
      },
      {
        num: 14,
        section: 'M14–M16 ACL & FW',
        topicRef: 'm15',
        qEn: 'How does an application-level (proxy) firewall protect internal clients differently from a basic stateful packet firewall?',
        qRu: 'Чем защита клиентов с помощью прикладного (прокси) межсетевого экрана отличается от базового межсетевого экрана с инспекцией состояния?',
        options: [
          'It forwards raw Ethernet frames directly to avoid breaking end-to-end TCP sequence numbers',
          'It terminates the client connection, inspects Layer 7 application data, and initiates a separate server connection',
          'It eliminates the need for server-side authentication and OS patching on internal hosts',
          'It relies purely on ICMP echo probes to verify whether a remote web server is trusted'
        ],
        optionsRu: [
          'Он пересылает необработанные кадры Ethernet напрямую, не изменяя порядковые номера TCP',
          'Он завершает соединение клиента, проверяет данные уровня 7 и открывает отдельное соединение с сервером',
          'Он полностью устраняет необходимость в серверной аутентификации и обновлении ОС на внутренних узлах',
          'Он полагается исключительно на ICMP-запросы для проверки надёжности удалённого веб-сервера'
        ],
        answer: 1,
        expEn: 'A proxy firewall acts as an intermediary that breaks the direct client-server session, allowing full Layer 7 inspection and policy enforcement before relaying requests.',
        expRu: 'Прокси-экран выступает посредником, разрывая прямое соединение клиента с сервером и проверяя протоколы прикладного уровня перед пересылкой запросов.'
      },
      {
        num: 15,
        section: 'M14–M16 ACL & FW',
        topicRef: 'm15',
        qEn: 'Which combination of capabilities best distinguishes a Next-Generation Firewall (NGFW) from a traditional stateful firewall?',
        qRu: 'Какое сочетание функций лучше всего отличает межсетевой экран нового поколения (NGFW) от традиционного stateful-экрана?',
        options: [
          'Static MAC address filtering, RIP routing, and hub-style broadcast forwarding',
          'Replacement of all endpoint antivirus agents and elimination of network segmentation',
          'Hardware-only Layer 2 switching with automatic password generation for users',
          'Application awareness via deep packet inspection, integrated IPS, and user identity policies'
        ],
        optionsRu: [
          'Статическая фильтрация MAC-адресов, маршрутизация RIP и широковещательная рассылка',
          'Замена всех антивирусов на конечных точках и отказ от сегментации сети',
          'Аппаратная коммутация уровня 2 с автоматической генерацией паролей для пользователей',
          'Распознавание приложений (DPI), встроенная система IPS и политики на основе идентификации пользователей'
        ],
        answer: 3,
        expEn: 'NGFWs combine traditional stateful filtering with deep packet inspection (application visibility), integrated intrusion prevention (IPS), and user/identity context.',
        expRu: 'NGFW объединяют инспекцию состояния с глубоким анализом пакетов (контроль приложений), встроенной IPS и политиками с привязкой к пользователям.'
      },
      {
        num: 16,
        section: 'M14–M16 ACL & FW',
        topicRef: 'm15',
        qEn: 'Why can IP fragmentation bypass a simple stateless packet-filtering firewall?',
        qRu: 'Почему IP-фрагментация способна обойти простой фильтр пакетов без сохранения состояния?',
        options: [
          'IP fragments automatically disable all ACL rules on the egress interface',
          'Every IP fragment is encrypted using the sender public key by default',
          'TCP/UDP port numbers appear only in the first fragment, leaving trailing fragments without port headers',
          'Fragmented packets bypass Layer 3 routing tables and travel over Layer 2 VLAN trunks'
        ],
        optionsRu: [
          'IP-фрагменты автоматически отключают все правила ACL на исходящем интерфейсе',
          'Каждый IP-фрагмент по умолчанию шифруется открытым ключом отправителя',
          'Номера портов TCP/UDP находятся только в первом фрагменте, а последующие фрагменты не содержат заголовков портов',
          'Фрагментированные пакеты обходят таблицы маршрутизации L3 и передаются по магистралям VLAN L2'
        ],
        answer: 2,
        expEn: 'Because Layer 4 headers reside only in the initial fragment, stateless rules matching ports cannot inspect subsequent or overlapping fragments without reassembly or fragment tracking.',
        expRu: 'Заголовки портов уровня 4 присутствуют только в первом фрагменте, поэтому без сборки или отслеживания фрагментов stateless-фильтр не видит порты в последующих частях.'
      },
      {
        num: 17,
        section: 'M14–M16 ACL & FW',
        topicRef: 'm15',
        qEn: 'In a classic three-interface firewall design (Inside, Outside, DMZ), what is the primary security purpose of the DMZ?',
        qRu: 'В классической архитектуре межсетевого экрана с тремя интерфейсами (Inside, Outside, DMZ) каково основное назначение зоны DMZ?',
        options: [
          'To isolate public-facing servers so a compromise in the DMZ does not grant direct access to the internal LAN',
          'To store domain controllers and sensitive HR databases with unrestricted inbound access from the internet',
          'To provide faster gigabit switching by bypassing firewall rule evaluation for external clients',
          'To encrypt wireless client traffic before it reaches internal access points'
        ],
        optionsRu: [
          'Изолировать публичные серверы, чтобы компрометация узла в DMZ не давала прямого доступа во внутреннюю сеть',
          'Разместить контроллеры домена и кадровые базы данных с открытым входящим доступом из интернета',
          'Ускорить гигабитную коммутацию за счёт обхода правил межсетевого экрана для внешних клиентов',
          'Шифровать беспроводной трафик клиентов до его поступления на внутренние точки доступа'
        ],
        answer: 0,
        expEn: 'Placing public servers (web, mail, external DNS) in a DMZ limits damage: external users reach the DMZ, while strict rules block DMZ-to-Inside initiation.',
        expRu: 'Размещение публичных серверов в DMZ ограничивает ущерб: внешние клиенты обращаются к DMZ, а строгие правила запрещают инициацию соединений из DMZ во внутреннюю сеть.'
      },
      {
        num: 18,
        section: 'M14–M16 ACL & FW',
        topicRef: 'm15',
        qEn: 'How does a Screened Subnet firewall topology improve security over a single Dual-Homed Host firewall?',
        qRu: 'Каким образом топология экранированной подсети (Screened Subnet) повышает безопасность по сравнению с одним хостом с двумя сетевыми интерфейсами (Dual-Homed Host)?',
        options: [
          'It removes all routers from the network edge to simplify administrative troubleshooting',
          'It combines internal workstations and external web servers into a single flat broadcast domain',
          'It relies on MAC filtering alone so IP addresses do not need to be inspected',
          'It places a perimeter DMZ between outer and inner filtering choke points so no single compromise exposes the LAN'
        ],
        optionsRu: [
          'Она удаляет все маршрутизаторы на границе сети для упрощения диагностики',
          'Она объединяет внутренние рабочие станции и внешние веб-серверы в единый широковещательный домен',
          'Она использует только фильтрацию по MAC-адресам без проверки IP-адресов',
          'Она размещает периметровую DMZ между внешним и внутренним фильтрующими барьерами, исключая прямое раскрытие LAN при взломе одного узла'
        ],
        answer: 3,
        expEn: 'A screened subnet creates layered defense around the DMZ using exterior and interior filtering, reducing the risk that a single compromised bastion host exposes the internal network.',
        expRu: 'Экранированная подсеть создаёт эшелонированную защиту вокруг DMZ с внешним и внутренним фильтрами, снижая риск прямого доступа к LAN при компрометации одного узла.'
      },
      {
        num: 19,
        section: 'M14–M16 ACL & FW',
        topicRef: 'm16',
        qEn: 'What key architectural advantage does Cisco Zone-Based Policy Firewall (ZPF) offer over Classic CBAC ("ip inspect")?',
        qRu: 'Какое ключевое архитектурное преимущество имеет зональный экран Cisco ZPF перед классическим CBAC («ip inspect»)?',
        options: [
          'ZPF automatically permits all traffic between different zones unless an explicit deny rule is written',
          'ZPF groups interfaces into security zones with a default-deny inter-zone policy and modular C3PL structure',
          'ZPF eliminates the need for class maps by applying rules directly to MAC addresses',
          'ZPF inspects only ICMP packets while allowing TCP and UDP traffic unconditionally'
        ],
        optionsRu: [
          'ZPF автоматически разрешает весь трафик между разными зонами, если не прописан явный запрет',
          'ZPF объединяет интерфейсы в зоны безопасности с политикой запрета по умолчанию между зонами и модульной структурой C3PL',
          'ZPF обходится без class-map, применяя правила напрямую к MAC-адресам',
          'ZPF проверяет только пакеты ICMP, пропуская весь трафик TCP и UDP без ограничений'
        ],
        answer: 1,
        expEn: 'Classic CBAC applies rules per interface and fails open if an interface lacks an ACL, whereas ZPF defaults to blocking all inter-zone traffic unless explicitly permitted by a zone-pair policy.',
        expRu: 'Классический CBAC привязывается к отдельным интерфейсам и может пропускать лишнее при ошибке конфигурации, тогда как ZPF по умолчанию блокирует весь межзональный трафик.'
      },
      {
        num: 20,
        section: 'M14–M16 ACL & FW',
        topicRef: 'm16',
        qEn: 'What is the correct three-step C3PL configuration sequence when deploying a Cisco Zone-Based Policy Firewall?',
        qRu: 'Какова правильная трёхшаговая последовательность настройки C3PL при развёртывании Cisco ZPF?',
        options: [
          'Create class-map to match traffic -> create policy-map to define actions -> attach service-policy to a zone-pair',
          'Attach service-policy to an interface -> create zone-pair -> define class-map filters',
          'Create zone-pair -> configure static NAT -> bind access-class to VTY lines',
          'Define policy-map -> assign interfaces to zone self -> create class-map inside the zone-pair'
        ],
        optionsRu: [
          'Создать class-map для классификации трафика -> создать policy-map для действий -> привязать service-policy к zone-pair',
          'Привязать service-policy к интерфейсу -> создать zone-pair -> определить фильтры class-map',
          'Создать zone-pair -> настроить статический NAT -> привязать access-class к линиям VTY',
          'Определить policy-map -> назначить интерфейсы в зону self -> создать class-map внутри zone-pair'
        ],
        answer: 0,
        expEn: 'C3PL separates traffic identification (class-map), policy action (policy-map), and directional enforcement between zones (zone-pair with service-policy).',
        expRu: 'Модель C3PL разделяет классификацию трафика (class-map), назначение действий (policy-map) и применение политики к направленной паре зон (zone-pair и service-policy).'
      },
      {
        num: 21,
        section: 'M14–M16 ACL & FW',
        topicRef: 'm16',
        qEn: 'In a ZPF policy-map, how does the "inspect" action differ from the "pass" action?',
        qRu: 'В чём отличие действия «inspect» от действия «pass» в политике policy-map экрана ZPF?',
        options: [
          'Inspect blocks traffic silently, while pass logs and drops the traffic',
          'Inspect tracks session state and dynamically permits return traffic, while pass forwards one-way traffic statelessly',
          'Inspect applies only to traffic entering the self zone, while pass encrypts traffic across WAN links',
          'Inspect operates only on UDP traffic, while pass is restricted to TCP port 443'
        ],
        optionsRu: [
          'Inspect тихо блокирует трафик, а pass записывает его в журнал и отбрасывает',
          'Inspect отслеживает состояние сессии и динамически разрешает ответный трафик, а pass пропускает трафик в одну сторону без учёта состояния',
          'Inspect применяется только к зоне self, а pass шифрует трафик на каналах WAN',
          'Inspect работает только с UDP, а pass ограничен портом TCP 443'
        ],
        answer: 1,
        expEn: 'The "inspect" action creates state entries so return packets are allowed automatically; "pass" permits traffic in only one direction without allowing return replies unless another zone-pair permits them.',
        expRu: 'Действие «inspect» создаёт запись о состоянии сессии для пропуска ответных пакетов, а «pass» пропускает трафик лишь в одном направлении без автоматического разрешения ответа.'
      },
      {
        num: 22,
        section: 'M14–M16 ACL & FW',
        topicRef: 'm16',
        qEn: 'In Cisco ZPF, how is traffic handled by default between two interfaces in the SAME zone versus two interfaces in DIFFERENT user-defined zones without a zone-pair?',
        qRu: 'Как в Cisco ZPF по умолчанию обрабатывается трафик между двумя интерфейсами в ОДНОЙ зоне и между двумя интерфейсами в РАЗНЫХ пользовательских зонах без настроенного zone-pair?',
        options: [
          'Intra-zone traffic is dropped by default, while inter-zone traffic is permitted unconditionally',
          'Both intra-zone and inter-zone traffic are dropped until explicit class-maps are applied',
          'Both intra-zone and inter-zone traffic are permitted until an explicit drop policy is added',
          'Intra-zone traffic is permitted unconditionally, while inter-zone traffic is denied by default'
        ],
        optionsRu: [
          'Внутризональный трафик отбрасывается по умолчанию, а межзональный разрешается безусловно',
          'И внутризональный, и межзональный трафик отбрасываются до настройки явных class-map',
          'И внутризональный, и межзональный трафик разрешаются до добавления политики drop',
          'Внутризональный трафик разрешён безусловно, а межзональный запрещён по умолчанию'
        ],
        answer: 3,
        expEn: 'Interfaces placed in the same security zone communicate freely by default, whereas traffic crossing between distinct user-defined zones is blocked unless an explicit zone-pair permits it.',
        expRu: 'Интерфейсы внутри одной зоны обмениваются трафиком свободно по умолчанию, тогда как весь трафик между разными пользовательскими зонами блокируется без явного zone-pair.'
      },
      {
        num: 23,
        section: 'M14–M16 ACL & FW',
        topicRef: 'm16',
        qEn: 'What does the built-in "self" zone represent in Cisco ZPF, and what is its default behavior?',
        qRu: 'Что представляет собой встроенная зона «self» в Cisco ZPF и каково её поведение по умолчанию?',
        options: [
          'Loopback-only traffic on the router, which is dropped unless enabled by CBAC',
          'Traffic inside a DMZ subnet that is automatically mirrored to an external IDS sensor',
          'Control and management traffic to or from the router itself, which is permitted by default unless restricted by a zone-pair',
          'Encrypted IPsec tunnel traffic between branch routers, which bypasses all ACLs'
        ],
        optionsRu: [
          'Только трафик интерфейсов loopback, который отбрасывается до включения CBAC',
          'Трафик внутри подсети DMZ, автоматически зеркалируемый на внешний сенсор IDS',
          'Трафик управления и контроля к самому маршрутизатору или от него, разрешённый по умолчанию до ограничения через zone-pair',
          'Зашифрованный трафик туннелей IPsec между филиальными маршрутизаторами в обход всех ACL'
        ],
        answer: 2,
        expEn: 'The "self" zone refers to the router itself (routing protocols, SSH, SNMP, NTP). Unlike user-defined zones, traffic involving "self" is allowed by default until a zone-pair explicitly restricts it.',
        expRu: 'Зона «self» обозначает сам маршрутизатор (протоколы маршрутизации, SSH, SNMP, NTP). В отличие от обычных зон, трафик с участием «self» разрешён по умолчанию, пока его не ограничит zone-pair.'
      },
      {
        num: 24,
        section: 'M14–M16 ACL & FW',
        topicRef: 'm16',
        qEn: 'At the end of a ZPF "policy-map type inspect", what happens to traffic that matches "class class-default" if no action is explicitly configured?',
        qRu: 'Что происходит в конце политики ZPF «policy-map type inspect» с трафиком, попавшим в «class class-default», если действие явно не указано?',
        options: [
          'The traffic is dropped',
          'The traffic is forwarded using stateless pass',
          'The traffic is inspected statefully',
          'The traffic is redirected to the self zone'
        ],
        optionsRu: [
          'Трафик отбрасывается (drop)',
          'Трафик пропускается без учёта состояния (pass)',
          'Трафик проходит инспекцию состояния (inspect)',
          'Трафик перенаправляется в зону self'
        ],
        answer: 0,
        expEn: 'In ZPF inspect policy-maps, the default action for class class-default is "drop", enforcing a least-privilege allowlist posture.',
        expRu: 'В политиках ZPF типа inspect действием по умолчанию для class class-default является «drop», что обеспечивает модель белого списка.'
      },
      {
        num: 25,
        section: 'M14–M16 ACL & FW',
        topicRef: 'ref-logic',
        qEn: 'A junior administrator argues that deploying a perimeter firewall completely eliminates the need for an IDS and encrypts all outgoing WAN traffic. Why is this statement flawed?',
        qRu: 'Младший администратор утверждает, что установка периметрового межсетевого экрана полностью устраняет необходимость в IDS и шифрует весь исходящий трафик WAN. Почему это утверждение ошибочно?',
        options: [
          'A firewall only performs NAT translation and cannot filter TCP or UDP ports',
          'A firewall filters traffic by predefined rules; it does not replace behavioral intrusion detection (IDS) or tunnel encryption (VPN)',
          'A firewall improves network speed so much that encryption is unnecessary on public links',
          'An IDS filters and blocks all attacks automatically, making the perimeter firewall redundant'
        ],
        optionsRu: [
          'Межсетевой экран выполняет только трансляцию NAT и не может фильтровать порты TCP или UDP',
          'Межсетевой экран фильтрует трафик по заданным правилам; он не заменяет обнаружение вторжений (IDS) и шифрование туннеля (VPN)',
          'Межсетевой экран настолько ускоряет сеть, что шифрование на публичных каналах не требуется',
          'Система IDS сама фильтрует и блокирует все атаки, делая периметровый экран избыточным'
        ],
        answer: 1,
        expEn: 'Security controls are layered with distinct roles: firewalls filter by rules, IDS monitors for suspicious behavior, and VPNs encrypt traffic over public networks.',
        expRu: 'Механизмы защиты многоуровневые и решают разные задачи: экран фильтрует по правилам, IDS отслеживает подозрительную активность, а VPN шифрует канал.'
      },
      {
        num: 26,
        section: 'M17 Cloud',
        topicRef: 'm17',
        qEn: 'A development team wants to deploy its custom web application code without managing operating system patches, runtime updates, or physical server hardware. Which cloud service model matches this requirement?',
        qRu: 'Команда разработки хочет развернуть собственный код веб-приложения без управления обновлениями ОС, среды выполнения и физического оборудования. Какая модель облачных услуг подходит лучше всего?',
        options: [
          'IaaS (Infrastructure as a Service)',
          'DaaS (Desktop as a Service)',
          'PaaS (Platform as a Service)',
          'On-premises bare-metal colocation'
        ],
        optionsRu: [
          'IaaS (инфраструктура как услуга)',
          'DaaS (рабочий стол как услуга)',
          'PaaS (платформа как услуга)',
          'Локальное размещение на выделенных физических серверах'
        ],
        answer: 2,
        expEn: 'In PaaS, the cloud provider manages hardware, virtualization, OS, and runtime middleware while the customer focuses on deploying applications and securing data.',
        expRu: 'В модели PaaS провайдер управляет оборудованием, виртуализацией, ОС и средой выполнения, а заказчик отвечает за код приложения и свои данные.'
      },
      {
        num: 27,
        section: 'M17 Cloud',
        topicRef: 'm17',
        qEn: 'Under the Cloud Shared Responsibility Model, which security domain ALWAYS remains the customer responsibility regardless of whether IaaS, PaaS, or SaaS is used?',
        qRu: 'Согласно модели разделённой ответственности в облаке, какая область безопасности ВСЕГДА остаётся зоной ответственности заказчика независимо от выбора IaaS, PaaS или SaaS?',
        options: [
          'Physical datacenter perimeter security and rack hardware disposal',
          'Hypervisor kernel patching and host BIOS firmware updates',
          'Undersea fiber-optic backbone encryption between provider regions',
          'Data classification, identity and access management (IAM), and endpoint protection'
        ],
        optionsRu: [
          'Физическая охрана периметра ЦОД и утилизация серверных стоек',
          'Обновление ядра гипервизора и микропрограмм BIOS хостов',
          'Шифрование подводных магистральных каналов между регионами провайдера',
          'Классификация данных, управление доступом и учётными записями (IAM), а также защита конечных устройств'
        ],
        answer: 3,
        expEn: 'Even in SaaS, the customer owns its data, accounts, IAM permissions, and client devices, while the provider handles physical and underlying platform infrastructure.',
        expRu: 'Даже в SaaS заказчик всегда отвечает за собственные данные, учётные записи, права IAM и клиентские устройства.'
      },
      {
        num: 28,
        section: 'M17 Cloud',
        topicRef: 'm17',
        qEn: 'What distinguishes a Type 1 (bare-metal) hypervisor from a Type 2 (hosted) hypervisor in cloud and enterprise virtualization?',
        qRu: 'Что отличает гипервизор 1-го типа (bare-metal) от гипервизора 2-го типа (hosted) в облачной и корпоративной виртуализации?',
        options: [
          'A Type 1 hypervisor runs directly on physical hardware without an underlying general-purpose host OS',
          'A Type 1 hypervisor runs as a user-space desktop application inside Windows or macOS',
          'A Type 2 hypervisor isolates virtual machines better because it depends on a host OS kernel',
          'A Type 2 hypervisor is required for all multi-tenant public cloud IaaS datacenters'
        ],
        optionsRu: [
          'Гипервизор 1-го типа работает напрямую на физическом оборудовании без промежуточной хостовой ОС общего назначения',
          'Гипервизор 1-го типа запускается как пользовательское приложение внутри Windows или macOS',
          'Гипервизор 2-го типа изолирует ВМ надёжнее, так как зависит от ядра хостовой ОС',
          'Гипервизор 2-го типа обязателен для всех публичных мультитенантных облачных ЦОД IaaS'
        ],
        answer: 0,
        expEn: 'Type 1 hypervisors (e.g., KVM, ESXi, Hyper-V) run directly on hardware, providing higher efficiency and a smaller attack surface than Type 2 hosted hypervisors.',
        expRu: 'Гипервизоры 1-го типа (KVM, ESXi, Hyper-V) работают непосредственно на оборудовании, обеспечивая меньшую поверхность атаки и более высокую производительность.'
      },
      {
        num: 29,
        section: 'M17 Cloud',
        topicRef: 'm17',
        qEn: 'Why does container escape in Docker or Kubernetes represent a different isolation risk compared to traditional virtual machines?',
        qRu: 'Почему побег из контейнера (container escape) в Docker или Kubernetes несёт иной риск изоляции по сравнению с традиционными виртуальными машинами?',
        options: [
          'Containers include full independent guest BIOS and OS kernels, doubling memory overhead',
          'Containers share the host OS kernel via namespaces and cgroups, so a kernel flaw can affect the host and sibling containers',
          'Kubernetes automatically assigns every container root privileges on the hypervisor hardware',
          'Docker images are always encrypted at runtime, preventing intrusion detection systems from inspecting them'
        ],
        optionsRu: [
          'Контейнеры содержат собственный независимый BIOS и отдельное ядро гостевой ОС, удваивая расход памяти',
          'Контейнеры разделяют ядро хостовой ОС через namespaces и cgroups, поэтому уязвимость ядра затрагивает хост и соседние контейнеры',
          'Kubernetes автоматически выдаёт каждому контейнеру права root на уровне физического гипервизора',
          'Образы Docker всегда зашифрованы во время выполнения, что мешает работе систем обнаружения вторжений'
        ],
        answer: 1,
        expEn: 'Unlike VMs that virtualize separate guest kernels, containers share the underlying host kernel, making kernel hardening and least-privilege container policies critical.',
        expRu: 'В отличие от ВМ с отдельными ядрами, контейнеры используют общее ядро хоста, поэтому критически важны его защита и принцип минимальных привилегий.'
      },
      {
        num: 30,
        section: 'M17 Cloud',
        topicRef: 'm17',
        qEn: 'Which operational security problem is accurately described by the term "VM sprawl"?',
        qRu: 'Какую проблему информационной безопасности точно описывает термин «разрастание ВМ» (VM sprawl)?',
        options: [
          'Using a single hypervisor to run both development and production containers in separate subnets',
          'Migrating live virtual machines between two availability zones to maintain business continuity',
          'Proliferation of untracked, unpatched, or abandoned VMs and snapshots that expand the unmonitored attack surface',
          'Attempting to break out of a guest VM to execute arbitrary code on the physical hypervisor'
        ],
        optionsRu: [
          'Использование одного гипервизора для запуска контейнеров разработки и продакшена в разных подсетях',
          'Живая миграция виртуальных машин между двумя зонами доступности для обеспечения непрерывности',
          'Бесконтрольный рост числа неучтённых, необновлённых или заброшенных ВМ и снимков, расширяющих поверхность атаки',
          'Попытка выхода за пределы гостевой ВМ для выполнения произвольного кода на гипервизоре'
        ],
        answer: 2,
        expEn: 'VM sprawl happens when VMs are spun up rapidly without lifecycle governance, leaving forgotten systems unpatched and outside vulnerability management.',
        expRu: 'VM sprawl возникает при быстром создании ВМ без контроля жизненного цикла, в результате чего забытые машины остаются без обновлений и мониторинга.'
      },
      {
        num: 31,
        section: 'M17 Cloud',
        topicRef: 'm17',
        qEn: 'What is the primary purpose of a Cloud Access Security Broker (CASB) placed between enterprise users and SaaS applications?',
        qRu: 'Какова основная цель развёртывания брокера безопасного доступа к облаку (CASB) между пользователями компании и SaaS-приложениями?',
        options: [
          'To provide visibility into shadow IT, enforce DLP and access policies, and detect threats across cloud services',
          'To replace the cloud provider IAM engine and manage physical server racks in the provider datacenter',
          'To accelerate client browser rendering by disabling TLS inspection on SaaS connections',
          'To convert stateless Network ACLs into Layer 2 VLAN trunks across the public internet'
        ],
        optionsRu: [
          'Обеспечить видимость теневого ИТ (shadow IT), применять политики DLP/доступа и выявлять угрозы в облачных сервисах',
          'Заменить систему IAM облачного провайдера и управлять физическими стойками в его ЦОД',
          'Ускорить отрисовку страниц в браузере путём отключения проверки TLS для SaaS-подключений',
          'Преобразовать stateless-списки NACL в транковые порты VLAN уровня 2 через публичный интернет'
        ],
        answer: 0,
        expEn: 'A CASB acts as a policy enforcement point between cloud consumers and providers, uncovering unsanctioned apps and enforcing DLP, access control, and threat detection.',
        expRu: 'CASB выступает точкой контроля политик между пользователями и облачными провайдерами, выявляя теневые сервисы и применяя DLP и защиту от угроз.'
      },
      {
        num: 32,
        section: 'M17 Cloud',
        topicRef: 'm17',
        qEn: 'In cloud VPC networking (such as AWS), how do Security Groups differ from Network ACLs (NACLs)?',
        qRu: 'Чем в облачных сетях VPC (например, AWS) группы безопасности (Security Groups) отличаются от сетевых списков доступа (Network ACL, NACL)?',
        options: [
          'Security Groups operate at the subnet level and are stateless, whereas NACLs operate per instance and are stateful',
          'Security Groups operate at the instance/ENI level, are stateful, and support only allow rules, whereas NACLs operate at the subnet level, are stateless, and support allow/deny rules',
          'Security Groups encrypt east-west traffic between containers, whereas NACLs perform BGP route advertisements',
          'Security Groups evaluate numbered rules top-down with an implicit permit, whereas NACLs only filter DNS queries'
        ],
        optionsRu: [
          'Security Groups работают на уровне подсети без сохранения состояния, а NACL — на уровне экземпляра с сохранением состояния',
          'Security Groups работают на уровне экземпляра, сохраняют состояние и поддерживают только правила allow, а NACL работают на уровне подсети без состояния с правилами allow/deny',
          'Security Groups шифруют трафик между контейнерами, а NACL рассылают маршруты BGP',
          'Security Groups проверяют пронумерованные правила сверху вниз с неявным разрешением, а NACL фильтруют только DNS-запросы'
        ],
        answer: 1,
        expEn: 'VPC Security Groups are stateful instance-level allowlists (return traffic is automatically allowed), whereas NACLs are stateless subnet-level filters requiring explicit inbound and outbound rules.',
        expRu: 'Security Groups действуют на уровне сетевого интерфейса ВМ, сохраняют состояние и содержат только разрешающие правила; NACL фильтруют подсеть без сохранения состояния с правилами allow и deny.'
      },
      {
        num: 33,
        section: 'M17 Cloud',
        topicRef: 'lec04',
        qEn: 'In the 2019 Capital One cloud breach, what primary misconfiguration allowed an attacker to access over 100 million customer records?',
        qRu: 'Какая основная ошибка конфигурации в инциденте Capital One (2019) позволила злоумышленнику получить доступ более чем к 100 миллионам записей клиентов?',
        options: [
          'A weak WEP Wi-Fi passphrase on a corporate branch router exposed the internal payroll database',
          'A compromised physical hypervisor technician stole unencrypted backup tapes from an AWS vault',
          'A physical network TAP was plugged into a public switch port inside the bank lobby',
          'A misconfigured WAF/reverse proxy enabled SSRF to query EC2 metadata for over-privileged IAM credentials'
        ],
        optionsRu: [
          'Слабый пароль WEP на маршрутизаторе филиала раскрыл внутреннюю базу зарплат',
          'Подкупленный техник ЦОД похитил незашифрованные резервные ленты из хранилища AWS',
          'Физический ответвитель TAP был подключён к общедоступному порту коммутатора в холле банка',
          'Неверно настроенный WAF/обратный прокси позволил через SSRF получить привилегированные учётные данные IAM из метаданных EC2'
        ],
        answer: 3,
        expEn: 'The attacker exploited an SSRF flaw in a misconfigured WAF on AWS to retrieve temporary IAM role credentials from the EC2 metadata service and read S3 buckets.',
        expRu: 'Злоумышленник использовал SSRF-уязвимость неверно настроенного WAF в AWS, чтобы извлечь временные ключи IAM из службы метаданных EC2 и скачать данные из S3.'
      },
      {
        num: 34,
        section: 'M17 Cloud',
        topicRef: 'lec04',
        qEn: 'What single missing security control was the primary enabler across targeted customer tenants in the 2024 Snowflake cloud data breaches?',
        qRu: 'Отсутствие какого ключевого защитного механизма стало главной причиной компрометации клиентских сред в облачных инцидентах Snowflake (2024)?',
        options: [
          'Lack of TLS 1.3 encryption on Snowflake web portals',
          'Absence of homomorphic encryption for SQL JOIN operations',
          'Absence of Multi-Factor Authentication (MFA) and network IP allowlisting on stolen credential accounts',
          'Failure to deploy post-quantum ML-KEM keys on internal storage volumes'
        ],
        optionsRu: [
          'Отсутствие шифрования TLS 1.3 на веб-порталах Snowflake',
          'Отсутствие гомоморфного шифрования для операций SQL JOIN',
          'Отсутствие многофакторной аутентификации (MFA) и белых списков IP для учётных записей с украденными паролями',
          'Неиспользование постквантовых ключей ML-KEM для внутренних томов хранения'
        ],
        answer: 2,
        expEn: 'Attackers logged into customer Snowflake environments using credentials harvested earlier by infostealer malware because those accounts lacked MFA and IP restrictions.',
        expRu: 'Атакующие входили в клиентские тенанты Snowflake по паролям, ранее украденным инфостилерами, так как на этих аккаунтах не были включены MFA и ограничения по IP.'
      },
      {
        num: 35,
        section: 'M17 Cloud',
        topicRef: 'lec04',
        qEn: 'What critical cloud security lesson was highlighted by the 2025 Salesforce OAuth incident affecting more than 700 organizations?',
        qRu: 'Какой важный урок облачной безопасности продемонстрировал инцидент Salesforce OAuth (2025), затронувший более 700 организаций?',
        options: [
          'Compromised third-party OAuth tokens and connected apps can grant persistent SaaS data access even when user passwords and MFA are intact',
          'Cloud SaaS providers automatically disable all API access whenever an administrator enables hardware MFA',
          'OAuth 2.0 tokens automatically expire after 30 seconds and therefore cannot be abused for data exfiltration',
          'Migrating from IaaS to SaaS removes all third-party supply-chain and authorization risks'
        ],
        optionsRu: [
          'Скомпрометированные сторонние токены OAuth и подключённые приложения могут давать постоянный доступ к данным SaaS даже при надёжных паролях и MFA',
          'Облачные провайдеры SaaS автоматически отключают весь API-доступ при включении аппаратной MFA у администратора',
          'Токены OAuth 2.0 автоматически истекают через 30 секунд и поэтому не могут использоваться для утечки данных',
          'Переход с IaaS на SaaS полностью устраняет риски цепочки поставок и сторонних разрешений'
        ],
        answer: 0,
        expEn: 'The 2025 Salesforce OAuth supply-chain breach showed that over-scoped or compromised connected app OAuth tokens bypass primary login MFA and require strict app governance and token revocation.',
        expRu: 'Инцидент с Salesforce OAuth (2025) показал, что избыточные права и скомпрометированные токены интеграций обходят входную MFA и требуют строгого контроля подключённых приложений.'
      },
      {
        num: 36,
        section: 'M18–M19 Crypto & Protocols',
        topicRef: 'm18',
        qEn: 'If 10 participants need to communicate privately with every other participant using only symmetric encryption (such as AES or ChaCha20) without a key distribution center, how many unique secret keys are required?',
        qRu: 'Если 10 участников должны обмениваться конфиденциальными сообщениями друг с другом, используя только симметричное шифрование (например, AES или ChaCha20) без центра распределения ключей, сколько уникальных секретных ключей потребуется?',
        options: [
          '10 keys',
          '20 keys',
          '90 keys',
          '45 keys'
        ],
        optionsRu: [
          '10 ключей',
          '20 ключей',
          '90 ключей',
          '45 ключей'
        ],
        answer: 3,
        expEn: 'Pairwise symmetric key distribution follows n(n - 1) / 2. For n = 10, 10 * 9 / 2 = 45 unique keys, illustrating the symmetric key scalability problem.',
        expRu: 'Число парных ключей определяется формулой n(n - 1) / 2. Для n = 10 это 10 * 9 / 2 = 45 ключей, что иллюстрирует сложность масштабирования симметричных схем.'
      },
      {
        num: 37,
        section: 'M18–M19 Crypto & Protocols',
        topicRef: 'lec09',
        qEn: 'Why is AES in ECB mode unsuitable for real-world data protection, and why are AEAD modes (such as AES-GCM or ChaCha20-Poly1305) preferred instead?',
        qRu: 'Почему режим AES-ECB непригоден для реальной защиты данных и почему вместо него предпочитают режимы AEAD (например, AES-GCM или ChaCha20-Poly1305)?',
        options: [
          'ECB encrypts only the first 64 bits of a file, while AEAD compresses the plaintext first',
          'ECB maps identical plaintext blocks to identical ciphertext blocks (leaking patterns), while AEAD randomizes blocks with a nonce and authenticates integrity',
          'ECB requires asymmetric RSA keys per block, while AEAD avoids using any encryption keys',
          'ECB cannot run in hardware on modern CPUs, while AEAD eliminates the need for unique nonces'
        ],
        optionsRu: [
          'ECB шифрует только первые 64 бита файла, а AEAD сначала сжимает открытый текст',
          'ECB преобразует одинаковые блоки открытого текста в одинаковый шифртекст (раскрывая структуру), а AEAD использует nonce и одновременно проверяет целостность',
          'ECB требует асимметричных ключей RSA на каждый блок, а AEAD обходится без ключей',
          'ECB не поддерживается современными процессорами, а AEAD не нуждается в уникальных значениях nonce'
        ],
        answer: 1,
        expEn: 'ECB leaks structural patterns (famous ECB penguin bitmap), whereas AEAD modes combine confidentiality with an authentication tag that detects tampering.',
        expRu: 'ECB раскрывает повторяющиеся шаблоны (эффект «пингвина ECB»), тогда как AEAD обеспечивает и конфиденциальность, и криптографическую проверку целостности.'
      },
      {
        num: 38,
        section: 'M18–M19 Crypto & Protocols',
        topicRef: 'lec08',
        qEn: 'In a TLS 1.3 handshake, why does the client-server session combine asymmetric cryptography (ECDHE/ECDSA) with symmetric encryption (AES-GCM or ChaCha20)?',
        qRu: 'Почему в рукопожатии TLS 1.3 клиент и сервер комбинируют асимметричную криптографию (ECDHE/ECDSA) с симметричным шифрованием (AES-GCM или ChaCha20)?',
        options: [
          'Asymmetric crypto handles bulk packet streaming faster, while symmetric crypto signs X.509 certificates',
          'Asymmetric crypto replaces the need for server certificates, while symmetric crypto prevents all DNS spoofing',
          'Asymmetric crypto establishes shared keys and authenticates identities without prior secrets, while symmetric crypto encrypts bulk data fast',
          'Combining two algorithms converts the connection into a post-quantum QKD optical link automatically'
        ],
        optionsRu: [
          'Асимметричная криптография быстрее шифрует поток данных, а симметричная подписывает сертификаты X.509',
          'Асимметричная криптография заменяет сертификаты сервера, а симметричная полностью предотвращает подмену DNS',
          'Асимметричная криптография обеспечивает обмен ключами и проверку подлинности без общего секрета, а симметричная быстро шифрует основной трафик',
          'Сочетание двух алгоритмов автоматически превращает канал в постквантовую оптическую линию QKD'
        ],
        answer: 2,
        expEn: 'Hybrid encryption leverages asymmetric primitives (Diffie-Hellman key exchange and signatures) for setup and fast symmetric ciphers for ongoing data transfer.',
        expRu: 'Гибридная схема использует асимметричные алгоритмы для аутентификации и согласования ключей, а быстрые симметричные шифры — для передачи основного объёма данных.'
      },
      {
        num: 39,
        section: 'M18–M19 Crypto & Protocols',
        topicRef: 'm18',
        qEn: 'Using asymmetric cryptography, Alice wants to send a message to Bob that guarantees BOTH confidentiality and sender non-repudiation. Which key-order rule must Alice follow?',
        qRu: 'Используя асимметричную криптографию, Алиса хочет отправить Бобу сообщение, обеспечив ОДНОВРЕМЕННО конфиденциальность и невозможность отказа от авторства. Какое правило порядка ключей должна применить Алиса?',
        options: [
          'Sign with Bob public key, then encrypt with Alice private key',
          'Encrypt with Alice public key, then sign with Bob private key',
          'Encrypt with Bob private key, then hash with MD5 without a signature',
          'Sign the hash with Alice private key, and encrypt with Bob public key'
        ],
        optionsRu: [
          'Подписать открытым ключом Боба, затем зашифровать закрытым ключом Алисы',
          'Зашифровать открытым ключом Алисы, затем подписать закрытым ключом Боба',
          'Зашифровать закрытым ключом Боба, затем вычислить хэш MD5 без подписи',
          'Подписать хэш закрытым ключом Алисы и зашифровать открытым ключом Боба'
        ],
        answer: 3,
        expEn: 'Signing with the sender private key proves authenticity and non-repudiation, while encrypting for the recipient public key ensures only Bob can decrypt.',
        expRu: 'Подпись закрытым ключом отправителя доказывает авторство, а шифрование открытым ключом получателя гарантирует, что прочитать сможет только Боб.'
      },
      {
        num: 40,
        section: 'M18–M19 Crypto & Protocols',
        topicRef: 'lec08',
        qEn: 'Why must web applications store user passwords with salted "Argon2" (or bcrypt) rather than fast hashes like SHA-256 or legacy MD5?',
        qRu: 'Почему веб-приложения должны хранить пароли пользователей с солью и алгоритмом «Argon2» (или bcrypt), а не с помощью быстрых хэшей вроде SHA-256 или устаревшего MD5?',
        options: [
          'Salted Argon2 adds per-user randomness and tunable memory/CPU cost to slow offline brute-force attacks, whereas SHA-256 is too fast and MD5 has practical collisions',
          'Argon2 allows the server to decrypt and email the plaintext password back to the user upon request',
          'SHA-256 produces identical hashes for all passwords shorter than 16 characters',
          'MD5 and SHA-1 require quantum computers to compute even a single digest on modern servers'
        ],
        optionsRu: [
          'Argon2 с солью добавляет случайность для каждого пользователя и высокую стоимость по памяти/CPU для замедления перебора, а SHA-256 слишком быстр и MD5 уязвим к коллизиям',
          'Argon2 позволяет серверу расшифровать пароль и отправить его пользователю по электронной почте',
          'SHA-256 выдаёт одинаковые хэши для всех паролей короче 16 символов',
          'Для вычисления даже одного хэша MD5 или SHA-1 на современных серверах требуется квантовый компьютер'
        ],
        answer: 0,
        expEn: 'Fast hashes let attackers test billions of guesses per second on GPUs (and MD5/SHA-1 suffered Flame/SHAttered collisions), whereas Argon2 resists rainbow tables and GPU cracking.',
        expRu: 'Быстрые хэши позволяют перебирать миллиарды паролей в секунду на GPU (а MD5 и SHA-1 скомпрометированы коллизиями), тогда как Argon2 с солью замедляет офлайн-взлом.'
      },
      {
        num: 41,
        section: 'M18–M19 Crypto & Protocols',
        topicRef: 'lec09',
        qEn: 'What cryptographic mistake allowed researchers in 2010 to extract Sony private ECDSA signing key for the PlayStation 3 (a trap that valid EDS systems like Kazakhstan NCC EDS strictly avoid)?',
        qRu: 'Какая криптографическая ошибка позволила исследователям в 2010 году извлечь закрытый ключ подписи ECDSA компании Sony для PlayStation 3 (чего строго избегают корректные системы ЭЦП, включая НУЦ РК)?',
        options: [
          'Sony used 4096-bit RSA keys instead of symmetric AES-128 keys for firmware signing',
          'Sony published its private key inside the Console TLS Certificate Transparency log',
          'Sony reused the same random nonce (k) across multiple ECDSA signatures instead of generating a fresh unpredictable value per signature',
          'Sony encrypted firmware updates using ChaCha20-Poly1305 with a 128-bit salt'
        ],
        optionsRu: [
          'Sony использовала 4096-битные ключи RSA вместо симметричного AES-128 для подписи прошивки',
          'Sony опубликовала свой закрытый ключ в журнале Certificate Transparency',
          'Sony повторно использовала одно и то же случайное число (nonce k) в нескольких подписях ECDSA вместо уникального значения для каждой подписи',
          'Sony шифровала обновления прошивки алгоритмом ChaCha20-Poly1305 со 128-битной солью'
        ],
        answer: 2,
        expEn: 'Reusing the ECDSA ephemeral nonce k in two different signatures allows anyone to solve two linear equations for the signer private key.',
        expRu: 'Повторное использование одноразового параметра k в двух подписях ECDSA позволяет алгебраически вычислить закрытый ключ подписывающего.'
      },
      {
        num: 42,
        section: 'M18–M19 Crypto & Protocols',
        topicRef: 'lec08',
        qEn: 'What problem did Certificate Transparency (CT) solve after the 2011 DigiNotar breach, and what certificate change does CA/Browser Forum Ballot SC-081 enforce?',
        qRu: 'Какую проблему решила технология Certificate Transparency (CT) после взлома DigiNotar (2011) и какое изменение вводит бюллетень CA/Browser Forum Ballot SC-081?',
        options: [
          'CT replaces OCSP and CRL with peer-to-peer DNS caching, while Ballot SC-081 extends certificate validity to 10 years',
          'CT forces public append-only logs so misissued certificates can be detected, while Ballot SC-081 progressively reduces maximum TLS certificate lifetimes down to 47 days by 2029',
          'CT encrypts private keys inside browser cookies, while Ballot SC-081 bans all ECDSA certificates immediately',
          'CT eliminates the root CA hierarchy completely, while Ballot SC-081 mandates self-signed certificates on public sites'
        ],
        optionsRu: [
          'CT заменяет OCSP и CRL на одноранговое кэширование DNS, а Ballot SC-081 продлевает срок сертификатов до 10 лет',
          'CT обязывает публиковать сертификаты в открытых журналах для выявления нелегитимного выпуска, а Ballot SC-081 поэтапно сокращает максимальный срок жизни TLS-сертификатов до 47 дней к 2029 году',
          'CT шифрует закрытые ключи в файлах cookie, а Ballot SC-081 немедленно запрещает все сертификаты ECDSA',
          'CT полностью отменяет иерархию корневых УЦ, а Ballot SC-081 требует самоподписанных сертификатов'
        ],
        answer: 1,
        expEn: 'CT makes unauthorized CA issuance visible via public logs, while Ballot SC-081 shrinks TLS certificate lifetimes (398 -> 200 -> 100 -> 47 days) to limit compromise impact.',
        expRu: 'CT делает несанкционированный выпуск сертификатов видимым в публичных логах, а Ballot SC-081 сокращает срок действия TLS-сертификатов (398 -> 200 -> 100 -> 47 дней) для снижения ущерба.'
      },
      {
        num: 43,
        section: 'M18–M19 Crypto & Protocols',
        topicRef: 'lec08',
        qEn: 'Which statement accurately describes NIST Post-Quantum Cryptography (PQC) standards and their transition timeline compared to Quantum Key Distribution (QKD)?',
        qRu: 'Какое утверждение точно описывает стандарты постквантовой криптографии NIST (PQC) и график перехода на них по сравнению с квантовым распределением ключей (QKD)?',
        options: [
          'NIST FIPS 203/204/205 (ML-KEM, ML-DSA, SLH-DSA) run on existing networks against Harvest-Now-Decrypt-Later threats, with RSA/ECC deprecated by 2030 and disallowed by 2035',
          'PQC algorithms require dedicated optical fiber photons like QKD and cannot run on standard internet routers',
          'NIST IR 8547 states that 2048-bit RSA remains quantum-safe indefinitely without migration',
          'ML-KEM is a slow password-hashing function intended to replace Argon2 and bcrypt in databases'
        ],
        optionsRu: [
          'Стандарты NIST FIPS 203/204/205 (ML-KEM, ML-DSA, SLH-DSA) работают в обычных сетях против угроз «перехвати сейчас — расшифруй потом», а RSA/ECC будут устаревшими к 2030 и запрещены к 2035 году',
          'Алгоритмы PQC требуют выделенных фотонных оптоволоконных линий, как QKD, и не работают на обычных маршрутизаторах',
          'NIST IR 8547 утверждает, что RSA-2048 навсегда остаётся квантово-устойчивым без необходимости миграции',
          'ML-KEM — это медленная функция хэширования паролей для замены Argon2 и bcrypt в базах данных'
        ],
        answer: 0,
        expEn: 'PQC provides mathematical quantum resistance in software on classical infrastructure (ML-KEM for key encapsulation, ML-DSA/SLH-DSA for signatures), whereas QKD relies on specialized quantum hardware.',
        expRu: 'PQC обеспечивает квантовую устойчивость математически на обычной сетевой инфраструктуре (ML-KEM, ML-DSA, SLH-DSA), тогда как QKD требует специализированного квантового оборудования.'
      },
      {
        num: 44,
        section: 'M18–M19 Crypto & Protocols',
        topicRef: 'lec09',
        qEn: 'How does the Double Ratchet protocol (used in Signal/WhatsApp) differ in security purpose from Homomorphic Encryption?',
        qRu: 'Чем протокол Double Ratchet (используемый в Signal/WhatsApp) по своему назначению отличается от гомоморфного шифрования?',
        options: [
          'Double Ratchet performs SQL queries on encrypted cloud tables, while Homomorphic Encryption rotates Wi-Fi WPA2 keys',
          'Double Ratchet disables forward secrecy to allow law enforcement archival, while Homomorphic Encryption hashes passwords',
          'Double Ratchet strips HMAC tags to save bandwidth, while Homomorphic Encryption replaces TLS 1.3 certificates',
          'Double Ratchet derives fresh per-message keys for forward secrecy, while Homomorphic Encryption lets servers compute on encrypted data without decrypting it'
        ],
        optionsRu: [
          'Double Ratchet выполняет SQL-запросы к зашифрованным таблицам, а гомоморфное шифрование обновляет ключи Wi-Fi WPA2',
          'Double Ratchet отключает прямую секретность для архивации переписки, а гомоморфное шифрование хэширует пароли',
          'Double Ratchet удаляет теги HMAC для экономии трафика, а гомоморфное шифрование заменяет сертификаты TLS 1.3',
          'Double Ratchet создаёт новый ключ для каждого сообщения ради прямой секретности, а гомоморфное шифрование позволяет вычислять над зашифрованными данными без их расшифровки'
        ],
        answer: 3,
        expEn: 'Double Ratchet advances symmetric and Diffie-Hellman keys every message so past/future messages stay protected; Homomorphic Encryption enables privacy-preserving computation (e.g., iOS 18 spam lookup) on ciphertext.',
        expRu: 'Double Ratchet обновляет ключи для каждого сообщения для прямой и пост-компромиссной секретности, а гомоморфное шифрование позволяет обрабатывать данные в зашифрованном виде.'
      },
      {
        num: 45,
        section: 'M18–M19 Crypto & Protocols',
        topicRef: 'm19',
        qEn: 'Why is a physical network TAP often preferred over a switch SPAN (port mirroring) session for high-throughput security monitoring and forensics?',
        qRu: 'Почему для высоконагруженного мониторинга безопасности и криминалистического захвата трафика физический ответвитель (TAP) часто предпочитают зеркалированию портов (SPAN)?',
        options: [
          'SPAN automatically encrypts mirrored packets with IPsec ESP, preventing Wireshark from reading payloads',
          'A passive TAP captures 100% of frames including physical-layer errors without dropping packets under switch CPU load',
          'A network TAP blocks suspicious outbound flows automatically like an inline NGFW',
          'SPAN works only on wireless access points and cannot mirror Gigabit Ethernet switch ports'
        ],
        optionsRu: [
          'SPAN автоматически шифрует зеркалируемый трафик по IPsec ESP, мешая анализу в Wireshark',
          'Пассивный TAP захватывает 100% кадров, включая ошибки физического уровня, без потерь пакетов при высокой нагрузке на коммутатор',
          'Сетевой TAP автоматически блокирует подозрительный исходящий трафик подобно NGFW',
          'SPAN работает только на беспроводных точках доступа и не поддерживает порты Gigabit Ethernet'
        ],
        answer: 1,
        expEn: 'Switch SPAN/RSPAN/ERSPAN shares switch backplane/CPU resources and drops malformed frames or oversubscribed bursts, whereas a TAP copies every signal bit faithfully.',
        expRu: 'Функция SPAN использует ресурсы коммутатора и может терять кадры при перегрузке или отбрасывать повреждённые кадры, тогда как TAP передаёт точную копию всех сигналов.'
      },
      {
        num: 46,
        section: 'M18–M19 Crypto & Protocols',
        topicRef: 'm19',
        qEn: 'Why is deploying NTP (UDP port 123) essential when aggregating Syslog (port 514) events from firewalls, routers, and servers?',
        qRu: 'Почему использование NTP (порт UDP 123) критически важно при централизованном сборе журналов Syslog (порт 514) с межсетевых экранов, маршрутизаторов и серверов?',
        options: [
          'NTP encrypts Syslog UDP packets so attackers cannot sniff log entries on the management VLAN',
          'NTP translates private RFC 1918 addresses into public timestamps inside NetFlow records',
          'Synchronized clocks enable accurate cross-device event correlation and forensic timeline reconstruction',
          'Syslog daemons refuse to open UDP port 514 unless an NTP stratum-1 GPS antenna is attached directly'
        ],
        optionsRu: [
          'NTP шифрует UDP-пакеты Syslog, защищая записи журналов от перехвата в VLAN управления',
          'NTP преобразует частные адреса RFC 1918 в публичные метки времени внутри записей NetFlow',
          'Синхронизированное время позволяет точно сопоставлять события разных устройств и восстанавливать хронологию инцидентов',
          'Службы Syslog отказываются открывать порт UDP 514 без прямого подключения GPS-антенны NTP stratum-1'
        ],
        answer: 2,
        expEn: 'Without a common accurate time source (NTP), log timestamps across security devices drift apart, making real-time correlation and incident forensics unreliable.',
        expRu: 'Без единого точного источника времени (NTP) метки времени на разных устройствах расходятся, что нарушает корреляцию событий и расследование инцидентов.'
      },
      {
        num: 47,
        section: 'M18–M19 Crypto & Protocols',
        topicRef: 'm19',
        qEn: 'Why do security guidelines require replacing SNMPv1/v2c with SNMPv3 (authPriv) for device polling and traps on UDP ports 161 and 162?',
        qRu: 'Почему требования безопасности предписывают заменить SNMPv1/v2c на SNMPv3 (authPriv) для опроса устройств и отправки уведомлений (traps) по портам UDP 161 и 162?',
        options: [
          'SNMPv1/v2c send community strings and management data in cleartext, whereas SNMPv3 authPriv adds message authentication and encryption',
          'SNMPv1/v2c operate only over TCP and therefore trigger false-positive SYN flood alerts',
          'SNMPv3 automatically patches firmware vulnerabilities on managed switches without rebooting',
          'SNMPv3 disables port 161 entirely so attackers cannot discover managed network interfaces'
        ],
        optionsRu: [
          'SNMPv1/v2c передают строки community и данные управления открытым текстом, а SNMPv3 authPriv добавляет аутентификацию и шифрование сообщений',
          'SNMPv1/v2c работают только поверх TCP и вызывают ложные срабатывания защиты от SYN-флуда',
          'SNMPv3 автоматически устраняет уязвимости прошивки управляемых коммутаторов без перезагрузки',
          'SNMPv3 полностью отключает порт 161, скрывая управляемые сетевые интерфейсы от злоумышленников'
        ],
        answer: 0,
        expEn: 'Legacy SNMPv1/v2c expose plaintext community strings to passive sniffing; SNMPv3 authPriv protects management confidentiality and integrity.',
        expRu: 'Устаревшие версии SNMPv1/v2c передают community-строки в открытом виде, тогда как режим SNMPv3 authPriv обеспечивает конфиденциальность и целостность управления.'
      },
      {
        num: 48,
        section: 'M18–M19 Crypto & Protocols',
        topicRef: 'm19',
        qEn: 'Why do enterprise site-to-site VPNs overwhelmingly deploy IPsec ESP (Protocol 50) in Tunnel mode rather than IPsec AH (Protocol 51)?',
        qRu: 'Почему корпоративные VPN типа «сайт–сайт» в подавляющем большинстве случаев используют IPsec ESP (протокол 50) в туннельном режиме вместо IPsec AH (протокол 51)?',
        options: [
          'AH requires manual pre-shared AES keys for every TCP port, whereas ESP uses zero keys',
          'AH is restricted to IPv6 networks only, whereas ESP works exclusively with IPv4 broadcast traffic',
          'ESP compresses traffic to double WAN link speed, whereas AH increases packet size by 500%',
          'ESP encrypts the payload and inner IP header while supporting NAT traversal, whereas AH offers no encryption and breaks across NAT'
        ],
        optionsRu: [
          'AH требует ручного ввода отдельных ключей AES для каждого TCP-порта, тогда как ESP обходится без ключей',
          'AH ограничен только сетями IPv6, а ESP работает исключительно с широковещательным трафиком IPv4',
          'ESP сжимает трафик для удвоения скорости канала WAN, а AH увеличивает размер пакета в пять раз',
          'ESP шифрует полезную нагрузку и внутренний IP-заголовок и совместим с NAT, тогда как AH не шифрует данные и нарушается при прохождении через NAT'
        ],
        answer: 3,
        expEn: 'AH authenticates the outer IP header (which NAT modifies, breaking the integrity check) and provides no confidentiality, whereas ESP encrypts data and supports NAT-T (UDP 4500).',
        expRu: 'AH подписывает внешний IP-заголовок (что ломается при трансляции NAT) и не даёт шифрования, а ESP шифрует трафик и поддерживает NAT-T (UDP 4500).'
      },
      {
        num: 49,
        section: 'M18–M19 Crypto & Protocols',
        topicRef: 'm19',
        qEn: 'Which traffic pattern on a monitored network most strongly indicates covert DNS or ICMP tunneling for C2 or data exfiltration?',
        qRu: 'Какой шаблон трафика в контролируемой сети наиболее явно указывает на скрытый туннель DNS или ICMP для управления (C2) или эксфильтрации данных?',
        options: [
          'Periodic NTP time synchronization requests to pool.ntp.org every few hours on UDP port 123',
          'Burst of short 64-byte ICMP echo requests during an administrator ping test to the default gateway',
          'High volume of long, high-entropy subdomain queries (e.g., TXT/A records) to an unusual domain or oversized binary ICMP payloads',
          'Standard TLS 1.3 handshakes on TCP port 443 to major content delivery networks'
        ],
        optionsRu: [
          'Периодические запросы синхронизации времени NTP к pool.ntp.org раз в несколько часов по порту UDP 123',
          'Короткая серия 64-байтовых запросов ICMP echo во время проверки доступности шлюза администратором',
          'Большое количество длинных поддоменных запросов с высокой энтропией (TXT/A) к необычному домену или нетипично объёмная двоичная нагрузка в ICMP',
          'Стандартные рукопожатия TLS 1.3 по порту TCP 443 к крупным сетям доставки контента (CDN)'
        ],
        answer: 2,
        expEn: 'Tunneling tools encode arbitrary data into subdomain labels or ICMP echo data fields, producing unusually long, high-entropy, high-frequency queries or oversized payloads.',
        expRu: 'Инструменты туннелирования кодируют данные в имена поддоменов или поле данных ICMP, создавая длинные запросы с высокой энтропией либо аномально большие ICMP-пакеты.'
      },
      {
        num: 50,
        section: 'M18–M19 Crypto & Protocols',
        topicRef: 'm19',
        qEn: 'How does perimeter Network Address Translation (NAT) complicate NetFlow analysis and forensic host attribution?',
        qRu: 'Каким образом периметровая трансляция сетевых адресов (NAT) усложняет анализ NetFlow и установление внутреннего узла при расследовании инцидента?',
        options: [
          'NAT strips TCP/UDP destination port numbers from all NetFlow templates by design',
          'Rewriting private source IPs to shared public IPs masks the originating internal host in outside-interface NetFlow unless inside flows or NAT logs are correlated',
          'NAT encrypts NetFlow export packets using the router private key so collectors cannot parse them',
          'NAT converts all outbound IPv4 traffic into ICMPv6 Neighbor Discovery messages'
        ],
        optionsRu: [
          'NAT по стандарту удаляет номера портов назначения TCP/UDP из всех шаблонов NetFlow',
          'Подмена частных адресов источника общими публичными IP скрывает исходный внутренний узел во внешнем NetFlow без сопоставления с внутренними потоками или логами NAT',
          'NAT шифрует экспортируемые пакеты NetFlow закрытым ключом маршрутизатора, не давая коллектору их разобрать',
          'NAT преобразует весь исходящий трафик IPv4 в сообщения ICMPv6 Neighbor Discovery'
        ],
        answer: 1,
        expEn: 'While NAT hides internal addressing from external attackers, outside NetFlow sees only the translated public IP, requiring inside-interface NetFlow or NAT translation logs for attribution.',
        expRu: 'Хотя NAT затрудняет внешний выбор цели, во внешнем NetFlow виден лишь публичный IP-адрес, поэтому для расследования нужны логи NAT или сбор NetFlow на внутреннем интерфейсе.'
      }
    ]
  });
})();
