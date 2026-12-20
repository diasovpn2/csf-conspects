(function () {
  'use strict';

  window.CSF_TOPICS = window.CSF_TOPICS || [];

  window.CSF_TOPICS.push(
    {
      id: 'lec08',
      part: 'part6',
      code: 'L08',
      lectures: ['L08'],
      titleEn: 'Lecture 8 — Basic Cryptography: How Encryption Works in Plain Words',
      titleRu: 'Лекция 8 — Основы криптографии: как работает шифрование простыми словами',
      summaryEn: 'Comprehensive conspect of KBTU Lecture 8 (Prof. Assel K. Mukasheva): Cryptology (Cryptography + Cryptanalysis), CIA + Non-repudiation, Caesar cipher & Kerckhoffs principle, Symmetric (AES, ChaCha20) vs. Asymmetric (RSA, ECC) vs. Hashing (SHA-256, SHA-3), Diffie-Hellman paint analogy & TLS 1.3 4-step hybrid handshake, MD5/SHA-1 collisions, salted slow password hashing (bcrypt/scrypt/Argon2, Hive Systems 2025), digital signatures & Kazakhstan EDS (NCC of RK), PKI + CA/Browser Forum Ballot SC-081 (47-day certs by 2029) + KZ National Security Certificate, E2EE & Salt Typhoon (2024), and Post-Quantum Cryptography (NIST FIPS 203/204/205, Gidney 2025, NIST IR 8547).',
      summaryRu: 'Подробный конспект лекции 8 КБТУ (проф. А.К. Мукашева): криптология (криптография + криптоанализ), CIA + неотказуемость, шифр Цезаря и принцип Керкгоффса, симметричное (AES, ChaCha20), асимметричное (RSA, ECC) шифрование и хеширование (SHA-256, SHA-3), аналогия Диффи — Хеллмана с красками и 4-шаговое гибридное рукопожатие TLS 1.3, коллизии MD5/SHA-1, медленные хеши паролей с солью (bcrypt/scrypt/Argon2, Hive Systems 2025), ЭЦП и НУЦ РК, PKI + Ballot SC-081 (сокращение сертификатов до 47 дней к 2029 г.) + Национальный сертификат безопасности РК, E2EE и инцидент Salt Typhoon (2024), а также постквантовая криптография (NIST FIPS 203/204/205, оценка Gidney 2025, NIST IR 8547).',
      tags: ['l08', 'cryptography', 'aes', 'rsa', 'ecc', 'sha-256', 'tls-1.3', 'diffie-hellman', 'argon2', 'eds-ncc', 'pki', 'sc-081', 'pqc', 'fips-203'],
      sections: [
        {
          id: 'lec08-1',
          num: '8.1',
          titleEn: 'Cryptology Foundations, Classical Ciphers & Kerckhoffs’s Principle',
          titleRu: 'Основы криптологии, классические шифры и принцип Керкгоффса',
          en: '<p><strong>Cryptology</strong> is the overarching science of secret communication, divided into two complementary branches: <strong>Cryptography</strong> (designing mathematical methods to protect information) and <strong>Cryptanalysis</strong> (analyzing and breaking cryptographic systems to find weaknesses). Modern cryptography supports four core security properties: the classic <strong>CIA Triad</strong> (Confidentiality, Integrity, Availability) plus <strong>Non-repudiation</strong>—mathematical proof that a sender created and transmitted a message and cannot later deny doing so.</p>' +
              '<p><strong>Classical Ciphers &amp; Frequency Analysis:</strong> The <strong>Caesar cipher</strong> shifts every letter of the alphabet by a fixed offset (for the 26-letter English alphabet, there are only <strong>25 non-trivial keys</strong>). It fails both brute-force checking (25 tries) and <strong>frequency analysis</strong>: in English text, the letter <code>E</code> appears roughly 12.7% of the time, so the most frequent ciphertext letter almost immediately reveals the shift key.</p>' +
              '<p><strong>Kerckhoffs’s Principle (1883):</strong> A cryptosystem must remain secure even if everything about the system—except the secret key—is public knowledge. Relying on a secret algorithm ("security through obscurity") fails because algorithms leak via reverse engineering, insiders, or captured devices, whereas a compromised key can simply be rotated.</p>',
          ru: '<p><strong>Криптология</strong> — наука о скрытой и защищённой передаче информации, состоящая из двух направлений: <strong>криптографии</strong> (разработка методов защиты) и <strong>криптоанализа</strong> (исследование и взлом шифров для поиска уязвимостей). Криптография обеспечивает классическую <strong>триаду CIA</strong> (конфиденциальность, целостность, доступность) и четвёртое свойство — <strong>неотказуемость (Non-repudiation)</strong>, не позволяющую отправителю отрицать факт отправки или авторства сообщения.</p>' +
              '<p><strong>Классические шифры и частотный анализ:</strong> <strong>Шифр Цезаря</strong> сдвигает каждую букву алфавита на фиксированное число позиций; для 26-буквенного латинского алфавита существует всего <strong>25 нетривиальных ключей</strong>. Такой шифр мгновенно взламывается не только перебором, но и <strong>частотным анализом</strong>: в английском языке самой частой буквой является <code>E</code> (~12,7%), поэтому самый частый символ шифротекста сразу выдаёт величину сдвига.</p>' +
              '<p><strong>Принцип Керкгоффса (1883):</strong> криптосистема должна оставаться стойкой даже при условии, что противнику полностью известен алгоритм шифрования — секретным должен оставаться только <strong>ключ</strong>. Ставка на секретность алгоритма («безопасность через неясность») ненадёжна: алгоритм можно восстановить реверс-инжинирингом, тогда как скомпрометированный ключ легко заменить.</p>',
          trap: {
            en: 'Exam Trap: Confusing "security through obscurity" with Kerckhoffs’s principle. Modern standards (AES, SHA-256, ML-KEM) are 100% public so cryptographers worldwide can test them; only the key is secret.',
            ru: 'Ловушка экзамена: путать «безопасность через неясность» с принципом Керкгоффса. Современные алгоритмы (AES, SHA-256, ML-KEM) полностью открыты для мировой проверки — в секрете хранится только ключ.'
          },
          hook: {
            en: 'Memory Hook: Cryptology = Crypto-graphy (make) + Crypto-analysis (break); Caesar = 25 keys + letter E; Kerckhoffs = Open algorithm, secret KEY.',
            ru: 'Крючок: Криптология = криптография (создаём) + криптоанализ (ломаем); Цезарь = 25 ключей и буква E; Керкгоффс = открытый алгоритм, секретный КЛЮЧ.'
          }
        },
        {
          id: 'lec08-2',
          num: '8.2',
          titleEn: 'Three Cryptographic Families: Symmetric, Asymmetric & Hashing + TLS 1.3 Handshake',
          titleRu: 'Три семейства криптографии: симметричная, асимметричная, хеширование и рукопожатие TLS 1.3',
          en: '<p>Modern cryptography relies on three distinct families of primitives, each solving a different engineering problem:</p>' +
              '<ul>' +
                '<li><strong>Symmetric Encryption (<code>AES</code>, <code>ChaCha20</code>):</strong> Uses a single shared secret key for both encryption and decryption. Extremely fast in hardware and software, ideal for bulk data (disks, video streams, HTTPS payloads). Its classic limitation is key distribution: for <em>n</em> participants needing private pairwise channels, the number of keys grows quadratically as <code>n(n - 1) / 2</code> (e.g., 1,000 users require 499,500 keys).</li>' +
                '<li><strong>Asymmetric (Public-Key) Encryption (<code>RSA</code>, <code>ECC</code>):</strong> Uses a mathematically linked key pair—a <strong>public key</strong> (freely shared to encrypt or verify signatures) and a <strong>private key</strong> (kept strictly secret to decrypt or sign). Solves the key-distribution problem, but is orders of magnitude slower than symmetric encryption.</li>' +
                '<li><strong>Cryptographic Hashing (<code>SHA-256</code>, <code>SHA-3</code>):</strong> A <em>one-way</em> mathematical function mapping arbitrary-length input into a fixed-length digest (256 bits for SHA-256). Has no decryption key; provides integrity verification, avalanche effect (1-bit input change scrambles ~50% of output bits), preimage resistance, and collision resistance.</li>' +
              '</ul>' +
              '<p><strong>Diffie-Hellman Key Exchange (Paint Analogy):</strong> Alice and Bob start with a public base color (yellow). Each secretly mixes in a private color (red for Alice, blue for Bob) and exchanges the resulting public mixtures over an insecure channel. Neither Eve nor anyone watching can un-mix the paint to recover the private colors. Alice adds her private red to Bob’s mixture, and Bob adds his private blue to Alice’s mixture—both independently arrive at the exact same shared secret brown color.</p>' +
              '<p><strong>TLS 1.3 4-Step Hybrid Handshake:</strong> Real protocols combine asymmetric speed-of-trust with symmetric bulk speed: (1) <em>ClientHello</em> sends supported ciphers and an ephemeral key share; (2) <em>ServerHello</em> returns chosen cipher, server key share, digital certificate, and signature; (3) both sides derive the shared symmetric session key via Ephemeral Diffie-Hellman (ECDHE) and verify the server’s identity; (4) all application data flows encrypted with fast symmetric AEAD (<code>AES-GCM</code> or <code>ChaCha20-Poly1305</code>).</p>',
          ru: '<p>Современная криптография опирается на три класса примитивов, решающих разные задачи:</p>' +
              '<ul>' +
                '<li><strong>Симметричное шифрование (<code>AES</code>, <code>ChaCha20</code>):</strong> один общий секретный ключ используется и для шифрования, и для расшифровки. Работает очень быстро и подходит для больших объёмов данных (диски, трафик). Главная проблема — распределение ключей: для <em>n</em> участников при попарной связи требуется <code>n(n - 1) / 2</code> ключей (для 1000 человек — 499 500 ключей).</li>' +
                '<li><strong>Асимметричное шифрование (<code>RSA</code>, <code>ECC</code>):</strong> пара математически связанных ключей — <strong>открытый (public)</strong> для шифрования или проверки подписи и <strong>закрытый (private)</strong> для расшифровки или создания подписи. Решает проблему доставки ключей, но работает в сотни раз медленнее симметричного.</li>' +
                '<li><strong>Криптографическое хеширование (<code>SHA-256</code>, <code>SHA-3</code>):</strong> <em>односторонняя</em> функция без ключа расшифровки, сжимающая данные любого размера в дайджест фиксированной длины. Обеспечивает проверку целостности, лавинный эффект (изменение 1 бита входа меняет ~50% битов хеша) и стойкость к подбору прообраза и коллизиям.</li>' +
              '</ul>' +
              '<p><strong>Протокол Диффи — Хеллмана (аналогия с красками):</strong> Алиса и Боб берут общий открытый цвет (жёлтый). Каждый тайно подмешивает свой секретный цвет (красный у Алисы, синий у Боба) и пересылает получившуюся смесь по открытому каналу. Перехватчик не может «разделить» краску обратно. Затем Алиса добавляет свой красный к смеси Боба, а Боб — свой синий к смеси Алисы: оба получают одинаковый секретный оттенок.</p>' +
              '<p><strong>Гибридное рукопожатие TLS 1.3 (4 шага):</strong> (1) <em>ClientHello</em> — клиент отправляет список шифров и свой эфемерный ключ; (2) <em>ServerHello</em> — сервер отвечает выбранным шифром, своим ключом, сертификатом и подписью; (3) обе стороны вычисляют общий симметричный ключ сеанса (через ECDHE) и проверяют подлинность сервера; (4) основной трафик шифруется быстрым симметричным алгоритмом (<code>AES-GCM</code> или <code>ChaCha20-Poly1305</code>).</p>',
          table: {
            captionEn: 'Comparison of Symmetric, Asymmetric & Hashing Primitives',
            captionRu: 'Сравнение симметричной, асимметричной криптографии и хеширования',
            headersEn: ['Family', 'Key Structure', 'Algorithms', 'Primary Use Case & Key Property'],
            headersRu: ['Семейство', 'Ключи', 'Алгоритмы', 'Основное применение и особенность'],
            rows: [
              ['Symmetric', '1 shared secret key', 'AES, ChaCha20', 'Fast bulk encryption; n(n-1)/2 key-sharing problem'],
              ['Asymmetric', 'Public + Private key pair', 'RSA, ECC (ECDH/ECDSA)', 'Key exchange & digital signatures; slow for bulk data'],
              ['Hashing', 'No key (one-way)', 'SHA-256, SHA-3', 'Fixed-size integrity digest; irreversible']
            ]
          },
          code: {
            label: 'TLS 1.3 Hybrid Flow & Pairwise Key Formula',
            content: 'Pairwise Symmetric Keys = n * (n - 1) / 2   (n=10 -> 45 keys; n=1000 -> 499,500 keys)\n\nTLS 1.3 4-Step Hybrid Handshake:\n1. ClientHello  -> supported cipher suites + client ECDHE key share\n2. ServerHello  -> chosen suite + server ECDHE key share + Certificate + CertVerify\n3. Key Derive   -> both derive shared symmetric session key + Finished MAC\n4. App Traffic  -> fast symmetric AEAD (AES-GCM / ChaCha20-Poly1305)'
          }
        },
        {
          id: 'lec08-3',
          num: '8.3',
          titleEn: 'Broken Hashes (MD5, SHA-1) & Salted Slow Password Storage (Hive Systems 2025)',
          titleRu: 'Скомпрометированные хеши (MD5, SHA-1) и безопасное хранение паролей (соль + Argon2, Hive Systems 2025)',
          en: '<p><strong>Why MD5 &amp; SHA-1 Are Obsolete:</strong> A collision occurs when two different inputs produce the exact same hash digest (<code>H(m1) = H(m2)</code>). Legacy hash functions are cryptographically broken:</p>' +
              '<ul>' +
                '<li><strong>MD5 (Flame Malware, 2012):</strong> Attackers used a chosen-prefix MD5 collision to forge a legitimate-looking Microsoft Terminal Server Licensing certificate, allowing the espionage malware <em>Flame</em> to impersonate Windows Update.</li>' +
                '<li><strong>SHA-1 (SHAttered Attack, 2017):</strong> CWI Amsterdam and Google researchers published two visibly distinct PDF documents sharing the exact same SHA-1 digest, proving practical SHA-1 collisions and accelerating industry migration to <code>SHA-256</code> and <code>SHA-3</code>.</li>' +
              '</ul>' +
              '<p><strong>Password Storage Rules:</strong> Never store plaintext passwords and never use fast general-purpose hashes (<code>MD5</code>, <code>SHA-256</code>) directly for passwords—modern GPUs compute tens of billions of SHA-256 hashes per second. Secure storage requires two mandatory layers:</p>' +
              '<ol>' +
                '<li><strong>Unique Cryptographic Salt:</strong> A random per-user string prepended/appended before hashing so identical passwords produce completely different hashes, neutralizing precomputed <em>rainbow tables</em>.</li>' +
                '<li><strong>Deliberately Slow / Memory-Hard KDFs:</strong> Use <code>bcrypt</code>, <code>scrypt</code>, or <strong><code>Argon2</code></strong> (winner of the Password Hashing Competition), which require significant CPU time and RAM per guess, throttling GPU/ASIC cracking.</li>' +
              '</ol>' +
              '<p><strong>Hive Systems 2025 Password Table Insight:</strong> Even with strong hashing like bcrypt, short or predictable passwords (8 characters or simple dictionary words) can be cracked rapidly on modern multi-GPU rigs, whereas long random passphrases (12–16+ characters) push cracking estimates from minutes/hours into centuries or millions of years.</p>',
          ru: '<p><strong>Почему MD5 и SHA-1 больше нельзя использовать:</strong> Коллизия возникает, когда два разных файла дают одинаковый хеш (<code>H(m1) = H(m2)</code>). Устаревшие функции уже взломаны на практике:</p>' +
              '<ul>' +
                '<li><strong>MD5 (вредонос Flame, 2012):</strong> злоумышленники применили коллизию MD5 с выбранным префиксом и подделали сертификат Microsoft, заставив компьютеры доверять шпионскому ПО под видом Windows Update.</li>' +
                '<li><strong>SHA-1 (атака SHAttered, 2017):</strong> исследователи Google и CWI Amsterdam создали два разных PDF-файла с идентичным SHA-1 хешем, окончательно закрыв эпоху SHA-1 в пользу <code>SHA-256</code> и <code>SHA-3</code>.</li>' +
              '</ul>' +
              '<p><strong>Как правильно хранить пароли:</strong> Пароли нельзя хранить в открытом виде или хешировать быстрыми алгоритмами вроде <code>SHA-256</code> (современные видеокарты перебирают миллиарды таких хешей в секунду). Нужны два обязательных компонента:</p>' +
              '<ol>' +
                '<li><strong>Уникальная «соль» (Salt):</strong> случайная строка для каждого пользователя, добавляемая к паролю до хеширования; она делает неэффективными радужные таблицы (<em>rainbow tables</em>) и скрывает совпадение паролей у разных людей.</li>' +
                '<li><strong>Медленные и ресурсоёмкие KDF-функции:</strong> <code>bcrypt</code>, <code>scrypt</code> и современный стандарт <strong><code>Argon2</code></strong> (требующий не только времени CPU, но и большого объёма оперативной памяти, что резко замедляет перебор на GPU).</li>' +
              '</ol>' +
              '<p><strong>Таблица Hive Systems 2025:</strong> Даже при использовании стойкого хеширования короткие пароли из 8 символов подбираются современными GPU-фермами за считанные минуты или часы, тогда как длинные случайные пароли и парольные фразы (от 12–16 символов) увеличивают время перебора до столетий и миллионов лет.</p>',
          trap: {
            en: 'Exam Trap: Choosing SHA-256 for password storage. SHA-256 is great for file integrity and TLS, but too fast for passwords—always choose Argon2, scrypt, or bcrypt with a unique per-user salt.',
            ru: 'Ловушка экзамена: выбирать SHA-256 для хранения паролей. SHA-256 хорош для проверки целостности файлов и цифровых подписей, но для паролей он слишком быстр — нужны Argon2, scrypt или bcrypt с уникальной солью.'
          }
        },
        {
          id: 'lec08-4',
          num: '8.4',
          titleEn: 'Digital Signatures, Kazakhstan EDS (NCC of RK), PKI & Ballot SC-081',
          titleRu: 'Цифровая подпись, ЭЦП в Казахстане (НУЦ РК), PKI и реформа сроков сертификатов SC-081',
          en: '<p><strong>How a Digital Signature Works:</strong> Instead of encrypting the entire document with a slow asymmetric algorithm, the sender computes a fast cryptographic hash of the document and encrypts that hash using their <strong>private key</strong>. Any recipient can verify the signature using the sender’s <strong>public key</strong>: if the decrypted hash matches a freshly computed hash of the received file, it guarantees <strong>Integrity</strong> (unaltered), <strong>Authenticity</strong> (signed by the key holder), and <strong>Non-repudiation</strong>.</p>' +
              '<p><strong>Kazakhstan EDS (ЭЦП / NCC of RK):</strong> In the Republic of Kazakhstan, legally binding Electronic Digital Signatures (used on <code>egov.kz</code>, tax portals, banking, and procurement) are issued by the <strong>National Certification Center of RK (NCC / НУЦ РК)</strong>. Under Kazakhstan law, an EDS properly verified against a valid registration certificate has the exact same legal force as a handwritten signature.</p>' +
              '<p><strong>PKI Chain of Trust &amp; CA/Browser Forum Ballot SC-081:</strong> Public Key Infrastructure binds identities to public keys via X.509 digital certificates arranged in a trust chain: <code>Root CA (pre-installed in OS/browser) → Intermediate CA → End-Entity (Leaf) Certificate</code>. To reduce exposure from compromised keys and enforce automation (e.g., ACME), <strong>Ballot SC-081</strong> progressively shrinks maximum public TLS certificate lifespans:</p>' +
              '<ul>' +
                '<li>Historically / prior baseline: <strong>398 days</strong></li>' +
                '<li>March 2026: <strong>200 days</strong></li>' +
                '<li>March 2027: <strong>100 days</strong></li>' +
                '<li>March 2029: <strong>47 days</strong></li>' +
              '</ul>' +
              '<p><strong>Kazakhstan National Security Certificate (2019–2020):</strong> An important real-world PKI case: installing a state-issued root certificate on citizen devices allows a central gateway to decrypt and re-encrypt TLS traffic (functioning as an authorized Man-in-the-Middle). Major browser vendors (Mozilla, Google, Apple) blocked automatic trust in this root CA to preserve end-to-end TLS integrity for users.</p>',
          ru: '<p><strong>Принцип электронной цифровой подписи (ЭЦП):</strong> Чтобы не шифровать весь документ медленным асимметричным алгоритмом, от документа берётся криптографический хеш и шифруется <strong>закрытым (личным) ключом</strong> отправителя. Любой получатель проверяет подпись с помощью <strong>открытого ключа</strong>: совпадение хешей гарантирует <strong>целостность</strong>, <strong>подлинность (аутентичность)</strong> и <strong>неотказуемость</strong>.</p>' +
              '<p><strong>ЭЦП в Казахстане (НУЦ РК):</strong> Выдачу юридически значимых регистрационных свидетельств для граждан и организаций (для работы с <code>egov.kz</code>, налоговыми и банковскими системами) осуществляет <strong>Национальный удостоверяющий центр Республики Казахстан (НУЦ РК)</strong>. По законодательству РК ЭЦП, прошедшая проверку подлинности, равнозначна собственноручной подписи.</p>' +
              '<p><strong>Цепочка доверия PKI и Ballot SC-081:</strong> Инфраструктура открытых ключей (PKI) связывает личность или домен с открытым ключом через иерархию: <code>Корневой УЦ (Root CA в ОС/браузере) → Промежуточный УЦ (Intermediate CA) → Сертификат сайта (Leaf)</code>. Принятая форумом CA/Browser Forum инициатива <strong>Ballot SC-081</strong> поэтапно сокращает максимальный срок жизни публичных TLS-сертификатов для ускорения ротации ключей и автоматизации: <strong>398 дней → 200 дней (2026) → 100 дней (2027) → 47 дней (к 2029 году)</strong>.</p>' +
              '<p><strong>Национальный сертификат безопасности РК (2019–2020):</strong> Показательный пример архитектуры PKI: установка стороннего корневого сертификата на устройства пользователей технически позволяет перехватывать и расшифровывать HTTPS-трафик (легитимизированный MitM). Крупнейшие разработчики браузеров (Google, Mozilla, Apple) заблокировали доверие к такому корневому сертификату для защиты целостности TLS.</p>',
          table: {
            captionEn: 'PKI Lifespan Reduction Roadmap (CA/Browser Forum Ballot SC-081)',
            captionRu: 'График сокращения максимального срока TLS-сертификатов (Ballot SC-081)',
            headersEn: ['Phase / Year', 'Max Certificate Lifespan', 'Security Objective'],
            headersRu: ['Этап / Год', 'Макс. срок сертификата', 'Цель безопасности'],
            rows: [
              ['Baseline (pre-2026)', '398 days', 'Legacy annual-plus renewal cycle'],
              ['Phase 1 (2026)', '200 days', 'Faster key rotation & shorter compromise window'],
              ['Phase 2 (2027)', '100 days', 'Mandatory automated certificate lifecycle (ACME)'],
              ['Phase 3 (2029)', '47 days', 'Near-continuous crypto agility & rapid revocation impact reduction']
            ]
          }
        },
        {
          id: 'lec08-5',
          num: '8.5',
          titleEn: 'E2EE vs. Server-Side Encryption (Salt Typhoon) & Post-Quantum Cryptography (NIST FIPS 203/204/205)',
          titleRu: 'Сквозное шифрование (Salt Typhoon) и постквантовая криптография (NIST FIPS 203/204/205)',
          en: '<p><strong>E2EE vs. Server-Side (In-Transit/At-Rest) Encryption:</strong> With standard TLS + server-side encryption, your message is decrypted at the provider’s servers—meaning a breach of the provider or a lawful intercept at the telecom exposes plaintext. With <strong>End-to-End Encryption (E2EE)</strong> (e.g., Signal, WhatsApp), keys reside exclusively on the sender and recipient devices, so servers only relay opaque ciphertext. The <strong>Salt Typhoon (2024)</strong> cyber-espionage campaign against major U.S. telecom carriers demonstrated why E2EE is critical: attackers compromised carrier wiretap infrastructure, yet could not read E2EE messaging traffic.</p>' +
              '<p><strong>The Quantum Threat &amp; Gidney (2025) Estimate:</strong> A sufficiently large fault-tolerant quantum computer running <strong>Shor’s algorithm</strong> breaks current asymmetric schemes (<code>RSA</code>, <code>ECC</code>, Diffie-Hellman) in polynomial time. While earlier estimates required ~20 million noisy qubits, Google researcher Craig Gidney’s 2025 analysis cut the resource estimate to <strong>under 1 million physical qubits</strong> to factor RSA-2048 within days—intensifying the <em>"Harvest Now, Decrypt Later"</em> threat against long-lived secrets.</p>' +
              '<p><strong>Post-Quantum Cryptography (PQC) Standards:</strong> Unlike symmetric AES-256 (only halved in effective strength by Grover’s algorithm, remaining secure with 256-bit keys), RSA and ECC must be replaced by quantum-resistant algorithms. In August 2024, NIST finalized its first three PQC standards and issued transition deadlines in <strong>NIST IR 8547</strong>:</p>' +
              '<ul>' +
                '<li><strong>FIPS 203 — <code>ML-KEM</code> (Module-Lattice-Based Key-Encapsulation Mechanism, formerly CRYSTALS-Kyber):</strong> Primary standard for general encryption and key establishment.</li>' +
                '<li><strong>FIPS 204 — <code>ML-DSA</code> (Module-Lattice-Based Digital Signature Algorithm, formerly CRYSTALS-Dilithium):</strong> Primary standard for post-quantum digital signatures.</li>' +
                '<li><strong>FIPS 205 — <code>SLH-DSA</code> (Stateless Hash-Based Digital Signature Algorithm, formerly SPHINCS+):</strong> Hash-based backup signature standard offering mathematical diversity beyond lattices.</li>' +
                '<li><strong>NIST IR 8547 Transition Timeline:</strong> Classical <code>RSA</code> and <code>ECC</code> are slated to be <strong>deprecated after 2030</strong> and completely <strong>disallowed after 2035</strong>.</li>' +
              '</ul>',
          ru: '<p><strong>Сквозное шифрование (E2EE) против серверного шифрования:</strong> При обычном TLS сообщение расшифровывается на серверах провайдера — при их взломе или перехвате на узлах связи данные становятся открытыми. При <strong>E2EE</strong> (Signal, WhatsApp) ключи хранятся только на устройствах отправителя и получателя, а сервер пересылает лишь зашифрованный блок. Кампания <strong>Salt Typhoon (2024)</strong>, поразившая крупнейших операторов связи США, наглядно показала ценность E2EE: злоумышленники получили доступ к системам перехвата операторов, но не смогли прочесть сквозно зашифрованные переписки.</p>' +
              '<p><strong>Квантовая угроза и оценка Gidney (2025):</strong> Полномасштабный квантовый компьютер с <strong>алгоритмом Шора</strong> взломает современные асимметричные схемы (<code>RSA</code>, <code>ECC</code>, Диффи — Хеллмана). Если ранние оценки требовали ~20 млн кубитов, то исследование Крейга Гидни (2025) снизило порог для взлома RSA-2048 <strong>менее чем до 1 миллиона физических кубитов</strong>, что делает крайне актуальной угрозу <em>«перехватить сейчас — расшифровать потом»</em>.</p>' +
              '<p><strong>Постквантовые стандарты NIST (PQC):</strong> Симметричный <code>AES-256</code> остаётся стойким (алгоритм Гровера лишь вдвое снижает битовую стойкость), а вот RSA и ECC подлежат замене на новые стандарты NIST и график <strong>NIST IR 8547</strong>:</p>' +
              '<ul>' +
                '<li><strong>FIPS 203 — <code>ML-KEM</code> (бывший Kyber):</strong> основной стандарт инкапсуляции ключей (на решётках).</li>' +
                '<li><strong>FIPS 204 — <code>ML-DSA</code> (бывший Dilithium):</strong> основной стандарт постквантовой цифровой подписи.</li>' +
                '<li><strong>FIPS 205 — <code>SLH-DSA</code> (бывший SPHINCS+):</strong> резервный стандарт подписи на основе хеш-функций.</li>' +
                '<li><strong>График NIST IR 8547:</strong> классические <code>RSA</code> и <code>ECC</code> будут объявлены <strong>устаревшими (deprecated) к 2030 году</strong> и полностью <strong>запрещены (disallowed) после 2035 года</strong>.</li>' +
              '</ul>',
          hook: {
            en: 'Memory Hook: 203 = KEM (Keys), 204 = DSA (Main Sign), 205 = SLH (Hash Sign Backup). 2030 Deprecated -> 2035 Disallowed. <1M qubits (Gidney 2025).',
            ru: 'Крючок: 203 = KEM (ключи), 204 = DSA (основная подпись), 205 = SLH (резерв на хешах). 2030 — устаревание, 2035 — полный запрет RSA/ECC.'
          }
        }
      ],
      quiz: [
        {
          qEn: 'What does Kerckhoffs’s principle state, and why did the Caesar cipher fail both brute force and frequency analysis?',
          qRu: 'В чём суть принципа Керкгоффса и почему шифр Цезаря взламывается перебором и частотным анализом?',
          aEn: 'Kerckhoffs’s principle states that a cryptosystem must remain secure even if the entire algorithm is public—only the key must stay secret. The Caesar cipher has only 25 possible keys (trivial brute force) and preserves letter frequencies, so the most common letter (E in English) immediately reveals the shift.',
          aRu: 'Принцип Керкгоффса гласит, что стойкость шифра должна определяться только секретностью ключа, а не секретностью алгоритма. У шифра Цезаря всего 25 ключей (мгновенный перебор), и он сохраняет частоту букв: самая частая буква (E в английском) сразу выдаёт сдвиг.'
        },
        {
          qEn: 'Why does TLS 1.3 combine asymmetric and symmetric cryptography, and how many keys does pure symmetric encryption need for n users?',
          qRu: 'Зачем TLS 1.3 сочетает асимметричную и симметричную криптографию, и сколько ключей нужно для n пользователей при чисто симметричном подходе?',
          aEn: 'Pure symmetric encryption requires n(n-1)/2 pairwise keys, making global key distribution unmanageable. TLS 1.3 uses asymmetric cryptography (ECDHE + digital signatures/certificates) to securely agree on a shared secret and authenticate the server, then switches to fast symmetric AEAD (AES-GCM/ChaCha20-Poly1305) for bulk traffic.',
          aRu: 'Чисто симметричный подход требует n(n-1)/2 ключей, что делает распределение неуправляемым. TLS 1.3 использует асимметричные алгоритмы (ECDHE и сертификаты/подписи) для безопасного согласования ключа и аутентификации сервера, после чего переключается на быстрое симметричное шифрование (AES-GCM/ChaCha20-Poly1305).'
        },
        {
          qEn: 'How should passwords be stored in a database, and why were MD5 (Flame 2012) and SHA-1 (SHAttered 2017) retired?',
          qRu: 'Как правильно хранить пароли в БД и почему отказались от MD5 (Flame 2012) и SHA-1 (SHAttered 2017)?',
          aEn: 'Passwords must be stored using a unique random per-user salt plus a slow, memory-hard KDF such as Argon2, scrypt, or bcrypt (never fast SHA-256 or MD5). MD5 and SHA-1 suffered practical collision attacks: Flame (2012) forged a Microsoft code-signing certificate via MD5 collision, and SHAttered (2017) produced two distinct PDFs with identical SHA-1 hashes.',
          aRu: 'Пароли нужно хранить с уникальной случайной солью и медленной ресурсоёмкой функцией (Argon2, scrypt или bcrypt), но не с быстрыми MD5/SHA-256. MD5 и SHA-1 подвержены практическим коллизиям: Flame (2012) подделал сертификат Microsoft через MD5, а SHAttered (2017) получил два разных PDF с одинаковым SHA-1.'
        },
        {
          qEn: 'Name the three NIST PQC standards (FIPS 203/204/205), the Ballot SC-081 2029 certificate limit, and the NIST IR 8547 RSA/ECC phase-out dates.',
          qRu: 'Назовите три постквантовых стандарта NIST (FIPS 203/204/205), лимит срока сертификатов Ballot SC-081 к 2029 году и даты отказа от RSA/ECC по NIST IR 8547.',
          aEn: 'FIPS 203 is ML-KEM (key encapsulation), FIPS 204 is ML-DSA (primary digital signature), and FIPS 205 is SLH-DSA (stateless hash-based signature). CA/Browser Forum Ballot SC-081 cuts TLS certificate lifetimes from 398 -> 200 -> 100 -> 47 days by 2029. NIST IR 8547 deprecates RSA/ECC by 2030 and disallows them by 2035.',
          aRu: 'FIPS 203 — ML-KEM (инкапсуляция ключей), FIPS 204 — ML-DSA (основная подпись), FIPS 205 — SLH-DSA (резервная хеш-подпись). Ballot SC-081 снижает срок TLS-сертификатов 398 -> 200 -> 100 -> 47 дней к 2029 г. NIST IR 8547 объявляет RSA/ECC устаревшими в 2030 г. и запрещает их к 2035 г.'
        }
      ]
    },
    {
      id: 'lec09',
      part: 'part6',
      code: 'L09',
      lectures: ['L09'],
      titleEn: 'Lecture 9 — Advanced Cryptography: How Cryptography Protects Us in Real Life',
      titleRu: 'Лекция 9 — Продвинутая криптография: как криптография защищает нас в реальной жизни',
      summaryEn: 'Comprehensive conspect of KBTU Lecture 9 (Prof. Assel K. Mukasheva): Block cipher modes (ECB bitmap pattern leak vs. chained modes), Authenticated Encryption (AEAD), PRNG & nonce/k reuse pitfalls (Sony PS3 2010 ECDSA hack), Hotel Principle & 5-stage Key Lifecycle, Microsoft Signing Key Breach (2023), Forward Secrecy (PFS), Double Ratchet & PQXDH (WhatsApp/Signal), DigiNotar (2011) & Certificate Transparency (CT), Homomorphic Encryption (Apple iOS 18 spam-call lookup), Threshold Secret Sharing (3-of-5), RSA prime-factorization intuition, and Quantum Key Distribution (QKD).',
      summaryRu: 'Подробный конспект лекции 9 КБТУ (проф. А.К. Мукашева): режимы блочного шифрования (утечка структуры на картинке в ECB против сцепленных режимов), аутентифицированное шифрование (AEAD), ошибки ГПСЧ и повторное использование nonce/k (взлом Sony PS3 в 2010 г.), «принцип отеля» и 5 этапов жизненного цикла ключа, утечка ключа подписи Microsoft (2023), прямая секретность (Forward Secrecy), Double Ratchet и PQXDH (WhatsApp/Signal), крах DigiNotar (2011) и Certificate Transparency (CT), гомоморфное шифрование (поиск спам-звонков в Apple iOS 18), пороговое разделение секрета (3 из 5), интуиция факторизации RSA и квантовое распределение ключей (QKD).',
      tags: ['l09', 'ecb', 'aead', 'sony-ps3', 'key-lifecycle', 'microsoft-2023', 'forward-secrecy', 'double-ratchet', 'pqxdh', 'diginotar', 'certificate-transparency', 'homomorphic-encryption', 'secret-sharing', 'qkd'],
      sections: [
        {
          id: 'lec09-1',
          num: '9.1',
          titleEn: 'Block Cipher Modes (ECB Leak vs. Chained Modes), AEAD & PRNG / Nonce Reuse (Sony PS3 2010)',
          titleRu: 'Режимы шифрования (утечка ECB), AEAD и опасность повтора nonce/k (взлом Sony PS3, 2010)',
          en: '<p><strong>Why Raw AES Is Not Enough — ECB Mode Leak:</strong> A block cipher like AES encrypts fixed 128-bit blocks. If used in <strong>Electronic Codebook (ECB)</strong> mode, every identical plaintext block maps to the exact same ciphertext block. When applied to an uncompressed bitmap image (the famous "ECB penguin"), the background and silhouette remain completely recognizable without ever breaking AES! Chained or counter modes (such as <code>CBC</code> or <code>CTR</code>) inject an Initialization Vector (<strong>IV</strong>) or nonce so identical plaintext blocks produce completely different ciphertext.</p>' +
              '<p><strong>Authenticated Encryption with Associated Data (AEAD):</strong> Confidentiality alone does not stop an attacker from flipping bits in ciphertext (malleability). Modern systems use <strong>AEAD</strong> modes (<code>AES-GCM</code>, <code>ChaCha20-Poly1305</code>) that bind confidentiality and an authentication tag together—if a single bit of ciphertext or associated header data is tampered with, decryption immediately rejects the message.</p>' +
              '<p><strong>PRNGs &amp; The Sony PS3 ECDSA Disaster (2010):</strong> Digital signature schemes like ECDSA and AEAD modes rely on a fresh, unpredictable random number (<strong>nonce / ephemeral scalar <code>k</code></strong>) from a Cryptographically Secure PRNG (CSPRNG) for every operation. In 2010, Sony signed PlayStation 3 firmware updates using ECDSA with a <em>hardcoded constant <code>k</code></em> instead of a random value. Given two signatures sharing the same <code>k</code>, hackers (fail0verflow) solved a simple linear equation and algebraically extracted Sony’s master private signing key, allowing arbitrary homebrew and pirated software to look officially signed.</p>',
          ru: '<p><strong>Почему одного AES недостаточно — проблема режима ECB:</strong> Блочный шифр обрабатывает фиксированные блоки по 128 бит. В самом примитивном режиме <strong>ECB (Electronic Codebook)</strong> одинаковые блоки открытого текста всегда дают одинаковый шифротекст. При шифровании растровой картинки («пингвин ECB») контуры и области изображения остаются полностью различимыми даже без взлома AES. Сцепленные и потоковые режимы (<code>CBC</code>, <code>CTR</code>) используют вектор инициализации (<strong>IV</strong>) или случайный <em>nonce</em>, делая одинаковые блоки неразличимыми.</p>' +
              '<p><strong>Аутентифицированное шифрование (AEAD):</strong> Шифрование без проверки целостности позволяет злоумышленнику незаметно изменять биты шифротекста. Современные протоколы используют <strong>AEAD</strong> (<code>AES-GCM</code>, <code>ChaCha20-Poly1305</code>), объединяющий шифрование и тег аутентификации (MAC): при малейшем искажении данных расшифровка немедленно отклоняется.</p>' +
              '<p><strong>Ошибки ГПСЧ и взлом Sony PS3 (2010):</strong> Алгоритмы подписи (ECDSA) и режимы AEAD критически зависят от криптостойкого генератора случайных чисел (CSPRNG) для выбора одноразового числа <strong><code>k</code> (nonce)</strong>. В 2010 году компания Sony при подписи прошивок PlayStation 3 использовала в ECDSA <em>постоянную константу <code>k</code></em> вместо случайного числа. Имея две подписи с одним и тем же <code>k</code>, исследователи (fail0verflow) элементарно вычислили закрытый мастер-ключ подписи Sony.</p>',
          trap: {
            en: 'Exam Trap: Thinking AES itself was broken in the ECB penguin example or ECDSA math was broken in PS3. Both algorithms were intact—the failure came from improper mode selection (ECB) and nonce/k reuse.',
            ru: 'Ловушка экзамена: считать, что в примере с «пингвином ECB» взломали AES, а в PS3 — математику ECDSA. Оба алгоритма были стойкими; к провалу привели неправильный режим (ECB) и повторное использование одноразового числа k.'
          }
        },
        {
          id: 'lec09-2',
          num: '9.2',
          titleEn: 'Key Management: Hotel Principle, 5-Stage Key Lifecycle & Microsoft Signing Key Breach (2023)',
          titleRu: 'Управление ключами: «принцип отеля», 5 стадий жизненного цикла и инцидент Microsoft (2023)',
          en: '<p><strong>The Hotel Principle (Key Hierarchy):</strong> A hotel never hands guests the master key that opens every room; instead, it issues scoped, revocable keycards valid only for one room and a short stay. In cryptography, long-term <strong>Master Keys / Root Keys</strong> remain protected inside Hardware Security Modules (HSMs) and only derive or wrap short-lived, scope-limited <strong>Working Keys / Session Keys</strong>. If a working key is stolen, damage is tightly contained.</p>' +
              '<p><strong>5-Stage Key Lifecycle:</strong> Every cryptographic key follows five governed stages: <strong>(1) Create</strong> (high-entropy CSPRNG generation) → <strong>(2) Store</strong> (encrypted at rest, HSM/TPM/KMS, never in code or crash dumps) → <strong>(3) Change / Rotate</strong> (scheduled replacement before wear-out or exposure) → <strong>(4) Revoke</strong> (immediate invalidation via CRL/OCSP/blocklist upon compromise) → <strong>(5) Destroy</strong> (cryptographic erasure/zeroization when retired).</p>' +
              '<p><strong>Case Study — Microsoft Signing Key Breach (2023):</strong> Threat group <em>Storm-0558</em> compromised a Microsoft engineer’s corporate account and acquired an inactive 2016 MSA consumer signing key that had accidentally been left inside a Windows crash dump moved from an isolated environment to a connected debug network. Worse, a validation bug let that consumer key sign enterprise authentication tokens, allowing attackers to forge access tokens and read emails of ~25 organizations including U.S. government agencies. This highlights failures in key scope isolation, storage hygiene, and lifecycle destruction.</p>',
          ru: '<p><strong>«Принцип отеля» (иерархия ключей):</strong> Отель не выдаёт постояльцу универсальный мастер-ключ от всех номеров — гость получает временную карту только от своей комнаты. В криптографии долгосрочные <strong>мастер-ключи</strong> надёжно изолированы (в HSM), а для ежедневных операций выдаются краткосрочные <strong>рабочие/сеансовые ключи</strong> с ограниченной областью действия.</p>' +
              '<p><strong>5 этапов жизненного цикла ключа:</strong> <strong>(1) Создание (Create)</strong> → <strong>(2) Хранение (Store</strong> в HSM/KMS, но не в коде или дампах памяти) → <strong>(3) Смена/ротация (Change)</strong> → <strong>(4) Отзыв (Revoke</strong> при компрометации) → <strong>(5) Уничтожение (Destroy</strong> после истечения срока).</p>' +
              '<p><strong>Кейс — утечка ключа подписи Microsoft (2023):</strong> Группировка <em>Storm-0558</em> получила старый ключ подписи потребительских аккаунтов (MSA, 2016 г.), который случайно попал в дамп аварийного сбоя и оказался в корпоративной сети. Из-за ошибки проверки области действия этот ключ позволил подделывать токены корпоративных и правительственных почтовых ящиков Exchange Online (~25 организаций). Инцидент показал цену нарушений этапов <em>Store</em>, <em>Destroy</em> и изоляции ключей.</p>',
          table: {
            captionEn: '5-Stage Cryptographic Key Lifecycle & Controls',
            captionRu: '5 этапов жизненного цикла криптографического ключа',
            headersEn: ['Stage', 'Core Action', 'Common Failure / Breach Vector'],
            headersRu: ['Этап', 'Основное действие', 'Типичная ошибка / вектор утечки'],
            rows: [
              ['1. Create', 'Generate with CSPRNG / HSM', 'Weak PRNG or hardcoded nonce/seed (Sony PS3)'],
              ['2. Store', 'Isolate in HSM/KMS/Secure Enclave', 'Leaked in GitHub repos, config files, or crash dumps (Microsoft 2023)'],
              ['3. Change', 'Scheduled rotation of working keys', 'Overused keys exceeding cipher limits or stale credentials'],
              ['4. Revoke', 'Invalidate via CRL / OCSP / KMS disable', 'Delayed revocation leaving attackers active'],
              ['5. Destroy', 'Zeroize & purge retired keys', 'Forgotten inactive 2016 keys still trusted in production']
            ]
          }
        },
        {
          id: 'lec09-3',
          num: '9.3',
          titleEn: 'Forward Secrecy, Double Ratchet + PQXDH (WhatsApp/Signal) & DigiNotar / Certificate Transparency',
          titleRu: 'Прямая секретность (Forward Secrecy), Double Ratchet + PQXDH и DigiNotar / Certificate Transparency',
          en: '<p><strong>Forward Secrecy (PFS):</strong> Without Forward Secrecy (such as legacy static RSA key transport), an adversary can record encrypted traffic for years, steal the server’s long-term private key once, and retroactively decrypt every recorded session. With <strong>Forward Secrecy</strong> (standard in TLS 1.3 via ephemeral <code>ECDHE</code>), each session generates fresh temporary keys that are wiped immediately after the session ends—compromising the server’s identity key today cannot decrypt yesterday’s traffic.</p>' +
              '<p><strong>Double Ratchet &amp; PQXDH (Signal / WhatsApp):</strong> Secure messengers go further than per-session Forward Secrecy by using the <strong>Double Ratchet</strong> algorithm: every single message advances both a symmetric KDF chain and a Diffie-Hellman ratchet, creating a <em>unique per-message key</em>. This achieves both <strong>Forward Secrecy</strong> (past messages stay safe) and <strong>Post-Compromise / Break-in Recovery</strong> (if an attacker steals a current state key, future messages heal once a new DH exchange occurs). Signal and Apple iMessage (PQ3) also deploy <strong>PQXDH</strong> (Post-Quantum Extended Diffie-Hellman), adding <code>ML-KEM</code> alongside classical Curve25519 so even future quantum computers cannot decrypt captured chats.</p>' +
              '<p><strong>DigiNotar (2011) &amp; Certificate Transparency (CT):</strong> In 2011, attackers breached the Dutch Certificate Authority <strong>DigiNotar</strong> and secretly issued over 500 fraudulent certificates, including a wildcard cert for <code>*.google.com</code> used to intercept Iranian Gmail users. Because any trusted CA in a browser could secretly sign a cert for any domain, Google spearheaded <strong>Certificate Transparency (CT)</strong>: all public CAs must publish every issued certificate to public, cryptographic append-only CT logs. Domain owners monitor CT logs to spot unauthorized certificates within minutes, and modern browsers reject TLS certificates lacking Signed Certificate Timestamps (SCTs).</p>',
          ru: '<p><strong>Прямая секретность (Forward Secrecy, PFS):</strong> Без PFS (например, при старом обмене ключами на статическом RSA) злоумышленник может годами записывать шифрованный трафик, а затем, украв один закрытый ключ сервера, расшифровать всю историю. При <strong>Forward Secrecy</strong> (обязательно в TLS 1.3 через эфемерный <code>ECDHE</code>) для каждой сессии создаётся одноразовый ключ, который сразу стирается — кража основного ключа сервера не открывает прошлые сессии.</p>' +
              '<p><strong>Double Ratchet и PQXDH (Signal / WhatsApp):</strong> Современные мессенджеры идут ещё дальше: алгоритм <strong>Double Ratchet (двойной храповик)</strong> объединяет симметричный и асимметричный храповики, генерируя <strong>отдельный ключ для каждого сообщения</strong>. Это даёт как защиту прошлых переписок (Forward Secrecy), так и «самовосстановление» (Post-Compromise Security) после разовой утечки ключа. Дополнение <strong>PQXDH</strong> внедряет постквантовый алгоритм (<code>ML-KEM</code>) поверх классического обмена ключами.</p>' +
              '<p><strong>Крах DigiNotar (2011) и Certificate Transparency (CT):</strong> В 2011 году хакеры взломали голландский удостоверяющий центр <strong>DigiNotar</strong> и тайно выпустили более 500 фальшивых сертификатов, включая <code>*.google.com</code> для перехвата трафика. Инцидент привёл к банкротству DigiNotar и созданию <strong>Certificate Transparency (CT)</strong> — открытых неизменяемых журналов, куда УЦ обязаны публиковать каждый выпущенный сертификат. Владельцы доменов отслеживают появление подделок, а браузеры не доверяют сертификатам без записи в CT.</p>',
          hook: {
            en: 'Memory Hook: PFS = per-session ephemeral key (past safe); Double Ratchet = per-message key (past + future heal); DigiNotar 2011 -> Certificate Transparency public logs.',
            ru: 'Крючок: PFS = ключ на сессию; Double Ratchet = ключ на каждое сообщение; крах DigiNotar (2011) породил открытые журналы Certificate Transparency.'
          }
        },
        {
          id: 'lec09-4',
          num: '9.4',
          titleEn: 'Privacy-Enhancing & Physics-Based Crypto: Homomorphic Encryption (iOS 18), Secret Sharing, RSA Intuition & QKD',
          titleRu: 'Криптография приватности и будущего: гомоморфное шифрование (iOS 18), разделение секрета, интуиция RSA и QKD',
          en: '<p><strong>Homomorphic Encryption (HE) &amp; Apple iOS 18 Caller Lookup:</strong> Traditional encryption forces servers to decrypt data before searching or computing on it. <strong>Homomorphic Encryption</strong> allows arithmetic or query computations directly on <em>ciphertext</em>—returning an encrypted result that, when decrypted by the client, matches the computation on plaintext. In <strong>Apple iOS 18</strong>, Live Caller ID Lookup uses homomorphic encryption (with Oblivious HTTP) so your iPhone can query Apple’s database to identify whether an incoming phone number is spam <em>without Apple ever learning which phone number you looked up</em>.</p>' +
              '<p><strong>Threshold Secret Sharing (e.g., 3-of-5):</strong> Instead of storing a single master key in one place (a single point of failure or coercion), <strong>Shamir’s Secret Sharing</strong> splits a secret into <em>n</em> shares with threshold <em>t</em> (e.g., <strong>3-of-5</strong>). Any 3 trustees can reconstruct the key, but 1 or 2 shares reveal zero information—tolerating both lost shares and up to 2 compromised custodians.</p>' +
              '<p><strong>RSA Prime-Factorization Intuition:</strong> RSA relies on a classic mathematical asymmetry (a trapdoor): multiplying two large secret primes (<code>p × q = N</code>) takes microseconds, whereas factoring the huge public modulus <code>N</code> back into <code>p</code> and <code>q</code> is computationally infeasible for classical computers.</p>' +
              '<p><strong>Quantum Key Distribution (QKD) vs. PQC:</strong> Unlike PQC (pure mathematics running on standard fiber/IP hardware), <strong>QKD</strong> uses quantum physics—transmitting single photons over dedicated fiber/optical links (e.g., BB84). By the laws of quantum mechanics (no-cloning theorem / observer effect), any eavesdropper measuring the photons alters their quantum states and introduces detectable bit errors, immediately alerting Alice and Bob. However, QKD only distributes keys (it does not provide authentication by itself and needs specialized optical links), whereas PQC scales across the entire existing Internet.</p>',
          ru: '<p><strong>Гомоморфное шифрование (HE) и Apple iOS 18:</strong> Обычное шифрование требует расшифровать данные на сервере перед обработкой. <strong>Гомоморфное шифрование</strong> позволяет выполнять вычисления и запросы прямо над <em>шифротекстом</em>: клиент получает зашифрованный ответ и расшифровывает уже готовый результат. В <strong>Apple iOS 18</strong> эта технология используется в функции проверки спам-звонков (Live Caller ID Lookup): сервер определяет, является ли номер мошенническим, <em>так и не узнав, какой именно номер запрашивал пользователь</em>.</p>' +
              '<p><strong>Пороговое разделение секрета (Threshold Secret Sharing, например 3 из 5):</strong> Чтобы мастер-ключ не зависел от одного человека или одного хранилища, секрет делят на <em>n</em> долей с порогом <em>t</em> (например, <strong>3 из 5</strong>). Любые 3 участника восстановят ключ, но 1 или 2 доли не дают абсолютно никакой информации о нём.</p>' +
              '<p><strong>Интуиция RSA (факторизация простых чисел):</strong> В основе RSA лежит односторонняя трудность: перемножить два огромных простых числа <code>p × q = N</code> компьютер может мгновенно, а разложить открытое произведение <code>N</code> обратно на <code>p</code> и <code>q</code> классическими методами практически невозможно.</p>' +
              '<p><strong>Квантовое распределение ключей (QKD) против PQC:</strong> В отличие от математического PQC, <strong>QKD</strong> опирается на законы квантовой физики (передача одиночных фотонов): любая попытка перехвата неминуемо искажает квантовое состояние фотона, и стороны сразу видят присутствие шпиона по росту ошибок. Ограничение QKD — необходимость специализированных оптических каналов и отсутствие собственной аутентификации, поэтому в глобальном Интернете основой остаётся PQC.</p>',
          table: {
            captionEn: 'Real-World Advanced Cryptographic Mechanisms (Lecture 9)',
            captionRu: 'Продвинутые криптографические механизмы на практике (Лекция 9)',
            headersEn: ['Mechanism', 'Core Idea', 'Real-World Example / Limitation'],
            headersRu: ['Механизм', 'Ключевая идея', 'Пример / ограничение на практике'],
            rows: [
              ['AEAD (AES-GCM / ChaCha20-Poly1305)', 'Encrypt + authenticate in one pass', 'Prevents silent ciphertext tampering in TLS 1.3 / WireGuard'],
              ['Forward Secrecy (ECDHE)', 'Throwaway key per session', 'Long-term server key theft cannot decrypt past recordings'],
              ['Double Ratchet + PQXDH', 'Unique key per message + ML-KEM', 'WhatsApp / Signal forward secrecy & break-in recovery'],
              ['Certificate Transparency (CT)', 'Public append-only cert logs', 'Stops hidden rogue CA issuance like DigiNotar (2011)'],
              ['Homomorphic Encryption', 'Compute on encrypted data', 'Apple iOS 18 private spam-caller ID lookup'],
              ['Threshold Secret Sharing (t-of-n)', 'Split master key into n shares (e.g. 3-of-5)', 'Prevents single point of failure or single-insider theft'],
              ['QKD (Quantum Key Distribution)', 'Photons detect eavesdropping via physics', 'Needs special optical hardware; PQC scales to normal Internet']
            ]
          }
        }
      ],
      quiz: [
        {
          qEn: 'Why does ECB mode leak patterns in a bitmap image, and what extra protection does AEAD provide over standard encryption?',
          qRu: 'Почему режим ECB раскрывает контуры изображения и что добавляет AEAD к обычному шифрованию?',
          aEn: 'ECB encrypts identical plaintext blocks into identical ciphertext blocks, preserving visual patterns without breaking AES. AEAD (e.g., AES-GCM) combines encryption with an authentication tag so any modification to ciphertext or associated metadata is detected and rejected.',
          aRu: 'ECB шифрует одинаковые блоки открытого текста в одинаковые блоки шифротекста, сохраняя визуальный узор. AEAD (например, AES-GCM) объединяет шифрование и проверку подлинности (MAC), отвергая любые подменённые данные.'
        },
        {
          qEn: 'How did hackers extract Sony’s PS3 signing key in 2010, and what went wrong in the 2023 Microsoft signing key breach?',
          qRu: 'Как в 2010 году взломали ключ подписи Sony PS3 и в чём причина инцидента с ключом Microsoft в 2023 году?',
          aEn: 'Sony reused a static constant k instead of a random nonce in ECDSA signatures, allowing algebraic recovery of the private signing key. In Microsoft (2023), an inactive 2016 consumer MSA signing key leaked via a crash dump onto a connected network and lacked scope validation, letting Storm-0558 forge enterprise tokens.',
          aRu: 'Sony использовала постоянное значение k вместо случайного в подписях ECDSA, что позволило математически вычислить закрытый ключ. У Microsoft (2023) старый ключ 2016 года попал через дамп сбоя в корпоративную сеть, а отсутствие проверки области действия позволило подделывать корпоративные токены.'
        },
        {
          qEn: 'Contrast Forward Secrecy, Double Ratchet, and Certificate Transparency in terms of the threats they mitigate.',
          qRu: 'В чём разница между задачами Forward Secrecy, Double Ratchet и Certificate Transparency?',
          aEn: 'Forward Secrecy uses ephemeral per-session keys so compromising a server key later cannot decrypt past traffic. Double Ratchet creates a fresh key per message so even mid-conversation compromise heals on future messages. Certificate Transparency logs all issued TLS certs publicly to detect rogue CA certs like DigiNotar (2011).',
          aRu: 'Forward Secrecy защищает прошлые сессии за счёт одноразовых сеансовых ключей. Double Ratchet меняет ключ на каждое сообщение, восстанавливая защиту даже после утечки промежуточного состояния. Certificate Transparency делает выпуск TLS-сертификатов публичным, исключая тайный выпуск вроде DigiNotar (2011).'
        },
        {
          qEn: 'How does Apple iOS 18 use Homomorphic Encryption, and how does QKD differ from Post-Quantum Cryptography (PQC)?',
          qRu: 'Как Apple iOS 18 применяет гомоморфное шифрование и чем QKD отличается от постквантовой криптографии (PQC)?',
          aEn: 'Apple iOS 18 uses Homomorphic Encryption for Live Caller ID Lookup so servers check spam status on encrypted queries without learning the phone number. QKD relies on quantum physics (photons on dedicated optical links) to detect eavesdropping during key distribution, whereas PQC uses quantum-resistant math that runs on standard Internet infrastructure.',
          aRu: 'Apple iOS 18 проверяет спам-номера по зашифрованным запросам, не узнавая сам номер абонента. QKD опирается на квантовую физику (фотоны по оптическим каналам) для обнаружения прослушки при обмене ключами, тогда как PQC — это математические алгоритмы, работающие в обычном Интернете.'
        }
      ]
    },
    {
      id: 'lec10',
      part: 'part6',
      code: 'L10',
      lectures: ['L10'],
      titleEn: 'Lecture 10 — Client and Application Security',
      titleRu: 'Лекция 10 — Безопасность клиентской части и приложений',
      summaryEn: 'Comprehensive conspect of KBTU Lecture 10 (Prof. Assel K. Mukasheva): 5 client layers, 5 major client threats (Zero-days, Malicious extensions ShadyPanda, Infostealers Lumma bypassing 2FA via session cookies, User traps ClickFix Win+R/Ctrl+V/Enter, Supply chain XZ Utils CVE-2024-3094 & npm chalk/debug), Windows 10 EOL (Oct 2025) & CrowdStrike BSOD (July 2024), OWASP Top 10:2025 top 5 risks, Veracode 2025 GenAI code flaw study (45% flawed, 86% XSS fail), SDLC & 3 programmer rules, IoT Aisuru 31.4 Tbps botnet, and personal/organizational endpoint defenses.',
      summaryRu: 'Подробный конспект лекции 10 КБТУ (проф. А.К. Мукашева): 5 слоёв клиентской части, 5 ключевых клиентских угроз (уязвимости/0-day, вредоносные расширения ShadyPanda, инфостилеры Lumma и кража сессионных cookie в обход 2FA, ловушки ClickFix с Win+R/Ctrl+V/Enter, атаки на цепочку поставок XZ Utils CVE-2024-3094 и npm chalk/debug), окончание поддержки Windows 10 (октябрь 2025) и сбой CrowdStrike BSOD (июль 2024), OWASP Top 10:2025, отчёт Veracode 2025 по ИИ-коду (45% уязвимы, 86% провал XSS), SDLC и 3 правила программиста, IoT-ботнет Aisuru (31,4 Тбит/с), а также меры личной и корпоративной защиты.',
      tags: ['l10', 'client-security', 'shadypanda', 'lumma-stealer', 'clickfix', 'xz-utils', 'cve-2024-3094', 'crowdstrike', 'owasp-2025', 'veracode-genai', 'aisuru', 'sdlc'],
      sections: [
        {
          id: 'lec10-1',
          num: '10.1',
          titleEn: 'The 5 Client Layers & 5 Major Client Threats (ShadyPanda, Lumma, ClickFix, Supply Chain)',
          titleRu: '5 слоёв клиентской стороны и 5 главных клиентских угроз (ShadyPanda, Lumma, ClickFix, цепочка поставок)',
          en: '<p><strong>The 5 Client Stack Layers:</strong> Every endpoint device exposes five interdependent attack surfaces from bottom to top: (1) <strong>Hardware &amp; Firmware</strong> (UEFI/BIOS, TPM, IoT chips), (2) <strong>Operating System &amp; Kernel</strong> (drivers, privilege boundaries), (3) <strong>Runtime &amp; Middleware</strong> (libraries, Java/.NET/Node engines), (4) <strong>Applications &amp; Browsers</strong> (extensions, Electron/web clients), and (5) <strong>Human / User Layer</strong> (clipboard, social engineering, approvals).</p>' +
              '<p><strong>5 Critical Client-Side Threats:</strong></p>' +
              '<ol>' +
                '<li><strong>Software Vulnerabilities &amp; Zero-Days:</strong> Unpatched flaws in browsers, PDF readers, and OS kernels exploited before a vendor patch exists or before users apply it.</li>' +
                '<li><strong>Malicious Browser Extensions (<em>ShadyPanda</em>):</strong> Extensions often gain broad permissions (read/change all site data). The <em>ShadyPanda</em> campaign used benign-looking extensions (wallpapers, utilities) that later pushed silent updates to inject ads, hijack searches, and harvest browsing data.</li>' +
                '<li><strong>Infostealers (<em>Lumma Stealer</em>) &amp; 2FA Bypass:</strong> Malware-as-a-Service stealers exfiltrate saved browser passwords, crypto wallets, and—crucially—active <strong>session cookies / authentication tokens</strong>. Importing a victim’s valid session cookie lets attackers walk straight into authenticated email/cloud accounts, completely bypassing 2FA without needing the password or second factor.</li>' +
                '<li><strong>User Execution Traps (<em>ClickFix</em>):</strong> Fake CAPTCHA, "browser update", or "fix error" web popups instruct users to press <code>Win + R</code>, then <code>Ctrl + V</code>, then <code>Enter</code>. The webpage silently copies a malicious PowerShell/mshta command to the clipboard, tricking the user into infecting their own PC directly—bypassing browser download filters.</li>' +
                '<li><strong>Software Supply Chain Compromises:</strong> Injecting backdoors upstream into trusted open-source packages or build tools: e.g., <strong>XZ Utils (<code>CVE-2024-3094</code>)</strong>, where a multi-year social-engineered maintainer planted a stealthy SSH authentication backdoor into Linux compression libraries, and compromised <strong>npm packages (e.g., <code>chalk</code> / <code>debug</code> ecosystems)</strong> targeting developer machines and crypto wallets.</li>' +
              '</ol>',
          ru: '<p><strong>5 слоёв клиентской системы:</strong> Конечное устройство пользователя включает пять уровней атаки: (1) <strong>оборудование и прошивка</strong> (UEFI/BIOS), (2) <strong>ОС и ядро</strong> (драйверы), (3) <strong>среды выполнения и библиотеки</strong>, (4) <strong>приложения и браузер</strong> (включая расширения) и (5) <strong>пользователь</strong> (буфер обмена, доверие, клики).</p>' +
              '<p><strong>5 главных клиентских угроз:</strong></p>' +
              '<ol>' +
                '<li><strong>Уязвимости ПО и 0-day:</strong> ошибки в браузерах, офисных программах и ОС, эксплуатируемые до выпуска или установки патча.</li>' +
                '<li><strong>Вредоносные расширения браузера (<em>ShadyPanda</em>):</strong> расширения часто запрашивают права «чтение и изменение всех данных на сайтах». В кампании <em>ShadyPanda</em> безобидные с виду утилиты и темы получали скрытое обновление, превращавшее их в шпионский и рекламный инструмент.</li>' +
                '<li><strong>Инфостилеры (<em>Lumma Stealer</em>) и обход 2FA:</strong> стилеры крадут не только сохранённые пароли и криптокошельки, но и действующие <strong>сессионные cookie / токены</strong>. Подставив украденный токен, злоумышленник входит в уже открытую сессию почты или облака, полностью обходя 2FA.</li>' +
                '<li><strong>Ловушки самозаражения (<em>ClickFix</em>):</strong> поддельная капча или «исправление ошибки» на сайте просит пользователя нажать <code>Win + R</code>, <code>Ctrl + V</code> и <code>Enter</code>. Сайт заранее кладёт в буфер обмена вредоносную команду PowerShell, и человек сам запускает вирус на своём ПК в обход защиты загрузок браузера.</li>' +
                '<li><strong>Атаки на цепочку поставок (Supply Chain):</strong> внедрение бэкдора в доверенные компоненты до сборки ПО: показательный пример — <strong>XZ Utils (<code>CVE-2024-3094</code>)</strong> (многолетняя подготовка бэкдора в библиотеку сжатия Linux для взлома SSH) и компрометация популярных пакетов <strong>npm (вроде экосистемы <code>chalk</code>/<code>debug</code>)</strong>.</li>' +
              '</ol>',
          trap: {
            en: 'Exam Trap: Assuming 2FA protects against Infostealers like Lumma. Because infostealers steal live session cookies AFTER you already completed 2FA, the attacker inherits your authenticated session.',
            ru: 'Ловушка экзамена: думать, что 2FA спасёт от инфостилера (Lumma). Стилер ворует живой сессионный cookie уже ПОСЛЕ прохождения 2FA, и атакующий входит без повторного запроса кода.'
          }
        },
        {
          id: 'lec10-2',
          num: '10.2',
          titleEn: 'Lifecycle & Availability Crises: Windows 10 EOL (Oct 2025) & CrowdStrike BSOD (July 2024)',
          titleRu: 'Кризисы жизненного цикла и обновлений: конец Windows 10 (октябрь 2025) и сбой CrowdStrike (июль 2024)',
          en: '<p><strong>Windows 10 End of Life (October 2025):</strong> When an operating system reaches End of Life (EOL), the vendor stops shipping free monthly security patches. Organizations still running Windows 10 after October 2025 without Extended Security Updates (ESU) face permanent exposure to every newly discovered vulnerability ("forever-day" flaws), breaking compliance and inviting ransomware.</p>' +
              '<p><strong>CrowdStrike Falcon BSOD Outage (July 19, 2024):</strong> Availability is just as critical as Confidentiality. A faulty rapid-response configuration update (Channel File 291) pushed globally by CrowdStrike triggered a null/out-of-bounds memory read inside a <strong>Windows kernel-mode driver</strong>, crashing ~8.5 million Windows hosts into infinite Blue Screens of Death (BSOD) across airlines, hospitals, banks, and emergency dispatchers. The lesson for client engineering: even security tools must use <strong>staged (canary/ring) rollouts</strong> and safer user-mode architectures rather than pushing unvalidated kernel updates globally at once.</p>',
          ru: '<p><strong>Окончание поддержки Windows 10 (октябрь 2025):</strong> После даты EOL производитель прекращает выпуск бесплатных обновлений безопасности. Системы, оставшиеся на Windows 10 без платной расширенной поддержки (ESU) или миграции на Windows 11, оказываются беззащитными перед каждой новой уязвимостью и нарушают требования стандартов.</p>' +
              '<p><strong>Глобальный сбой CrowdStrike BSOD (19 июля 2024):</strong> Безопасность включает и доступность (Availability). Ошибочный файл конфигурации, разосланный одновременно на все клиенты, вызвал сбой в <strong>драйвере уровня ядра Windows</strong> и вывел из строя около 8,5 млн компьютеров (авиакомпании, больницы, банки) с «синим экраном смерти». Ключевой вывод: даже обновления средств защиты обязаны проходить <strong>поэтапное (кольцевое / canary) развёртывание</strong> и строгую валидацию.</p>',
          hook: {
            en: 'Memory Hook: Win10 EOL (Oct 2025) = no patches -> forever-days. CrowdStrike (July 2024) = global kernel update without staged rings -> 8.5M BSODs.',
            ru: 'Крючок: Win10 EOL (октябрь 2025) = прекращение патчей; CrowdStrike (июль 2024) = массовое обновление драйвера ядра без поэтапных колец -> глобальный BSOD.'
          }
        },
        {
          id: 'lec10-3',
          num: '10.3',
          titleEn: 'OWASP Top 10:2025, Veracode 2025 GenAI Code Flaws, SDLC & 3 Programmer Rules',
          titleRu: 'OWASP Top 10:2025, риски ИИ-кода (Veracode 2025), SDLC и 3 правила программиста',
          en: '<p><strong>OWASP Top 10:2025 (Top 5 Priorities):</strong> The OWASP Top 10 tracks the most critical web and application security risks. The 2025 edition highlights a major shift toward architecture and dependency hygiene in its top tiers:</p>' +
              '<ol>' +
                '<li><strong>Broken Access Control:</strong> Users or attackers acting outside intended permissions (IDOR, missing server-side authorization checks, privilege escalation).</li>' +
                '<li><strong>Security Misconfiguration:</strong> Default accounts, verbose stack traces, open cloud buckets, or insecure HTTP headers.</li>' +
                '<li><strong>Software Supply Chain Failures (elevated focus in 2025):</strong> Vulnerable/compromised third-party libraries, unverified build pipelines, and missing SBOM/integrity checks.</li>' +
                '<li><strong>Cryptographic Failures:</strong> Cleartext transmission/storage, weak ciphers, hard-coded keys, or un-salted/fast password hashes.</li>' +
                '<li><strong>Injection:</strong> Untrusted input executed as code/queries (SQLi, Command Injection, XSS).</li>' +
              '</ol>' +
              '<p><strong>AI-Generated Code Risks (Veracode 2025 Study):</strong> Developers increasingly rely on GenAI coding assistants, yet Veracode’s 2025 benchmark found that <strong>45% of GenAI-generated code samples contained security vulnerabilities</strong>, with an alarming <strong>86% failure rate on Cross-Site Scripting (XSS)</strong> defenses—because LLMs mimic insecure patterns common in public training repositories.</p>' +
              '<p><strong>Secure SDLC &amp; 3 Golden Programmer Rules:</strong> Security must be baked into every phase of the Software Development Lifecycle (<code>Requirements → Threat Modeling/Design → Secure Coding → Testing [SAST/DAST/SCA] → Deployment → Maintenance</code>), guided by three core programmer rules: (1) <strong>Never trust user input</strong> (strict allowlist validation, parameterized queries, output encoding), (2) <strong>Enforce least privilege &amp; fail securely</strong> (server-side access checks on every request, no secret keys in code), and (3) <strong>Control dependencies &amp; update regularly</strong>.</p>',
          ru: '<p><strong>OWASP Top 10:2025 (первая пятёрка рисков):</strong> Обновлённый рейтинг критических угроз веб-приложений делает особый акцент на архитектуре и зависимостях:</p>' +
              '<ol>' +
                '<li><strong>Broken Access Control (Нарушение контроля доступа):</strong> обход ограничений прав, подмена ID (IDOR), отсутствие серверной проверки полномочий.</li>' +
                '<li><strong>Security Misconfiguration (Ошибки конфигурации):</strong> пароли по умолчанию, открытые бакеты, отладочные сообщения в продакшене.</li>' +
                '<li><strong>Software Supply Chain Failures (Сбои цепочки поставок ПО):</strong> уязвимые или отравленные сторонние библиотеки, скомпрометированные пакеты и сборочные конвейеры.</li>' +
                '<li><strong>Cryptographic Failures (Ошибки криптографии):</strong> хранение или передача без шифрования, слабые алгоритмы, ненадёжное хеширование паролей.</li>' +
                '<li><strong>Injection (Инъекции):</strong> SQL-инъекции, инъекции команд ОС и XSS из-за недоверенного ввода.</li>' +
              '</ol>' +
              '<p><strong>Риски кода от ИИ (отчёт Veracode 2025):</strong> Массовое использование генеративного ИИ в разработке несёт скрытую угрозу: исследование Veracode (2025) показало, что <strong>45% фрагментов кода, сгенерированных ИИ, содержат уязвимости</strong>, а в защите от <strong>XSS-атак проваливаются 86%</strong> примеров (модели воспроизводят небезопасный код из открытых репозиториев).</p>' +
              '<p><strong>Безопасный SDLC и 3 правила программиста:</strong> Встраивание проверок на каждом этапе жизненного цикла ПО (от проектирования до SAST/DAST/SCA-тестирования) и три базовых правила разработчика: (1) <strong>никогда не доверять пользовательскому вводу</strong> (валидация, параметризованные запросы, экранирование вывода); (2) <strong>принцип минимальных привилегий и безопасный отказ</strong> (проверка прав на сервере, никаких секретов в коде); (3) <strong>контроль и обновление сторонних зависимостей</strong>.</p>',
          table: {
            captionEn: 'Key Application & Client Statistics & Case Studies (Lecture 10)',
            captionRu: 'Ключевые показатели и инциденты клиентской и прикладной безопасности (Лекция 10)',
            headersEn: ['Case / Metric', 'Date / Figure', 'Core Takeaway'],
            headersRu: ['Кейс / Показатель', 'Дата / Значение', 'Главный вывод'],
            rows: [
              ['Veracode GenAI Code Study', '2025: 45% flawed; 86% XSS fail', 'AI code assistants require strict human review & SAST/DAST'],
              ['XZ Utils (CVE-2024-3094)', '2024 SSH backdoor', 'Upstream open-source maintainer compromise threatens Linux distros'],
              ['CrowdStrike Outage', 'July 2024 (~8.5M hosts)', 'Kernel drivers need staged canary rollout & safe configuration parsing'],
              ['Windows 10 EOL', 'October 2025', 'Unpatched endpoints become permanent targets without migration/ESU'],
              ['Aisuru IoT Botnet', '31.4 Tbps DDoS (2025)', 'Weak/default IoT firmware fuels record-breaking volumetric attacks']
            ]
          }
        },
        {
          id: 'lec10-4',
          num: '10.4',
          titleEn: 'IoT Client Botnets (Aisuru 31.4 Tbps) & Personal / Organizational Client Defenses',
          titleRu: 'IoT-ботнеты (Aisuru 31,4 Тбит/с) и защита конечных устройств для пользователя и компании',
          en: '<p><strong>IoT Endpoints as Botnet Armies (Aisuru 31.4 Tbps):</strong> Smart cameras, routers, DVRs, and industrial sensors are full client computers—often running outdated Linux kernels with hardcoded default passwords and exposed management ports. Compromised IoT devices formed the <strong>Aisuru botnet</strong>, generating a record-shattering <strong>31.4 Tbps</strong> DDoS flood in late 2025—proving that neglected client security on cheap IoT hardware threatens core Internet infrastructure.</p>' +
              '<p><strong>Personal &amp; Organizational Client Defenses:</strong></p>' +
              '<ul>' +
                '<li><strong>Personal Hygiene:</strong> Install timely OS/browser updates; restrict browser extensions to verified minimal sets; use a password manager + phishing-resistant MFA; never paste unknown commands into <code>Win+R</code> or terminal (anti-ClickFix); isolate IoT devices on a separate guest/VLAN network and change default credentials.</li>' +
                '<li><strong>Enterprise Endpoint Controls:</strong> Deploy <strong>EDR (Endpoint Detection and Response)</strong> to detect infostealers and post-exploitation behavior; enforce <strong>Application Allowlisting</strong> (AppLocker/WDAC) so unauthorized scripts/binaries cannot execute; apply <strong>browser extension allowlists</strong>; enforce <strong>staged patching rings</strong> (Test → Pilot → Broad); and shorten session token lifetimes or bind tokens to device posture to blunt session-cookie theft.</li>' +
              '</ul>',
          ru: '<p><strong>IoT-клиенты как армия для ботнетов (Aisuru 31,4 Тбит/с):</strong> Камеры, роутеры, регистраторы и умные датчики — это полноценные клиенты со старыми прошивками, заводскими паролями и открытыми портами. Заражённые IoT-устройства образовали ботнет <strong>Aisuru</strong>, зафиксировавший рекордную DDoS-атаку мощностью <strong>31,4 Тбит/с</strong>: незащищённые клиентские устройства бьют по магистральной инфраструктуре Интернета.</p>' +
              '<p><strong>Личная и корпоративная защита клиентской части:</strong></p>' +
              '<ul>' +
                '<li><strong>Для пользователя:</strong> своевременные обновления ОС и браузера; минимум проверенных расширений; менеджер паролей и стойкая MFA; категорический отказ от запуска скопированных с сайтов команд через <code>Win+R</code> или терминал (защита от ClickFix); изоляция IoT в отдельной гостевой сети.</li>' +
                '<li><strong>Для организации:</strong> внедрение <strong>EDR</strong> (выявление инфостилеров и аномалий поведения); <strong>белые списки приложений (Allowlisting)</strong> и разрешённых расширений браузера; <strong>поэтапное (кольцевое)</strong> раскатывание обновлений; короткий срок жизни сессионных токенов и привязка сессий к устройству.</li>' +
              '</ul>',
          hook: {
            en: 'Memory Hook: ClickFix = Win+R + Ctrl+V + Enter; Lumma = Steals cookies after 2FA; Aisuru = 31.4 Tbps IoT; Defense = EDR + Allowlisting + Staged Patching.',
            ru: 'Крючок: ClickFix = Win+R + Ctrl+V + Enter; Lumma = кража cookie в обход 2FA; Aisuru = 31,4 Тбит/с; Защита = EDR + Allowlisting + поэтапные патчи.'
          }
        }
      ],
      quiz: [
        {
          qEn: 'How do Infostealers (like Lumma) bypass 2FA, and how does the ClickFix social engineering attack work?',
          qRu: 'Как инфостилеры (например, Lumma) обходят 2FA и в чём механика атаки ClickFix?',
          aEn: 'Infostealers extract active session cookies/tokens from browsers after the user has already authenticated, letting attackers hijack the live session without re-entering passwords or 2FA. ClickFix shows a fake CAPTCHA/error prompt that secretly puts a malicious command on the clipboard and tricks the user into pressing Win+R, Ctrl+V, Enter to run it.',
          aRu: 'Инфостилеры крадут из браузера активные сессионные cookie/токены уже после прохождения 2FA, позволяя атакующему войти в готовую сессию. ClickFix под видом капчи или ошибки незаметно копирует вредоносную команду в буфер обмена и заставляет пользователя нажать Win+R, Ctrl+V, Enter.'
        },
        {
          qEn: 'What are the key lessons from XZ Utils (CVE-2024-3094) and the July 2024 CrowdStrike BSOD incident?',
          qRu: 'Какие главные уроки несут инциденты XZ Utils (CVE-2024-3094) и сбой CrowdStrike (июль 2024)?',
          aEn: 'XZ Utils showed how upstream open-source supply chains can be subverted over years by malicious maintainers planting SSH backdoors in dependencies. CrowdStrike (8.5M BSODs) proved that even security kernel updates must undergo staged canary/ring rollouts and strict input validation to protect Availability.',
          aRu: 'XZ Utils показал угрозу многолетнего внедрения бэкдоров в открытые зависимости цепочки поставок ПО. Сбой CrowdStrike (8,5 млн BSOD) доказал, что даже обновления драйверов безопасности должны выходить поэтапно (canary/кольца) с жёсткой валидацией для сохранения доступности.'
        },
        {
          qEn: 'What did the Veracode 2025 study reveal about GenAI-generated code, and what are the 3 programmer rules in Secure SDLC?',
          qRu: 'Что выявило исследование Veracode 2025 в отношении кода от ИИ и каковы 3 правила программиста в безопасном SDLC?',
          aEn: 'Veracode 2025 found 45% of GenAI-generated code contained security flaws and 86% failed XSS protections. The 3 programmer rules are: (1) never trust user input (validate/parameterize/encode), (2) enforce least privilege & fail securely without hardcoded secrets, and (3) manage and patch third-party dependencies.',
          aRu: 'Veracode 2025 выявило уязвимости в 45% ИИ-кода и провал защиты от XSS в 86% случаев. 3 правила: (1) никогда не доверять вводу пользователя (валидация, параметризация, экранирование), (2) минимальные привилегии и отказ от секретов в коде, (3) контроль и обновление сторонних зависимостей.'
        }
      ]
    },
    {
      id: 'lec11',
      part: 'part6',
      code: 'L11',
      lectures: ['L11'],
      titleEn: 'Lecture 11 — Authentication and Account Management',
      titleRu: 'Лекция 11 — Аутентификация и управление учётными записями',
      summaryEn: 'Comprehensive conspect of KBTU Lecture 11 (Prof. Assel K. Mukasheva): IAAA/AAA 4 steps, 5 authentication factors, password attacks (Brute force, Dictionary, Credential stuffing, Password spraying, Phishing/stealers & June 2025 16B leak), NIST SP 800-63B-4 (Aug 2025: >=15 chars single-factor, bans composition rules & 60-90d rotation, allows paste), 2FA strength ladder & MFA bypasses (SIM swap, Uber 2022 MFA fatigue, AiTM), Change Healthcare & Snowflake (2024), Biometrics (FAR vs FRR, Secure Enclave), Passkeys (FIDO2), SSO & egov.kz, Account types & Joiner-Mover-Leaver, and Midnight Blizzard (2024) / Marks & Spencer (2025).',
      summaryRu: 'Подробный конспект лекции 11 КБТУ (проф. А.К. Мукашева): 4 шага IAAA/AAA, 5 факторов аутентификации, атаки на пароли (перебор, словарь, credential stuffing, password spraying, фишинг/стилеры и утечка 16 млрд записей в июне 2025), стандарт NIST SP 800-63B-4 (август 2025: >=15 символов без MFA, запрет сложных правил символов и смены каждые 60-90 дней, разрешение вставки), лестница стойкости 2FA и обходы MFA (SIM-своппинг, усталость от MFA в Uber 2022, AiTM-прокси), Change Healthcare и Snowflake (2024), биометрия (FAR/FRR, Secure Enclave), Passkeys (FIDO2), SSO и egov.kz, типы учётных записей и цикл JML, а также атаки Midnight Blizzard (2024) и Marks & Spencer (2025).',
      tags: ['l11', 'iaaa', 'authentication', 'nist-800-63b-4', 'password-spraying', 'mfa-fatigue', 'aitm', 'passkeys', 'fido2', 'biometrics', 'egov-kz', 'jml', 'midnight-blizzard'],
      sections: [
        {
          id: 'lec11-1',
          num: '11.1',
          titleEn: 'IAAA / AAA Pipeline, 5 Authentication Factors & Password Attack Taxonomy (16B Leak 2025)',
          titleRu: 'Цепочка IAAA/AAA, 5 факторов аутентификации и атаки на пароли (утечка 16 млрд, 2025)',
          en: '<p><strong>The 4-Step IAAA (AAA) Pipeline:</strong> Access control begins with four distinct stages: (1) <strong>Identification</strong>—claiming an identity (username, IIN, email); (2) <strong>Authentication</strong>—proving that claimed identity via valid credentials; (3) <strong>Authorization</strong>—determining what resources and actions the authenticated subject is allowed to access; and (4) <strong>Accounting / Auditing</strong>—recording logs of login attempts, actions, and resource usage for accountability and forensics.</p>' +
              '<p><strong>5 Authentication Factors:</strong></p>' +
              '<ul>' +
                '<li><strong>Something you know (Knowledge):</strong> Passwords, PINs, passphrases.</li>' +
                '<li><strong>Something you have (Possession):</strong> Hardware FIDO keys, smartcards, eToken/EDS USB, authenticator phone.</li>' +
                '<li><strong>Something you are (Inherence):</strong> Biometrics—fingerprints, Face ID, iris scan.</li>' +
                '<li><strong>Somewhere you are (Location):</strong> Geolocation, corporate IP/VPN perimeter, GPS fencing.</li>' +
                '<li><strong>Something you do (Behavioral):</strong> Keystroke dynamics, mouse movement, gait, typing rhythm.</li>' +
              '</ul>' +
              '<p><strong>Password Attacks &amp; June 2025 16B Credential Compilation:</strong> Attackers target passwords through five primary techniques: (1) <strong>Brute Force</strong> (exhaustive trial of all character combinations), (2) <strong>Dictionary Attack</strong> (testing common words, leaked lists, and mutations), (3) <strong>Credential Stuffing</strong> (replaying stolen username/password pairs from one breached site against banking, email, and cloud portals—exploiting password reuse), (4) <strong>Password Spraying</strong> (trying <em>one</em> common password like <code>Summer2025!</code> across thousands of corporate accounts to evade per-account lockout thresholds), and (5) <strong>Phishing &amp; Infostealers</strong>. In <strong>June 2025</strong>, researchers uncovered an unprecedented compilation of <strong>16 billion leaked credentials</strong> aggregated largely from infostealer logs and historic breaches—proving why single-factor passwords alone are untenable.</p>',
          ru: '<p><strong>4 этапа IAAA (AAA):</strong> Управление доступом состоит из четырёх последовательных шагов: (1) <strong>Идентификация</strong> — заявление личности (логин, ИИН, email); (2) <strong>Аутентификация</strong> — доказательство подлинности личности; (3) <strong>Авторизация</strong> — проверка прав и разрешений на конкретные действия и ресурсы; (4) <strong>Учёт / аудит (Accounting)</strong> — журналирование входов и действий для расследования и контроля.</p>' +
              '<p><strong>5 факторов аутентификации:</strong> (1) <strong>то, что вы знаете</strong> (пароль, PIN); (2) <strong>то, что вы имеете</strong> (токен, смарт-карта, USB-ЭЦП, телефон); (3) <strong>то, чем вы являетесь</strong> (биометрия: отпечаток, лицо, радужка); (4) <strong>то, где вы находитесь</strong> (геолокация, корпоративный IP/VPN); (5) <strong>то, что вы делаете</strong> (поведенческая биометрия: ритм набора текста, движения мыши).</p>' +
              '<p><strong>Атаки на пароли и утечка 16 млрд записей (июнь 2025):</strong> (1) <strong>Brute Force</strong> (полный перебор); (2) <strong>словарная атака</strong>; (3) <strong>Credential Stuffing</strong> (подстановка утекших пар логин/пароль на другие сайты из-за повторного использования паролей); (4) <strong>Password Spraying</strong> («распыление» одного популярного пароля по тысячам учётных записей в обход блокировки за неверный ввод); (5) <strong>фишинг и инфостилеры</strong>. В <strong>июне 2025 года</strong> была обнаружена гигантская база из <strong>16 миллиардов скомпрометированных учётных записей</strong>, собранная преимущественно из логов инфостилеров.</p>',
          trap: {
            en: 'Exam Trap: Confusing Credential Stuffing with Password Spraying. Credential stuffing tests MANY known leaked username+password pairs; Password spraying tests ONE (or a few) common password(s) across MANY usernames to avoid triggering account lockouts.',
            ru: 'Ловушка экзамена: путать Credential Stuffing и Password Spraying. Credential Stuffing проверяет множество утекших пар логин+пароль; Password Spraying подбирает ОДИН популярный пароль сразу к сотням/тысячам аккаунтов, чтобы не сработала блокировка.'
          }
        },
        {
          id: 'lec11-2',
          num: '11.2',
          titleEn: 'NIST SP 800-63B-4 (August 2025) Password Rules & 2FA Strength Ladder / MFA Bypasses',
          titleRu: 'Правила NIST SP 800-63B-4 (август 2025), лестница стойкости 2FA и способы обхода MFA',
          en: '<p><strong>NIST SP 800-63B-4 (August 2025) — Modern Password Standard:</strong> Replacing outdated habits from the 2000s, NIST’s 2025 revision mandates user-friendly, mathematically stronger password policies:</p>' +
              '<ul>' +
                '<li><strong>Minimum Length:</strong> At least <strong>15 characters</strong> when passwords are used as single-factor authentication (and at least 8 characters when paired with MFA), allowing long passphrases up to at least 64 characters.</li>' +
                '<li><strong>Bans Arbitrary Composition Rules:</strong> Do <em>not</em> force uppercase + lowercase + digit + special character rules (which push users toward predictable substitutions like <code>P@ssw0rd1!</code>).</li>' +
                '<li><strong>Bans Periodic 60–90 Day Rotation:</strong> Forced expiration without evidence of compromise makes users pick weaker, incrementing passwords (<code>Spring2025</code> → <code>Summer2025</code>). Only force change upon breach/compromise.</li>' +
                '<li><strong>Mandatory Breached-Password Screening &amp; Allow Paste:</strong> Block passwords found in known breach corpuses/dictionaries, and <strong>explicitly allow copy/paste</strong> in password fields so users can rely on password managers.</li>' +
              '</ul>' +
              '<p><strong>2FA Strength Ladder (Strongest to Weakest):</strong> (1) <strong>Hardware Security Key / Passkey (FIDO2)</strong> (phishing-resistant cryptographic origin binding) &gt; (2) <strong>Number-Matching Push</strong> (shows a 2-digit code on login screen to stop blind taps) &gt; (3) <strong>TOTP Authenticator App</strong> (30-second offline rotating code, e.g., Google/Microsoft Authenticator) &gt; (4) <strong>SMS / Voice OTP</strong> (weakest due to SS7 flaws and SIM swapping).</p>' +
              '<p><strong>MFA Bypass Techniques &amp; 2024 Breaches:</strong> Attackers defeat weak MFA via <strong>SIM swapping</strong> (convincing a mobile carrier to port the victim’s number), <strong>MFA Fatigue / Push Bombing</strong> (flooding a victim’s phone with push prompts until they tap Approve—used in the <strong>Uber 2022</strong> breach), and <strong>Adversary-in-the-Middle (AiTM) reverse proxies</strong> (capturing both password, OTP, and the resulting session cookie in real time). Meanwhile, failing to enable MFA at all caused catastrophic 2024 breaches: <strong>Change Healthcare (2024)</strong> (ALPHV/BlackCat ransomware entered through a Citrix remote portal lacking MFA) and <strong>Snowflake (2024)</strong> (attackers used infostealer credentials against accounts with no MFA).</p>',
          ru: '<p><strong>NIST SP 800-63B-4 (август 2025) — современные правила паролей:</strong> Стандарт окончательно отменяет устаревшие требования прошлых десятилетий:</p>' +
              '<ul>' +
                '<li><strong>Длина важнее сложности:</strong> минимум <strong>15 символов</strong> при однофакторном входе по паролю (и минимум 8 символов при наличии MFA), с поддержкой длинных парольных фраз от 64+ символов.</li>' +
                '<li><strong>Запрет принудительных правил состава:</strong> нельзя требовать обязательные заглавные, цифры и спецсимволы (это порождает предсказуемые шаблоны вроде <code>P@ssw0rd1!</code>).</li>' +
                '<li><strong>Запрет регулярной смены каждые 60–90 дней:</strong> принудительная ротация без факта утечки вынуждает людей менять лишь одну цифру в конце (<code>Winter2025</code> → <code>Spring2025</code>). Менять пароль нужно только при компрометации.</li>' +
                '<li><strong>Проверка по базам утечек и разрешение вставки (Paste):</strong> блокировка паролей из словарей утечек и <strong>обязательная поддержка вставки</strong> из буфера для работы менеджеров паролей.</li>' +
              '</ul>' +
              '<p><strong>Лестница стойкости 2FA (от сильнейшего к слабейшему):</strong> (1) <strong>Аппаратный FIDO2-ключ / Passkey</strong> (устойчив к фишингу) &gt; (2) <strong>Push с вводом числа (Number-matching)</strong> &gt; (3) <strong>TOTP-приложение</strong> (30-секундный код) &gt; (4) <strong>SMS / голосовой код</strong> (уязвимы к перехвату и SIM-своппингу).</p>' +
              '<p><strong>Обходы MFA и инциденты 2024 года:</strong> Слабую MFA обходят через <strong>SIM-своппинг</strong> (перевыпуск SIM у оператора), <strong>усталость от MFA / push-бомбинг</strong> (лавина уведомлений до случайного подтверждения — взлом <strong>Uber 2022</strong>) и <strong>AiTM-прокси</strong> (перехват и пароля, и одноразового кода, и сессионного cookie). Отсутствие же базовой MFA привело к крупным взломам 2024 года: <strong>Change Healthcare</strong> (вход через Citrix без MFA → шифровальщик ALPHV) и <strong>Snowflake</strong> (краденые пароли без MFA).</p>',
          table: {
            captionEn: '2FA / MFA Strength Ladder & Resistance to Attacks',
            captionRu: 'Сравнение методов 2FA/MFA и их устойчивость к атакам',
            headersEn: ['MFA Method', 'Security Tier', 'Vulnerable To', 'Mitigation / Advantage'],
            headersRu: ['Метод MFA', 'Уровень стойкости', 'Уязвим к', 'Защита / преимущество'],
            rows: [
              ['FIDO2 Hardware Key / Passkey', 'Highest (Phishing-resistant)', 'Device theft only (mitigated by PIN/biometric)', 'Cryptographic origin binding defeats AiTM & phishing'],
              ['Number-Matching Push', 'High', 'Sophisticated AiTM reverse proxy', 'Defeats blind MFA fatigue (Uber 2022)'],
              ['TOTP App (30s code)', 'Medium-High', 'Phishing / AiTM proxy & infostealers', 'Offline secret; immune to SIM swapping'],
              ['SMS / Voice OTP', 'Lowest', 'SIM swapping, SS7 intercept, phishing', 'Should be phased out for high-value accounts']
            ]
          }
        },
        {
          id: 'lec11-3',
          num: '11.3',
          titleEn: 'Biometrics (FAR vs. FRR), Passkeys (FIDO2), SSO & egov.kz Login Methods',
          titleRu: 'Биометрия (FAR и FRR), Passkeys (FIDO2), SSO и способы входа на egov.kz',
          en: '<p><strong>Biometrics — FAR vs. FRR &amp; Secure Enclave:</strong> Biometric systems balance two competing error metrics: <strong>FAR (False Acceptance Rate)</strong>—the probability of mistakenly granting access to an impostor (security failure)—and <strong>FRR (False Rejection Rate)</strong>—the probability of mistakenly denying a legitimate user (usability failure). Lowering FAR (stricter matching) increases FRR, and vice versa; the point where both curves meet is the Crossover Error Rate (CER). Crucially, modern devices store biometric templates locally inside a hardware-isolated <strong>Secure Enclave / TPM</strong>—never transmitting raw fingerprints or faces to remote servers.</p>' +
              '<p><strong>Passkeys (FIDO2 / WebAuthn):</strong> Passkeys replace shared passwords with an asymmetric key pair per website. During login, the server sends a random challenge, and the user’s device unlocks the local private key (via Touch ID, Face ID, or PIN) to sign the challenge, binding the signature strictly to the legitimate website’s domain origin. Even if a user clicks a lookalike phishing link (<code>g00gle.com</code>), the passkey refuses to sign because the origin does not match—making passkeys <strong>phishing-proof</strong>, and leaked server public keys are useless to attackers.</p>' +
              '<p><strong>Single Sign-On (SSO) &amp; <code>egov.kz</code> Authentication:</strong> Enterprise <strong>SSO</strong> (via SAML 2.0 / OIDC) lets users authenticate once to an Identity Provider and access multiple connected apps securely—reducing password sprawl, though protecting that single IdP account becomes mission-critical. In Kazakhstan, the national portal <strong><code>egov.kz</code></strong> illustrates multi-tier national identity authentication, offering citizens four sign-in paths: (1) <strong>QR code via eGov Mobile</strong>, (2) <strong>EDS (ЭЦП) + SMS confirmation</strong>, (3) <strong>IIN/ID + password</strong>, and (4) <strong>Digital Biometrics</strong> (face verification).</p>',
          ru: '<p><strong>Биометрия — FAR, FRR и Secure Enclave:</strong> Точность биометрии оценивается двумя противоположными показателями: <strong>FAR (False Acceptance Rate)</strong> — вероятность ложного допуска чужого человека (угроза безопасности), и <strong>FRR (False Rejection Rate)</strong> — вероятность ложного отказа законному пользователю (неудобство). Усиление строгости снижает FAR, но повышает FRR. Эталоны отпечатков и лица должны храниться только локально в аппаратном чипе <strong>Secure Enclave / TPM</strong> и никогда не передаваться на сервер.</p>' +
              '<p><strong>Passkeys (ключи доступа FIDO2 / WebAuthn):</strong> Passkey заменяет пароли асимметричной парой ключей для каждого сайта. Сервер присылает случайный вызов (challenge), а устройство пользователя (после локальной биометрии или PIN) подписывает его закрытым ключом с жёсткой привязкой к точному домену. На фишинговом сайте-двойнике (<code>g00gle.com</code>) ключ просто не сработает — это делает Passkeys <strong>устойчивыми к фишингу</strong>, а кража открытого ключа с сервера бесполезна для взломщика.</p>' +
              '<p><strong>SSO и аутентификация на <code>egov.kz</code>:</strong> Технология <strong>единого входа (SSO)</strong> позволяет один раз войти через доверенный провайдер (SAML/OIDC) и работать во всех корпоративных сервисах, но требует максимальной защиты главной учётной записи. Казахстанский портал <strong><code>egov.kz</code></strong> поддерживает 4 варианта входа: (1) <strong>QR через приложение eGov Mobile</strong>, (2) <strong>ЭЦП + SMS</strong>, (3) <strong>логин/ИИН + пароль</strong> и (4) <strong>биометрическая идентификация</strong>.</p>',
          hook: {
            en: 'Memory Hook: FAR = False Accept (stranger gets in = danger); FRR = False Reject (you locked out = annoyance); Passkey = FIDO2 asymmetric signature bound to domain origin.',
            ru: 'Крючок: FAR = ложный допуск чужого (опасно); FRR = ложный отказ своему (неудобно); Passkey = подпись FIDO2 с привязкой к домену (нельзя сфишить).'
          }
        },
        {
          id: 'lec11-4',
          num: '11.4',
          titleEn: 'Account Types, Joiner-Mover-Leaver (JML) Lifecycle & Midnight Blizzard (2024) / Marks & Spencer (2025)',
          titleRu: 'Типы учётных записей, цикл JML и инциденты Midnight Blizzard (2024) и Marks & Spencer (2025)',
          en: '<p><strong>Four Account Types &amp; Governance:</strong> Organizations manage four distinct categories of accounts: (1) <strong>Standard User Accounts</strong> (daily business tasks, least privilege), (2) <strong>Privileged / Admin Accounts</strong> (separate from daily email/browsing accounts, governed by PAM and strict MFA), (3) <strong>Service / Machine Accounts</strong> (non-human identities running apps/APIs—must use scoped permissions, secret vaults, and regular rotation), and (4) <strong>Shared Accounts</strong> (discouraged because they destroy individual accountability/auditing; if unavoidable, wrap inside a PAM vault with session recording).</p>' +
              '<p><strong>Joiner-Mover-Leaver (JML) Lifecycle:</strong> Automated Identity Governance ties HR events directly to access provisioning: <strong>Joiner</strong> (automated role-based onboarding), <strong>Mover</strong> (revoking old department rights when transferring—preventing "privilege creep"), and <strong>Leaver</strong> (immediate revocation of all tokens, VPN, SSO, and keys upon termination to eliminate orphaned "dead soul" accounts).</p>' +
              '<p><strong>Real-World Account &amp; Help Desk Compromises (2024–2025):</strong></p>' +
              '<ul>' +
                '<li><strong>Microsoft Midnight Blizzard (2024):</strong> Russian state-backed attackers used password spraying against a <em>legacy non-production test tenant account that lacked MFA</em>. From that forgotten test tenant, they abused an overly permissive legacy OAuth test application to pivot into Microsoft’s corporate environment and access senior executives’ emails.</li>' +
                '<li><strong>Marks &amp; Spencer (2025):</strong> Attackers (linked to Scattered Spider) bypassed technical authentication entirely by <em>socially engineering the IT help desk</em> into resetting employee passwords and MFA tokens, gaining privileged access that disrupted retail and online operations. Lesson: help desk identity verification protocols (e.g., video/manager verification) are just as critical as technical MFA.</li>' +
              '</ul>',
          ru: '<p><strong>Четыре типа учётных записей:</strong> (1) <strong>обычные пользовательские</strong> (минимальные права для повседневных задач); (2) <strong>привилегированные / административные</strong> (отдельный аккаунт без почты и веб-сёрфинга, под контролем PAM и строгой MFA); (3) <strong>сервисные (Service accounts)</strong> для приложений и API (управление через хранилища секретов и регулярная ротация); (4) <strong>общие (Shared)</strong> (крайне нежелательны, так как стирают персональную ответственность в логах; допустимы только через PAM с записью сессий).</p>' +
              '<p><strong>Жизненный цикл Joiner-Mover-Leaver (JML):</strong> привязка прав доступа к кадровым событиям: <strong>Joiner</strong> (выдача прав по роли при найме), <strong>Mover</strong> (отзыв прежних прав при переводе, чтобы не копились лишние полномочия), <strong>Leaver</strong> (мгновенная блокировка всех учёток и токенов в день увольнения).</p>' +
              '<p><strong>Кейсы компрометации аккаунтов и техподдержки (2024–2025):</strong></p>' +
              '<ul>' +
                '<li><strong>Microsoft Midnight Blizzard (2024):</strong> атакующие провели <em>password spraying</em> против забытого <em>тестового аккаунта без MFA</em> в старом тестовом тенанте, а затем через избыточные права OAuth-приложения проникли в корпоративную почту руководства Microsoft.</li>' +
                '<li><strong>Marks &amp; Spencer (2025):</strong> злоумышленники обошли технические барьеры с помощью <em>социальной инженерии против службы поддержки (Help Desk)</em>, убедив операторов сбросить пароли и MFA сотрудников. Вывод: регламент верификации при сбросе MFA в поддержке так же важен, как и сама MFA.</li>' +
              '</ul>',
          table: {
            captionEn: 'Major Identity & Authentication Breaches (Lecture 11)',
            captionRu: 'Крупные инциденты аутентификации и управления аккаунтами (Лекция 11)',
            headersEn: ['Incident (Year)', 'Initial Attack Vector', 'Root Governance Failure'],
            headersRu: ['Инцидент (год)', 'Вектор атаки', 'Корневая ошибка управления'],
            rows: [
              ['Uber (2022)', 'Credential theft + MFA Fatigue (push bombing)', 'No number-matching MFA; contractor bypassed push prompts'],
              ['Change Healthcare (2024)', 'Stolen creds on Citrix portal', 'MFA not enforced on critical remote access portal'],
              ['Snowflake (2024)', 'Infostealer credentials', 'Single-factor login without mandatory MFA'],
              ['Microsoft Midnight Blizzard (2024)', 'Password spraying on test tenant', 'Legacy account without MFA + overprivileged OAuth app'],
              ['Marks & Spencer (2025)', 'Help desk social engineering', 'Weak human verification during password/MFA reset']
            ]
          }
        }
      ],
      quiz: [
        {
          qEn: 'What are the 4 steps of IAAA, the 5 authentication factors, and what distinguishes Password Spraying from Credential Stuffing?',
          qRu: 'Назовите 4 шага IAAA, 5 факторов аутентификации и отличие Password Spraying от Credential Stuffing.',
          aEn: 'IAAA = Identification, Authentication, Authorization, Accounting. The 5 factors are knowledge, possession, inherence (biometrics), location, and behavior. Credential stuffing replays leaked username/password pairs from other breaches, while password spraying tries one common password across many usernames to evade lockout limits.',
          aRu: 'IAAA = идентификация, аутентификация, авторизация, учёт (аудит). 5 факторов: знание, владение, биометрия (свойство), местоположение, поведение. Credential stuffing перебирает утекшие пары логин/пароль, а password spraying пробует один частый пароль на множестве аккаунтов в обход блокировки.'
        },
        {
          qEn: 'Summarize the major password policy changes introduced in NIST SP 800-63B-4 (August 2025).',
          qRu: 'Перечислите главные изменения правил для паролей в стандарте NIST SP 800-63B-4 (август 2025).',
          aEn: 'NIST SP 800-63B-4 requires >=15 characters for single-factor passwords (>=8 with MFA), explicitly bans mandatory character-composition rules and periodic 60-90 day password rotation without compromise, mandates screening against known breached password lists, and requires allowing copy/paste for password managers.',
          aRu: 'NIST SP 800-63B-4 требует минимум 15 символов без MFA (и от 8 с MFA), запрещает обязательные правила состава символов и регулярную смену каждые 60–90 дней, обязывает проверять пароли по базам утечек и разрешать вставку из менеджеров паролей.'
        },
        {
          qEn: 'Why are Passkeys (FIDO2) phishing-resistant, and what do FAR and FRR measure in biometrics?',
          qRu: 'Почему Passkeys (FIDO2) защищают от фишинга и что измеряют показатели FAR и FRR в биометрии?',
          aEn: 'Passkeys use asymmetric cryptography where the device signs a server challenge bound strictly to the exact domain origin, so a fake lookalike phishing domain cannot trigger a valid signature. In biometrics, FAR (False Acceptance Rate) measures unauthorized impostor accepts, while FRR (False Rejection Rate) measures legitimate users wrongly denied.',
          aRu: 'Passkeys используют асимметричную подпись вызова с жёсткой привязкой к домену, поэтому на поддельном сайте ключ просто не подпишет запрос. В биометрии FAR оценивает долю ложных допусков чужаков, а FRR — долю ложных отказов своим пользователям.'
        },
        {
          qEn: 'What caused the Microsoft Midnight Blizzard (2024) and Marks & Spencer (2025) compromises?',
          qRu: 'Что стало причиной атак Microsoft Midnight Blizzard (2024) и Marks & Spencer (2025)?',
          aEn: 'Midnight Blizzard exploited a legacy non-MFA test tenant account via password spraying and pivoted through an overprivileged OAuth app. Marks & Spencer was breached via help desk social engineering, convincing support staff to reset employee passwords and MFA tokens.',
          aRu: 'В Microsoft Midnight Blizzard злоумышленники подобрали пароль методом spraying к тестовому аккаунту без MFA и использовали избыточные права OAuth. В Marks & Spencer атакующие применили социальную инженерию против службы поддержки для сброса паролей и MFA сотрудников.'
        }
      ]
    },
    {
      id: 'lec12',
      part: 'part6',
      code: 'L12',
      lectures: ['L12'],
      titleEn: 'Lecture 12 — Information Security Risk Management & Incident Response',
      titleRu: 'Лекция 12 — Управление рисками информационной безопасности и реагирование на инциденты',
      summaryEn: 'Comprehensive conspect of KBTU Lecture 12 (Prof. Assel K. Mukasheva, slides titled Access Management / Risk mitigation covering IS Risk Management & IR): Event vs. Incident vs. Personal Data Breach (ISO 27000, GDPR Art. 4(12), RK Law 94-V), Risk = Likelihood × Impact, 5-step risk process (ISO 27005:2022 / ISO 27001:2022), 3×3 matrix, 4 treatment options (Modify, Avoid, Share, Retain) + Residual risk & Risk Register, IS Risk vs. DPIA (GDPR Art. 35–36), IR frameworks (NIST SP 800-61 Rev. 3 2025, ISO 27035-1:2023, SANS PICERL 6 stages), 4 severity levels, breach notification laws (RK 94-V 1 working day / 2026 Rules, RK 418-V 3h to KZ-CERT/NCC IS, GDPR 72h, NIS2 24h/72h/1mo), cases (Equifax 2017, Maersk NotPetya 2017, Uber 2016), and KPIs (MTTD, MTTR).',
      summaryRu: 'Подробный конспект лекции 12 КБТУ (проф. А.К. Мукашева): различия события, инцидента ИБ и нарушения персональных данных (ISO 27000, GDPR ст. 4(12), Закон РК № 94-V), формула Risk = Likelihood × Impact, 5 этапов управления рисками (ISO 27005:2022 / ISO 27001:2022), матрица 3×3, 4 стратегии обработки риска (снизить, избежать, передать, принять), остаточный риск и реестр рисков, оценка рисков ИБ и DPIA (GDPR ст. 35–36), фреймворки реагирования (NIST SP 800-61 Rev. 3 2025, ISO 27035-1:2023, SANS PICERL — 6 этапов), 4 уровня критичности, сроки уведомления об утечках (Закон РК 94-V — 1 рабочий день / Правила 2026, Закон РК 418-V — 3 часа в KZ-CERT/НКЦИБ/ОЦИБ, GDPR — 72 ч, NIS2 — 24 ч / 72 ч / 1 мес), кейсы Equifax, Maersk и Uber, а также метрики MTTD и MTTR.',
      tags: ['l12', 'risk-management', 'iso-27005', 'dpia', 'incident-response', 'nist-800-61-rev3', 'picerl', 'kz-cert', 'ncc-is', 'rk-law-418-v', 'gdpr-72h', 'nis2', 'mttd-mttr'],
      sections: [
        {
          id: 'lec12-1',
          num: '12.1',
          titleEn: 'Event vs. Incident vs. Personal Data Breach & Risk Management Process (ISO 27005:2022)',
          titleRu: 'Событие, инцидент ИБ и утечка персональных данных; процесс управления рисками (ISO 27005:2022)',
          en: '<p><strong>Event vs. Incident vs. Personal Data Breach:</strong></p>' +
              '<ul>' +
                '<li><strong>Information Security Event (<code>ISO 27000</code>):</strong> Any observable occurrence in a system or network indicating a possible breach of security policy or failure of controls (e.g., a single failed login or port scan). Most events are routine and benign.</li>' +
                '<li><strong>Information Security Incident (<code>ISO 27000</code>):</strong> One or a series of unwanted/unexpected IS events that have a significant probability of compromising business operations and threatening information security (confirmed CIA violation).</li>' +
                '<li><strong>Personal Data Breach (<code>GDPR Art. 4(12)</code> / <code>RK Law No. 94-V</code>):</strong> A security breach leading to accidental or unlawful destruction, loss, alteration, unauthorized disclosure of, or access to <em>personal data</em>. Every personal data breach is an IS incident, but not every IS incident involves personal data (e.g., a DDoS outage without data exposure).</li>' +
              '</ul>' +
              '<p><strong>Risk Formula &amp; 5-Step Risk Process (<code>ISO 27005:2022</code> / <code>ISO 27001:2022</code>):</strong> Risk is quantified qualitatively or quantitatively as <strong><code>Risk = Likelihood × Impact</code></strong> (often mapped on a <strong>3×3 Risk Matrix</strong>: Low/Medium/High likelihood × Low/Medium/High impact). The five continuous risk management steps are: (1) <strong>Establish Context</strong> (scope, legal requirements, risk appetite), (2) <strong>Risk Identification</strong> (assets, threats, vulnerabilities, consequences), (3) <strong>Risk Analysis</strong> (likelihood × impact scoring), (4) <strong>Risk Evaluation</strong> (comparing against acceptance criteria to prioritize), and (5) <strong>Risk Treatment</strong>, followed by ongoing monitoring and communication.</p>' +
              '<p><strong>4 Risk Treatment Options, Residual Risk &amp; Risk Register:</strong> Organizations treat evaluated risks using four actions: <strong>Modify / Mitigate</strong> (implement technical/organizational controls to reduce likelihood or impact), <strong>Avoid</strong> (discontinue the risky activity or system), <strong>Share / Transfer</strong> (cyber insurance, outsourcing—note legal accountability often remains), and <strong>Retain / Accept</strong> (formally approve low/cost-prohibitive risk). Whatever risk remains after controls is <strong>Residual Risk</strong>, documented alongside owners, scores, and deadlines in the formal <strong>Risk Register</strong>.</p>',
          ru: '<p><strong>Различие понятий (Событие vs Инцидент vs Утечка ПДн):</strong></p>' +
              '<ul>' +
                '<li><strong>Событие ИБ (<code>ISO 27000</code>):</strong> любое наблюдаемое явление в системе или сети (неудачный вход, срабатывание антивируса, сканирование порта), не обязательно означающее атаку.</li>' +
                '<li><strong>Инцидент ИБ (<code>ISO 27000</code>):</strong> одно или серия нежелательных/неожиданных событий ИБ, которые с высокой вероятностью компрометируют бизнес-процессы и угрожают безопасности (подтверждённое нарушение CIA).</li>' +
                '<li><strong>Нарушение безопасности персональных данных (<code>GDPR ст. 4(12)</code> / <code>Закон РК № 94-V</code>):</strong> нарушение защиты, приведшее к случайному или незаконному уничтожению, потере, изменению, несанкционированному раскрытию или доступу к <em>персональным данным</em>. Любая утечка ПДн является инцидентом ИБ, но не каждый инцидент затрагивает ПДн.</li>' +
              '</ul>' +
              '<p><strong>Формула и 5 этапов управления рисками (<code>ISO 27005:2022</code> / <code>ISO 27001:2022</code>):</strong> Риск оценивается по формуле <strong><code>Risk = Likelihood (Вероятность) × Impact (Последствия/Ущерб)</code></strong> (например, на <strong>матрице 3×3</strong>). Пять шагов процесса: (1) <strong>установление контекста</strong> (границы и риск-аппетит), (2) <strong>идентификация рисков</strong> (активы, угрозы, уязвимости), (3) <strong>анализ</strong> (расчёт вероятности и ущерба), (4) <strong>оценка</strong> (приоритизация по критериям допустимости) и (5) <strong>обработка рисков</strong>.</p>' +
              '<p><strong>4 стратегии обработки, остаточный риск и реестр рисков:</strong> Риск можно: (1) <strong>снизить / модифицировать (Modify)</strong> мерами защиты, (2) <strong>избежать (Avoid)</strong> путём отказа от опасной операции, (3) <strong>передать / разделить (Share)</strong> через страхование или аутсорсинг или (4) <strong>принять (Retain)</strong> официальным решением руководства. Уровень угрозы, сохраняющийся после применения мер, называется <strong>остаточным риском (Residual Risk)</strong>; все риски, владельцы и планы фиксируются в <strong>реестре рисков (Risk Register)</strong>.</p>',
          table: {
            captionEn: '4 Risk Treatment Options & IS Risk vs. DPIA Comparison',
            captionRu: '4 стратегии обработки риска и сравнение оценки рисков ИБ с DPIA',
            headersEn: ['Concept', 'Purpose / Mechanism', 'Standard / Legal Basis'],
            headersRu: ['Понятие', 'Назначение / механизм', 'Стандарт / правовая база'],
            rows: [
              ['Modify (Mitigate)', 'Apply technical/administrative controls to cut likelihood/impact', 'ISO 27005 / ISO 27001'],
              ['Avoid', 'Stop or redesign business process to eliminate risk source', 'ISO 27005'],
              ['Share (Transfer)', 'Cyber insurance or contractual SLA transfer (responsibility stays)', 'ISO 27005'],
              ['Retain (Accept)', 'Formally accept risk within risk appetite', 'Risk Register sign-off'],
              ['IS Risk Assessment vs. DPIA', 'IS Risk protects org CIA & assets; DPIA protects rights/freedoms of data subjects before high-risk processing', 'ISO 27005 vs. GDPR Art. 35–36']
            ]
          }
        },
        {
          id: 'lec12-2',
          num: '12.2',
          titleEn: 'IS Risk Assessment vs. DPIA (GDPR Art. 35–36) & Incident Response Frameworks (NIST Rev. 3, ISO 27035, SANS PICERL)',
          titleRu: 'Оценка рисков ИБ против DPIA (GDPR ст. 35–36) и фреймворки реагирования (NIST Rev. 3, ISO 27035, PICERL)',
          en: '<p><strong>IS Risk Assessment vs. DPIA (<code>GDPR Art. 35–36</code>):</strong> While an Information Security Risk Assessment evaluates threats to the <em>organization’s</em> CIA and business continuity, a <strong>Data Protection Impact Assessment (DPIA)</strong> under GDPR Articles 35–36 specifically evaluates risks to the <em>fundamental rights and freedoms of individuals (data subjects)</em> prior to launching high-risk data processing (e.g., large-scale profiling, biometric surveillance, sensitive health data). If high residual risk cannot be mitigated, Article 36 requires prior consultation with the Supervisory Authority.</p>' +
              '<p><strong>Modern Incident Response Frameworks:</strong> Organizations structure IR using three complementary global references: <strong><code>NIST SP 800-61 Rev. 3 (2025)</code></strong> (aligning incident response directly with NIST CSF 2.0 Govern/Identify/Protect/Detect/Respond/Recover functions), <strong><code>ISO/IEC 27035-1:2023</code></strong> (international incident management principles and governance), and the classic operational <strong><code>SANS PICERL</code></strong> 6-stage lifecycle:</p>' +
              '<ol>' +
                '<li><strong>Prepare:</strong> Build IR playbooks, contact lists, backups, logging/SIEM visibility, and trained CSIRT roles before an attack.</li>' +
                '<li><strong>Detect / Identify:</strong> Triage alerts, distinguish true incidents from benign events, determine scope, and classify across <strong>4 Severity Levels</strong> (<em>Low, Medium, High, Critical</em>).</li>' +
                '<li><strong>Contain:</strong> Stop bleeding immediately—short-term containment (network isolation, disabling compromised accounts/tokens) and long-term containment while preserving forensic evidence.</li>' +
                '<li><strong>Eradicate:</strong> Remove root cause completely—purge malware, close backdoors, patch exploited CVEs, rotate all exposed secrets.</li>' +
                '<li><strong>Recover:</strong> Restore clean systems from verified backups, monitor closely for re-infection, and validate normal operations.</li>' +
                '<li><strong>Learn (Lessons Learned):</strong> Conduct a blameless post-incident review, update playbooks/controls, and track root-cause remediation.</li>' +
              '</ol>',
          ru: '<p><strong>Оценка рисков ИБ и DPIA (<code>GDPR ст. 35–36</code>):</strong> Оценка рисков ИБ фокусируется на защите активов и непрерывности самой <em>организации</em>. <strong>DPIA (оценка воздействия на защиту данных)</strong> по ст. 35–36 GDPR обязательна перед запуском высокорисковой обработки (массовый профилинг, биометрия, особые категории данных) и оценивает ущерб для <em>прав и свобод субъектов персональных данных</em>; при невозможности снизить высокий остаточный риск требуется консультация с регулятором (ст. 36).</p>' +
              '<p><strong>Фреймворки реагирования на инциденты (IR):</strong> В мировой практике используют <strong><code>NIST SP 800-61 Rev. 3 (2025)</code></strong> (увязанный с функциями NIST CSF 2.0), <strong><code>ISO/IEC 27035-1:2023</code></strong> и операционный цикл <strong><code>SANS PICERL</code></strong> из 6 этапов:</p>' +
              '<ol>' +
                '<li><strong>Prepare (Подготовка):</strong> плейбуки, распределение ролей CSIRT, настройка SIEM/логов, резервные копии и контакты регуляторов.</li>' +
                '<li><strong>Detect / Identify (Обнаружение и идентификация):</strong> триаж событий, подтверждение инцидента и присвоение одного из <strong>4 уровней критичности</strong> (<em>Low, Medium, High, Critical</em>).</li>' +
                '<li><strong>Contain (Сдерживание):</strong> быстрая изоляция заражённых хостов и блокировка скомпрометированных учётных записей без уничтожения улик.</li>' +
                '<li><strong>Eradicate (Устранение):</strong> удаление вредоносного ПО, закрытие уязвимостей, зачистка механизмов закрепления и смена ключей.</li>' +
                '<li><strong>Recover (Восстановление):</strong> возврат сервисов из проверенных чистых бэкапов и усиленный мониторинг.</li>' +
                '<li><strong>Learn (Извлечение уроков):</strong> разбор причин инцидента (Post-Incident Review), обновление политик и правил мониторинга.</li>' +
              '</ol>',
          hook: {
            en: 'Memory Hook: PICERL = Prepare -> Identify -> Contain -> Eradicate -> Recover -> Learn. Contain stops the bleeding; Eradicate pulls out the knife.',
            ru: 'Крючок: PICERL = Подготовка -> Идентификация -> Сдерживание -> Устранение -> Восстановление -> Уроки.'
          }
        },
        {
          id: 'lec12-3',
          num: '12.3',
          titleEn: 'Mandatory Breach Notification Timelines (RK Laws 94-V & 418-V, GDPR, NIS2)',
          titleRu: 'Обязательные сроки уведомления об инцидентах и утечках (Законы РК № 94-V и № 418-V, GDPR, NIS2)',
          en: '<p>Modern cybersecurity law penalizes silent cover-ups heavily. Organizations operating in Kazakhstan and internationally must obey strict statutory notification clocks from the moment an incident or personal data breach is discovered:</p>' +
              '<ul>' +
                '<li><strong>Kazakhstan Law No. 94-V (On Personal Data and Their Protection):</strong> Operators/owners must notify the authorized data-protection body within <strong>1 working day</strong> of discovering a personal data security breach. Under updated <strong>2026 Rules</strong>, affected citizens (data subjects) must also receive timely breach notifications via <strong>eGov / SMS</strong> channels so they can protect their finances and accounts.</li>' +
                '<li><strong>Kazakhstan Law No. 418-V (On Informatization):</strong> Critical and public/corporate information infrastructure owners must report cybersecurity incidents to <strong>KZ-CERT</strong>, the <strong>National Coordination Center for Information Security (NCC IS / НКЦИБ)</strong>, and Operational IS Centers (<strong>ОЦИБ</strong>) within <strong>3 hours</strong> of detection.</li>' +
                '<li><strong>EU GDPR (Articles 33 &amp; 34):</strong> Notify the Supervisory Authority within <strong>72 hours</strong> of becoming aware of a personal data breach (<code>Art. 33</code>), and notify affected individuals <strong>without undue delay</strong> when the breach poses a high risk to their rights and freedoms (<code>Art. 34</code>).</li>' +
                '<li><strong>EU NIS2 Directive (Article 23):</strong> Uses a strict three-stage reporting cascade for essential/important entities: <strong>24 hours</strong> (early warning) → <strong>72 hours</strong> (formal incident notification with initial severity/IoCs) → <strong>1 month</strong> (comprehensive final report with root cause and cross-border impact).</li>' +
              '</ul>',
          ru: '<p>Современное законодательство жёстко наказывает за сокрытие утечек и требует оперативного информирования регуляторов и граждан:</p>' +
              '<ul>' +
                '<li><strong>Закон РК № 94-V («О персональных данных и их защите»):</strong> собственник/оператор обязан уведомить уполномоченный орган о нарушении безопасности персональных данных в течение <strong>1 рабочего дня</strong> с момента обнаружения. По обновлённым <strong>Правилам 2026 года</strong> гражданам дополнительно направляются уведомления через <strong>eGov / SMS</strong>.</li>' +
                '<li><strong>Закон РК № 418-V («Об информатизации»):</strong> субъекты информатизации обязаны сообщать об инцидентах ИБ в <strong>KZ-CERT</strong>, <strong>Национальный координационный центр информационной безопасности (НКЦИБ / NCC IS)</strong> и оперативные центры ИБ (<strong>ОЦИБ</strong>) в течение <strong>3 часов</strong>.</li>' +
                '<li><strong>EU GDPR (ст. 33 и 34):</strong> уведомление надзорного органа в течение <strong>72 часов</strong> (ст. 33), а при высоком риске для прав субъектов — уведомление пострадавших граждан <strong>без неоправданной задержки</strong> (ст. 34).</li>' +
                '<li><strong>Директива ЕС NIS2 (ст. 23):</strong> трёхступенчатый регламент для критических и важных организаций: <strong>24 часа</strong> (раннее предупреждение) → <strong>72 часа</strong> (оценка инцидента и индикаторы компрометации) → <strong>1 месяц</strong> (итоговый отчёт с анализом причин).</li>' +
              '</ul>',
          table: {
            captionEn: 'Statutory Breach & Incident Notification Deadlines',
            captionRu: 'Сроки уведомления об инцидентах и утечках по законам РК и ЕС',
            headersEn: ['Regulation / Law', 'Recipient(s)', 'Mandatory Timeline'],
            headersRu: ['Закон / директива', 'Кому направляется уведомление', 'Обязательный срок'],
            rows: [
              ['RK Law No. 418-V (Informatization)', 'KZ-CERT, NCC IS (НКЦИБ), Operational IS Centers (ОЦИБ)', '3 hours from detection'],
              ['RK Law No. 94-V (Personal Data)', 'Authorized PD body (+ citizens via eGov/SMS under 2026 Rules)', '1 working day to body'],
              ['EU GDPR Art. 33 / 34', 'Supervisory Authority (Art. 33) & Individuals (Art. 34)', '72 hours (authority) / Undue delay (individuals)'],
              ['EU NIS2 Art. 23', 'CSIRT / National Competent Authority', '24h early warning -> 72h notification -> 1 month final report']
            ]
          }
        },
        {
          id: 'lec12-4',
          num: '12.4',
          titleEn: 'Landmark IR Case Studies (Equifax 2017, Maersk NotPetya 2017, Uber 2016) & KPIs (MTTD, MTTR)',
          titleRu: 'Знаковые кейсы реагирования (Equifax 2017, Maersk NotPetya 2017, Uber 2016) и метрики MTTD/MTTR',
          en: '<p><strong>Three Landmark Case Studies in Risk &amp; Incident Response:</strong></p>' +
              '<ul>' +
                '<li><strong>Equifax (2017) — Vulnerability &amp; Detection Failure:</strong> Failure to patch a known critical Apache Struts flaw (<code>CVE-2017-5638</code>) plus expired TLS monitoring certificates left attackers undetected for <strong>76 days</strong>, exposing 147M+ records and demonstrating catastrophic failure in vulnerability tracking and detection.</li>' +
                '<li><strong>Maersk / NotPetya (2017) — Global Containment &amp; Recovery:</strong> The destructive <em>NotPetya</em> wiper crippled shipping giant Maersk’s entire Windows Active Directory across 49,000+ endpoints and 1,200+ applications within minutes. Recovery succeeded only because a single domain controller in Ghana happened to be offline during a power outage—preserving a clean AD copy for rebuilding.</li>' +
                '<li><strong>Uber (2016) — Cover-Up &amp; Criminal Liability:</strong> After attackers stole 57M rider/driver records from an AWS S3 bucket using keys left on GitHub, Uber’s security leadership paid $100,000 disguised as a "bug bounty" and concealed the breach for over a year instead of notifying regulators/victims. Result: federal criminal conviction of the former CISO for obstruction of justice—proving that hiding a breach is far worse than suffering one.</li>' +
              '</ul>' +
              '<p><strong>Incident Response KPIs:</strong> Security teams measure operational effectiveness continuously using three core metrics: <strong>MTTD (Mean Time to Detect)</strong>—average time from initial compromise to alert/discovery; <strong>MTTR (Mean Time to Respond / Recover)</strong>—average time from detection to containment and full service restoration; and <strong>% of Vulnerabilities / Incidents Fixed</strong> within SLA targets.</p>',
          ru: '<p><strong>Три показательных кейса из мировой практики:</strong></p>' +
              '<ul>' +
                '<li><strong>Equifax (2017):</strong> неустранённая критическая уязвимость Apache Struts (<code>CVE-2017-5638</code>) и просроченный сертификат системы инспекции трафика позволили злоумышленникам незаметно выкачивать данные <strong>76 дней</strong> (пострадали ~147 млн человек).</li>' +
                '<li><strong>Maersk / NotPetya (2017):</strong> вайпер <em>NotPetya</em> за считанные минуты уничтожил инфраструктуру мирового логистического гиганта (десятки тысяч ПК и серверов). Компанию спасло случайное отключение электричества в офисе в Гане, благодаря чему уцелел один несинхронизированный контроллер домена Active Directory.</li>' +
                '<li><strong>Uber (2016):</strong> хакеры украли данные 57 млн пользователей, найдя ключи AWS на GitHub. Руководство скрыло инцидент, выплатив взломщикам $100 тыс. под видом «bug bounty» и умолчав перед регуляторами. Итог — уголовный приговор бывшему CISO: сокрытие инцидента разрушает репутацию и карьеру сильнее самой атаки.</li>' +
              '</ul>' +
              '<p><strong>Ключевые метрики эффективности (KPI):</strong> <strong>MTTD (Mean Time to Detect)</strong> — среднее время от момента взлома до обнаружения; <strong>MTTR (Mean Time to Respond/Recover)</strong> — среднее время от обнаружения до локализации и восстановления; а также <strong>процент закрытых в срок уязвимостей и инцидентов</strong>.</p>',
          trap: {
            en: 'Exam Trap: Confusing RK Law 418-V (3 hours to KZ-CERT/NCC IS) with RK Law 94-V (1 working day to personal data authority). Know both numbers and recipients!',
            ru: 'Ловушка экзамена: путать сроки Закона РК № 418-V (3 часа в KZ-CERT/НКЦИБ/ОЦИБ) и Закона РК № 94-V (1 рабочий день в уполномоченный орган по ПДн).'
          }
        }
      ],
      quiz: [
        {
          qEn: 'How do an IS Event, an IS Incident, and a Personal Data Breach differ under ISO 27000 and GDPR Art. 4(12)?',
          qRu: 'В чём разница между событием ИБ, инцидентом ИБ и нарушением безопасности персональных данных по ISO 27000 и GDPR ст. 4(12)?',
          aEn: 'An IS event is any observable occurrence (not necessarily harmful). An IS incident is an event or series of events with high probability of compromising operations/CIA. A personal data breach specifically involves destruction, loss, alteration, or unauthorized disclosure/access to personal data.',
          aRu: 'Событие ИБ — любое наблюдаемое явление в системе. Инцидент ИБ — нежелательное событие с высокой вероятностью компрометации бизнеса и CIA. Утечка ПДн — это инцидент, конкретно приводящий к потере, изменению или раскрытию персональных данных.'
        },
        {
          qEn: 'List the 4 risk treatment options and explain the difference between an IS Risk Assessment and a GDPR DPIA.',
          qRu: 'Назовите 4 стратегии обработки риска и объясните отличие оценки рисков ИБ от DPIA по GDPR.',
          aEn: 'The 4 risk treatments are Modify (mitigate), Avoid, Share (transfer), and Retain (accept), leaving Residual Risk recorded in the Risk Register. An IS Risk Assessment protects organizational assets/CIA, whereas a DPIA (GDPR Art. 35-36) assesses risks to the rights and freedoms of data subjects before high-risk data processing.',
          aRu: '4 стратегии: снизить (Modify), избежать (Avoid), передать (Share) и принять (Retain); оставшийся риск (Residual Risk) заносится в реестр. Оценка рисков ИБ защищает активы организации, а DPIA (GDPR ст. 35–36) оценивает риски для прав и свобод субъектов данных.'
        },
        {
          qEn: 'Compare the breach notification deadlines under RK Law 418-V, RK Law 94-V, GDPR, and NIS2.',
          qRu: 'Сравните сроки уведомления об инцидентах по Законам РК № 418-V и № 94-V, GDPR и NIS2.',
          aEn: 'RK Law 418-V requires reporting to KZ-CERT / NCC IS / Operational IS centers within 3 hours. RK Law 94-V requires notifying the PD authority within 1 working day (plus citizen notification via eGov/SMS under 2026 Rules). GDPR requires 72 hours (Art. 33) and undue delay to individuals (Art. 34). NIS2 Art. 23 mandates 24h early warning -> 72h notification -> 1 month final report.',
          aRu: 'Закон РК № 418-V — 3 часа в KZ-CERT/НКЦИБ/ОЦИБ; Закон РК № 94-V — 1 рабочий день уполномоченному органу (и уведомление граждан через eGov/SMS по Правилам 2026); GDPR — 72 ч регулятору (ст. 33) и без задержки гражданам (ст. 34); NIS2 ст. 23 — 24 ч / 72 ч / 1 месяц.'
        },
        {
          qEn: 'Name the 6 stages of SANS PICERL and explain what MTTD and MTTR measure.',
          qRu: 'Назовите 6 этапов SANS PICERL и объясните, что измеряют метрики MTTD и MTTR.',
          aEn: 'SANS PICERL stands for Prepare, Identify (Detect), Contain, Eradicate, Recover, and Learn (Lessons Learned). MTTD (Mean Time to Detect) measures average time from compromise to discovery, while MTTR (Mean Time to Respond/Recover) measures average time from detection to containment and recovery.',
          aRu: 'SANS PICERL: Подготовка, Идентификация (обнаружение), Сдерживание, Устранение, Восстановление, Извлечение уроков. MTTD показывает среднее время от атаки до обнаружения, а MTTR — от обнаружения до локализации и восстановления.'
        }
      ]
    },
    {
      id: 'lec13',
      part: 'part6',
      code: 'L13',
      lectures: ['L13'],
      titleEn: 'Lecture 13 — Vulnerability Assessment, Data Security & Corporate Security',
      titleRu: 'Лекция 13 — Оценка уязвимостей, защита данных и корпоративная безопасность',
      summaryEn: 'Comprehensive conspect of KBTU Lecture 13 (42 slides, Taubayev Azamat): Part 1 Vulnerability Assessment (0-day vs n-day, Assessment vs Pentest vs VM, 5-step VM lifecycle Discover->Prioritise->Remediate->Verify->Report, NIST SP 800-40 Rev.4 / ISO 27001 A.8.8 / NIST 800-53 RA-5/SI-2, 6 assessment types + SAST/DAST/SCA, 4 scan choices + Rule Zero, Nmap/OpenVAS/Nessus/ZAP/Trivy/Prowler, CVE/CWE/NVD/CPE, CVSS v4.0 B/BT/BE/BTE & AT/VC/SC vectors, CVSS+EPSS+CISA KEV+Asset context & BOD 26-04 SLAs 3d/15d/30d/90d); Part 2 Data Security (6-stage lifecycle & NIST 800-88, 4 classification levels ISO 27001 A.5.12/13, 3 data states + Confidential Computing SGX/TDX/SEV, KMS/HSM/Envelope encryption, Encryption vs Hashing vs Tokenization vs Masking vs Anonymisation, DLP modes, 3-2-1-1-0 Backup Rule, STRIDE threat modeling, GDPR / KZ 94-V Art.12 / PCI DSS v4.0); Part 3 Corporate Security (6 domains + PDCA, Three Lines Model IIA 2020 / ISO 27001 A.5.2, Policy->Standard->Procedure->Guideline, Asset Register, BIA RPO/RTO/MTD with RTO < MTD, BCP/DRP Hot/Warm/Cold sites & 4 test levels, People 62% breaches, Equifax 2017 deep dive CVE-2017-5638).',
      summaryRu: 'Полный конспект лекции 13 КБТУ (42 слайда, Азамат Таубаев): Часть 1 Оценка уязвимостей (0-day vs n-day, Assessment vs Pentest vs VM, 5-шаговый цикл VM Discover->Prioritise->Remediate->Verify->Report, NIST 800-40 Rev.4 / ISO 27001 A.8.8 / RA-5/SI-2, 6 видов оценки + SAST/DAST/SCA, 4 выбора сканирования + Нулевое правило, инструменты Nmap/OpenVAS/Nessus/ZAP/Trivy/Prowler, CVE/CWE/NVD/CPE, CVSS v4.0 и векторы AT/VC/SC, приоритизация CVSS+EPSS+CISA KEV и SLA 3/15/30/90 дней); Часть 2 Защита данных (6 стадий и NIST 800-88, 4 уровня классификации ISO 27001 A.5.12/13, 3 состояния + Confidential Computing SGX/TDX/SEV, KMS/HSM/конвертное шифрование, токенизация/маскирование/анонимизация, режимы DLP, правило бэкапов 3-2-1-1-0, модель угроз STRIDE, GDPR/Закон РК 94-V ст.12/PCI DSS v4.0); Часть 3 Корпоративная безопасность (6 доменов + PDCA, Модель трёх линий IIA 2020 / ISO 27001 A.5.2, иерархия Policy->Standard->Procedure->Guideline, реестр активов, BIA RPO/RTO/MTD при RTO < MTD, BCP/DRP Hot/Warm/Cold и 4 уровня тестов, человеческий фактор 62%, детальный разбор Equifax 2017).',
      tags: ['l13', 'vulnerability-management', 'cvss-v4', 'epss', 'cisa-kev', 'sast-dast-sca', 'data-lifecycle', 'confidential-computing', '3-2-1-1-0', 'stride', 'three-lines-model', 'bia-rto-rpo-mtd', 'bcp-drp', 'equifax-2017'],
      sections: [
        {
          id: 'lec13-1',
          num: '13.1',
          titleEn: 'Part 1A: Vulnerability Assessment vs. Pentest vs. VM Lifecycle & Scan Types / Tools',
          titleRu: 'Часть 1А: Оценка уязвимостей, пентест и цикл VM (NIST 800-40, SAST/DAST/SCA, инструменты)',
          en: '<p><strong>Zero-Day vs. n-Day &amp; Three Disciplines:</strong> A <strong>zero-day</strong> vulnerability is unknown to the vendor with no available patch (0 days of protection), whereas an <strong>n-day</strong> vulnerability already has an assigned CVE and public fix—yet most breaches exploit unpatched n-days. Distinguish three practices: <strong>Vulnerability Assessment</strong> (breadth-first discovery, identification, and prioritization of flaws), <strong>Penetration Testing</strong> (depth-first authorized exploitation chaining flaws to prove business impact), and <strong>Vulnerability Management (VM)</strong> (the continuous organizational program governing both).</p>' +
              '<p><strong>5-Step VM Lifecycle (<code>NIST SP 800-40 Rev. 4</code>, <code>ISO 27001 A.8.8</code>, <code>NIST SP 800-53 RA-5 / SI-2</code>):</strong> <strong>(1) Discover</strong> (asset inventory + scanning) → <strong>(2) Prioritise</strong> (risk scoring) → <strong>(3) Remediate</strong> (patch, reconfigure, or compensate) → <strong>(4) Verify</strong> (re-scan to prove the fix actually worked—<strong>the most commonly skipped step!</strong>) → <strong>(5) Report</strong> (SLA tracking and executive metrics).</p>' +
              '<p><strong>6 Assessment Types, AppSec Testing &amp; 4 Scan Design Choices:</strong> Assessments cover Host/Network, Web Application, Cloud Configuration, Container/Dependency, Wireless, and Configuration/Compliance audits; in software pipelines this combines <strong>SAST</strong> (static source-code analysis), <strong>DAST</strong> (black-box dynamic testing of running apps), and <strong>SCA</strong> (Software Composition Analysis of third-party open-source libraries). Every scan involves four design choices: <em>Authenticated vs. Unauthenticated</em> (credentialed checks catch local missing patches), <em>External vs. Internal</em>, <em>Agent vs. Agentless</em>, and <em>Passive vs. Active</em>—always governed by <strong>Rule Zero: obtain explicit written authorization and defined scope before scanning</strong>. Core tools include <code>Nmap</code> (discovery/ports), <code>OpenVAS</code> / <code>Nessus</code> / <code>Qualys</code> (infra scanners), <code>OWASP ZAP</code> / <code>Burp Suite</code> (DAST/web), <code>Trivy</code> / <code>Dependabot</code> (containers &amp; SCA), and <code>Prowler</code> / <code>ScoutSuite</code> (cloud posture).</p>',
          ru: '<p><strong>Zero-day против n-day и три дисциплины:</strong> <strong>Zero-day (0-day)</strong> — уязвимость, неизвестная вендору и не имеющая патча; <strong>n-day</strong> — уже известная уязвимость с выпущенным исправлением (именно на незакрытые n-day приходится большинство взломов). Различают: <strong>Оценку уязвимостей (Vulnerability Assessment)</strong> — широкий поиск и приоритизацию слабых мест; <strong>Пентест</strong> — глубокую имитацию реального взлома по цепочке атак; <strong>Управление уязвимостями (VM)</strong> — непрерывный процесс.</p>' +
              '<p><strong>5 этапов цикла VM (<code>NIST SP 800-40 Rev. 4</code>, <code>ISO 27001 A.8.8</code>, <code>NIST 800-53 RA-5 / SI-2</code>):</strong> <strong>(1) Discover</strong> (обнаружение активов и уязвимостей) → <strong>(2) Prioritise</strong> (приоритизация) → <strong>(3) Remediate</strong> (устранение) → <strong>(4) Verify</strong> (повторное сканирование для подтверждения исправления — <strong>этап, который пропускают чаще всего!</strong>) → <strong>(5) Report</strong> (отчётность по SLA).</p>' +
              '<p><strong>Виды тестирования, SAST/DAST/SCA и «Нулевое правило»:</strong> В разработку встраиваются <strong>SAST</strong> (статический анализ исходного кода), <strong>DAST</strong> (динамический тест работающего приложения снаружи) и <strong>SCA</strong> (проверка сторонних зависимостей). При настройке сканирования выбирают: <em>с учётными данными или без (Authenticated/Unauthenticated)</em>, <em>внешнее или внутреннее</em>, <em>агентское или безагентное</em>, <em>пассивное или активное</em> — при строгом соблюдении <strong>Rule Zero (письменное разрешение и согласованный периметр до старта)</strong>. Инструменты: <code>Nmap</code>, <code>OpenVAS</code>/<code>Nessus</code>/<code>Qualys</code>, <code>OWASP ZAP</code>/<code>Burp Suite</code>, <code>Trivy</code>/<code>Dependabot</code>, <code>Prowler</code>/<code>ScoutSuite</code>.</p>',
          trap: {
            en: 'Exam Trap: Skipping Step 4 (Verify) after applying a patch, or running an active scan without Rule Zero written authorization. A patch applied without re-scanning leaves broken configs or un-restarted services undetected.',
            ru: 'Ловушка экзамена: пропускать 4-й этап Verify (повторную проверку после патча) или запускать сканер без письменного разрешения (Rule Zero).'
          }
        },
        {
          id: 'lec13-2',
          num: '13.2',
          titleEn: 'Part 1B: CVE/CWE/NVD/CPE, CVSS v4.0, EPSS + CISA KEV Prioritisation & SLAs',
          titleRu: 'Часть 1Б: CVE/CWE/NVD/CPE, CVSS v4.0, приоритизация EPSS + CISA KEV и сроки SLA',
          en: '<p><strong>Vulnerability Identifiers:</strong> <strong>CVE</strong> (Common Vulnerabilities and Exposures—unique ID for a specific flaw like <code>CVE-2017-5638</code>), <strong>CWE</strong> (Common Weakness Enumeration—root software weakness class like CWE-89 SQLi), <strong>NVD</strong> (National Vulnerability Database enriching CVEs with severity/CPEs), and <strong>CPE</strong> (Common Platform Enumeration—standardized naming of affected OS/apps/hardware).</p>' +
              '<p><strong>CVSS v4.0 Architecture:</strong> CVSS v4.0 organizes scoring into four metric groups—<strong>Base</strong> (intrinsic severity), <strong>Threat</strong> (exploit maturity), <strong>Environmental</strong> (asset criticality &amp; mitigating controls), and <strong>Supplemental</strong> (non-scoring context like Automatable or Recovery)—producing explicit nomenclature labels: <code>CVSS-B</code>, <code>CVSS-BT</code>, <code>CVSS-BE</code>, or <code>CVSS-BTE</code>. Key new v4.0 vector improvements include <strong><code>AT</code> (Attack Requirements)</strong> separating race/deployment preconditions from Attack Complexity, and distinct impact ratings for the <strong>Vulnerable System (<code>VC/VI/VA</code>)</strong> versus <strong>Subsequent Systems (<code>SC/SI/SA</code>)</strong>.</p>' +
              '<p><strong>Risk-Based Prioritisation &amp; SLAs (<code>BOD 26-04</code>):</strong> Relying on Base CVSS alone creates alert fatigue because ~5–6% of CVEs are ever exploited in the wild. Modern prioritization fuses four signals: <strong><code>CVSS + EPSS (Exploit Prediction Scoring System probability) + CISA KEV (Known Exploited Vulnerabilities catalog) + Asset Context</code></strong> (internet exposure &amp; data sensitivity). Under mandates like CISA <strong>BOD 26-04</strong> and mature enterprise SLAs, remediation targets are: <strong>3 days</strong> (CISA KEV on internet-facing assets), <strong>15 days</strong> (Critical), <strong>30 days</strong> (High), and <strong>90 days</strong> (Medium).</p>',
          ru: '<p><strong>Справочники уязвимостей:</strong> <strong>CVE</strong> — уникальный номер конкретной уязвимости (например, <code>CVE-2017-5638</code>); <strong>CWE</strong> — класс программной ошибки (например, SQL-инъекция); <strong>NVD</strong> — база данных с оценками и описанием CVE; <strong>CPE</strong> — стандартное имя платформы/ПО.</p>' +
              '<p><strong>CVSS v4.0:</strong> Четвёртая версия делит метрики на 4 группы: <strong>Base</strong> (базовая опасность), <strong>Threat</strong> (наличие эксплойтов), <strong>Environmental</strong> (критичность актива и меры защиты в конкретной среде) и <strong>Supplemental</strong> (дополнительный контекст). В зависимости от учтённых групп оценка обозначается как <code>CVSS-B</code>, <code>CVSS-BT</code>, <code>CVSS-BE</code> или <code>CVSS-BTE</code>. Ключевые новые параметры вектора: <strong><code>AT</code> (Attack Requirements)</strong> и раздельная оценка ущерба для <strong>уязвимой системы (<code>VC/VI/VA</code>)</strong> и <strong>последующих/связанных систем (<code>SC/SI/SA</code>)</strong>.</p>' +
              '<p><strong>Риск-ориентированная приоритизация и SLA (<code>BOD 26-04</code>):</strong> Одного базового балла CVSS недостаточно, так как на практике эксплуатируется лишь малая доля CVE. Приоритет определяется формулой: <strong><code>CVSS + EPSS (вероятность эксплуатации в ближайшие 30 дней) + CISA KEV (каталог реально эксплуатируемых уязвимостей) + Контекст актива</code></strong>. Целевые SLA устранения: <strong>3 дня</strong> для уязвимостей из CISA KEV на внешнем периметре, <strong>15 дней</strong> — Critical, <strong>30 дней</strong> — High, <strong>90 дней</strong> — Medium.</p>',
          table: {
            captionEn: 'Risk-Based Remediation SLAs & Prioritization Signals',
            captionRu: 'Целевые сроки (SLA) устранения уязвимостей и факторы приоритизации',
            headersEn: ['Priority Tier / Signal', 'Remediation SLA', 'Trigger Condition'],
            headersRu: ['Уровень / сигнал', 'Срок устранения (SLA)', 'Условие применения'],
            rows: [
              ['CISA KEV (Internet-Facing)', '3 days', 'Actively exploited in the wild + exposed to Internet (BOD 26-04)'],
              ['Critical', '15 days', 'High CVSS + high EPSS / critical asset impact'],
              ['High', '30 days', 'Significant exposure without active KEV urgency'],
              ['Medium', '90 days', 'Moderate risk / compensated by internal controls']
            ]
          }
        },
        {
          id: 'lec13-3',
          num: '13.3',
          titleEn: 'Part 2A: Data Lifecycle (NIST 800-88), Classification, 3 Data States & Confidential Computing',
          titleRu: 'Часть 2А: Жизненный цикл данных (NIST 800-88), классификация, 3 состояния и Confidential Computing',
          en: '<p><strong>6-Stage Data Lifecycle &amp; <code>NIST SP 800-88</code>:</strong> Data must be governed from birth to death across six stages: <strong>Create → Store → Use → Share → Archive → Destroy</strong>. At the final Destroy stage, simple file deletion only removes directory pointers; <code>NIST SP 800-88</code> defines proper media sanitization levels: <strong>Clear</strong> (logical overwrite), <strong>Purge</strong> (cryptographic erasure or hardware secure erase defeating lab recovery), and <strong>Destroy</strong> (physical shredding/degaussing/incineration).</p>' +
              '<p><strong>4 Data Classification Levels (<code>ISO 27001 A.5.12 / A.5.13</code>):</strong> The <strong>Data Owner</strong> (business unit leader, not IT) assigns classification and labeling across four tiers: (1) <strong>Public</strong> (marketing, public docs), (2) <strong>Internal</strong> (internal memos, org charts), (3) <strong>Confidential</strong> (contracts, employee HR/customer PII), and (4) <strong>Restricted</strong> (passwords/keys, payment cards, trade secrets, regulated health data).</p>' +
              '<p><strong>3 States of Data &amp; Confidential Computing:</strong> Data exists <strong>At Rest</strong> (protected by full-disk/database encryption AES-256), <strong>In Transit</strong> (protected by TLS 1.3 / IPsec / SSH), and <strong>In Use</strong> (historically exposed in plaintext inside RAM during CPU processing). <strong>Confidential Computing</strong> closes that final gap using hardware Trusted Execution Environments (TEEs) like <strong><code>Intel SGX / TDX</code></strong> and <strong><code>AMD SEV</code></strong>—encrypting active RAM enclaves so even a compromised OS hypervisor or cloud provider cannot read data while it is being processed.</p>' +
              '<p><strong>KMS / HSM &amp; Envelope Encryption:</strong> Cryptographic keys are managed via centralized <strong>KMS</strong> backed by tamper-resistant <strong>HSMs</strong>, enforcing <strong>Key Rotation</strong> and <strong>Separation of Duties</strong> (storage admins cannot access KMS keys; key admins cannot read storage buckets). Large files use <strong>Envelope Encryption</strong>: a fast Data Encryption Key (<strong>DEK</strong>) encrypts the data itself, and a master Key Encryption Key (<strong>KEK</strong>) inside the KMS/HSM encrypts ("wraps") the DEK.</p>',
          ru: '<p><strong>6 стадий жизненного цикла данных и <code>NIST SP 800-88</code>:</strong> <strong>Создание (Create) → Хранение (Store) → Использование (Use) → Передача/Обмен (Share) → Архивация (Archive) → Уничтожение (Destroy)</strong>. Обычное удаление файла не стирает байты с диска; стандарт <code>NIST SP 800-88</code> задаёт три уровня санитизации: <strong>Clear</strong> (логическая перезапись), <strong>Purge</strong> (криптографическое стирание / аппаратный сброс) и <strong>Destroy</strong> (физическое разрушение носителя).</p>' +
              '<p><strong>4 уровня классификации данных (<code>ISO 27001 A.5.12 / A.5.13</code>):</strong> Уровень конфиденциальности и маркировку устанавливает <strong>Владелец данных (Data Owner)</strong> — руководитель бизнес-подразделения, а не ИТ-отдел: (1) <strong>Public</strong> (открытые), (2) <strong>Internal</strong> (для внутреннего использования), (3) <strong>Confidential</strong> (конфиденциальные), (4) <strong>Restricted</strong> (строго ограниченный доступ: ключи, ПДн особой важности, платёжные карты).</p>' +
              '<p><strong>3 состояния данных и Confidential Computing:</strong> Данные защищаются <strong>в покое (At Rest</strong> — AES-256), <strong>при передаче (In Transit</strong> — TLS 1.3 / IPsec) и <strong>при обработке в памяти (In Use)</strong>. Технология <strong>Confidential Computing</strong> (аппаратные анклавы <strong><code>Intel SGX / TDX</code></strong> и <strong><code>AMD SEV</code></strong>) шифрует саму оперативную память (RAM) во время вычислений, защищая данные даже от гипервизора облачного провайдера.</p>' +
              '<p><strong>KMS / HSM и конвертное шифрование (Envelope Encryption):</strong> Ключи хранятся в <strong>KMS</strong> на базе аппаратных модулей <strong>HSM</strong> с регулярной ротацией и <strong>разделением обязанностей</strong>. При конвертном шифровании данные шифруются быстрым ключом данных (<strong>DEK</strong>), а сам DEK «заворачивается» мастер-ключом шифрования ключей (<strong>KEK</strong>), который никогда не покидает KMS/HSM.</p>',
          hook: {
            en: 'Memory Hook: Data Owner sets classification (not IT!). Envelope Encryption = DEK encrypts data, KEK wraps DEK. Confidential Computing = SGX/TDX/SEV encrypts RAM In Use.',
            ru: 'Крючок: классификацию задаёт Владелец данных (не ИТ!). Конвертное шифрование = DEK шифрует файл, KEK защищает DEK. Confidential Computing = шифрование RAM в работе.'
          }
        },
        {
          id: 'lec13-4',
          num: '13.4',
          titleEn: 'Part 2B: Data Transformation Techniques, DLP Modes, 3-2-1-1-0 Backup, STRIDE & Privacy Laws',
          titleRu: 'Часть 2Б: Токенизация/маскирование, DLP, правило 3-2-1-1-0, STRIDE и стандарты приватности',
          en: '<p><strong>5 Data Protection Transformations:</strong> Choose the right technique by business need: <strong>Encryption</strong> (reversible with key, preserves exact data for authorized users), <strong>Hashing + Salt</strong> (irreversible verification for passwords), <strong>Tokenization</strong> (replaces sensitive values like PANs with random non-mathematical lookup tokens stored in a secure vault—shrinking PCI DSS scope), <strong>Masking</strong> (hiding digits like <code>**** 4242</code> in UI/dev-test environments), and <strong>Anonymisation</strong> (irreversibly stripping direct and quasi-identifiers so individuals cannot be re-identified under GDPR).</p>' +
              '<p><strong>DLP Modes &amp; 3-2-1-1-0 Backup Rule:</strong> <strong>Data Loss Prevention (DLP)</strong> inspects endpoints, networks, and cloud apps in three progressive modes: <em>Monitor/Audit</em> (log violations silently) → <em>Warn/Notify</em> (educate user with override justification) → <em>Block/Quarantine</em> (stop exfiltration via USB/email). Against ransomware, backups must follow the <strong><code>3-2-1-1-0</code> Backup Rule</strong>: <strong>3</strong> total copies of data, on <strong>2</strong> different storage media types, <strong>1</strong> copy stored offsite, <strong>1</strong> copy <strong>immutable or air-gapped</strong> (cannot be encrypted or deleted by ransomware), and <strong>0</strong> errors verified via regular test restores.</p>' +
              '<p><strong>STRIDE Threat Modeling &amp; Privacy Compliance:</strong> Microsoft’s <strong>STRIDE</strong> systematically maps six threats to violated security properties and defenses: <strong>S</strong>poofing (Authentication), <strong>T</strong>ampering (Integrity), <strong>R</strong>epudiation (Non-repudiation/Audit logs), <strong>I</strong>nformation Disclosure (Confidentiality), <strong>D</strong>enial of Service (Availability), and <strong>E</strong>levation of Privilege (Authorization). Key privacy mandates covered include <strong>GDPR</strong> (lawful basis, data minimization, subject rights), <strong>Kazakhstan Law No. 94-V Art. 12</strong> (localizing database storage of citizens’ personal data inside the Republic of Kazakhstan), and <strong>PCI DSS v4.0</strong> (mandatory protection of cardholder data).</p>',
          ru: '<p><strong>5 методов преобразования и сокрытия данных:</strong> <strong>Шифрование</strong> (обратимо по ключу); <strong>Хеширование с солью</strong> (необратимая проверка паролей); <strong>Токенизация</strong> (замена номера карты на случайный токен из защищённого хранилища — сужает периметр PCI DSS); <strong>Маскирование</strong> (скрытие части символов вроде <code>**** 4242</code> для техподдержки и тестовых сред); <strong>Анонимизация</strong> (необратимое удаление любых признаков, позволяющих идентифицировать человека).</p>' +
              '<p><strong>Режимы DLP и правило резервного копирования <code>3-2-1-1-0</code>:</strong> Системы <strong>DLP</strong> работают в трёх режимах: <em>мониторинг (аудит)</em> → <em>предупреждение пользователя</em> → <em>жёсткая блокировка</em>. Для защиты от шифровальщиков применяется правило <strong><code>3-2-1-1-0</code></strong>: <strong>3</strong> копии данных, на <strong>2</strong> разных типах носителей, <strong>1</strong> копия на удалённой площадке, <strong>1</strong> копия <strong>неизменяемая (immutable) или офлайн (air-gapped)</strong> и <strong>0</strong> ошибок при тестовом восстановлении.</p>' +
              '<p><strong>Модель угроз STRIDE и стандарты приватности:</strong> STRIDE проверяет архитектуру по шести угрозам и нарушаемым свойствам: <strong>S</strong>poofing (подмена личности → аутентификация), <strong>T</strong>ampering (подделка данных → целостность), <strong>R</strong>epudiation (отказ от действий → аудит/ЭЦП), <strong>I</strong>nformation Disclosure (утечка → конфиденциальность), <strong>D</strong>enial of Service (отказ в обслуживании → доступность), <strong>E</strong>levation of Privilege (повышение прав → авторизация). Регуляторика: <strong>GDPR</strong>, <strong>Закон РК № 94-V ст. 12</strong> (локализация хранения баз персональных данных граждан на территории РК) и <strong>PCI DSS v4.0</strong>.</p>',
          table: {
            captionEn: 'STRIDE Threat Modeling Matrix',
            captionRu: 'Матрица моделирования угроз STRIDE',
            headersEn: ['STRIDE Threat', 'Violated Security Property', 'Primary Security Control'],
            headersRu: ['Угроза STRIDE', 'Нарушаемое свойство', 'Основная мера защиты'],
            rows: [
              ['Spoofing', 'Authentication', 'Strong MFA / Passkeys / TLS certificates'],
              ['Tampering', 'Integrity', 'AEAD, HMAC, Digital signatures, Input validation'],
              ['Repudiation', 'Non-repudiation', 'Digital signatures (EDS), Immutable audit logs'],
              ['Information Disclosure', 'Confidentiality', 'Encryption (at rest/transit/use), Access control, DLP'],
              ['Denial of Service', 'Availability', 'Rate limiting, Redundancy, Auto-scaling, CDN/WAF'],
              ['Elevation of Privilege', 'Authorization', 'Least privilege, RBAC, Server-side auth checks']
            ]
          }
        },
        {
          id: 'lec13-5',
          num: '13.5',
          titleEn: 'Part 3A: Corporate Security Domains, Three Lines Model (IIA 2020) & Document Hierarchy',
          titleRu: 'Часть 3А: Домены корпоративной безопасности, Модель трёх линий (IIA 2020) и иерархия документов',
          en: '<p><strong>6 Corporate Security Domains &amp; PDCA:</strong> Enterprise security spans six integrated domains—Governance &amp; Risk, Asset &amp; Identity Management, Infrastructure &amp; AppSec, Data Protection, Business Continuity/DR, and Human/Physical Security—continuously improved via Deming’s <strong>PDCA cycle</strong> (<code>Plan → Do → Check → Act</code>, foundational to ISO/IEC 27001).</p>' +
              '<p><strong>The Three Lines Model (IIA 2020 / <code>ISO 27001 A.5.2</code>):</strong> Clear governance separates execution, oversight, and independent assurance under the Board / Governing Body:</p>' +
              '<ul>' +
                '<li><strong>First Line (Operational Management &amp; IT/Dev Teams):</strong> Owns day-to-day risks and implements security controls directly in products and operations.</li>' +
                '<li><strong>Second Line (Risk, Compliance &amp; InfoSec / CISO):</strong> Sets policies, frameworks, monitoring, and challenges/guides the First Line.</li>' +
                '<li><strong>Third Line (Internal Audit):</strong> Provides independent, objective assurance directly to the Governing Body/Audit Committee on how effectively Lines 1 and 2 work.</li>' +
              '</ul>' +
              '<p><strong>4-Tier Policy Hierarchy &amp; Asset Register (<code>NIST CSF ID.AM</code>, <code>ISO 27001 A.5.9</code>):</strong> Governance translates board intent into practice through four strict tiers: <strong>Policy</strong> (high-level mandatory management intent, e.g., "All sensitive data must be encrypted") → <strong>Standard</strong> (mandatory measurable technical baselines, e.g., "AES-256 and TLS 1.3") → <strong>Procedure</strong> (step-by-step mandatory instructions for staff) → <strong>Guideline</strong> (recommended best practices, advisory rather than mandatory). All controls depend on an accurate <strong>Asset Register</strong> (hardware, software, data, cloud accounts, and owners) because you cannot protect what you do not know exists.</p>',
          ru: '<p><strong>6 доменов корпоративной безопасности и цикл PDCA:</strong> Корпоративная безопасность объединяет управление и риски, управление активами и идентификацией, защиту инфраструктуры и приложений, защиту данных, непрерывность бизнеса (BCP/DRP) и кадровую/физическую безопасность, развиваясь по циклу <strong>PDCA</strong> (<code>Plan → Do → Check → Act</code> — основа стандарта ISO 27001).</p>' +
              '<p><strong>Модель трёх линий защиты (IIA 2020 / <code>ISO 27001 A.5.2</code>):</strong> Чёткое распределение ответственности перед Советом директоров:</p>' +
              '<ul>' +
                '<li><strong>Первая линия (операционный менеджмент, ИТ и разработка):</strong> непосредственно управляет системами, владеет рисками и применяет меры защиты.</li>' +
                '<li><strong>Вторая линия (ИБ / CISO, риск-менеджмент, комплаенс):</strong> разрабатывает политики и стандарты, консультирует и контролирует первую линию.</li>' +
                '<li><strong>Третья линия (внутренний аудит):</strong> даёт независимую и объективную оценку эффективности первых двух линий напрямую руководству/комитету по аудиту.</li>' +
              '</ul>' +
              '<p><strong>Иерархия документов (4 уровня) и реестр активов (<code>NIST CSF ID.AM</code>, <code>ISO 27001 A.5.9</code>):</strong> (1) <strong>Политика (Policy)</strong> — обязательный рамочный документ верхнего уровня; (2) <strong>Стандарт (Standard)</strong> — обязательные конкретные технические параметры (например, AES-256, длина пароля 15+); (3) <strong>Процедура (Procedure)</strong> — пошаговая инструкция исполнения; (4) <strong>Рекомендация (Guideline)</strong> — необязательные лучшие практики. Основой служит полный <strong>реестр активов</strong> с назначенными владельцами.</p>',
          code: {
            label: 'Corporate Security Governance & BIA Golden Rule',
            content: 'Policy (Mandatory Intent) -> Standard (Mandatory Tech Spec) -> Procedure (Step-by-step How-to) -> Guideline (Recommended)\n\nBIA Golden Rule: RTO < MTD\n- RPO (Recovery Point Objective) = Max acceptable data loss in time (backup frequency)\n- RTO (Recovery Time Objective)  = Max acceptable downtime to restore service\n- MTD (Maximum Tolerable Downtime) = Absolute survival threshold before irreversible harm'
          }
        },
        {
          id: 'lec13-6',
          num: '13.6',
          titleEn: 'Part 3B: BIA (RPO/RTO/MTD), BCP/DRP Recovery Sites, Human Factor (62%) & Equifax 2017 Deep Dive',
          titleRu: 'Часть 3Б: BIA (RPO/RTO/MTD), площадки BCP/DRP, человеческий фактор (62%) и разбор Equifax (2017)',
          en: '<p><strong>Business Impact Analysis (BIA) — RPO, RTO &amp; MTD:</strong> A BIA identifies critical processes and sets three recovery metrics: <strong>RPO (Recovery Point Objective)</strong> (maximum tolerable data loss measured backward in time, dictating backup frequency), <strong>RTO (Recovery Time Objective)</strong> (target time to restore IT/business systems after disruption), and <strong>MTD (Maximum Tolerable Downtime)</strong> (the point beyond which the business suffers catastrophic or existential damage). The golden engineering rule is strictly <strong><code>RTO &lt; MTD</code></strong> (and <em>Work Recovery Time</em> must fit inside the remaining margin).</p>' +
              '<p><strong>BCP vs. DRP, Recovery Sites &amp; 4 Test Levels:</strong> A <strong>Business Continuity Plan (BCP)</strong> keeps overarching business operations running during crises (people, facilities, alternate workflows), whereas a <strong>Disaster Recovery Plan (DRP)</strong> focuses specifically on restoring IT infrastructure and data. Alternate sites trade cost for speed: <strong>Hot Site</strong> (fully mirrored live hardware &amp; synced data—minutes/hours RTO, highest cost), <strong>Warm Site</strong> (power, racks, network ready, backups loaded upon disaster—hours/days), and <strong>Cold Site</strong> (empty space with power/cooling only—days/weeks, lowest cost). Plans must be validated across <strong>4 test levels</strong>: <em>Checklist Review → Tabletop Exercise → Simulation → Full Interruption</em>.</p>' +
              '<p><strong>The Human Factor (62% of Breaches) &amp; Equifax 2017 Deep Dive:</strong> Roughly <strong>62% of breaches involve the human element</strong> across three profiles: <em>Malicious insiders</em>, <em>Negligent employees</em> (misdirected emails, weak hygiene), and <em>Compromised accounts</em> (phishing/infostealers), mitigated by awareness training and Joiner-Mover-Leaver governance. Finally, <strong>Equifax (2017)</strong> serves as the textbook convergence of Parts 1, 2, and 3: an unpatched critical <strong>Apache Struts (<code>CVE-2017-5638</code>)</strong> flaw, unsegmented databases storing unencrypted sensitive PII, and an expired SSL inspection certificate allowed attackers to exfiltrate records of <strong>147 million</strong> people over <strong>76 days undetected</strong>—resulting in a <strong>$575M+</strong> FTC/state settlement and <strong>$1.38B+</strong> in total breach costs.</p>',
          ru: '<p><strong>Анализ воздействия на бизнес (BIA) — RPO, RTO и MTD:</strong> <strong>RPO (целевая точка восстановления)</strong> — максимально допустимая потеря данных во времени (задаёт частоту бэкапов); <strong>RTO (целевое время восстановления)</strong> — срок, за который сервис должен снова заработать; <strong>MTD (максимально допустимый простой)</strong> — порог необратимого ущерба для бизнеса. Золотое правило проектирования: <strong><code>RTO &lt; MTD</code></strong>.</p>' +
              '<p><strong>BCP и DRP, резервные площадки и 4 уровня тестирования:</strong> <strong>BCP</strong> обеспечивает непрерывность всего бизнеса целиком (персонал, процессы, помещения), а <strong>DRP</strong> отвечает за техническое восстановление ИТ-систем. Типы резервных площадок: <strong>Hot Site</strong> («горячая» — полностью готовая копия с синхронизацией в реальном времени, минимум простоя, максимум затрат), <strong>Warm Site</strong> («тёплая» — есть каналы и серверы, нужно накатить бэкапы), <strong>Cold Site</strong> («холодная» — только помещение с питанием и охлаждением). Планы проверяются на 4 уровнях: <em>чек-лист → штабное учение (Tabletop) → симуляция → полное прерывание</em>.</p>' +
              '<p><strong>Человеческий фактор (62%) и глубокий разбор Equifax (2017):</strong> Около <strong>62% инцидентов</strong> связаны с людьми: <em>злонамеренные инсайдеры</em>, <em>небрежные сотрудники</em> и <em>скомпрометированные аккаунты</em>. Хрестоматийный провал всех трёх частей лекции — взлом <strong>Equifax (2017)</strong>: незакрытая критическая уязвимость <strong>Apache Struts (<code>CVE-2017-5638</code>)</strong>, отсутствие сегментации и шифрования БД, а также просроченный сертификат инспекции трафика привели к незамеченной утечке данных <strong>147 млн человек в течение 76 дней</strong>, мировому соглашению на <strong>$575 млн+</strong> и совокупному ущербу свыше <strong>$1,38 млрд</strong>.</p>',
          table: {
            captionEn: 'DRP Recovery Sites & Equifax 2017 Key Figures',
            captionRu: 'Типы резервных площадок DRP и ключевые цифры кейса Equifax (2017)',
            headersEn: ['Topic / Site', 'Characteristics / Figures', 'Trade-Off / Lesson'],
            headersRu: ['Тема / площадка', 'Характеристики / показатели', 'Компромисс / урок'],
            rows: [
              ['Hot Site', 'Live equipment + real-time data sync', 'Fastest RTO (minutes-hours), highest cost'],
              ['Warm Site', 'Hardware & network ready; backups restored on event', 'Moderate RTO (hours-days) & moderate cost'],
              ['Cold Site', 'Empty facility with power/cooling only', 'Slowest RTO (days-weeks), lowest cost'],
              ['Equifax (2017)', 'CVE-2017-5638, 76 days undetected, 147M affected, $575M+ settlement, $1.38B+ total cost', 'Failed VM (no Verify), failed Data Security (no segmentation/encryption), failed Governance']
            ]
          }
        }
      ],
      quiz: [
        {
          qEn: 'Name the 5 steps of the Vulnerability Management lifecycle, which step is most skipped, and what signals combine in modern prioritization?',
          qRu: 'Назовите 5 этапов цикла управления уязвимостями (VM), какой этап пропускают чаще всего и какие сигналы объединяет современная приоритизация?',
          aEn: 'The 5 VM steps are Discover -> Prioritise -> Remediate -> Verify -> Report; Step 4 (Verify) is the most frequently skipped. Modern prioritization combines CVSS (v4.0) + EPSS (exploit probability) + CISA KEV (known exploited catalog) + Asset Context (exposure/criticality), driving SLAs like 3 days for internet-facing KEVs.',
          aRu: '5 этапов VM: Discover -> Prioritise -> Remediate -> Verify -> Report; чаще всего пропускают 4-й этап Verify (проверка исправления). Приоритизация объединяет CVSS + EPSS + CISA KEV + контекст актива (внешний доступ и критичность), задавая SLA (например, 3 дня для KEV на периметре).'
        },
        {
          qEn: 'What is the 3-2-1-1-0 Backup Rule, and what do Confidential Computing and Envelope Encryption protect?',
          qRu: 'Что означает правило резервного копирования 3-2-1-1-0 и что защищают Confidential Computing и конвертное шифрование?',
          aEn: '3-2-1-1-0 means 3 data copies, 2 media types, 1 offsite copy, 1 immutable/air-gapped copy (ransomware-proof), and 0 restore errors. Confidential Computing (Intel SGX/TDX, AMD SEV) protects Data In Use inside encrypted RAM enclaves; Envelope Encryption uses a fast DEK for data wrapped by a KEK inside KMS/HSM.',
          aRu: '3-2-1-1-0: 3 копии, 2 разных носителя, 1 удалённая копия, 1 неизменяемая/офлайн-копия (защита от шифровальщиков) и 0 ошибок при тестовом восстановлении. Confidential Computing (SGX/TDX/SEV) защищает данные в памяти (In Use), а конвертное шифрование оборачивает ключ данных DEK мастер-ключом KEK в KMS/HSM.'
        },
        {
          qEn: 'Explain the Three Lines Model (IIA 2020), the 4-tier document hierarchy, and the golden rule linking RTO and MTD.',
          qRu: 'Объясните Модель трёх линий (IIA 2020), 4 уровня иерархии документов и золотое правило соотношения RTO и MTD.',
          aEn: 'Line 1 (ops/IT) owns and executes controls; Line 2 (InfoSec/risk/compliance) sets policies and monitors; Line 3 (Internal Audit) gives independent assurance to the Board. The hierarchy runs Policy -> Standard -> Procedure -> Guideline (only Guideline is non-mandatory). In BIA, RTO must always be strictly less than MTD (RTO < MTD).',
          aRu: '1-я линия (ИТ и бизнес) внедряет меры; 2-я линия (ИБ, риски, комплаенс) задаёт правила и контролирует; 3-я линия (внутренний аудит) даёт независимую оценку Совету директоров. Иерархия: Политика -> Стандарт -> Процедура -> Рекомендация. Золотое правило BIA: RTO < MTD.'
        },
        {
          qEn: 'What happened in the Equifax (2017) breach, and how do Hot, Warm, and Cold recovery sites differ?',
          qRu: 'Что произошло при взломе Equifax (2017) и чем отличаются площадки Hot, Warm и Cold Site?',
          aEn: 'Equifax failed to patch Apache Struts (CVE-2017-5638) and had expired inspection certs, letting attackers stay 76 days undetected and steal 147M records ($575M+ settlement, $1.38B+ total cost). Hot sites run live mirrored systems (fastest/costliest), Warm sites have ready hardware needing backup loads, and Cold sites are empty powered facilities (slowest/cheapest).',
          aRu: 'Equifax не закрыла уязвимость Apache Struts (CVE-2017-5638), а просроченный сертификат инспекции позволил хакерам незаметно красть данные 147 млн человек 76 дней ($575 млн+ штрафов, $1,38 млрд+ общих потерь). Hot Site работает синхронно в реальном времени, Warm Site имеет готовое оборудование под восстановление из бэкапов, Cold Site — пустое помещение с питанием и связью.'
        }
      ]
    }
  );
}());
