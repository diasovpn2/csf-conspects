(function () {
  'use strict';

  window.CSF_TOPICS = window.CSF_TOPICS || [];

  // =========================================================================
  // M18: Cryptography
  // =========================================================================
  window.CSF_TOPICS.push({
    id: 'm18',
    part: 'part4',
    code: 'M18',
    lectures: ['L01', 'L06', 'L08', 'L09', 'L11', 'L13'],
    titleEn: 'Cryptography',
    titleRu: 'Криптография',
    summaryEn: 'Exhaustive cryptography toolkit: cryptology vs cryptanalysis, Kerckhoffs’s principle, four cryptographic services & ITU-T X.800, symmetric ciphers (DES, 3DES, AES, RC4, SEAL, ChaCha20), n(n-1)/2 key scaling and block modes (ECB vs CBC/GCM/AEAD), asymmetric ciphers (RSA, ECC, ElGamal, DSA, Diffie-Hellman) & key-order rule, data masking vs tokenization vs steganography, hashing (MD5 Flame, SHA-1 SHAttered, SHA-2/3), forensics fixity, HMAC, salted password KDFs (Argon2/bcrypt), digital signatures, Sony PS3 k-reuse & Kazakhstan EDS, PKI/X.509 v3/CRL/OCSP/CT/Ballot SC-081, and Post-Quantum Crypto (NIST FIPS 203-205, IR 8547, QKD) & Double Ratchet.',
    summaryRu: 'Исчерпывающий инструментарий криптографии: криптология и криптоанализ, принцип Керкгоффса, четыре службы криптографии и ITU-T X.800, симметричные шифры (DES, 3DES, AES, RC4, SEAL, ChaCha20), формула n(n-1)/2 и режимы блоков (ECB против CBC/GCM/AEAD), асимметрия (RSA, ECC, ElGamal, DSA, Diffie-Hellman) и правило порядка ключей, маскирование, токенизация и стеганография, хеширование (MD5 Flame, SHA-1 SHAttered, SHA-2/3), fixity, HMAC, соль и медленные KDF (Argon2/bcrypt), ЭЦП (Sony PS3 и НУЦ РК), PKI/X.509 v3/CRL/OCSP/CT/Ballot SC-081, а также постквантовая криптография (NIST FIPS 203-205, IR 8547, QKD) и Double Ratchet.',
    tags: ['cryptography', 'kerckhoffs', 'aes', 'ecb-vs-gcm', 'rsa', 'ecc', 'diffie-hellman', 'steganography', 'data-masking', 'hmac', 'salting', 'eds-rk', 'pki', 'x509', 'ballot-sc081', 'pqc', 'qkd', 'double-ratchet'],
    sections: [
      {
        id: 'm18-1',
        num: '18.1',
        titleEn: 'Cryptology, CIA + Non-Repudiation, Kerckhoffs’s Principle & Four Secure Communication Elements',
        titleRu: 'Криптология, CIA + неотказуемость, принцип Керкгоффса и 4 элемента защищённой связи',
        en: '<p><strong>Cryptology</strong> is the overarching science of secret communication and comprises two complementary disciplines: <strong>cryptography</strong> (the art and mathematics of designing secure codes and protocols) and <strong>cryptanalysis</strong> (the science of analyzing and breaking ciphers without possessing the secret key). Modern systems follow <strong>Kerckhoffs’s principle</strong> (Auguste Kerckhoffs, 1883): <em>a cryptosystem must remain secure even if every detail of the algorithm is public knowledge—only the key must remain secret</em>. This is the exact opposite of <strong>security through obscurity</strong> (relying on hiding how a system works).</p>' +
          '<p><strong>Classical Ciphers vs. Modern Cryptography (Lab 18.1.10 &amp; L08):</strong> Classical substitution ciphers such as the <strong>Caesar cipher</strong> (shifting each alphabet letter by a fixed offset, yielding only <strong>25 possible keys</strong>) fail immediately against both brute-force enumeration and statistical <strong>letter-frequency analysis</strong> (for instance, <code>E</code> is the most frequent letter in English text, ~12.7%, followed by <code>T</code> and <code>A</code>). Modern cryptography instead operates on bits using mathematically hard problems and large key spaces (128+ bits symmetric, 2048+ bits asymmetric).</p>' +
          '<p><strong>CIA Triad + Non-Repudiation &amp; the Four Elements of Secure Communication (M18.1.8, M18.3.1, L01):</strong> Data must be protected in transit across LANs, WAN branch links, remote workers, and partners. Cryptography implements <strong>four core services</strong>—which map directly to the <strong>ITU-T X.800</strong> security architecture (5 services &times; 8 mechanisms, L01):</p>' +
          '<ol>' +
          '<li><strong>Data Confidentiality:</strong> Guarantees that intercepted data cannot be decrypted or read by unauthorized parties within a reasonable timeframe. Implemented by <strong>symmetric and asymmetric encryption</strong> (and X.800 <em>Encipherment, Traffic Padding, Routing Control</em>). Example: packing files in a password-protected 7-Zip AES archive.</li>' +
          '<li><strong>Data Integrity:</strong> Guarantees a message was not altered in transit (accidental corruption or tampering is detected). Implemented by cryptographic <strong>hash functions</strong> (<code>SHA-2</code>, <code>SHA-3</code>; legacy <code>MD5</code>/<code>SHA-1</code>). Example: QuickHash changing completely when <code>dragon0</code> becomes <code>dragon00</code>.</li>' +
          '<li><strong>Origin Authentication (Authenticity):</strong> Proves a message is genuine and originated from the stated sender rather than a forger. Implemented by <strong>HMAC</strong> (keyed-hash message authentication code) or digital signatures.</li>' +
          '<li><strong>Data Non-Repudiation:</strong> Prevents the sender from later denying having sent or signed a message, providing legal proof that the exchange took place. Implemented exclusively by a <strong>digital signature</strong> created with the sender’s unique private key (plus X.800 <em>Notarization</em>).</li>' +
          '</ol>',
        ru: '<p><strong>Криптология</strong> — это общая наука о защите информации, объединяющая две противоположные ветви: <strong>криптографию</strong> (создание стойких шифров и протоколов) и <strong>криптоанализ</strong> (взлом шифров и поиск уязвимостей без знания секретного ключа). Современные алгоритмы строятся по <strong>принципу Керкгоффса</strong> (Огюст Керкгоффс, 1883): <em>криптосистема должна оставаться надёжной, даже если весь алгоритм открыт и известен противнику — секретным обязан быть только ключ</em>. Это прямая противоположность подходу «безопасность через неясность» (security through obscurity).</p>' +
          '<p><strong>Классические шифры против современной криптографии (Lab 18.1.10 и L08):</strong> Классические подстановочные шифры вроде <strong>шифра Цезаря</strong> (циклический сдвиг алфавита — всего <strong>25 возможных ключей</strong>) мгновенно взламываются как полным перебором, так и <strong>частотным анализом</strong> (в английском тексте чаще всего встречается буква <code>E</code> — ~12,7%, затем <code>T</code> и <code>A</code>). Современные шифры оперируют битами, опираются на математически трудные задачи и гигантское пространство ключей (&ge;128 бит симметричных, &ge;2048 бит асимметричных).</p>' +
          '<p><strong>Триада CIA + Неотказуемость и четыре элемента защищённой связи (M18.1.8, M18.3.1, L01):</strong> Данные необходимо защищать при передаче внутри сети, к филиалам и удалённым сотрудникам. Криптография реализует <strong>четыре базовые службы</strong>, согласующиеся с матрицей <strong>ITU-T X.800</strong> (5 сервисов &times; 8 механизмов из L01):</p>' +
          '<ol>' +
          '<li><strong>Конфиденциальность (Data Confidentiality):</strong> перехваченные данные невозможно расшифровать без ключа за разумное время. Реализуется <strong>симметричным и асимметричным шифрованием</strong> (и механизмами X.800: шифрование, <em>Traffic Padding</em>, <em>Routing Control</em>). Пример видео курса: архив 7-Zip с паролем (AES).</li>' +
          '<li><strong>Целостность (Data Integrity):</strong> сообщение не изменилось в пути. Реализуется <strong>хеш-функциями</strong> (<code>SHA-2</code>, <code>SHA-3</code>; устаревшие <code>MD5</code>/<code>SHA-1</code>). Пример видео курса: QuickHash выдаёт совершенно иной хеш при замене <code>dragon0</code> на <code>dragon00</code>.</li>' +
          '<li><strong>Аутентификация источника (Origin Authentication):</strong> подтверждает, что сообщение не подделано и пришло от указанного отправителя. Реализуется через <strong>HMAC</strong> (хеш с секретным ключом) или цифровую подпись.</li>' +
          '<li><strong>Неотказуемость (Data Non-Repudiation):</strong> отправитель не может отрицать факт отправки или подписания. Реализуется <strong>цифровой подписью</strong> на уникальном приватном ключе отправителя (в X.800 также — <em>Notarization</em>).</li>' +
          '</ol>',
        table: {
          captionEn: 'The Four Secure Communication Elements & Classes of Cryptographic Primitives',
          captionRu: 'Четыре элемента защищённой связи и классы криптографических примитивов',
          headersEn: ['Service / Class', 'Question Answered', 'Primary Mechanism', 'Key / Course Example'],
          headersRu: ['Служба / Класс', 'На какой вопрос отвечает', 'Основной инструмент', 'Ключевой пример из курса'],
          rows: [
            ['Data Confidentiality', 'Who can read the data?', 'Symmetric (AES) & Asymmetric (RSA)', '7-Zip AES password archive; VPN bulk encryption'],
            ['Data Integrity', 'Was the message altered?', 'Hash functions (SHA-2, SHA-3)', 'QuickHash: dragon0 vs dragon00; verify /md5 IOS'],
            ['Origin Authentication', 'Who really sent it?', 'HMAC (keyed hash) or Signature', 'OSPF LSU authentication with shared secret key'],
            ['Data Non-repudiation', 'Can the sender deny sending it?', 'Digital Signature (sender private key)', 'Signed legal contract; Kazakhstan EDS (NCC RK)'],
            ['Classical Cipher', 'How did early crypto fail?', 'Substitution / transposition (Caesar)', 'Only 25 keys; broken by E-letter frequency analysis'],
            ['Kerckhoffs’s Principle', 'Where does security reside?', 'Secret key, open public algorithm', 'AES/RSA standards are public; keys are secret']
          ]
        },
        trap: {
          en: 'Exam traps: (1) Integrity = hash; Origin authentication = HMAC ("recomputed only with a pre-known code"); Confidentiality = encryption; Non-repudiation = unique sender signature. (2) Most secure hash function in CYU 18.1.9 = SHA-3 (NOT AES, which is a symmetric cipher, and NOT SSL/IKE/SSH, which are protocols). (3) Caesar cipher is a weak classical substitution cipher, never for real security.',
          ru: 'Ловушки: (1) Целостность = хеш; аутентификация источника = HMAC («пересчитывается только с заранее известным кодом»); конфиденциальность = шифрование; неотказуемость = уникальная подпись отправителя. (2) Самая надёжная хеш-функция в CYU 18.1.9 = SHA-3 (AES — это шифр, а IKE/SSL/SSH — протоколы). (3) Шифр Цезаря — слабый классический шифр подстановки.'
        },
        hook: {
          en: 'Letter in an envelope with a seal: Opaque envelope = Confidentiality; Wax seal = Integrity; Sender’s company stamp = Origin Authentication; Signature before a notary = Non-repudiation. Kerckhoffs = everyone knows how the padlock works; only the key is secret.',
          ru: 'Письмо в конверте с печатью: непрозрачный конверт = конфиденциальность; пломба = целостность; фирменный штамп = аутентификация; подпись при нотариусе = неотказуемость. Принцип Керкгоффса: устройство замка знают все, секретен лишь ключ.'
        }
      },
      {
        id: 'm18-2',
        num: '18.2',
        titleEn: 'Symmetric Encryption, Key Scaling n(n-1)/2, Ciphers & Block Modes (ECB vs CBC/GCM/AEAD)',
        titleRu: 'Симметричное шифрование, формула n(n-1)/2, шифры и режимы блоков (ECB против CBC/GCM/AEAD)',
        en: '<p><strong>Symmetric encryption</strong> uses a single <strong>pre-shared secret key</strong> known to both sender and receiver before communication begins (like Alice and Bob holding identical keys to the same padlock). Keys are short (<strong>40–256 bits</strong>; course minimum recommended length is <strong>128 bits</strong>) and execution is extremely fast (hardware CPU instructions like Intel/AMD <strong>AES-NI</strong>), making symmetric ciphers ideal for <strong>bulk data</strong> (VPN tunnels, full-disk BitLocker/FileVault, HTTPS payload after handshake).</p>' +
          '<p><strong>Key Scaling Bottleneck (L08):</strong> Because every pair of communicating users needs a unique shared secret to avoid exposing traffic to third parties, a group of <em>n</em> participants requires <strong><code>n(n &minus; 1) / 2</code></strong> pairwise symmetric keys:</p>' +
          '<ul>' +
          '<li>10 users &rarr; <code>10 &times; 9 / 2 = 45</code> keys</li>' +
          '<li><strong>100 users &rarr; <code>100 &times; 99 / 2 = 4,950</code> keys</strong></li>' +
          '<li>1,000 users &rarr; <code>1,000 &times; 999 / 2 = 499,500</code> keys (infeasible to distribute manually!)</li>' +
          '</ul>' +
          '<p><strong>Block Ciphers vs. Stream Ciphers (M18.1.2):</strong></p>' +
          '<ul>' +
          '<li><strong>Block ciphers</strong> encrypt fixed-size chunks (64 or 128 bits): <strong>DES</strong> (56-bit effective key, 64-bit block &mdash; <em>legacy</em>, broken by brute force), <strong>3DES</strong> (DES applied 3 times &mdash; <em>avoid</em>, retired 2023, requires ultra-short key lifetimes if ever used), <strong>AES</strong> (Rijndael, selected by NIST in 2001; 128-bit block; <strong>128, 192, or 256-bit keys</strong> &mdash; <em>recommended</em>), plus <strong>Blowfish</strong> (64-bit block, legacy) and <strong>Twofish</strong> (128-bit block, AES finalist).</li>' +
          '<li><strong>Stream ciphers</strong> encrypt 1 bit or 1 byte at a time via a keystream (usually faster/lighter): <strong>RC4</strong> (Rivest Cipher 4 &mdash; <em>do not use</em>, severe statistical biases once used in SSL/WEP), <strong>SEAL</strong> (160-bit key, faster than AES with lower CPU load), <strong>A5</strong> (GSM cellular), and modern <strong>ChaCha20</strong> (256-bit key, fast software stream cipher used in TLS 1.3 and WireGuard).</li>' +
          '</ul>' +
          '<p><strong>Block Cipher Modes of Operation (L09 &amp; Lab 18.1.11–12):</strong></p>' +
          '<ul>' +
          '<li><strong>ECB (Electronic Codebook):</strong> encrypts each block independently with the same key. Identical plaintext blocks produce identical ciphertext blocks, leaking structure (the famous <em>ECB penguin bitmap leak</em>). Never use ECB for real multi-block data.</li>' +
          '<li><strong>CBC (Cipher Block Chaining):</strong> XORs each plaintext block with the previous ciphertext block (seeded by a random <strong>IV — Initialization Vector</strong>) and applies padding (PKCS#5/PKCS#7). Sequential to encrypt and provides confidentiality only (must pair with HMAC, otherwise vulnerable to padding oracle attacks).</li>' +
          '<li><strong>CTR &amp; GCM (Galois/Counter Mode) / AEAD:</strong> turns a block cipher into a parallelizable counter stream; <strong>AES-GCM</strong> and <strong>ChaCha20-Poly1305</strong> are <strong>AEAD (Authenticated Encryption with Associated Data)</strong> modes that provide confidentiality, integrity, and authenticity in one unified primitive.</li>' +
          '</ul>' +
          '<p><strong>M18.1.10–15 Labs Summary:</strong> JCrypTool demonstrates Caesar shift vs AES-128 (ECB/PKCS#5) vs RSA; OpenSSL demonstrates <code>aes-256-cbc</code>; <code>fcrackzip -vul 1-4</code> shows brute-force time scales exponentially per character (1–4 chars = seconds, 5 = minutes, 6 = hours); Wireshark <code>Follow &rarr; TCP Stream</code> exposes cleartext Telnet passwords vs unreadable SSH; and algorithm selection pairs 7-Zip/WPA2/WPA3/IPsec with <strong>AES + SHA-2</strong> (avoiding DES, 3DES, MD5, SHA-1).</p>',
        ru: '<p><strong>Симметричное шифрование</strong> использует один общий секретный ключ (<strong>pre-shared secret key</strong>), известный обеим сторонам заранее (аналогия курса: одинаковые ключи к одному замку у Алисы и Боба). Ключи короткие (<strong>40–256 бит</strong>; рекомендуемый минимум — <strong>128 бит</strong>), а вычисления очень быстрые (аппаратное ускорение <strong>AES-NI</strong> в CPU), поэтому симметрия идеальна для <strong>больших объёмов данных</strong> (VPN, шифрование дисков BitLocker/FileVault, основной поток HTTPS после рукопожатия).</p>' +
          '<p><strong>Проблема масштабирования ключей (L08):</strong> Чтобы каждая пара участников общалась конфиденциально, группе из <em>n</em> пользователей требуется <strong><code>n(n &minus; 1) / 2</code></strong> попарных ключей:</p>' +
          '<ul>' +
          '<li>10 пользователей &rarr; <code>10 &times; 9 / 2 = 45</code> ключей</li>' +
          '<li><strong>100 пользователей &rarr; <code>100 &times; 99 / 2 = 4 950</code> ключей</strong></li>' +
          '<li>1 000 пользователей &rarr; <code>1 000 &times; 999 / 2 = 499 500</code> ключей (ручной обмен невозможен)</li>' +
          '</ul>' +
          '<p><strong>Блочные и потоковые шифры (M18.1.2):</strong></p>' +
          '<ul>' +
          '<li><strong>Блочные (Block ciphers)</strong> шифруют блоки фиксированной длины (64 или 128 бит): <strong>DES</strong> (эффективный ключ 56 бит, блок 64 бита &mdash; <em>устарел / legacy</em>), <strong>3DES</strong> (DES трижды подряд &mdash; <em>избегать</em>, выведен из эксплуатации в 2023 г.), <strong>AES</strong> (Rijndael, победил в конкурсе NIST в 2001 г.; блок 128 бит; ключи <strong>128, 192 или 256 бит</strong> &mdash; <em>рекомендуется</em>), а также <strong>Blowfish</strong> (64-битный блок) и <strong>Twofish</strong> (128-битный блок).</li>' +
          '<li><strong>Потоковые (Stream ciphers)</strong> шифруют по 1 биту или байту потоком ключевой гаммы: <strong>RC4</strong> (<em>не использовать</em>, множество уязвимостей), <strong>SEAL</strong> (ключ 160 бит, быстрее AES при меньшей нагрузке на CPU), <strong>A5</strong> (GSM) и современный <strong>ChaCha20</strong> (ключ 256 бит, быстрый программный шифр в TLS 1.3 и WireGuard).</li>' +
          '</ul>' +
          '<p><strong>Режимы блочного шифрования (L09 и Lab 18.1.11–12):</strong></p>' +
          '<ul>' +
          '<li><strong>ECB (Electronic Codebook):</strong> шифрует каждый блок независимо одним ключом. Одинаковые блоки открытого текста дают одинаковый шифротекст — контуры картинки видны насквозь (знаменитая утечка «пингвина ECB» на битмапах). Непригоден для реальных данных.</li>' +
          '<li><strong>CBC (Cipher Block Chaining):</strong> каждый блок перед шифрованием складывается (XOR) с предыдущим блоком шифротекста (первый — со случайным вектором <strong>IV</strong>) и дополняется по PKCS#5/#7. Даёт только конфиденциальность (без отдельного HMAC уязвим к атакам padding oracle).</li>' +
          '<li><strong>CTR и GCM (Galois/Counter Mode) / AEAD:</strong> превращают блочный шифр в параллельный счётчиковый поток; <strong>AES-GCM</strong> и <strong>ChaCha20-Poly1305</strong> реализуют <strong>AEAD (аутентифицированное шифрование с присоединёнными данными)</strong> — конфиденциальность, целостность и подлинность в одном алгоритме.</li>' +
          '</ul>' +
          '<p><strong>Выводы лабораторных 18.1.10–15:</strong> в JCrypTool сравниваются Caesar, AES-128 (ECB/PKCS#5) и RSA; в OpenSSL проверяется <code>aes-256-cbc</code>; <code>fcrackzip -vul 1-4</code> показывает рост времени перебора с каждым символом пароля (1–4 символа — секунды, 5 — минуты, 6 — часы); Wireshark <code>Follow &rarr; TCP Stream</code> раскрывает пароль Telnet открытым текстом и шифрованный поток SSH; современный выбор защиты — <strong>AES + SHA-2</strong>.</p>',
        table: {
          captionEn: 'Symmetric Ciphers & Block Operation Modes Comparison',
          captionRu: 'Сравнение симметричных алгоритмов и режимов блочного шифрования',
          headersEn: ['Cipher / Mode', 'Type', 'Key / Block Size', 'Course & Modern Status'],
          headersRu: ['Шифр / Режим', 'Класс', 'Ключ / Блок', 'Статус в курсе и на практике'],
          rows: [
            ['DES', 'Block cipher', '56-bit effective / 64-bit', 'Legacy — short key, insecure'],
            ['3DES', 'Block cipher', '112–168-bit / 64-bit', 'Avoid — retired in 2023; ultra-short key life only'],
            ['AES (Rijndael)', 'Block cipher', '128, 192, 256 / 128-bit', 'Recommended standard (AES-NI hardware speed)'],
            ['Blowfish / Twofish', 'Block cipher', '32-448 / 64b; 128-256 / 128b', 'Legacy (64b block limit) / AES finalist alternative'],
            ['RC4', 'Stream cipher', '40–2048 bit', 'Do not use — broken biases'],
            ['SEAL / ChaCha20', 'Stream cipher', '160-bit / 256-bit', 'SEAL low-CPU alt; ChaCha20-Poly1305 modern TLS/VPN'],
            ['ECB Mode', 'Block mode', 'No IV (stateless)', 'Insecure — bitmap pattern leakage'],
            ['CBC Mode', 'Block mode', 'Random IV + PKCS#5/#7 pad', 'Confidentiality only; pair with HMAC'],
            ['AES-GCM (AEAD)', 'Counter + Auth', '96-bit nonce + GMAC tag', 'Modern AEAD standard (confidentiality + integrity)']
          ]
        },
        code: {
          label: 'OpenSSL AES-256-CBC & fcrackzip Lab Commands (M18.1.12–13)',
          content: '# Encrypt with AES-256-CBC; -a encodes output in Base64 (NOT encryption!), -d decrypts\nopenssl aes-256-cbc -a -in letter_to_grandma.txt -out message.enc\nopenssl aes-256-cbc -a -d -in message.enc -out decrypted_letter.txt\n\n# Zip password brute-force length scaling (-v verbose, -u unzip check, -l length 1-4)\nzip -e file-1.zip secret.txt\nfcrackzip -vul 1-4 file-1.zip\n\n# Pairwise Symmetric Key Scaling Formula:\n# Keys = n * (n - 1) / 2   ->   100 users = 100 * 99 / 2 = 4,950 keys'
        },
        trap: {
          en: 'Exam traps: (1) Symmetric vs Asymmetric classes differ in HOW THEY USE KEYS (one shared key vs key pair); speed and length follow from that. (2) "Bulk data / VPN traffic" = symmetric; minimum symmetric key = 128 bits. (3) SEAL and RC4 are stream ciphers; DES and AES are block ciphers. (4) In OpenSSL, "-a" is Base64 ASCII armor (NOT encryption), "-d" is decrypt. (5) IKE, SSL, and SSH are PROTOCOLS that use asymmetric algorithms, NOT symmetric algorithms.',
          ru: 'Ловушки: (1) Классы отличаются СПОСОБОМ ИСПОЛЬЗОВАНИЯ КЛЮЧЕЙ (один общий vs пара); скорость и длина — следствия. (2) «Bulk data / VPN» = симметрия; минимум симметричного ключа = 128 бит. (3) SEAL и RC4 — потоковые; DES и AES — блочные. (4) Флаг «-a» в OpenSSL — это Base64, а не шифрование; «-d» — расшифровка. (5) IKE, SSL и SSH — это ПРОТОКОЛЫ, использующие асимметрию, а не симметричные шифры.'
        },
        hook: {
          en: '"AES — A+, DES — Dead, 3DES — Don’t, RC4 — Run." Symmetric = one apartment key shared by two people; Block = slicing bread into chunks, Stream = pouring water bit by bit. ECB = painting over a stencil so the penguin still shows.',
          ru: '«AES — A+, DES — Dead, 3DES — Don’t, RC4 — Run». Симметрия — один ключ от квартиры на двоих; блок режет кусками, поток льёт по капле. ECB — закрасить пингвина блоками: силуэт всё равно виден.'
        }
      },
      {
        id: 'm18-3',
        num: '18.3',
        titleEn: 'Asymmetric Encryption (RSA, ECC, ElGamal, DSA), Key-Order Rule & Diffie-Hellman',
        titleRu: 'Асимметричное шифрование (RSA, ECC, ElGamal, DSA), правило порядка ключей и Diffie-Hellman',
        en: '<p><strong>Asymmetric (public-key) algorithms</strong> use a mathematically linked key pair: a <strong>public key</strong> (freely published) and a <strong>private key</strong> (strictly secret). The private key cannot be practically computed from the public key. Either key can encrypt, but <strong>only its paired counterpart can decrypt</strong>. Because they rely on computationally heavy number theory—integer factorization or discrete logarithms—keys are long (<strong>512–4096 bits</strong>; <strong>&ge;2048 bits trusted</strong>, &le;1024 insufficient) and operations are hundreds of times slower than symmetric ciphers. Therefore, asymmetric crypto handles small payloads: <strong>digital signatures and symmetric key exchange</strong> across four key protocols (<strong>I-S-S-P</strong>): <strong>IKE</strong> (IPsec VPN), <strong>SSL/TLS</strong>, <strong>SSH</strong>, and <strong>PGP</strong>.</p>' +
          '<ul>' +
          '<li><strong>RSA (Rivest-Shamir-Adleman, 512–4096 bits):</strong> based on the difficulty of <strong>prime factorization</strong> of huge integers (<em>N = p &times; q</em>; easy to multiply two large primes, infeasible to factor <em>N</em> back). First algorithm suitable for both encryption/key transport and digital signatures; widely used in e-commerce and HTTPS.</li>' +
          '<li><strong>ECC (Elliptic Curve Cryptography, &ge;224 bits):</strong> adapts DH, ElGamal, and DSA onto elliptic curve groups; its killer advantage is <strong>dramatically smaller keys</strong> for equal security (256-bit ECC &approx; 3072-bit RSA), ideal for mobile, IoT, and TLS 1.3 (ECDHE/ECDSA).</li>' +
          '<li><strong>ElGamal (512–1024 bits):</strong> built on Diffie-Hellman; produces ciphertext roughly <strong>twice the size</strong> of plaintext, restricting it to tiny messages such as encrypting secret keys.</li>' +
          '<li><strong>DSS / DSA (512–1024 bits):</strong> Digital Signature Algorithm derived from ElGamal; signs as fast as RSA but verifies <strong>10–40&times; slower</strong>.</li>' +
          '<li><strong>Diffie-Hellman (DH, 512–4096 bits):</strong> published in 1976 by Whitfield Diffie and Martin Hellman. Enables two strangers to derive an identical shared secret over an eavesdropped channel without ever transmitting it.</li>' +
          '</ul>' +
          '<p><strong>The Key-Order Rule (M18.1.4–18.1.6):</strong></p>' +
          '<ul>' +
          '<li><strong>Confidentiality:</strong> Encrypt with the <strong>receiver’s public key</strong> &rarr; only the receiver’s private key can decrypt (if the private key is compromised, generate a new key pair).</li>' +
          '<li><strong>Authentication:</strong> Encrypt with the <strong>sender’s private key</strong> &rarr; anyone can decrypt with the sender’s public key (proves authorship; <em>zero secrecy</em>).</li>' +
          '<li><strong>Confidentiality + Authentication + Integrity Combined:</strong> Encrypt the message with the <strong>receiver’s public key</strong> and encrypt the message’s hash with the <strong>sender’s private key</strong>.</li>' +
          '</ul>' +
          '<p><strong>Diffie-Hellman Paint Analogy &amp; Math:</strong> Both parties publicly share yellow paint (prime <em>p</em>, base <em>g</em>). Alice adds her secret red (<em>a</em>) and sends <code>A = g^a mod p</code>; Bob adds his secret blue (<em>b</em>) and sends <code>B = g^b mod p</code>. Each mixes their own secret with the received mixture to obtain the identical secret brown (<code>g^(ab) mod p</code>). Unmixing paint (solving the <strong>discrete logarithm problem</strong>) is infeasible at 2048+ bits. DH groups: 1 (768b), 2 (1024b), 5 (1536b), <strong>14 (2048b, modern minimum)</strong>, 15 (3072b), 16 (4096b), plus ECC groups 19, 20, 24. A 1024-bit DH number is ~309 decimal digits. Unauthenticated DH is vulnerable to MitM, so IKE/SSH/TLS authenticate peers with certificates or PSKs.</p>',
        ru: '<p><strong>Асимметричные алгоритмы (с открытым ключом)</strong> используют пару математически связанных ключей: <strong>публичный</strong> (открытый) и <strong>приватный</strong> (секретный). Вычислить приватный ключ из публичного за разумное время невозможно. Шифровать умеет любой из пары, но расшифровать можно только <strong>парным</strong> ключом. Из-за тяжёлой математики (разложение огромных чисел на простые множители, дискретные логарифмы) ключи длинные (<strong>512–4096 бит</strong>; <strong>&ge;2048 бит надёжно</strong>, &le;1024 недостаточно), а операции в сотни раз медленнее симметричных. Поэтому асимметрию применяют для малых данных: <strong>подписей и обмена ключами</strong> в четырёх протоколах (<strong>I-S-S-P</strong>): <strong>IKE</strong> (IPsec VPN), <strong>SSL/TLS</strong>, <strong>SSH</strong> и <strong>PGP</strong>.</p>' +
          '<ul>' +
          '<li><strong>RSA (512–4096 бит):</strong> основан на трудности <strong>факторизации больших чисел</strong> (<em>N = p &times; q</em>: перемножить два огромных простых числа легко, разложить <em>N</em> обратно — невозможно). Первый алгоритм, пригодный и для шифрования, и для подписи; широко используется в e-commerce и HTTPS.</li>' +
          '<li><strong>ECC (эллиптические кривые, &ge;224 бит):</strong> адаптирует DH, ElGamal и др.; главное преимущество — <strong>гораздо более короткие ключи</strong> при той же стойкости (256-битный ECC равен 3072-битному RSA), идеален для смартфонов, IoT и TLS 1.3.</li>' +
          '<li><strong>ElGamal (512–1024 бита):</strong> на основе DH; шифротекст примерно <strong>вдвое длиннее</strong> исходного сообщения — годится только для коротких секретных ключей.</li>' +
          '<li><strong>DSS / DSA (512–1024 бита):</strong> для цифровых подписей (на базе ElGamal); подписывает со скоростью RSA, но проверяет в <strong>10–40 раз медленнее</strong>.</li>' +
          '<li><strong>Diffie-Hellman (DH, 512–4096 бит):</strong> создан в 1976 году; позволяет двум хостам, никогда не общавшимся ранее, вычислить общий секрет без его передачи по сети.</li>' +
          '</ul>' +
          '<p><strong>Правило порядка ключей (M18.1.4–18.1.6):</strong></p>' +
          '<ul>' +
          '<li><strong>Конфиденциальность:</strong> шифруем <strong>публичным ключом получателя</strong> &rarr; расшифрует только его приватный ключ.</li>' +
          '<li><strong>Аутентификация:</strong> шифруем <strong>приватным ключом отправителя</strong> &rarr; расшифрует любой публичным ключом отправителя (подтверждает автора, <em>секретности нет</em>).</li>' +
          '<li><strong>Всё сразу (Conf + Auth + Integrity):</strong> сообщение шифруется <strong>публичным ключом получателя</strong>, а хеш — <strong>приватным ключом отправителя</strong>.</li>' +
          '</ul>' +
          '<p><strong>Аналогия с красками Diffie-Hellman и группы:</strong> стороны публично берут жёлтую краску (простое <em>p</em> и основание <em>g</em>). Алиса добавляет свой секретный красный (<em>a</em>) и шлёт <code>A = g^a mod p</code>; Боб добавляет синий (<em>b</em>) и шлёт <code>B = g^b mod p</code>. Добавив свой секрет к чужой смеси, оба получают одинаковый коричневый секрет <code>g^(ab) mod p</code>. Разделить смесь (решить задачу <strong>дискретного логарифма</strong>) на числах &ge;2048 бит практически невозможно. Группы DH: 1 (768), 2 (1024), 5 (1536), <strong>14 (2048 — минимум сегодня)</strong>, 15 (3072), 16 (4096) и ECC-группы 19, 20, 24. Без аутентификации DH уязвим к атаке MITM, поэтому в IKE/SSH/TLS стороны подтверждают подлинность сертификатами или PSK.</p>',
        table: {
          captionEn: 'Asymmetric Algorithms, DH Groups & Key-Order Rules',
          captionRu: 'Асимметричные алгоритмы, группы DH и правило порядка ключей',
          headersEn: ['Algorithm / Direction', 'Key Size / Encrypt Key', 'Decrypt Key / Hard Problem', 'Exam & Operational Notes'],
          headersRu: ['Алгоритм / Направление', 'Длина / Ключ шифрования', 'Ключ расшифровки / Задача', 'Заметки для экзамена и практики'],
          rows: [
            ['RSA', '2048–4096 bits (>=2048)', 'Prime factorization (N = p * q)', 'Signing + key transport; e-commerce & TLS certs'],
            ['ECC (ECDHE/ECDSA)', '>=224 bits (256b common)', 'Elliptic-curve DLP', 'Compact keys, low battery/CPU, mandatory in TLS 1.3'],
            ['ElGamal', '512–1024 bits', 'Discrete logarithm (DH-based)', '2x ciphertext size — only small secret keys'],
            ['DSA / DSS', '512–1024 bits (legacy)', 'Discrete logarithm (ElGamal)', 'Signatures only; verifies 10-40x slower than RSA'],
            ['Diffie-Hellman (DH)', 'Grp 1(768), 2(1024), 5(1536), 14(2048), 15(3072), 16(4096)', 'Discrete logarithm; ECC grps 19/20/24', 'Key agreement ONLY — does NOT encrypt bulk data'],
            ['Direction: Confidentiality', 'Receiver’s PUBLIC key', 'Receiver’s PRIVATE key', 'Only receiver reads; sender identity unverified alone'],
            ['Direction: Authentication', 'Sender’s PRIVATE key', 'Sender’s PUBLIC key', 'Proves sender authorship; ZERO secrecy (anyone reads)']
          ]
        },
        code: {
          label: 'Worked Diffie-Hellman Example (p = 23, g = 5, a = 6, b = 15)',
          content: '# Public parameters (visible to everyone): p = 23, g = 5\n# Alice secret a = 6  ->  A = g^a mod p = 5^6 mod 23 = 15625 mod 23 = 8   (sends A = 8)\n# Bob   secret b = 15 ->  B = g^b mod p = 5^15 mod 23 = 19                 (sends B = 19)\n\n# Shared secret derivation (secret NEVER crosses the wire):\n# Alice computes: s = B^a mod p = 19^6  mod 23 = 2\n# Bob   computes: s = A^b mod p =  8^15 mod 23 = 2\n# Result: Shared secret s = 2 (attacker sees p=23, g=5, A=8, B=19 -> faces discrete log)'
        },
        trap: {
          en: 'Exam traps: (1) Diffie-Hellman is ASYMMETRIC, does NOT encrypt traffic itself, and does NOT provide non-repudiation. (2) Keep email secret for a colleague -> encrypt with YOUR COLLEAGUE’S PUBLIC KEY, never your own private key. (3) Asymmetric trusted threshold = >=2048 bits (<=1024 insufficient); symmetric min = 128 bits. (4) Protocols using asymmetric = IKE, SSL/TLS, SSH, PGP (not Telnet, SFTP, or AES). (5) Without authentication, DH is vulnerable to MitM.',
          ru: 'Ловушки: (1) Diffie-Hellman — АСИММЕТРИЧНЫЙ; сам по себе он НЕ шифрует трафик и не даёт неотказуемости. (2) Скрыть письмо для коллеги -> ПУБЛИЧНЫЙ ключ коллеги («colleague’s public key»), никогда не свой приватный. (3) Асимметрия >=2048 бит надёжно, <=1024 мало; симметрия >=128 бит. (4) Протоколы с асимметрией: IKE, SSL/TLS, SSH, PGP. (5) Без аутентификации DH уязвим к атаке MITM.'
        },
        hook: {
          en: 'Protocols = "I-S-S-P" (IKE, SSL, SSH, PGP). Direction: "Secrets with receiver’s key, Signatures with sender’s key." DH = mixing yellow paint with secret red/blue to get identical brown without mailing the secret paint.',
          ru: 'Протоколы — «I-S-S-P» (IKE, SSL, SSH, PGP). Порядок: «Секрет — ключом получателя, подпись — ключом отправителя». DH — смешивание красок: жёлтая + секретная даёт одинаковый коричневый у обоих без пересылки секрета.'
        }
      },
      {
        id: 'm18-4',
        num: '18.4',
        titleEn: 'Data Masking, Tokenization vs Anonymization & Steganography (LSB & Steganalysis)',
        titleRu: 'Маскирование данных, токенизация против анонимизации и стеганография (LSB и стегоанализ)',
        en: '<p><strong>Data Masking (M18.2.1–18.2.2):</strong> Replaces sensitive data with a non-sensitive version that <strong>looks and behaves like the original</strong> so non-production applications, developers, and testers can use realistic surrogate datasets without modifying database schemas or leaking real PII/financial records (also applied dynamically on risky queries). Cisco M18.2 defines three core masking techniques:</p>' +
          '<ul>' +
          '<li><strong>Substitution:</strong> replaces fields with authentic-looking fabricated values (e.g., real customer names replaced with realistic fake names), anonymizing individual records.</li>' +
          '<li><strong>Shuffling:</strong> randomly permutes real values <strong>from the same column</strong> across rows (ideal for preserving realistic salary/financial distributions in test databases without tying true values to specific individuals).</li>' +
          '<li><strong>Nulling out:</strong> replaces sensitive columns with <code>NULL</code>, <strong>completely preventing visibility</strong> of the data.</li>' +
          '</ul>' +
          '<p><strong>Masking vs. Tokenization vs. Anonymization vs. Encryption (L13):</strong> <em>Encryption</em> is mathematically reversible with a key. <em>Tokenization</em> swaps sensitive data (like a 16-digit PAN card number) with a non-sensitive format-preserving <strong>token</strong> backed by a secure lookup vault (used heavily in PCI DSS v4.0 so apps never touch real card numbers). <em>Masking</em> alters or obfuscates fields for non-production/display (usually irreversible). <em>Anonymization</em> permanently strips all direct and indirect identifiers so individuals can never be re-identified (exempting datasets from GDPR/RK 94-V personal-data scope).</p>' +
          '<p><strong>Steganography (M18.2.3–18.2.5):</strong> Hides secret data inside an ordinary carrier file (graphic image, audio, video, or text). Unlike cryptography—whose scrambled ciphertext immediately advertises "there is a secret here"—steganography hides the <strong>very existence of the message</strong> so it attracts no attention.</p>' +
          '<ul>' +
          '<li><strong>Components:</strong> <em>Embedded data</em> (secret message), <em>Cover-text / cover-image / cover-audio</em> (carrier <strong>before</strong> embedding), <em>Stego-text / stego-image / stego-audio</em> (carrier <strong>after</strong> embedding), and <em>Stego key</em> (controls embedding/extraction).</li>' +
          '<li><strong>LSB (Least Significant Bit) Insertion:</strong> In 24-bit RGB color, each pixel has 3 bytes (Red, Green, Blue). Replacing the final (least significant) bit of each color channel hides <strong>3 bits per pixel</strong>. For example, ASCII <code>T</code> (<code>01010100</code>, 8 bits) fits inside 3 pixels while flipping at most a few lowest bits—completely imperceptible to the human eye.</li>' +
          '<li><strong>Social Steganography:</strong> Hiding meaning "in plain sight" using pre-agreed rules, double meanings, or deliberate typos (e.g., "going to the cinema" means "going to the beach" to insiders, or bypassing censorship).</li>' +
          '<li><strong>Steganalysis:</strong> Detecting <strong>that</strong> hidden information exists—using disk utilities (scanning unused clusters), packet filters (anomalous headers), file signatures, statistical color/noise anomalies, or comparing the original cover file against the stego file.</li>' +
          '</ul>' +
          '<p><strong>Lab 18.2.4–5 (Steghide):</strong> Visually identical images before and after embedding; running <code>steghide info</code> reveals <code>encrypted: rijndael-128, cbc, compressed</code>—showing that <code>steghide</code> combines steganography with AES (Rijndael-128) encryption so even if discovered, extraction fails without the passphrase.</p>',
        ru: '<p><strong>Маскирование данных (Data Masking, M18.2.1–18.2.2):</strong> Заменяет чувствительные данные нечувствительной версией, которая <strong>выглядит и ведёт себя как оригинал</strong>, позволяя выдавать «суррогатные» базы для тестирования и аналитики без изменения структуры приложений (а также скрывать поля на лету при рискованном запросе). Три техники в курсе Cisco:</p>' +
          '<ul>' +
          '<li><strong>Substitution (Подстановка):</strong> заменяет данные правдоподобными вымышленными значениями («Айгерим Сапарова» &rarr; «Дана Ахметова»), анонимизируя записи.</li>' +
          '<li><strong>Shuffling (Перемешивание):</strong> берёт замену <strong>из той же колонки</strong> и перемешивает между строками — сохраняет реальное распределение финансовых данных (зарплат) в тестовой БД.</li>' +
          '<li><strong>Nulling out (Обнуление):</strong> записывает <code>NULL</code> — <strong>полностью скрывает данные</strong> от просмотра.</li>' +
          '</ul>' +
          '<p><strong>Маскирование vs Токенизация vs Анонимизация vs Шифрование (L13):</strong> <em>Шифрование</em> обратимо ключом. <em>Токенизация</em> заменяет критичное значение (номер карты) на случайный токен с сохранением формата, а соответствие хранится в защищённом хранилище (Token Vault, стандарт PCI DSS v4.0). <em>Маскирование</em> скрывает данные для тестов или вывода на экран (обычно необратимо). <em>Анонимизация</em> безвозвратно удаляет все прямые и косвенные идентификаторы, выводя набор из-под действия законов о ПДн.</p>' +
          '<p><strong>Стеганография (M18.2.3–18.2.5):</strong> Прячет секрет внутри обычного файла (картинки, аудио, видео). Если криптография привлекает внимание шифротекстом («здесь тайна!»), то стеганография скрывает <strong>само существование сообщения</strong>.</p>' +
          '<ul>' +
          '<li><strong>Компоненты:</strong> <em>Embedded data</em> (секрет), <em>Cover-image / cover-audio</em> (носитель <strong>до</strong> встраивания), <em>Stego-image / stego-audio</em> (носитель <strong>после</strong> встраивания), <em>Stego key</em> (ключ процесса).</li>' +
          '<li><strong>Метод LSB (Least Significant Bit):</strong> в 24-битном RGB-изображении пиксель состоит из 3 байт (красный, зелёный, синий). Изменение последнего (младшего) бита каждого канала позволяет спрятать <strong>3 бита на пиксель</strong>. Буква <code>T</code> (<code>01010100</code>) помещается в трёх пикселях, меняя всего пару младших бит — глаз разницы не видит.</li>' +
          '<li><strong>Социальная стеганография:</strong> сокрытие смысла «на виду» с помощью заранее оговорённых фраз или намеренных опечаток («идём в кино» означает «идём на пляж», обход цензуры).</li>' +
          '<li><strong>Стегоанализ (Steganalysis):</strong> обнаружение <strong>самого факта</strong> наличия скрытых данных: дисковые утилиты (неиспользуемые кластеры), фильтры пакетов, сигнатуры, сравнение оригинала и stego-файла.</li>' +
          '</ul>' +
          '<p><strong>Лабораторная 18.2.4–5 (Steghide):</strong> картинки до и после выглядят одинаково; <code>steghide info</code> показывает <code>encrypted: rijndael-128, cbc, compressed</code> — утилита сразу шифрует вложение алгоритмом AES (Rijndael-128), поэтому без парольной фразы ничего не извлечь.</p>',
        table: {
          captionEn: 'Data Protection Transformations & Steganography Concepts',
          captionRu: 'Методы преобразования данных и понятия стеганографии',
          headersEn: ['Technique / Term', 'Mechanism', 'Reversible?', 'Primary Use / Exam Keyword'],
          headersRu: ['Метод / Понятие', 'Механизм', 'Обратимо?', 'Назначение / Ключевое слово'],
          rows: [
            ['Masking: Substitution', 'Replace with realistic fake values', 'No (surrogate)', 'Non-production DBs, testing anonymization'],
            ['Masking: Shuffling', 'Swap values within the SAME column', 'No', 'Financial / salary test data distribution'],
            ['Masking: Nulling out', 'Replace field with NULL', 'No', '"Completely prevents visibility"'],
            ['Tokenization', 'Format-preserving token mapped in vault', 'Yes (by vault only)', 'PCI DSS card numbers (PAN)'],
            ['Anonymization', 'Irreversible removal of all identifiers', 'Never', 'Analytics & GDPR / RK 94-V exemption'],
            ['Steganography (LSB)', '3 bits/pixel in 24-bit RGB cover -> stego', 'Yes (with stego key)', 'Hides EXISTENCE of message in image/audio/video'],
            ['Social Steganography', 'Agreed code phrases / deliberate typos', 'Yes (by insiders)', 'Says one thing publicly, means another to insiders'],
            ['Steganalysis', 'Cluster scan, headers, cover-vs-stego diff', 'Detection only', 'Discover THAT hidden information exists']
          ]
        },
        code: {
          label: 'Steghide Embedding, Inspection & Extraction (Lab 18.2.4–5)',
          content: '# Embed (-cf = cover file before hiding, -ef = embedded secret file)\nsteghide embed -cf keyboard.jpg -ef secret.odt\n\n# Inspect stego file (reveals rijndael-128 / AES encryption + compression)\nsteghide info keyboard.jpg\n\n# Extract (-sf = stego file after hiding; requires passphrase)\nsteghide extract -sf keyboard.jpg'
        },
        trap: {
          en: 'Exam traps: (1) Cryptography hides MEANING; Steganography hides EXISTENCE; Obfuscation makes a message confusing. (2) Cover = before embedding; Stego = after embedding. (3) Data masking: "same column" = Shuffling; "completely prevents visibility" = Nulling out; "non-production environment before analysis" = Data masking. (4) Discovering hidden data exists = Steganalysis. (5) Steghide embed uses -cf + -ef; extract uses -sf.',
          ru: 'Ловушки: (1) Криптография скрывает СМЫСЛ, стеганография — СУЩЕСТВОВАНИЕ, обфускация делает текст запутанным. (2) Cover — до встраивания, stego — после. (3) «Из той же колонки» = shuffling; «полностью скрывает» = nulling out; «не-production среда перед анализом» = data masking. (4) Обнаружить факт скрытых данных = steganalysis. (5) Steghide: встраивание -cf + -ef, извлечение -sf.'
        },
        hook: {
          en: 'Masking: Substitution = stunt double, Shuffling = shuffle the deck, Nulling out = cut the scene. Crypto = letter in a safe (everyone sees the safe); Stego = letter baked inside a cake. Steghide flags: Cover, Embed, Stego.',
          ru: 'Маскирование: Substitution — дублёр, Shuffling — перетасовать колоду, Nulling out — вырезать сцену. Криптография — письмо в сейфе; стеганография — письмо внутри торта. Флаги Steghide: Cover, Embed, Stego.'
        }
      },
      {
        id: 'm18-5',
        num: '18.5',
        titleEn: 'Cryptographic Hashing, Collisions (Flame/SHAttered), Forensics Fixity, HMAC & Salting',
        titleRu: 'Криптографическое хеширование, коллизии (Flame/SHAttered), Fixity, HMAC и соль',
        en: '<p><strong>Cryptographic Hash Functions (M18.3.2–18.3.4):</strong> A hash <code>h = H(x)</code> is a mathematical <strong>one-way function</strong> (like grinding coffee beans—easy to grind, impossible to reconstruct beans). It has five mandatory properties: (1) <strong>any-length input</strong>, (2) <strong>fixed-length output</strong> (called <em>hash</em>, <em>message digest</em>, or <em>digital fingerprint</em>), (3) <strong>easy/fast to compute</strong>, (4) <strong>one-way/irreversible</strong>, and (5) <strong>collision-free</strong> (different inputs never collide; exhibits the <strong>Avalanche Effect</strong>, where changing 1 character—<code>Hi Grandma</code> to <code>Hi Grandpa</code>—flips ~50% of output bits).</p>' +
          '<p><strong>Hash Algorithms &amp; Practical Collision Attacks (L08 &amp; M18.3.4):</strong></p>' +
          '<ul>' +
          '<li><strong>MD5 (128-bit / 32 hex chars, Ron Rivest):</strong> <em>legacy</em>—proven broken by chosen-prefix collisions, notably used by the <strong>Flame malware (2012)</strong> to forge a Microsoft Terminal Server Licensing certificate. Use only for non-adversarial checksums if no alternative exists.</li>' +
          '<li><strong>SHA-1 (160-bit / 40 hex chars, NSA 1995):</strong> <em>legacy</em>—slightly slower than MD5, broken practically in 2017 by Google/CWI’s <strong>SHAttered</strong> attack producing two distinct PDF files with an identical SHA-1 digest.</li>' +
          '<li><strong>SHA-2 (224, 256, 384, 512 bits, NSA):</strong> current industry standard (<code>SHA-256</code> = 64 hex chars, <code>SHA-512</code> = 128 hex chars).</li>' +
          '<li><strong>SHA-3 (224, 256, 384, 512 bits, NIST Keccak):</strong> newest next-generation hash standard—strongest general-purpose hash function in the Cisco curriculum.</li>' +
          '</ul>' +
          '<p><strong>File Verification, Forensics Fixity &amp; Chain of Custody (M18.4.1–18.4.2, L07):</strong> Admins verify Cisco IOS images via <code>verify /md5 flash:...</code> against the portal’s published digest (a 72 MB IOS binary still produces a 128-bit MD5). In digital forensics (and L07 <em>Live RAM vs. Static disk acquisition</em>), hashing original media and a bit-for-bit clone and confirming an identical digest establishes <strong>fixity</strong>—proving the forensic copy is bit-identical and unaltered during acquisition. In the <em>@Apollo Needs Help</em> scenario, a tampered file "looks fine" visually, but its mismatched SHA-512 exposes Mallory’s modification. Note from Lab 18.4.10: <code>sha256sum</code> and <code>openssl sha256</code> yield identical hashes, and a matching hash proves zero transmission errors—<em>not</em> who published the file (that requires a GPG/digital signature).</p>' +
          '<p><strong>HMAC (Keyed-Hash Message Authentication Code, M18.3.5):</strong> A plain hash only catches accidental corruption because an attacker in a <strong>man-in-the-middle (MitM)</strong> position can intercept "$100 to Alex", change it to "$1000 to Jeremy", recompute the hash, and attach the new digest. <strong>HMAC</strong> mixes a <strong>shared secret key</strong> with the message before hashing (used in SSL/TLS, IPsec, SSH, and Cisco <strong>OSPF routing update authentication</strong>). Only peers holding the secret key can verify or produce the HMAC, providing <strong>integrity + origin authentication</strong> (though <em>no confidentiality</em> and <em>no non-repudiation</em>).</p>' +
          '<p><strong>Password Hashing, Cracking Attacks, Salting &amp; Slow KDFs (M18.4.3–18.4.10, L08, L11):</strong> Systems never store plaintext passwords—only hashes, comparing <code>H(entered)</code> against <code>H(stored)</code> at login. Attackers target hashes with <strong>Dictionary attacks</strong> (precomputed common-password lists), <strong>Brute-force attacks</strong> (every character combination up to a length), <strong>Lookup tables</strong> (hundreds of fast searches/sec), <strong>Reverse lookup tables</strong> (mapping a leaked hash to every user sharing that password), and <strong>Rainbow tables</strong> (compressing table storage by trading slower lookup speed). Because unsalted hashes allow identical passwords to share identical hashes (as in the 2012 LinkedIn unsalted SHA-1 breach), defenders apply <strong>Salting</strong>:</p>' +
          '<ul>' +
          '<li>Generate a unique, long random string per password using a <strong>CSPRNG</strong> (cryptographically secure PRNG), never reuse it, match salt length to hash output length, prepend it before server-side hashing, and store the <strong>non-secret salt</strong> alongside the hash.</li>' +
          '<li>Defeats dictionary, lookup, reverse lookup, and rainbow tables (though not phishing or social engineering).</li>' +
          '<li><strong>Key Stretching &amp; Memory-Hard KDFs (L08, L11):</strong> Slow password hashes—<strong><code>Argon2</code></strong>, <strong><code>bcrypt</code></strong>, <strong><code>scrypt</code></strong>, and <code>PBKDF2</code>—intentionally consume CPU/RAM so GPU/ASIC cracking rigs (benchmarked in <strong>Hive Systems 2025</strong> password tables) become prohibitively slow, complemented by <strong>NIST SP 800-63B-4</strong> (&ge;15 chars single-factor).</li>' +
          '</ul>',
        ru: '<p><strong>Криптографические хеш-функции (M18.3.2–18.3.4):</strong> Хеш <code>h = H(x)</code> — это математическая <strong>односторонняя функция</strong> (как кофемолка: смолоть зёрна легко, собрать их обратно невозможно). Пять обязательных свойств: (1) <strong>вход любой длины</strong>, (2) <strong>выход фиксированной длины</strong> (<em>hash, message digest, digital fingerprint</em>), (3) <strong>легко вычисляется</strong>, (4) <strong>односторонняя и необратимая</strong>, (5) <strong>устойчива к коллизиям</strong> (разные входы дают разные хеши; <strong>лавинный эффект</strong> — замена <code>Hi Grandma</code> на <code>Hi Grandpa</code> меняет ~50% бит выхода).</p>' +
          '<p><strong>Алгоритмы хеширования и реальные коллизии (L08 и M18.3.4):</strong></p>' +
          '<ul>' +
          '<li><strong>MD5 (128 бит / 32 hex-символа, Рон Ривест):</strong> <em>устаревший (legacy)</em> — взломан коллизиями; вирус <strong>Flame (2012)</strong> использовал коллизию MD5 для подделки сертификата Microsoft. Годится лишь для проверки случайных сбоев.</li>' +
          '<li><strong>SHA-1 (160 бит / 40 hex-символов, АНБ 1995):</strong> <em>устаревший</em> — в 2017 году в атаке <strong>SHAttered</strong> получили два разных PDF-файла с одинаковым хешем SHA-1.</li>' +
          '<li><strong>SHA-2 (224, 256, 384, 512 бит, АНБ):</strong> действующий стандарт (<code>SHA-256</code> = 64 hex-символа, <code>SHA-512</code> = 128 hex-символов).</li>' +
          '<li><strong>SHA-3 (224, 256, 384, 512 бит, NIST Keccak):</strong> новейший стандарт нового поколения — самая надёжная хеш-функция в курсе Cisco.</li>' +
          '</ul>' +
          '<p><strong>Проверка файлов, Fixity в форензике и цепочка хранения (M18.4.1–18.4.2, L07):</strong> Администратор сверяет образ Cisco IOS командой <code>verify /md5 flash:...</code> с хешем на портале Cisco (образ 72 МБ даёт всё те же 128 бит MD5). В цифровой криминалистике (и в L07 при снятии <em>Live RAM</em> и <em>Static</em> побитовых копий) совпадение хеша оригинала и копии доказывает <strong>fixity</strong> — неизменность и идентичность улики. В кейсе <em>@Apollo Needs Help</em> файл «выглядит нормально», но несовпадение SHA-512 разоблачает подмену. Важно (Lab 18.4.10): <code>sha256sum</code> и <code>openssl sha256</code> дают одинаковый результат, а совпадение хеша доказывает отсутствие ошибок передачи, но <em>не</em> подлинность издателя (для этого нужна цифровая подпись).</p>' +
          '<p><strong>HMAC (Keyed-Hash Message Authentication Code, M18.3.5):</strong> Обычный хеш ловит только случайные сбои: при атаке <strong>MITM</strong> злоумышленник меняет «$100 Алексу» на «$1000 Джереми», пересчитывает хеш и прикладывает новый. <strong>HMAC</strong> добавляет к данным <strong>общий секретный ключ</strong> до вычисления хеша (применяется в SSL/TLS, IPsec, SSH и аутентификации маршрутов <strong>OSPF</strong>). Без ключа пересчитать дайджест невозможно — это даёт <strong>целостность + аутентификацию источника</strong> (но <em>без конфиденциальности</em> и <em>без неотказуемости</em>).</p>' +
          '<p><strong>Хеширование паролей, атаки, соль и медленные KDF (M18.4.3–18.4.10, L08, L11):</strong> Системы хранят только хеши и при входе сверяют <code>H(ввод)</code> с <code>H(база)</code>. Атаки на хеши: <strong>Dictionary</strong> (словарь популярных паролей), <strong>Brute-force</strong> (перебор всех комбинаций до заданной длины), <strong>Lookup tables</strong> (готовые таблицы словаря), <strong>Reverse lookup tables</strong> (поиск всех пользователей с одинаковым хешем из утечки) и <strong>Rainbow tables</strong> (меньше по объёму, но медленнее в поиске). Чтобы одинаковые пароли не давали одинаковые хеши (как при утечке LinkedIn 2012 с SHA-1 без соли), используют <strong>соль (Salting)</strong>:</p>' +
          '<ul>' +
          '<li>Соль генерируется криптостойким генератором <strong>CSPRNG</strong>, уникальна для каждого пароля, никогда не повторяется, имеет длину выхода хеш-функции, добавляется на сервере и <strong>не является секретом</strong> (хранится рядом с хешем).</li>' +
          '<li>Соль ломает dictionary, lookup, reverse lookup и rainbow tables (но не фишинг и социнженерию).</li>' +
          '<li><strong>Key Stretching и медленные KDF (L08, L11):</strong> алгоритмы <strong><code>Argon2</code></strong>, <strong><code>bcrypt</code></strong>, <strong><code>scrypt</code></strong> и <code>PBKDF2</code> намеренно замедляют расчёт и нагружают память, обесценивая перебор на GPU (таблицы <strong>Hive Systems 2025</strong>), в паре с правилом <strong>NIST SP 800-63B-4</strong> (&ge;15 символов для однофакторного пароля).</li>' +
          '</ul>',
        table: {
          captionEn: 'Hashes, HMAC & Password Cracking vs. Defenses',
          captionRu: 'Хеш-функции, HMAC и атаки на пароли против методов защиты',
          headersEn: ['Algorithm / Attack / Defense', 'Size / Mechanism', 'Status / Defeated By', 'Critical Exam Detail'],
          headersRu: ['Алгоритм / Атака / Защита', 'Размер / Механизм', 'Статус / Чем побеждается', 'Критическая деталь экзамена'],
          rows: [
            ['MD5', '128 bits (32 hex)', 'Legacy — Flame (2012) collision', 'Ron Rivest; never for adversarial integrity'],
            ['SHA-1', '160 bits (40 hex)', 'Legacy — SHAttered (2017) collision', 'NSA 1995; slightly slower than MD5'],
            ['SHA-2 (256/384/512)', '224–512 bits', 'Recommended standard', 'SHA-256 = 64 hex chars; SHA-512 = 128 hex chars'],
            ['SHA-3', '224–512 bits', 'Newest NIST next-gen standard', 'Most secure hash function in Cisco CYU'],
            ['HMAC', 'Hash(message + secret key)', 'Integrity + Origin Auth; stops MITM', 'No confidentiality; no non-repudiation'],
            ['Dictionary / Lookup / Rainbow', 'Precomputed hashes; Rainbow = smaller/slower', 'Defeated by Salting (CSPRNG)', 'Reverse lookup finds all users sharing one hash'],
            ['Brute-force + GPU cracking', 'All combinations (Hive Systems 2025)', 'Long passwords (>=15 ch) + Argon2/bcrypt', 'Key stretching slows billion-hash/sec hardware']
          ]
        },
        code: {
          label: 'Cisco IOS Verify, Linux File Hashing & Salting Workflow (M18.4)',
          content: '# 1. Verify Cisco IOS binary integrity against Cisco portal digest\nR1# verify /md5 flash:c1900-universalk9-mz.SPA.154-3.M2.bin\n\n# 2. Linux file hashing (both commands produce identical SHA-256 output)\nsha256sum sample.img\nopenssl sha256 letter_to_grandma.txt\n\n# 3. Secure Password Storage Workflow:\n# Register: salt = CSPRNG() -> hash = Argon2/SHA-256(salt + password) -> store (salt, hash)\n# Login:    fetch (salt, hash) -> check Argon2/SHA-256(salt + input) == hash'
        },
        trap: {
          en: 'Exam traps: (1) Input of a hash = ANY length; Output = FIXED length (never swap!). (2) A plain hash protects only against ACCIDENTAL changes; HMAC adds a secret key for origin authentication. (3) "Bit set identical to original" = fixity; "directory" and "two-way" are fake distractors in CYU 18.4.6. (4) Salt is NOT secret, generated by CSPRNG, unique per user, stored with hash. (5) Matching file hash proves NO transmission errors, NOT the publisher.',
          ru: 'Ловушки: (1) Вход хеша — ЛЮБОЙ длины, выход — ФИКСИРОВАННОЙ. (2) Обычный хеш защищает лишь от СЛУЧАЙНЫХ изменений; против подмены нужен HMAC с ключом. (3) «Набор битов, идентичный оригиналу» = fixity; «directory» и «two-way» — подставные варианты. (4) Соль НЕ секретна, создаётся через CSPRNG и уникальна для каждого пароля. (5) Совпавший хеш доказывает отсутствие ошибок передачи, но НЕ издателя.'
        },
        hook: {
          en: 'Hash = coffee grinder (any handful -> one fixed cup, never un-grinds). Plain hash = wax seal anyone can re-stamp; HMAC = seal with a secret stamp (transparent envelope). Salt = every cook’s unique spice making pre-cooked rainbow flavor books useless.',
          ru: 'Хеш — кофемолка (любая горсть даёт одну порцию, назад никак). Обычный хеш — пломба без штампа; HMAC — пломба с секретным штампом, но в прозрачном конверте. Соль — своя приправа у каждого повара: готовые таблицы вкусов не работают.'
        }
      },
      {
        id: 'm18-6',
        num: '18.6',
        titleEn: 'Digital Signatures, Code Signing, Sony PS3 PRNG k-Reuse & Kazakhstan EDS (NCC RK)',
        titleRu: 'Цифровые подписи, Code Signing, сбой Sony PS3 (k-reuse) и ЭЦП РК (НУЦ РК)',
        en: '<p><strong>Digital Signatures (M18.5.1, M18.5.3):</strong> A mathematical asymmetric mechanism providing <strong>authenticity, integrity, and non-repudiation</strong>—serving as legally binding proof that an exchange occurred. Signing workflow (Bob &rarr; Alice): (1) Bob hashes the document, (2) Bob encrypts the hash using <strong>Bob’s private key</strong>, and (3) sends document + signature. Verification workflow: (1) Alice retrieves <strong>Bob’s public key</strong> (from his certificate), (2) decrypts the signature to recover Bob’s hash, (3) independently hashes the received document, and (4) compares—if identical, the document is authentic and unaltered. A digital signature has four defining properties: <strong>Authentic</strong> (cannot be forged), <strong>Unalterable</strong> (cannot be modified post-signing), <strong>Not reusable</strong> (tied to one document’s hash, cannot be moved to another), and <strong>Non-repudiated</strong>.</p>' +
          '<p><strong>Standards &amp; Algorithms:</strong> NIST Digital Signature Standard (DSS) approves <strong>DSA</strong> (original standard), <strong>RSA</strong> (widely used), and <strong>ECDSA</strong> (compact signatures, low bandwidth/CPU). In the 1990s, RSA Security Inc. published 15 <strong>PKCS</strong> specifications (1 withdrawn), widely adopted by IETF and PKIX. In Lab 18.5.4, OpenSSL signs <code>contract.txt</code>; changing even one name (<code>Mr. Jester</code> &rarr; <code>Mr. Viper</code>) triggers <code>Verification Failure</code>—even if an attacker re-signs with their own private key, verification against the true sender’s public key fails.</p>' +
          '<p><strong>Code Signing (M18.5.2):</strong> Software publishers wrap executables in a signed envelope so users verify publisher authenticity and binary integrity before installation (mandatory under <strong>FIPS 140-3</strong> for internet-downloadable software). In Cisco’s <code>signed.exe</code> example: signer is <code>CISCO SYSTEMS, INC.</code>, digest <code>sha256</code>, status "This digital signature is OK", countersigned by <code>Entrust Time Stamping Authority</code> (so signatures remain valid after cert expiry), chained to <code>DigiCert &rarr; DigiCert EV Code Signing CA (SHA2)</code>. An invalid certificate can prevent execution (or trigger "driver not approved" warnings). Crucially, code signing proves publisher identity and post-release integrity—it does <em>not</em> guarantee bug-free or virus-free code.</p>' +
          '<p><strong>Cryptographic Implementation Failure — Sony PS3 ECDSA <code>k</code>-Reuse (2010, L09):</strong> ECDSA requires a fresh, unpredictable random nonce <code>k</code> for every signature. Sony’s PlayStation 3 firmware signing code used a <strong>constant static <code>k</code></strong>. In 2010, researchers (<em>fail0verflow</em>) took two signed PS3 binaries, solved a simple system of two linear equations, and algebraically recovered Sony’s master private ECDSA signing key—allowing anyone to sign arbitrary code as Sony.</p>' +
          '<p><strong>Kazakhstan Electronic Digital Signature — EDS / ЭЦП НУЦ РК (L08 &amp; L11):</strong> In Kazakhstan, PKI and legally binding digital signatures are operated by the <strong>National Certification Center of the Republic of Kazakhstan (NCC RK / НУЦ РК)</strong> under the Law "On Electronic Document and Electronic Digital Signature". An EDS issued by NCC RK holds full legal equivalence to a handwritten signature and separates keys into an <strong>authentication key</strong> (login to <code>egov.kz</code>, eGov Mobile QR, EDS+SMS) and a <strong>signing key</strong> (legally binding documents and transactions).</p>',
        ru: '<p><strong>Цифровая подпись (M18.5.1, M18.5.3):</strong> Асимметричный математический метод, обеспечивающий <strong>аутентичность, целостность и неотказуемость</strong> и служащий юридическим доказательством сделки. Подписание (Боб &rarr; Алиса): Боб вычисляет хеш документа и шифрует его <strong>приватным ключом Боба</strong>. Проверка: Алиса берёт <strong>публичный ключ Боба</strong> (из сертификата), расшифровывает подпись, сама хеширует документ и сравнивает значения — совпадение доказывает подлинность и неизменность. Четыре свойства подписи: <strong>Authentic</strong> (подлинная, нельзя подделать), <strong>Unalterable</strong> (неизменная после подписания), <strong>Not reusable</strong> (непереносимая на другой документ), <strong>Non-repudiated</strong> (неотказная).</p>' +
          '<p><strong>Алгоритмы и стандарты:</strong> одобренные NIST (DSS) алгоритмы — <strong>DSA</strong>, <strong>RSA</strong> и <strong>ECDSA</strong> (компактные подписи, малый трафик). В 1990-х RSA Security Inc. выпустила 15 стандартов <strong>PKCS</strong> (1 отозван), признанных IETF и PKIX. В лабораторной 18.5.4 OpenSSL подписывает <code>contract.txt</code>; замена одного слова (<code>Mr. Jester</code> &rarr; <code>Mr. Viper</code>) даёт <code>Verification Failure</code>, даже если злоумышленник переподпишет файл своим ключом.</p>' +
          '<p><strong>Подпись кода (Code Signing, M18.5.2):</strong> Исполняемые файлы распространяются в подписанном «конверте»; стандарт <strong>FIPS 140-3</strong> требует подписывать и проверять ПО, загружаемое из интернета. Пример курса (Cisco <code>signed.exe</code>): подписант <code>CISCO SYSTEMS, INC.</code>, хеш <code>sha256</code>, метка времени <code>Entrust Time Stamping Authority</code>, цепочка <code>DigiCert &rarr; DigiCert EV Code Signing CA</code>. Неподписанный драйвер ОС помечает как «not approved». Важно: code signing доказывает подлинность издателя и неизменность после выпуска, но <em>не</em> гарантирует отсутствие ошибок или вирусов.</p>' +
          '<p><strong>Провал реализации — утечка ключа Sony PS3 (2010, L09):</strong> В алгоритме ECDSA для каждой подписи обязателен новый непредсказуемый случайный параметр <code>k</code> (nonce). Sony в прошивке PlayStation 3 использовала <strong>постоянное фиксированное число <code>k</code></strong>. В 2010 году исследователи (<em>fail0verflow</em>) по двум разным подписанным файлам решили простую систему уравнений и вычислили приватный ключ Sony целиком.</p>' +
          '<p><strong>ЭЦП Казахстана — НУЦ РК (NCC RK, L08 и L11):</strong> В Республике Казахстан инфраструктуру ЭЦП обеспечивает <strong>Национальный удостоверяющий центр РК (НУЦ РК)</strong>. По законодательству РК квалифицированная ЭЦП приравнена к собственноручной подписи и лежит в основе портала <code>egov.kz</code> (вход по QR eGov Mobile, ЭЦП+SMS и биометрии), разделяя ключи на ключ аутентификации и ключ подписания документов.</p>',
        table: {
          captionEn: 'Digital Signatures, Code Signing, HMAC & National EDS',
          captionRu: 'Цифровые подписи, Code Signing, HMAC и ЭЦП НУЦ РК',
          headersEn: ['Concept / Case', 'Algorithm / Key Used', 'Security Properties', 'Key Failure / Exam Nuance'],
          headersRu: ['Понятие / Кейс', 'Алгоритм / Ключ', 'Свойства безопасности', 'Провал / Нюанс экзамена'],
          rows: [
            ['Digital Signature', 'DSA, RSA, ECDSA (sender private key)', 'Authentic, Unalterable, Not reusable, Non-repudiated', 'Verify with sender PUBLIC key; no confidentiality'],
            ['HMAC vs Signature', 'Shared key vs Private key', 'HMAC = Integrity + Auth; Signature adds Non-repudiation', 'HMAC cannot prove which of the 2 peers created it'],
            ['Code Signing', 'EV Code Signing cert + Timestamp CA', 'Publisher authenticity + integrity (FIPS 140-3)', 'Does NOT promise bug-free or virus-free code'],
            ['Sony PS3 (2010)', 'ECDSA with static PRNG nonce k', 'Static k leaked root private signing key', 'PRNG failure broke hardware code-signing trust'],
            ['Kazakhstan EDS', 'NCC RK (НУЦ РК) X.509 certs', 'Legal parity with handwritten signature', 'Separate AUTH and SIGN keys on egov.kz']
          ]
        },
        code: {
          label: 'OpenSSL RSA Key Generation, Signing & Verification (Lab 18.5.4)',
          content: '# 1. Generate RSA private key and derive matching public key\nopenssl genpkey -algorithm RSA -out private_key.pem\nopenssl pkey -in private_key.pem -pubout -out public_key.pem\n\n# 2. Sign contract.txt using SHA-256 + sender private key\nopenssl dgst -sha256 -sign private_key.pem -out signature contract.txt\n\n# 3. Verify using sender public key -> "Verified OK"\n#    (Edit "Mr. Jester" -> "Mr. Viper" -> "Verification Failure")\nopenssl dgst -sha256 -verify public_key.pem -signature signature contract.txt'
        },
        trap: {
          en: 'Exam traps: (1) Sign with SENDER’S PRIVATE key, verify with SENDER’S PUBLIC key. (2) NIST DSS algorithms = DSA, RSA, ECDSA (SHA and MD5 are hashes). (3) Code signing verifies integrity of downloaded executables, NOT zero bugs/malware. (4) Certificate = identity passport; Signature = document autograph. (5) Legacy NetDef MCQ note: one published key for "three services of a signature" includes "provides data encryption" because the hash is encrypted—follow the course key if that exact phrasing appears.',
          ru: 'Ловушки: (1) Подписывают ПРИВАТНЫМ ключом отправителя, проверяют ПУБЛИЧНЫМ отправителя. (2) Алгоритмы NIST DSS = DSA, RSA, ECDSA (SHA и MD5 — хеши). (3) Code signing не гарантирует «без ошибок и вирусов». (4) Сертификат — паспорт, подпись — автограф. (5) В одном старом ключе теста NetDef в вопросе о функциях подписи выбрано «provides data encryption» (так как шифруется сам хеш).'
        },
        hook: {
          en: 'Signature = "hash locked with my private key." Four properties = A-U-N-N (Authentic, Unalterable, Not reusable, Non-repudiated). Certificate = Passport; Signature = Autograph. Sony PS3 = reusing the same secret random k exposed the master signing key.',
          ru: 'Подпись — «хеш, запертый моим приватным ключом». 4 свойства: Настоящая, Неизменная, Непереносимая, Неотказная. Сертификат — паспорт, подпись — автограф. Sony PS3 — повторное число k выдало приватный ключ.'
        }
      },
      {
        id: 'm18-7',
        num: '18.7',
        titleEn: 'PKI, X.509 v3, Classes 0–5, Topologies, CRL/OCSP Stapling, CT, Ballot SC-081 & KZ NatSec Cert',
        titleRu: 'PKI, X.509 v3, классы 0–5, топологии, CRL/OCSP Stapling, CT, Ballot SC-081 и Нацсертификат РК',
        en: '<p><strong>Why PKI Exists (M18.6.1–18.6.2):</strong> A raw public key does not reveal who owns it. Just as a bank trusts your driver’s license because it trusts the issuing government, <strong>PKI (Public Key Infrastructure)</strong> provides <strong>scalable trust</strong> through a trusted third party—a <strong>Certificate Authority (CA)</strong> (commercial CAs like DigiCert, Sectigo, GlobalSign, GoDaddy, or free non-profit <strong>Let’s Encrypt</strong>). Core PKI elements: the <strong>PKI certificate</strong>, local <strong>certificate store</strong> (on your computer, holding issued certs + private keys), <strong>CA</strong> (verifies identity and signs certs with its private key), <strong>certificate database</strong> (at the CA, tracking all approved certs), and <strong>Registration Authority (RA)</strong> (a subordinate CA handling enrollment for specific tasks).</p>' +
          '<p><strong>Certificate Classes 0–5 (M18.6.3):</strong> Higher class = stricter identity vetting = <strong>greater trust</strong>: <strong>Class 0</strong> (testing, no checks), <strong>Class 1</strong> (individuals, email reply verification), <strong>Class 2</strong> (organizations requiring proof of identity), <strong>Class 3</strong> (servers &amp; software signing; independent verification, in-person with &ge;2 official IDs), <strong>Class 4</strong> (online B2B transactions), and <strong>Class 5</strong> (private organizations or government security &mdash; <strong>most trusted</strong>). Root CA public keys are preinstalled in browsers/OS (Windows <em>Trusted Root Certification Authorities</em>).</p>' +
          '<p><strong>PKI Trust Topologies (M18.6.4):</strong> <strong>Single-root</strong> (one root CA issues all certs; simplest, but poor scaling and single point of failure), <strong>Cross-certified</strong> (peer-to-peer CAs certify each other; redundant, no SPOF), and <strong>Hierarchical</strong> (root CA certifies <em>subordinate CAs</em> for departments/domains; scalable and manageable for large enterprises, though signing chains are longer). Large networks use <strong>cross-certified</strong>, <strong>hierarchical</strong>, or a hybrid.</p>' +
          '<p><strong>X.509 v3 Fields &amp; Applications (M18.6.5, M18.7.2):</strong> Standard certificate format (policy framework = <strong>RFC 2527</strong>) containing Subject, <strong>Subject Public Key</strong> (never private!), Issuer, Serial Number, Validity (<strong><code>not before</code></strong> and <strong><code>not after</code></strong>), Signature Algorithm + CA Signature, and v3 Extensions (SAN, Key Usage). X.509 v3 applications: <strong>SSL/TLS</strong> (most common), <strong>IPsec</strong> (IKE RSA auth), <strong>S/MIME</strong> (email), and <strong>EAP-TLS</strong> (802.1x switch port auth via ACS). <strong>LDAP and X.500</strong> are directory query protocols—<em>not</em> X.509 v3 applications.</p>' +
          '<p><strong>Enrollment, Revocation &amp; OCSP Stapling (M18.6.6):</strong> Only a root CA issues a globally trusted <em>self-signed certificate</em>. Enrollment fetches CA certs <em>in-band</em> and confirms fingerprints <em>out-of-band (OOB / POTS telephone)</em>. Compromised or unneeded certs are revoked via: (1) <strong>CRL</strong> (list of revoked serial numbers polled periodically), (2) <strong>OCSP</strong> (live real-time query to OCSP responder), or modern (3) <strong>OCSP Stapling</strong> (the web server fetches a timestamped, CA-signed OCSP status and "staples" it directly into the TLS handshake—eliminating client latency and OCSP privacy leaks).</p>' +
          '<p><strong>Modern PKI Hardening &amp; Real-World Cases (L08, L09 &amp; Lab 18.6.8):</strong></p>' +
          '<ul>' +
          '<li><strong>DigiNotar (2011) &amp; Certificate Transparency (CT):</strong> Compromise of Dutch CA DigiNotar allowed attackers to issue rogue <code>*.google.com</code> certificates used for MitM. The industry responded with <strong>Certificate Transparency (CT)</strong>—public, cryptographically verifiable append-only logs requiring every public TLS cert to be logged so domain owners spot unauthorized issuance immediately.</li>' +
          '<li><strong>CA/Browser Forum Ballot SC-081 (L08):</strong> Progressively slashes maximum TLS certificate validity from <strong>398 days &rarr; 200 days (2026) &rarr; 100 days (2027) &rarr; 47 days by 2029</strong>, forcing automated ACME renewal (e.g., Let’s Encrypt).</li>' +
          '<li><strong>Corporate HTTPS Proxy &amp; Kazakhstan National Security Certificate (2019–2020, L08, Lab 18.6.8):</strong> An HTTPS proxy (or state root CA like the 2019–2020 KZ National Security Certificate initiative) does <em>not</em> break TLS math—it requires installing a custom root CA into the device’s trusted store so the proxy can dynamically re-sign site certificates, inspect plaintext, and re-encrypt. This exposes interception via differing leaf <strong>fingerprints</strong> (thumbprints) in <code>openssl x509 -fingerprint</code> (chain depth 2 Root &rarr; 1 Intermediate &rarr; 0 Leaf).</li>' +
          '</ul>',
        ru: '<p><strong>Зачем нужна PKI (M18.6.1–18.6.2):</strong> Сам по себе публичный ключ не говорит, кому он принадлежит. Подобно водительским правам (банк доверяет правам, потому что доверяет государству), <strong>PKI</strong> строит <strong>масштабируемое доверие</strong> через доверенную третью сторону — <strong>центр сертификации (CA)</strong> (коммерческие DigiCert, Sectigo, GlobalSign, GoDaddy или бесплатный некоммерческий <strong>Let’s Encrypt</strong>). Элементы PKI: <strong>сертификат</strong>, локальное <strong>хранилище (certificate store)</strong> на ПК пользователя (сертификаты + приватные ключи), <strong>CA</strong> (проверяет личность и подписывает своим приватным ключом), <strong>база данных сертификатов</strong> у CA и подчинённый <strong>Registration Authority (RA)</strong>.</p>' +
          '<p><strong>Классы сертификатов 0–5 (M18.6.3):</strong> Чем выше номер класса, тем строже проверка и <strong>больше доверие</strong>: <strong>Class 0</strong> (тестирование, без проверок), <strong>Class 1</strong> (физлица, проверка email), <strong>Class 2</strong> (организации с подтверждением личности), <strong>Class 3</strong> (серверы и подпись ПО; личная явка минимум с двумя документами), <strong>Class 4</strong> (B2B онлайн-сделки), <strong>Class 5</strong> (частные организации и госбезопасность &mdash; <strong>самый доверенный</strong>). Корневые ключи CA предустановлены в браузерах и ОС (в Windows — <em>Trusted Root Certification Authorities</em>).</p>' +
          '<p><strong>Топологии доверия (M18.6.4):</strong> <strong>Single-root</strong> (один root CA на всех — простота, но плохая масштабируемость и единая точка отказа), <strong>Cross-certified</strong> (peer-to-peer: CA сертифицируют друг друга — резервирование), <strong>Hierarchical</strong> (root CA + подчинённые <em>subordinate CA</em> по подразделениям/доменам — масштабируемо, но сложнее проследить цепочку). В крупных сетях используют cross-certified, hierarchical или гибрид.</p>' +
          '<p><strong>X.509 v3 и применения (M18.6.5, M18.7.2):</strong> Формат сертификата X.509 v3 (рамка политик — <strong>RFC 2527</strong>) содержит Subject, <strong>Subject Public Key</strong> (никогда не приватный!), Issuer, Serial Number, срок действия (<strong><code>not before</code></strong> и <strong><code>not after</code></strong>), алгоритм и подпись CA, расширения v3 (SAN, Key Usage). Применения X.509 v3: <strong>SSL/TLS</strong>, <strong>IPsec</strong> (RSA в IKE), <strong>S/MIME</strong> и <strong>EAP-TLS</strong> (802.1x через ACS). <strong>LDAP и X.500</strong> — протоколы запроса к каталогу, а <em>не</em> приложения X.509.</p>' +
          '<p><strong>Выпуск, отзыв и OCSP Stapling (M18.6.6):</strong> Признаваемый другими <em>self-signed</em> сертификат выдаёт только root CA. Загрузка сертификата CA идёт <em>in-band</em>, а проверка отпечатка — <em>out-of-band (OOB / по телефону POTS)</em>. Отзыв при компрометации ключа: (1) <strong>CRL</strong> (периодически скачиваемый список серийных номеров), (2) <strong>OCSP</strong> (онлайн-запрос статуса) и современный (3) <strong>OCSP Stapling</strong> (веб-сервер сам прикрепляет подписанный CA свежий ответ OCSP прямо в TLS-рукопожатие, убирая задержку и утечку приватности к OCSP-серверу).</p>' +
          '<p><strong>Эволюция безопасности PKI и реальные кейсы (L08, L09 и Lab 18.6.8):</strong></p>' +
          '<ul>' +
          '<li><strong>DigiNotar (2011) и Certificate Transparency (CT):</strong> взлом нидерландского CA DigiNotar позволил выпустить поддельные сертификаты <code>*.google.com</code>. Ответом стала система публичных журналов <strong>Certificate Transparency (CT)</strong> — любой выпущенный публичный TLS-сертификат обязан попадать в открытый лог, чтобы владелец домена сразу заметил подделку.</li>' +
          '<li><strong>CA/Browser Forum Ballot SC-081 (L08):</strong> поэтапное сокращение максимального срока действия TLS-сертификатов: <strong>398 &rarr; 200 (2026) &rarr; 100 (2027) &rarr; 47 дней к 2029 году</strong>, что делает обязательной автоматизацию (ACME / Let’s Encrypt).</li>' +
          '<li><strong>Корпоративный HTTPS-прокси и Национальный сертификат безопасности РК (2019–2020, L08, Lab 18.6.8):</strong> прокси перехватывает TLS только если его корневой CA добавлен в доверенное хранилище устройства. Прокси подменяет сертификат сайта своим, что меняет <strong>fingerprint</strong> (отпечаток) при проверке через <code>openssl x509 -fingerprint</code> (цепочка: depth 2 Root &rarr; depth 1 Intermediate &rarr; depth 0 Leaf).</li>' +
          '</ul>',
        table: {
          captionEn: 'PKI Classes, Topologies, Revocation & Modern Standards',
          captionRu: 'Классы сертификатов, топологии PKI, отзыв и современные стандарты',
          headersEn: ['PKI Dimension', 'Options / Levels', 'Key Characteristic'],
          headersRu: ['Аспект PKI', 'Варианты / Уровни', 'Ключевая характеристика'],
          rows: [
            ['Classes 0–5', '0 Test · 1 Email · 2 Org · 3 Servers/SW · 4 B2B · 5 Gov/Sec', 'Higher class = stricter vetting; Class 5 is MOST trusted'],
            ['Topologies', 'Single-root · Cross-certified (P2P) · Hierarchical (Sub-CA)', 'Large networks use Cross-certified, Hierarchical, or Hybrid'],
            ['X.509 v3 Apps', 'SSL/TLS, IPsec, S/MIME, EAP-TLS (802.1x)', 'LDAP & X.500 are directory protocols, NOT X.509 apps'],
            ['Certificate Errors', 'Validity date range & Signature validation error', 'Exact fields: "not before" & "not after"; missing root CA'],
            ['Revocation', 'CRL (polled list) vs OCSP (live query) vs OCSP Stapling', 'POTS & OOB belong to enrollment, NOT revocation'],
            ['DigiNotar & CT', '2011 rogue *.google.com -> Certificate Transparency logs', 'Append-only public logs expose rogue CA issuance'],
            ['Ballot SC-081', '398 -> 200 -> 100 -> 47 days max TLS lifetime by 2029', 'Forces automated ACME renewal (Let’s Encrypt)']
          ]
        },
        code: {
          label: 'Inspecting TLS Certificate Chain & Fingerprint for MITM / Proxy Detection (Lab 18.6.8)',
          content: '# Fetch full certificate chain from cisco.com:443 (depth 2 Root -> 1 Intermediate -> 0 Leaf)\necho -n | openssl s_client -connect cisco.com:443 | sed -ne \'/-BEGIN CERTIFICATE-/,/-END CERTIFICATE-/p\' > ./cisco.pem\n\n# Extract SHA-1 / SHA-256 fingerprint (thumbprint); mismatch vs reference indicates HTTPS proxy/MITM\nopenssl x509 -noout -in cisco.pem -fingerprint -sha1\nopenssl x509 -noout -in cisco.pem -fingerprint -sha256'
        },
        trap: {
          en: 'Exam traps: (1) Most trusted cert class = Class 5 (Class 0 = test, Class 1 = email, Class 4 = B2B). (2) LDAP is NOT an X.509 v3 application. (3) Revocation = CRL and OCSP (POTS and OOB are enrollment). (4) Validity fields = "not before" and "not after" (NOT "before"/"after"). (5) Free non-profit CA = Let’s Encrypt. (6) Certificate store = local PC; Certificate database = at the CA.',
          ru: 'Ловушки: (1) Самый доверенный класс = Class 5 (0 = тесты, 1 = email, 4 = B2B). (2) LDAP — НЕ приложение X.509 v3. (3) Отзыв = CRL и OCSP (POTS и OOB — это enrollment). (4) Поля срока — строго «not before» и «not after». (5) Бесплатный некоммерческий CA = Let’s Encrypt. (6) Store — локально на ПК; database — у CA.'
        },
        hook: {
          en: 'CA = Passport Office; Store = wallet at home; Database = government archive; CRL = daily stolen-car list; OCSP = phoning police live; OCSP Stapling = carrying a fresh notarized status slip with you. Classes: 0 guest, 1 email, 3-4 ID in person, 5 gov clearance.',
          ru: 'CA — паспортный стол; store — ваш кошелёк; database — архив; CRL — ежедневный чёрный список; OCSP — онлайн-звонок в ГАИ; OCSP Stapling — свежая справка сразу при себе. Классы: 0 гость, 1 почта, 3-4 лично с документами, 5 госдопуск.'
        }
      },
      {
        id: 'm18-8',
        num: '18.8',
        titleEn: 'Advanced & Post-Quantum Crypto: Hotel Principle, Double Ratchet, Homomorphic, PQC (FIPS 203–205) & QKD',
        titleRu: 'Продвинутая и постквантовая криптография: принцип отеля, Double Ratchet, PQC (FIPS 203–205) и QKD',
        en: '<p><strong>Key Lifecycle &amp; the Hotel Principle (L09 &amp; L13):</strong> Every cryptographic key follows a <strong>5-Stage Key Lifecycle</strong>: <strong>Create &rarr; Store &rarr; Change (Rotate) &rarr; Revoke &rarr; Destroy</strong>. Enterprise KMS/HSM architectures apply the <strong>Hotel Principle</strong>: keep a high-value <strong>Master Key (KEK)</strong> locked inside an HSM and issue scoped, short-lived <strong>Working Keys (DEKs)</strong> via <em>envelope encryption</em> (just as hotel reception issues room cards valid only for room 304 until checkout, never handing out the master key). Compromising a single master signing key is catastrophic—illustrated by the <strong>Microsoft Signing Key Breach (2023)</strong>, where Storm-0558 stole an MSA consumer signing key from a crash dump and forged authentication tokens across enterprise cloud mail.</p>' +
          '<p><strong>Forward Secrecy, Double Ratchet &amp; E2EE vs. Salt Typhoon (L08 &amp; L09):</strong></p>' +
          '<ul>' +
          '<li><strong>Forward Secrecy (FS):</strong> Using ephemeral per-session keys (ECDHE in TLS 1.3), compromising a server’s long-term identity key tomorrow cannot decrypt sessions recorded yesterday.</li>' +
          '<li><strong>Double Ratchet + PQXDH:</strong> Messengers like Signal and WhatsApp combine a Diffie-Hellman ratchet with a symmetric KDF ratchet so <strong>every single message</strong> gets a unique encryption key (delivering both Forward Secrecy and Post-Compromise Security; Signal’s <strong>PQXDH</strong> adds post-quantum key agreement).</li>' +
          '<li><strong>E2EE vs. Server-Side Encryption:</strong> Server-side encryption still allows telecoms/providers or attackers breaching provider infrastructure—such as the <strong>Salt Typhoon (2024)</strong> compromise of US telecom networks—to access cleartext or call records, whereas true <strong>End-to-End Encryption (E2EE)</strong> keeps keys solely on user endpoints.</li>' +
          '</ul>' +
          '<p><strong>Privacy-Preserving &amp; Distributed Crypto (L09):</strong> <strong>Homomorphic Encryption (HE)</strong> enables mathematical computation directly on ciphertext without decrypting it—deployed in <strong>Apple iOS 18 Live Caller ID Lookup</strong> to check numbers against a spam database without revealing who called to Apple. <strong>Threshold Secret Sharing</strong> (e.g., Shamir <em>k-of-n</em>, such as <strong>3-of-5</strong>) splits a master secret into <em>n</em> shares so any <em>k</em> custodians reconstruct it, while <em>k &minus; 1</em> shares leak zero information.</p>' +
          '<p><strong>Cipher Suites, Monitoring Impacts &amp; Cisco SSL Appliance (M18.7.2–18.7.3):</strong> A TLS <strong>cipher suite</strong> modularly bundles four algorithms—<strong>MAC, encryption, key exchange, and authentication</strong> (never "authorization"). Because >90% of web traffic and modern malware C&amp;C hide inside TLS, analysts monitor encrypted traffic by: separating SSL from non-SSL, validating certs via CRL/OCSP, enabling HTTPS URL filtering, placing IPS behind site-to-site VPN termination, or deploying a <strong>Cisco SSL Appliance</strong> to decrypt SSL and feed cleartext to the IPS.</p>' +
          '<p><strong>The Quantum Threat, NIST PQC (FIPS 203–205) &amp; QKD (L08 &amp; L09):</strong></p>' +
          '<ul>' +
          '<li><strong>Quantum Threat:</strong> A fault-tolerant Cryptographically Relevant Quantum Computer (CRQC) running <strong>Shor’s algorithm</strong> breaks RSA, DH, and ECC exponentially faster—<strong>Gidney (2025)</strong> lowered the estimate to factor RSA-2048 to <strong>under 1 million noisy physical qubits</strong>. Adversaries already run <strong>Harvest Now, Decrypt Later (HNDL)</strong> campaigns storing ciphertext today to decrypt tomorrow. Meanwhile, <strong>Grover’s algorithm</strong> only halves symmetric bit security (AES-128 &rarr; 64-bit; <strong>AES-256 &rarr; 128-bit safe</strong>).</li>' +
          '<li><strong>Post-Quantum Cryptography (PQC):</strong> Runs on <em>classical</em> computers and resists quantum attacks. In Aug 2024, NIST standardized: <strong>FIPS 203 (<code>ML-KEM</code> / Kyber)</strong> for key encapsulation, <strong>FIPS 204 (<code>ML-DSA</code> / Dilithium)</strong> for primary lattice digital signatures, and <strong>FIPS 205 (<code>SLH-DSA</code> / SPHINCS+)</strong> for stateless hash-based backup signatures. Under <strong>NIST IR 8547</strong>, RSA/ECC/DH are <strong>deprecated after 2030</strong> and <strong>disallowed after 2035</strong>.</li>' +
          '<li><strong>Quantum Key Distribution (QKD):</strong> Uses quantum physics (photon polarization and the no-cloning theorem) on optical links so any eavesdropper alters the quantum state and is immediately detected—delivering symmetric keys physically, complementing PQC software protocols.</li>' +
          '</ul>',
        ru: '<p><strong>Жизненный цикл ключей и «принцип отеля» (L09 и L13):</strong> Каждый ключ проходит <strong>5 этапов жизненного цикла</strong>: <strong>Создание &rarr; Хранение &rarr; Смена (ротация) &rarr; Отзыв &rarr; Уничтожение</strong>. В KMS/HSM действует <strong>«принцип отеля»</strong>: главный <strong>мастер-ключ (KEK)</strong> заперт в HSM, а для операций выдаются узкие короткоживущие <strong>рабочие ключи (DEK)</strong> (конвертное шифрование — как гостевая карточка только в номер 304 до выезда). Утечка мастер-ключа катастрофична: в инциденте <strong>Microsoft Signing Key Breach (2023)</strong> группа Storm-0558 украла ключ подписи из дампа памяти и подделывала токены доступа к облачной почте.</p>' +
          '<p><strong>Forward Secrecy, Double Ratchet и E2EE против Salt Typhoon (L08 и L09):</strong></p>' +
          '<ul>' +
          '<li><strong>Forward Secrecy (Прямая секретность):</strong> эфемерные ключи (EC)DHE на каждую сессию в TLS 1.3 — даже кража долгосрочного ключа сервера в будущем не раскроет старый перехваченный трафик.</li>' +
          '<li><strong>Double Ratchet + PQXDH:</strong> в Signal и WhatsApp сочетаются DH-храповик и симметричный KDF-храповик — <strong>каждое сообщение</strong> шифруется новым ключом (Forward Secrecy + восстановление после компрометации; <strong>PQXDH</strong> добавляет постквантовый обмен).</li>' +
          '<li><strong>E2EE против серверного шифрования:</strong> при серверном шифровании взлом провайдера или оператора связи (как кампания <strong>Salt Typhoon 2024</strong> против телеком-сетей США) открывает доступ к данным, тогда как при <strong>сквозном шифровании (E2EE)</strong> ключи есть только у отправителя и получателя.</li>' +
          '</ul>' +
          '<p><strong>Приватные вычисления и разделение секрета (L09):</strong> <strong>Гомоморфное шифрование (HE)</strong> позволяет вычислять прямо над шифротекстом без расшифровки (пример: проверка спам-звонков в <strong>Apple iOS 18</strong> без раскрытия номера серверу Apple). <strong>Пороговое разделение секрета</strong> (например, <strong>3-из-5</strong>) делит секрет на <em>n</em> долей: любые <em>k</em> долей восстанавливают его, а <em>k &minus; 1</em> не дают никакой информации.</p>' +
          '<p><strong>Cipher Suite и мониторинг SSL (M18.7.2–18.7.3):</strong> <strong>Cipher suite</strong> объединяет 4 компонента: <strong>MAC, encryption, key exchange, authentication</strong> (НЕ «authorization»). Так как вредоносы прячут C&amp;C в TLS, защитники ставят IPS за шлюзом site-to-site VPN, проверяют CRL/OCSP и внедряют <strong>Cisco SSL Appliance</strong> для расшифровки и инспекции трафика.</p>' +
          '<p><strong>Квантовая угроза, стандарты NIST PQC (FIPS 203–205) и QKD (L08 и L09):</strong></p>' +
          '<ul>' +
          '<li><strong>Квантовая угроза:</strong> квантовый компьютер с <strong>алгоритмом Шора</strong> ломает RSA, DH и ECC — работа <strong>Gidney (2025)</strong> снизила порог для RSA-2048 до <strong>менее 1 млн шумных физических кубитов</strong>. Атакующие уже ведут сбор <strong>Harvest Now, Decrypt Later (HNDL)</strong> — перехватывают шифрованный трафик сейчас, чтобы расшифровать позже. <strong>Алгоритм Гровера</strong> лишь делит битность симметрии пополам (AES-128 &rarr; 64 бита, а <strong>AES-256</strong> сохраняет 128-битную стойкость).</li>' +
          '<li><strong>Постквантовая криптография (PQC):</strong> алгоритмы для <em>обычных</em> компьютеров, устойчивые к квантовому взлому. Стандарты NIST (авг. 2024): <strong>FIPS 203 (<code>ML-KEM</code> / Kyber)</strong> — инкапсуляция/обмен ключей, <strong>FIPS 204 (<code>ML-DSA</code> / Dilithium)</strong> — решёточная ЭЦП, <strong>FIPS 205 (<code>SLH-DSA</code> / SPHINCS+)</strong> — резервная хеш-подпись. По <strong>NIST IR 8547</strong> классические RSA/ECC/DH <strong>устаревают (deprecated) после 2030 года</strong> и <strong>запрещаются (disallowed) после 2035 года</strong>.</li>' +
          '<li><strong>Квантовое распределение ключей (QKD):</strong> использует физику фотонов (поляризацию и теорему о запрете клонирования) в оптоволокне — любой перехватчик меняет состояние и немедленно обнаруживается.</li>' +
          '</ul>',
        table: {
          captionEn: 'Post-Quantum Standards, Key Lifecycle & Advanced Mechanisms',
          captionRu: 'Постквантовые стандарты, жизненный цикл ключей и продвинутые механизмы',
          headersEn: ['Standard / Mechanism', 'Technical Basis', 'Role / Migration Deadline'],
          headersRu: ['Стандарт / Механизм', 'Техническая основа', 'Роль / Сроки перехода'],
          rows: [
            ['FIPS 203 (ML-KEM)', 'Module-Lattice (Kyber)', 'Replaces RSA/ECDH key exchange on classical CPUs'],
            ['FIPS 204 (ML-DSA)', 'Module-Lattice (Dilithium)', 'Primary replacement for RSA/ECDSA signatures'],
            ['FIPS 205 (SLH-DSA)', 'Stateless Hash-Based (SPHINCS+)', 'Conservative backup signature standard'],
            ['NIST IR 8547', 'Migration roadmap', 'RSA, ECC, DH deprecated 2030 -> disallowed 2035'],
            ['Gidney (2025) & Grover', 'Shor (<1M noisy qubits) / Grover (sqrt)', 'RSA-2048 vulnerable; upgrade AES-128 -> AES-256'],
            ['QKD', 'Photon quantum state physics', 'Physical fiber key distribution + eavesdrop detection'],
            ['Hotel Principle & 5-Stage', 'Master KEK + Working DEK; Create..Destroy', 'Limits blast radius (lesson of MS 2023 breach)'],
            ['Double Ratchet + PQXDH', 'DH + KDF ratchet per message', 'Signal/WhatsApp E2EE (beating Salt Typhoon risk)'],
            ['Homomorphic & 3-of-5', 'Compute on ciphertext / Shamir shares', 'iOS 18 private caller ID / distributed root recovery']
          ]
        },
        trap: {
          en: 'Exam traps: (1) Cipher suite = MAC, encryption, key exchange, authentication ("authorization algorithm" is NOT a component). (2) Effective SSL monitoring = Cisco SSL Appliance (not Syslog or ASA). (3) PQC runs on CLASSICAL computers; QKD uses quantum photon physics. (4) Forward Secrecy rotates keys per SESSION (TLS 1.3); Double Ratchet rotates keys per MESSAGE. (5) NIST IR 8547: 2030 deprecated, 2035 disallowed.',
          ru: 'Ловушки: (1) В cipher suite входят MAC, encryption, key exchange, authentication («authorization algorithm» — лишнее). (2) Мониторинг SSL = Cisco SSL Appliance. (3) PQC работает на ОБЫЧНЫХ компьютерах, а QKD — на квантовой физике фотонов. (4) Forward Secrecy меняет ключи на СЕССИЮ, Double Ratchet — на СООБЩЕНИЕ. (5) NIST IR 8547: 2030 — устаревает, 2035 — запрещается.'
        },
        hook: {
          en: 'KEM = Key Exchange (203); DSA = Signatures (204, 205). Clocks: 2030 deprecated, 2035 disallowed. Hotel = master key vs room card. Double Ratchet = new lock after every sentence. Homomorphic = solving a puzzle inside a locked glovebox.',
          ru: 'KEM — обмен ключами (203); DSA — подписи (204, 205). Даты: 2030 устаревает, 2035 запрещён. Отель — мастер-ключ и карточка гостя. Double Ratchet — смена замка после каждого предложения. Гомоморфное — вычисления внутри закрытого бокса.'
        }
      },
      {
        id: 'm18-9',
        num: '18.9',
        titleEn: '@Apollo End-to-End Case Study & Teacher Oral Defense Q&As',
        titleRu: 'Сквозной кейс «Один день в @Apollo» и устные вопросы преподавателя',
        en: '<p><strong>A Complete Day of Cryptography at @Apollo (Oral Exam Storytelling Template):</strong></p>' +
          '<ul>' +
          '<li><strong>08:30 — Login (18.4.3 + 18.4.7):</strong> Aigerim logs in; the server never stores passwords—only a CSPRNG salt and SHA-256/Argon2 hash, salting and hashing her input to compare.</li>' +
          '<li><strong>09:00–09:01 — Banking &amp; HTTPS (18.6 + 18.7.2):</strong> Her browser verifies the bank’s X.509 certificate (trusted CA, valid <code>not before</code>/<code>not after</code>, not revoked via OCSP), uses ECDHE/DH key agreement, encrypts bulk traffic with AES-GCM, and verifies each packet with MAC per the cipher suite.</li>' +
          '<li><strong>10:00 — Branch VPN (18.1.7 + 18.3.5):</strong> Site-to-site IPsec uses IKE + DH (Group 14+) to create shared secrets, AES for confidentiality, and HMAC-SHA-2 for integrity and origin authentication.</li>' +
          '<li><strong>11:00–13:00 — Signing &amp; Verification (18.5.2–3, 18.4.1):</strong> The director signs a PDF contract with his private key (non-repudiation); an admin validates a router IOS update via <code>verify /md5</code> (better SHA-2); Windows verifies software installation via code signing.</li>' +
          '<li><strong>14:00–15:00 — Masking &amp; Forensics (18.2.1, 18.4.1):</strong> Developers receive a masked test database (substitution names, shuffled salaries, nulled card numbers); an incident examiner clones a suspect USB drive and confirms identical hashes for <strong>fixity</strong>.</li>' +
          '<li><strong>16:00–17:00 — SSL Inspection &amp; Compromise (18.7.3, 18.6.6):</strong> A <strong>Cisco SSL Appliance</strong> decrypts TLS for the IPS to catch C&amp;C traffic; when a web server private key leaks, IT immediately revokes the certificate (CRL/OCSP), generates a new key pair, and reissues.</li>' +
          '</ul>' +
          '<p><strong>High-Frequency Teacher Oral Defense Q&amp;As (Exam M18):</strong></p>' +
          '<ul>' +
          '<li><strong>Q: Why use symmetric encryption for bulk data and asymmetric only for keys/signatures?</strong><br>A: Asymmetric math is hundreds of times slower. Symmetric AES is fast but suffers from the <code>n(n-1)/2</code> key distribution problem. Hybrid protocols use asymmetric (DH/RSA/ECC) to establish a session key and symmetric AES to encrypt gigabytes of data.</li>' +
          '<li><strong>Q: How does a digital signature differ from HMAC and from a digital certificate?</strong><br>A: Both signature and HMAC give integrity and authentication, but HMAC uses a <em>shared</em> secret key (either side could compute it—no non-repudiation), whereas a signature uses the sender’s <em>private</em> key (proving non-repudiation). A certificate is the "passport" binding a public key to an identity via a CA; a signature is the "autograph" on a specific document.</li>' +
          '<li><strong>Q: Why doesn’t a salt need to be secret, and does a matching downloaded file hash prove the publisher?</strong><br>A: Salt works through <em>uniqueness</em>, not secrecy—every user gets a unique CSPRNG salt, rendering precomputed rainbow/lookup tables useless. A matching file hash proves only zero transmission errors (not publisher identity); if an attacker alters both the file and the webpage hash, they still match—you need a digital signature (GPG/code signing) to prove the publisher.</li>' +
          '</ul>',
        ru: '<p><strong>Сквозной рассказ для устного экзамена — «Один день в @Apollo»:</strong></p>' +
          '<ul>' +
          '<li><strong>08:30 — Вход (18.4.3 + 18.4.7):</strong> Айгерим вводит пароль. Сервер хранит не пароль, а соль от CSPRNG и хеш (SHA-256 / Argon2), добавляет соль к введённому паролю, хеширует и сравнивает.</li>' +
          '<li><strong>09:00–09:01 — Банк и HTTPS (18.6 + 18.7.2):</strong> Браузер проверяет X.509 сертификат (доверенный CA, даты <code>not before</code>/<code>not after</code>, статус OCSP), вырабатывает общий ключ через ECDHE/DH, шифрует трафик AES-GCM и проверяет целостность через MAC по выбранному cipher suite.</li>' +
          '<li><strong>10:00 — VPN в филиал (18.1.7 + 18.3.5):</strong> Site-to-site IPsec с помощью IKE и DH (группа 14+) получает общий секрет, шифрует трафик AES, а целостность и источник проверяет через HMAC-SHA-2.</li>' +
          '<li><strong>11:00–13:00 — Подписи и проверка ПО (18.5.2–3, 18.4.1):</strong> Директор подписывает договор своим приватным ключом (неотказуемость); админ проверяет образ роутера командой <code>verify /md5</code>; при установке ПО Windows проверяет code signing.</li>' +
          '<li><strong>14:00–15:00 — Маскирование и форензика (18.2.1, 18.4.1):</strong> Тестировщики получают базу после data masking (имена — substitution, зарплаты — shuffling, карты — nulling out); криминалист снимает побитовую копию флешки и доказывает <strong>fixity</strong> совпадением хешей.</li>' +
          '<li><strong>16:00–17:00 — Мониторинг SSL и утечка ключа (18.7.3, 18.6.6):</strong> <strong>Cisco SSL Appliance</strong> расшифровывает TLS для IPS; при утечке приватного ключа сервера сертификат отзывают через CRL/OCSP, генерируют новую пару ключей и перевыпускают сертификат.</li>' +
          '</ul>' +
          '<p><strong>Главные устные вопросы преподавателя (защита M18):</strong></p>' +
          '<ul>' +
          '<li><strong>В: Почему данные шифруют симметрично, а асимметрией передают только ключи и подписи?</strong><br>О: Асимметрия в сотни раз медленнее из-за тяжёлой математики. Симметрия быстрая, но требует <code>n(n-1)/2</code> ключей. Поэтому комбинируют: асимметрией безопасно получают общий ключ, а гигабайты трафика шифруют AES.</li>' +
          '<li><strong>В: Чем цифровая подпись отличается от HMAC и от цифрового сертификата?</strong><br>О: В HMAC ключ общий, поэтому дайджест могла создать любая из двух сторон — неотказуемости нет; подпись создаётся уникальным приватным ключом отправителя, давая неотказуемость. Сертификат — это «паспорт» (чей публичный ключ), а подпись — «автограф» на конкретном документе.</li>' +
          '<li><strong>В: Почему соль не секретна, и доказывает ли совпавший хеш файла подлинность издателя?</strong><br>О: Соль защищает уникальностью, а не тайной — она делает готовые rainbow-таблицы бесполезными. Совпавший хеш файла доказывает лишь отсутствие ошибок при скачивании (злоумышленник мог подменить и файл, и хеш на сайте); издателя доказывает цифровая подпись.</li>' +
          '</ul>',
        table: {
          captionEn: 'M18 Oral Defense Quick Keyword → Answer Cheat-Sheet',
          captionRu: 'Шпаргалка устной защиты M18: Ключевое слово → Точный ответ',
          headersEn: ['Prompt / Scenario Keyword', 'Exact Answer', 'Why / Rule'],
          headersRu: ['Ключевое слово / Сценарий', 'Точный ответ', 'Почему / Правило'],
          rows: [
            ['Bulk data / VPN traffic', 'Symmetric encryption (AES >=128 bits)', 'Fast; 1 pre-shared key'],
            ['Key agreement without sending key', 'Diffie-Hellman (Asymmetric)', 'Discrete log; Group 14+ (2048b)'],
            ['Confidentiality for colleague email', 'Colleague’s PUBLIC key', 'Only colleague’s private key decrypts'],
            ['Sign / Verify document', 'Sender PRIVATE / Sender PUBLIC', 'Authenticity, integrity, non-repudiation'],
            ['Keyed hash preventing MITM', 'HMAC', 'Integrity + origin authentication (no secrecy)'],
            ['Same password -> same hash fix', 'Salting (via CSPRNG, not secret)', 'Defeats lookup, reverse lookup, rainbow tables'],
            ['Bit-for-bit forensic clone matches', 'Fixity', 'Proves evidence unchanged'],
            ['Most trusted cert / Revocation', 'Class 5 / CRL and OCSP', 'X.509 v3 ("not before" / "not after")'],
            ['NOT X.509 app / NOT cipher suite', 'LDAP / Authorization algorithm', 'LDAP is directory query; suite = MAC+enc+kex+auth'],
            ['Effective SSL traffic monitoring', 'Cisco SSL Appliance', 'Decrypts TLS and passes to IPS']
          ]
        },
        hook: {
          en: 'Speak in 40-60 seconds using "What -> How -> Example -> Why/Weakness" (Chai, Coffee, Pie, Marshmallow).',
          ru: 'Отвечай за 40-60 секунд по формуле «Что -> Как -> Пример -> Зачем/Слабость» («Чай, Кофе, Пирог, Зефир»).'
        }
      }
    ],
    quiz: [
      {
        qEn: 'How many pairwise symmetric keys are required for 100 users, and why are hybrid protocols like TLS 1.3 used instead of pure asymmetric encryption?',
        qRu: 'Сколько попарных симметричных ключей нужно для 100 пользователей и почему протоколы вроде TLS 1.3 используют гибридную схему вместо чисто асимметричного шифрования?',
        aEn: 'Using n(n-1)/2, 100 users require 100 * 99 / 2 = 4,950 keys. Pure asymmetric encryption is hundreds of times slower due to heavy math, so hybrid protocols use asymmetric algorithms (ECDHE/RSA) to authenticate and agree on a session key, then fast symmetric AEAD ciphers (AES-GCM or ChaCha20-Poly1305) for bulk data.',
        aRu: 'По формуле n(n-1)/2 для 100 пользователей нужно 100 * 99 / 2 = 4 950 ключей. Чистая асимметрия в сотни раз медленнее, поэтому гибридные протоколы согласуют сессионный ключ асимметрично (ECDHE/RSA), а основной трафик шифруют быстрым симметричным AEAD-шифром (AES-GCM или ChaCha20-Poly1305).'
      },
      {
        qEn: 'Which key is used to encrypt an email so only your colleague can read it, and which keys are used to create and verify a digital signature?',
        qRu: 'Каким ключом зашифровать письмо, чтобы его прочёл только коллега, и какими ключами создаётся и проверяется цифровая подпись?',
        aEn: 'For confidentiality, encrypt with the colleague’s (receiver’s) public key so only their private key decrypts. To sign, encrypt the document hash with the sender’s private key; to verify, decrypt with the sender’s public key.',
        aRu: 'Для конфиденциальности шифруют публичным ключом коллеги (получателя) — расшифрует только его приватный ключ. Подпись создаётся шифрованием хеша приватным ключом отправителя, а проверяется публичным ключом отправителя.'
      },
      {
        qEn: 'Contrast ECB mode vs. CBC vs. AES-GCM (AEAD), and explain why OpenSSL "-a" is not encryption.',
        qRu: 'Сравните режимы ECB, CBC и AES-GCM (AEAD) и объясните, почему флаг «-a» в OpenSSL не является шифрованием.',
        aEn: 'ECB encrypts blocks independently, leaking visual patterns (ECB penguin bitmap). CBC chains blocks via XOR with an IV, providing confidentiality only (needs separate HMAC). AES-GCM is an AEAD mode providing confidentiality, integrity, and authenticity simultaneously. In OpenSSL, "-a" simply Base64-encodes output for text transport.',
        aRu: 'ECB шифрует блоки независимо и раскрывает структуру данных (утечка «пингвина ECB»). CBC сцепляет блоки с помощью IV, но даёт только конфиденциальность (нужен отдельный HMAC). AES-GCM — режим AEAD, дающий конфиденциальность и целостность сразу. Флаг «-a» в OpenSSL лишь кодирует вывод в Base64.'
      },
      {
        qEn: 'How do data masking (substitution, shuffling, nulling out), tokenization, and steganography (LSB & steganalysis) differ?',
        qRu: 'Чем отличаются маскирование данных (substitution, shuffling, nulling out), токенизация и стеганография (LSB и стегоанализ)?',
        aEn: 'Data masking replaces sensitive test data via realistic fakes (substitution), same-column swaps (shuffling), or NULL (nulling out). Tokenization swaps sensitive data for a vault-backed token (reversible by vault, e.g., PCI DSS). Steganography hides the very existence of a message inside cover media (e.g., 3 bits/RGB pixel via LSB); steganalysis detects that hidden data exists.',
        aRu: 'Маскирование заменяет данные в тестах правдоподобными значениями (substitution), перестановкой внутри колонки (shuffling) или NULL (nulling out). Токенизация заменяет данные токеном через защищённое хранилище (обратимо хранилищем, PCI DSS). Стеганография прячет сам факт существования сообщения в носителе (LSB — 3 бита на пиксель RGB); стегоанализ выявляет наличие скрытых данных.'
      },
      {
        qEn: 'Why are MD5 and SHA-1 deprecated, what does "fixity" prove in forensics, and why does HMAC defeat MitM when a plain hash does not?',
        qRu: 'Почему MD5 и SHA-1 устарели, что доказывает термин «fixity» в форензике и почему HMAC защищает от MITM в отличие от обычного хеша?',
        aEn: 'MD5 (128b, Flame 2012) and SHA-1 (160b, SHAttered 2017) have practical collision attacks; use SHA-2 or SHA-3. Fixity means a bit-for-bit clone matches the original media’s hash, proving zero alteration. Plain hashes can be recomputed by any MitM attacker, whereas HMAC incorporates a shared secret key so only authorized peers can compute a valid digest.',
        aRu: 'Для MD5 (128 бит, Flame 2012) и SHA-1 (160 бит, SHAttered 2017) доказаны практические коллизии — следует применять SHA-2 или SHA-3. Fixity означает совпадение хеша побитовой копии и оригинала в криминалистике. Обычный хеш перехватчик может пересчитать после подмены текста, а в HMAC включён общий секретный ключ, обеспечивающий целостность и аутентификацию источника.'
      },
      {
        qEn: 'How does salting defeat lookup and rainbow tables, why is a salt not secret, and what extra protection do Argon2/bcrypt provide?',
        qRu: 'Как соль (salting) обезвреживает lookup и rainbow tables, почему соль не секретна и что дополнительно дают Argon2/bcrypt?',
        aEn: 'A unique CSPRNG salt prepended to each password ensures identical passwords produce different hashes, invalidating precomputed lookup, reverse lookup, and rainbow tables; it relies on uniqueness rather than secrecy. Slow memory-hard KDFs (Argon2, bcrypt, scrypt) add key stretching to defeat high-speed GPU/ASIC brute-force attacks (Hive Systems 2025).',
        aRu: 'Уникальная соль от CSPRNG для каждого пароля гарантирует разные хеши даже при одинаковых паролях, делая готовые таблицы (lookup, reverse lookup, rainbow) бесполезными; её защита строится на уникальности, а не тайне. Медленные функции с нагрузкой на память (Argon2, bcrypt, scrypt) добавляют key stretching против перебора на GPU/ASIC (Hive Systems 2025).'
      },
      {
        qEn: 'What happened in the Sony PS3 (2010) and DigiNotar (2011) incidents, and how do Certificate Transparency and Ballot SC-081 harden PKI?',
        qRu: 'Что произошло в инцидентах Sony PS3 (2010) и DigiNotar (2011) и как Certificate Transparency и Ballot SC-081 усиливают PKI?',
        aEn: 'Sony reused a static random k in ECDSA, enabling hackers to extract Sony’s root private signing key. DigiNotar was breached to issue rogue *.google.com certificates, spurring public append-only Certificate Transparency (CT) logs. CA/Browser Forum Ballot SC-081 shrinks maximum TLS certificate lifetimes from 398 -> 200 -> 100 -> 47 days by 2029, mandating automation.',
        aRu: 'Sony использовала статическое число k в ECDSA, позволив вычислить приватный ключ подписи. Взлом CA DigiNotar привёл к выпуску поддельных сертификатов *.google.com, что ускорило внедрение открытых журналов Certificate Transparency (CT). Ballot SC-081 сокращает максимальный срок TLS-сертификатов с 398 -> 200 -> 100 -> 47 дней к 2029 году.'
      },
      {
        qEn: 'Compare Forward Secrecy vs. Double Ratchet, PQC (NIST FIPS 203-205 & IR 8547) vs. QKD, and explain Homomorphic Encryption.',
        qRu: 'Сравните Forward Secrecy и Double Ratchet, PQC (NIST FIPS 203-205 и IR 8547) и QKD, а также объясните гомоморфное шифрование.',
        aEn: 'Forward Secrecy uses ephemeral keys per session (TLS 1.3), whereas Double Ratchet rotates keys per message (Signal/WhatsApp + PQXDH). PQC runs on classical hardware (FIPS 203 ML-KEM, 204 ML-DSA, 205 SLH-DSA; IR 8547 deprecates RSA/ECC in 2030, disallows in 2035), while QKD uses quantum photon physics to detect fiber eavesdropping. Homomorphic Encryption computes directly on ciphertext (e.g., iOS 18 caller ID lookup).',
        aRu: 'Forward Secrecy меняет ключи на каждую сессию (TLS 1.3), а Double Ratchet — на каждое сообщение (Signal/WhatsApp + PQXDH). PQC работает на обычном железе (FIPS 203 ML-KEM, 204 ML-DSA, 205 SLH-DSA; по IR 8547 RSA/ECC устаревают в 2030 и запрещаются в 2035), тогда как QKD использует физику фотонов для обнаружения перехвата. Гомоморфное шифрование вычисляет прямо над шифротекстом (проверка спама в iOS 18).'
      }
    ]
  });

  // =========================================================================
  // M19: Technologies and Protocols
  // =========================================================================
  window.CSF_TOPICS.push({
    id: 'm19',
    part: 'part4',
    code: 'M19',
    lectures: ['L01', 'L05', 'L08', 'L09'],
    titleEn: 'Technologies and Protocols',
    titleRu: 'Технологии и протоколы',
    summaryEn: 'The security analyst’s view of traffic visibility, protocol abuse, and monitoring blind spots: Network TAPs vs SPAN/RSPAN/ERSPAN & inline IPS vs passive IDS; Syslog (UDP 514, syslog-ng), NTP (UDP 123), SNMP v1/v2c/v3 (UDP 161/162, authPriv) & ISO FCAPS (L05); DNS abuse (TXT/A exfiltration, CnC, DGA, Fast-Flux, Cisco Umbrella), HTTP (iFrame injection, 302 cushioning) & HTTPS monitoring (TLS 1.3 ESNI/ECH, SSL Appliance); SMTP vs IMAP/POP3 (SPF/DKIM/DMARC, retrospective analysis) & ICMP tunneling (LOKI, ptunnel); Telnet vs SSH & TLS 1.2/1.3; VPNs & IPsec (AH proto 51, ESP proto 50, Transport vs Tunnel, IKEv1/v2 UDP 500/4500) & ACL 112/114 bypasses; and NAT/PAT, P2P, Tor, Load Balancing (LBM probes), NetFlow/IPFIX & Security Onion (Zeek, Snort, Wireshark).',
    summaryRu: 'Взгляд аналитика SOC на видимость сети, злоупотребление протоколами и слепые зоны мониторинга: Network TAP против SPAN/RSPAN/ERSPAN и inline IPS против passive IDS; Syslog (UDP 514, syslog-ng), NTP (UDP 123), SNMP v1/v2c/v3 (UDP 161/162, authPriv) и ISO FCAPS (L05); DNS (эксфильтрация, CnC, DGA, Fast-Flux, Cisco Umbrella), HTTP (iFrame injection, 302) и сложности HTTPS (TLS 1.3 ESNI/ECH, SSL Appliance); SMTP против IMAP/POP3 (SPF/DKIM/DMARC, ретроспективный анализ) и ICMP-туннели (LOKI, ptunnel); Telnet против SSH и TLS 1.2/1.3; VPN и IPsec (AH 51, ESP 50, Transport/Tunnel, IKEv1/v2 UDP 500/4500) и обход ACL 112/114; а также NAT/PAT, P2P, Tor, балансировка нагрузки (LBM probes), NetFlow/IPFIX и Security Onion (Zeek, Snort, Wireshark).',
    tags: ['tap', 'span', 'rspan', 'erspan', 'syslog', 'ntp', 'snmpv3', 'fcaps', 'dns-exfiltration', 'iframe', 'https', 'icmp-tunneling', 'ssh', 'ipsec', 'acl-112', 'nat-pat', 'tor', 'load-balancing', 'zeek'],
    sections: [
      {
        id: 'm19-1',
        num: '19.1',
        titleEn: 'Network Visibility: Network TAPs vs. SPAN / RSPAN / ERSPAN & Inline IPS vs. Passive IDS',
        titleRu: 'Видимость сети: Network TAP против SPAN / RSPAN / ERSPAN и Inline IPS против Passive IDS',
        en: '<p>Modern Ethernet switches maintain CAM (MAC address) tables and forward unicast frames strictly to the destination switch port. Consequently, a monitoring sensor plugged into an ordinary switch port sees only broadcasts, multicasts, and its own traffic—missing unicast host-to-host attacks. Analysts obtain full network visibility using two primary mechanisms:</p>' +
          '<ul>' +
          '<li><strong>Network TAP (Test Access Point):</strong> A passive hardware splitter (copper or fiber-optic splitter) installed inline on a physical link, mirroring TX and RX signals out-of-band to a monitoring appliance. TAPs deliver a <strong>100% lossless copy</strong> of all wire traffic—including corrupted Layer-1/2 error frames (runts, CRC errors)—with zero CPU impact, zero timing distortion, and immunity to remote misconfiguration. Trade-off: requires a brief physical maintenance window to cut in and separate NIC ports (or an aggregation TAP) for full-duplex RX/TX capture.</li>' +
          '<li><strong>Port Mirroring — SPAN / RSPAN / ERSPAN:</strong> Software features on managed switches that duplicate frames from source ports/VLANs to a destination monitor port:<ul>' +
          '<li><strong>Local SPAN (Switched Port Analyzer):</strong> mirrors traffic from source ports or VLANs to a destination port on the <em>same</em> switch.</li>' +
          '<li><strong>RSPAN (Remote SPAN):</strong> mirrors traffic from source switches across Layer-2 trunks to a sensor on another switch via a <strong>dedicated RSPAN VLAN</strong> (<code>remote-span</code>).</li>' +
          '<li><strong>ERSPAN (Encapsulated Remote SPAN):</strong> encapsulates mirrored frames inside <strong>GRE/IP tunnels</strong>, transporting copies across routed Layer-3 networks to a centralized SOC collector.</li>' +
          '</ul>Under high link utilization, SPAN ports can <strong>drop packets</strong>, alter inter-packet timing, and typically strip Layer-1/2 malformed frames.</li>' +
          '</ul>' +
          '<p><strong>Sensor Placement — Inline IPS vs. Passive IDS:</strong> A <strong>passive IDS</strong> connects <em>out-of-band</em> to a TAP or SPAN destination port; it analyzes copies and raises alerts (or injects reactive <code>TCP RESET</code> packets) without adding latency or risking network outage if the sensor fails. An <strong>inline IPS</strong> sits directly in the traffic path (or via an active bypass TAP); it can actively <strong>drop malicious packets in real time</strong> before they reach targets, at the cost of becoming a potential single point of failure or bottleneck without hardware bypass.</p>',
        ru: '<p>Современные Ethernet-коммутаторы отправляют юникаст-кадры строго в порт назначения по таблице MAC-адресов, поэтому сенсор на обычном порту не видит чужой трафик. Чтобы обеспечить полную видимость для анализа, используют два метода съёма трафика:</p>' +
          '<ul>' +
          '<li><strong>Network TAP (Test Access Point):</strong> пассивный аппаратный ответвитель (оптический или медный сплиттер), устанавливаемый в разрыв физического кабеля. Передаёт TX и RX потоки на внешний (out-of-band) сенсор. Главные плюсы: <strong>100% копия без потерь</strong> (включая битые кадры L1/L2 с ошибками CRC), нулевая нагрузка на CPU коммутатора и невозможность удалённо отключить мониторинг. Минус: нужно окно обслуживания для физической врезки и два порта (либо агрегирующий TAP) для дуплексного съёма.</li>' +
          '<li><strong>Зеркалирование портов — SPAN / RSPAN / ERSPAN:</strong> программная функция коммутатора, копирующая трафик с исходных портов/VLAN на порт мониторинга:<ul>' +
          '<li><strong>Local SPAN:</strong> копирует порты или VLAN в пределах <em>одного</em> коммутатора.</li>' +
          '<li><strong>RSPAN (Remote SPAN):</strong> передаёт зеркальный трафик по L2-транкам между коммутаторами через <strong>выделенный RSPAN VLAN</strong> (<code>remote-span</code>).</li>' +
          '<li><strong>ERSPAN (Encapsulated Remote SPAN):</strong> оборачивает скопированные кадры в <strong>GRE/IP-туннель</strong> для доставки по маршрутизируемой L3-сети на удалённый коллектор SOC.</li>' +
          '</ul>При перегрузке шины коммутатора SPAN может <strong>терять пакеты</strong>, менять задержки и отбрасывать повреждённые L1/L2 кадры.</li>' +
          '</ul>' +
          '<p><strong>Размещение сенсоров — Inline IPS против Passive IDS:</strong> <strong>Пассивный IDS</strong> подключается <em>out-of-band</em> к TAP или SPAN-порту — он лишь наблюдает, генерирует алерты (либо шлёт реактивный <code>TCP RESET</code>), не внося задержек и не роняя сеть при сбое. <strong>Inline IPS</strong> стоит непосредственно «в разрыв» канала и может мгновенно <strong>отбрасывать вредоносные пакеты</strong>, но требует аппаратного bypass на случай отказа.</p>',
        table: {
          captionEn: 'Traffic Capture & Sensor Placement Comparison',
          captionRu: 'Сравнение методов съёма трафика и размещения сенсоров',
          headersEn: ['Method / Placement', 'Layer / Architecture', 'Packet Drop & Error Frames', 'Best Use Case'],
          headersRu: ['Метод / Размещение', 'Уровень / Архитектура', 'Потери и битые кадры', 'Лучшее применение'],
          rows: [
            ['Network TAP', 'Physical L1 splitter (copper/fiber)', '0% loss; passes corrupted L1/L2 frames', 'Forensics, saturated 10G/40G uplinks, critical links'],
            ['Local SPAN', 'Single switch software mirror', 'May drop under congestion; strips bad FCS', 'Quick local troubleshooting or lab sensor'],
            ['RSPAN', 'L2 trunks via dedicated RSPAN VLAN', 'May drop + adds trunk bandwidth load', 'Centralizing campus L2 switch monitoring'],
            ['ERSPAN', 'L3 routed network via GRE tunnel', 'May drop + GRE encapsulation overhead', 'Streaming captures across WAN/L3 to central SOC'],
            ['Passive IDS', 'Out-of-band on TAP/SPAN port', 'Observes copy; zero impact on production forwarding', 'Alerting, Zeek logging, full PCAP recording'],
            ['Inline IPS', 'In traffic path (bump-in-the-wire)', 'Can drop/block attacks in real time', 'Active perimeter blocking (use bypass TAP)']
          ]
        },
        code: {
          label: 'Cisco IOS SPAN, RSPAN & ERSPAN Configuration',
          content: '! 1. Local SPAN: mirror both Rx/Tx of VLAN 10 to IDS on Gi0/24\nSwitch(config)# monitor session 1 source vlan 10\nSwitch(config)# monitor session 1 destination interface Gi0/24\n\n! 2. RSPAN: create dedicated RSPAN VLAN 99 on all participating switches\nSwitch(config)# vlan 99\nSwitch(config-vlan)# remote-span\nSwitch(config)# monitor session 2 source interface Gi0/1 - 12\nSwitch(config)# monitor session 2 destination remote vlan 99\n\n! 3. ERSPAN: GRE-encapsulated L3 mirror to remote SOC sensor 10.20.30.40\nSwitch(config)# monitor session 3 type erspan-source\nSwitch(config-mon-erspan-src)# source interface Gi0/1\nSwitch(config-mon-erspan-src)# destination\nSwitch(config-mon-erspan-src-dst)# erspan-id 10\nSwitch(config-mon-erspan-src-dst)# ip address 10.20.30.40'
        },
        trap: {
          en: 'Exam traps: (1) SPAN can drop packets and strip malformed L1/2 frames when a switch backplane is congested; a passive Network TAP provides an exact 100% copy. (2) RSPAN uses a dedicated L2 VLAN across trunks; ERSPAN uses GRE encapsulation over Layer 3 IP.',
          ru: 'Ловушки: (1) При перегрузке коммутатора SPAN теряет пакеты и отсеивает битые кадры; пассивный Network TAP даёт точную 100% копию. (2) RSPAN работает на уровне L2 через специальный VLAN, а ERSPAN инкапсулирует трафик в GRE поверх L3 IP.'
        },
        hook: {
          en: 'TAP = physical Y-splitter on a water pipe; Local SPAN = switch photocopier; RSPAN = L2 campus courier VLAN; ERSPAN = mailed in GRE envelopes across L3 highways.',
          ru: 'TAP — физический тройник в трубе; Local SPAN — ксерокс в коммутаторе; RSPAN — курьер по L2 VLAN; ERSPAN — отправка в GRE-конвертах через L3-магистраль.'
        }
      },
      {
        id: 'm19-2',
        num: '19.2',
        titleEn: 'Core Infrastructure Protocols & ISO FCAPS (L05): Syslog, NTP & SNMPv1/v2c/v3',
        titleRu: 'Базовые инфраструктурные протоколы и ISO FCAPS (L05): Syslog, NTP и SNMPv1/v2c/v3',
        en: '<p><strong>1. Syslog (M19.1.1, UDP 514 / TCP 5000):</strong> A system-neutral event logging standard allowing devices from diverse vendors (routers, firewalls, servers) to send log entries (up to 1024 bytes) to a central server running a <strong>syslog daemon</strong> (<code>syslogd</code>). Centralization makes monitoring practical—otherwise slow data exfiltration goes unnoticed. Because logs expose ongoing intrusions, attackers explicitly target syslog servers to: (1) <strong>block data transfer</strong> from clients to the server, (2) <strong>tamper with or destroy logs</strong>, or (3) <strong>tamper with/break the logging software</strong>. Deploying <strong><code>syslog-ng</code></strong> (supporting reliable TCP/TLS delivery and filtering) helps prevent these exploits.</p>' +
          '<p><strong>2. NTP — Network Time Protocol (M19.1.2, UDP 123):</strong> Distributes synchronized clocks across devices via a hierarchy of authoritative time sources (<strong>Stratum 0</strong> atomic/GPS clocks &rarr; <strong>Stratum 1</strong> primary servers &rarr; <strong>Stratum 2+</strong> local servers). Consistent clocks ensure syslog timestamps align across every router, switch, and firewall along an attack path so analysts can perform <strong>event correlation</strong> (a leading <code>*</code> before a Cisco timestamp warns that NTP is unsynchronized). Two major NTP threats exist: (1) <strong>corrupting NTP time</strong> (mitigated by NTP symmetric/PKI authentication) to break event correlation and obfuscate exploit traces, and (2) <strong>NTP DDoS amplification</strong> via server/client vulnerabilities (e.g., 2014 <code>monlist</code> reflection returning up to 600 recent clients), degrading <strong>availability</strong>.</p>' +
          '<p><strong>3. SNMP v1 / v2c / v3 (L05, UDP 161 &amp; 162):</strong> Simple Network Management Protocol connects managed device agents (MIB databases) to a Network Management Platform (NMP) using <code>Get</code>/<code>Set</code> polling on <strong>UDP 161</strong> and asynchronous <code>Traps</code>/<code>Informs</code> on <strong>UDP 162</strong>. <strong>SNMPv1</strong> and <strong>SNMPv2c</strong> transmit community strings (read-only/read-write passwords) in <strong>plaintext</strong>—allowing attackers to sniff credentials or rewrite device configs. Only <strong>SNMPv3</strong> in <strong><code>authPriv</code></strong> mode provides cryptographic authentication (SHA/MD5) and payload encryption (AES/DES).</p>' +
          '<p><strong>4. ISO FCAPS &amp; Administering a Secure Network (L05):</strong> KBTU Lecture 5 structures network management around ISO <strong>FCAPS</strong>—<strong>F</strong>ault/Failure, <strong>C</strong>onfiguration, <strong>A</strong>ccounting, <strong>P</strong>erformance, and <strong>S</strong>ecurity—backed by <strong>CIS Control 7</strong> (7 continuous vulnerability management steps), the <strong>Netwrix 5-step change-control methodology</strong> (<code>Netwrix Change Tracker</code>), automated active response (sending <code>TCP RESET</code> to sever hostile connections), mandatory security auditing <strong>at least once a month</strong>, and awareness of 4 monitoring pitfalls (agent load, blind encrypted traffic, alert overload, clock skew). Role split: a <strong>Network Engineer</strong> designs/architects topologies; a <strong>Network Administrator</strong> operates, patches, audits, and monitors daily security.</p>',
        ru: '<p><strong>1. Syslog (M19.1.1, UDP 514 / TCP 5000):</strong> Кросс-вендорный стандарт централизованного журналирования событий: маршрутизаторы, файрволы и серверы шлют сообщения (до 1024 байт) на сервер с демоном <code>syslogd</code>. Централизация делает мониторинг реальным. Чтобы скрыть долгий вынос данных, злоумышленники атакуют syslog-сервер: (1) <strong>блокируют передачу</strong> логов от клиентов, (2) <strong>подделывают или удаляют логи</strong>, (3) <strong>ломают ПО журналирования</strong>. Улучшенный демон <strong><code>syslog-ng</code></strong> (с поддержкой TCP/TLS) предотвращает многие такие эксплойты.</p>' +
          '<p><strong>2. NTP — Network Time Protocol (M19.1.2, UDP 123):</strong> Иерархия авторитетных источников времени (<strong>Stratum 0</strong> атомные/GPS часы &rarr; <strong>Stratum 1</strong> &rarr; <strong>Stratum 2+</strong> локальные серверы). Единое время на всех узлах критично для <strong>корреляции событий (event correlation)</strong> в логах (звёздочка <code>*</code> перед временем в логах Cisco означает рассинхрон часов). Две атаки на NTP: (1) <strong>искажение времени</strong> (защита — аутентификация NTP) для срыва корреляции и сокрытия следов эксплойта; (2) <strong>DDoS-атаки</strong> через уязвимости NTP (в 2014 г. команда <code>monlist</code> возвращала список до 600 клиентов с огромным усилением), бьющие по <strong>доступности</strong>.</p>' +
          '<p><strong>3. SNMP v1 / v2c / v3 (L05, UDP 161 и 162):</strong> Протокол управления сетью между агентами (базами MIB) и платформой управления (NMP): опрос <code>Get</code>/<code>Set</code> на <strong>UDP 161</strong> и асинхронные оповещения <code>Trap</code>/<code>Inform</code> на <strong>UDP 162</strong>. <strong>SNMPv1 и SNMPv2c</strong> передают community-строки <strong>открытым текстом</strong>. Лишь <strong>SNMPv3</strong> в режиме <strong><code>authPriv</code></strong> обеспечивает криптографическую аутентификацию (SHA) и шифрование (AES).</p>' +
          '<p><strong>4. Модель ISO FCAPS и администрирование сети (L05):</strong> В лекции 5 управление сетью опирается на 5 доменов ISO <strong>FCAPS</strong>: <strong>F</strong>ault (сбои), <strong>C</strong>onfiguration (конфигурация), <strong>A</strong>ccounting (учёт), <strong>P</strong>erformance (производительность), <strong>S</strong>ecurity (безопасность). Включает <strong>CIS Control 7</strong> (7 шагов управления уязвимостями), 5-шаговую методику контроля изменений <strong>Netwrix</strong> (<code>Netwrix Change Tracker</code>), активное реагирование через автоматический <code>TCP RESET</code>, регулярный аудит <strong>не реже 1 раза в месяц</strong> и 4 проблемы мониторинга. Разница ролей: <strong>сетевой инженер</strong> проектирует сеть, а <strong>сетевой администратор</strong> ежедневно её обслуживает, патчит и мониторит.</p>',
        table: {
          captionEn: 'Syslog, NTP, SNMPv3 & ISO FCAPS Governance Reference',
          captionRu: 'Справочник по Syslog, NTP, SNMPv3 и модели ISO FCAPS',
          headersEn: ['Protocol / Framework', 'Ports / Scope', 'Security Vulnerability', 'Hardening / Operational Rule'],
          headersRu: ['Протокол / Стандарт', 'Порты / Область', 'Угроза безопасности', 'Защита / Правило эксплуатации'],
          rows: [
            ['Syslog', 'UDP 514 (TCP 5000)', 'Log blocking, log tampering/deletion, daemon exploit', 'Deploy syslog-ng over TCP/TLS + isolated log segment'],
            ['NTP', 'UDP 123 (Stratum 0..15)', 'Clock corruption (breaks correlation) & monlist DDoS', 'Enable NTP auth; disable monlist; watch * clock drift'],
            ['SNMPv1 / SNMPv2c', 'UDP 161 (poll) / 162 (trap)', 'Plaintext community strings sniffed/hijacked', 'Legacy — disable or replace immediately'],
            ['SNMPv3 (authPriv)', 'UDP 161 / 162', 'Weak if configured as noAuthNoPriv', 'Mandate authPriv (SHA authentication + AES encryption)'],
            ['ISO FCAPS (L05)', 'Fault, Config, Accounting, Perf, Security', 'Unmonitored drift & unpatched devices', 'CIS Control 7 + Netwrix 5-step + monthly audit + TCP RESET']
          ]
        },
        code: {
          label: 'Cisco IOS Hardening: Syslog, NTP Auth & SNMPv3 authPriv',
          content: '! Syslog with millisecond timestamps\nR1(config)# logging host 10.1.1.10\nR1(config)# logging trap warnings\nR1(config)# service timestamps log datetime msec\n\n! NTP with authentication\nR1(config)# ntp authentication-key 1 md5 SecretNtpKey\nR1(config)# ntp authenticate\nR1(config)# ntp trusted-key 1\nR1(config)# ntp server 10.1.1.5 key 1\n\n! SNMPv3 authPriv (SHA auth + AES-128 encryption)\nR1(config)# snmp-server group SOCGRP v3 priv\nR1(config)# snmp-server user socadmin SOCGRP v3 auth sha AuthPass123 priv aes 128 PrivPass123'
        },
        trap: {
          en: 'Exam traps: (1) "Timestamps corrupted to complicate event correlation" -> NTP (NOT syslog — syslog carries timestamps, NTP provides the clock). (2) "Prevent exploits targeting syslog" -> syslog-ng (not ACL, VPN, or Linux server). (3) Both Syslog (514) and NTP (123) use UDP. (4) SNMPv2c does NOT encrypt; only SNMPv3 authPriv encrypts. (5) L05 audit cadence = at least once a month.',
          ru: 'Ловушки: (1) «Метки времени испорчены, корреляция затруднена» -> NTP (не syslog: syslog переносит метки, а время даёт NTP). (2) «Предотвратить эксплойты против syslog» -> syslog-ng. (3) И Syslog (514), и NTP (123) работают по UDP. (4) SNMPv2c не шифрует; шифрует только SNMPv3 authPriv. (5) Частота аудита в L05 — минимум раз в месяц.'
        },
        hook: {
          en: 'Syslog = aircraft black box (514); NTP = wall clock at the crime scene (123); SNMP = engine gauges (161 poll, 162 alarm trap — lock with v3); FCAPS = Five Core Admin Pillars + monthly checkup.',
          ru: 'Syslog — чёрный ящик самолёта (514); NTP — настенные часы на месте преступления (123); SNMP — приборы (161 опрос, 162 тревога — ставьте v3); FCAPS — 5 столпов администрирования + аудит каждый месяц.'
        }
      },
      {
        id: 'm19-3',
        num: '19.3',
        titleEn: 'Naming & Web Protocols: DNS Abuse (Exfiltration, DGA, Fast-Flux), HTTP (iFrame/302) & HTTPS Challenges',
        titleRu: 'Протоколы имён и веба: злоупотребление DNS (эксфильтрация, DGA, Fast-Flux), HTTP и HTTPS',
        en: '<p><strong>DNS Abuse (M19.1.3, UDP/TCP 53):</strong> Because millions of users depend on DNS constantly, organizations apply <strong>less stringent policies</strong> to DNS than to other protocols. Attackers encapsulate other traffic inside DNS so malware can: (1) contact <strong>CnC servers</strong> via name resolution, and (2) perform <strong>DNS exfiltration</strong> by encoding stolen data (<strong>Base64, Hex, or 8-bit binary</strong>) into subdomains inside <code>A</code>, <code>AAAA</code>, or <code>TXT</code> query messages sent to an attacker-controlled authoritative nameserver (tools: <code>iodine</code>, <code>dnscat2</code>). Related DNS evasion techniques include <strong>DGA (Domain Generation Algorithms)</strong>—generating thousands of pseudo-random domains daily so only one active CnC needs to be registered—and <strong>Fast-Flux DNS</strong>—rapidly rotating short-TTL A-records across compromised botnet proxies to defeat IP blocklists. Detection relies on: abnormally long subdomains, statistical models of normal subdomain length distributions, high randomness/entropy + sudden query spikes, DNS proxy logs, and <strong>Cisco Umbrella passive DNS</strong> blocking.</p>' +
          '<p><strong>HTTP Threats (M19.1.4, TCP 80):</strong> HTTP carries every header and payload in <strong>plaintext</strong>, exposing credentials and content to sniffing and tampering. The course highlights <strong>iFrame injection</strong>: attackers compromise a legitimate, high-traffic web server and insert an <strong>invisible inline frame (iFrame)</strong> that silently forces victim browsers to download malware—usually from a <strong>different URL</strong>. Attackers also chain <strong>HTTP 302 cushioning</strong> (bouncing victims through multiple intermediate redirectors to evade static URL filters) and exhibit anomalous <code>User-Agent</code> (e.g., scripted beacons, empty/spoofed strings) or <code>Referer</code> headers. <strong>Cisco Web Reputation filtering</strong> inspects both the main page and all embedded frames.</p>' +
          '<p><strong>HTTPS &amp; TLS Monitoring Challenges (M19.1.4, TCP 443):</strong> HTTPS inserts an <strong>SSL/TLS encryption layer</strong> between HTTP and TCP. Per the Cisco course diagram (classic RSA key transport): (1) browser requests <code>https://</code>, (2) server sends public key in certificate, (3) browser checks expiry, revocation, and trusted CA, (4) browser creates a symmetric key and encrypts it with server’s public key, (5) server decrypts it with its private key, (6–7) both encrypt/decrypt pages with the symmetric key. Modern <strong>TLS 1.3</strong> replaces RSA key transport with ephemeral (EC)DHE for Forward Secrecy and introduces <strong>ESNI / ECH (Encrypted Client Hello)</strong>, hiding even the target Server Name Indication (SNI) from passive monitors! Critically, HTTPS protects data <strong>in transit only</strong>—it does <em>not</em> protect the web server. For SOC analysts, end-to-end encryption and handshake overhead complicate packet capture decoding, forcing reliance on TLS metadata (JA3 fingerprints) or <strong>SSL decryption/inspection</strong> (e.g., <strong>Cisco SSL Appliance</strong>), which adds CPU load and privacy concerns.</p>',
        ru: '<p><strong>Злоупотребление DNS (M19.1.3, UDP/TCP 53):</strong> DNS жизненно необходим для работы сети, поэтому политики безопасности для него обычно <strong>мягче</strong>. Вредоносы инкапсулируют другие протоколы в DNS, чтобы: (1) связываться с серверами <strong>CnC</strong> через разрешение имён и (2) вести <strong>DNS-эксфильтрацию</strong> — кодировать украденные данные (<strong>Base64, Hex или 8-bit binary</strong>) в поддомены запросов (<code>A</code>, <code>TXT</code>) к NS-серверу атакующего (инструменты <code>iodine</code>, <code>dnscat2</code>). Смежные техники уклонения: <strong>DGA (Domain Generation Algorithms)</strong> — генерация тысяч псевдослучайных доменов в сутки для поиска живого CnC, и <strong>Fast-Flux DNS</strong> — быстрая ротация IP-адресов с малым TTL через ботнет-прокси. Обнаружение: необычно длинные поддомены, математическая модель распределения длин, высокая энтропия/случайность, резкие всплески запросов, логи DNS-прокси и облачный пассивный DNS <strong>Cisco Umbrella</strong>.</p>' +
          '<p><strong>Угрозы HTTP (M19.1.4, TCP 80):</strong> В HTTP всё передаётся <strong>открытым текстом</strong>. Главный вектор по курсу — <strong>iFrame injection</strong>: взломав популярный веб-сервер, злоумышленник внедряет <strong>невидимый iFrame</strong>, который незаметно загружает малварь в браузер жертвы — обычно с <strong>другого URL</strong>. Также встречаются цепочки редиректов <strong>302 cushioning</strong> (обход статических фильтров) и аномалии заголовков <code>User-Agent</code> и <code>Referer</code> (боты, нестандартные клиенты). Защита — <strong>Cisco Web Reputation filtering</strong>, проверяющая страницу вместе со всеми фреймами.</p>' +
          '<p><strong>HTTPS и сложности мониторинга (M19.1.4, TCP 443):</strong> HTTPS добавляет слой шифрования <strong>SSL/TLS</strong> между HTTP и TCP. По схеме курса (классический перенос ключа RSA): (1) браузер запрашивает <code>https://</code>, (2) сервер присылает публичный ключ в сертификате, (3) браузер проверяет срок, отзыв и доверенность CA, (4) браузер создаёт симметричный ключ и шифрует его публичным ключом сервера, (5) сервер расшифровывает его своим приватным ключом, (6–7) далее страницы шифруются симметричным ключом. В современном <strong>TLS 1.3</strong> вместо переноса ключа RSA используется эфемерный (EC)DHE (Forward Secrecy), а расширение <strong>ESNI / ECH (Encrypted Client Hello)</strong> скрывает от аналитика даже имя домена (SNI)! Важно: HTTPS защищает данные <strong>только в пути</strong> и <em>не защищает</em> сам веб-сервер. Для аналитика end-to-end шифрование усложняет разбор захватов пакетов, требуя анализа метаданных (JA3) или расшифровки на <strong>Cisco SSL Appliance</strong> (с учётом нагрузки на CPU и приватности).</p>',
        table: {
          captionEn: 'DNS, HTTP & HTTPS: Normal Role, Abuse & Detection',
          captionRu: 'DNS, HTTP и HTTPS: штатная работа, атаки и методы обнаружения',
          headersEn: ['Protocol', 'Port / Layer', 'Abuse & Evasion Techniques', 'Detection / Defensive Controls'],
          headersRu: ['Протокол', 'Порт / Уровень', 'Техники злоупотребления', 'Обнаружение / Средства защиты'],
          rows: [
            ['DNS', 'UDP/TCP 53 (App)', 'Base64/Hex/8-bit subdomain exfil, CnC, DGA, Fast-Flux', 'Subdomain length/entropy baseline, query spikes, DNS proxy logs, Cisco Umbrella'],
            ['HTTP', 'TCP 80 (App)', 'Plaintext sniffing, iFrame injection (external URL), 302 cushioning, UA anomalies', 'Cisco Web Reputation filtering; full visibility in PCAP / Zeek http.log'],
            ['HTTPS', 'TCP 443 (HTTP + TLS)', 'Hides C&C/malware inside TLS; TLS 1.3 ESNI/ECH hides SNI', 'End-to-end encryption blocks PCAP payload -> Cisco SSL Appliance + JA3 + CRL/OCSP']
          ]
        },
        code: {
          label: 'Anatomy of Base64 DNS Exfiltration Query & Detection Heuristics',
          content: '# Malware encodes stolen string "user=admin;pass=P@ssw0rd" into Base64URL subdomains:\n# Query sent to corporate resolver -> forwarded to attacker authoritative NS:\ndXNlcj1hZG1pbjtwYXNzPVBAc3N3MHJk.exfil-attacker.com\n\n# SOC Hunting Indicators (Zeek dns.log / DNS Proxy Logs):\n# 1. Subdomain label >= 20 chars or total subdomain >= 30 chars (normal usually < 15)\n# 2. High Shannon entropy (~4.0 - 5.0 bits/char vs normal ~2.5)\n# 3. Sudden volume spike of TXT / A / NULL queries to one external domain'
        },
        trap: {
          en: 'Exam traps: (1) "Data hidden in QUERY messages" -> DNS (email carries messages, not queries). (2) Malicious iFrames exploit HTTP and pull malware from a DIFFERENT URL; HTML is a page language, NOT a protocol. (3) HTTPS complicates packet capture decoding because of END-TO-END encryption (NOT speed or packet size), and protects data IN TRANSIT ONLY—it does NOT protect the web server. (4) In the course HTTPS steps 4-5, the BROWSER creates the symmetric key and the SERVER decrypts it with its PRIVATE key.',
          ru: 'Ловушки: (1) «Данные спрятаны в query-сообщениях» -> DNS (почта несёт messages, а не queries). (2) Вредоносный iFrame эксплуатирует HTTP и загружает малварь с ДРУГОГО URL; HTML — это язык разметки, не протокол. (3) HTTPS мешает мониторингу из-за END-TO-END шифрования и защищает данные ТОЛЬКО В ПУТИ (сам сервер не защищает). (4) В схеме курса на шагах 4-5 симметричный ключ создаёт БРАУЗЕР, а сервер расшифровывает его своим ПРИВАТНЫМ ключом.'
        },
        hook: {
          en: 'DNS = directory enquiries nobody searches (spy asks "Do you have Mr. SecretPassword123.spy.com?"). HTTP iFrame = invisible window to a stranger’s flat inside your favourite shop. HTTPS = armoured cash van (safe from highway robbers, invisible to checkpoint guards, doesn’t guard the bank vault).',
          ru: 'DNS — справочное бюро без досмотра. HTTP iFrame — невидимое окно в чужую квартиру прямо в стене знакомого магазина. HTTPS — бронированный инкассаторский фургон (защищает в дороге, но не сам банк, и охрана на КПП не видит, что внутри).'
        }
      },
      {
        id: 'm19-4',
        num: '19.4',
        titleEn: 'Email Protocols (SMTP vs. IMAP/POP3, SPF/DKIM/DMARC) & ICMP Tunneling (LOKI / ptunnel)',
        titleRu: 'Почтовые протоколы (SMTP против IMAP/POP3, SPF/DKIM/DMARC) и ICMP-туннелирование (LOKI / ptunnel)',
        en: '<p><strong>Email Protocol Threats (M19.1.5):</strong> Attackers exploit the asymmetric directional roles of mail protocols:</p>' +
          '<ul>' +
          '<li><strong>SMTP (Simple Mail Transfer Protocol, TCP 25 / 587):</strong> Sends email <strong>outbound</strong> from hosts to mail servers and between domains. Because enterprise SMTP traffic volume is huge, outbound mail is not always deeply inspected—allowing malware to exfiltrate stolen data and contact CnC servers (famous case: <strong>Sony Pictures 2014</strong>, where malware used SMTP to exfiltrate user details).</li>' +
          '<li><strong>IMAP (TCP 143 / 993) &amp; POP3 (TCP 110 / 995):</strong> Download mail <strong>inbound</strong> from servers to client hosts, making them the primary channel bringing <strong>malware payloads into the network</strong> via malicious attachments. Monitoring reveals <em>when</em> an attachment entered the network and <em>which host</em> was infected first (patient zero), enabling <strong>retrospective analysis</strong> (tracing malware behavior forward from entry time) and carving the infected file for <strong>sandbox</strong> execution.</li>' +
          '</ul>' +
          '<p><strong>Email Spoofing &amp; Authentication Defenses:</strong> To stop sender spoofing and attachment/header forgery, organizations deploy three DNS-backed controls: <strong>SPF</strong> (Sender Policy Framework — lists authorized sending server IPs), <strong>DKIM</strong> (DomainKeys Identified Mail — signs headers/body with the sending domain’s private key), and <strong>DMARC</strong> (ties SPF + DKIM alignment to a policy of <code>none</code>, <code>quarantine</code>, or <code>reject</code> with reporting).</p>' +
          '<p><strong>ICMP Abuse &amp; ICMP Tunneling (M19.1.6):</strong> Although ICMP provides essential diagnostics, attackers exploit its features for five purposes: (1) <strong>host discovery</strong> (ping sweeps), (2) <strong>network mapping</strong> (traceroute via Time Exceeded), (3) <strong>OS fingerprinting</strong> (subtle ICMP reply differences), (4) <strong>DoS attacks</strong> (ping floods, Smurf), and (5) <strong>ICMP tunneling</strong>—exfiltrating files from compromised hosts inside crafted ICMP Echo Request/Reply data payloads. Because defenders focus on blocking <em>inbound</em> ICMP recon/DoS from outside, <strong>outbound ICMP from inside</strong> is a classic blind spot. Famous tools: <strong>LOKI</strong> (Phrack, 1996) and <strong>Ping Tunnel (<code>ptunnel</code>)</strong> (tunneling full TCP streams inside ICMP echo). Analysts catch ICMP tunneling via abnormally large or high-entropy ping payloads and excessive ping frequency to a single external IP.</p>',
        ru: '<p><strong>Угрозы почтовых протоколов (M19.1.5):</strong> Злоумышленники эксплуатируют разделение направлений почтовых протоколов:</p>' +
          '<ul>' +
          '<li><strong>SMTP (TCP 25 / 587):</strong> отправляет почту <strong>наружу</strong> с хоста на сервер и между доменами. Из-за огромного объёма трафика SMTP проверяют не всегда, чем пользуется малварь для <strong>выноса данных</strong> и связи с CnC (кейс <strong>Sony Pictures 2014</strong>: вынос данных пользователей по SMTP).</li>' +
          '<li><strong>IMAP (TCP 143 / 993) и POP3 (TCP 110 / 995):</strong> скачивают письма <strong>внутрь</strong> на хосты, поэтому именно они доставляют <strong>вредоносные вложения</strong> в корпоративную сеть. Мониторинг показывает точное время входа вложения и первый заражённый хост, позволяя запустить <strong>ретроспективный анализ (retrospective analysis)</strong> и извлечь файл для проверки в <strong>песочнице (sandbox)</strong>.</li>' +
          '</ul>' +
          '<p><strong>Защита от подделки почты (Header Spoofing):</strong> три взаимосвязанных стандарта в DNS: <strong>SPF</strong> (список IP-адресов, имеющих право слать письма от имени домена), <strong>DKIM</strong> (цифровая подпись заголовков и тела письма приватным ключом домена) и <strong>DMARC</strong> (политика проверки выравнивания SPF/DKIM: <code>none</code>, <code>quarantine</code> или <code>reject</code> с отчётами).</p>' +
          '<p><strong>Злоупотребление ICMP и ICMP-туннелирование (M19.1.6):</strong> Атакующие применяют ICMP в пяти целях: (1) <strong>поиск живых хостов</strong> (ping sweep), (2) <strong>картирование топологии</strong> (traceroute по Time Exceeded), (3) <strong>определение ОС</strong> (по нюансам ответов ICMP), (4) <strong>DoS-атаки</strong> и (5) <strong>ICMP tunneling</strong> — передача файлов наружу в поле данных специально собранных пакетов ICMP Echo Request/Reply. Поскольку охрана обычно фильтрует <em>входящий</em> ICMP снаружи, <strong>исходящий ICMP изнутри сети</strong> становится слепой зоной. Классические инструменты: эксплойт <strong>LOKI</strong> (журнал Phrack, 1996) и <strong>Ping Tunnel (<code>ptunnel</code>)</strong> (переносит целые TCP-сессии внутри ping). Признаки обнаружения: аномально большой или высокоэнтропийный payload в echo-пакетах и слишком частые пинги на один внешний IP.</p>',
        table: {
          captionEn: 'Email Protocols (SMTP / IMAP / POP3) & ICMP Threat Comparison',
          captionRu: 'Сравнение почтовых протоколов (SMTP / IMAP / POP3) и угроз ICMP',
          headersEn: ['Protocol', 'Port / Direction', 'Abuse Vector', 'Detection & Next Action'],
          headersRu: ['Протокол', 'Порт / Направление', 'Вектор злоупотребления', 'Обнаружение и действия'],
          rows: [
            ['SMTP', 'TCP 25/587 · Outbound', 'Data exfiltration & CnC (Sony Pictures 2014)', 'Monitor outbound message features; enforce SPF/DKIM/DMARC'],
            ['IMAP / POP3', 'TCP 143/993 · 110/995 · Inbound', 'Brings malware payloads/attachments into host', 'Find entry time & patient zero -> Retrospective analysis + sandbox'],
            ['ICMP (Echo)', 'L3 Protocol 1 · Outbound blind spot', 'Recon, OS detection, DoS, ICMP tunneling (LOKI, ptunnel)', 'Inspect outbound Echo payload size, entropy & frequency']
          ]
        },
        trap: {
          en: 'Exam traps: (1) "Carry malware payloads INTO the network / to a host" -> IMAP (or POP3). (2) "Next step after a malicious attachment is identified" -> Retrospective analysis. (3) "Server supporting SMTP, POP, and IMAP" -> email server. (4) "Transfer files from infected hosts inside ping packets" -> ICMP tunneling (NOT "UDP infiltration"). (5) Blind spot = ICMP from INSIDE to outside.',
          ru: 'Ловушки: (1) «Приносит малварь ВНУТРЬ сети / на хост» -> IMAP (или POP3). (2) «Следующий шаг после выявления вредоносного вложения» -> ретроспективный анализ (retrospective analysis). (3) «Сервер, поддерживающий SMTP, POP и IMAP» -> email server. (4) «Вынос файлов внутри ping-пакетов» -> ICMP tunneling (не «UDP infiltration»). (5) Слепая зона — исходящий ICMP изнутри наружу.'
        },
        hook: {
          en: 'SMTP = "Send Mail To People" (goes OUT -> exfiltration). IMAP/POP3 = mailbox at your door (comes IN -> brings parcel bombs). ICMP tunnel = hiding a secret note inside every outbound "knock-knock".',
          ru: 'SMTP — «почта наружу» (вынос данных). IMAP/POP3 — почтовый ящик у двери (заносит вредоносные посылки внутрь). ICMP-туннель — записка внутри каждого исходящего стука «тук-тук».'
        }
      },
      {
        id: 'm19-5',
        num: '19.5',
        titleEn: 'Secure Remote Access & Transport: Telnet vs. SSH (TCP 22) & TLS 1.2 vs. TLS 1.3 4-Step Handshake',
        titleRu: 'Безопасный удалённый доступ и транспорт: Telnet против SSH (TCP 22) и TLS 1.2 против TLS 1.3',
        en: '<p><strong>Telnet (TCP 23) vs. SSH (Secure Shell, TCP 22) (Lab 18.1.14):</strong> Telnet transmits all keystrokes, usernames, passwords, and CLI output in <strong>plaintext</strong>—as demonstrated in Lab 18.1.14 where Wireshark’s <code>Follow &rarr; TCP Stream</code> instantly displays login credentials. <strong>SSH (TCP 22)</strong> replaces Telnet, rlogin, and cleartext FTP (via <code>SCP</code> and <code>SFTP</code>, plus encrypted port forwarding) by combining asymmetric host-key authentication and Diffie-Hellman key agreement with symmetric encryption (AES/ChaCha20) and HMAC/AEAD integrity.</p>' +
          '<p><strong>SSL/TLS 1.2 vs. TLS 1.3 (L08 &amp; L09):</strong></p>' +
          '<ul>' +
          '<li><strong>TLS 1.2 (2-RTT handshake):</strong> Required two round trips to negotiate cipher suites and keys; permitted legacy static RSA key transport (lacking Forward Secrecy), CBC block modes (vulnerable to BEAST/Lucky13 padding oracles), and weak hashes (SHA-1/MD5).</li>' +
          '<li><strong>TLS 1.3 (RFC 8446 — 1-RTT 4-Step Hybrid Handshake, L08):</strong> Cuts setup latency in half (optional 0-RTT resumption), completely <strong>removes</strong> static RSA, CBC, RC4, MD5, SHA-1, and non-PFS key exchange, and mandates <strong>ephemeral (EC)DHE</strong> (Forward Secrecy) plus <strong>AEAD</strong> ciphers (<code>AES-GCM</code> or <code>ChaCha20-Poly1305</code>):<ol>' +
          '<li><strong>ClientHello:</strong> Client sends supported TLS 1.3 cipher suites and its ephemeral <code>(EC)DHE</code> key share upfront.</li>' +
          '<li><strong>ServerHello + Encrypted Extensions/Cert/Finished:</strong> Server picks the suite, sends its ephemeral key share, encrypts its certificate + digital signature + Finished MAC using derived handshake keys (1-RTT!).</li>' +
          '<li><strong>Client Verification &amp; Key Derivation:</strong> Client verifies the server’s certificate chain and signature, derives identical session keys, and sends client Finished.</li>' +
          '<li><strong>Encrypted Application Data:</strong> Both exchange HTTP/application traffic protected by symmetric AEAD encryption.</li>' +
          '</ol></li>' +
          '</ul>',
        ru: '<p><strong>Telnet (TCP 23) против SSH (TCP 22) (Lab 18.1.14):</strong> Telnet передаёт все нажатия клавиш, логины, пароли и команды <strong>открытым текстом</strong> — в лабораторной 18.1.14 фильтр Wireshark <code>Follow &rarr; TCP Stream</code> сразу показывает пароль целиком. <strong>SSH (TCP 22)</strong> заменяет Telnet и открытый FTP (через <code>SCP</code>, <code>SFTP</code> и туннелирование портов), объединяя асимметричную аутентификацию/обмен ключами DH с симметричным шифрованием (AES/ChaCha20) и проверкой целостности (HMAC/AEAD).</p>' +
          '<p><strong>SSL/TLS 1.2 против TLS 1.3 (L08 и L09):</strong></p>' +
          '<ul>' +
          '<li><strong>TLS 1.2 (рукопожатие за 2 RTT):</strong> требовал два полных круга обмена и допускал статический перенос ключа RSA (без Forward Secrecy), режим CBC (уязвимый к padding oracle) и устаревшие хеши.</li>' +
          '<li><strong>TLS 1.3 (RFC 8446 — 4-шаговое гибридное рукопожатие за 1 RTT, L08):</strong> вдвое ускоряет соединение, <strong>полностью удаляет</strong> статический RSA, CBC, RC4, MD5 и SHA-1, делая обязательными <strong>эфемерный (EC)DHE</strong> (Forward Secrecy) и <strong>AEAD</strong>-шифры (<code>AES-GCM</code>, <code>ChaCha20-Poly1305</code>):<ol>' +
          '<li><strong>ClientHello:</strong> клиент сразу отправляет список наборов AEAD и свою публичную долю эфемерного ключа <code>(EC)DHE</code>.</li>' +
          '<li><strong>ServerHello + зашифрованный сертификат + Finished:</strong> сервер выбирает набор, шлёт свою долю ключа, а сертификат и цифровую подпись отправляет уже зашифрованными.</li>' +
          '<li><strong>Проверка клиентом и выработка ключей:</strong> клиент проверяет сертификат и подпись сервера, вычисляет общие сессионные ключи и шлёт Finished.</li>' +
          '<li><strong>Зашифрованный обмен данными:</strong> весь трафик защищён симметричным AEAD-шифрованием.</li>' +
          '</ol></li>' +
          '</ul>',
        table: {
          captionEn: 'Telnet vs. SSH and TLS 1.2 vs. TLS 1.3 Comparison',
          captionRu: 'Сравнение Telnet и SSH, а также TLS 1.2 и TLS 1.3',
          headersEn: ['Protocol', 'Port / RTT', 'Key Exchange & Ciphers', 'Security Posture'],
          headersRu: ['Протокол', 'Порт / RTT', 'Обмен ключами и шифры', 'Уровень защищённости'],
          rows: [
            ['Telnet', 'TCP 23 / Plaintext', 'None — cleartext ASCII', 'Insecure — passwords visible in Wireshark TCP Stream'],
            ['SSH v2', 'TCP 22 / Encrypted', 'DH/ECDH + RSA/Ed25519 + AES/ChaCha20', 'Secure remote CLI, SCP/SFTP & port forwarding'],
            ['TLS 1.2', 'TCP 443 / 2-RTT', 'Optional static RSA or ECDHE; CBC allowed', 'Legacy risks if weak suites enabled (no mandatory PFS)'],
            ['TLS 1.3', 'TCP 443 / 1-RTT (4 steps)', 'Mandatory (EC)DHE + AEAD (AES-GCM / ChaCha20-Poly1305)', 'Modern standard: Forward Secrecy + encrypted handshake certs']
          ]
        },
        trap: {
          en: 'Exam trap: On Cisco CYU/exam questions about HTTPS setup, remember BOTH models: the course 7-step diagram uses RSA key transport (browser creates symmetric key and encrypts with server’s public key), whereas real-world TLS 1.3 mandates ephemeral (EC)DHE for Forward Secrecy.',
          ru: 'Ловушка: На тестах Cisco по схеме установки HTTPS знайте оба варианта: в классической схеме курса (7 шагов) браузер создаёт симметричный ключ и шифрует его публичным ключом сервера (RSA), а в современном TLS 1.3 используется эфемерный (EC)DHE ради Forward Secrecy.'
        },
        hook: {
          en: 'Telnet = shouting your password across a crowded room; SSH = soundproof tunnel. TLS 1.3 = 4-step speed handshake: 1 RTT, mandatory ECDHE Forward Secrecy, mandatory AEAD.',
          ru: 'Telnet — кричать пароль через весь зал; SSH — звуконепроницаемая труба. TLS 1.3 — быстрое 4-шаговое рукопожатие за 1 RTT с обязательными ECDHE и AEAD.'
        }
      },
      {
        id: 'm19-6',
        num: '19.6',
        titleEn: 'VPNs, IPsec Architecture (AH vs. ESP, IKEv1/v2) & ACL Monitoring Bypasses (ACL 112/114)',
        titleRu: 'VPN, архитектура IPsec (AH против ESP, IKEv1/v2) и обход ACL (пример ACL 112/114)',
        en: '<p><strong>Encryption, Encapsulation &amp; Tunneling (M19.2.3):</strong> <em>Encapsulation</em> wraps one protocol packet inside another (IP-in-IP, TCP-in-DNS); <em>tunneling</em> uses encapsulation to create a virtual point-to-point link across public networks; and <strong>encryption</strong> makes the payload unreadable—providing <strong>VPN confidentiality</strong> so only the <strong>VPN endpoints</strong> can read traffic. Malware mimics this by building encrypted tunnels over trusted protocols.</p>' +
          '<p><strong>VPN Types &amp; IPsec Architecture:</strong> Organizations deploy <strong>Site-to-Site VPNs</strong> (gateway-to-gateway IPsec linking branch offices; place IPS sensors <em>behind</em> the gateway where traffic is already decrypted) and <strong>Remote-Access VPNs</strong>—either <strong>Clientless SSL VPN</strong> (browser-based portal for web apps) or full-tunnel client software like <strong>Cisco AnyConnect</strong> (SSL/TLS or IPsec). IPsec operates at Layer 3 using <strong>IKE (Internet Key Exchange, UDP 500 / UDP 4500 for NAT-Traversal)</strong> to establish Security Associations (SAs) via Diffie-Hellman + X.509/PSK (<strong>IKEv2</strong> streamlines handshake messages and supports MOBIKE mobility):</p>' +
          '<ul>' +
          '<li><strong>AH (Authentication Header, IP Protocol 51):</strong> provides integrity, origin authentication, and anti-replay across the entire packet (including outer IP header)—provides <strong>NO encryption</strong> and breaks behind NAT.</li>' +
          '<li><strong>ESP (Encapsulating Security Payload, IP Protocol 50):</strong> provides <strong>confidentiality (AES)</strong>, integrity, origin authentication, and anti-replay; supports NAT-T (UDP 4500) and is the enterprise VPN standard.</li>' +
          '<li><strong>Transport Mode vs. Tunnel Mode:</strong> <em>Transport mode</em> encrypts only the L4+ payload while keeping the original IP header (host-to-host); <em>Tunnel mode</em> encrypts the entire original IP packet and prepends a new outer IP header (gateway-to-gateway site-to-site VPNs).</li>' +
          '</ul>' +
          '<p><strong>ACLs &amp; Monitoring Bypasses (M19.2.1):</strong> Over-reliance on stateless Access Control Lists creates a <strong>false sense of security</strong>. Attackers bypass ACLs via five techniques: (1) <strong>reconnaissance</strong> (port scanning/pentesting to map allowed rules), (2) <strong>spoofed source IP</strong> addresses matching permitted rules, (3) <strong>arbitrary ports</strong> for applications, (4) <strong>manipulated header fields</strong> (e.g., spoofing the TCP <code>established</code> ACK/RST flag), and (5) <strong>novel manipulation techniques</strong> rules cannot anticipate. In Cisco’s ICMP ACL example: inbound <strong>ACL 112</strong> permits <code>echo-reply</code>, <code>source-quench</code>, and <code>unreachable</code> from the internet while denying inbound <code>echo</code>; outbound <strong>ACL 114</strong> permits <code>echo</code>, <code>parameter-problem</code>, <code>packet-too-big</code>, and <code>source-quench</code>—inadvertently leaving open an outbound window for <strong>ICMP tunneling</strong>! Behavioral/context tools (<strong>Cisco NGFW, AMP</strong>, web/email appliances) are essential.</p>',
        ru: '<p><strong>Шифрование, инкапсуляция и туннелирование (M19.2.3):</strong> <em>Инкапсуляция</em> заворачивает один пакет в другой (IP в IP, TCP в DNS); <em>туннелирование</em> создаёт виртуальный канал точка–точка поверх публичной сети; а <strong>шифрование (encryption)</strong> делает содержимое нечитаемым — именно оно даёт <strong>конфиденциальность VPN</strong> (читать могут только конечные точки VPN). Вредоносы строят такие же зашифрованные туннели поверх разрешённых протоколов.</p>' +
          '<p><strong>Виды VPN и архитектура IPsec:</strong> <strong>Site-to-Site VPN</strong> соединяет филиалы между шлюзами (IPS ставят там, где трафик уже расшифрован); <strong>Remote-Access VPN</strong> подключает удалённых сотрудников через <strong>Clientless SSL VPN</strong> (веб-портал в браузере) или клиентский агент <strong>Cisco AnyConnect</strong> (SSL/IPsec). В IPsec обмен ключами и параметрами SA ведёт <strong>IKE (UDP 500 / UDP 4500 NAT-T)</strong> с DH и сертификатами или PSK (<strong>IKEv2</strong> быстрее и устойчивее к смене IP):</p>' +
          '<ul>' +
          '<li><strong>AH (Authentication Header, IP-протокол 51):</strong> даёт целостность, аутентификацию и защиту от повторов (включая внешний IP-заголовок) — <strong>НЕ шифрует данные</strong> и несовместим с NAT.</li>' +
          '<li><strong>ESP (Encapsulating Security Payload, IP-протокол 50):</strong> обеспечивает <strong>конфиденциальность (AES)</strong>, целостность, аутентификацию и анти-повтор; работает через NAT-T (UDP 4500).</li>' +
          '<li><strong>Transport mode против Tunnel mode:</strong> <em>Transport</em> шифрует только нагрузку L4+, оставляя исходный IP-заголовок (хост–хост); <em>Tunnel</em> шифрует весь исходный IP-пакет целиком и добавляет новый внешний IP-заголовок (шлюз–шлюз).</li>' +
          '</ul>' +
          '<p><strong>ACL и способы обхода (M19.2.1):</strong> Чрезмерная вера в ACL даёт <strong>ложное чувство безопасности</strong>. Пять способов обхода: (1) <strong>разведка (reconnaissance)</strong> — сканирование портов для выяснения правил, (2) <strong>поддельный IP источника (spoofed source IP)</strong>, (3) <strong>произвольные порты</strong>, (4) <strong>манипуляция полями заголовка</strong> (подделка TCP-флага <code>established</code>) и (5) <strong>новые техники</strong>, под которые не написаны правила. В примере курса: входящий <strong>ACL 112</strong> пускает из интернета только <code>echo-reply</code>, <code>source-quench</code> и <code>unreachable</code> (блокируя входящий <code>echo</code>), но исходящий <strong>ACL 114</strong> разрешает <code>echo</code>, <code>parameter-problem</code>, <code>packet-too-big</code> и <code>source-quench</code> — оставляя окно для <strong>ICMP-туннелирования</strong>! Нужны поведенческие средства: <strong>Cisco NGFW, AMP</strong>, почтовые и веб-фильтры.</p>',
        table: {
          captionEn: 'IPsec Components & ACL 112/114 Bypass Analysis',
          captionRu: 'Компоненты IPsec и разбор фильтрации ACL 112/114',
          headersEn: ['Technology / Protocol', 'Proto / Port / Mode', 'Security Provided', 'Limitation / Exam Trap'],
          headersRu: ['Технология / Протокол', 'Протокол / Порт / Режим', 'Что обеспечивает', 'Ограничение / Ловушка'],
          rows: [
            ['IPsec AH', 'IP Protocol 51', 'Integrity + Origin Auth (no encryption)', 'Cannot encrypt; breaks behind NAT'],
            ['IPsec ESP', 'IP Protocol 50', 'AES Confidentiality + Integrity + Auth', 'Works with NAT-T (UDP 4500); standard VPN choice'],
            ['IKEv1 / IKEv2', 'UDP 500 / 4500 (NAT-T)', 'Negotiates SAs via DH + Certs/PSK', 'IKEv2 reduces messages & adds mobility'],
            ['Transport vs Tunnel', 'Host-to-Host vs GW-to-GW', 'Payload only vs Full IP packet + new outer IP', 'Site-to-site VPNs use Tunnel mode'],
            ['ACL 112 (Inbound)', 'echo-reply, source-quench, unreachable', 'Blocks external ping initiation (echo denied)', 'Defeated by recon + spoofed IP; needs permit ip any any at end'],
            ['ACL 114 (Outbound)', 'echo, param-prob, pkt-too-big, quench', 'Allows internal ping & path diagnostics', 'Leaves outbound echo open -> ICMP tunneling risk']
          ]
        },
        code: {
          label: 'Cisco Course Example: Inbound ACL 112 & Outbound ACL 114 ICMP',
          content: '! ACL 112 — Inbound ICMP from Internet (permits replies/errors; denies echo request)\naccess-list 112 permit icmp any any echo-reply\naccess-list 112 permit icmp any any source-quench\naccess-list 112 permit icmp any any unreachable\naccess-list 112 deny icmp any any\naccess-list 112 permit ip any any\n\n! ACL 114 — Outbound ICMP from Inside 192.168.1.0/24 (leaves ICMP tunnel path via echo!)\naccess-list 114 permit icmp 192.168.1.0 0.0.0.255 any echo\naccess-list 114 permit icmp 192.168.1.0 0.0.0.255 any parameter-problem\naccess-list 114 permit icmp 192.168.1.0 0.0.0.255 any packet-too-big\naccess-list 114 permit icmp 192.168.1.0 0.0.0.255 any source-quench\naccess-list 114 deny icmp any any\naccess-list 114 permit ip any any'
        },
        trap: {
          en: 'Exam traps: (1) What makes VPN traffic confidential? -> ENCRYPTION (not encapsulation, authentication, or virtualization). (2) IPsec AH = NO encryption (proto 51); ESP = encryption (proto 50). (3) Inbound ICMP allowed by ACL 112 = echo-reply, source-quench ("squelch" in quiz), unreachable; denied = echo. (4) Learn what an ACL allows = reconnaissance; defeat an ACL = spoofed IPs. (5) Without "permit ip any any", implicit deny drops all non-ICMP traffic.',
          ru: 'Ловушки: (1) Конфиденциальность VPN даёт ШИФРОВАНИЕ (encryption), а не инкапсуляция или виртуализация. (2) IPsec AH (51) НЕ шифрует; шифрует ESP (50). (3) Входящие ICMP в ACL 112: разрешены echo-reply, source-quench, unreachable; запрещён echo. (4) Узнать правила ACL = reconnaissance; обойти ACL = spoofed IPs. (5) Без «permit ip any any» неявный deny отбросит весь остальной трафик.'
        },
        hook: {
          en: 'Tunnel = envelope inside an envelope; Encryption = opaque envelope. AH = transparent sealed envelope; ESP = opaque sealed envelope. ACL = guard with a pass list (can be tricked by reconnaissance and a forged pass).',
          ru: 'Туннель — конверт в конверте; шифрование — непрозрачный конверт. AH — прозрачный опечатанный пакет; ESP — непрозрачный опечатанный пакет. ACL — охранник со списком пропусков (обманывается разведкой и поддельным пропуском).'
        }
      },
      {
        id: 'm19-7',
        num: '19.7',
        titleEn: 'Evasion & Anonymization Technologies: NAT/PAT, Peer-to-Peer (P2P) & Tor Onion Routing',
        titleRu: 'Технологии сокрытия и анонимизации: NAT/PAT, Peer-to-Peer (P2P) и луковая маршрутизация Tor',
        en: '<p><strong>1. NAT and PAT (M19.2.2):</strong> Network Address Translation (NAT) and Port Address Translation (PAT / overload) map many private <strong>inside local</strong> IP addresses (e.g., <code>192.168.10.10</code>) to one or a few public <strong>inside global</strong> IP addresses (e.g., <code>209.165.200.226</code>), <strong>hiding individual inside IP addresses</strong> from external monitors. This creates a severe attribution blind spot—especially for <strong>NetFlow</strong>: because NetFlow flows are <strong>unidirectional</strong> and keyed on source/destination IP and port tuples, NAT breaks flow continuity right at the NAT gateway. Without saved <strong>NAT/PAT translation logs</strong> (<code>inside global IP:port + timestamp &rarr; inside local IP:port</code>) or Cisco flow-stitching products, an analyst receiving an ISP abuse alert for <code>209.165.200.226</code> cannot tell which of hundreds of internal hosts originated the attack.</p>' +
          '<p><strong>2. Peer-to-Peer (P2P) Networking (M19.2.4):</strong> Hosts act simultaneously as <strong>both client and server</strong> across three application categories: (1) <strong>File sharing</strong> (legacy Napster/Gnutella, <strong>BitTorrent</strong>, and <strong>Bitcoin</strong> using a P2P distributed transaction ledger), (2) <strong>Processor sharing</strong> (donating CPU cycles to distributed scientific/cancer/SETI projects), and (3) <strong>Instant Messaging (IM)</strong> (dedicated enterprise IM like Webex Teams is safer than public P2P IM). Security risks: unknown external users reach internal resources, P2P connects to many IPs over <strong>dynamic ports</strong> to <strong>circumvent firewalls</strong>, and shared files/clients frequently spread <strong>malware</strong> (file-sharing P2P should be banned on corporate LANs).</p>' +
          '<p><strong>3. Tor — Onion Routing (M19.2.4):</strong> A software platform and P2P network of volunteer relay nodes providing <strong>anonymous web browsing</strong>. At session start, the Tor browser builds a random circuit across entry (guard), middle, and exit relays, wrapping traffic in nested layers of encryption like an onion. Each relay peels only its own encryption layer to learn the next hop—meaning <strong>no single node knows the entire path</strong> (return traffic uses a fresh path). Crucially, traffic from the <strong>exit node to the destination website is unencrypted</strong> (unless the site uses HTTPS). For SOC analysts, Tor facilitates darknet criminal activity, provides resilient <strong>CnC</strong> channels, and defeats destination IP blocklists (only the next Tor relay IP is visible). Defenders flag/block public Tor guard relay IPs on NGFWs, though unlisted hidden <strong>Tor bridges</strong> can still bypass static lists.</p>',
        ru: '<p><strong>1. NAT и PAT (M19.2.2):</strong> Преобразование адресов (NAT) и портов (PAT) отображает множество внутренних адресов (<strong>inside local</strong>, например <code>192.168.10.10</code>) на один или несколько публичных адресов (<strong>inside global</strong>, например <code>209.165.200.226</code>), <strong>скрывая отдельные внутренние IP-адреса</strong>. Это больно бьёт по <strong>NetFlow</strong>: потоки NetFlow <strong>однонаправленны</strong> и определяются по адресам и портам, поэтому NAT «разрывает» поток на шлюзе. Без заранее сохранённых <strong>логов трансляций NAT/PAT</strong> (связка <code>внешний IP:порт + время &rarr; внутренний IP</code>) или продуктов «сшивания» потоков (flow stitching) невозможно вычислить виновный хост среди сотен сотрудников.</p>' +
          '<p><strong>2. Сети Peer-to-Peer (P2P, M19.2.4):</strong> Узлы выступают <strong>клиентом и сервером одновременно</strong>. Три категории: (1) <strong>обмен файлами</strong> (Napster, Gnutella, <strong>BitTorrent</strong> и <strong>Bitcoin</strong> с распределённым реестром транзакций), (2) <strong>распределённые вычисления</strong> (научные проекты) и (3) <strong>мессенджеры (IM)</strong> (корпоративный Webex Teams безопаснее публичных серверов). Угрозы: посторонние получают доступ к ресурсам сети, P2P использует множество IP и динамические порты для <strong>обхода файрволов</strong>, а файлы и клиенты часто заражены малварью (файлообменный P2P в корпоративной сети запрещают).</p>' +
          '<p><strong>3. Tor — луковая маршрутизация (M19.2.4):</strong> Программная платформа и P2P-сеть узлов-ретрансляторов для <strong>анонимного просмотра</strong> интернета. Браузер Tor строит случайную цепочку узлов (входной guard &rarr; промежуточный &rarr; выходной exit node), заворачивая трафик в слои шифрования как кожуру лука. Каждый узел снимает только свой слой и видит лишь следующий шаг — <strong>ни один узел не знает весь маршрут целиком</strong>. Важная деталь: от <strong>выходного узла (exit node) до конечного сайта трафик НЕ зашифрован</strong> (если сам сайт не использует HTTPS). Преступники используют Tor для даркнета и каналов CnC, так как списки блокировки IP не видят конечный адрес. Защитники блокируют публичные входные узлы на NGFW, хотя скрытые <strong>мосты (bridges)</strong> осложняют полную блокировку.</p>',
        table: {
          captionEn: 'NAT/PAT vs. P2P vs. Tor Security & Monitoring Impact',
          captionRu: 'Сравнение NAT/PAT, P2P и Tor по влиянию на мониторинг',
          headersEn: ['Technology', 'Primary Purpose', 'What It Hides / Causes', 'Analyst Countermeasure'],
          headersRu: ['Технология', 'Основное назначение', 'Что скрывает / Вызывает', 'Ответные меры аналитика'],
          rows: [
            ['NAT / PAT', 'Address translation (IP conservation)', 'Hides inside local IPs; breaks unidirectional NetFlow', 'Log NAT/PAT translations (IP:port:time); Cisco flow stitching'],
            ['P2P (BitTorrent, Bitcoin)', 'Decentralized file/CPU/IM sharing', 'Dynamic ports/IPs bypass firewall; spreads malware', 'Block file-sharing P2P via NGFW/AVC app policies'],
            ['Tor (Onion Routing)', 'Anonymous web browsing', 'Hides user identity & real destination; defeats blocklists', 'Flag/block public Tor guard nodes on NGFW; investigate any Tor hit']
          ]
        },
        trap: {
          en: 'Exam traps: (1) NAT/PAT complicates NetFlow by HIDING INSIDE IPs (NOT by changing MACs or encrypting payloads); NetFlow flows are UNIDIRECTIONAL. (2) Technologies used mainly on P2P = BitTorrent and Bitcoin (NOT Darknet, Snort, or Wireshark). (3) Tor purpose = anonymous browsing; unencrypted leg = exit node to destination. (4) NAT translates addresses; Tor provides anonymity.',
          ru: 'Ловушки: (1) NAT/PAT мешает NetFlow тем, что СКРЫВАЕТ ВНУТРЕННИЕ IP (не меняет MAC и не шифрует); потоки NetFlow ОДНОНАПРАВЛЕННЫ. (2) Технологии на базе P2P = BitTorrent и Bitcoin. (3) Назначение Tor — анонимный просмотр; незашифрованный участок — от exit node до цели. (4) NAT транслирует адреса, Tor даёт анонимность.'
        },
        hook: {
          en: 'NAT/PAT = one shared office switchboard number (need switchboard log to find who called). P2P = unguarded flea market where everyone buys and sells. Tor = onion of envelopes where the exit postman hands over an open letter.',
          ru: 'NAT/PAT — один общий телефонный номер на весь офис (без журнала АТС не узнать, кто звонил). P2P — барахолка без охраны. Tor — луковица из конвертов, где последний почтальон отдаёт открытое письмо.'
        }
      },
      {
        id: 'm19-8',
        num: '19.8',
        titleEn: 'Load Balancing (LBM Probes), NetFlow / IPFIX & Security Onion Visibility Ecosystem',
        titleRu: 'Балансировка нагрузки (LBM-пробы), NetFlow / IPFIX и видимость в Security Onion',
        en: '<p><strong>1. Load Balancing &amp; Monitoring False Positives (M19.2.5):</strong> Load balancing distributes incoming traffic across multiple servers or network paths to prevent overload. On the internet, <strong>DNS delegation</strong> maps one domain name (<code>www.example.com</code>) via an authoritative NS record to a load balancer that returns different server IP addresses (often across countries) depending on real-time load, often using <strong>sticky sessions</strong> (session persistence) to keep one client on the same backend server. Load balancing does <em>not</em> hide attacks—instead it makes <strong>normal traffic look suspicious</strong> in two ways: (1) a single logical web transaction appears in inbound logs under <strong>multiple IP addresses</strong>, and (2) <strong>Load Balancing Manager (LBM) devices send health probes</strong> to verify path and server availability, mimicking port scans or reconnaissance if the SOC analyst is unaware of the LBM.</p>' +
          '<p><strong>2. NetFlow &amp; IPFIX Visibility:</strong> NetFlow (Cisco) and <strong>IPFIX</strong> (the IETF open standard based on NetFlow v9) export unidirectional flow metadata (5–7 tuple + start/end timestamps + byte/packet counts) from routers to collectors (<code>nfcapd</code>, <code>nfdump</code>, Cisco Stealthwatch). Because packet headers stay unencrypted, NetFlow preserves visibility into <em>who talked to whom, when, and how much</em> even across HTTPS and TLS tunnels (e.g., catching lateral movement and exfiltration spikes).</p>' +
          '<p><strong>3. Security Onion Visibility Suite:</strong> Security Onion unifies complementary open-source engines on Ubuntu Linux to pierce evasion and tunneling:</p>' +
          '<ul>' +
          '<li><strong>Zeek (formerly Bro):</strong> behavior- and protocol-driven NIDS writing structured transaction/session logs (<code>conn.log</code>, <code>dns.log</code>, <code>http.log</code>, <code>ssl.log</code>)—ideal for spotting long/high-entropy DNS tunneling, HTTP anomalies, and TLS <strong>JA3</strong> client fingerprints.</li>' +
          '<li><strong>Snort &amp; Suricata:</strong> rule/signature-based NIDS/IPS alerting on known exploit signatures (iFrame injections, LOKI/ptunnel ICMP patterns, C&amp;C callbacks).</li>' +
          '<li><strong>Wireshark &amp; <code>tcpdump</code>:</strong> full packet capture (<code>.pcap</code>) inspection—revealing exact payload bytes inside DNS/ICMP tunnels, cleartext Telnet/HTTP vs. encrypted SSH/HTTPS via <code>Follow TCP Stream</code>, and carved files (extracted content).</li>' +
          '</ul>',
        ru: '<p><strong>1. Балансировка нагрузки и ложные тревоги (M19.2.5):</strong> Балансировка распределяет трафик между серверами и каналами во избежание перегрузки. В интернете применяется <strong>DNS-делегирование</strong>: авторитетный DNS делегирует запрос балансировщику, который выдаёт разные IP серверов (иногда в разных странах) и удерживает клиентов через <strong>sticky sessions</strong>. Балансировка не прячет атаки — она делает <strong>нормальный трафик похожим на подозрительный</strong> двумя способами: (1) одна веб-транзакция отображается сразу под <strong>несколькими IP-адресами</strong>, и (2) устройства <strong>LBM (Load Balancing Manager) рассылают проверочные пробы (health probes)</strong>, которые неосведомлённый аналитик принимает за сканирование портов.</p>' +
          '<p><strong>2. NetFlow и IPFIX:</strong> NetFlow (Cisco) и <strong>IPFIX</strong> (открытый стандарт IETF на основе NetFlow v9) экспортируют однонаправленные метаданные потоков (5–7 атрибутов + метки начала/конца + байты/пакеты) от экспортера на коллектор (<code>nfcapd</code>, <code>nfdump</code>, Cisco Stealthwatch). Так как IP/порты не шифруются, NetFlow сохраняет видимость (кто, с кем, когда, сколько) даже при HTTPS и TLS-туннелях.</p>' +
          '<p><strong>3. Экосистема видимости Security Onion:</strong> Объединяет взаимодополняющие инструменты на Ubuntu Linux:</p>' +
          '<ul>' +
          '<li><strong>Zeek (бывший Bro):</strong> поведенческий анализатор протоколов, пишущий структурированные логи (<code>conn.log</code>, <code>dns.log</code>, <code>http.log</code>, <code>ssl.log</code>) — находит длинные высокоэнтропийные DNS-туннели, HTTP-аномалии и TLS-отпечатки клиентов <strong>JA3</strong>.</li>' +
          '<li><strong>Snort и Suricata:</strong> сигнатурные NIDS/IPS для обнаружения известных эксплойтов (вредоносных iFrame, сигнатур ICMP-туннелей, CnC).</li>' +
          '<li><strong>Wireshark и <code>tcpdump</code>:</strong> полный захват пакетов (<code>.pcap</code>) — разбор сырых байтов внутри DNS/ICMP, сравнение открытого Telnet/HTTP с шифрованным SSH/HTTPS (<code>Follow TCP Stream</code>) и извлечение файлов.</li>' +
          '</ul>',
        table: {
          captionEn: 'Load Balancing & Security Onion Visibility Matrix',
          captionRu: 'Балансировка нагрузки и матрица видимости в Security Onion',
          headersEn: ['Component / Tool', 'Visibility Layer', 'Key Capability / Analyst Takeaway'],
          headersRu: ['Компонент / Инструмент', 'Уровень видимости', 'Ключевая возможность / Вывод для аналитика'],
          rows: [
            ['Load Balancing (LBM)', 'DNS delegation + Server health probes', 'LBM probes look like port scans; 1 transaction -> multiple IPs'],
            ['NetFlow / IPFIX', 'Unidirectional L3/L4 flow metadata', 'Survives HTTPS; maps lateral movement & byte spikes'],
            ['Zeek (Bro)', 'Protocol logs (conn, dns, http, ssl)', 'Spots DNS entropy/length anomalies & JA3 TLS fingerprints'],
            ['Snort / Suricata', 'Rule/signature NIDS/IPS', 'Matches known payloads (needs SSL decryption for HTTPS)'],
            ['Wireshark / tcpdump', 'Full PCAP headers + payload', 'Follow TCP Stream; inspects raw DNS/ICMP tunnel bytes']
          ]
        },
        trap: {
          en: 'Exam traps: (1) Problem when deploying a new load balancer = LBM probe messages may look suspicious ("Load Branching" in CYU 19.2.6 is a fake option!). (2) Load balancing makes NORMAL traffic look suspicious—it does not hide attacks. (3) NetFlow is metadata, not payload, and works over HTTPS.',
          ru: 'Ловушки: (1) Проблема нового балансировщика = проверочные сообщения LBM выглядят подозрительно («Load Branching» в CYU 19.2.6 — выдуманный вариант!). (2) Балансировка делает НОРМАЛЬНЫЙ трафик подозрительным. (3) NetFlow — это метаданные без payload, работающие и поверх HTTPS.'
        },
        hook: {
          en: 'Load balancer = restaurant host seating guests and checking the kitchen every 5 minutes (an unaware guard thinks the host is casing the place). Zeek = translator; Snort = wanted-poster guard; Wireshark = microscope.',
          ru: 'Балансировщик — администратор ресторана, регулярно проверяющий кухню (незнакомый охранник примет обход за разведку). Zeek — переводчик; Snort — сторож с ориентировками; Wireshark — микроскоп.'
        }
      },
      {
        id: 'm19-9',
        num: '19.9',
        titleEn: '@Apollo SOC Shift Walkthrough & Teacher Oral Defense Q&As',
        titleRu: 'Сквозной кейс «Смена в SOC @Apollo» и устные вопросы преподавателя',
        en: '<p><strong>A Complete SOC Analyst Shift at @Apollo (Oral Exam Storytelling Template):</strong></p>' +
          '<ul>' +
          '<li><strong>08:00–08:40 — SIEM, Syslog &amp; NTP (19.1.1–2):</strong> All routers, firewalls, and servers forward syslog (<strong>UDP 514</strong>) to the central server, synchronized via one <strong>NTP</strong> server (<strong>UDP 123</strong>) so events align to the second. A switch logging 3 hours off triggers an NTP integrity check (possible clock tampering to break correlation).</li>' +
          '<li><strong>09:30 — DNS Exfiltration (19.1.3):</strong> An accounting laptop fires thousands of long random subdomains (<code>aW4gcGxh....example.com</code>). Recognized as DNS exfiltration, blocked via <strong>Cisco Umbrella</strong>, and the laptop is isolated.</li>' +
          '<li><strong>10:15 — Email Entry &amp; Retrospective Analysis (19.1.5):</strong> Investigation shows the malware arrived yesterday via an <strong>IMAP</strong> attachment; the file is recovered and sent to a sandbox, followed by <strong>retrospective analysis</strong>.</li>' +
          '<li><strong>11:00–12:00 — Web &amp; ICMP Tunneling (19.1.4, 19.1.6, 19.2.1):</strong> <strong>Web Reputation filtering</strong> blocks an invisible iFrame from an untrusted URL on a partner site. Meanwhile, a server sends oversized outbound pings—permitted by <strong>ACL 114</strong>—revealing potential ICMP tunneling (LOKI/ptunnel), so the outbound ACL is tightened.</li>' +
          '<li><strong>13:30–15:30 — PAT, P2P, Tor &amp; LBM (19.2.2, 19.2.4–5):</strong> An ISP reports an attack from shared PAT inside global <code>209.165.200.226</code>—<strong>NAT translation logs</strong> pinpoint the exact inside local host. NGFW flags BitTorrent (P2P banned) and Tor relays (investigation triggered). An IDS "server scan" alert turns out to be <strong>LBM health probes</strong> from a new load balancer and is whitelisted.</li>' +
          '<li><strong>16:30 — Encryption Blind Spots (19.1.4, 19.2.3):</strong> Analyst recommends boundary <strong>SSL inspection</strong> (Cisco SSL Appliance) with privacy exceptions plus NetFlow/Zeek metadata monitoring.</li>' +
          '</ul>' +
          '<p><strong>High-Frequency Teacher Oral Defense Q&amp;As (Exam M19):</strong></p>' +
          '<ul>' +
          '<li><strong>Q: Why do attackers favour DNS, HTTPS, email, and ping?</strong><br>A: Every enterprise relies on them and cannot simply block them. High traffic volume leads to softer policies and lighter inspection, letting attackers hide contraband inside legitimate traffic streams.</li>' +
          '<li><strong>Q: NAT, VPN, and Tor all "hide" something—what exactly does each hide?</strong><br>A: <strong>NAT/PAT</strong> hides <em>inside IP addresses</em> (and breaks unidirectional NetFlow). <strong>VPN/encryption</strong> hides <em>packet contents</em>. <strong>Tor</strong> hides <em>user identity and real destination</em>. Load balancing hides nothing—it makes legitimate traffic look suspicious.</li>' +
          '<li><strong>Q: Why aren’t static ACL rules enough today, requiring behavioral analysis?</strong><br>A: Modern attacks ride on <em>permitted</em> protocols (DNS queries, HTTPS, email, outbound ICMP echo in ACL 114). Static permit/deny rules cannot block them or prevent recon/spoofing; only behavioral analytics (NGFW, AMP, Zeek, NetFlow baselines, SIEM) catch abnormal lengths, entropy, timing, and volume.</li>' +
          '</ul>',
        ru: '<p><strong>Сквозной рассказ для устного экзамена — «Смена аналитика SOC в @Apollo»:</strong></p>' +
          '<ul>' +
          '<li><strong>08:00–08:40 — SIEM, Syslog и NTP (19.1.1–2):</strong> Роутеры, файрволы и серверы шлют syslog (<strong>UDP 514</strong>) на центральный сервер, а единое время от <strong>NTP</strong> (<strong>UDP 123</strong>) выстраивает события по секундам. Сдвиг логов одного коммутатора на 3 часа запускает проверку NTP (риск подмены времени для срыва корреляции).</li>' +
          '<li><strong>09:30 — DNS-эксфильтрация (19.1.3):</strong> Ноутбук бухгалтерии шлёт тысячи длинных случайных поддоменов (<code>aW4gcGxh....example.com</code>). Домен блокируется через <strong>Cisco Umbrella</strong>, хост изолируется.</li>' +
          '<li><strong>10:15 — Почта и ретроспективный анализ (19.1.5):</strong> Выясняется, что малварь пришла вчера во вложении по <strong>IMAP</strong>; файл восстанавливают для песочницы и проводят <strong>ретроспективный анализ</strong>.</li>' +
          '<li><strong>11:00–12:00 — iFrame и ICMP-туннель (19.1.4, 19.1.6, 19.2.1):</strong> <strong>Web Reputation filtering</strong> блокирует невидимый iFrame с чужого URL. Сервер шлёт крупные исходящие ping-пакеты — окно открыто в <strong>ACL 114</strong>, правило ужесточают против ICMP-туннелей (LOKI/ptunnel).</li>' +
          '<li><strong>13:30–15:30 — PAT, P2P, Tor и LBM (19.2.2, 19.2.4–5):</strong> Провайдер жалуется на общий адрес PAT <code>209.165.200.226</code> — по <strong>логам трансляций NAT</strong> находят конкретный внутренний хост. NGFW ловит BitTorrent (запрещён политикой) и Tor (расследование). Тревога «сканирование серверов» оказывается пробами нового балансировщика (<strong>LBM probes</strong>) и исключается.</li>' +
          '<li><strong>16:30 — Слепые зоны шифрования (19.1.4, 19.2.3):</strong> В отчёте рекомендуется SSL-инспекция на периметре (Cisco SSL Appliance) с учётом приватности и анализ метаданных (NetFlow/Zeek).</li>' +
          '</ul>' +
          '<p><strong>Главные устные вопросы преподавателя (защита M19):</strong></p>' +
          '<ul>' +
          '<li><strong>В: Почему атакующие так любят DNS, HTTPS, почту и ping?</strong><br>О: Это обязательные для работы сети протоколы, которые нельзя просто запретить. Трафика много, политики мягче — контрабанда легко маскируется в потоке легальных грузов.</li>' +
          '<li><strong>В: NAT, VPN и Tor что-то «прячут» — что именно каждая технология?</strong><br>О: <strong>NAT/PAT</strong> скрывает <em>внутренние IP-адреса</em> (и рвёт однонаправленные потоки NetFlow). <strong>VPN/шифрование</strong> скрывает <em>содержимое</em>. <strong>Tor</strong> скрывает <em>личность пользователя и конечный адрес назначения</em>. Балансировка ничего не прячет, а делает нормальный трафик подозрительным.</li>' +
          '<li><strong>В: Почему одних правил ACL недостаточно и нужен поведенческий анализ?</strong><br>О: Атаки идут через <em>разрешённые</em> протоколы (DNS, HTTPS, почта, исходящий ICMP в ACL 114), а сами ACL обходятся разведкой и спуфингом. Атаки выдаёт поведение: длина имён, энтропия, частота, объём, время — отсюда NGFW, AMP, Zeek, NetFlow и SIEM.</li>' +
          '</ul>',
        table: {
          captionEn: 'M19 Oral Defense Quick Keyword → Answer Map',
          captionRu: 'Шпаргалка устной защиты M19: Ключевое слово → Точный ответ',
          headersEn: ['Decisive Exam Keyword / Clue', 'Exact Answer', 'Why'],
          headersRu: ['Решающее слово / Подсказка', 'Точный ответ', 'Почему'],
          rows: [
            ['Central logging (UDP 514) / prevent exploits', 'Syslog / syslog-ng', 'Logs reveal slow exfiltration'],
            ['Corrupted timestamps break correlation / DDoS 123', 'NTP (UDP 123)', 'Consistent clocks align syslog events'],
            ['Data hidden in QUERY messages / CnC name res', 'DNS (UDP/TCP 53)', 'Subdomain encoding (Base64/Hex/8-bit); Umbrella'],
            ['Invisible iFrame / different URL', 'HTTP (TCP 80)', 'Plaintext web; Cisco Web Reputation filtering'],
            ['Challenges decoding packet captures', 'HTTPS (TCP 443)', 'End-to-end encryption (protects transit only)'],
            ['Brings malware INTO network -> next step', 'IMAP (POP3) -> Retrospective analysis', 'Inbound mail downloads attachments; SMTP goes out'],
            ['Files out inside ping packets / inside blind spot', 'ICMP tunneling (LOKI, ptunnel)', 'Outbound echo permitted by ACL 114'],
            ['Defeated by spoofed IPs / learned via recon', 'ACL (112 permits reply/quench/unreach)', 'Stateless header filter -> false sense of security'],
            ['Complicates NetFlow (unidirectional)', 'NAT / PAT', 'Hides inside local IPs behind inside global IP'],
            ['Makes VPN confidential / P2P / Tor / LBM', 'Encryption / BitTorrent+Bitcoin / Anonymous / LBM probes', 'Distinguish hiding contents vs identity vs probes']
          ]
        },
        hook: {
          en: 'Attacker = smuggler hiding cargo inside customs-approved trucks (DNS, HTTPS, email, ping); SOC analyst = customs officer piercing tinted windows (SSL Appliance), shared license plates (NAT logs), and onion envelopes (Tor guard alerts).',
          ru: 'Атакующий — контрабандист в разрешённых фурах (DNS, HTTPS, почта, ping); аналитик SOC — таможенник, просвечивающий тонировку (SSL Appliance), общие номера (логи NAT) и луковые конверты (уведомления о Tor).'
        }
      }
    ],
    quiz: [
      {
        qEn: 'Contrast a passive Network TAP vs. SPAN, RSPAN, and ERSPAN, and explain when to use an inline IPS versus a passive IDS.',
        qRu: 'Сравните пассивный Network TAP со SPAN, RSPAN и ERSPAN, а также объясните выбор между inline IPS и пассивным IDS.',
        aEn: 'A Network TAP is a passive physical splitter delivering a 100% lossless copy (including malformed L1/2 frames) without CPU overhead. SPAN mirrors ports in switch software (RSPAN uses an L2 remote-span VLAN; ERSPAN uses L3 GRE tunnels) and can drop packets under congestion. A passive IDS observes out-of-band without outage risk; an inline IPS sits in the path to actively drop attacks.',
        aRu: 'Network TAP — пассивный физический ответвитель со 100% копией без потерь (включая битые кадры L1/2) и без нагрузки на CPU. SPAN зеркалирует трафик программно (RSPAN — через L2 VLAN, ERSPAN — в GRE через L3) и теряет пакеты при перегрузке. Пассивный IDS работает вне разрыва (out-of-band) без риска простоя, а inline IPS стоит в разрыве канала для мгновенной блокировки.'
      },
      {
        qEn: 'What are the ports and security threats for Syslog, NTP, and SNMPv1/v2c vs. SNMPv3?',
        qRu: 'Назовите порты и угрозы безопасности для Syslog, NTP и SNMPv1/v2c по сравнению с SNMPv3.',
        aEn: 'Syslog (UDP 514) is targeted by blocking log transfer, tampering/deleting logs, or breaking logging software (mitigated by syslog-ng). NTP (UDP 123) suffers time corruption (breaking event correlation) and amplification DDoS (monlist). SNMP (UDP 161 polling / 162 traps) exposes plaintext community strings in v1/v2c; only SNMPv3 authPriv adds SHA authentication and AES encryption.',
        aRu: 'Syslog (UDP 514) атакуют блокировкой доставки, подделкой/удалением логов или взломом ПО (защита — syslog-ng). В NTP (UDP 123) портят время для срыва корреляции или проводят DDoS (monlist). В SNMP (UDP 161/162) версии v1/v2c шлют community открытым текстом; лишь SNMPv3 authPriv даёт аутентификацию SHA и шифрование AES.'
      },
      {
        qEn: 'How does DNS exfiltration work, what red flags expose it, and how does DGA differ from Fast-Flux DNS?',
        qRu: 'Как работает DNS-эксфильтрация, какие признаки её выдают и чем DGA отличается от Fast-Flux DNS?',
        aEn: 'Malware encodes stolen data (Base64, Hex, 8-bit binary) into subdomains of DNS queries to an attacker-controlled nameserver. Red flags include unusually long, high-entropy/random subdomains and query spikes in DNS proxy logs (blocked by Cisco Umbrella). DGA generates thousands of domain names algorithmically to locate a live CnC, whereas Fast-Flux rotates many botnet IPs with low TTLs under one domain.',
        aRu: 'Малварь кодирует данные (Base64, Hex, 8-bit binary) в поддомены DNS-запросов к NS-серверу злоумышленника. Признаки: аномально длинные, случайные (высокоэнтропийные) поддомены и всплески запросов в логах DNS-прокси (блокируется Cisco Umbrella). DGA алгоритмически перебирает тысячи имён доменов для связи с CnC, а Fast-Flux быстро меняет множество IP с малым TTL под одним доменом.'
      },
      {
        qEn: 'Why does HTTPS complicate packet captures without securing the web server, and how does TLS 1.3 improve on TLS 1.2?',
        qRu: 'Почему HTTPS усложняет анализ захватов пакетов, не защищая сам веб-сервер, и чем TLS 1.3 лучше TLS 1.2?',
        aEn: 'HTTPS inserts SSL/TLS end-to-end encryption between HTTP and TCP, protecting data in transit only (the web server itself remains vulnerable to app/OS flaws) while hiding payloads from packet captures (addressed by Cisco SSL Appliance decryption). TLS 1.3 cuts handshakes to 1-RTT (4 steps), removes static RSA/CBC/RC4/MD5/SHA-1, and mandates ephemeral (EC)DHE Forward Secrecy and AEAD ciphers.',
        aRu: 'HTTPS добавляет сквозное шифрование SSL/TLS между HTTP и TCP: оно защищает трафик только в пути (сам сервер не защищён), скрывая содержимое в PCAP (нужен Cisco SSL Appliance). TLS 1.3 сокращает рукопожатие до 1 RTT (4 шага), удаляет статический RSA, CBC, RC4, MD5 и SHA-1, делая обязательными эфемерный (EC)DHE (Forward Secrecy) и шифры AEAD.'
      },
      {
        qEn: 'Distinguish SMTP vs. IMAP/POP3 security risks, and explain ICMP tunneling and why outbound ICMP is a blind spot.',
        qRu: 'Разграничьте угрозы SMTP и IMAP/POP3, а также объясните ICMP-туннелирование и слепую зону исходящего ICMP.',
        aEn: 'SMTP (outbound) is abused for data exfiltration (Sony Pictures 2014); IMAP/POP3 (inbound) deliver malware attachments into hosts, triggering retrospective analysis upon detection. ICMP tunneling (LOKI, ptunnel) hides stolen files inside Echo Request/Reply payloads; outbound ICMP is often overlooked because ACLs (like ACL 114) permit internal ping diagnostics while focusing defenses on inbound ICMP.',
        aRu: 'SMTP (исходящий) применяют для выноса данных (Sony Pictures 2014); IMAP/POP3 (входящие) заносят вредоносные вложения на хост, после чего проводят ретроспективный анализ. ICMP-туннелирование (LOKI, ptunnel) прячет файлы в поле данных Echo-пакетов; исходящий ICMP часто упускают из виду, так как ACL (например, ACL 114) разрешают внутренний ping, фокусируясь на защите от входящего ICMP.'
      },
      {
        qEn: 'Compare IPsec AH vs. ESP, Transport vs. Tunnel mode, and explain what gives a VPN its confidentiality.',
        qRu: 'Сравните IPsec AH и ESP, режимы Transport и Tunnel, и объясните, что именно даёт VPN конфиденциальность.',
        aEn: 'Encryption (not encapsulation or virtualization) provides VPN confidentiality. IPsec AH (IP proto 51) offers integrity and origin authentication only—no encryption, incompatible with NAT. ESP (IP proto 50) adds AES encryption plus integrity and supports NAT-T (UDP 4500). Transport mode encrypts only L4+ payloads (host-to-host); Tunnel mode encrypts the entire original IP packet inside a new outer IP header (gateway-to-gateway).',
        aRu: 'Конфиденциальность VPN обеспечивает шифрование (encryption), а не инкапсуляция или виртуализация. IPsec AH (протокол 51) даёт только целостность и аутентификацию без шифрования и ломается за NAT. ESP (протокол 50) добавляет шифрование AES и совместим с NAT-T (UDP 4500). Transport mode шифрует только нагрузку L4+, а Tunnel mode шифрует весь исходный IP-пакет под новым внешним IP-заголовком.'
      },
      {
        qEn: 'In Cisco’s ACL 112 and ACL 114 example, which ICMP types are allowed inbound, and how do attackers defeat ACLs?',
        qRu: 'В примере курса с ACL 112 и ACL 114 какие типы ICMP разрешены на вход и как атакующие обходят ACL?',
        aEn: 'Inbound ACL 112 permits echo-reply, source-quench, and unreachable from the internet while denying echo requests. Attackers discover permitted rules via reconnaissance (port scanning) and bypass stateless ACLs using spoofed source IPs, arbitrary ports, and manipulated TCP flags (e.g., established).',
        aRu: 'Входящий ACL 112 разрешает из интернета echo-reply, source-quench и unreachable, запрещая echo. Атакующие выясняют правила с помощью разведки (сканирования портов) и обходят ACL поддельными IP источника (spoofed IP), произвольными портами и подменой TCP-флага established.'
      },
      {
        qEn: 'Contrast how NAT/PAT, P2P, Tor, and Load Balancing impact SOC monitoring and NetFlow.',
        qRu: 'Сравните, как NAT/PAT, P2P, Tor и балансировка нагрузки влияют на мониторинг SOC и NetFlow.',
        aEn: 'NAT/PAT hides internal IPs behind a shared public IP, breaking unidirectional NetFlow unless NAT translation logs or flow stitching exist. P2P (BitTorrent, Bitcoin) uses dynamic ports/IPs to bypass firewalls and spread malware. Tor uses layered onion routing for anonymous browsing (exit-node-to-destination leg is unencrypted without HTTPS), defeating IP blocklists. Load balancing makes normal traffic look suspicious via multiple IPs per transaction and LBM health probes.',
        aRu: 'NAT/PAT прячет внутренние IP за общим внешним адресом и разрывает однонаправленные потоки NetFlow (нужны логи NAT). P2P (BitTorrent, Bitcoin) обходит файрволы динамическими портами и разносит малварь. Tor даёт анонимный просмотр через луковую маршрутизацию (от exit node до цели трафик открыт без HTTPS), обходя списки блокировки IP. Балансировка нагрузки делает легальный трафик подозрительным из-за множества IP и проверочных проб LBM.'
      }
    ]
  });
})();
