(function () {
  'use strict';

  window.CSF_TOPICS = window.CSF_TOPICS || [];

  // =========================================================================
  // M07 — THE WINDOWS OPERATING SYSTEM
  // =========================================================================
  window.CSF_TOPICS.push({
    id: 'm07',
    part: 'part2',
    code: 'M07',
    lectures: ['L10'],
    titleEn: 'The Windows Operating System',
    titleRu: 'Операционная система Windows',
    summaryEn: 'Comprehensive textbook guide to Windows internals and security: evolution from MS-DOS to Windows NT, 32-bit vs 64-bit addressing, HAL and Kernel Mode vs User Mode (including the July 2024 CrowdStrike BSOD), BIOS/MBR vs UEFI/GPT/ESP boot sequence and KMCS, Registry hives and autostart persistence, NTFS internals (MFT, MACE, Alternate Data Streams, secure wipe), Task Manager/Resource Monitor/Event Viewer, Windows CLI/PowerShell/WMI, and account hardening plus Windows 10 EOL (October 2025).',
    summaryRu: 'Исчерпывающий конспект по устройству и безопасности Windows: эволюция от MS-DOS к Windows NT, 32- и 64-битная адресация, HAL и режимы Kernel Mode / User Mode (включая сбой CrowdStrike в июле 2024), загрузка BIOS/MBR против UEFI/GPT/ESP и KMCS, кусты реестра и закрепление в автозапуске, внутреннее устройство NTFS (MFT, MACE, альтернативные потоки данных ADS, безопасное стирание), инструменты мониторинга, CLI/PowerShell/WMI, укрепление учётных записей и окончание поддержки Windows 10 (октябрь 2025).',
    tags: ['windows', 'ms-dos', 'windows-nt', 'hal', 'kernel-mode', 'user-mode', 'uefi', 'bcd', 'kmcs', 'registry', 'ntfs', 'mft', 'mace', 'ads', 'powershell', 'wmi', 'netstat', 'icacls', 'uac'],
    sections: [
      {
        id: 'm07-1',
        num: '7.1',
        titleEn: 'Evolution from MS-DOS to Windows NT & 32-Bit (x86) vs 64-Bit (x64)',
        titleRu: 'Эволюция от MS-DOS к Windows NT и разрядность 32 бита (x86) против 64 бит (x64)',
        en: '<p><strong>DOS (Disk Operating System)</strong> originally enabled storage disks to read/write files and provided a basic filesystem. Microsoft licensed and marketed <strong>MS-DOS</strong> as a command-line, single-user, single-tasking OS. Early graphical releases such as <strong>Windows 1.0 (1985)</strong> were merely a GUI shell running on top of MS-DOS—MS-DOS still controlled the underlying hardware directly.</p>' +
            '<p>Modern Windows versions (Windows 7, 8, 10, 11, and Windows Server) are built on <strong>Windows NT ("New Technologies")</strong>. Unlike early GUI shells, Windows NT is a complete, multi-user, preemptive multitasking operating system that controls hardware directly and enforces file-level security (NTFS ACLs)—which is why enterprises adopted NT. Consequently, Windows 10 and 11 are <strong>NOT</strong> disk operating systems; the modern <code>cmd.exe</code> prompt only resembles MS-DOS visually while executing as a Windows subsystem.</p>' +
            '<p><strong>32-Bit (x86) vs 64-Bit (x64) Architecture:</strong> Bit width defines how many bits are used for memory addresses. A 32-bit processor provides 2<sup>32</sup> addresses—allowing 32-bit Windows to address slightly under <strong>4 GB of RAM</strong> (and up to 4 GB per process). A 64-bit OS uses 64-bit pointers (theoretically 16.8 million TB; up to <strong>8 TB per process</strong> in Cisco course metrics)—not merely "twice as much," because each added bit doubles the address space. Beginning with <strong>Windows XP</strong>, Microsoft offered a 64-bit edition. Compatibility is strictly one-way: 64-bit Windows runs 32-bit programs via the <strong>WOW64</strong> compatibility subsystem (storing 64-bit apps in <code>C:\\Program Files</code> and 32-bit apps in <code>C:\\Program Files (x86)</code>), whereas 64-bit programs cannot run on 32-bit OS/hardware.</p>',
        ru: '<p><strong>DOS (Disk Operating System)</strong> изначально обеспечивала чтение и запись файлов на диски и базовую файловую систему. Microsoft выпустила <strong>MS-DOS</strong> с командной строкой: один пользователь, одна задача. Ранние версии вроде <strong>Windows 1.0 (1985)</strong> были всего лишь графической оболочкой поверх MS-DOS — реальным железом по-прежнему управляла DOS.</p>' +
            '<p>Современные выпуски (Windows 7, 8, 10, 11, Server) построены на архитектуре <strong>Windows NT («New Technologies»)</strong>. Это самостоятельная многопользовательская и многозадачная ОС, которая напрямую управляет оборудованием и обеспечивает защиту файлов (ACL в NTFS), благодаря чему бизнес перешёл на NT. Поэтому Windows 10/11 <strong>не являются</strong> дисковыми ОС, а окно <code>cmd.exe</code> лишь внешне напоминает MS-DOS.</p>' +
            '<p><strong>Разрядность 32 бита (x86) против 64 бит (x64):</strong> 32-битный адрес даёт 2<sup>32</sup> ячеек — чуть меньше <strong>4 ГБ ОЗУ</strong> (до 4 ГБ на один процесс). 64 бита теоретически дают 16,8 млн ТБ (по курсу до <strong>8 ТБ на процесс</strong>) — каждый новый бит удваивает адресное пространство. Первой редакцией Windows с 64-битной версией стала <strong>Windows XP</strong>. Совместимость односторонняя: 64-битная Windows запускает 32-битные программы через подсистему <strong>WOW64</strong> (64-битное ПО ставится в <code>C:\\Program Files</code>, 32-битное — в <code>C:\\Program Files (x86)</code>), а 64-битные программы на 32-битной системе работать не могут.</p>',
        table: {
          captionEn: '32-Bit (x86) vs 64-Bit (x64) Windows Comparison',
          captionRu: 'Сравнение 32-битной (x86) и 64-битной (x64) версий Windows',
          headersEn: ['Feature', '32-Bit (x86)', '64-Bit (x64)'],
          headersRu: ['Характеристика', '32 бита (x86)', '64 бита (x64)'],
          rows: [
            ['RAM Address Limit', 'Slightly under 4 GB total RAM', 'Terabytes of RAM (8 TB per process in course)'],
            ['First Windows Edition', 'Windows NT / 95 era', 'Windows XP (first 64-bit edition)'],
            ['Program Directories', 'C:\\Program Files only', 'C:\\Program Files (64-bit) & C:\\Program Files (x86) (32-bit)'],
            ['Backward Compatibility', 'Runs 32-bit (and legacy 16-bit) apps', 'Runs both 64-bit and 32-bit apps (via WOW64)'],
            ['Forward Compatibility', 'CANNOT run 64-bit applications', 'Native 64-bit execution + hardware DEP/ASLR benefits']
          ]
        },
        trap: {
          en: 'Exam Trap: "Windows 10 is a disk operating system" is ALWAYS FALSE (modern Windows is built on NT). Also, the first 64-bit Windows was Windows XP—NOT Windows NT and NOT Windows 7.',
          ru: 'Ловушка экзамена: утверждение «Windows 10 — дисковая ОС» всегда ложно; основа современных Windows — ядро NT. Первой 64-битной Windows стала XP (а не NT и не Windows 7).'
        },
        hook: {
          en: 'Memory Hook: Early Windows = skin over MS-DOS; Modern Windows = NT core. First 64-bit = XP. Each bit doubles RAM addresses.',
          ru: 'Крючок: ранняя Windows = оболочка над MS-DOS; современная = ядро NT. Первая 64-битная = XP. Каждый бит удваивает число адресов.'
        }
      },
      {
        id: 'm07-2',
        num: '7.2',
        titleEn: 'Windows Layered Architecture: HAL, Kernel Mode vs User Mode & CrowdStrike BSOD (2024)',
        titleRu: 'Слоистая архитектура Windows: HAL, Kernel Mode и User Mode, сбой CrowdStrike (2024)',
        en: '<p>Because Windows runs on thousands of different CPU, motherboard, and peripheral combinations, it separates generic OS logic from hardware specifics using a strict layered architecture (from top to bottom):</p>' +
            '<ol>' +
            '<li><strong>Applications:</strong> browsers, Office, games, user utilities.</li>' +
            '<li><strong>Windows API:</strong> documented system functions applications call to request OS services (never talking to hardware directly).</li>' +
            '<li><strong>User-Mode Drivers:</strong> drivers running safely in restricted user space (e.g., printer/USB peripheral drivers).</li>' +
            '<li><strong>OS Kernel &amp; Kernel/File System Drivers:</strong> the <strong>Kernel</strong> is the core of the OS—it schedules CPU threads, manages RAM, handles I/O requests, and provisions hardware resources.</li>' +
            '<li><strong>HAL (Hardware Abstraction Layer):</strong> software mediating all communication between the kernel and physical hardware, translating generic kernel calls into chipset-specific commands.</li>' +
            '<li><strong>Hardware:</strong> physical CPU, memory, disks, NICs.</li>' +
            '</ol>' +
            '<p><em>Note:</em> Users interact with the <strong>Shell</strong> (Explorer GUI, PowerShell, CMD), not directly with the kernel.</p>' +
            '<p><strong>Kernel Mode vs User Mode &amp; CrowdStrike BSOD (July 2024, L10):</strong> The CPU enforces two privilege domains. In <strong>User Mode</strong>, each application gets an isolated process and private virtual address space; it cannot execute privileged CPU instructions or touch hardware directly—so a bug crashes only that app. In <strong>Kernel Mode</strong>, OS code, file system drivers, and kernel drivers share a single unrestricted address space with direct hardware access. Any invalid memory write in kernel mode halts the entire OS with a <strong>Blue Screen of Death (BSOD)</strong>. In <strong>July 2024</strong>, a defective kernel-mode channel update pushed by <strong>CrowdStrike Falcon</strong> caused an out-of-bounds memory read inside the Windows kernel driver, triggering worldwide BSOD loops across ~8.5 million Windows hosts (airlines, banks, hospitals)—proving why kernel-space code requires extreme validation and staged rollouts.</p>',
        ru: '<p>Чтобы Windows работала на тысячах комбинаций оборудования, её архитектура выстроена слоями сверху вниз:</p>' +
            '<ol>' +
            '<li><strong>Приложения (Applications):</strong> браузер, Word, игры и пользовательские программы.</li>' +
            '<li><strong>Windows API:</strong> набор функций, через которые приложения запрашивают услуги ОС (напрямую к железу или HAL они не обращаются).</li>' +
            '<li><strong>Драйверы пользовательского режима (User-Mode Drivers):</strong> безопасные драйверы периферии без доступа к ядру.</li>' +
            '<li><strong>Ядро ОС и драйверы ядра / ФС:</strong> <strong>Ядро (kernel)</strong> — центр ОС, оно управляет вводом-выводом, памятью, процессами и распределяет ресурсы оборудования.</li>' +
            '<li><strong>HAL (Hardware Abstraction Layer):</strong> слой абстракции оборудования — переводит общие запросы ядра на язык конкретных чипов и плат.</li>' +
            '<li><strong>Оборудование (Hardware):</strong> процессор, ОЗУ, диски, сетевые карты.</li>' +
            '</ol>' +
            '<p><em>Важно:</em> с пользователем общается <strong>оболочка (shell)</strong>, а не ядро напрямую.</p>' +
            '<p><strong>Kernel Mode против User Mode и сбой CrowdStrike (июль 2024, L10):</strong> Процессор разделяет два уровня привилегий. В <strong>User Mode</strong> каждая программа получает свой процесс и изолированную память без прямого доступа к железу — сбой закрывает лишь само приложение. В <strong>Kernel Mode</strong> ядро и драйверы ядра делят одно общее адресное пространство с неограниченным доступом к памяти и оборудованию — любая ошибка вызывает крах всей системы (<strong>BSOD, «синий экран»</strong>). В <strong>июле 2024 года</strong> дефектное обновление конфигурации драйвера ядра <strong>CrowdStrike Falcon</strong> вызвало глобальный цикл BSOD на миллионах систем Windows (аэропорты, банки, клиники), наглядно показав цену ошибок в пространстве ядра.</p>',
        table: {
          captionEn: 'User Mode vs Kernel Mode Architecture Comparison',
          captionRu: 'Сравнение пользовательского режима (User Mode) и режима ядра (Kernel Mode)',
          headersEn: ['Property', 'User Mode', 'Kernel Mode'],
          headersRu: ['Параметр', 'User Mode (Пользовательский)', 'Kernel Mode (Режим ядра)'],
          rows: [
            ['Components Running', 'User apps, Windows API, user-mode drivers', 'OS kernel, kernel-mode drivers, file system drivers, HAL'],
            ['Hardware Access', 'Indirect only (via OS system calls)', 'Direct and unrestricted'],
            ['Address Space', 'Private isolated virtual memory per process', 'Single shared address space across all kernel code'],
            ['CPU Instructions', 'Non-privileged subset', 'All privileged hardware instructions'],
            ['Result of Crash', 'Application terminates; OS continues safely', 'Entire OS halts (BSOD / Stop error)']
          ]
        },
        trap: {
          en: 'Exam Trap: Drivers are NOT exclusively kernel mode—drivers exist in BOTH user mode and kernel mode. Applications NEVER talk directly to HAL; requests pass through Windows API and the kernel.',
          ru: 'Ловушка экзамена: драйверы бывают в ОБОИХ режимах (и в User Mode, и в Kernel Mode). Приложения никогда не общаются с HAL напрямую — запросы идут через Windows API и ядро.'
        },
        hook: {
          en: 'Memory Hook: User Mode = guests in your house (cannot touch the fuse box). Kernel Mode = technician with keys to the main breaker (one slip blacks out the whole house).',
          ru: 'Крючок: User Mode — гости в квартире (пользуются мебелью, но не лезут в щиток). Kernel Mode — хозяин с ключами от электрощитка: одна ошибка обесточит весь дом.'
        }
      },
      {
        id: 'm07-3',
        num: '7.3',
        titleEn: 'Boot Process: BIOS/MBR vs UEFI/GPT/ESP & Windows Boot Chain (KMCS)',
        titleRu: 'Процесс загрузки: BIOS/MBR против UEFI/GPT/ESP и цепочка Windows (KMCS)',
        en: '<p><strong>Firmware Stage — Legacy BIOS vs Modern UEFI:</strong> When power turns on, firmware initializes the machine before any OS loads:</p>' +
            '<ul>' +
            '<li><strong>BIOS (Basic Input/Output System, early 1980s):</strong> initializes basic hardware, executes <strong>POST</strong> (Power-On Self-Test), and as its final step searches storage disks for the <strong>MBR (Master Boot Record)</strong>—a small boot sector containing partition layout and bootstrap code that locates the OS.</li>' +
            '<li><strong>UEFI (Unified Extensible Firmware Interface):</strong> modern replacement for BIOS. UEFI stores boot code inside firmware, enters <strong>64-bit protected mode</strong> directly (skipping legacy 16-bit real mode limitations), uses <strong>GPT (GUID Partition Table)</strong> disks, and loads <code>.efi</code> boot executables from the dedicated <strong>EFI System Partition (ESP)</strong>—supporting cryptographic verification (Secure Boot).</li>' +
            '</ul>' +
            '<p><strong>Windows Boot Chain:</strong></p>' +
            '<ol>' +
            '<li><code>Bootmgr.exe</code> (Windows Boot Manager) switches the CPU from real mode to protected mode (on legacy systems) and reads the <strong>BCD (Boot Configuration Data)</strong> store to determine whether this is a cold boot or a wake from hibernation.</li>' +
            '<li><strong>Cold Boot Path:</strong> <code>Winload.exe</code> (or <code>winload.efi</code>) loads core boot drivers and writes hardware configuration into the Registry &rarr; <strong>KMCS (Kernel-Mode Code Signing)</strong> verifies that every kernel-mode driver has a valid digital signature &rarr; <code>Ntoskrnl.exe</code> initializes the Windows kernel and HAL &rarr; <strong>SMSS (Session Manager Subsystem)</strong> reads Registry settings to build the user session environment and starts <code>Winlogon.exe</code>.</li>' +
            '<li><strong>Hibernation Resume Path:</strong> If waking from hibernation, BCD invokes <code>Winresume.exe</code>, which reads the saved RAM image directly from <code>Hiberfil.sys</code>.</li>' +
            '</ol>',
        ru: '<p><strong>Этап прошивки — устаревший BIOS против современного UEFI:</strong> Сразу после включения питания управление берёт прошивка материнской платы:</p>' +
            '<ul>' +
            '<li><strong>BIOS (с начала 1980-х):</strong> инициализирует базовое железо, проводит самотестирование <strong>POST</strong> (Power-On Self-Test) и последним шагом ищет на диске <strong>MBR (Master Boot Record)</strong> — загрузочный сектор с таблицей разделов и кодом поиска ОС.</li>' +
            '<li><strong>UEFI:</strong> современная замена BIOS. Хранит загрузочный код в прошивке, сразу переходит в <strong>защищённый 64-битный режим</strong>, работает с дисками <strong>GPT</strong> и загружает файлы <code>.efi</code> со специального системного раздела <strong>ESP (EFI System Partition)</strong>, поддерживая проверку цифровых подписей (Secure Boot).</li>' +
            '</ul>' +
            '<p><strong>Цепочка загрузки Windows:</strong></p>' +
            '<ol>' +
            '<li><code>Bootmgr.exe</code> переключает процессор в защищённый режим (при legacy-загрузке) и считывает базу <strong>BCD (Boot Configuration Data)</strong>, определяя: холодный старт или выход из гибернации.</li>' +
            '<li><strong>Холодный старт:</strong> <code>Winload.exe</code> (<code>winload.efi</code>) загружает базовые компоненты и записывает конфигурацию оборудования в реестр &rarr; <strong>KMCS (Kernel-Mode Code Signing)</strong> проверяет цифровые подписи всех драйверов ядра &rarr; <code>Ntoskrnl.exe</code> запускает ядро Windows и HAL &rarr; <strong>SMSS (Session Manager Subsystem)</strong> по реестру подготавливает среду пользователя и запускает <code>Winlogon.exe</code>.</li>' +
            '<li><strong>Выход из гибернации:</strong> BCD передаёт управление <code>Winresume.exe</code>, который восстанавливает сохранённую память из файла <code>Hiberfil.sys</code>.</li>' +
            '</ol>',
        table: {
          captionEn: 'Windows Boot Components & Exact Exam Functions',
          captionRu: 'Компоненты загрузки Windows и их точные функции на экзамене',
          headersEn: ['Component', 'Boot Role'],
          headersRu: ['Компонент', 'Роль при загрузке'],
          rows: [
            ['BIOS / POST / MBR', 'Legacy initialization, hardware self-test, searches disk for Master Boot Record'],
            ['UEFI / GPT / ESP', 'Modern 64-bit firmware, loads .efi binaries from EFI System Partition (ESP)'],
            ['Bootmgr.exe & BCD', 'Reads Boot Configuration Data; branches to cold boot or hibernation resume'],
            ['Winload.exe & KMCS', 'Writes hardware config to Registry; KMCS enforces signed kernel drivers'],
            ['Ntoskrnl.exe & SMSS', 'Starts kernel & HAL; SMSS configures user environment & launches Winlogon.exe'],
            ['Winresume.exe & Hiberfil.sys', 'Resumes system directly from saved RAM hibernation file']
          ]
        },
        code: {
          label: 'Inspecting Windows Boot Configuration Data (Admin CMD)',
          content: 'C:\\Windows\\system32> bcdedit /enum\n\nWindows Boot Manager\n--------------------\nidentifier              {bootmgr}\ndevice                  partition=\\Device\\HarddiskVolume1\npath                    \\EFI\\MICROSOFT\\BOOT\\BOOTMGFW.EFI\n\nWindows Boot Loader\n-------------------\nidentifier              {current}\npath                    \\WINDOWS\\system32\\winload.efi\ndescription             Windows 11'
        },
        trap: {
          en: 'Exam Trap: User settings are stored in the Registry, NOT in boot.ini or Control Panel. Memorize exact pairs: BIOS -> MBR; UEFI -> .efi from ESP; KMCS -> checks driver signatures; Winresume.exe -> Hiberfil.sys; Ntoskrnl.exe -> kernel and HAL.',
          ru: 'Ловушка экзамена: пользовательские настройки лежат в реестре, а не в boot.ini или Control Panel. Запомните точные пары: BIOS -> MBR; UEFI -> .efi из ESP; KMCS -> подписи драйверов; Winresume.exe -> Hiberfil.sys; Ntoskrnl.exe -> ядро и HAL.'
        }
      },
      {
        id: 'm07-4',
        num: '7.4',
        titleEn: 'Windows Registry: 5 Root Hives, Physical Hive Files & Forensic Artifacts',
        titleRu: 'Реестр Windows: 5 корневых кустов, файлы на диске и следы для криминалистики',
        en: '<p>The <strong>Windows Registry</strong> is a central hierarchical database storing hardware configuration, installed applications, user preferences, security policies, and device history. Its hierarchy runs: <strong>Hive &rarr; Key &rarr; Subkey &rarr; Value</strong>, and keys can nest up to <strong>512 levels deep</strong>. Values use specific data types: <code>REG_SZ</code> (human-readable strings), <code>REG_DWORD</code> (32-bit numbers or boolean flags), and <code>REG_BINARY</code> (raw binary/numeric data).</p>' +
            '<p><strong>The Five Logical Root Hives:</strong></p>' +
            '<ul>' +
            '<li><code>HKEY_LOCAL_MACHINE (HKLM)</code>: system-wide hardware, drivers, OS settings, and services. On disk inside <code>C:\\Windows\\System32\\config\\</code>, HKLM maps to five critical physical hive files: <strong>SAM</strong> (local user accounts/hashes), <strong>SYSTEM</strong> (hardware/boot/services), <strong>SECURITY</strong> (local security/audit policies), <strong>SOFTWARE</strong> (installed apps/settings), and <strong>DEFAULT</strong> (default user profile template).</li>' +
            '<li><code>HKEY_CURRENT_USER (HKCU)</code>: settings and autostart keys for the currently logged-on user (linked from <code>NTUSER.DAT</code>).</li>' +
            '<li><code>HKEY_USERS (HKU)</code>: information for all user accounts and profiles on the host.</li>' +
            '<li><code>HKEY_CLASSES_ROOT (HKCR)</code>: file extension associations and <strong>OLE</strong> (Object Linking and Embedding) registrations.</li>' +
            '<li><code>HKEY_CURRENT_CONFIG (HKCC)</code>: current hardware profile gathered at the most recent boot.</li>' +
            '</ul>' +
            '<p><strong>Security Limits &amp; Forensics:</strong> Administrators <strong>cannot create new root hives</strong>; modifying keys requires Administrator privileges via <code>regedit.exe</code> (or <code>reg.exe</code>), and a small typo can render Windows unbootable. Forensically, analysts inspect the Registry to recover <strong>all USB storage devices ever connected (including serial numbers)</strong>, recently opened files (MRU lists), network profiles, and malware persistence.</p>',
        ru: '<p><strong>Реестр Windows</strong> — центральная иерархическая база данных сведений о железе, программах, пользователях, службах и параметрах безопасности. Иерархия: <strong>Куст (Hive) &rarr; Ключ (Key) &rarr; Подключ (Subkey) &rarr; Значение (Value)</strong>, глубина вложенности — до <strong>512 уровней</strong>. Основные типы значений: <code>REG_SZ</code> (строки), <code>REG_DWORD</code> (32-битные числа и логические флаги) и <code>REG_BINARY</code> (сырые двоичные данные).</p>' +
            '<p><strong>Пять логических корневых кустов (Hives):</strong></p>' +
            '<ul>' +
            '<li><code>HKEY_LOCAL_MACHINE (HKLM)</code>: общесистемная информация (оборудование, драйверы, службы). На диске в папке <code>C:\\Windows\\System32\\config\\</code> хранятся пять физических файлов кустов: <strong>SAM</strong> (локальные учётки и хеши), <strong>SYSTEM</strong> (железо, загрузка, службы), <strong>SECURITY</strong> (политики безопасности/аудита), <strong>SOFTWARE</strong> (установленное ПО) и <strong>DEFAULT</strong> (профиль по умолчанию).</li>' +
            '<li><code>HKEY_CURRENT_USER (HKCU)</code>: настройки и автозагрузка текущего вошедшего пользователя (из <code>NTUSER.DAT</code>).</li>' +
            '<li><code>HKEY_USERS (HKU)</code>: все учётные записи и профили пользователей на данном компьютере.</li>' +
            '<li><code>HKEY_CLASSES_ROOT (HKCR)</code>: сопоставление расширений файлов и регистрации <strong>OLE</strong> (встраивание объектов).</li>' +
            '<li><code>HKEY_CURRENT_CONFIG (HKCC)</code>: текущий профиль оборудования при последней загрузке.</li>' +
            '</ul>' +
            '<p><strong>Ограничения и криминалистика:</strong> Новые корневые кусты <strong>создавать нельзя</strong>; менять ключи через <code>regedit.exe</code> может только администратор, а ошибка правки способна вывести ОС из строя. Для расследований реестр бесценен: в нём сохраняются <strong>все подключавшиеся USB-устройства с серийными номерами</strong>, списки открывавшихся документов и следы вредоносов.</p>',
        table: {
          captionEn: 'The 5 Registry Root Hives & Core Value Types',
          captionRu: 'Пять корневых кустов реестра Windows и типы значений',
          headersEn: ['Hive / Type', 'Contents / Purpose'],
          headersRu: ['Куст / тип', 'Содержимое и назначение'],
          rows: [
            ['HKEY_LOCAL_MACHINE (HKLM)', 'System-wide hardware, drivers, services (backed by SAM, SYSTEM, SECURITY, SOFTWARE, DEFAULT)'],
            ['HKEY_CURRENT_USER (HKCU)', 'Currently logged-in user profile and user-specific autostart'],
            ['HKEY_USERS (HKU)', 'All user accounts and profiles stored on the host'],
            ['HKEY_CLASSES_ROOT (HKCR)', 'OLE registrations and file association classes'],
            ['HKEY_CURRENT_CONFIG (HKCC)', 'Active hardware profile loaded at last boot'],
            ['REG_SZ / REG_DWORD / REG_BINARY', 'String values / 32-bit numbers & booleans / raw binary data']
          ]
        },
        trap: {
          en: 'Exam Trap: Can an administrator create a new root hive in the Windows Registry? NO—new hives cannot be created, only keys/subkeys/values inside the 5 existing root hives.',
          ru: 'Ловушка экзамена: можно ли создать новый корневой куст (hive) в реестре? НЕТ — новые hives создавать нельзя, администратор редактирует только ключи и значения внутри пяти существующих.'
        }
      },
      {
        id: 'm07-5',
        num: '7.5',
        titleEn: 'Autostart Persistence (Run / RunOnce) & Safe Configuration via msconfig',
        titleRu: 'Автозапуск (Run / RunOnce), закрепление вредоносов и утилита msconfig',
        en: '<p>Attackers who compromise an endpoint rarely break in through the front door twice—they write persistence entries into Windows autostart locations so their payload launches automatically after reboot or logon. Two Registry hives govern standard Registry autostart:</p>' +
            '<ul>' +
            '<li><strong><code>HKEY_LOCAL_MACHINE (HKLM)</code>:</strong> starts services and applications at <strong>every system boot</strong> for all users (e.g., <code>HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run</code>).</li>' +
            '<li><strong><code>HKEY_CURRENT_USER (HKCU)</code>:</strong> starts applications <strong>only when that specific user logs on</strong> (does not require admin privileges to write, making it a favorite malware target).</li>' +
            '</ul>' +
            '<p><strong>Five Autostart Registry Keys to Know:</strong> <code>Run</code> (runs every boot/logon), <code>RunOnce</code> (runs once and deletes itself), <code>RunServices</code>, <code>RunServicesOnce</code>, and <code>Userinit</code> (executes during user logon initialization).</p>' +
            '<p><strong><code>msconfig</code> (System Configuration):</strong> Because manual edits in <code>regedit.exe</code> are error-prone, <code>msconfig</code> provides a much safer interface for troubleshooting startup issues across five tabs: <strong>General</strong> (<em>Normal</em>, <em>Diagnostic</em>, or <em>Selective</em> startup), <strong>Boot</strong> (OS selection, timeout, <em>Safe boot</em>), <strong>Services</strong> (enable/disable services, including <em>Hide all Microsoft services</em>), <strong>Startup</strong> (links to Task Manager in Windows 10/11), and <strong>Tools</strong> (quick launch for Event Viewer, System Information, etc.).</p>',
        ru: '<p>Попав в систему, злоумышленник стремится закрепиться (persistence), прописав свою программу в автозапуск. Два корневых куста отвечают за автоматический запуск в реестре:</p>' +
            '<ul>' +
            '<li><strong><code>HKEY_LOCAL_MACHINE (HKLM)</code>:</strong> запускает службы и программы при <strong>каждой загрузке компьютера</strong> для всех пользователей.</li>' +
            '<li><strong><code>HKEY_CURRENT_USER (HKCU)</code>:</strong> запускает программы <strong>только при входе конкретного пользователя</strong> (не требует прав администратора, поэтому часто используется вредоносами).</li>' +
            '</ul>' +
            '<p><strong>Пять ключевых веток автозапуска:</strong> <code>Run</code> (каждый раз), <code>RunOnce</code> (один раз с последующим удалением записи), <code>RunServices</code>, <code>RunServicesOnce</code> и <code>Userinit</code> (срабатывает при инициализации входа пользователя).</p>' +
            '<p><strong>Утилита <code>msconfig</code> (Конфигурация системы):</strong> Править реестр вручную рискованно, поэтому для безопасного управления запуском применяют <code>msconfig</code>. Её 5 вкладок: <strong>General</strong> (<em>Normal</em>, <em>Diagnostic</em>, <em>Selective</em>), <strong>Boot</strong> (выбор ОС и безопасный режим <em>Safe boot</em>), <strong>Services</strong> (управление службами), <strong>Startup</strong> (в Windows 10/11 перенаправляет в Диспетчер задач) и <strong>Tools</strong> (быстрый запуск системных утилит).</p>',
        code: {
          label: 'Querying Common Run Persistence Keys (CMD)',
          content: 'C:\\> reg query HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run\nC:\\> reg query HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run\nC:\\> reg query HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\RunOnce\nC:\\> msconfig'
        },
        hook: {
          en: 'Memory Hook: HKLM = Local Machine = runs at every boot for everyone; HKCU = Current User = runs when that user signs in; msconfig = safe startup manager.',
          ru: 'Крючок: HKLM (машина) — при каждой загрузке для всех; HKCU (пользователь) — только при входе конкретного юзера; msconfig — безопасное управление запуском.'
        }
      },
      {
        id: 'm07-6',
        num: '7.6',
        titleEn: 'File Systems (FAT32 vs NTFS), MFT, MACE Timestamps, Alternate Data Streams & Secure Wipe',
        titleRu: 'Файловые системы (FAT32 vs NTFS), MFT, метки MACE, ADS и безопасное стирание',
        en: '<p><strong>Why NTFS Replaced FAT32:</strong> Legacy FAT32 (common on basic USB sticks) caps individual files at <strong>4 GB</strong>, lacks journaling, and has zero file-level permissions. <strong>NTFS (New Technology File System)</strong> supports huge files and partitions (16 TB+), crash recovery via transaction journaling, granular file/folder security descriptors (<strong>ACLs</strong>), <strong>EFS encryption</strong>, compression, and forensic timestamps.</p>' +
            '<p><strong>NTFS Volume Layout &amp; MACE Timestamps:</strong> Formatting NTFS creates four structures: (1) <strong>Partition Boot Sector</strong> (first 16 sectors hold the location of MFT; last 16 sectors store a backup copy), (2) <strong>Master File Table (MFT)</strong> cataloging every file and directory with attributes, permissions, and data pointers, (3) hidden <strong>System Files</strong> (volume/attribute metadata), and (4) the File Area. Forensic examiners rely on <strong>MACE</strong> timestamps in the MFT: <strong>M</strong>odify (file contents altered), <strong>A</strong>ccess (file opened/read), <strong>C</strong>reate (file created), and <strong>E</strong>ntry Modified (MFT metadata/permissions changed).</p>' +
            '<p><strong>Alternate Data Streams (ADS):</strong> NTFS stores files as attributes; primary file data resides in <code>$DATA</code>. NTFS allows attaching hidden secondary streams via <code>filename:stream</code> (e.g., <code>Testfile.txt:ADS</code>). Attackers hide payloads inside an ADS while <code>dir</code> reports a 0-byte or normal file. Only <code>dir /r</code> exposes alternate streams such as <code>Testfile.txt:ADS:$DATA</code>.</p>' +
            '<p><strong>Deletion, Recycle Bin &amp; Secure Wipe:</strong> Moving a file to the Recycle Bin—or even emptying it and reformatting a drive—only removes pointers/metadata; actual user bytes remain on disk and are recoverable. Before disposing of or reusing a drive, perform a <strong>secure wipe</strong> (multi-pass overwrite) using tools such as built-in <code>cipher /w:C:\\</code> (wipes free space) or Sysinternals <strong>SDelete</strong>.</p>',
        ru: '<p><strong>Почему NTFS сменила FAT32:</strong> Устаревшая FAT32 ограничивает размер одного файла <strong>4 ГБ</strong>, не имеет журнала и не поддерживает права доступа. <strong>NTFS</strong> поддерживает огромные тома и файлы (16 ТБ+), журналирование с быстрым восстановлением, права доступа на уровне каждого файла (<strong>ACL</strong>), шифрование <strong>EFS</strong> и сжатие.</p>' +
            '<p><strong>Структура NTFS и метки MACE:</strong> При форматировании NTFS создаются: (1) <strong>Partition Boot Sector</strong> (первые 16 секторов хранят адрес MFT, последние 16 — резервную копию), (2) <strong>Master File Table (MFT)</strong> — главная таблица всех файлов, папок, прав и дат, (3) скрытые <strong>System Files</strong> и (4) область данных. В расследованиях анализируют 4 метки времени <strong>MACE</strong>: <strong>M</strong>odify (изменение содержимого), <strong>A</strong>ccess (обращение/чтение), <strong>C</strong>reate (создание) и <strong>E</strong>ntry Modified (изменение метаданных в MFT).</p>' +
            '<p><strong>Альтернативные потоки данных (ADS):</strong> В NTFS содержимое файла хранится в атрибуте <code>$DATA</code>, но к любому файлу можно привязать скрытый поток вида <code>имя_файла:поток</code> (например, <code>Testfile.txt:ADS</code>). Обычная команда <code>dir</code> покажет файл размером 0 байт; выявить скрытый поток <code>Testfile.txt:ADS:$DATA</code> способна только команда <code>dir /r</code>.</p>' +
            '<p><strong>Удаление, Корзина и Secure Wipe:</strong> Очистка Корзины и даже форматирование диска лишь пересоздают оглавление ФС — старые данные легко восстанавливаются. Перед списанием или повторным использованием диска требуется <strong>безопасное стирание (secure wipe)</strong> с перезаписью секторов: встроенная команда <code>cipher /w</code> (затирает свободное место) или утилита <strong>SDelete</strong>.</p>',
        code: {
          label: 'Revealing NTFS Alternate Data Streams & Wiping Free Space',
          content: 'C:\\Lab> echo "hidden payload" > Testfile.txt:ADS\nC:\\Lab> dir\n05/12/2026  10:14 AM                 0 Testfile.txt\n\nC:\\Lab> dir /r\n05/12/2026  10:14 AM                 0 Testfile.txt\n                                    24 Testfile.txt:ADS:$DATA\n\nC:\\Lab> cipher /w:C:\\Temp'
        },
        trap: {
          en: 'Exam Trap: Formatting a drive does NOT erase data—only a secure wipe prevents data recovery. Also, ADS exists strictly in NTFS, and standard "dir" hides it ("dir /r" is mandatory).',
          ru: 'Ловушка экзамена: форматирование НЕ уничтожает данные — нужен secure wipe. ADS работает только на NTFS, а увидеть его позволяет исключительно ключ dir /r.'
        }
      },
      {
        id: 'm07-7',
        num: '7.7',
        titleEn: 'Processes, Threads, Services & Windows Monitoring Tools (Task Manager, Resource Monitor, Event Viewer)',
        titleRu: 'Процессы, потоки, службы и средства мониторинга Windows (Диспетчер задач, Монитор ресурсов, Просмотр событий)',
        en: '<p><strong>Processes, Threads &amp; Services:</strong> A <strong>process</strong> is any currently executing program with its own isolated virtual address space and unique numeric <strong>PID</strong>. A <strong>thread</strong> is the smallest executable unit inside a process; every process has at least one thread, threads within the same process share its memory (never touching another process\'s memory), and CPU cores determine how many threads execute simultaneously. A <strong>service</strong> is a background program supporting the OS or apps (e.g., WLAN AutoConfig, FTP, Print Spooler), managed via <code>services.msc</code> with startup modes <em>Automatic</em>, <em>Manual</em>, or <em>Disabled</em>—stopping a needed service breaks dependent apps.</p>' +
            '<p><strong>Built-in Windows Diagnostic &amp; Security Suite:</strong> Before buying third-party tools, defenders must master Windows\' free built-in monitors:</p>' +
            '<ul>' +
            '<li><strong>Task Manager (<code>taskmgr</code>):</strong> views active apps, background processes, services, startup items, and per-user resource consumption (<code>Users</code> tab).</li>' +
            '<li><strong>Resource Monitor (<code>resmon</code>):</strong> deep real-time visibility into CPU, Memory, Disk I/O, and Network connections/listening ports.</li>' +
            '<li><strong>Event Viewer (<code>eventvwr.msc</code>):</strong> records <em>Application</em>, <em>Security</em> (logon events—check here for off-hours logins and Audit Policy events), <em>Setup</em> (software and Windows update installations), and <em>System</em> logs.</li>' +
            '<li><strong>Windows Defender &amp; Windows Defender Firewall:</strong> built-in antivirus/antispyware protection and stateful profile firewall that selectively permits or denies traffic.</li>' +
            '</ul>',
        ru: '<p><strong>Процессы, потоки и службы:</strong> <strong>Процесс (process)</strong> — выполняемая программа со своей изолированной памятью и уникальным <strong>PID</strong>. <strong>Поток (thread)</strong> — исполняемая часть процесса; потоки одного процесса делят его память (не имея доступа к памяти других процессов), а число одновременно выполняемых потоков зависит от ядер ЦП. <strong>Служба (service)</strong> — фоновая программа (например, беспроводная сеть или FTP), настраиваемая в <code>services.msc</code> (<em>Automatic</em>, <em>Manual</em>, <em>Disabled</em>); отключение службы способно сломать зависимые приложения.</p>' +
            '<p><strong>Встроенные инструменты наблюдения Windows:</strong> Встроенные средства уже установлены и бесплатны, но в организациях часто забывают их настроить:</p>' +
            '<ul>' +
            '<li><strong>Диспетчер задач (Task Manager):</strong> запущенные программы, фоновые процессы, службы и потребление ресурсов каждым пользователем (вкладка <code>Users</code>).</li>' +
            '<li><strong>Монитор ресурсов (Resource Monitor / <code>resmon</code>):</strong> детальная нагрузка в реальном времени на ЦП, память, диск и сеть.</li>' +
            '<li><strong>Просмотр событий (Event Viewer / <code>eventvwr.msc</code>):</strong> журналы <em>Application</em>, <em>Security</em> (аутентификация, входы в нерабочее время, аудит), <em>Setup</em> (установка ПО и обновлений Windows) и <em>System</em>.</li>' +
            '<li><strong>Защитник Windows и Брандмауэр Защитника:</strong> встроенная защита от вирусов/шпионского ПО и файрвол, выборочно запрещающий трафик.</li>' +
            '</ul>',
        table: {
          captionEn: 'Windows Exam Keyword-to-Tool Mapping',
          captionRu: 'Соответствие ключевых слов экзамена инструментам Windows',
          headersEn: ['Exam Keywords / Scenario', 'Correct Windows Tool'],
          headersRu: ['Ключевые слова или сценарий на экзамене', 'Правильный инструмент Windows'],
          rows: [
            ['Selectively denies inbound/outbound traffic', 'Windows Defender Firewall'],
            ['Logs application, security, and system events / off-hours logins', 'Event Viewer (Security log)'],
            ['Software installation & Windows Update logs', 'Event Viewer (Setup logs)'],
            ['Unauthorized inbound/outbound TCP connections & PIDs', 'netstat (-abno)'],
            ['Detailed memory, CPU, disk, and network information', 'Resource Monitor'],
            ['Built-in virus and spyware protection', 'Windows Defender'],
            ['Resolve IP address from a URL / domain', 'nslookup'],
            ['Applications, processes, services & per-user resource tab', 'Task Manager (Users tab)'],
            ['Database of hardware, applications, users, and settings', 'Windows Registry']
          ]
        },
        trap: {
          en: 'Exam Trap: Windows Update and software installation records live in the "Setup" log in Event Viewer (not Application or System). Off-hours login investigation checks the "Security" log.',
          ru: 'Ловушка экзамена: сведения об установке ПО и обновлений Windows пишутся в журнал Setup (Setup logs) в Event Viewer, а несанкционированные входы в нерабочее время ищут в журнале Security.'
        }
      },
      {
        id: 'm07-8',
        num: '7.8',
        titleEn: 'Windows CLI, PowerShell, WMI & Suspicious Process Triage',
        titleRu: 'Командная строка Windows, PowerShell, WMI и разбор подозрительных процессов',
        en: '<p><strong>Windows CLI Syntax Rules:</strong> File and path names are <strong>case-insensitive</strong> by default; drives start with a letter and colon (<code>C:\\</code>), paths use backslashes <code>\\</code>, while command switches use forward slashes <code>/</code>. Use <code>Tab</code> for autocomplete and Up/Down arrows for command history; switch drives by typing <code>D:</code> and pressing Enter.</p>' +
            '<p><strong>Essential Security &amp; Network Commands:</strong></p>' +
            '<ul>' +
            '<li><code>netstat -abno</code>: requires an elevated Administrator prompt (otherwise fails with <em>"requires elevation"</em>); links active TCP/UDP sockets to executable binaries and unique <strong>PIDs</strong>. To handle a suspicious process: (1) research its legitimacy &rarr; (2) terminate by unique PID &rarr; (3) run malware removal software.</li>' +
            '<li><code>tasklist /svc</code>: lists running processes and hosted services.</li>' +
            '<li><code>icacls</code>: displays and modifies NTFS ACLs (<code>Full Control &gt; Modify &gt; Read &amp; Execute &gt; Write &gt; Read</code>; explicit Deny overrides all permissions).</li>' +
            '<li><code>sfc /scannow</code>: System File Checker verifying and repairing integrity of protected Windows system files.</li>' +
            '<li><code>net use</code> (mounts remote SMB shares via UNC path <code>\\\\servername\\sharename\\file</code>), <code>net share</code> (manages local shares; hidden administrative shares end in <code>$</code>: <code>C$</code>, <code>admin$</code>, <code>print$</code>—admin access only), <code>net view</code>, <code>net start/stop</code>, <code>net accounts</code>.</li>' +
            '</ul>' +
            '<p><strong>PowerShell &amp; WMI:</strong> Unlike <code>cmd.exe</code>, <strong>PowerShell</strong> interacts with the Windows kernel and GUI via <strong>cmdlets</strong> (<code>Verb-Noun</code> such as <code>Get-Help</code>, <code>Get-ChildItem</code>; help depth flags <code>[-examples]</code>, <code>[-detailed]</code>, <code>[-full]</code> after <code>Update-Help</code>), <code>.ps1</code> scripts, and functions. <strong>WMI (Windows Management Instrumentation)</strong> queries and controls remote Windows computers. Attackers abuse both PowerShell and WMI (Living off the Land) because WMI traffic looks like normal trusted management and leaves minimal forensic traces—so WMI access must be strictly restricted.</p>',
        ru: '<p><strong>Правила CLI Windows:</strong> Имена файлов и путей <strong>не чувствительны к регистру</strong>; диски обозначаются буквой с двоеточием (<code>C:\\</code>), разделитель папок — обратный слэш <code>\\</code>, а ключи команд — прямой <code>/</code>. Клавиша <code>Tab</code> дополняет имена, стрелки вверх/вниз листают историю; переход на другой диск — ввод буквы с двоеточием (<code>D:</code>).</p>' +
            '<p><strong>Ключевые команды администратора и ИБ:</strong></p>' +
            '<ul>' +
            '<li><code>netstat -abno</code>: требует запуска от администратора (иначе выдаёт ошибку <em>«requires elevation»</em>); связывает сетевые сокеты с программой и уникальным <strong>PID</strong>. Порядок действий при подозрительном процессе: (1) проверить легитимность &rarr; (2) завершить процесс по PID &rarr; (3) просканировать антивирусом.</li>' +
            '<li><code>tasklist /svc</code>: список процессов и привязанных к ним служб.</li>' +
            '<li><code>icacls</code>: просмотр и настройка прав NTFS (явный запрет Deny сильнее всех разрешений).</li>' +
            '<li><code>sfc /scannow</code>: проверка и восстановление целостности защищённых системных файлов Windows.</li>' +
            '<li><code>net use</code> (подключение удалённых папок SMB по формату UNC <code>\\\\server\\share\\file</code>), <code>net share</code> (публикация общих папок; скрытые административные шары оканчиваются на <code>$</code>: <code>C$</code>, <code>admin$</code>, <code>print$</code>), <code>net view</code>, <code>net start/stop</code>, <code>net accounts</code>.</li>' +
            '</ul>' +
            '<p><strong>PowerShell и WMI:</strong> В отличие от <code>cmd</code>, <strong>PowerShell</strong> управляет ядром и GUI с помощью <strong>командлетов</strong> формата <code>Глагол-Существительное</code> (<code>Get-Help</code> с ключами <code>[-examples]</code>, <code>[-detailed]</code>, <code>[-full]</code> после <code>Update-Help</code>), скриптов <code>.ps1</code> и функций. <strong>WMI</strong> управляет удалёнными ПК; атакующие любят WMI, так как его трафик выглядит доверенным и оставляет минимум следов, поэтому доступ к WMI нужно жёстко ограничивать.</p>',
        code: {
          label: 'Essential Windows Security CLI & PowerShell Commands',
          content: 'C:\\> netstat -abno | findstr ESTABLISHED\nC:\\> tasklist /svc\nC:\\> icacls D:\\Finance\nC:\\> sfc /scannow\nC:\\> net use Z: \\\\filesrv01\\reports\nC:\\> net share\n\nPS C:\\> Update-Help\nPS C:\\> Get-Help Get-Process -Examples'
        },
        trap: {
          en: 'Exam Trap: "netstat -abno" fails without elevated Administrator privileges. Know net use (connect to remote share) vs net share (publish your own share) and that admin shares end in "$".',
          ru: 'Ловушка экзамена: без прав администратора netstat -abno не работает. Различайте net use (подключиться к чужой папке) и net share (расшарить свою); административные шары всегда кончаются на $.'
        }
      },
      {
        id: 'm07-9',
        num: '7.9',
        titleEn: 'Standard vs Administrator UAC, Domain Precedence, secpol.msc & Windows 10 EOL (Oct 2025)',
        titleRu: 'Учётные записи (Standard vs Admin, UAC), домен, secpol.msc и Windows 10 EOL (октябрь 2025)',
        en: '<p><strong>Principle of Least Privilege on Windows Accounts:</strong> Never log on for daily work as an Administrator—every program (and any malware or phishing payload) you run automatically inherits full administrative privileges across the OS. Instead, sign in as a <strong>Standard User</strong> and elevate only for specific administrative tasks via <strong>UAC (User Account Control — Run as administrator)</strong>.</p>' +
            '<p><strong>Built-in Accounts, NTFS Rights &amp; Domains:</strong> Both the default <code>Administrator</code> and <code>Guest</code> accounts are disabled by default and should remain disabled. A user inherits the combined permissions of all groups they belong to, while an <strong>explicit Deny</strong> always overrides allowances. Never grant the <code>Everyone</code> group <code>Full Control</code>—assign minimum needed rights per user/group. On standalone (non-domain) PCs, configure password length/age, <strong>Account Lockout Policy</strong> (e.g., 5 invalid attempts &rarr; 30-minute lockout), and <strong>Audit Policy</strong> in <strong>Local Security Policy (<code>secpol.msc</code>)</strong>. In an Active Directory <strong>domain</strong>, users authenticate against a <strong>Domain Controller (DC)</strong>, and DC Group Policy settings always override local settings.</p>' +
            '<p><strong>Windows 10 End of Life (October 2025, L10):</strong> Per Lecture 10, <strong>Windows 10 reached End of Support / EOL in October 2025</strong>. Unpatched EOL systems stop receiving free monthly security updates, leaving newly discovered kernel, browser, and SMB flaws permanently exposed unless organizations migrate to Windows 11, enroll in paid Extended Security Updates (ESU), or isolate legacy hosts.</p>',
        ru: '<p><strong>Принцип наименьших привилегий в Windows:</strong> Нельзя постоянно работать под учётной записью администратора — любая запущенная программа или вредонос мгновенно наследуют полные права на всю систему. Работайте под <strong>обычной учёткой (Standard User)</strong> и подтверждайте повышение прав только для конкретных задач через <strong>UAC (Run as administrator)</strong>.</p>' +
            '<p><strong>Встроенные учётки, права NTFS и домен:</strong> Встроенные учётные записи <code>Administrator</code> и <code>Guest</code> отключены по умолчанию и должны такими оставаться. Пользователь суммирует права всех своих групп, но <strong>явный запрет (explicit Deny)</strong> сильнее любых разрешений. Никогда не назначайте группе <code>Everyone</code> право <code>Full Control</code>. На автономных ПК (вне домена) правила паролей, <strong>политика блокировки учётки (Account Lockout Policy)</strong> (например, 5 ошибок &rarr; блок на 30 мин) и <strong>Audit Policy</strong> задаются через <code>secpol.msc</code>. В <strong>домене</strong> аутентификация идёт через <strong>контроллер домена (DC)</strong>, и политики DC имеют приоритет над локальными.</p>' +
            '<p><strong>Окончание поддержки Windows 10 (октябрь 2025, L10):</strong> По лекции 10, в <strong>октябре 2025 года Windows 10 достигла EOL</strong>. Без обновлений безопасности новые уязвимости перестают закрываться, поэтому требуется переход на Windows 11, платная программа ESU или жёсткая изоляция.</p>',
        table: {
          captionEn: 'Local Account vs Domain Account Management',
          captionRu: 'Локальная учётная запись против доменной (Active Directory)',
          headersEn: ['Attribute', 'Local Account (Standalone)', 'Domain Account (Active Directory)'],
          headersRu: ['Параметр', 'Локальная учётная запись', 'Доменная учётная запись'],
          rows: [
            ['Credential Database', 'Stored locally in SAM hive on the PC', 'Centralized on Domain Controller (DC)'],
            ['Password Verification', 'Local Windows computer', 'Domain Controller'],
            ['Policy Management', 'Local Security Policy (secpol.msc)', 'Group Policy Objects (DC overrides local)'],
            ['Scope & Failure Impact', 'Single PC; isolated outage', 'Entire enterprise network; DC failure affects logon']
          ]
        },
        trap: {
          en: 'Exam Trap: Giving "Everyone" Full Control is ALWAYS wrong. For configuring password and lockout policies on a computer NOT joined to a domain, the exact Windows tool is Local Security Policy (secpol.msc).',
          ru: 'Ловушка экзамена: вариант с выдачей «Everyone + Full Control» всегда неверен. На компьютере вне домена правила паролей и блокировки настраиваются утилитой Local Security Policy (secpol.msc).'
        }
      }
    ],
    quiz: [
      {
        qEn: 'Which Windows edition first introduced 64-bit support, what is the 32-bit RAM limit, and why is Windows 10 NOT a disk operating system?',
        qRu: 'В какой версии Windows впервые появилась 64-битная редакция, каков предел ОЗУ для 32 бит и почему Windows 10 не является дисковой ОС?',
        aEn: 'Windows XP was the first 64-bit Windows edition. 32-bit Windows addresses slightly under 4 GB of RAM (2^32 addresses). Windows 10 is built on Windows NT (not MS-DOS), controlling hardware directly with multi-user multitasking and NTFS security; cmd.exe only resembles MS-DOS.',
        aRu: 'Первой 64-битной версией стала Windows XP. 32-битная ОС адресует чуть меньше 4 ГБ ОЗУ. Windows 10 построена на ядре Windows NT (а не поверх MS-DOS), напрямую управляет железом и поддерживает многозадачность с NTFS; cmd.exe — лишь подсистема ОС.'
      },
      {
        qEn: 'What does the HAL do, and why did the July 2024 CrowdStrike defect cause global BSOD crashes rather than just closing one application?',
        qRu: 'Какую роль выполняет HAL и почему ошибка CrowdStrike в июле 2024 вызвала глобальные BSOD вместо простого закрытия программы?',
        aEn: 'The Hardware Abstraction Layer (HAL) translates generic OS kernel calls into hardware-specific commands. CrowdStrike operated a kernel-mode driver sharing the unrestricted kernel address space; an invalid memory read in kernel mode halts the entire OS (BSOD), unlike user mode where crashes stay isolated per app.',
        aRu: 'HAL переводит общие запросы ядра на язык конкретного оборудования. Драйвер CrowdStrike работал в режиме ядра (Kernel Mode) в общей незащищённой памяти: сбой в пространстве ядра останавливает всю ОС (BSOD), тогда как в User Mode закрывается только одно приложение.'
      },
      {
        qEn: 'Trace the Windows boot sequence from UEFI/BIOS to Winlogon, naming what verifies driver signatures and what handles hibernation wake-up.',
        qRu: 'Опишите цепочку загрузки Windows от UEFI/BIOS до Winlogon: что проверяет подписи драйверов и что отвечает за выход из гибернации?',
        aEn: 'Legacy BIOS runs POST and locates the MBR; UEFI enters protected 64-bit mode and loads .efi binaries from the ESP. Bootmgr.exe reads BCD: on cold boot, Winload.exe updates hardware registry keys, KMCS verifies driver signatures, Ntoskrnl.exe starts the kernel and HAL, and SMSS prepares the user environment and launches Winlogon.exe. On hibernation resume, Winresume.exe reads Hiberfil.sys.',
        aRu: 'BIOS выполняет POST и ищет MBR; UEFI сразу переходит в защищённый 64-битный режим и грузит .efi из раздела ESP. Bootmgr.exe читает BCD: при холодном старте Winload.exe пишет конфигурацию в реестр, KMCS проверяет подписи драйверов, Ntoskrnl.exe запускает ядро и HAL, а SMSS запускает Winlogon.exe. При выходе из гибернации Winresume.exe читает Hiberfil.sys.'
      },
      {
        qEn: 'Name the five Windows Registry root hives, the physical files backing HKLM, and explain the difference between HKLM and HKCU for autostart.',
        qRu: 'Назовите пять корневых кустов реестра, физические файлы HKLM на диске и разницу между HKLM и HKCU для автозапуска.',
        aEn: 'The 5 root hives are HKLM, HKCU, HKU, HKCR, and HKCC. HKLM is backed on disk in C:\\Windows\\System32\\config\\ by SAM, SYSTEM, SECURITY, SOFTWARE, and DEFAULT. HKLM autostart keys launch at every boot for all users, while HKCU keys launch only when that specific user logs on; msconfig is safer than manual regedit.exe.',
        aRu: 'Пять кустов: HKLM, HKCU, HKU, HKCR, HKCC. На диске HKLM представлен файлами SAM, SYSTEM, SECURITY, SOFTWARE и DEFAULT. Записи в HKLM срабатывают при каждой загрузке для всех пользователей, в HKCU — только при входе конкретного пользователя; безопаснее настраивать автозапуск через msconfig.'
      },
      {
        qEn: 'What are MACE timestamps in NTFS, how do you reveal an Alternate Data Stream such as Testfile.txt:ADS, and why is reformatting insufficient before disposing of a drive?',
        qRu: 'Что такое метки MACE в NTFS, как обнаружить альтернативный поток данных Testfile.txt:ADS и почему форматирование не заменяет secure wipe?',
        aEn: 'MACE stands for Modify, Access, Create, and Entry Modified timestamps stored in the MFT. Standard "dir" hides ADS ($DATA secondary streams); run "dir /r" to see Testfile.txt:ADS:$DATA. Formatting only rebuilds filesystem pointers without overwriting user data—a multi-pass secure wipe (e.g., cipher /w or SDelete) is required.',
        aRu: 'MACE — временные метки в MFT: Modify (содержимое), Access (доступ), Create (создание), Entry Modified (метаданные). Обычная команда dir скрывает потоки ADS; увидеть Testfile.txt:ADS:$DATA позволяет dir /r. Форматирование не перезаписывает старые секторы — нужен secure wipe (cipher /w или SDelete).'
      },
      {
        qEn: 'Compare Windows Task Manager, Resource Monitor, Event Viewer (Security vs Setup logs), and netstat -abno.',
        qRu: 'Сравните назначение Диспетчера задач, Монитора ресурсов, Просмотра событий (журналы Security и Setup) и команды netstat -abno.',
        aEn: 'Task Manager shows running apps, processes, services, and per-user usage (Users tab). Resource Monitor gives granular real-time CPU, memory, disk, and network stats. Event Viewer logs Security events (off-hours logins, Audit Policy) and Setup events (software/Windows updates). Running "netstat -abno" as Administrator maps active TCP connections to executables and unique PIDs.',
        aRu: 'Диспетчер задач показывает процессы, службы и нагрузку по пользователям (Users). Монитор ресурсов даёт детальную статистику ЦП, ОЗУ, диска и сети. Event Viewer фиксирует входы в журнале Security и установку ПО/обновлений в журнале Setup. Команда netstat -abno (от администратора) привязывает сокеты к программам и уникальным PID.'
      },
      {
        qEn: 'Why do attackers abuse PowerShell and WMI, and what is the difference between "net use" and "net share" (including "$" administrative shares)?',
        qRu: 'Почему атакующие злоупотребляют PowerShell и WMI, и чем net use отличается от net share (включая шары с символом $)?',
        aEn: 'Attackers abuse PowerShell (.ps1/cmdlets) and WMI because they are trusted built-in OS tools (Living off the Land) and remote WMI leaves minimal evidence. "net use" connects to remote SMB shares using UNC paths (\\\\server\\share\\file), whereas "net share" creates/manages local shares; hidden administrative shares end in $ (C$, admin$, print$) for administrators only.',
        aRu: 'PowerShell и WMI — легитимные встроенные инструменты, их трафик выглядит доверенным, а удалённый WMI почти не оставляет следов. net use подключается к удалённой общей папке по UNC (\\\\server\\share\\file), а net share публикует свои папки; скрытые админ-шары оканчиваются на $ (C$, admin$, print$).'
      },
      {
        qEn: 'Why must daily work use a Standard account instead of Administrator, how are standalone PCs hardened with secpol.msc, and what risk arose in October 2025?',
        qRu: 'Почему в повседневной работе нужна обычная учётка вместо администратора, как настраивают автономные ПК в secpol.msc и какой риск наступил в октябре 2025 года?',
        aEn: 'Any program or malware launched while logged in as Administrator inherits full system privileges; Standard Users rely on UAC elevation only when required. On non-domain PCs, Local Security Policy (secpol.msc) sets password rules, Account Lockout (e.g., 5 attempts -> 30 min), and Audit Policy (DC overrides local in a domain). Windows 10 reached EOL in October 2025, ending free security patches unless upgraded or covered by ESU.',
        aRu: 'При работе под администратором любой вредонос получает полные права; Standard User использует UAC только при необходимости. Вне домена пароли, блокировка учётки и аудит задаются в secpol.msc (в домене главнее DC). В октябре 2025 года закончилась поддержка Windows 10 (EOL), что требует перехода на Windows 11 или ESU.'
      }
    ]
  });

  // =========================================================================
  // M08 — LINUX OVERVIEW
  // =========================================================================
  window.CSF_TOPICS.push({
    id: 'm08',
    part: 'part2',
    code: 'M08',
    lectures: ['L10'],
    titleEn: 'Linux Overview',
    titleRu: 'Обзор операционной системы Linux',
    summaryEn: 'Comprehensive textbook guide to Linux internals and SOC operations: kernel vs GNU distributions and X11/GNOME/KDE, why SOC analysts rely on Linux, FHS hierarchy (/etc, /var/log, /proc, /sys, /dev, /home, /root), /etc/passwd vs /etc/shadow hash formats ($1$/$5$/$6$/$y$), ext2/ext3/ext4/Swap/APFS and inodes/hard vs symlinks, rwx permissions/umask/SUID/SGID/Sticky, apt-get update vs upgrade and XZ Utils (CVE-2024-3094), process/network CLI (ps, top, ss, nmap, grep, pipes, lsof, journalctl), and log investigation/rootkits/hardening.',
    summaryRu: 'Подробный учебный конспект по ОС Linux для ИБ и SOC: ядро против дистрибутивов и графика X11/GNOME/KDE, причины выбора Linux в SOC, иерархия FHS (/etc, /var/log, /proc, /sys, /dev, /home, /root), файлы /etc/passwd и /etc/shadow с типами хешей ($1$/$5$/$6$/$y$), ФС ext2/ext3/ext4/Swap/APFS и жёсткие/символические ссылки, права rwx, umask и спецбиты SUID/SGID/Sticky, пакетные менеджеры и атака XZ Utils (CVE-2024-3094), утилиты процессов/сети и анализ логов/руткитов.',
    tags: ['linux', 'kernel', 'gnu', 'x11', 'gnome', 'fhs', 'etc-passwd', 'etc-shadow', 'ext4', 'inode', 'symlink', 'chmod', 'umask', 'suid', 'apt-get', 'cve-2024-3094', 'nmap', 'ss', 'journalctl', 'rootkit'],
    sections: [
      {
        id: 'm08-1',
        num: '8.1',
        titleEn: 'Kernel vs GNU/Distributions, GUI Architecture (X11/GNOME/KDE) & Why SOC Uses Linux',
        titleRu: 'Ядро против дистрибутивов GNU, графика (X11/GNOME/KDE) и почему SOC выбирает Linux',
        en: '<p>Created in 1991 by Linus Torvalds, <strong>Linux</strong> is strictly the <strong>kernel</strong>—the core software mediating between hardware and programs (managing CPU scheduling, RAM, peripherals, I/O, processes, and file access control). Anyone can download, inspect, modify, and recompile the Linux kernel source code. A <strong>Linux distribution</strong> (Ubuntu, Debian, Red Hat/RHEL, CentOS, SUSE, Arch, <strong>Kali Linux</strong>) bundles the Linux kernel with GNU tools, libraries, a package manager, and customized utilities. Distributions are typically free; vendors charge for enterprise support.</p>' +
            '<p><strong>GUI Layer:</strong> Desktop Linux relies on the <strong>X Window System (X11)</strong> (or modern Wayland) to draw windows and handle keyboard/mouse events—even streaming graphics over a network as an X server. Because X does not dictate visual design, window managers/desktop environments such as <strong>GNOME</strong> (Ubuntu defaults to <strong>GNOME 3</strong>) and <strong>KDE</strong> define buttons, fonts, and icons. Servers and SOC appliances run fine headless without any GUI.</p>' +
            '<p><strong>Why Linux Powers the SOC &amp; PenTesting:</strong></p>' +
            '<ol>' +
            '<li><strong>Open source:</strong> defenders can inspect OS code and build tailored security appliances.</li>' +
            '<li><strong>Powerful CLI:</strong> low-overhead, scriptable remote administration over SSH.</li>' +
            '<li><strong>More administrator control:</strong> <code>root</code> holds absolute control down to raw sockets and the network stack (checkpoint key answer: <em>"the administrator has more control over the OS"</em>).</li>' +
            '<li><strong>Native security tooling:</strong> <strong>Security Onion</strong> (SOC distro) &amp; <strong>Sguil</strong> (analyst triage console), Wireshark/tcpdump, SIEM log collectors, IDS (Snort/Suricata), and <strong>Kali Linux</strong> (open-source distribution grouping PenTesting tools such as Metasploit, Armitage, Burp Suite, BeEF).</li>' +
            '</ol>',
        ru: '<p>Созданная в 1991 году система <strong>Linux</strong> — это строго говоря <strong>ядро (kernel)</strong>, управляющее оборудованием, памятью, процессами, вводом-выводом и доступом к файлам. Исходный код ядра открыт: любой может изучить, изменить и перекомпилировать его. <strong>Дистрибутив Linux</strong> (Ubuntu, Debian, Red Hat, CentOS, SUSE, Arch, <strong>Kali Linux</strong>) объединяет ядро с инструментами GNU, библиотеками и менеджером пакетов. Дистрибутивы обычно бесплатны — деньги берут за поддержку.</p>' +
            '<p><strong>Графика (GUI):</strong> Каркас <strong>X Window System (X11)</strong> отвечает за отрисовку окон и обработку мыши/клавиатуры (умеет работать как сервер по сети), а внешний вид задают оконные менеджеры <strong>GNOME</strong> (в Ubuntu по умолчанию <strong>GNOME 3</strong>) или <strong>KDE</strong>. Серверы и сенсоры SOC часто работают вообще без GUI.</p>' +
            '<p><strong>Почему Linux выбирают для SOC и пентеста:</strong></p>' +
            '<ol>' +
            '<li><strong>Открытый код:</strong> можно проверять систему и собирать специализированные образы ИБ.</li>' +
            '<li><strong>Мощная командная строка (CLI):</strong> минимум ресурсов и удобная автоматизация по SSH.</li>' +
            '<li><strong>Максимум контроля администратора:</strong> суперпользователь <code>root</code> полностью управляет ОС и сетевым стеком (верный ответ чекпоинта: <em>«the administrator has more control over the OS»</em>).</li>' +
            '<li><strong>Инструментарий ИБ:</strong> <strong>Security Onion</strong> и консоль <strong>Sguil</strong>, Wireshark, SIEM, IDS и дистрибутив <strong>Kali Linux</strong> (набор утилит пентеста: Metasploit, Armitage, Burp Suite, BeEF).</li>' +
            '</ol>',
        trap: {
          en: 'Exam Trap: Ubuntu, Debian, and Kali are distributions (kernel + tools + packages), not separate kernels. Kali Linux is a PenTesting distribution, not a single vulnerability scanner. Window managers in the course = GNOME and KDE (Ubuntu default = GNOME 3).',
          ru: 'Ловушка экзамена: Ubuntu, Debian и Kali — дистрибутивы, а не отдельные ядра. Kali Linux — дистрибутив с инструментами пентеста, а не один сканер. Оконные менеджеры курса — GNOME и KDE (в Ubuntu по умолчанию GNOME 3).'
        },
        hook: {
          en: 'Memory Hook: Linux = Kernel; Distro = Kernel + GNU Tools + Packages. SOC loves Linux for 4 Cs/Os: Open source, CLI, Control over OS, Communications/network tools.',
          ru: 'Крючок: Linux = ядро; дистрибутив = ядро + утилиты + пакеты. SOC выбирает Linux за открытый код, CLI и абсолютный контроль администратора над ОС и сетью.'
        }
      },
      {
        id: 'm08-2',
        num: '8.2',
        titleEn: 'Filesystem Hierarchy Standard (FHS), Mount Points & Virtual Filesystems (/proc, /sys)',
        titleRu: 'Иерархия каталогов FHS, точки монтирования и виртуальные ФС (/proc, /sys)',
        en: '<p>In Linux, <strong>everything is treated as a file</strong> (including directories, hardware devices, sockets, and processes). Rather than Windows drive letters (<code>C:\\</code>, <code>D:\\</code>), Linux attaches storage partitions onto directory <strong>mount points</strong> inside a single unified tree rooted at <code>/</code> (e.g., <code>/dev/sda1 on / type ext4</code> means partition 1 of disk <code>sda</code> is formatted as ext4 and mounted at root).</p>' +
            '<p><strong>Key FHS Directories:</strong></p>' +
            '<ul>' +
            '<li><code>/</code>: root of the entire filesystem hierarchy.</li>' +
            '<li><code>/etc</code>: system-wide plain-text configuration files (requires <code>root</code> to edit; <code>#</code> denotes a comment; common syntax <code>option = value</code>, e.g., Snort <code>HOME_NET</code> / <code>EXTERNAL_NET</code>). Because daemons read configs at startup into RAM, editing <code>/etc</code> requires a <strong>service restart</strong>.</li>' +
            '<li><code>/var/log</code>: central repository for system, kernel, daemon, and authentication logs.</li>' +
            '<li><code>/home</code> vs <code>/root</code>: <code>/home/&lt;user&gt;</code> holds regular user profiles and hidden dotfiles (e.g., <code>.bashrc</code>, visible via <code>ls -la</code>); <code>/root</code> is the home directory of the superuser.</li>' +
            '<li><code>/dev</code>: device files representing disks (<code>/dev/sda</code>), terminals, and pseudo-devices (<code>/dev/null</code>).</li>' +
            '<li><code>/proc</code> &amp; <code>/sys</code> (<code>sysfs</code>): <strong>virtual filesystems</strong> generated in RAM—<code>/proc</code> exposes live processes (<code>/proc/&lt;PID&gt;</code>) and kernel parameters, while <code>/sys</code> exposes hardware devices and drivers.</li>' +
            '</ul>',
        ru: '<p>В Linux <strong>всё представлено как файл</strong> (включая папки, диски, сокеты и процессы). Вместо букв дисков (<code>C:\\</code>) разделы монтируются в каталоги единого дерева от корня <code>/</code> (запись <code>/dev/sda1 on / type ext4</code> означает: первый раздел первого диска с ФС ext4 смонтирован в корень).</p>' +
            '<p><strong>Главные каталоги FHS:</strong></p>' +
            '<ul>' +
            '<li><code>/</code>: корень всей файловой системы.</li>' +
            '<li><code>/etc</code>: системные текстовые конфиги (правка требует <code>root</code>; <code>#</code> — комментарий; пример из курса — <code>HOME_NET</code> и <code>EXTERNAL_NET</code> в Snort). Служба читает конфиг при запуске, поэтому после правки необходим <strong>перезапуск службы</strong>.</li>' +
            '<li><code>/var/log</code>: системные и прикладные журналы событий.</li>' +
            '<li><code>/home</code> и <code>/root</code>: в <code>/home/&lt;user&gt;</code> лежат профили обычных пользователей и скрытые файлы с точкой (<code>.bashrc</code>, видны по <code>ls -la</code>); <code>/root</code> — домашний каталог суперпользователя.</li>' +
            '<li><code>/dev</code>: файлы устройств (<code>/dev/sda</code>, <code>/dev/null</code>).</li>' +
            '<li><code>/proc</code> и <code>/sys</code> (<code>sysfs</code>): <strong>виртуальные файловые системы</strong> в оперативной памяти — <code>/proc</code> показывает запущенные процессы и параметры ядра, а <code>/sys</code> — сведения об оборудовании и драйверах.</li>' +
            '</ul>',
        table: {
          captionEn: 'Windows vs Linux Storage Model & Critical FHS Paths',
          captionRu: 'Модель дисков Windows vs Linux и критичные каталоги FHS',
          headersEn: ['Directory / Trait', 'Purpose / Difference'],
          headersRu: ['Каталог / особенность', 'Назначение и отличие'],
          rows: [
            ['Drive Model (Win vs Linux)', 'Windows: fixed drive letters (C:, D:); Linux: partitions mounted to any directory (/ , /boot)'],
            ['/etc', 'System-wide plain-text configs (# = comment; restart service after editing)'],
            ['/var/log', 'All system, kernel, service, and authentication log files'],
            ['/proc & /sys (sysfs)', 'Virtual RAM filesystems: /proc = processes & kernel; /sys = hardware & drivers'],
            ['/home vs /root', 'Regular user homes (hidden .bashrc via ls -la) vs root superuser home']
          ]
        },
        trap: {
          en: 'Exam Trap: Editing a config file in /etc does NOT take effect immediately—a daemon reads its config at launch, so you must restart the service.',
          ru: 'Ловушка экзамена: правка текстового конфига в /etc не применяется сама — службу нужно перезапустить, чтобы она перечитала файл.'
        }
      },
      {
        id: 'm08-3',
        num: '8.3',
        titleEn: 'User Accounts & Shadow Password Security (/etc/passwd vs /etc/shadow)',
        titleRu: 'Учётные записи и хранение паролей: /etc/passwd против /etc/shadow ($1$/$5$/$6$/$y$)',
        en: '<p>Linux separates public account metadata from secret password hashes across two files in <code>/etc</code>:</p>' +
            '<ul>' +
            '<li><strong><code>/etc/passwd</code> (world-readable <code>644</code>):</strong> stores seven colon-separated fields per account: <code>username:x:UID:GID:GECOS:home_dir:shell</code>. The <code>x</code> in field 2 is a placeholder indicating that the real hash is stored safely in <code>/etc/shadow</code>. <code>UID 0</code> is <code>root</code>; system accounts use low UIDs, and regular users typically start at <code>1000</code>. Accounts with <code>/usr/sbin/nologin</code> or <code>/bin/false</code> cannot log in interactively.</li>' +
            '<li><strong><code>/etc/shadow</code> (restricted to <code>root</code> / <code>shadow</code> group, e.g., <code>640</code> or <code>000</code>):</strong> stores 9 colon-separated fields including the salted password hash (<code>$id$salt$hash</code>) and password aging rules (last change, min/max age, warning, inactive, expiration).</li>' +
            '</ul>' +
            '<p><strong>Shadow Hash Algorithm Prefixes:</strong></p>' +
            '<ul>' +
            '<li><code>$1$</code> = <strong>MD5</strong> (legacy, broken—upgrade immediately)</li>' +
            '<li><code>$5$</code> = <strong>SHA-256</strong></li>' +
            '<li><code>$6$</code> = <strong>SHA-512</strong> (classic modern Linux standard)</li>' +
            '<li><code>$y$</code> = <strong>yescrypt</strong> (memory-hard modern default in Debian/Ubuntu/RHEL; <code>$2b$</code> = bcrypt)</li>' +
            '</ul>' +
            '<p>Manage passwords with <code>passwd</code>, elevate single commands via <code>sudo</code> (logged to auth logs), or switch user context with <code>su</code>.</p>',
        ru: '<p>Linux разделяет открытые метаданные учётных записей и секретные хеши паролей между двумя файлами в <code>/etc</code>:</p>' +
            '<ul>' +
            '<li><strong><code>/etc/passwd</code> (открыт на чтение всем, права <code>644</code>):</strong> содержит 7 полей через двоеточие: <code>логин:x:UID:GID:описание:домашний_каталог:оболочка</code>. Символ <code>x</code> во втором поле означает, что настоящий хеш вынесен в <code>/etc/shadow</code>. <code>UID 0</code> принадлежит <code>root</code>; сервисные аккаунты с оболочкой <code>/usr/sbin/nologin</code> не могут войти интерактивно.</li>' +
            '<li><strong><code>/etc/shadow</code> (доступен только <code>root</code> и группе <code>shadow</code>):</strong> содержит 9 полей, включая солёный хеш пароля формата <code>$id$соль$хеш</code> и политику срока действия пароля.</li>' +
            '</ul>' +
            '<p><strong>Префиксы алгоритмов хеширования в /etc/shadow:</strong></p>' +
            '<ul>' +
            '<li><code>$1$</code> = <strong>MD5</strong> (устаревший и ненадёжный)</li>' +
            '<li><code>$5$</code> = <strong>SHA-256</strong></li>' +
            '<li><code>$6$</code> = <strong>SHA-512</strong> (классический стандарт)</li>' +
            '<li><code>$y$</code> = <strong>yescrypt</strong> (современный стойкий к перебору на GPU стандарт; <code>$2b$</code> = bcrypt)</li>' +
            '</ul>' +
            '<p>Смена пароля выполняется командой <code>passwd</code>, разовое выполнение от суперпользователя — через <code>sudo</code> (фиксируется в журнале), переключение пользователя — через <code>su</code>.</p>',
        code: {
          label: 'Inspecting /etc/passwd and /etc/shadow Formats',
          content: '$ grep "^alice:" /etc/passwd\nalice:x:1001:1001:Alice Analyst:/home/alice:/bin/bash\n\n$ sudo grep "^alice:" /etc/shadow\nalice:$6$9kR2xP7m$8vQ4z...:19950:0:99999:7:::'
        },
        hook: {
          en: 'Memory Hook: /etc/passwd = public phonebook (with "x" placeholder); /etc/shadow = root-only vault ($1$ MD5, $5$ SHA-256, $6$ SHA-512, $y$ yescrypt).',
          ru: 'Крючок: /etc/passwd — открытый справочник с заглушкой «x»; /etc/shadow — сейф только для root ($1$ MD5, $5$ SHA-256, $6$ SHA-512, $y$ yescrypt).'
        }
      },
      {
        id: 'm08-4',
        num: '8.4',
        titleEn: 'Linux File Systems (ext2/ext3/ext4, Swap, NFS, APFS), Inodes & Hard vs Symbolic Links',
        titleRu: 'Файловые системы Linux (ext2/ext3/ext4, Swap, NFS, APFS), inodes и жёсткие/символические ссылки',
        en: '<p><strong>Linux &amp; Cross-Platform Filesystems:</strong></p>' +
            '<ul>' +
            '<li><strong><code>ext2</code>:</strong> first extended Linux FS; has <strong>no journal</strong>, meaning fewer disk writes—making it suitable for USB flash drives/SD cards, but slower to recover after power loss (max file 2 GB in course table).</li>' +
            '<li><strong><code>ext3</code>:</strong> adds a <strong>journal</strong> (log of pending changes) for fast crash recovery.</li>' +
            '<li><strong><code>ext4</code>:</strong> current standard Linux FS adding <em>extents</em>, higher performance, and files up to <strong>16 TB</strong>.</li>' +
            '<li><strong><code>NFS</code></strong> (Sun Microsystems): network file access across hosts; <strong><code>CDFS</code></strong> (Microsoft): read-only CD/DVD; <strong><code>Swap</code></strong>: disk space used when RAM fills (vastly slower than RAM); Apple <strong><code>HFS+</code></strong> (legacy macOS—CyberEss Q188) and <strong><code>APFS</code></strong> (modern macOS). Note: <strong>MBR</strong> is a partition table, NOT a filesystem!</li>' +
            '</ul>' +
            '<p><strong>Inodes &amp; Hard Links vs Symbolic Links (CyberEss Q168):</strong> Every file\'s metadata (ownership, permissions, timestamps, data block pointers—NOT the filename) lives in an <strong>inode</strong>. A <strong>hard link</strong> (<code>ln orig hard</code>) creates a second directory entry pointing directly to the <em>same inode</em> (link count rises from 1 to 2)—it still works if the original name is deleted, but <strong>cannot cross filesystems or link to directories</strong>. A <strong>symbolic link / symlink</strong> (<code>ln -s orig sym</code>, type <code>l</code> with <code>-&gt;</code> arrow in <code>ls -l</code>) is a small pointer file storing the target path—it breaks if the original is deleted, but offers 3 key advantages: (1) shows the location of the original file, (2) can link across different filesystems, and (3) can link to directories.</p>',
        ru: '<p><strong>Файловые системы Linux и смежных ОС:</strong></p>' +
            '<ul>' +
            '<li><strong><code>ext2</code>:</strong> без <strong>журнала</strong> — делает меньше операций записи и бережёт флешки/SD-карты, но дольше восстанавливается после сбоя питания.</li>' +
            '<li><strong><code>ext3</code>:</strong> добавлен <strong>журнал</strong> транзакций для быстрого восстановления после сбоев.</li>' +
            '<li><strong><code>ext4</code>:</strong> современный стандарт Linux с поддержкой экстентов (extents) и файлов до <strong>16 ТБ</strong>.</li>' +
            '<li><strong><code>NFS</code>:</strong> сетевая ФС (Sun Microsystems); <strong><code>CDFS</code>:</strong> оптические диски (только чтение); <strong><code>Swap</code>:</strong> область подкачки при нехватке ОЗУ (намного медленнее RAM); у Apple старая <strong><code>HFS+</code></strong> и современная <strong><code>APFS</code></strong>. Важно: <strong>MBR</strong> — это таблица разделов, а не ФС!</li>' +
            '</ul>' +
            '<p><strong>Inode, жёсткие и символические ссылки (CyberEss Q168):</strong> Метаданные и адрес блоков данных файла хранятся в <strong>inode</strong>. <strong>Жёсткая ссылка (hard link)</strong> (<code>ln файл ссылка</code>) — второе имя того же inode (счётчик ссылок увеличивается до 2): она продолжает работать после удаления оригинала, но <strong>не может вести в другую ФС или на каталог</strong>. <strong>Символическая ссылка (symlink)</strong> (<code>ln -s цель ссылка</code>, тип <code>l</code> со стрелкой <code>-&gt;</code>) хранит путь к оригиналу: она ломается при удалении оригинала, но имеет 3 преимущества — (1) показывает путь к исходному файлу, (2) работает между разными ФС и (3) может ссылаться на каталоги.</p>',
        table: {
          captionEn: 'Hard Links vs Symbolic Links Comparison',
          captionRu: 'Сравнение жёстких (Hard) и символических (Symbolic) ссылок',
          headersEn: ['Property', 'Hard Link (ln)', 'Symbolic Link (ln -s)'],
          headersRu: ['Свойство', 'Жёсткая ссылка (ln)', 'Символическая ссылка (ln -s)'],
          rows: [
            ['Points to', 'Same inode (underlying file data)', 'Path string of target file/directory'],
            ['If original file deleted', 'Still works (data kept until link count = 0)', 'Breaks (dangling symlink)'],
            ['Cross filesystems?', 'No (same partition/FS only)', 'Yes'],
            ['Link to a directory?', 'No', 'Yes'],
            ['Shows original path in ls -l?', 'No (looks like regular file, link count >= 2)', 'Yes (type "l" with target -> path)']
          ]
        },
        trap: {
          en: 'Exam Trap: On CyberEss Q168, the 3 benefits of symbolic links over hard links are: (1) show the location of the original file, (2) link across different file systems, and (3) link to a directory. Also: Swap is slower than RAM, and MBR is NOT a file system.',
          ru: 'Ловушка экзамена: 3 преимущества symlink перед hard link — показывает путь к оригиналу, пересекает разные ФС и указывает на каталоги. Swap всегда медленнее RAM, а MBR — не файловая система.'
        }
      },
      {
        id: 'm08-5',
        num: '8.5',
        titleEn: 'File Permissions (rwx), chmod, chown, chgrp, umask & Special Bits (SUID 4 / SGID 2 / Sticky 1)',
        titleRu: 'Права доступа (rwx), chmod, chown, chgrp, umask и спецбиты (SUID 4 / SGID 2 / Sticky 1)',
        en: '<p>Every Linux file or directory defines permissions for three identities—<strong>user/owner (u)</strong>, <strong>group (g)</strong>, and <strong>others (o)</strong>—using three bits: <strong>read (r = 4)</strong>, <strong>write (w = 2)</strong>, and <strong>execute (x = 1)</strong>. On a directory, <code>x</code> means permission to <strong>enter/traverse</strong> into it (<code>cd</code>). In <code>ls -l</code>, the first character marks type (<code>-</code> file, <code>d</code> directory, <code>l</code> symlink) followed by 3 triplets: e.g., <code>-rwxrw-r--</code> = octal <code>764</code> (owner 7, group 6, others 4).</p>' +
            '<ul>' +
            '<li><code>chmod</code> changes permissions via octal (<code>chmod 764 file</code>) or symbolic syntax (<code>chmod o-x /home/joe</code>, <code>chmod u+x script.sh</code>).</li>' +
            '<li><code>chown user:group file</code> changes owner/group; <code>chgrp group file</code> changes group only (vital during employee turnover so files are not orphaned).</li>' +
            '<li><code>umask</code> masks (subtracts) default permission bits when creating new files (base <code>666</code>) and directories (base <code>777</code>). A standard <code>umask 022</code> yields <code>644</code> (<code>rw-r--r--</code>) for files and <code>755</code> (<code>rwxr-xr-x</code>) for directories; a stricter <code>umask 027</code> yields <code>640</code> and <code>750</code>.</li>' +
            '<li><strong>Special Permission Bits (4-digit octal prefix):</strong> <strong>SUID (<code>4</code>, <code>s</code> in user triplet)</strong> runs an executable with the <em>owner\'s</em> privileges (e.g., <code>/usr/bin/passwd</code> runs as <code>root</code>—unauthorized SUID binaries are a prime privilege-escalation vector); <strong>SGID (<code>2</code>, <code>s</code> in group triplet)</strong> runs with group rights or enforces group inheritance in a directory; <strong>Sticky Bit (<code>1</code>, <code>t</code> on <code>/tmp</code>)</strong> ensures users can only delete their own files inside shared writable directories.</li>' +
            '</ul>' +
            '<p>Only the <strong><code>root</code></strong> user can override Linux file permissions (CyberEss Q200).</p>',
        ru: '<p>Для каждого объекта Linux задаются права трём категориям — <strong>владелец (u)</strong>, <strong>группа (g)</strong>, <strong>остальные (o)</strong> — из трёх битов: <strong>чтение (r = 4)</strong>, <strong>запись (w = 2)</strong>, <strong>выполнение (x = 1)</strong>. Для каталога бит <code>x</code> разрешает <strong>вход</strong> внутрь (<code>cd</code>). В <code>ls -l</code> первый символ — тип (<code>-</code> файл, <code>d</code> папка, <code>l</code> ссылка), затем три тройки: например, <code>-rwxrw-r--</code> = <code>764</code>.</p>' +
            '<ul>' +
            '<li><code>chmod</code> меняет права числами (<code>chmod 764 file</code>) или буквами (<code>chmod o-x /home/joe</code>, <code>chmod u+x script.sh</code>).</li>' +
            '<li><code>chown user:group file</code> меняет владельца и группу; <code>chgrp group file</code> — только группу (важно при увольнении сотрудника).</li>' +
            '<li><code>umask</code> задаёт биты, <em>вычитаемые</em> по умолчанию при создании файлов (от <code>666</code>) и папок (от <code>777</code>): при <code>umask 022</code> файлы получают <code>644</code>, папки — <code>755</code>.</li>' +
            '<li><strong>Специальные биты (первая цифра из четырёх):</strong> <strong>SUID (<code>4</code>)</strong> запускает файл с правами <em>владельца</em> (как <code>/usr/bin/passwd</code> от <code>root</code> — лишние SUID-программы опасны повышением привилегий); <strong>SGID (<code>2</code>)</strong> даёт права группы или наследование группы в папке; <strong>Sticky Bit (<code>1</code>)</strong> на <code>/tmp</code> не даёт удалять чужие файлы в общей папке.</li>' +
            '</ul>' +
            '<p>Единственный пользователь, способный обойти любые права доступа к файлам, — <strong><code>root</code></strong> (CyberEss Q200).</p>',
        code: {
          label: 'Linux Permissions, umask & Finding SUID Binaries',
          content: '$ ls -l report.txt\n-rwxrw-r-- 1 sales staff 4096 Oct 15 10:00 report.txt   # Octal 764; group staff has rw-\n\n$ chmod 750 deploy.sh\n$ sudo chown analyst:soc deploy.sh\n$ sudo chgrp secops /var/log/audit.log\n$ umask 027\n$ find / -perm -4000 2>/dev/null   # Audit all SUID binaries'
        },
        hook: {
          en: 'Memory Hook: r=4, w=2, x=1. SUID=4, SGID=2, Sticky=1. On a folder, x = enter. Who overrides all permissions? root.',
          ru: 'Крючок: r=4, w=2, x=1. Спецбиты: SUID=4, SGID=2, Sticky=1. Для папки x = войти внутрь. Обойти права может только root.'
        }
      },
      {
        id: 'm08-6',
        num: '8.6',
        titleEn: 'Package Management (apt-get update vs upgrade, dpkg) & XZ Utils Backdoor (CVE-2024-3094)',
        titleRu: 'Менеджеры пакетов (apt-get update vs upgrade, dpkg) и бэкдор XZ Utils (CVE-2024-3094)',
        en: '<p>Software on Linux is distributed through cryptographically signed repositories managed by package tools: <strong><code>apt</code> / <code>dpkg</code></strong> (Debian, Ubuntu, Kali), <strong><code>dnf</code> / <code>yum</code> / <code>rpm</code></strong> (RedHat/CentOS/Fedora), and <strong><code>pacman</code></strong> (Arch). Understanding the two-step APT workflow is essential:</p>' +
            '<ul>' +
            '<li><code>sudo apt-get update</code>: downloads fresh <strong>package index lists</strong> from repositories (does <em>not</em> modify installed programs).</li>' +
            '<li><code>sudo apt-get upgrade</code>: downloads and installs newer versions of <strong>currently installed packages</strong> based on that refreshed list.</li>' +
            '<li><code>dpkg</code>: low-level Debian package tool (<code>dpkg -l</code> lists installed packages; <code>dpkg -i pkg.deb</code> installs a local <code>.deb</code> without auto-resolving remote dependencies).</li>' +
            '</ul>' +
            '<p><strong>Supply-Chain Reality Check — XZ Utils (<code>CVE-2024-3094</code>, 2024, L10):</strong> Although Linux\'s open-source model speeds vulnerability discovery, trust in upstream maintainers can be weaponized. In 2024, a social-engineered co-maintainer ("Jia Tan") inserted an obfuscated backdoor inside release tarballs of <code>xz</code>/<code>liblzma</code> (versions 5.6.0–5.6.1). When <code>OpenSSH</code> linked <code>libsystemd</code> &rarr; <code>liblzma</code>, the backdoor hooked SSH authentication to permit unauthorized remote code execution. It was caught before hitting major stable enterprise releases because a developer (Andres Freund) investigated an unusual ~500 ms SSH CPU slowdown. Combined with L10\'s npm <code>chalk</code>/<code>debug</code> supply-chain hijacks, it proves defenders must verify package sources, pin hashes, and monitor anomalous behavior.</p>',
        ru: '<p>Программы в Linux ставятся из репозиториев, проверяемых криптографическими подписями: <strong><code>apt</code> / <code>dpkg</code></strong> (Debian, Ubuntu, Kali), <strong><code>dnf</code> / <code>yum</code> / <code>rpm</code></strong> (RedHat/CentOS), <strong><code>pacman</code></strong> (Arch). Важно различать два шага обновления:</p>' +
            '<ul>' +
            '<li><code>sudo apt-get update</code>: скачивает только свежий <strong>список доступных пакетов (индекс)</strong>, ничего не устанавливая.</li>' +
            '<li><code>sudo apt-get upgrade</code>: загружает и устанавливает новые версии <strong>уже установленных пакетов</strong> по обновлённому списку.</li>' +
            '<li><code>dpkg</code>: низкоуровневый инструмент Debian (<code>dpkg -l</code> — список пакетов; <code>dpkg -i</code> — установка локального <code>.deb</code>).</li>' +
            '</ul>' +
            '<p><strong>Атака на цепочку поставок — XZ Utils (<code>CVE-2024-3094</code>, 2024, L10):</strong> Открытый код не спасает от скрытой диверсии на уровне мейнтейнеров. В 2024 году злоумышленник втёрся в доверие и внедрил обфусцированный бэкдор в архивы релизов <code>xz</code>/<code>liblzma</code> (5.6.0–5.6.1), перехватывавший аутентификацию OpenSSH через <code>systemd</code>. Инцидент раскрыли до выхода в стабильные дистрибутивы из-за странной задержки SSH на 500 мс. Вместе с атакой на npm-пакеты <code>chalk</code>/<code>debug</code> (L10) это показывает важность контроля зависимостей и проверки подписей пакетов.</p>',
        trap: {
          en: 'Exam Trap: "apt-get update" ONLY refreshes the package list—it does NOT install patches. You must run "apt-get upgrade" afterward to update installed packages.',
          ru: 'Ловушка экзамена: apt-get update обновляет ТОЛЬКО список пакетов, а не сами программы; установка обновлений выполняется командой apt-get upgrade.'
        }
      },
      {
        id: 'm08-7',
        num: '8.7',
        titleEn: 'Process Management (fork, PID 1, ps, top, kill), Pipes & Core CLI Utilities',
        titleRu: 'Управление процессами (fork, PID 1, ps, top, kill), конвейеры (pipes) и базовые команды CLI',
        en: '<p><strong>Processes &amp; Daemons:</strong> New Linux processes are spawned via <strong>forking</strong> (a parent process creates a duplicate child process with the same code and a new unique PID). On modern <code>systemd</code> distributions, <code>init</code> / <code>systemd</code> is always the first process (<strong>PID 1</strong>). A <strong>daemon</strong> is a background service running without user interaction (e.g., <code>sshd</code>, <code>sssd</code> for single sign-on).</p>' +
            '<ul>' +
            '<li><code>ps aux</code> or <code>ps -ef</code>: static snapshot of running processes, users, and PIDs.</li>' +
            '<li><code>top</code> / <code>htop</code>: live, dynamically updating view of CPU/RAM and processes.</li>' +
            '<li><code>kill &lt;PID&gt;</code> (or <code>kill -9 &lt;PID&gt;</code>): terminates a process by PID.</li>' +
            '<li><code>lsof</code>: lists open files and network sockets held by processes (e.g., <code>lsof -i :22</code> or <code>lsof -p &lt;PID&gt;</code>).</li>' +
            '</ul>' +
            '<p><strong>Essential Linux CLI &amp; Redirection:</strong> The shell locates executables via <code>$PATH</code>. Know every core exam command: <code>man &lt;cmd&gt;</code> (displays manual pages—<code>man man</code> documents <code>man</code> itself, CyberEss Q118), <code>pwd</code> (print working directory) vs <code>passwd</code> (change password), <code>ls -la</code>, <code>cd</code>, <code>mkdir</code>, <code>cp</code>, <code>mv</code>, <code>rm</code>, <code>cat</code>, <code>dd</code> (low-level byte-for-byte disk/image copy), <code>grep</code> (string search), <strong>pipe <code>|</code></strong> (sends stdout of one command to stdin of the next, e.g., <code>ls -l | grep host</code>), and <code>&gt;</code> (redirects output into a file).</p>',
        ru: '<p><strong>Процессы и демоны:</strong> Процессы в Linux порождаются механизмом <strong>fork</strong> (родитель создаёт копию с тем же кодом и новым PID). Первым процессом при старте является <code>init</code> / <code>systemd</code> (<strong>PID 1</strong>). <strong>Демон (daemon)</strong> — фоновая служба без участия пользователя (например, <code>sshd</code> или <code>sssd</code> для единого входа).</p>' +
            '<ul>' +
            '<li><code>ps aux</code> / <code>ps -ef</code>: статический снимок запущенных процессов и их PID.</li>' +
            '<li><code>top</code> / <code>htop</code>: мониторинг процессов и ресурсов в реальном времени.</li>' +
            '<li><code>kill &lt;PID&gt;</code> (или <code>kill -9 &lt;PID&gt;</code>): завершение процесса по PID.</li>' +
            '<li><code>lsof</code>: показывает открытые файлами и процессами дескрипторы и сокеты (<code>lsof -i :443</code>).</li>' +
            '</ul>' +
            '<p><strong>Базовые утилиты CLI и конвейеры:</strong> Оболочка находит команды по переменной пути (path). Обязательный минимум: <code>man &lt;cmd&gt;</code> (справка — <code>man man</code> открывает документацию о самой <code>man</code>, CyberEss Q118), <code>pwd</code> (текущая папка) в отличие от <code>passwd</code> (смена пароля), <code>ls -la</code>, <code>cd</code>, <code>mkdir</code>, <code>cp</code>, <code>mv</code>, <code>rm</code>, <code>cat</code>, <code>dd</code> (побитовое копирование данных), <code>grep</code> (поиск строк), <strong>конвейер <code>|</code></strong> (передаёт вывод одной команды на вход следующей: <code>ls -l | grep host</code>) и <code>&gt;</code> (запись вывода в файл).</p>',
        code: {
          label: 'Linux Process, Open File & Pipe Inspection',
          content: '$ ps aux | grep sshd\n$ top\n$ sudo lsof -i :22\n$ ls -l /etc | grep hosts > hosts_list.txt\n$ man man'
        },
        trap: {
          en: 'Exam Trap: Do not mix up pwd (prints working directory) and passwd (changes user password). Pipe "|" connects commands together; ">" redirects output to a file.',
          ru: 'Ловушка экзамена: не путайте pwd (показывает текущую папку) и passwd (меняет пароль). Символ | объединяет команды в цепочку, а > записывает вывод в файл.'
        }
      },
      {
        id: 'm08-8',
        num: '8.8',
        titleEn: 'Network Diagnostics (ss / netstat -tunap, Nmap, Telnet Probe) & Well-Known Ports',
        titleRu: 'Сетевая диагностика (ss / netstat -tunap, Nmap, Telnet) и стандартные порты',
        en: '<p>Ports allow a single host to run multiple server daemons simultaneously. Port ranges divide into <strong>Well-Known (0–1023)</strong>, <strong>Registered (1024–49151)</strong>, and <strong>Dynamic/Ephemeral (49152–65535)</strong>. Security analysts verify active listeners and remote exposures using:</p>' +
            '<ul>' +
            '<li><code>ss -tunap</code> (modern) and <code>netstat -tunap</code> (classic): <code>t</code>=TCP, <code>u</code>=UDP, <code>n</code>=numeric, <code>a</code>=all sockets, <code>p</code>=PID/program name. Output like <code>0.0.0.0:80 LISTEN</code> indicates port 80 is listening on all interfaces; look up the PID via <code>ps</code> to identify the binary.</li>' +
            '<li><code>ip address</code> (replaces deprecated <code>ifconfig</code>) and <code>iwconfig</code> (configures wireless interfaces).</li>' +
            '<li><code>nmap</code>: discovers hosts, open ports, OS fingerprints, and firewalls. Standard scan checks TCP; <code>sudo nmap -sU</code> scans UDP (requires root); <code>-sV</code> probes service versions; <code>-A</code> enables OS/version detection, NSE scripts, and SSH host keys.</li>' +
            '<li><code>telnet &lt;host&gt; &lt;port&gt;</code>: connects to any TCP port to inspect its raw service banner (cannot probe UDP ports, and must never be used for cleartext administration).</li>' +
            '</ul>',
        ru: '<p>Порты позволяют одному серверу обслуживать множество служб одновременно. Диапазоны портов: <strong>хорошо известные (Well-Known, 0–1023)</strong>, <strong>зарегистрированные (1024–49151)</strong> и <strong>динамические (49152–65535)</strong>. Инструменты анализа сети в Linux:</p>' +
            '<ul>' +
            '<li><code>ss -tunap</code> и <code>netstat -tunap</code>: <code>t</code>=TCP, <code>u</code>=UDP, <code>n</code>=числовые адреса/порты, <code>a</code>=все сокеты, <code>p</code>=PID и имя процесса (строка <code>0.0.0.0:80 LISTEN</code> значит прослушивание на всех интерфейсах).</li>' +
            '<li><code>ip address</code> (современная замена устаревшего <code>ifconfig</code>) и <code>iwconfig</code> (настройка Wi-Fi адаптеров).</li>' +
            '<li><code>nmap</code>: поиск хостов, открытых портов, ОС и файрволов. Базовый скан проверяет TCP; для UDP нужен <code>sudo nmap -sU</code>; <code>-sV</code> определяет версии служб; <code>-A</code> запускает скрипты и показывает SSH-ключи.</li>' +
            '<li><code>telnet &lt;ip&gt; &lt;port&gt;</code>: проверяет ответ и баннер <em>только TCP</em>-порта (к UDP не подключается; для удалённого входа запрещён).</li>' +
            '</ul>',
        table: {
          captionEn: 'Course Well-Known Ports & Security Notes',
          captionRu: 'Стандартные порты курса (0–1023) и заметки по безопасности',
          headersEn: ['Port(s)', 'Protocol / Service', 'Security Relevance'],
          headersRu: ['Порт(ы)', 'Протокол / служба', 'Значение для безопасности'],
          rows: [
            ['20 / 21', 'FTP (TCP)', 'Cleartext file transfer; replace with SFTP/FTPS/SCP'],
            ['22', 'SSH (TCP)', 'Encrypted remote shell & SCP/SFTP; disable root SSH login'],
            ['23', 'Telnet (TCP)', 'Cleartext remote login—disable; only useful as TCP banner probe'],
            ['25', 'SMTP (TCP)', 'Email routing; inspect for open relays & spoofing'],
            ['53', 'DNS (UDP/TCP)', 'Name resolution; frequent C2/exfiltration channel after compromise'],
            ['67 / 68', 'DHCP (UDP)', 'Dynamic IP assignment; watch for rogue DHCP servers'],
            ['69', 'TFTP (UDP)', 'Trivial unauthenticated file transfer'],
            ['80 / 443', 'HTTP / HTTPS (TCP)', 'Port 80 is most commonly targeted; 443 encrypts traffic via TLS'],
            ['110 / 143', 'POP3 / IMAP (TCP)', 'Cleartext mail retrieval (replace with POP3S 995 / IMAPS 993)'],
            ['123', 'NTP (UDP)', 'Time synchronization—mandatory for log correlation & Kerberos'],
            ['161 / 162', 'SNMP (UDP)', 'Network management & traps; use SNMPv3 with auth/encryption']
          ]
        },
        trap: {
          en: 'Exam Trap: Telnet CANNOT connect to UDP ports, and "nmap -sU" requires sudo/root privileges. Most attacked entry port = 80; common post-compromise exfiltration port = 53 (DNS).',
          ru: 'Ловушка экзамена: Telnet не может подключаться к UDP-портам, а сканирование UDP в Nmap (-sU) требует прав root/sudo. Самый частый порт атаки — 80, частый канал утечки после взлома — 53 (DNS).'
        }
      },
      {
        id: 'm08-9',
        num: '8.9',
        titleEn: 'Linux Logs (/var/log/auth.log vs secure, journalctl), Rootkits & Device Hardening',
        titleRu: 'Журналы Linux (/var/log/auth.log vs secure, journalctl), руткиты и укрепление ОС',
        en: '<p><strong>Linux Logging Architecture:</strong> Log lines in <code>/var/log</code> begin with timestamps and record kernel, daemon, and login activity. Log rotation (<code>logrotate</code>) periodically compresses old files (e.g., <code>access.log.1.gz</code>). Key log files:</p>' +
            '<ul>' +
            '<li><code>/var/log/auth.log</code> (Debian/Ubuntu) vs <code>/var/log/secure</code> (RedHat/CentOS): authentication events. Expect thousands of automated SSH brute-force failures daily—the analyst hunts for the <strong>one successful login</strong> hidden among them.</li>' +
            '<li><code>/var/log/syslog</code> (Debian/Ubuntu) vs <code>/var/log/messages</code> (RHEL/CentOS): general non-critical system messages.</li>' +
            '<li><code>/var/log/dmesg</code> (hardware devices &amp; drivers at boot), <code>/var/log/kern.log</code> (kernel messages), <code>boot.log</code> (startup), and <code>cron</code> (scheduled jobs).</li>' +
            '<li><strong>Live &amp; Structured Viewing:</strong> Use <code>tail -f /var/log/auth.log</code> to watch new entries live (<code>cat</code>, <code>more</code>, <code>less</code> are static). On <code>systemd</code> hosts, query the binary journal with <code>journalctl</code> (<code>-b</code> current boot, <code>-u ssh</code> specific service unit, <code>-f</code> follow live).</li>' +
            '</ul>' +
            '<p><strong>Rootkits &amp; Hardening:</strong> A <strong>rootkit</strong> modifies the <strong>operating system kernel</strong> or system binaries to escalate privileges and hide malicious processes/files (CyberEss Q162). Because an infected host\'s own <code>ps</code>/<code>ls</code>/<code>chkrootkit</code> binaries may lie (<code>chkrootkit</code> and <code>rkhunter</code> only catch known signatures, never 100%), detect rootkits by booting from <strong>trusted external read-only media</strong>, and eradicate by <strong>reinstalling the OS cleanly</strong>. Core Linux hardening practices: physical security, minimize installed packages, disable unused default services, use <strong>SSH and disable root login over SSH</strong> (<code>PermitRootLogin no</code>, CyberEss Q164), patch continuously, disable USB auto-detection, enforce strong non-reused passwords with periodic rotation (per course list), and audit logs regularly.</p>',
        ru: '<p><strong>Журналы Linux:</strong> Каждая строка в <code>/var/log</code> начинается с метки времени, а ротация сжимает старые логи (<code>access.log.1.gz</code>). Важнейшие файлы:</p>' +
            '<ul>' +
            '<li><code>/var/log/auth.log</code> (Debian/Ubuntu) против <code>/var/log/secure</code> (RedHat/CentOS): события входа и аутентификации (среди тысяч бот-ошибок перебора SSH аналитик ищет один успешный вход).</li>' +
            '<li><code>/var/log/syslog</code> (Debian/Ubuntu) против <code>/var/log/messages</code> (RHEL/CentOS): общие системные сообщения.</li>' +
            '<li><code>/var/log/dmesg</code> (оборудование и драйверы), <code>/var/log/kern.log</code> (ядро), <code>boot.log</code> (загрузка), <code>cron</code> (планировщик).</li>' +
            '<li><strong>Просмотр в реальном времени:</strong> используйте <code>tail -f</code> (утилиты <code>cat</code>/<code>more</code>/<code>less</code> не обновляются вживую). Для систем с <code>systemd</code> служит <code>journalctl</code> (<code>-b</code> текущая загрузка, <code>-u ssh</code> конкретная служба, <code>-f</code> наблюдение в реальном времени).</li>' +
            '</ul>' +
            '<p><strong>Руткиты и Hardening:</strong> <strong>Руткит</strong> модифицирует <strong>операционную систему</strong> (ядро и модули), скрывая процессы и повышая привилегии (CyberEss Q162). Так как утилиты внутри заражённой ОС подделываются, проверять диск нужно с <strong>доверенного внешнего носителя</strong> (<code>chkrootkit</code>/<code>rkhunter</code> дают не 100% гарантии), а удалять — <strong>переустановкой ОС</strong>. Правила укрепления (hardening): физическая защита, минимум пакетов, отключение лишних служб, <strong>SSH с запретом входа root по SSH</strong> (<code>PermitRootLogin no</code>, CyberEss Q164), своевременные обновления, отключение автоопределения USB, стойкие неповторяющиеся пароли и регулярный анализ логов.</p>',
        code: {
          label: 'Live Log Monitoring, Systemd Journal & Rootkit Checks',
          content: '$ sudo tail -f /var/log/auth.log\n$ sudo grep "Accepted" /var/log/auth.log\n$ sudo journalctl -u ssh -b --no-pager\n$ sudo journalctl -f\n$ sudo chkrootkit\n$ sudo rkhunter --check'
        },
        trap: {
          en: 'Exam Trap: Authentication events live in /var/log/auth.log (Ubuntu/Debian) vs /var/log/secure (RedHat/CentOS). Wrong hardening distractors flip the rules ("allow USB auto-detection", "reuse old passwords", "keep default services enabled").',
          ru: 'Ловушка экзамена: логи входа — /var/log/auth.log в Ubuntu/Debian, но /var/log/secure в RedHat/CentOS. Неверные варианты про hardening на экзамене просто переворачивают правила («разрешить автоподключение USB», «оставить службы по умолчанию»).'
        }
      }
    ],
    quiz: [
      {
        qEn: 'What is a Linux distribution, what roles do X11, GNOME, and KDE play, and why is Linux the OS of choice in the SOC?',
        qRu: 'Что такое дистрибутив Linux, какую роль играют X11, GNOME и KDE и почему SOC выбирает Linux?',
        aEn: 'A distribution bundles the Linux kernel with custom tools and packages (free; organizations pay for support). X11 provides the base GUI framework (windows/input), while window managers like GNOME (Ubuntu default GNOME 3) and KDE define the interface. SOCs choose Linux because it is open source, has a powerful CLI, gives the administrator greater control over the OS and network communications, and hosts native tools (Security Onion, Sguil, Kali).',
        aRu: 'Дистрибутив объединяет ядро Linux с набором инструментов и пакетов (платят за поддержку). X11 рисует окна и обрабатывает ввод, а внешний вид задают GNOME (GNOME 3 в Ubuntu) и KDE. SOC выбирает Linux за открытый код, мощный CLI, полный контроль администратора над ОС и сетью, а также наличие инструментов (Security Onion, Sguil, Kali).'
      },
      {
        qEn: 'What are /etc, /var/log, /proc, /sys, /etc/passwd, and /etc/shadow used for, and what do $1$, $5$, $6$, and $y$ mean in /etc/shadow?',
        qRu: 'Для чего служат /etc, /var/log, /proc, /sys, /etc/passwd и /etc/shadow, и что означают префиксы $1$, $5$, $6$ и $y$ в /etc/shadow?',
        aEn: '/etc stores system configs (restart service after edits); /var/log stores logs; /proc and /sys are virtual RAM filesystems for processes/kernel and hardware/drivers. /etc/passwd holds public account info with an "x" placeholder, while root-only /etc/shadow stores salted password hashes: $1$=MD5, $5$=SHA-256, $6$=SHA-512, $y$=yescrypt.',
        aRu: '/etc хранит системные конфиги (нужен перезапуск службы после правки); /var/log — журналы; /proc и /sys — виртуальные ФС в памяти для процессов/ядра и оборудования. /etc/passwd хранит публичные поля с меткой «x», а доступный только root /etc/shadow содержит солёные хеши: $1$=MD5, $5$=SHA-256, $6$=SHA-512, $y$=yescrypt.'
      },
      {
        qEn: 'Compare ext2, ext3, ext4, and Swap, and list three advantages of symbolic links over hard links.',
        qRu: 'Сравните ext2, ext3, ext4 и Swap и назовите три преимущества символических ссылок перед жёсткими.',
        aEn: 'ext2 has no journal (fewer writes, suits flash drives); ext3 adds a journal for crash recovery; ext4 adds extents and 16 TB file sizes; Swap is disk overflow much slower than RAM. Symbolic links (unlike hard links) show the original file path, can link across different file systems, and can link to directories—though they break if the original is deleted.',
        aRu: 'ext2 без журнала (бережёт флешки); ext3 добавляет журнал; ext4 добавляет экстенты и файлы до 16 ТБ; Swap — медленная подкачка на диске. Символические ссылки показывают путь к оригиналу, работают между разными ФС и могут вести на каталоги (но ломаются при удалении оригинала).'
      },
      {
        qEn: 'Convert "-rwxrw-r--" to octal, explain what "x" does on a directory, explain umask 022 and SUID (4), and name who can bypass permissions.',
        qRu: 'Переведите права -rwxrw-r-- в число, объясните бит x на папке, работу umask 022 и бита SUID (4), и назовите пользователя, обходящего права.',
        aEn: '-rwxrw-r-- equals 764 (owner=7, group=6, others=4). On a directory, x permits entering (cd). umask 022 subtracts bits from 666 (files -> 644) and 777 (dirs -> 755). SUID (4xxx) runs a binary with the owner\'s privileges (e.g., /usr/bin/passwd as root). Only root can override file permissions.',
        aRu: '-rwxrw-r-- = 764. На папке x даёт право войти внутрь. umask 022 вычитается из 666 (файлы -> 644) и 777 (папки -> 755). SUID (4xxx) запускает программу с правами её владельца. Обойти права может только root.'
      },
      {
        qEn: 'What is the exact difference between "apt-get update" and "apt-get upgrade", and how did XZ Utils (CVE-2024-3094) threaten Linux servers?',
        qRu: 'В чём разница между apt-get update и apt-get upgrade, и в чём суть угрозы XZ Utils (CVE-2024-3094)?',
        aEn: 'apt-get update only refreshes local package index lists from repositories; apt-get upgrade actually installs newer versions of installed packages. In CVE-2024-3094 (2024), a compromised upstream maintainer injected a backdoor into xz/liblzma release tarballs that hooked OpenSSH authentication via systemd, underscoring supply-chain verification.',
        aRu: 'apt-get update обновляет лишь индекс (список пакетов), а apt-get upgrade устанавливает обновления программ. В инциденте XZ Utils (CVE-2024-3094) внедрившийся мейнтейнер спрятал бэкдор в релизах xz/liblzma для перехвата OpenSSH через systemd, доказав важность защиты цепочки поставок.'
      },
      {
        qEn: 'How are new Linux processes created, what is PID 1, and what do "ps aux", "ss -tunap", "nmap -sU", and "tail -f" do?',
        qRu: 'Как создаются процессы в Linux, что такое PID 1 и что делают команды ps aux, ss -tunap, nmap -sU и tail -f?',
        aEn: 'Processes spawn via forking (copy of parent with new PID); init/systemd is PID 1. "ps aux" lists a process snapshot, "ss -tunap" shows TCP/UDP listening ports and sockets with owning PIDs, "nmap -sU" runs a UDP port scan (needs sudo), and "tail -f" follows log entries live in real time.',
        aRu: 'Процессы создаются через fork; PID 1 — init/systemd. ps aux выводит снимок процессов, ss -tunap показывает TCP/UDP-сокеты с PID, nmap -sU сканирует UDP-порты (требует sudo), а tail -f следит за обновлениями лога в реальном времени.'
      },
      {
        qEn: 'Where are authentication logs stored on Ubuntu vs RedHat, what does a rootkit modify, and how is it removed?',
        qRu: 'Где лежат журналы входа в Ubuntu и RedHat, что изменяет руткит и как его удаляют?',
        aEn: 'Authentication logs are in /var/log/auth.log on Ubuntu/Debian and /var/log/secure on RedHat/CentOS (systemd queries via journalctl). A rootkit modifies the operating system kernel/binaries to hide and persist; check from trusted external media (chkrootkit/rkhunter are not 100%) and remove by reinstalling the OS.',
        aRu: 'Журналы аутентификации — /var/log/auth.log (Ubuntu/Debian) и /var/log/secure (RedHat/CentOS), а в systemd — journalctl. Руткит модифицирует ядро ОС; проверяют с доверенного носителя (chkrootkit не даёт 100%), а лечат полной переустановкой ОС.'
      }
    ]
  });

  // =========================================================================
  // M09 — SYSTEM AND ENDPOINT PROTECTION
  // =========================================================================
  window.CSF_TOPICS.push({
    id: 'm09',
    part: 'part2',
    code: 'M09',
    lectures: ['L2', 'L6', 'L7', 'L10', 'L13'],
    titleEn: 'System and Endpoint Protection',
    titleRu: 'Защита систем и конечных точек',
    summaryEn: 'Comprehensive textbook guide to defending endpoints and systems: malware taxonomy & fileless LotL attacks (PowerShell/WMI, ClickFix, ShadyPanda, Lumma), Signature vs Heuristic/Behavioral detection and Antivirus vs EDR, Host Firewalls, HIDS vs HIPS vs NIDS (OSSEC), DLP and Cisco AMP/ESA/WSA/NAC, Application Allowlisting (AppLocker) vs Blacklisting and Sandboxing (Threat Grid Glovebox/Emotet), OS Hardening/CIS Baselines/Staged Patching, UEFI Secure/Measured Boot, TPM 2.0, BitLocker/EFS & Apple FileVault/Gatekeeper/Secure Enclave, and Mobile MDM/BYOD/COPE plus the 3-2-1-1-0 Backup Rule.',
    summaryRu: 'Полный учебный конспект по защите конечных точек и ОС: таксономия вредоносов и бесфайловые атаки LotL (PowerShell/WMI, ClickFix, ShadyPanda, Lumma), сигнатурный, эвристический и поведенческий анализ, Антивирус против EDR, хостовые файрволы, HIDS/HIPS/NIDS (OSSEC), DLP и интеграция Cisco AMP/ESA/WSA/NAC, белые списки AppLocker и песочницы (Glovebox/Emotet), укрепление ОС, эталоны CIS и поэтапный патчинг, UEFI Secure/Measured Boot, TPM 2.0, BitLocker/EFS и защита Apple (FileVault, Gatekeeper, Secure Enclave), MDM/BYOD/COPE и правило резервного копирования 3-2-1-1-0.',
    tags: ['endpoint-protection', 'malware', 'fileless', 'lotl', 'edr', 'hids', 'hips', 'ossec', 'dlp', 'applocker', 'sandbox', 'patch-management', 'cis-baseline', 'secure-boot', 'measured-boot', 'tpm', 'bitlocker', 'filevault', 'mdm', '3-2-1-1-0'],
    sections: [
      {
        id: 'm09-1',
        num: '9.1',
        titleEn: 'Malware Taxonomy, Fileless / Living-off-the-Land (LotL) & Client Threat Cases (L2, L10)',
        titleRu: 'Виды вредоносного ПО, бесфайловые атаки LotL и современные клиентские угрозы (L2, L10)',
        en: '<p>Most endpoint compromises arrive through human interaction (phishing emails, malicious links, Office VBA macros, or USB baiting such as L2\'s <em>"Traffic apple"</em> and AnyDesk/TeamViewer remote access abuse) rather than unpatched remote exploits alone.</p>' +
            '<ul>' +
            '<li><strong>Virus:</strong> attaches to a host file and requires user execution to spread.</li>' +
            '<li><strong>Worm:</strong> self-replicates autonomously across networks—one infected host can saturate bandwidth (CyberEss Q57).</li>' +
            '<li><strong>Trojan / Backdoor / Loader:</strong> disguises as useful software to open remote access (e.g., <em>Netbus</em>, CyberEss Q102, or polymorphic Trojan/worm/loader <strong>Emotet</strong>).</li>' +
            '<li><strong>Spyware / Keylogger &amp; Adware:</strong> keyloggers secretly capture keystrokes/credentials; adware injects pop-ups and redirects.</li>' +
            '<li><strong>Ransomware:</strong> encrypts files/databases and demands extortion payment (highest financial impact).</li>' +
            '<li><strong>Fileless Malware &amp; LotL (Living off the Land):</strong> abuses legitimate OS tools (<strong>PowerShell</strong>, <strong>WMI</strong>, Python/Bash scripts) directly in RAM without dropping executable files on disk—leaving minimal footprints (and in classic course theory, ending upon system reboot unless persisted in Registry/WMI).</li>' +
            '<li><strong>Rogue Antivirus &amp; Unapproved Software:</strong> rogue AV displays fake OS infection warnings—never click anywhere inside the pop-up; unapproved software may be benign but violates security policy and must be removed.</li>' +
            '</ul>' +
            '<p><strong>Modern L10 Client Threats:</strong> malicious browser extensions (<strong>ShadyPanda</strong>), infostealers (<strong>Lumma</strong> stealing live browser session cookies to <strong>bypass 2FA completely</strong>), and user-executed traps (<strong>ClickFix</strong> tricking users into pressing <code>Win+R, Ctrl+V, Enter</code>).</p>',
        ru: '<p>Подавляющее большинство заражений начинается через человека (фишинговые письма, ссылки, макросы Word, подброшенные флешки «Traffic apple» или легитимный софт AnyDesk/TeamViewer из L2).</p>' +
            '<ul>' +
            '<li><strong>Вирус:</strong> привязан к файлу, требует запуска пользователем.</li>' +
            '<li><strong>Червь (Worm):</strong> распространяется по сети самостоятельно и быстро перегружает канал (CyberEss Q57).</li>' +
            '<li><strong>Троян / бэкдор / загрузчик:</strong> маскируется под полезную программу и открывает скрытый доступ (например, <em>Netbus</em> или полиморфный троян-червь-загрузчик <strong>Emotet</strong>).</li>' +
            '<li><strong>Spyware / Keylogger и Adware:</strong> кейлоггеры перехватывают нажатия клавиш, adware показывает рекламу и подменяет переходы.</li>' +
            '<li><strong>Ransomware (вымогатели):</strong> шифруют данные компании и требуют выкуп.</li>' +
            '<li><strong>Бесфайловые вредоносы (Fileless / LotL):</strong> работают прямо в ОЗУ через легитимные средства ОС (<strong>PowerShell</strong>, <strong>WMI</strong> — атака <em>Living off the Land</em>), не записывая файлов на диск (по курсу исчезают после перезагрузки, если не закреплены).</li>' +
            '<li><strong>Поддельный антивирус (Rogue AV) и неодобренное ПО:</strong> на фальшивом предупреждении нельзя нажимать никуда; неодобренное ПО удаляется за нарушение политики безопасности.</li>' +
            '</ul>' +
            '<p><strong>Актуальные клиентские угрозы (L10):</strong> вредоносные расширения браузера (<strong>ShadyPanda</strong>), инфостилеры (<strong>Lumma</strong> крадёт сессионные cookie, полностью <strong>обходя 2FA</strong>) и ловушки <strong>ClickFix</strong> (<code>Win+R, Ctrl+V, Enter</code>).</p>',
        trap: {
          en: 'Exam Trap: "Executes in RAM using PowerShell with no files written to disk" = Fileless malware. Why remove unapproved software even if not malicious? Because it violates security policy.',
          ru: 'Ловушка экзамена: «выполняется в памяти через PowerShell без записи файлов» -> fileless malware. Неодобренное ПО удаляют, даже если оно не вредоносное, так как оно нарушает политику безопасности.'
        }
      },
      {
        id: 'm09-2',
        num: '9.2',
        titleEn: 'Detection Engines (Signature vs Heuristic vs Behavioral) & Antivirus vs EDR',
        titleRu: 'Методы обнаружения (сигнатурный, эвристический, поведенческий) и Антивирус против EDR',
        en: '<p>Antimalware software protects against adware, untrusted sources, phishing sites, viruses (quarantine), and spyware using three core detection methods:</p>' +
            '<ul>' +
            '<li><strong>Signature-Based Detection:</strong> recognizes exact byte sequences/hashes of <em>known</em> malware files. Fast and low false-positive rate, but blind to <strong>zero-day</strong> threats and <strong>polymorphic malware</strong> that alters its signature on every infection.</li>' +
            '<li><strong>Heuristics-Based Detection:</strong> scans code for <em>general structural features</em> or suspicious traits shared across malware families.</li>' +
            '<li><strong>Behavior-Based Detection:</strong> analyzes suspicious runtime actions (e.g., an Office macro spawning PowerShell to encrypt user files).</li>' +
            '</ul>' +
            '<p><strong>Agent-Based vs Agentless &amp; Telemetry:</strong> <em>Agent-based</em> protection installs software on every host; <em>agentless</em> scans virtual machines centrally from the hypervisor/management layer to save VM CPU/RAM. <strong>Telemetry</strong> provides comprehensive logging sent from host agents to a central platform (CyberEss Q210).</p>' +
            '<p><strong>Signature Antivirus vs Modern EDR:</strong> Traditional AV acts like an apartment door guard—blocking known bad files on a single machine, blind to coordinated lateral movement across neighbors. <strong>EDR (Endpoint Detection and Response)</strong> continuously records process trees, registry edits, WMI/PowerShell commands, and network sockets across every host, correlating events centrally to detect fileless/LotL attacks and isolate compromised endpoints in real time.</p>',
        ru: '<p>Защита хоста включает антирекламу, проверку источников, антифишинг, антивирус (карантин) и антишпионские модули, используя три метода обнаружения:</p>' +
            '<ul>' +
            '<li><strong>Сигнатурный (Signature-based):</strong> ищет точные отпечатки <em>известных</em> вредоносных файлов. Быстрый, но бессилен против угроз <strong>zero-day</strong> и <strong>полиморфных</strong> вредоносов, меняющих код.</li>' +
            '<li><strong>Эвристический (Heuristics-based):</strong> выявляет <em>общие характерные признаки</em> и шаблоны семейств вредоносного ПО.</li>' +
            '<li><strong>Поведенческий (Behavior-based):</strong> отслеживает подозрительную активность при выполнении (например, запуск PowerShell из документа Word).</li>' +
            '</ul>' +
            '<p><strong>Агентная/безагентная защита и телеметрия:</strong> <em>Агентная</em> ставится на каждый хост; <em>безагентная (agentless)</em> сканирует ВМ централизованно без лишней нагрузки на гостей. <strong>Телеметрия</strong> обеспечивает полноценное централизованное логирование событий хоста (CyberEss Q210).</p>' +
            '<p><strong>Сигнатурный антивирус против EDR:</strong> Классический антивирус видит только один компьютер и в основном блокирует известные файлы. <strong>EDR (Endpoint Detection and Response)</strong> непрерывно собирает телеметрию со всех устройств, строит деревья процессов, выявляет поведенческие и бесфайловые (LotL) атаки и позволяет мгновенно изолировать заражённый узел.</p>',
        table: {
          captionEn: 'Traditional Signature AV vs Behavioral / Heuristic EDR',
          captionRu: 'Сравнение классического сигнатурного антивируса и EDR',
          headersEn: ['Dimension', 'Traditional Signature AV', 'Modern EDR'],
          headersRu: ['Критерий', 'Классический сигнатурный AV', 'Современный EDR'],
          rows: [
            ['Primary Method', 'Signature hashes of known files', 'Behavioral + heuristics + process-tree telemetry'],
            ['Zero-Day & Fileless (LotL)', 'Weak (misses novel & RAM-only attacks)', 'Strong (catches PowerShell/WMI parent-child anomalies)'],
            ['Visibility Scope', 'Isolated single host', 'Fleet-wide centralized correlation & threat hunting'],
            ['Response Action', 'Quarantine / delete known file', 'Host network isolation, process kill, forensic timeline']
          ]
        },
        hook: {
          en: 'Memory Hook: Signature = "known malware files"; Heuristics = "general features"; Agentless = "scans from a centralized system"; Telemetry = "comprehensive logging".',
          ru: 'Крючок: Signature — известные файлы; Heuristics — общие признаки; Agentless — централизованное сканирование; Telemetry — подробное журналирование.'
        }
      },
      {
        id: 'm09-3',
        num: '9.3',
        titleEn: 'Host Firewalls, HIDS vs HIPS vs NIDS, OSSEC & Anomaly vs Policy Detection',
        titleRu: 'Хостовые файрволы, HIDS против HIPS и NIDS, OSSEC и методы обнаружения',
        en: '<p><strong>Host-Based &amp; Distributed Firewalls:</strong> Control network traffic entering and leaving a single computer. <strong>Windows Defender Firewall</strong> blocks inbound and allows outbound connections by default across three profiles: <strong>Public</strong> (strictest—airports/cafes), <strong>Private</strong> (isolated behind a home router), and <strong>Domain</strong> (authenticated corporate network). Linux uses kernel-based <strong>iptables</strong> (Netfilter modules), its successor <strong>nftables</strong> (in-kernel VM), and <strong>TCP Wrappers</strong> (IP-based service ACLs/logging). <strong>Distributed firewalls</strong> combine host-based firewalls with centralized policy management (CyberEss Q129).</p>' +
            '<p><strong>HIDS vs HIPS vs NIDS:</strong></p>' +
            '<ul>' +
            '<li><strong>NIDS (Network IDS):</strong> monitors wire packets (blind to encrypted payloads and local keyboard/USB attacks; knows IP but not local user/process).</li>' +
            '<li><strong>HIDS (Host-based IDS):</strong> monitors OS system calls, file access, and Registry modifications, storing logs locally—knows exact <strong>user &amp; process</strong> and sees data <em>after</em> decryption. Classic HIDS detects/logs/alerts; modern agent suites (Section 9.3, e.g., Cisco AMP, Tripwire, AlienVault USM, open-source <strong>OSSEC</strong>) unify AV + firewall + detection/prevention.</li>' +
            '<li><strong>HIPS (Host-based IPS):</strong> actively prevents intrusions by raising alarms, logging, dropping packets, resetting connections, and blocking execution.</li>' +
            '</ul>' +
            '<p><strong>Anomaly-Based vs Policy-Based Detection:</strong> <em>Anomaly-based</em> compares host activity against a learned behavioral baseline—catches novel attacks but generates frequent false alarms. <em>Policy-based</em> checks host actions against predefined explicit rules (fewer false positives, misses unmodeled attacks).</p>',
        ru: '<p><strong>Хостовые и распределённые файрволы:</strong> Контролируют трафик отдельного устройства. <strong>Windows Defender Firewall</strong> по умолчанию блокирует входящие и разрешает исходящие пакеты по трём профилям: <strong>Public</strong> (максимально строгий), <strong>Private</strong> (за домашним роутером) и <strong>Domain</strong> (доверенная сеть компании). В Linux используются модули ядра <strong>iptables</strong> (Netfilter), современный <strong>nftables</strong> и <strong>TCP Wrappers</strong>. <strong>Распределённый файрвол</strong> объединяет хостовые экраны с централизованным управлением (CyberEss Q129).</p>' +
            '<p><strong>HIDS против HIPS и NIDS:</strong></p>' +
            '<ul>' +
            '<li><strong>NIDS:</strong> видит только сетевые пакеты (слепа к шифрованию и локальным атакам; знает IP, но не процесс/пользователя).</li>' +
            '<li><strong>HIDS:</strong> отслеживает системные вызовы, доступ к файлам и реестру, хранит логи локально, видит данные после расшифровки и точный <strong>процесс/пользователя</strong>. Классическая HIDS обнаруживает и логирует, а современные агентные комплексы (раздел 9.3, открытая <strong>OSSEC</strong>, Tripwire, AlienVault USM) сочетают антивирус, файрвол и предотвращение.</li>' +
            '<li><strong>HIPS:</strong> активно блокирует угрозу — шлёт тревогу, сбрасывает соединение и отбрасывает пакеты.</li>' +
            '</ul>' +
            '<p><strong>Anomaly-based vs Policy-based:</strong> Обнаружение по <em>аномалиям</em> сравнивает поведение с выученной базовой линией (много ложных срабатываний); обнаружение по <em>политикам</em> опирается на жёстко прописанные правила.</p>',
        table: {
          captionEn: 'NIDS vs HIDS vs HIPS & Detection Models',
          captionRu: 'Сравнение NIDS, HIDS и HIPS, а также подходов обнаружения',
          headersEn: ['System / Mode', 'Visibility & Mechanism', 'Primary Action / Trait'],
          headersRu: ['Система / режим', 'Видимость и механизм', 'Действие / особенность'],
          rows: [
            ['NIDS', 'Network packets; blind to TLS & local console', 'Alerts on network signatures/anomalies'],
            ['HIDS (e.g., OSSEC)', 'System calls, files, registry; knows process & user', 'Detects & logs locally (modern suites also integrate AV/FW)'],
            ['HIPS', 'OS calls, memory & host network traffic', 'Alarms, logs, resets connection, drops packets'],
            ['Anomaly-based', 'Compares behavior to learned baseline', 'Catches unknown threats; high false-positive rate'],
            ['Policy-based', 'Compares behavior to predefined rules', 'Low false positives; misses unlisted attack behaviors']
          ]
        },
        trap: {
          en: 'Exam Trap: Read wording carefully! "Detects and logs system calls/registry" = HIDS; "drops packets / resets connection" = HIPS; "learned baseline" = anomaly-based; "open-source HIDS" = OSSEC.',
          ru: 'Ловушка экзамена: «обнаруживает и пишет лог вызовов/реестра» -> HIDS; «отбрасывает пакеты/сбрасывает соединение» -> HIPS; «выученная норма (learned baseline)» -> anomaly-based; «открытая HIDS» -> OSSEC.'
        }
      },
      {
        id: 'm09-4',
        num: '9.4',
        titleEn: 'DLP (Endpoint, Network, Cloud) & Cisco AMP, ESA, WSA, NGFW, NAC',
        titleRu: 'DLP (хост, сеть, облако) и экосистема защиты Cisco: AMP, ESA, WSA, NGFW, NAC',
        en: '<p>In modern borderless networks (cloud, VPN, BYOD, IoT), endpoint agents collaborate with network-wide security appliances so threats detected on one device are blocked everywhere automatically:</p>' +
            '<ul>' +
            '<li><strong>DLP (Data Loss Prevention, M09 &amp; L13):</strong> discovers, classifies, monitors, and prevents unauthorized exfiltration of sensitive data across three deployment points: <strong>Endpoint DLP</strong> (blocks USB copying, printing, screenshots, unapproved uploads), <strong>Network DLP</strong> (inspects SMTP/HTTP/FTP egress traffic), and <strong>Cloud DLP / CASB</strong> (governs SaaS/cloud repositories). Operates in <em>Monitor/Audit</em>, <em>Warn/Justify</em>, or <em>Block</em> modes.</li>' +
            '<li><strong>Cisco AMP (Advanced Malware Protection):</strong> endpoint malware defense, telemetry, and retrospective file-trajectory tracking.</li>' +
            '<li><strong>Cisco ESA (Email Security Appliance):</strong> filters spam, phishing links, and malicious email attachments.</li>' +
            '<li><strong>Cisco WSA (Web Security Appliance):</strong> enforces acceptable use policies, inspects HTTP/HTTPS downloads, and blocks malicious websites via blocklists (such as <strong>Cisco Talos</strong> and free <strong>Spamhaus</strong>).</li>' +
            '<li><strong>NGFW (Next-Generation Firewall):</strong> network appliance combining stateful firewalling with inline deep packet inspection (DPI) on an IPS and application awareness.</li>' +
            '<li><strong>NAC (Network Access Control):</strong> enforces posture compliance—verifying up-to-date antivirus, OS patches, and firewall status <em>before</em> permitting a laptop or BYOD device onto the campus network (CyberEss Q53).</li>' +
            '</ul>',
        ru: '<p>В сетях без жёстких границ (облако, VPN, BYOD, IoT) защита конечных точек интегрируется со шлюзами безопасности:</p>' +
            '<ul>' +
            '<li><strong>DLP (Предотвращение утечек данных, M09 и L13):</strong> контролирует и блокирует вывод чувствительных данных на трёх уровнях: <strong>Endpoint DLP</strong> (запрет копирования на флешки, печати, скриншотов), <strong>Network DLP</strong> (анализ исходящей почты и веб-трафика) и <strong>Cloud DLP</strong> (облачные хранилища). Режимы: мониторинг, предупреждение с обоснованием, блокировка.</li>' +
            '<li><strong>Cisco AMP:</strong> защита конечных точек от вредоносов и отслеживание траектории файлов.</li>' +
            '<li><strong>Cisco ESA:</strong> фильтрация почтового спама, фишинга и заражённых вложений.</li>' +
            '<li><strong>Cisco WSA:</strong> контроль веб-доступа, фильтрация и блок-листы сайтов (<strong>Cisco Talos</strong>, <strong>Spamhaus</strong>), соблюдение политики допустимого использования.</li>' +
            '<li><strong>NGFW:</strong> сетевой межсетевой экран с глубоким анализом пакетов (DPI) и встроенным IPS.</li>' +
            '<li><strong>NAC (Network Access Control):</strong> допускает в сеть только проверенные устройства (например, с актуальными базами антивируса и патчами, CyberEss Q53).</li>' +
            '</ul>',
        table: {
          captionEn: 'Cisco Endpoint & Network Security Ecosystem',
          captionRu: 'Компоненты защиты устройств и сети (AMP, ESA, WSA, NAC, DLP)',
          headersEn: ['Technology', 'Exact Scope / Exam Trigger'],
          headersRu: ['Технология', 'Точная зона ответственности / триггер экзамена'],
          rows: [
            ['AMP', 'Endpoint malware protection & file trajectory'],
            ['ESA', 'Email spam, phishing & attachment filtering'],
            ['WSA', 'Website filtering, block-listing & acceptable use enforcement'],
            ['NAC', 'Checks AV/patch compliance BEFORE permitting network connection'],
            ['NGFW', 'Network device performing inline deep packet inspection on an IPS'],
            ['DLP', 'Prevents sensitive data exfiltration (USB, email, web, cloud)']
          ]
        },
        trap: {
          en: 'Exam Trap: Website block-lists = WSA (NOT NAC). Checking antivirus updates before granting campus Wi-Fi/LAN access = NAC. NGFW is a network device, not a host-based agent.',
          ru: 'Ловушка экзамена: блок-листы сайтов — это WSA (не NAC). Проверка актуальности антивируса до допуска в сеть кампуса — это NAC. NGFW — сетевое устройство, а не хостовый агент.'
        }
      },
      {
        id: 'm09-5',
        num: '9.5',
        titleEn: 'Attack Surface Reduction: Application Allowlisting (AppLocker) vs Blacklisting & Sandboxing',
        titleRu: 'Сокращение поверхности атаки: белые списки (AppLocker) против чёрных и песочницы (Sandboxing)',
        en: '<p>The <strong>attack surface</strong> is the total sum of vulnerabilities and entry points accessible to an attacker. SANS divides it into three areas: <strong>Network</strong> (protocols, wireless IoT protocols), <strong>Software</strong> (web, cloud, and host applications), and <strong>Human</strong> (social engineering, insiders, user mistakes). IoT, BYOD, and cloud continually expand this surface.</p>' +
            '<p><strong>Application Control (Configured via Local Group Policy Editor / AppLocker):</strong></p>' +
            '<ul>' +
            '<li><strong>Application Block List (Blacklisting):</strong> specifies specific applications that are <em>not</em> permitted to run. Weak because any renamed executable or brand-new zero-day bypasses the list.</li>' +
            '<li><strong>Application Allow List (Whitelisting, e.g., Windows AppLocker):</strong> permits <em>only</em> pre-approved, signed, or hash-matched programs derived from a <strong>security baseline</strong>; everything else is blocked by default. Stops ransomware, unapproved software, and user-triggered traps like ClickFix.</li>' +
            '</ul>' +
            '<p><strong>Sandboxing &amp; Emotet Analysis:</strong> Because even layered defenses can encounter unknown attachments, a <strong>sandbox</strong> executes suspicious files inside an isolated, disposable environment with no production data. Static analysis checks hashes/headers without execution (e.g., VirusTotal), whereas dynamic sandboxing (Cisco Threat Grid <strong>Glovebox</strong>, ANY.RUN, Cuckoo) runs the file and logs every system call, file drop, and C2 request—turning polymorphic malware behavior (such as <strong>Emotet</strong>: email &rarr; Word VBA macro &rarr; PowerShell LotL &rarr; <code>184.exe</code> download) into actionable signatures.</p>',
        ru: '<p><strong>Поверхность атаки (Attack Surface)</strong> — сумма всех уязвимостей и точек входа, доступных злоумышленнику. SANS выделяет три области: <strong>сетевую</strong> (протоколы, включая беспроводные протоколы IoT), <strong>программную</strong> (веб-, облачные и локальные приложения) и <strong>человеческую</strong> (социальная инженерия, инсайдеры, ошибки). Облако, BYOD и IoT постоянно расширяют эту поверхность.</p>' +
            '<p><strong>Контроль запуска программ (Local Group Policy Editor / AppLocker):</strong></p>' +
            '<ul>' +
            '<li><strong>Чёрный список (Block list):</strong> запрещает только конкретные известные программы — легко обходится новым вредоносом или переименованием файла.</li>' +
            '<li><strong>Белый список (Allow list / AppLocker):</strong> разрешает запуск <em>только</em> одобренных и подписанных программ, включённых в <strong>эталон безопасности (security baseline)</strong>, запрещая всё остальное по умолчанию.</li>' +
            '</ul>' +
            '<p><strong>Песочница (Sandboxing) и разбор Emotet:</strong> Чтобы безопасно проверить подозрительный файл, его запускают в изолированной среде без ценных данных. Статический анализ изучает файл/хеш без запуска (VirusTotal), а динамическая песочница (Cisco Threat Grid <strong>Glovebox</strong>, ANY.RUN, Cuckoo) исполняет полиморфный образец (как цепочку <strong>Emotet</strong>: письмо &rarr; макрос Word &rarr; PowerShell LotL &rarr; загрузка <code>184.exe</code>) и превращает наблюдаемую активность в новые сигнатуры.</p>',
        hook: {
          en: 'Memory Hook: SANS attack surfaces = Network (IoT wireless), Software (apps), Human (SE). Allowlisting = VIP list (default deny); Sandboxing = safe detonation chamber (Threat Grid Glovebox).',
          ru: 'Крючок: Поверхности SANS — Сеть (включая IoT), ПО, Люди. AppLocker (Allow list) — строгий пропуск по списку; Glovebox/Sandbox — камера безопасного подрыва.'
        }
      },
      {
        id: 'm09-6',
        num: '9.6',
        titleEn: 'OS Hardening, CIS Baselines & Staged Automated Patch Management (L10, L13)',
        titleRu: 'Укрепление ОС (Hardening), эталоны CIS и поэтапное управление патчами (L10, L13)',
        en: '<p><strong>OS Hardening &amp; Baselines:</strong> Because the OS is the prime target, hardening makes the system <em>smaller</em>, not larger. An organization needs: (1) a skilled <strong>administrator</strong> (removes unnecessary programs, disables unneeded services/ports, patches promptly), (2) a <strong>systematic approach</strong>, and (3) a <strong>baseline</strong> (a documented snapshot of normal, secure system configuration and performance to compare against—note that a baseline does not fix issues by itself). Use <strong>CIS Benchmarks</strong>, <strong>Microsoft Security Baseline Analyzer (MBSA)</strong> (CyberEss Q43), and <strong>NVD checklists</strong> (CyberEss Q48) to establish OS baselines.</p>' +
            '<p><strong>4-Step Patch Management &amp; Staged Rollouts:</strong> A <strong>patch</strong> fixes a specific vulnerability; a <strong>service pack</strong> bundles many patches and upgrades. Follow four steps: (1) monitor security advisories, (2) evaluate update applicability, (3) plan and <strong>test updates in staging/pilot rings</strong> with a rollback plan, and (4) deploy per a documented plan. Automated enterprise patch services let admins <strong>approve/decline</strong> updates, <strong>force</strong> deadlines, serve verified patches from a <strong>local server</strong>, review compliance <strong>reports</strong>, and prevent users from disabling/circumventing updates. Patch <strong>third-party apps</strong> (browsers, PDF readers, Java) just as fast—most ransomware breaches exploit known n-day bugs with available patches.</p>',
        ru: '<p><strong>Hardening и эталоны (Baselines):</strong> Укрепление делает систему <em>меньше</em>: удаляются лишние программы, отключаются ненужные службы и порты. Для этого нужны: (1) грамотный <strong>администратор</strong>, (2) <strong>системный подход</strong> и (3) <strong>эталон (baseline)</strong> — зафиксированное нормальное состояние системы для сравнения (сам baseline ничего не исправляет). Для составления эталонов и чек-листов применяются <strong>CIS Benchmarks</strong>, <strong>Microsoft Security Baseline Analyzer</strong> (CyberEss Q43) и сайт <strong>NVD</strong> (CyberEss Q48).</p>' +
            '<p><strong>4 шага управления обновлениями и поэтапная раскатка:</strong> <strong>Патч</strong> закрывает уязвимость; <strong>service pack</strong> объединяет пакет патчей. Четыре шага: (1) отслеживание бюллетеней ИБ, (2) оценка применимости, (3) планирование с <strong>предварительным тестированием (staged rollout)</strong> и планом отката, (4) установка по документированному плану. Автоматизированная служба патчинга позволяет администратору <strong>одобрять/отклонять</strong> обновления, задавать <strong>принудительную дату</strong>, раздавать их с <strong>локального сервера</strong>, получать отчёты и <strong>запрещать пользователям обходить обновления</strong>. Обязательно патчить и сторонние программы (Chrome, PDF, Java).</p>',
        trap: {
          en: 'Exam Trap: Automated patch management does NOT require direct internet access on every desktop and does NOT let users choose or skip patches. Also: Hardening makes a system SMALLER (fewer apps/services).',
          ru: 'Ловушка экзамена: при корпоративном управлении патчами НЕ нужен прямой интернет на каждом ПК, а пользователь НЕ может отложить или отключить обновления. Hardening всегда уменьшает систему.'
        }
      },
      {
        id: 'm09-7',
        num: '9.7',
        titleEn: 'Boot Integrity (UEFI Secure / Measured Boot), TPM 2.0 & Disk Encryption (BitLocker / EFS)',
        titleRu: 'Целостность загрузки (Secure и Measured Boot), TPM 2.0 и шифрование (BitLocker / EFS)',
        en: '<p><strong>Boot Integrity (UEFI over Legacy BIOS):</strong> Because rootkits/bootkits can infect the OS before antimalware loads, UEFI (preferred because it operates in 64-bit mode) enforces boot integrity:</p>' +
            '<ul>' +
            '<li><strong>Secure Boot:</strong> firmware verifies the cryptographic signature of each boot component and refuses untrusted code.</li>' +
            '<li><strong>Measured Boot:</strong> stronger—hashes/measures each boot step and records measurements in the <strong>TPM</strong> log, enabling remote attestation and allowing antimalware drivers to launch earlier.</li>' +
            '</ul>' +
            '<p><strong>Hardware Root of Trust &amp; Disk Encryption:</strong> A <strong>TPM (Trusted Platform Module 2.0)</strong> is a dedicated hardware chip on the motherboard (enabled in BIOS/UEFI) that stores encryption keys, certificates, and passwords. Encryption protects confidentiality when a laptop or drive is <strong>lost or stolen while powered off</strong>—on a running, unlocked machine, the filesystem is already decrypted in memory.</p>' +
            '<ul>' +
            '<li><strong>EFS (Encrypting File System):</strong> user selects specific files, folders, or drives to encrypt on NTFS (uses <strong>AES</strong> by default, CyberEss Q85).</li>' +
            '<li><strong>FDE (Full Disk Encryption) &amp; BitLocker:</strong> encrypts the entire volume; Windows <strong>BitLocker</strong> relies on the motherboard <strong>TPM</strong>.</li>' +
            '<li><strong>BitLocker To Go:</strong> encrypts <strong>removable USB drives</strong> (CyberEss Q150); uses a password <strong>without</strong> a TPM.</li>' +
            '<li><strong>Self-Encrypting Drives (SEDs):</strong> hardware-encrypt all data written to the drive automatically.</li>' +
            '</ul>',
        ru: '<p><strong>Целостность загрузки (UEFI вместо BIOS):</strong> UEFI предпочтительнее BIOS, так как работает в 64-битном режиме и предотвращает подмену компонентов до старта ОС:</p>' +
            '<ul>' +
            '<li><strong>Secure Boot:</strong> прошивка проверяет цифровые подписи каждого этапа загрузки и блокирует неподписанный код.</li>' +
            '<li><strong>Measured Boot:</strong> строже — измеряет (хеширует) каждый компонент и записывает лог в чип <strong>TPM</strong> для удалённой проверки и более ранней загрузки антивируса.</li>' +
            '</ul>' +
            '<p><strong>Чип TPM 2.0 и шифрование дисков:</strong> <strong>TPM</strong> — аппаратный чип на материнской плате (включается в BIOS/UEFI), хранящий ключи шифрования, сертификаты и пароли. Шифрование диска защищает <strong>потерянный или украденный выключенный</strong> ноутбук (на включённом и разблокированном ПК данные в памяти уже расшифрованы).</p>' +
            '<ul>' +
            '<li><strong>EFS:</strong> выборочное шифрование отдельных файлов и папок на NTFS (по умолчанию алгоритм <strong>AES</strong>, CyberEss Q85).</li>' +
            '<li><strong>FDE и BitLocker:</strong> полное шифрование всего диска; Windows <strong>BitLocker</strong> работает в связке с <strong>TPM</strong>.</li>' +
            '<li><strong>BitLocker To Go:</strong> шифрует <strong>съёмные USB-носители</strong> (CyberEss Q150) по паролю <strong>без TPM</strong>.</li>' +
            '<li><strong>Самошифрующиеся диски (SED):</strong> шифруют все записываемые блоки аппаратно на контроллере диска.</li>' +
            '</ul>',
        table: {
          captionEn: 'Boot Integrity & Windows Encryption Technologies',
          captionRu: 'Технологии целостности загрузки и шифрования дисков Windows',
          headersEn: ['Technology', 'Scope & Hardware Requirement'],
          headersRu: ['Технология', 'Область действия и требования к железу'],
          rows: [
            ['Secure Boot', 'UEFI verifies boot-component signatures before execution'],
            ['Measured Boot', 'Hashes each boot component into TPM log for remote attestation'],
            ['EFS', 'NTFS file/folder encryption (uses AES by default)'],
            ['BitLocker', 'Windows internal Full Disk Encryption (requires TPM enabled in BIOS/UEFI)'],
            ['BitLocker To Go', 'Windows removable drive encryption (uses password, NO TPM)']
          ]
        },
        trap: {
          en: 'Exam Trap: BitLocker = internal drive + TPM; BitLocker To Go = removable USB drive + password (no TPM). Secure Boot checks signatures; Measured Boot logs measurements in TPM for remote testing.',
          ru: 'Ловушка экзамена: BitLocker — внутренний диск + TPM; BitLocker To Go — флешка + пароль без TPM. Secure Boot проверяет подписи; Measured Boot пишет замеры в TPM для удалённой проверки.'
        }
      },
      {
        id: 'm09-8',
        num: '9.8',
        titleEn: 'Apple macOS Endpoint Security: FileVault, Gatekeeper, XProtect, MRT & Secure Enclave',
        titleRu: 'Защита устройств Apple: FileVault, Gatekeeper, XProtect, MRT и Secure Enclave',
        en: '<p>Apple integrates hardware and OS protections tightly across macOS and iOS devices:</p>' +
            '<ul>' +
            '<li><strong>Boot ROM (Secure Boot):</strong> immutable Apple silicon/firmware root of trust ensuring only Apple-signed bootloaders start.</li>' +
            '<li><strong>XProtect:</strong> built-in signature-based antimalware blocker that stops known malware <em>before</em> execution.</li>' +
            '<li><strong>MRT (Malware Removal Tool):</strong> remediates and removes existing malware infections on macOS.</li>' +
            '<li><strong>Gatekeeper:</strong> enforces that only digitally signed software from <strong>Apple-notarized developers</strong> can be installed and run.</li>' +
            '<li><strong>FileVault:</strong> macOS Full Disk Encryption protecting stored data at rest.</li>' +
            '<li><strong>Find My Mac:</strong> locates, locks, and remotely wipes lost or stolen Mac hardware.</li>' +
            '<li><strong>Secure Enclave:</strong> an isolated hardware coprocessor with its own CPU and dedicated AES engine—processing Touch ID/Face ID biometrics and cryptographic keys completely separate from the main OS.</li>' +
            '</ul>',
        ru: '<p>В экосистеме Apple аппаратная и системная защита тесно объединены:</p>' +
            '<ul>' +
            '<li><strong>Boot ROM (Secure Boot):</strong> неизменяемая основа доверия, разрешающая старт только подписанного Apple загрузчика.</li>' +
            '<li><strong>XProtect:</strong> встроенный сигнатурный механизм, предотвращающий запуск известного вредоносного ПО до старта.</li>' +
            '<li><strong>MRT (Malware Removal Tool):</strong> инструмент удаления уже попавших в систему заражений.</li>' +
            '<li><strong>Gatekeeper:</strong> разрешает запуск и установку только программ с цифровой подписью и проверкой (нотаризацией) Apple.</li>' +
            '<li><strong>FileVault:</strong> полное шифрование накопителя macOS.</li>' +
            '<li><strong>Find My Mac:</strong> отслеживание, блокировка и удалённое стирание потерянного Mac.</li>' +
            '<li><strong>Secure Enclave:</strong> изолированный аппаратный чип со своим процессором и AES-движком — хранит ключи и обрабатывает биометрию отдельно от основной ОС.</li>' +
            '</ul>',
        table: {
          captionEn: 'Apple Endpoint Security Controls Quick Map',
          captionRu: 'Краткая карта средств безопасности Apple',
          headersEn: ['Apple Feature', 'Security Function'],
          headersRu: ['Механизм Apple', 'Функция безопасности'],
          rows: [
            ['XProtect', 'Blocks known malware prior to execution using signatures'],
            ['MRT', 'Detects & removes active malware infections'],
            ['Gatekeeper', 'Allows only signed, Apple-notarized applications'],
            ['FileVault', 'Full disk / storage encryption'],
            ['Find My Mac', 'Remote location, locking, and remote wipe'],
            ['Secure Enclave', 'Isolated chip with dedicated CPU & AES engine for biometrics/keys']
          ]
        },
        hook: {
          en: 'Memory Hook: Gatekeeper = guards the gate (signed apps only); XProtect = blocks malware before run; MRT = removes infections; FileVault = disk vault; Secure Enclave = hardware biometric/key vault.',
          ru: 'Крючок: Gatekeeper — страж у ворот (только подписанный софт); XProtect — стоп до запуска; MRT — зачистка; FileVault — сейф диска; Secure Enclave — аппаратный чип для биометрии и ключей.'
        }
      },
      {
        id: 'm09-9',
        num: '9.9',
        titleEn: 'Mobile Threats, MDM/BYOD/COPE Remote Wipe, Physical Security & The 3-2-1-1-0 Backup Rule (L6, L13)',
        titleRu: 'Мобильные угрозы, MDM/BYOD/COPE, физическая защита и правило бэкапов 3-2-1-1-0 (L6, L13)',
        en: '<p><strong>Mobile Platforms &amp; Threats (L6):</strong> <strong>Android</strong> (open AOSP, allows <code>.apk</code> sideloading, OEM patch delays) and <strong>iOS</strong> (App Store curation, strict sandboxing) face 5 major threats: <strong>Smishing</strong> (SMS phishing, CyberEss Q103), malicious/repackaged <code>.apk</code> apps, public Wi-Fi MitM/Evil Twin (plus fake certificates), Bluetooth <strong>BlueBugging</strong> &amp; zero-pairing <strong>BlueBorne</strong>, and NFC/RFID skimming. Recent 2025–2026 cases include zero-click <strong>Pegasus</strong> (iOS 18.4.1, Serbia), <strong>Mamont/Creduz</strong> banking Trojans, and factory firmware backdoors <strong>Triada/Keenadu</strong>. Breaking OS boundaries via <strong>jailbreaking</strong> (iOS) or <strong>rooting</strong> (Android) removes sandboxing entirely, whereas <strong>sideloading</strong> (installing outside official stores) is the least invasive modification.</p>' +
            '<p><strong>MDM, Ownership Models &amp; Physical Security:</strong> Enterprises govern corporate-owned, <strong>COPE</strong> (Corporate-Owned, Personally Enabled), and <strong>BYOD</strong> devices using <strong>MDM (Mobile Device Management)</strong> (CyberEss Q165) to enforce security policies, screen locks, full encryption, app allowlists, and <strong>containerization</strong> (encrypted corporate workspace allowing selective <strong>remote wipe</strong> without deleting personal photos). Physical endpoint defenses include cable locks, locked server rooms, <strong>cipher locks</strong> (office doors with schedules/logs), <strong>Faraday cages</strong> (block EM signals), and passive RFID asset tags.</p>' +
            '<p><strong>The 3-2-1-1-0 Backup Rule (L13):</strong> Every ransomware recovery plan relies on verified backups:</p>' +
            '<ul>' +
            '<li><strong>3</strong> copies of data (1 production + 2 backups);</li>' +
            '<li><strong>2</strong> different media types (e.g., local NAS/disk + cloud or tape);</li>' +
            '<li><strong>1</strong> copy stored <strong>off-site</strong> (protects against physical fire/flood/theft);</li>' +
            '<li><strong>1</strong> copy kept <strong>offline / air-gapped / immutable</strong> (cannot be encrypted by ransomware);</li>' +
            '<li><strong>0</strong> errors during <strong>regular restore testing</strong>—an untested backup is only an assumption.</li>' +
            '</ul>',
        ru: '<p><strong>Мобильные платформы и угрозы (L6):</strong> <strong>Android</strong> (открытый AOSP, sideloading, задержки патчей производителей) и <strong>iOS</strong> (App Store, строгая песочница) подвержены 5 угрозам: <strong>Smishing</strong> (SMS-фишинг, CyberEss Q103), вредоносным <code>.apk</code>, перехвату в открытом Wi-Fi (Evil Twin/поддельные сертификаты), Bluetooth-атакам <strong>BlueBugging</strong>/<strong>BlueBorne</strong> и NFC/RFID-скиммингу. Кейсы 2025–2026: zero-click <strong>Pegasus</strong> (iOS 18.4.1), банковские трояны <strong>Mamont/Creduz</strong>, заводские бэкдоры <strong>Triada/Keenadu</strong>. Снятие ограничений через <strong>jailbreak</strong> (iOS) и <strong>root</strong> (Android) максимально опасно, тогда как <strong>sideloading</strong> (установка мимо магазина) наименее инвазивен.</p>' +
            '<p><strong>MDM и физическая защита:</strong> Корпоративные, <strong>COPE</strong> и <strong>BYOD</strong> смартфоны управляются через <strong>MDM</strong> (CyberEss Q165): политики паролей, шифрование, контроль облачных дисков и <strong>контейнеризация</strong> с выборочным <strong>удалённым стиранием (remote wipe)</strong> рабочих данных. Физическая защита: тросовые замки, серверные, <strong>кодовые замки (cipher lock)</strong> для офисных дверей, <strong>клетки Фарадея</strong> и пассивные RFID-метки.</p>' +
            '<p><strong>Правило резервного копирования 3-2-1-1-0 (L13):</strong></p>' +
            '<ul>' +
            '<li><strong>3</strong> копии данных (1 рабочая + 2 резервные);</li>' +
            '<li><strong>2</strong> разных типа носителей (например, локальный диск + облако/лента);</li>' +
            '<li><strong>1</strong> копия <strong>вне площадки (off-site)</strong>;</li>' +
            '<li><strong>1</strong> копия <strong>офлайн / air-gapped / неизменяемая (immutable)</strong> — недосягаема для шифровальщика;</li>' +
            '<li><strong>0</strong> ошибок при <strong>регулярной проверке восстановления</strong>.</li>' +
            '</ul>',
        hook: {
          en: 'Memory Hook: 3-2-1-1-0 = 3 copies, 2 media, 1 off-site, 1 offline/immutable (anti-ransomware!), 0 restore errors.',
          ru: 'Крючок: 3-2-1-1-0 = 3 копии, 2 носителя, 1 вне офиса, 1 офлайн/неизменяемая (от шифровальщика!), 0 ошибок восстановления.'
        }
      }
    ],
    quiz: [
      {
        qEn: 'How does fileless (Living-off-the-Land) malware evade traditional signature antivirus, and why does EDR catch it?',
        qRu: 'Как бесфайловое ПО (LotL) обходит традиционный сигнатурный антивирус и за счёт чего его выявляет EDR?',
        aEn: 'Fileless malware executes directly in RAM using trusted built-in tools like PowerShell or WMI without writing malicious binaries to disk, defeating file-signature AV. EDR monitors continuous behavioral telemetry and parent-child process trees (e.g., Word spawning PowerShell) across endpoints to detect and isolate LotL activity.',
        aRu: 'Бесфайловый вредонос работает в ОЗУ через легитимные PowerShell или WMI без создания файлов на диске, поэтому файловые сигнатуры его не видят. EDR собирает поведенческую телеметрию и цепочки процессов (например, запуск PowerShell из Word) и мгновенно изолирует узел.'
      },
      {
        qEn: 'Distinguish HIDS, HIPS, NIDS, and anomaly-based vs policy-based detection, and name the open-source HIDS from the course.',
        qRu: 'Разграничьте HIDS, HIPS, NIDS, подходы anomaly-based и policy-based, и назовите открытую HIDS из курса.',
        aEn: 'NIDS inspects network packets (blind to TLS and local attacks); HIDS monitors OS system calls/files/registry and logs locally (open-source example: OSSEC); HIPS actively blocks attacks by dropping packets or resetting connections. Anomaly-based compares against a learned baseline (many false alarms), whereas policy-based enforces predefined rules.',
        aRu: 'NIDS видит только пакеты (слепа к шифрованию и локальным атакам); HIDS следит за системными вызовами/файлами/реестром и пишет логи (открытый пример — OSSEC); HIPS активно сбрасывает соединения и отбрасывает пакеты. Anomaly-based сравнивает с выученной нормой (много ложных тревог), policy-based — с жёсткими правилами.'
      },
      {
        qEn: 'Match Cisco AMP, ESA, WSA, NAC, and DLP to their exact functions.',
        qRu: 'Сопоставьте Cisco AMP, ESA, WSA, NAC и DLP с их точными функциями.',
        aEn: 'AMP provides endpoint malware protection and file trajectory; ESA filters spam and malicious email; WSA filters websites via blocklists and enforces acceptable use; NAC verifies device compliance (e.g., updated AV) before permitting network access; DLP stops sensitive data exfiltration.',
        aRu: 'AMP защищает конечные точки от вредоносов; ESA фильтрует почтовый спам и фишинг; WSA фильтрует сайты по блок-листам; NAC проверяет соответствие устройства политикам до входа в сеть; DLP предотвращает утечки конфиденциальных данных.'
      },
      {
        qEn: 'Why is Application Allowlisting (AppLocker) stronger than Blacklisting, and how was Threat Grid Glovebox used to analyze Emotet?',
        qRu: 'Почему белые списки приложений (AppLocker) надёжнее чёрных и как песочница Threat Grid Glovebox применялась для анализа Emotet?',
        aEn: 'Blacklisting only stops known-bad filenames, whereas allowlisting permits only pre-approved/signed apps from a security baseline and denies everything else by default. Sandboxing (Threat Grid Glovebox) executes polymorphic malware like Emotet safely in an isolated environment to log its Word->PowerShell->loader behavior and generate new detection signatures.',
        aRu: 'Чёрные списки блокируют лишь известные образцы, а белые (AppLocker) разрешают только одобренное и подписанное ПО по базовой линии. Песочница Glovebox безопасно запускает полиморфный Emotet в изоляции, фиксирует его действия и создаёт новые сигнатуры.'
      },
      {
        qEn: 'What are the four steps of Patch Management, and what capabilities does an automated patch management service give administrators?',
        qRu: 'Назовите 4 шага управления обновлениями и перечислите возможности корпоративной службы автоматического патчинга.',
        aEn: 'Four steps: (1) monitor security advisories, (2) evaluate applicability, (3) plan and test patches (staged rollout), (4) install per a documented plan. Automated patch services allow admins to approve/decline patches, force installation dates, distribute verified updates from a local server, and generate reports while preventing users from disabling updates.',
        aRu: 'Четыре шага: (1) мониторинг уязвимостей, (2) оценка применимости, (3) планирование и тестирование, (4) установка по документированному плану. Автоматическая служба позволяет админу одобрять/отклонять патчи, задавать обязательную дату, раздавать их с локального сервера и запрещать пользователям отключать обновления.'
      },
      {
        qEn: 'Compare Secure Boot vs Measured Boot, BitLocker vs BitLocker To Go vs EFS, and explain the main limitation of Full Disk Encryption.',
        qRu: 'Сравните Secure Boot и Measured Boot, BitLocker, BitLocker To Go и EFS, а также назовите главное ограничение шифрования диска.',
        aEn: 'Secure Boot checks digital signatures of boot code; Measured Boot logs cryptographic hashes of each component in the TPM for remote attestation. EFS encrypts selected files/folders (AES default); BitLocker encrypts internal volumes using the motherboard TPM; BitLocker To Go encrypts USB drives with a password and no TPM. FDE protects powered-off lost/stolen devices—not running, unlocked systems.',
        aRu: 'Secure Boot проверяет подписи загрузчика; Measured Boot записывает хеши компонентов в TPM для удалённой проверки. EFS шифрует выбранные файлы/папки (AES); BitLocker шифрует весь диск с TPM; BitLocker To Go шифрует флешки по паролю без TPM. FDE защищает выключенное украденное устройство, но не включённый и разблокированный ПК.'
      },
      {
        qEn: 'Identify the roles of Apple XProtect, MRT, Gatekeeper, FileVault, Find My Mac, and Secure Enclave.',
        qRu: 'Назовите назначение технологий Apple: XProtect, MRT, Gatekeeper, FileVault, Find My Mac и Secure Enclave.',
        aEn: 'XProtect blocks known malware before execution; MRT removes existing infections; Gatekeeper enforces signed, Apple-notarized apps; FileVault encrypts disk storage; Find My Mac locates/locks/wipes lost Macs; Secure Enclave isolates biometrics and encryption keys in dedicated hardware with an AES engine.',
        aRu: 'XProtect блокирует вредоносы до запуска; MRT удаляет заражения; Gatekeeper допускает только подписанное ПО; FileVault шифрует диск; Find My Mac удалённо блокирует и стирает потерянный Mac; Secure Enclave изолирует ключи и биометрию в отдельном аппаратном чипе.'
      },
      {
        qEn: 'How does MDM protect BYOD/COPE devices, and what does each digit in the 3-2-1-1-0 Backup Rule mean?',
        qRu: 'Как MDM защищает устройства BYOD/COPE и что означает каждая цифра в правиле резервного копирования 3-2-1-1-0?',
        aEn: 'MDM enforces screen locks, encryption, app controls, and encrypted containers enabling selective remote wipe of corporate data without erasing personal files. 3-2-1-1-0 means: 3 copies of data, 2 different media types, 1 off-site copy, 1 offline/air-gapped/immutable copy (ransomware-proof), and 0 errors verified by regular restore testing.',
        aRu: 'MDM применяет политики паролей, шифрование и контейнеризацию для выборочного удалённого стирания (remote wipe) рабочих данных. 3-2-1-1-0 означает: 3 копии данных, 2 разных носителя, 1 копия вне офиса, 1 офлайн/неизменяемая (от шифровальщиков) и 0 ошибок при регулярном тестовом восстановлении.'
      }
    ]
  });

  // =========================================================================
  // M10 — CYBERSECURITY PRINCIPLES, PRACTICES, AND PROCESSES
  // =========================================================================
  window.CSF_TOPICS.push({
    id: 'm10',
    part: 'part2',
    code: 'M10',
    lectures: ['L1', 'L5', 'L7', 'L8', 'L11', 'L12', 'L13'],
    titleEn: 'Cybersecurity Principles, Practices, and Processes',
    titleRu: 'Принципы, практики и процессы кибербезопасности',
    summaryEn: 'Comprehensive textbook guide to cybersecurity foundations: Information Security vs Cybersecurity, CIA Triad (including L1 Static/Dynamic Integrity and Availability Time Factor) + Non-repudiation, 3 States of Data (At Rest, In Transit, In Use + Confidential Computing Intel SGX/TDX & AMD SEV), 6-Stage Data Lifecycle & 4 Classification Tiers, Encryption vs Hashing+Salt/Argon2 vs HMAC vs Tokenization vs Masking vs Anonymization, McCumber Cybersecurity Cube (3x3x3), Governance Hierarchy (Policy/Standard/Guideline/Procedure), ITU-T X.800 (5x8) & STRIDE, Prevent-Detect-Respond-Recover, and Least Privilege / Separation of Duties / Need-to-Know.',
    summaryRu: 'Полный учебный конспект по фундаментальным принципам ИБ и КБ: различия ИБ и кибербезопасности, триада CIA (включая статическую/динамическую целостность и фактор времени из L1) + неотказуемость, 3 состояния данных (покой, передача, обработка + Confidential Computing Intel SGX/TDX и AMD SEV), 6 этапов жизненного цикла и 4 уровня классификации данных, шифрование против хеширования+соли/Argon2, HMAC, токенизации, маскирования и анонимизации, Куб Маккамбера (3x3x3), иерархия документов, матрица ITU-T X.800 и STRIDE, цикл P-D-R-R и принципы наименьших привилегий / разделения обязанностей.',
    tags: ['cia-triad', 'integrity', 'availability', 'non-repudiation', 'data-states', 'confidential-computing', 'data-lifecycle', 'classification', 'mccumber-cube', 'encryption', 'hashing', 'argon2', 'hmac', 'tokenization', 'masking', 'itu-t-x800', 'stride', 'least-privilege', 'sod'],
    sections: [
      {
        id: 'm10-1',
        num: '10.1',
        titleEn: 'IS vs CS, Three Regime Levels, CIA Triad (Static/Dynamic Integrity & Time Factor) & Non-Repudiation',
        titleRu: 'ИБ против КБ, три уровня защиты, триада CIA (статическая/динамическая целостность, фактор времени) и неотказуемость',
        en: '<p><strong>Information Security (IS) vs Cybersecurity (CS, L1):</strong> <em>Information Security</em> protects information across <strong>all forms</strong> (digital, paper, spoken, intellectual property), whereas <em>Cybersecurity</em> is the specialized domain protecting cyberspace, connected computers, networks, and digital assets against cyberattacks. Protection operates across three regime levels (L1): <strong>Legislative</strong> (laws/regulations), <strong>Administrative</strong> (policies, procedures, training), and <strong>Software-Hardware</strong> (technical controls).</p>' +
            '<p><strong>The CIA Triad + Non-Repudiation:</strong></p>' +
            '<ul>' +
            '<li><strong>Confidentiality:</strong> prevents disclosure to unauthorized people, resources, or processes. Sensitive data spans three types: <em>Personal</em>, <em>Business</em>, and <em>Classified</em>. Enforced via encryption, authentication, access control, tokenization, and rights management (<strong>DRM</strong> for purchased media; <strong>IRM</strong> for internal corporate documents).</li>' +
            '<li><strong>Integrity:</strong> ensures accuracy, consistency, and trustworthiness of data. Lecture 1 distinguishes <strong>Static Integrity</strong> (stored data stays unaltered over time) from <strong>Dynamic Integrity</strong> (data remains accurate during active calculations and transactions). Databases also enforce <em>entity</em> (unique primary key, CyberEss Q91), <em>referential</em>, and <em>domain</em> integrity. Methods: hashing, HMAC, data validation rules (CyberEss Q27), consistency checks, and access controls.</li>' +
            '<li><strong>Availability:</strong> ensures timely access for authorized users when needed. Lecture 1 emphasizes the <strong>Time Factor</strong>—receiving data too late violates availability just like a server crash. Methods: redundancy, tested backups, equipment maintenance, OS/software patching, recovery plans, and high-availability targets (e.g., <strong>five nines = 99.999%</strong> uptime, CyberEss Q33/40). Classic threat: <strong>DoS / DDoS</strong>.</li>' +
            '<li><strong>Non-Repudiation (L1, L8):</strong> guarantees a sender or signer cannot falsely deny creating a message or signing a document—achieved via asymmetric <strong>digital signatures</strong> and <strong>notarization</strong> (CyberEss Q96).</li>' +
            '</ul>',
        ru: '<p><strong>Информационная безопасность (ИБ) и кибербезопасность (КБ, L1):</strong> <em>ИБ</em> охватывает защиту информации в <strong>любых формах</strong> (бумага, речь, электронный вид), а <em>Кибербезопасность</em> защищает именно киберпространство, сети и цифровые системы от кибератак. Режим защиты строится на трёх уровнях (L1): <strong>законодательном</strong>, <strong>административном</strong> и <strong>программно-аппаратном</strong>.</p>' +
            '<p><strong>Триада CIA и неотказуемость:</strong></p>' +
            '<ul>' +
            '<li><strong>Конфиденциальность (Confidentiality):</strong> предотвращает раскрытие данных неавторизованным лицам и процессам. Чувствительная информация бывает <em>Personal</em> (личная), <em>Business</em> (деловая) и <em>Classified</em> (госсекреты). Инструменты: шифрование, аутентификация, токенизация, управление правами (<strong>DRM</strong> — купленный контент; <strong>IRM</strong> — документы организации).</li>' +
            '<li><strong>Целостность (Integrity):</strong> точность, непротиворечивость и достоверность данных. Лекция 1 выделяет <strong>статическую целостность</strong> (неизменность при хранении) и <strong>динамическую целостность</strong> (точность при обработке и транзакциях). В БД проверяется целостность сущностей (уникальный primary key, CyberEss Q91), ссылочная и доменная. Методы: хеширование, HMAC, правила валидации (CyberEss Q27) и проверки согласованности.</li>' +
            '<li><strong>Доступность (Availability):</strong> своевременный доступ авторизованных пользователей. По L1 критичен <strong>фактор времени</strong>: слишком поздняя доставка данных равносильна отказу. Методы: резервирование, тестируемые бэкапы, обслуживание оборудования, патчи ОС/ПО и программы «пять девяток» (99,999%). Главная угроза — <strong>DoS / DDoS</strong>.</li>' +
            '<li><strong>Неотказуемость (Non-repudiation, L1, L8):</strong> невозможность отрицать авторство или факт подписания документа — обеспечивается <strong>цифровой подписью</strong> (CyberEss Q96).</li>' +
            '</ul>',
        trap: {
          en: 'Exam Trap: "Integrity check" is NOT an Availability method—the checkpoint Availability trio is backups, equipment maintenance, and OS/software updates. DRM = purchased consumer files; IRM = organization documents.',
          ru: 'Ловушка экзамена: проверка целостности не относится к доступности! Тройка методов доступности в чекпоинте: бэкапы, обслуживание оборудования, обновления ОС/ПО. DRM — для купленных файлов; IRM — для документов компании.'
        }
      },
      {
        id: 'm10-2',
        num: '10.2',
        titleEn: 'Three States of Data (At Rest, In Transit, In Use) & Confidential Computing (Intel SGX/TDX, AMD SEV)',
        titleRu: 'Три состояния данных (At Rest, In Transit, In Use) и Confidential Computing (Intel SGX/TDX, AMD SEV)',
        en: '<p>Data faces distinct threats across its three operational states (CyberEss Q8):</p>' +
            '<ul>' +
            '<li><strong>Data at Rest (Stored Data):</strong> resides on <strong>DAS</strong> (Direct-Attached Storage—single PC disk, hardest to manage, CyberEss Q285), <strong>RAID</strong> (0/1/5/6/10 arrays), <strong>NAS</strong> (Network-Attached Storage connected to a network for users, CyberEss Q54), <strong>SAN</strong> (high-speed Storage Area Network for servers), tape, or cloud. Main risk: disk theft or unauthorized file access. Controls: FDE, database encryption, KMS/HSM, ACLs, tested backups.</li>' +
            '<li><strong>Data in Transit (In Motion):</strong> moves over wired networks, wireless networks (expanding attack surface via BYOD/guests), or <strong>sneaker net</strong> (physical USB/removable drives). Main risk: sniffing, MitM tampering, or rogue access points. Controls: <strong>VPN, TLS/SSL, IPsec</strong> (confidentiality—CyberEss Q4), hashing/HMAC &amp; redundancy (integrity), and <strong>mutual authentication</strong> (stops rogue AP impersonation).</li>' +
            '<li><strong>Data in Use (In Process):</strong> actively input, modified, computed in RAM/CPU, or output. Errors occur during input (sensors/formats), modification (data corruption/tampering), or output (printers/displays). Main risk: RAM scraping, process injection, or shoulder surfing. Controls: input validation, EDR, and <strong>Confidential Computing (L13)</strong>—hardware-enforced encrypted memory enclaves such as <strong>Intel SGX / TDX</strong> and <strong>AMD SEV</strong> that protect data in RAM even from a compromised hypervisor or cloud admin.</li>' +
            '</ul>',
        ru: '<p>Данные уязвимы в трёх состояниях, каждое требует собственной защиты (CyberEss Q8):</p>' +
            '<ul>' +
            '<li><strong>Данные в покое (At Rest / Stored):</strong> хранятся на <strong>DAS</strong> (локальный диск одного ПК — труднее всего централизованно управлять), <strong>RAID</strong>, <strong>NAS</strong> (сетевое хранилище для пользователей, CyberEss Q54), <strong>SAN</strong> (высокоскоростная сеть хранения для серверов), ленте или в облаке. Риски: кража диска, несанкционированное чтение. Защита: FDE, шифрование БД, KMS/HSM, ACL, бэкапы.</li>' +
            '<li><strong>Данные в пути (In Transit):</strong> передаются по кабелю, Wi-Fi (где BYOD и гости расширяют поверхность атаки) или через <strong>sneaker net</strong> (перенос на флешках). Риски: перехват, подмена, фальшивая точка доступа. Защита: <strong>VPN, TLS/SSL, IPsec</strong> (конфиденциальность — CyberEss Q4), хеши/HMAC (целостность) и <strong>взаимная аутентификация</strong> (против rogue AP).</li>' +
            '<li><strong>Данные в использовании (In Use / In Process):</strong> вводятся, изменяются, вычисляются в ОЗУ/ЦП или выводятся. Ошибки возникают на вводе, модификации или выводе. Риски: чтение памяти, инъекции, подглядывание. Защита: валидация ввода, EDR и <strong>Confidential Computing (L13)</strong> — аппаратные шифрованные анклавы памяти (<strong>Intel SGX / TDX</strong>, <strong>AMD SEV</strong>), защищающие данные в ОЗУ даже от скомпрометированного гипервизора.</li>' +
            '</ul>',
        table: {
          captionEn: 'Three States of Data: Storage/Channels, Risks & Controls',
          captionRu: 'Три состояния данных: носители/каналы, риски и контрмеры',
          headersEn: ['State', 'Media / Channels', 'Primary Threats', 'Key Controls'],
          headersRu: ['Состояние', 'Носители / каналы', 'Главные угрозы', 'Ключевые меры защиты'],
          rows: [
            ['At Rest (Stored)', 'DAS (hardest to manage), RAID, NAS, SAN, Cloud', 'Device/disk theft, exposed backups, privilege abuse', 'FDE (BitLocker/FileVault), KMS/HSM, RBAC/ACLs, 3-2-1-1-0 backups'],
            ['In Transit', 'Wired LAN, Wi-Fi, Internet, Sneaker net', 'Sniffing, MitM alteration, Rogue AP', 'VPN, TLS/HTTPS, IPsec, HMAC, Mutual Authentication'],
            ['In Use (In Process)', 'CPU registers, RAM, active app/DB, screen', 'RAM scraping, malware injection, input/mod errors', 'Input validation, EDR, Confidential Computing (Intel SGX/TDX, AMD SEV)']
          ]
        },
        trap: {
          en: 'Exam Trap: NAS/SAN maintain "stored data" (data at rest). Moving files on a USB stick = "sneaker net". Hardest storage to manage = DAS. Preventing rogue APs in transit = mutual authentication.',
          ru: 'Ловушка экзамена: NAS и SAN относятся к хранящимся данным (stored data / at rest). Перенос данных на флешке — sneaker net. Самое трудное в управлении хранилище — DAS. От поддельной точки доступа защищает взаимная аутентификация.'
        }
      },
      {
        id: 'm10-3',
        num: '10.3',
        titleEn: '6-Stage Data Lifecycle (NIST SP 800-88) & 4 Classification Tiers (L13)',
        titleRu: '6 этапов жизненного цикла данных (NIST SP 800-88) и 4 уровня классификации (L13)',
        en: '<p>You cannot protect what you have not inventoried and classified. Per Lecture 13 and <code>ISO 27001 A.5.12/13</code>, data governance tracks information across a <strong>6-stage Data Lifecycle</strong>:</p>' +
            '<ol>' +
            '<li><strong>Create:</strong> data generation/collection—apply classification labels immediately at creation.</li>' +
            '<li><strong>Store:</strong> secure storage at rest using encryption and access controls.</li>' +
            '<li><strong>Use:</strong> active processing under least privilege, DLP, and validation.</li>' +
            '<li><strong>Share:</strong> controlled internal/external transfer (TLS, VPN, RBAC/IRM).</li>' +
            '<li><strong>Archive:</strong> long-term retention for legal/compliance needs with key lifecycle continuity.</li>' +
            '<li><strong>Destroy:</strong> permanent end-of-life disposal per <strong>NIST SP 800-88</strong> (Clear, Purge / cryptographic erasure, or physical Destroy/shredding).</li>' +
            '</ol>' +
            '<p><strong>Four Classification Tiers (Set by the Data Owner, CyberEss Q137/185):</strong></p>' +
            '<ul>' +
            '<li><strong>Public:</strong> approved for open release (marketing, public schedules); low confidentiality, integrity still matters.</li>' +
            '<li><strong>Internal:</strong> routine company operations; unauthorized release causes minor harm.</li>' +
            '<li><strong>Confidential:</strong> sensitive PII, contracts, financials, source code; requires encryption and need-to-know access.</li>' +
            '<li><strong>Restricted:</strong> crown jewels (trade secrets, M&amp;A, payment/health regulated records, root keys); highest encryption, MFA, HSM, and auditing.</li>' +
            '</ul>' +
            '<p><em>Governance Note:</em> <strong>Asset Classification</strong> labels data by value, sensitivity, and criticality (CyberEss Q32); <strong>Asset Standardization</strong> installs only approved software/platforms and removes everything else (CyberEss Q39).</p>',
        ru: '<p>Нельзя защитить то, что не учтено и не классифицировано. По лекции 13 и <code>ISO 27001 A.5.12/13</code> данные проходят <strong>6-этапный жизненный цикл</strong>:</p>' +
            '<ol>' +
            '<li><strong>Создание (Create):</strong> сбор и немедленное присвоение метки классификации.</li>' +
            '<li><strong>Хранение (Store):</strong> шифрование в покое, резервирование и контроль доступа.</li>' +
            '<li><strong>Использование (Use):</strong> обработка по принципу наименьших привилегий и под защитой DLP.</li>' +
            '<li><strong>Передача (Share):</strong> защищённый обмен (TLS, VPN, IRM).</li>' +
            '<li><strong>Архивирование (Archive):</strong> долгосрочное хранение по требованиям закона с сохранностью ключей.</li>' +
            '<li><strong>Уничтожение (Destroy):</strong> необратимое удаление по <strong>NIST SP 800-88</strong> (очистка, криптостирание или физическое уничтожение).</li>' +
            '</ol>' +
            '<p><strong>Четыре уровня классификации (назначает владелец данных — Data Owner, CyberEss Q137):</strong></p>' +
            '<ul>' +
            '<li><strong>Public (Публичные):</strong> открытая информация (расписания, маркетинг).</li>' +
            '<li><strong>Internal (Внутренние):</strong> рабочая переписка и внутренние документы для персонала.</li>' +
            '<li><strong>Confidential (Конфиденциальные):</strong> ПДн клиентов, договоры, финансы, код — обязательны шифрование и ограничение доступа.</li>' +
            '<li><strong>Restricted (Строго ограниченные / Секретные):</strong> критичные коммерческие тайны, ключи, регулируемые данные — максимальная защита (MFA, HSM, строгий аудит).</li>' +
            '</ul>' +
            '<p><em>Важно различать:</em> <strong>Asset Classification</strong> — маркировка по ценности и критичности (Q32); <strong>Asset Standardization</strong> — установка только стандартного одобренного ПО и удаление остального (Q39).</p>',
        table: {
          captionEn: 'Data Classification Tiers & Governance Roles',
          captionRu: 'Уровни классификации данных и роли управления',
          headersEn: ['Tier / Role', 'Definition & Security Requirement'],
          headersRu: ['Уровень / роль', 'Определение и требования защиты'],
          rows: [
            ['Public', 'Approved for public access; integrity & availability controls only'],
            ['Internal', 'For employees/authorized insiders; basic authentication & ACLs'],
            ['Confidential', 'PII, contracts, payroll; encryption at rest/transit + RBAC/Need-to-Know'],
            ['Restricted', 'Crown jewels & regulated secrets; MFA, HSM/KMS, strict auditing & DLP block'],
            ['Data Owner vs Custodian', 'Data Owner: sets classification, compliance & access criteria; Custodian: implements backups/ACLs']
          ]
        },
        hook: {
          en: 'Memory Hook: 6 Stages = C-S-U-S-A-D (Create, Store, Use, Share, Archive, Destroy). 4 Tiers = P-I-C-R (Public, Internal, Confidential, Restricted). Data Owner sets rules; Data Custodian runs tech.',
          ru: 'Крючок: 6 этапов — Создание, Хранение, Использование, Передача, Архив, Уничтожение. 4 уровня — Public, Internal, Confidential, Restricted. Владелец (Data Owner) задаёт правила и уровень.'
        }
      },
      {
        id: 'm10-4',
        num: '10.4',
        titleEn: 'Encryption vs Hashing (+ Salt / Argon2) vs HMAC vs Tokenization vs Masking vs Anonymization (L8, L13)',
        titleRu: 'Шифрование, хеширование (+ соль / Argon2), HMAC, токенизация, маскирование и анонимизация (L8, L13)',
        en: '<p>Exam questions heavily test the exact boundary between reversible and irreversible data transformations (L8, L13):</p>' +
            '<ul>' +
            '<li><strong>Encryption:</strong> <em>reversible</em> transformation with keys protecting <strong>Confidentiality</strong>. <strong>Symmetric</strong> (<code>AES</code>, <code>ChaCha20</code>, legacy <code>3DES</code>) uses one shared key—fast and ideal for bulk data (CyberEss Q63); <strong>Asymmetric</strong> (<code>RSA</code>, <code>ECC</code>) uses public/private pairs for key exchange and signatures. Increasing key length expands keyspace <strong>exponentially</strong> (CyberEss Q64). <em>Warning:</em> <strong>Base64</strong> is encoding for transport, NOT encryption!</li>' +
            '<li><strong>Hashing:</strong> <em>irreversible (one-way)</em> fixed-length mathematical digest (<code>SHA-256</code>, <code>SHA-3</code>; avoid broken <code>MD5</code> and <code>SHA-1</code>) used for <strong>Integrity</strong> verification (CyberEss Q25, Q67, Q90).</li>' +
            '<li><strong>Salting &amp; Slow Password KDFs (L8):</strong> adding a unique random <strong>salt</strong> before hashing ensures identical passwords yield completely different hashes (CyberEss Q26, Q89), defeating precomputed <strong>lookup / reverse lookup / rainbow tables</strong> (CyberEss Q31). Modern password storage pairs salts with slow memory-hard functions: <strong><code>Argon2</code></strong>, <code>bcrypt</code>, or <code>scrypt</code>.</li>' +
            '<li><strong>HMAC (Hash-based Message Authentication Code):</strong> hashes a message together with a <strong>shared secret key</strong> (CyberEss Q66, Q68, Q100)—proving both integrity and origin authenticity against attackers who could otherwise recompute a plain hash.</li>' +
            '<li><strong>Tokenization:</strong> substitutes sensitive values (e.g., credit card PAN) with a random token linked inside a secure token vault (reduces PCI DSS audit scope).</li>' +
            '<li><strong>Data Masking (Substitution):</strong> replaces sensitive data in UI displays or <strong>non-production test environments</strong> with realistic fictional values (e.g., <code>****-****-****-4321</code>, CyberEss Q86).</li>' +
            '<li><strong>Anonymization:</strong> permanently strips or generalizes identifiers so individuals can never be re-identified—strictly <strong>irreversible</strong>.</li>' +
            '</ul>',
        ru: '<p>На экзамене постоянно проверяют разницу между обратимыми и необратимыми преобразованиями данных (L8, L13):</p>' +
            '<ul>' +
            '<li><strong>Шифрование (Encryption):</strong> <em>обратимо</em> при наличии ключа, обеспечивает <strong>конфиденциальность</strong>. <strong>Симметричное</strong> (<code>AES</code>, <code>ChaCha20</code>, старый <code>3DES</code>) быстрое и подходит для больших объёмов (CyberEss Q63); <strong>асимметричное</strong> (<code>RSA</code>, <code>ECC</code>) нужно для обмена ключами и подписей. Увеличение длины ключа увеличивает пространство ключей <strong>экспоненциально</strong> (CyberEss Q64). <em>Помните:</em> <strong>Base64</strong> — кодирование, а не шифрование!</li>' +
            '<li><strong>Хеширование (Hashing):</strong> <em>необратимая односторонняя</em> функция фиксированной длины (<code>SHA-256</code>, <code>SHA-3</code>; <code>MD5</code> и <code>SHA-1</code> взломаны), служит для проверки <strong>целостности</strong> (Q25, Q67, Q90).</li>' +
            '<li><strong>Соль (Salting) и медленные функции KDF (L8):</strong> добавление случайной «соли» даёт разные хеши для одинаковых паролей (Q26, Q89), ломая <strong>радужные таблицы (rainbow tables)</strong> и таблицы поиска (Q31). Современный стандарт хранения паролей — соль + медленные функции <strong><code>Argon2</code></strong>, <code>bcrypt</code>, <code>scrypt</code>.</li>' +
            '<li><strong>HMAC:</strong> хеш от сообщения и <strong>секретного ключа</strong> (требует обмена ключами — Q66, Q68, Q100), защищает от перебора хеша и от подделки сообщения злоумышленником.</li>' +
            '<li><strong>Токенизация (Tokenization):</strong> заменяет реальное значение (номер карты) случайным токеном со связью в защищённом хранилище (vault).</li>' +
            '<li><strong>Маскирование (Data Masking):</strong> подменяет чувствительные поля в интерфейсе или <strong>тестовой (непроизводственной) среде</strong> правдоподобными фиктивными значениями (CyberEss Q86).</li>' +
            '<li><strong>Анонимизация (Anonymization):</strong> безвозвратно удаляет связь с личностью — процесс <strong>необратим</strong>.</li>' +
            '</ul>',
        table: {
          captionEn: 'Data Protection Techniques Matrix',
          captionRu: 'Матрица техник защиты и преобразования данных',
          headersEn: ['Method', 'Reversible?', 'Key / Secret', 'Primary Use Case'],
          headersRu: ['Метод', 'Обратимость', 'Ключ / секрет', 'Главное применение'],
          rows: [
            ['Encryption (AES / RSA)', 'Yes (with key)', 'Secret or Public/Private key', 'Confidentiality at rest & in transit'],
            ['Hashing (SHA-256)', 'No (one-way)', 'None', 'File integrity verification'],
            ['Salting + Argon2 / bcrypt', 'No (one-way)', 'Per-user random salt', 'Password storage against rainbow tables & GPU cracking'],
            ['HMAC', 'No (one-way)', 'Shared secret key', 'Packet/API integrity + origin authentication (IPsec)'],
            ['Tokenization', 'Yes (with vault)', 'Token Vault mapping', 'Payment cards (PCI DSS) & sensitive IDs'],
            ['Data Masking', 'No in output', 'Substitution rule', 'Non-production testing & partial UI display'],
            ['Anonymization', 'No (irreversible)', 'None', 'Privacy-preserving analytics & open research (GDPR)']
          ]
        },
        trap: {
          en: 'Exam Trap: Hashing NEVER encrypts data you need back later—hashing is one-way for integrity. To stop brute-forcing a hash or authenticate IPsec packets, use HMAC (requires key exchange). For non-production test data, use "data masking substitution".',
          ru: 'Ловушка экзамена: хеш не используется для обратимого скрытия данных. Против перебора хеша и для проверки источника пакетов IPsec выбирайте HMAC (требует обмена ключами). Для тестовой среды — data masking substitution.'
        }
      },
      {
        id: 'm10-5',
        num: '10.5',
        titleEn: 'The McCumber Cybersecurity Cube (3×3×3 Framework)',
        titleRu: 'Кибербезопасный куб (Куб Маккамбера, модель 3×3×3)',
        en: '<p>Developed by <strong>John McCumber (1992)</strong>, the <strong>Cybersecurity Cube</strong> provides a complete 3&times;3&times;3 taxonomy proving that effective security must address every intersection of goals, data states, and safeguards:</p>' +
            '<ul>' +
            '<li><strong>Dimension 1 — Security Principles (The Goals):</strong> <strong>Confidentiality</strong>, <strong>Integrity</strong>, and <strong>Availability</strong>.</li>' +
            '<li><strong>Dimension 2 — Data States (Where Data Is):</strong> <strong>At Rest</strong> (stored), <strong>In Transit</strong> (transmission), and <strong>In Process</strong> (processing).</li>' +
            '<li><strong>Dimension 3 — Safeguards / Countermeasures (How We Protect):</strong>' +
            '<ol>' +
            '<li><strong>Technology:</strong> software controls (software firewalls, port/network scanners, <strong>protocol analyzers</strong> examining traffic, <strong>vulnerability scanners</strong> checking weaknesses, HIDS) and hardware controls (hardware firewalls blocking unwanted traffic, <strong>proxy servers</strong> presenting one IP and hiding the client, biometric/smart-card readers, managed switches).</li>' +
            '<li><strong>Policy and Practices:</strong> written security policies, standards, guidelines, procedures, and management directives.</li>' +
            '<li><strong>People (Education, Training &amp; Awareness):</strong> ongoing security awareness—people are both the <em>first line of defense</em> and the <em>weakest link</em>.</li>' +
            '</ol></li>' +
            '</ul>' +
            '<p><em>Mapping Example:</em> Deploying a corporate VPN protects <strong>Confidentiality</strong> + <strong>Data in Transit</strong> + using <strong>Technology</strong>. Requiring employee phishing training protects <strong>CIA</strong> across all states using <strong>People</strong>.</p>',
        ru: '<p>Предложенный <strong>Джоном Маккамбером (1992)</strong> <strong>Кибербезопасный куб (McCumber Cube)</strong> — модель 3&times;3&times;3, объединяющая цели, состояния и средства защиты:</p>' +
            '<ul>' +
            '<li><strong>Измерение 1 — Принципы безопасности (Цели):</strong> <strong>Конфиденциальность</strong>, <strong>Целостность</strong>, <strong>Доступность</strong>.</li>' +
            '<li><strong>Измерение 2 — Состояния данных (Где данные):</strong> <strong>В покое</strong> (At rest), <strong>В пути</strong> (In transit), <strong>В обработке</strong> (In process).</li>' +
            '<li><strong>Измерение 3 — Столпы защиты (Контрмеры):</strong>' +
            '<ol>' +
            '<li><strong>Технологии:</strong> программные (программные файрволы, сканеры портов и уязвимостей, <strong>анализаторы протоколов</strong> для изучения трафика, HIDS) и аппаратные (аппаратные файрволы, <strong>прокси-серверы</strong>, скрывающие IP клиента, биометрия, коммутаторы).</li>' +
            '<li><strong>Политики и практики:</strong> политики, стандарты, руководства и процедуры.</li>' +
            '<li><strong>Люди (Образование, обучение и осведомлённость):</strong> непрерывное обучение — люди одновременно <em>первая линия обороны</em> и <em>самое слабое звено</em>.</li>' +
            '</ol></li>' +
            '</ul>' +
            '<p><em>Пример ячейки:</em> VPN защищает <strong>Конфиденциальность</strong> данных <strong>В пути</strong> с помощью <strong>Технологии</strong>.</p>',
        table: {
          captionEn: 'The 3×3×3 McCumber Cube Dimensions & Elements',
          captionRu: 'Три измерения и девять элементов Куба Маккамбера',
          headersEn: ['Dimension', 'Three Elements', 'Question Answered'],
          headersRu: ['Измерение', 'Три элемента', 'На какой вопрос отвечает'],
          rows: [
            ['1. Security Principles', 'Confidentiality, Integrity, Availability', 'What security goals are we protecting?'],
            ['2. Data States', 'At Rest, In Transit, In Process', 'Where is the data right now?'],
            ['3. Safeguards', 'Technology, Policy & Practices, People (Awareness/Training)', 'How / by what means do we protect it?']
          ]
        },
        trap: {
          en: 'Exam Trap: Distinguish a DIMENSION ("Security principles", "Data states", "Safeguards") from an ELEMENT inside a dimension ("Confidentiality", "In transit", "People").',
          ru: 'Ловушка экзамена: не путайте ИЗМЕРЕНИЕ куба («Security principles», «Data states», «Safeguards») и ЭЛЕМЕНТ внутри измерения («Confidentiality», «In transit», «People»).'
        }
      },
      {
        id: 'm10-6',
        num: '10.6',
        titleEn: 'Governance Document Hierarchy (Policy, Standard, Guideline, Procedure) & People Awareness',
        titleRu: 'Иерархия документов (Policy, Standard, Guideline, Procedure) и обучение персонала',
        en: '<p><strong>People as the First Line of Defense:</strong> An organization is only as strong as its weakest link, and users do not have to be malicious to cause breaches—ignorance suffices. Security awareness must be continuous (onboarding, simulations, online courses, performance-review alignment—CyberEss Q77).</p>' +
            '<p><strong>Why Organizations Write Security Policies:</strong> An effective security policy (1) demonstrates organizational commitment, (2) sets clear <strong>rules for expected behavior</strong>, (3) ensures consistency across operations, (4) defines <strong>legal consequences</strong> of violations, and (5) gives security staff the formal <strong>backing of management</strong>.</p>' +
            '<p><strong>Core Policy Types:</strong> Identification &amp; Authentication, Password, <strong>AUP (Acceptable Use Policy)</strong> (defines permitted use of corporate resources and violation consequences, CyberEss Q238), Remote Access, Network Maintenance (patching OS/apps), and Incident Handling.</p>' +
            '<p><strong>Four-Level Document Hierarchy (Most General &rarr; Most Specific):</strong></p>' +
            '<ul>' +
            '<li><strong>Policy:</strong> high-level mandatory rules and objectives ("What must be done", e.g., strong passwords must be used).</li>' +
            '<li><strong>Standard:</strong> mandatory specific quantitative requirements (e.g., <em>at least 8 chars, changed every 30 days, history of 12 passwords</em>).</li>' +
            '<li><strong>Guideline:</strong> optional best-practice recommendations (also published by <strong>NIST</strong>, <strong>NSA</strong>, and <strong>Common Criteria</strong>).</li>' +
            '<li><strong>Procedure:</strong> detailed step-by-step instructions with screenshots/graphics ("Exactly how to do it").</li>' +
            '</ul>',
        ru: '<p><strong>Люди — первая линия обороны:</strong> Надёжность организации равна прочности её слабейшего звена. Чтобы допустить утечку, сотруднику достаточно не знать правил, поэтому обучение должно быть постоянным (вводный инструктаж, симуляции, связь с оценкой работы — CyberEss Q77).</p>' +
            '<p><strong>Задачи политики безопасности:</strong> Политика (1) демонстрирует приверженность защите, (2) задаёт <strong>правила ожидаемого поведения</strong>, (3) обеспечивает единообразие, (4) определяет <strong>юридические последствия</strong> нарушений и (5) даёт службе ИБ <strong>поддержку руководства</strong>.</p>' +
            '<p><strong>Основные виды политик:</strong> идентификации и аутентификации, парольная, <strong>AUP (Политика допустимого использования)</strong> (правила работы с ресурсами и санкции, CyberEss Q238), удалённого доступа, обслуживания сети (обновления) и реагирования на инциденты.</p>' +
            '<p><strong>Четыре уровня документов (от общего к детальному):</strong></p>' +
            '<ul>' +
            '<li><strong>Политика (Policy):</strong> общие обязательные цели и правила («Что должно выполняться»).</li>' +
            '<li><strong>Стандарт (Standard):</strong> обязательные конкретные цифры и технические нормы (например, <em>минимум 8 символов, смена каждые 30 дней, история 12 паролей</em>).</li>' +
            '<li><strong>Руководство (Guideline):</strong> необязательные лучшие практики и советы (публикуются <strong>NIST</strong>, <strong>NSA</strong>, <strong>Common Criteria</strong>).</li>' +
            '<li><strong>Процедура (Procedure):</strong> пошаговая инструкция со скриншотами («Как именно нажимать»).</li>' +
            '</ul>',
        table: {
          captionEn: 'Policy vs Standard vs Guideline vs Procedure',
          captionRu: 'Сравнение Policy, Standard, Guideline и Procedure',
          headersEn: ['Document', 'Mandatory?', 'Distinguishing Exam Clue'],
          headersRu: ['Документ', 'Обязателен?', 'Ключевой признак на экзамене'],
          rows: [
            ['Policy', 'Yes', 'High-level objectives, expected behavior, management backing & legal consequences'],
            ['Standard', 'Yes', 'Specific exact numbers/metrics (e.g., 8 chars, 30 days, history 12)'],
            ['Guideline', 'No (optional)', 'Recommended best practices; NIST / NSA / Common Criteria publications'],
            ['Procedure', 'Yes (operational)', 'Detailed step-by-step instructions with graphics']
          ]
        },
        trap: {
          en: 'Exam Trap: "Specific numbers" (min 8 chars, 30 days) = Standard; "Optional best practice / NIST / NSA" = Guideline; "Step-by-step with graphics" = Procedure. Policy is NEVER "vague" or "without legal force".',
          ru: 'Ловушка экзамена: конкретные цифры (8 символов, 30 дней) -> Standard; необязательные советы NIST/NSA -> Guideline; пошагово с картинками -> Procedure. Ловушки: «политика не имеет юридической силы» или «намеренно расплывчата».'
        }
      },
      {
        id: 'm10-7',
        num: '10.7',
        titleEn: 'ITU-T X.800 Security Architecture (5×8 Matrix) & STRIDE Threat Modeling (L1, L13)',
        titleRu: 'Архитектура безопасности ITU-T X.800 (матрица 5×8) и модель угроз STRIDE (L1, L13)',
        en: '<p><strong>ITU-T X.800 Security Architecture (L1):</strong> Defines a formal framework mapping <strong>5 security services</strong> to <strong>8 specific mechanisms</strong>, supported by <strong>5 pervasive continuity measures</strong> (<em>Trusted Functionality, Security Label, Event Detection, Security Audit Trail, Security Recovery</em>):</p>' +
            '<ul>' +
            '<li><strong>Authentication</strong> &larr; Encipherment, Digital Signature, Authentication Exchange;</li>' +
            '<li><strong>Access Control</strong> &larr; Access Control mechanism (ACLs, clearances);</li>' +
            '<li><strong>Data Confidentiality</strong> &larr; Encipherment, <strong>Traffic Padding</strong> (defeats traffic-volume analysis), <strong>Routing Control</strong>;</li>' +
            '<li><strong>Data Integrity</strong> &larr; Encipherment, Digital Signature, Data Integrity (hashes/MAC);</li>' +
            '<li><strong>Non-Repudiation</strong> &larr; Digital Signature, Data Integrity, <strong>Notarization</strong> (trusted third party).</li>' +
            '</ul>' +
            '<p><strong>STRIDE Threat Modeling (L13):</strong> Used during system/software design to enumerate 6 threat classes against every component and data flow:</p>' +
            '<ul>' +
            '<li><strong>S — Spoofing:</strong> impersonating a user/host &rarr; violates <em>Authentication</em> &rarr; control: MFA, TLS/FIDO2.</li>' +
            '<li><strong>T — Tampering:</strong> modifying data/code &rarr; violates <em>Integrity</em> &rarr; control: HMAC, digital signatures, ACLs.</li>' +
            '<li><strong>R — Repudiation:</strong> denying an action occurred &rarr; violates <em>Non-repudiation</em> &rarr; control: immutable audit logs, digital signatures.</li>' +
            '<li><strong>I — Information Disclosure:</strong> unauthorized exposure &rarr; violates <em>Confidentiality</em> &rarr; control: encryption, masking, RBAC.</li>' +
            '<li><strong>D — Denial of Service:</strong> exhausting availability &rarr; violates <em>Availability</em> &rarr; control: rate limiting, redundancy, CDN.</li>' +
            '<li><strong>E — Elevation of Privilege:</strong> gaining admin/unauthorized rights &rarr; violates <em>Authorization</em> &rarr; control: Least Privilege, sandboxing, input validation.</li>' +
            '</ul>',
        ru: '<p><strong>Архитектура безопасности ITU-T X.800 (L1):</strong> Определяет <strong>5 сервисов безопасности</strong>, реализуемых <strong>8 специфическими механизмами</strong>, плюс <strong>5 сквозных мер непрерывности</strong> (доверенная функциональность, метка безопасности, обнаружение событий, журнал аудита, восстановление):</p>' +
            '<ul>' +
            '<li><strong>Аутентификация</strong> &larr; шифрование, ЭЦП, обмен аутентификацией;</li>' +
            '<li><strong>Контроль доступа</strong> &larr; механизмы доступа (ACL, мандаты);</li>' +
            '<li><strong>Конфиденциальность данных</strong> &larr; шифрование, <strong>Traffic Padding</strong> (маскировка объёма трафика), <strong>управление маршрутизацией</strong>;</li>' +
            '<li><strong>Целостность данных</strong> &larr; шифрование, ЭЦП, механизмы целостности (хеш/MAC);</li>' +
            '<li><strong>Неотказуемость</strong> &larr; ЭЦП, механизмы целостности, <strong>нотаризация</strong> (доверенная третья сторона).</li>' +
            '</ul>' +
            '<p><strong>Модель угроз STRIDE (L13):</strong> Систематизирует 6 классов угроз при проектировании систем:</p>' +
            '<ul>' +
            '<li><strong>S — Spoofing (Подмена):</strong> нарушает <em>аутентификацию</em> &rarr; MFA, TLS, Passkeys.</li>' +
            '<li><strong>T — Tampering (Подделка/изменение):</strong> нарушает <em>целостность</em> &rarr; HMAC, ЭЦП, ACL.</li>' +
            '<li><strong>R — Repudiation (Отказ от авторства):</strong> нарушает <em>неотказуемость</em> &rarr; защищённые логи, ЭЦП.</li>' +
            '<li><strong>I — Information Disclosure (Раскрытие):</strong> нарушает <em>конфиденциальность</em> &rarr; шифрование, маскирование, RBAC.</li>' +
            '<li><strong>D — Denial of Service (Отказ в обслуживании):</strong> нарушает <em>доступность</em> &rarr; резервирование, rate limiting, CDN.</li>' +
            '<li><strong>E — Elevation of Privilege (Повышение привилегий):</strong> нарушает <em>авторизацию</em> &rarr; наименьшие привилегии, песочницы, валидация.</li>' +
            '</ul>',
        table: {
          captionEn: 'STRIDE Threat Modeling Reference (L13)',
          captionRu: 'Справочник модели угроз STRIDE (L13)',
          headersEn: ['STRIDE Threat', 'Security Property Violated', 'Primary Controls'],
          headersRu: ['Угроза STRIDE', 'Нарушаемое свойство', 'Основные меры защиты'],
          rows: [
            ['Spoofing', 'Authentication', 'MFA, Passkeys/FIDO2, mutual TLS'],
            ['Tampering', 'Integrity', 'SHA-256/HMAC, Digital Signatures, write ACLs'],
            ['Repudiation', 'Non-repudiation', 'Centralized append-only audit logs, EDS/Digital Signatures'],
            ['Information Disclosure', 'Confidentiality', 'AES/TLS encryption, DLP, Masking, RBAC'],
            ['Denial of Service', 'Availability', 'Redundancy, rate limiting, SYN cookies, CDN/WAF'],
            ['Elevation of Privilege', 'Authorization', 'Least Privilege, Standard User accounts, Sandboxing']
          ]
        },
        hook: {
          en: 'Memory Hook: X.800 Traffic Padding = Confidentiality (hides traffic volume); Notarization = Non-repudiation. STRIDE = S-T-R-I-D-E mapped 1-to-1 to AuthN, Integrity, Non-repudiation, Confidentiality, Availability, AuthZ.',
          ru: 'Крючок: Traffic Padding в X.800 = конфиденциальность; нотаризация = неотказуемость. STRIDE по порядку ложится на аутентификацию, целостность, неотказуемость, конфиденциальность, доступность и авторизацию.'
        }
      },
      {
        id: 'm10-8',
        num: '10.8',
        titleEn: 'Operational Cycle (Prevent → Detect → Respond → Recover), Risk & IR Integration (L5, L12)',
        titleRu: 'Операционный цикл (Prevent → Detect → Respond → Recover), управление рисками и реагирование (L5, L12)',
        en: '<p>Security countermeasures execute in a strict four-stage sequence:</p>' +
            '<ol>' +
            '<li><strong>Prevent:</strong> stop incidents before they happen (security awareness training, patching, encryption, VLAN segmentation, hardening, Least Privilege).</li>' +
            '<li><strong>Detect:</strong> spot breaches rapidly when prevention fails (SIEM log correlation, EDR/HIDS/NIDS telemetry, monthly audits per L5, vulnerability scanning).</li>' +
            '<li><strong>Respond:</strong> contain and limit spread immediately (isolate infected hosts, disable compromised accounts, automated <strong>TCP RESET</strong> active response from L5, block attacker IPs).</li>' +
            '<li><strong>Recover:</strong> restore services cleanly from verified 3-2-1-1-0 backups and apply lessons learned.</li>' +
            '</ol>' +
            '<p><em>Critical Lesson:</em> Investing 100% in Prevention while ignoring Detection and Response guarantees catastrophic dwell time. Measure effectiveness with <strong>MTTD</strong> (Mean Time to Detect) and <strong>MTTR</strong> (Mean Time to Respond).</p>' +
            '<p><strong>Risk &amp; Incident Frameworks (L12):</strong> Risk is calculated as <code>Risk = Likelihood &times; Impact</code> (Qualitative = color/rating matrix; Quantitative = <code>ALE = SLE &times; ARO</code>, CyberEss Q38/69/72) and handled under <code>ISO 27005:2022</code> via four options: <strong>Modify</strong> (reduce/mitigate), <strong>Avoid</strong> (eliminate), <strong>Share</strong> (transfer/insure/outsource, CyberEss Q35), or <strong>Retain</strong> (accept residual risk). Incident Response follows <strong>NIST SP 800-61 Rev. 3 (2025)</strong>, <strong>ISO 27035-1:2023</strong>, and <strong>SANS PICERL</strong> (Prepare, Identify/Detect, Contain, Eradicate, Recover, Lessons Learned).</p>',
        ru: '<p>Защитные меры выстраиваются в строгую четырёхэтапную последовательность:</p>' +
            '<ol>' +
            '<li><strong>Предотвратить (Prevent):</strong> не допустить атаку (обучение, патчи, шифрование, VLAN, hardening, минимум прав).</li>' +
            '<li><strong>Обнаружить (Detect):</strong> как можно быстрее выявить вторжение (SIEM, телеметрия EDR/IDS, ежемесячный аудит по L5).</li>' +
            '<li><strong>Отреагировать (Respond):</strong> сдержать распространение (изоляция хоста, отзыв учёток, автоматический <strong>TCP RESET</strong> из L5, блокировка IP).</li>' +
            '<li><strong>Восстановить (Recover):</strong> поднять системы из проверенных бэкапов 3-2-1-1-0 и провести разбор инцидента.</li>' +
            '</ol>' +
            '<p><em>Ключевая мысль:</em> нельзя вкладываться только в профилактику — важны метрики <strong>MTTD</strong> (время обнаружения) и <strong>MTTR</strong> (время реагирования).</p>' +
            '<p><strong>Управление рисками и IR (L12):</strong> Риск оценивается как <code>Риск = Вероятность &times; Ущерб</code> (качественный анализ — цвета/баллы; количественный — <code>ALE = SLE &times; ARO</code>, CyberEss Q38/69/72) и обрабатывается по <code>ISO 27005:2022</code> четырьмя путями: <strong>Modify</strong> (снизить), <strong>Avoid</strong> (избежать), <strong>Share</strong> (передать/застраховать, Q35) и <strong>Retain</strong> (принять остаточный риск). Реагирование строится по <strong>NIST SP 800-61 Rev. 3 (2025)</strong>, <strong>ISO 27035-1:2023</strong> и <strong>SANS PICERL</strong>.</p>',
        hook: {
          en: 'Memory Hook: P-D-R-R = Prevent (locks), Detect (alarms), Respond (containment / TCP RESET), Recover (tested backups). Quantitative risk = ALE = SLE × ARO.',
          ru: 'Крючок: P-D-R-R — Предотвратить (замки) -> Обнаружить (сигнализация) -> Отреагировать (изоляция / TCP RESET) -> Восстановить (бэкапы). Количественный риск: ALE = SLE × ARO.'
        }
      },
      {
        id: 'm10-9',
        num: '10.9',
        titleEn: 'Least Privilege, Separation of Duties, Need-to-Know & Three Lines Model (L7, L11, L13)',
        titleRu: 'Наименьшие привилегии, разделение обязанностей, Need-to-Know и Модель трёх линий (L7, L11, L13)',
        en: '<p>Three core governance principles shrink the blast radius of both insider threats and external compromises:</p>' +
            '<ul>' +
            '<li><strong>Least Privilege:</strong> every user, process, and service receives only the minimum permissions needed to perform its legitimate job—never <code>Everyone: Full Control</code> on NTFS shares, never daily admin logins, no excessive database privileges or orphaned former-employee accounts (<strong>"Dead souls"</strong>, L7/L11). If one workstation is breached, the attacker stays trapped at that user\'s minimal privilege level (CyberEss Q220).</li>' +
            '<li><strong>Separation of Duties (SoD):</strong> divides critical or fraud-prone workflows across multiple individuals so no single person can complete an unauthorized or damaging action alone (e.g., requester vs approver for firewall rules; developer vs production deployer; <strong>KMS key custodian separated from the DBA</strong> in L13).</li>' +
            '<li><strong>Need-to-Know:</strong> even with high security clearance, access to specific files/records is granted only when actively required for a current task.</li>' +
            '<li><strong>Job Rotation &amp; Mandatory Vacations:</strong> rotating roles and requiring uninterrupted leave exposes hidden fraud and eliminates single-person dependencies (SPOFs).</li>' +
            '</ul>' +
            '<p><strong>Three Lines Model (IIA 2020, L13):</strong> Structures organizational accountability into <strong>1st Line</strong> (operational IT/business management owning daily controls), <strong>2nd Line</strong> (CISO, risk, and compliance teams setting policies and monitoring), and <strong>3rd Line</strong> (independent internal audit providing objective assurance to the Board).</p>',
        ru: '<p>Три принципа управления доступом ограничивают масштаб ущерба от инсайдеров и внешних злоумышленников:</p>' +
            '<ul>' +
            '<li><strong>Наименьшие привилегии (Least Privilege):</strong> пользователь, служба или программа получают ровно тот минимум прав, который нужен для работы. Запрещены <code>Everyone: Full Control</code>, постоянная работа под администратором, лишние права в БД и «мёртвые души» (забытые учётки уволенных из L7/L11). Взлом одного ПК тогда не даёт ключи ко всей сети (CyberEss Q220).</li>' +
            '<li><strong>Разделение обязанностей (Separation of Duties, SoD):</strong> критическая операция делится между разными людьми (инициатор и утверждающий изменение; разработчик и администратор продакшена; в L13 хранитель ключей KMS отделён от администратора БД).</li>' +
            '<li><strong>Need-to-Know (Необходимость знать):</strong> доступ к конкретным материалам даётся только при прямой служебной задаче, независимо от общего уровня допуска.</li>' +
            '<li><strong>Ротация и обязательные отпуска:</strong> выявляют скрытые махинации и устраняют зависимость от одного незаменимого сотрудника.</li>' +
            '</ul>' +
            '<p><strong>Модель трёх линий защиты (IIA 2020, L13):</strong> <strong>1-я линия</strong> (ИТ-операции и бизнес-подразделения — ежедневные контроли), <strong>2-я линия</strong> (CISO, риски, комплаенс — политики и мониторинг), <strong>3-я линия</strong> (независимый внутренний аудит перед советом директоров).</p>',
        table: {
          captionEn: 'Foundational Governance Principles & Three Lines Model',
          captionRu: 'Базовые принципы доступа и Модель трёх линий защиты',
          headersEn: ['Principle / Line', 'Core Rule & Practical Example'],
          headersRu: ['Принцип / линия', 'Суть правила и практический пример'],
          rows: [
            ['Least Privilege', 'Minimum rights only (Standard User daily; no Everyone: Full Control; remove Dead Souls)'],
            ['Separation of Duties', 'Split sensitive workflows across >=2 people (KMS admin != DBA; requester != approver)'],
            ['Need-to-Know', 'Access granted only for active task even with high clearance'],
            ['Job Rotation / Mandatory Leave', 'Uncovers hidden fraud & removes single-person SPOFs'],
            ['Three Lines (L13)', '1st: IT/Ops -> 2nd: CISO/Risk/Compliance -> 3rd: Independent Internal Audit']
          ]
        },
        trap: {
          en: 'Exam Trap: Allowing a single DBA to manage both database data AND KMS encryption keys violates Separation of Duties. Leaving "Everyone: Full Control" violates Least Privilege.',
          ru: 'Ловушка экзамена: совмещение ролей администратора БД и владельца ключей шифрования KMS нарушает Separation of Duties; право Everyone: Full Control нарушает Least Privilege.'
        }
      }
    ],
    quiz: [
      {
        qEn: 'How does Information Security differ from Cybersecurity, and what are Static vs Dynamic Integrity and the Availability Time Factor (L1)?',
        qRu: 'Чем ИБ отличается от кибербезопасности и что означают статическая/динамическая целостность и фактор времени доступности (L1)?',
        aEn: 'Information Security protects information in all forms (digital, paper, verbal), while Cybersecurity specifically protects digital systems and cyberspace. Static integrity ensures stored data stays unchanged; dynamic integrity ensures accuracy during active processing/transactions. The Availability time factor means delayed delivery past the operational deadline equals unavailability.',
        aRu: 'ИБ защищает информацию в любых формах (бумага, речь, цифра), а кибербезопасность — цифровые системы и киберпространство. Статическая целостность — неизменность при хранении, динамическая — корректность в процессе вычислений и транзакций. Фактор времени означает, что опоздание данных за пределы окна решений равносильно недоступности.'
      },
      {
        qEn: 'Describe the three States of Data (with DAS/NAS/SAN/sneaker net) and explain how Confidential Computing protects Data in Use.',
        qRu: 'Опишите три состояния данных (включая DAS/NAS/SAN и sneaker net) и объясните, как Confidential Computing защищает данные в обработке.',
        aEn: 'Data at Rest lives in DAS (hardest to manage), RAID, NAS (network storage), SAN, or cloud (protected by FDE/ACLs). Data in Transit moves over wired, wireless, or sneaker net (USB) (protected by VPN/TLS/IPsec, HMAC, mutual authentication). Data in Use resides in RAM/CPU during computation and is protected by input validation, EDR, and Confidential Computing hardware enclaves (Intel SGX/TDX, AMD SEV) that encrypt RAM even from the hypervisor.',
        aRu: 'At Rest — на DAS (сложнее всего управлять), RAID, NAS, SAN или в облаке (защита FDE/ACL). In Transit — по кабелю, Wi-Fi или sneaker net (флешка) (защита VPN/TLS/IPsec, HMAC, взаимная аутентификация). In Use — в ОЗУ/ЦП (защита валидацией, EDR и аппаратными анклавами Confidential Computing Intel SGX/TDX и AMD SEV).'
      },
      {
        qEn: 'List the 6 stages of the Data Lifecycle (NIST SP 800-88) and the 4 Data Classification tiers, and identify who assigns classification.',
        qRu: 'Назовите 6 этапов жизненного цикла данных (NIST SP 800-88), 4 уровня классификации и укажите, кто назначает классификацию.',
        aEn: 'The 6 stages are Create -> Store -> Use -> Share -> Archive -> Destroy (NIST SP 800-88 sanitization). The 4 tiers are Public, Internal, Confidential, and Restricted. The Data Owner is responsible for assigning classifications, compliance, and access criteria.',
        aRu: '6 этапов: Создание -> Хранение -> Использование -> Передача -> Архив -> Уничтожение (NIST SP 800-88). 4 уровня: Public, Internal, Confidential, Restricted. Классификацию, соответствие требованиям и критерии доступа задаёт Владелец данных (Data Owner).'
      },
      {
        qEn: 'Compare Encryption, Hashing + Salt/Argon2, HMAC, Tokenization, Data Masking, and Anonymization.',
        qRu: 'Сравните шифрование, хеширование + соль/Argon2, HMAC, токенизацию, маскирование и анонимизацию.',
        aEn: 'Encryption is reversible with a key (Confidentiality; Base64 is encoding, not encryption). Hashing is one-way (Integrity; SHA-256). Salt + slow memory-hard Argon2/bcrypt protects stored passwords from rainbow tables. HMAC adds a secret key to verify integrity and origin. Tokenization swaps sensitive values for vault-mapped tokens; Data Masking substitutes realistic dummy data in UI/test environments; Anonymization irreversibly removes identifiers.',
        aRu: 'Шифрование обратимо с ключом (конфиденциальность; Base64 — не шифрование). Хеш односторонний (целостность; SHA-256). Соль + Argon2/bcrypt защищают пароли от радужных таблиц. HMAC добавляет секретный ключ. Токенизация заменяет данные токеном из хранилища; маскирование подменяет поля в тестовой среде; анонимизация необратимо удаляет идентификаторы.'
      },
      {
        qEn: 'What are the 3 dimensions and 9 elements of the McCumber Cybersecurity Cube, and which cell represents a corporate VPN?',
        qRu: 'Назовите 3 измерения и 9 элементов Куба Маккамбера и укажите, к какой ячейке относится корпоративный VPN.',
        aEn: 'Dimension 1 (Principles): Confidentiality, Integrity, Availability. Dimension 2 (Data States): At Rest, In Transit, In Process. Dimension 3 (Safeguards): Technology, Policy & Practices, People (Awareness/Training). A VPN protects Confidentiality of Data in Transit using Technology.',
        aRu: 'Измерение 1 (Принципы): Конфиденциальность, Целостность, Доступность. Измерение 2 (Состояния): В покое, В пути, В обработке. Измерение 3 (Средства): Технологии, Политики и практики, Люди. VPN защищает Конфиденциальность данных В пути с помощью Технологии.'
      },
      {
        qEn: 'Distinguish Policy, Standard, Guideline, and Procedure with concrete password examples.',
        qRu: 'Разграничьте Политику (Policy), Стандарт (Standard), Руководство (Guideline) и Процедуру (Procedure) на примере паролей.',
        aEn: 'A Policy states the mandatory rule and legal backing ("Passwords must be strong"). A Standard specifies exact mandatory metrics ("at least 8 chars, changed every 30 days, history 12"). A Guideline offers optional best practices (published by NIST/NSA/Common Criteria). A Procedure gives step-by-step instructions with screenshots.',
        aRu: 'Политика задаёт общее правило и юридическую основу. Стандарт содержит обязательные цифры (например, от 8 символов, смена каждые 30 дней, история 12). Руководство — необязательные рекомендации (NIST/NSA). Процедура — пошаговая инструкция со скриншотами.'
      },
      {
        qEn: 'Summarize the ITU-T X.800 5×8 matrix and map all six letters of STRIDE to the security properties they violate.',
        qRu: 'Кратко опишите матрицу ITU-T X.800 (5×8) и сопоставьте все шесть букв STRIDE с нарушаемыми свойствами.',
        aEn: 'ITU-T X.800 maps 5 services (Authentication, Access Control, Data Confidentiality, Data Integrity, Non-repudiation) across 8 mechanisms (incl. Traffic Padding for confidentiality and Notarization for non-repudiation) + 5 pervasive measures. STRIDE: Spoofing (AuthN), Tampering (Integrity), Repudiation (Non-repudiation), Information Disclosure (Confidentiality), Denial of Service (Availability), Elevation of Privilege (AuthZ).',
        aRu: 'ITU-T X.800 связывает 5 сервисов (аутентификация, контроль доступа, конфиденциальность, целостность, неотказуемость) с 8 механизмами (включая Traffic Padding и нотаризацию) и 5 сквозными мерами. STRIDE: Spoofing (аутентификация), Tampering (целостность), Repudiation (неотказуемость), Info Disclosure (конфиденциальность), DoS (доступность), Elevation of Privilege (авторизация).'
      },
      {
        qEn: 'What is the strict order of the Prevent-Detect-Respond-Recover cycle, and how do Least Privilege and Separation of Duties limit breach impact?',
        qRu: 'Каков строгий порядок стадий P-D-R-R и как наименьшие привилегии и разделение обязанностей снижают ущерб от взлома?',
        aEn: 'Order: Prevent -> Detect -> Respond -> Recover. Least Privilege grants only minimum needed rights (limiting lateral damage if one workstation falls), while Separation of Duties splits sensitive actions across multiple roles (e.g., KMS custodian separate from DBA) so no single person can commit undetected fraud or unilateral sabotage.',
        aRu: 'Порядок: Предотвратить -> Обнаружить -> Отреагировать -> Восстановить. Наименьшие привилегии дают только минимальные права (ограничивая масштаб компрометации одного ПК), а разделение обязанностей распределяет критические операции между разными людьми (админ KMS отдельно от администратора БД).'
      }
    ]
  });

})();
