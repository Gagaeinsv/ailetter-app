// src/constants/seoRolePagesTech.js

export const SEO_ROLE_PAGES_TECH = [
  {
    slug: 'cover-letter-software-engineer',
    path: '/cover-letter-software-engineer',
    locales: {
      en: {
        roleName: 'Software Engineer',
        title: 'Software Engineer Cover Letter Generator & Examples | AI-Letter',
        description: 'Write a standout Software Engineer cover letter. Highlight system architecture, latency improvements, CI/CD, TypeScript, Go, or Python with AI.',
        h1: 'Software Engineer Cover Letter Guide & AI Generator',
        lead: 'Turn complex architecture decisions, reliability gains, and shipped production features into a crisp, recruiter-ready cover letter.',
        skillsPlaceholder: 'e.g. TypeScript, Go, Python, Microservices, PostgreSQL, AWS, System Design',
        jdPlaceholder: 'Paste the Software Engineer job description here...',
        ruleTitle: '3 Golden Rules for a Software Engineer Cover Letter:',
        rules: [
          'Lead with engineering impact in numbers: p95 latency reduction, uptime SLA (e.g. 99.98%), deployment frequency, or compute cost saved.',
          'Tie your core language and infrastructure stack directly to the scalability or reliability problems mentioned in the job description.',
          'Show product and team ownership: code reviews, incident post-mortems, mentoring, and pragmatic build-vs-buy trade-offs.',
        ],
        exampleTitle: 'Example of a High-Converting Software Engineer Opening:',
        exampleText: '"Scaling a billing pipeline to 50M daily events requires clean boundaries as much as fast code. Over the past 5 years as a Software Engineer, I designed Go and PostgreSQL services that cut p99 API latency by 44% and maintained 99.98% uptime across peak traffic."',
        fullExampleTitle: 'Full Software Engineer Cover Letter Sample (Copy & Customize):',
        fullExampleLetter: `Dear Hiring Manager,

Scaling high-throughput backend and platform workflows requires clean service boundaries as much as fast code. Over the past five years as a Software Engineer, I have built and operated distributed systems in Go, TypeScript, and PostgreSQL, reducing p99 API latency by 44% while sustaining 99.98% uptime for 1.8M monthly active users.

At CloudLedger, our core webhook ingestion service suffered frequent queue backlogs and manual hotfixes during month-end spikes. I redesigned the worker pool using idempotent event consumers, partitioned PostgreSQL tables, and automated canary rollouts via GitHub Actions. Within one quarter, p95 processing time dropped from 1.9s to 240ms and on-call incidents fell by 65%, saving €9,000 per month in over-provisioned compute.

Your engineering roadmap mentions migrating monolith modules toward event-driven services without halting feature delivery — an exact match for the incremental strangler-fig migrations I have led across three product teams.

I would welcome the chance to discuss how I can contribute to your engineering organization.

Best regards,
David Weber`,
      },
      uk: {
        roleName: 'Software Engineer (Розробник ПЗ)',
        title: 'Супровідний лист Software Engineer: приклади та ШІ | AI-Letter',
        description: 'Створіть сильний супровідний лист для Software Engineer. Покажіть системний дизайн, оптимізацію продуктивності, CI/CD та бізнес-імпакт за 30 секунд.',
        h1: 'Супровідний лист для Software Engineer: гайд та ШІ-генератор',
        lead: 'Перетворіть архітектурні рішення, зниження latency та продакшн-релізи на переконливий супровідний лист.',
        skillsPlaceholder: 'напр. TypeScript, Go, Python, PostgreSQL, Redis, AWS, Docker, System Design',
        jdPlaceholder: 'Вставте опис вакансії Software Engineer сюди...',
        ruleTitle: '3 головні правила листа для Software Engineer:',
        rules: [
          'Починайте з вимірюваного технічного імпакту: зниження p95/p99 latency, SLA аптайму (99.98%), скорочення витрат на хмару чи часу білдів.',
          'Привʼязуйте ваш стек (Go, Python, TS, Java, AWS) до конкретних викликів масштабування з опису вакансії.',
          'Показуйте інженерну зрілість: участь у code review, тестування, пост-мортеми інцидентів та взаємодію з продакт-командою.',
        ],
        exampleTitle: 'Приклад сильного початку для Software Engineer:',
        exampleText: '"Масштабування платіжної платформи до десятків мільйонів подій на добу потребує прозорої архітектури не менше, ніж швидкого коду. За 5 років на позиції Software Engineer я спроєктував сервіси на Go та PostgreSQL, які знизили p99 latency на 44% за аптайму 99.98%."',
        fullExampleTitle: 'Повний приклад супровідного листа для Software Engineer:',
        fullExampleLetter: `Вітаю!

Масштабування високонавантажених сервісів потребує продуманої архітектури не менше, ніж чистого коду. Протягом останніх пʼяти років як Software Engineer я проєктував і підтримував розподілені системи на Go, TypeScript та PostgreSQL, знизивши p99 latency API на 44% за стабільного аптайму 99.98% для 1.8 млн активних користувачів.

У компанії CloudLedger сервіс обробки вебхуків регулярно накопичував черги наприкінці місяця. Я перепроєктував воркери з ідемпотентною обробкою подій, впровадив партиціювання в PostgreSQL та автоматизовані canary-релізи через GitHub Actions. За один квартал час обробки впав з 1.9 с до 240 мс, кількість нічних інцидентів зменшилась на 65%, а витрати на інфраструктуру скоротилися на €9,000 щомісяця.

У вашій вакансії зазначений поступовий перехід від моноліту до подієвої архітектури без зупинки продуктових релізів — саме такі міграції я успішно провів у трьох командах.

Буду радий обговорити, як мій досвід підсилить вашу інженерну команду.

З повагою,
Дмитро Коваленко`,
      },
      de: {
        roleName: 'Softwareentwickler (Software Engineer)',
        title: 'Anschreiben Softwareentwickler: Vorlage & KI-Generator | AI-Letter',
        description: 'Professionelles Anschreiben für Softwareentwickler / Software Engineer erstellen. Systemarchitektur, Performance-Metriken & Stack überzeugend zeigen.',
        h1: 'Anschreiben für Softwareentwickler: Leitfaden & KI-Generator',
        lead: 'Verwandeln Sie Architekturentscheidungen, Performance-Steigerungen und Produktiv-Releases in ein präzises Anschreiben.',
        skillsPlaceholder: 'z. B. TypeScript, Go, Java, Python, PostgreSQL, AWS, Docker, Clean Architecture',
        jdPlaceholder: 'Stellenanzeige für Softwareentwickler / Software Engineer hier einfügen...',
        ruleTitle: '3 Erfolgsregeln für ein Entwickler-Anschreiben:',
        rules: [
          'Nennen Sie messbare Systemergebnisse: kürzere Antwortzeiten (p95/p99), höhere Verfügbarkeit (99,98 % SLA) oder eingesparte Cloud-Kosten.',
          'Verknüpfen Sie Ihren Tech-Stack direkt mit den Architektur- und Skalierungszielen der ausgeschriebenen Position.',
          'Belegen Sie Team- und Produktverantwortung durch Code-Reviews, automatisierte Tests und verlässliche Release-Zyklen.',
        ],
        exampleTitle: 'Beispiel für einen starken Einstieg:',
        exampleText: '"Hochlast-Systeme zuverlässig zu skalieren erfordert klare Service-Grenzen ebenso wie sauberen Code. In fünf Jahren als Softwareentwickler habe ich Go- und PostgreSQL-Dienste entworfen, die die p99-Latenz um 44 % senkten und 99,98 % Verfügbarkeit sicherten."',
        fullExampleTitle: 'Vollständiges Muster-Anschreiben Softwareentwickler:',
        fullExampleLetter: `Sehr geehrte Damen und Herren,

verteilte Plattformen zuverlässig zu skalieren erfordert klare Architektur-Grenzen ebenso wie wartbaren Code. In den letzten fünf Jahren als Software Engineer habe ich produktive Services in Go, TypeScript und PostgreSQL entwickelt, die p99-API-Latenzen um 44 % gesenkt und 99,98 % Verfügbarkeit für über 1,8 Millionen aktive Nutzer gewährleistet.

Bei CloudLedger kam es in unserem Webhook-System regelmäßig zu Warteschlangen-Engpässen zum Monatsende. Ich strukturierte die Worker-Architektur mit idempotenter Ereignisverarbeitung, PostgreSQL-Partitionierung und automatisierten Canary-Deployments über GitHub Actions neu. Innerhalb eines Quartals sank die Verarbeitungszeit von 1,9 s auf 240 ms, kritische Incidents gingen um 65 % zurück und die Cloud-Ausgaben sanken um 9.000 € pro Monat.

Ihre Ausschreibung betont die schrittweise Entkopplung eines bestehenden Monolithen im laufenden Betrieb — genau diese inkrementellen Migrationen habe ich bereits in drei Produktteams erfolgreich gesteuert.

Über die Einladung zu einem persönlichen Gespräch freue ich mich sehr.

Mit freundlichen Grüßen
Lukas Weber`,
      },
      it: {
        roleName: 'Software Engineer',
        title: 'Lettera di Presentazione Software Engineer: Esempi e IA | AI-Letter',
        description: 'Scrivi una lettera di presentazione efficace per Software Engineer. Metti in luce architettura, riduzione latenza, CI/CD e stack moderno.',
        h1: 'Lettera di Presentazione per Software Engineer',
        lead: 'Trasforma scelte architetturali, miglioramenti di latenza e rilasci in produzione in una candidatura mirata.',
        skillsPlaceholder: 'es. TypeScript, Go, Python, Java, PostgreSQL, AWS, Microservizi',
        jdPlaceholder: 'Incolla la job description per Software Engineer qui...',
        ruleTitle: "3 regole d'oro per Software Engineer:",
        rules: [
          'Quantifica i risultati tecnici: riduzione della latenza p95/p99, uptime garantito (es. 99,98%) o risparmio sui costi cloud.',
          'Collega il tuo stack tecnologico alle sfide di scalabilità e affidabilità indicate nell’offerta di lavoro.',
          'Mostra maturità ingegneristica: code review, test automatizzati, gestione incidenti e collaborazione con il team prodotto.',
        ],
        exampleTitle: 'Esempio di apertura efficace:',
        exampleText: '"Scalare servizi ad alto traffico richiede confini architetturali netti tanto quanto codice veloce. Negli ultimi 5 anni come Software Engineer ho progettato servizi in Go e PostgreSQL riducendo la latenza p99 del 44% con un uptime del 99,98%."',
        fullExampleTitle: 'Esempio Completo di Lettera per Software Engineer:',
        fullExampleLetter: `Gentile Hiring Manager,

Scalare piattaforme ad alto traffico richiede confini architetturali puliti quanto codice performante. Negli ultimi cinque anni come Software Engineer ho progettato e gestito sistemi distribuiti in Go, TypeScript e PostgreSQL, riducendo la latenza API p99 del 44% e mantenendo un uptime del 99,98% per 1,8 milioni di utenti attivi.

In CloudLedger il servizio di gestione webhook accumulava ritardi ricorrenti durante i picchi di fine mese. Ho riprogettato i worker con consumer idempotenti, partizionamento delle tabelle PostgreSQL e rilasci canary automatizzati via GitHub Actions. In un trimestre il tempo medio di elaborazione è sceso da 1,9 s a 240 ms, gli incidenti notturni sono calati del 65% e i costi cloud si sono ridotti di 9.000 € al mese.

La vostra roadmap prevede una migrazione graduale verso servizi event-driven senza fermare lo sviluppo prodotto: è esattamente il percorso incrementale che ho già guidato in tre team.

Resto a disposizione per un colloquio tecnico conoscitivo.

Cordiali saluti,
Matteo Conti`,
      },
    },
  },

  {
    slug: 'cover-letter-backend-developer',
    path: '/cover-letter-backend-developer',
    locales: {
      en: {
        roleName: 'Backend Developer',
        title: 'Backend Developer Cover Letter Generator & Samples | AI-Letter',
        description: 'Craft a Backend Developer cover letter highlighting Node.js, Python, Java, Go, SQL optimization, caching, queues, and resilient API design.',
        h1: 'Backend Developer Cover Letter Guide & AI Generator',
        lead: 'Prove you build fast, fault-tolerant APIs and databases that scale cleanly under real production load.',
        skillsPlaceholder: 'e.g. Node.js, Python, Java, Go, PostgreSQL, Redis, Kafka, REST, GraphQL',
        jdPlaceholder: 'Paste the Backend Developer job description here...',
        ruleTitle: '3 Golden Rules for a Backend Developer Cover Letter:',
        rules: [
          'Lead with throughput, query optimization, or reliability metrics (e.g. QPS handled, DB query speedup, zero-downtime migrations).',
          'Mention specific backend architecture patterns you applied: caching layers (Redis), async queues (Kafka/RabbitMQ), rate limiting, and auth security.',
          'Demonstrate ownership of observability (Prometheus, Grafana, OpenTelemetry) and automated integration testing.',
        ],
        exampleTitle: 'Example of a High-Converting Backend Opening:',
        exampleText: '"Reliable APIs are invisible until they slow down. Over the last 4 years as a Backend Developer, I rebuilt high-traffic Node.js and PostgreSQL endpoints with Redis caching and Kafka workers, lifting throughput from 800 to 6,500 RPS without adding database nodes."',
        fullExampleTitle: 'Full Backend Developer Cover Letter Sample (Copy & Customize):',
        fullExampleLetter: `Dear Hiring Manager,

Reliable APIs stay invisible to users until a bottleneck hits production. Over the past four years as a Backend Developer, I have engineered high-throughput Node.js, Python, and PostgreSQL services backed by Redis and Kafka, scaling peak API capacity from 800 to 6,500 requests per second with zero downtime migrations.

At PayFlow, our checkout reconciliation API timed out during flash sales because N+1 ORM queries locked core ledger tables. I replaced heavy synchronous joins with indexed SQL views, introduced read-through Redis caching, and moved invoice generation to idempotent Kafka consumers. Average query latency fell by 78%, checkout errors dropped below 0.02%, and database CPU utilization stayed under 35% during Black Friday traffic.

Your team is looking for someone who cares as much about schema safety, observability, and API contracts as shipping endpoints quickly — which aligns closely with how I work with OpenTelemetry, Docker, and automated integration suites.

I would love to speak with your backend team about your upcoming API scaling goals.

Best regards,
Hannah Becker`,
      },
      uk: {
        roleName: 'Backend Developer',
        title: 'Супровідний лист Backend Developer: приклади та ШІ | AI-Letter',
        description: 'Напишіть супровідний лист для Backend-розробника. Підкресліть Node.js, Python, Java, Go, оптимізацію SQL, черги Kafka/RabbitMQ та надійні API.',
        h1: 'Супровідний лист для Backend-розробника',
        lead: 'Покажіть досвід створення швидких, відмовостійких API та оптимізованих баз даних під високе навантаження.',
        skillsPlaceholder: 'напр. Node.js, Python, Go, Java, PostgreSQL, Redis, Kafka, Docker, REST API',
        jdPlaceholder: 'Вставте текст вакансії Backend Developer сюди...',
        ruleTitle: '3 золоті правила для Backend Developer:',
        rules: [
          'Наводьте цифри продуктивності: RPS/QPS, прискорення SQL-запитів, скорочення навантаження на БД або zero-downtime міграції.',
          'Опишіть архітектурні рішення на практиці: кешування в Redis, асинхронні черги (Kafka, RabbitMQ), ідемпотентність та захист API.',
          'Підкресліть культуру спостережуваності та тестів: OpenTelemetry, Grafana, інтеграційні тести та чіткі API-контракти.',
        ],
        exampleTitle: 'Приклад сильного початку для Backend-розробника:',
        exampleText: '"Надійний бекенд непомітний для користувача, доки не впирається у вузьке місце БД. За 4 роки як Backend Developer я оптимізував сервіси на Node.js і PostgreSQL з кешем Redis та чергами Kafka, піднявши пропускну здатність з 800 до 6,500 RPS без додавання нових серверів БД."',
        fullExampleTitle: 'Повний приклад листа для Backend Developer:',
        fullExampleLetter: `Вітаю!

Надійний бекенд залишається непомітним для користувачів, поки не виникає вузьке місце в базі даних. Протягом останніх чотирьох років як Backend Developer я проєктував високонавантажені сервіси на Node.js, Python і PostgreSQL із використанням Redis та Kafka, масштабувавши API з 800 до 6,500 запитів на секунду без простоїв під час міграцій.

У проєкті PayFlow сервіс звірки платежів падав за таймаутом під час пікових розпродажів через важкі N+1 запити. Я переписав критичні вибірки з правильними індексами в PostgreSQL, додав кешування через Redis і виніс генерацію інвойсів у асинхронні воркери Kafka. Середній час відповіді знизився на 78%, помилки на чекауті впали нижче 0.02%, а завантаження CPU бази не перевищувало 35% у пікові години.

У вашій вакансії мені близький фокус на надійності схем даних, моніторингу та чистих API-контрактах — саме так я звик будувати сервіси з Docker, OpenTelemetry та інтеграційними тестами.

Буду радий обговорити технічні задачі вашої команди на співбесіді.

З повагою,
Олег Мельник`,
      },
      de: {
        roleName: 'Backend-Entwickler (Backend Developer)',
        title: 'Anschreiben Backend-Entwickler: Beispiele & KI-Tool | AI-Letter',
        description: 'Erstellen Sie ein überzeugendes Anschreiben als Backend-Entwickler. Node.js, Java, Python, Go, SQL-Tuning, Redis, Kafka & API-Architektur.',
        h1: 'Anschreiben für Backend-Entwickler: Tipps & KI-Generator',
        lead: 'Zeigen Sie anhand konkreter Last- und Latenzwerte, wie Sie performante APIs und stabile Datenpipelines aufbauen.',
        skillsPlaceholder: 'z. B. Java, Go, Node.js, Python, PostgreSQL, Redis, Kafka, REST, Kubernetes',
        jdPlaceholder: 'Stellenanzeige für Backend-Entwickler hier einfügen...',
        ruleTitle: '3 Erfolgsregeln für Backend-Entwickler:',
        rules: [
          'Belegen Sie Skalierbarkeit in Zahlen: verarbeitete Requests pro Sekunde, beschleunigte SQL-Abfragen oder ausfallfreie DB-Migrationen.',
          'Nennen Sie konkrete Architekturbausteine wie Redis-Caching, asynchrone Message-Queues (Kafka/RabbitMQ) und saubere API-Verträge.',
          'Zeigen Sie Qualitätsbewusstsein durch Integrationstests, Logging und Monitoring (Prometheus, Grafana, OpenTelemetry).',
        ],
        exampleTitle: 'Beispiel für einen starken Einstieg:',
        exampleText: '"Stabile APIs fallen erst auf, wenn Engpässe auftreten. In den letzten vier Jahren als Backend-Entwickler habe ich Node.js- und PostgreSQL-Dienste mit Redis und Kafka neu strukturiert und die Lastgrenze von 800 auf 6.500 RPS verachtfacht."',
        fullExampleTitle: 'Vollständiges Muster-Anschreiben Backend-Entwickler:',
        fullExampleLetter: `Sehr geehrte Damen und Herren,

zuverlässige Schnittstellen bleiben im Alltag unsichtbar, solange sie Lastspitzen sauber abfangen. In den letzten vier Jahren als Backend-Entwickler habe ich performante Services in Node.js, Python und PostgreSQL mit Redis und Kafka aufgebaut und die API-Kapazität ohne zusätzliche Datenbank-Cluster von 800 auf 6.500 Anfragen pro Sekunde gesteigert.

Bei PayFlow kam es während großer Verkaufsaktionen regelmäßig zu Timeouts im Zahlungsabgleich, ausgelöst durch unoptimierte ORM-Abfragen. Ich ersetzte die Engpässe durch gezielt indexierte SQL-Abfragen, integrierte ein Read-Through-Caching in Redis und verlagerte die Rechnungserstellung in idempotente Kafka-Consumer. Dadurch sank die Abfragelatenz um 78 %, Checkout-Fehler fielen unter 0,02 % und die Datenbank-CPU blieb unter 35 %.

Ihre Stellenausschreibung legt großen Wert auf saubere Datenschemata, Observability und belastbare Schnittstellen — genau die Schwerpunkte, die ich täglich mit Docker und OpenTelemetry umsetze.

Gerne bespreche ich im Gespräch, wie ich Ihr Backend-Team unterstützen kann.

Mit freundlichen Grüßen
Tobias Hartmann`,
      },
      it: {
        roleName: 'Sviluppatore Backend',
        title: 'Lettera di Presentazione Backend Developer | AI-Letter',
        description: 'Crea una lettera di presentazione per Backend Developer. Metti in risalto Node.js, Python, Java, Go, ottimizzazione SQL, Redis, Kafka e API resilienti.',
        h1: 'Lettera di Presentazione per Backend Developer',
        lead: 'Dimostra di saper progettare API rapide, database ottimizzati e code asincrone pronte per traffico reale.',
        skillsPlaceholder: 'es. Node.js, Python, Java, Go, PostgreSQL, Redis, Kafka, REST API',
        jdPlaceholder: 'Incolla la job description per Backend Developer qui...',
        ruleTitle: "3 regole d'oro per Sviluppatori Backend:",
        rules: [
          'Evidenzia metriche reali di carico e database: richieste al secondo (RPS), riduzione tempi query SQL e migrazioni zero-downtime.',
          'Cita pattern concreti applicati in produzione: caching Redis, code asincrone Kafka/RabbitMQ, rate limiting e sicurezza API.',
          'Mostra attenzione a osservabilità e test: OpenTelemetry, Grafana e suite di test di integrazione automatici.',
        ],
        exampleTitle: 'Esempio di apertura efficace:',
        exampleText: '"Un backend affidabile resta invisibile finché un collo di bottiglia non rallenta il prodotto. Negli ultimi 4 anni come Backend Developer ho ottimizzato servizi Node.js e PostgreSQL con Redis e Kafka, portando il traffico da 800 a 6.500 RPS senza nuovi nodi DB."',
        fullExampleTitle: 'Esempio Completo di Lettera per Backend Developer:',
        fullExampleLetter: `Gentile Hiring Manager,

Un backend ben progettato rimane invisibile agli utenti anche durante i picchi di traffico. Negli ultimi quattro anni come Backend Developer ho sviluppato servizi ad alte prestazioni in Node.js, Python e PostgreSQL supportati da Redis e Kafka, portando la capacità API da 800 a 6.500 richieste al secondo con migrazioni a zero downtime.

In PayFlow le API di riconciliazione pagamenti andavano in timeout durante i picchi promozionali a causa di query ORM non ottimizzate. Ho introdotto viste SQL indicizzate, una cache Redis mirata e spostato la generazione fatture su worker asincroni Kafka. La latenza media delle query si è ridotta del 78%, gli errori al checkout sono scesi sotto lo 0,02% e il carico CPU del database è rimasto sotto il 35%.

La vostra attenzione verso contratti API solidi, sicurezza dei dati e osservabilità rispecchia esattamente il mio approccio quotidiano con Docker, OpenTelemetry e test automatici.

Resto a disposizione per approfondire le vostre esigenze architetturali in un colloquio.

Cordiali saluti,
Lorenzo Bianchi`,
      },
    },
  },

  {
    slug: 'cover-letter-fullstack-developer',
    path: '/cover-letter-fullstack-developer',
    locales: {
      en: {
        roleName: 'Full-Stack Developer',
        title: 'Full-Stack Developer Cover Letter Generator & Examples | AI-Letter',
        description: 'Build a persuasive Full-Stack Developer cover letter covering React, Next.js, TypeScript, Node.js, PostgreSQL, and end-to-end product ownership.',
        h1: 'Full-Stack Developer Cover Letter Guide & AI Generator',
        lead: 'Show hiring teams you can ship complete features end-to-end — from responsive UI components to database migrations.',
        skillsPlaceholder: 'e.g. TypeScript, React, Next.js, Node.js, PostgreSQL, Prisma, Tailwind, Docker',
        jdPlaceholder: 'Paste the Full-Stack Developer job description here...',
        ruleTitle: '3 Golden Rules for a Full-Stack Cover Letter:',
        rules: [
          'Highlight end-to-end ownership: taking a feature from database schema and API endpoint to pixel-accurate UI and analytics tracking.',
          'Share metrics spanning both layers: checkout conversion, page load speed, API reliability, and faster feature iteration.',
          'Emphasize shared types and clean contracts (TypeScript, Zod, OpenAPI, tRPC/REST) that prevent frontend-backend friction.',
        ],
        exampleTitle: 'Example of a High-Converting Full-Stack Opening:',
        exampleText: '"Shipping fast as a Full-Stack Developer means owning the entire vertical slice without dropping UX or data integrity. Across 4 years with TypeScript, React, Node.js, and PostgreSQL, I delivered end-to-end SaaS billing and onboarding flows that raised trial-to-paid conversion by 19%."',
        fullExampleTitle: 'Full-Stack Developer Cover Letter Sample (Copy & Customize):',
        fullExampleLetter: `Dear Hiring Manager,

Shipping fast in a lean product team means owning the entire vertical slice without sacrificing UX polish or database integrity. Over the last four years as a Full-Stack Developer working with TypeScript, React, Next.js, Node.js, and PostgreSQL, I have built and scaled customer-facing features end-to-end — lifting trial-to-paid conversion by 19%.

At TaskGrid, enterprise signups often abandoned onboarding due to a slow, multi-step workspace setup split across legacy endpoints. I unified the backend provisioning workflow into a transactional PostgreSQL service, paired it with an optimistic React UI using shared Zod schemas, and reduced time-to-first-value from 6 minutes to 45 seconds. Support tickets related to setup dropped by 52% within six weeks.

Your product roadmap combines complex workflow UI with strict multi-tenant data isolation on Postgres — the exact intersection of UX craftsmanship and backend rigor I enjoy most.

I would appreciate the opportunity to walk you through my recent full-stack work.

Best regards,
Elena Novak`,
      },
      uk: {
        roleName: 'Full-Stack Developer',
        title: 'Супровідний лист Full-Stack Developer: зразки та ШІ | AI-Letter',
        description: 'Створіть супровідний лист для Full-Stack розробника. Покажіть React, Next.js, TypeScript, Node.js, PostgreSQL та повний цикл розробки фіч.',
        h1: 'Супровідний лист для Full-Stack розробника',
        lead: 'Продемонструйте здатність закривати задачі під ключ — від схеми БД і API до швидкого та зручного інтерфейсу.',
        skillsPlaceholder: 'напр. TypeScript, React, Next.js, Node.js, PostgreSQL, Tailwind, Docker',
        jdPlaceholder: 'Вставте опис вакансії Full-Stack Developer сюди...',
        ruleTitle: '3 головні правила для Full-Stack розробника:',
        rules: [
          'Показуйте повну відповідальність за фічу (end-to-end): від таблиць у PostgreSQL та API до UX і аналітики в браузері.',
          'Комбінуйте продуктові та технічні метрики: конверсія онбордингу, швидкість завантаження, стабільність API та швидкість релізів.',
          'Згадуйте спільні контракти та типізацію (TypeScript, Zod, OpenAPI), що прибирають розсинхрон між фронтендом і бекендом.',
        ],
        exampleTitle: 'Приклад сильного початку для Full-Stack розробника:',
        exampleText: '"Ефективність Full-Stack розробника — у здатності довести фічу від ідеї в БД до відшліфованого інтерфейсу. За 4 роки з TypeScript, React, Node.js та PostgreSQL я реалізував сценарії білінгу й онбордингу, що підняли конверсію з тріалу в оплату на 19%."',
        fullExampleTitle: 'Повний приклад супровідного листа Full-Stack Developer:',
        fullExampleLetter: `Вітаю!

Швидка розробка в продуктовій команді потребує інженерів, які однаково впевнено працюють із базою даних, API та клієнтським інтерфейсом. За останні чотири роки як Full-Stack Developer на стеку TypeScript, React, Next.js, Node.js і PostgreSQL я запустив низку ключових модулів під ключ, піднявши конверсію тріалу в підписку на 19%.

У компанії TaskGrid нові корпоративні клієнти часто кидали налаштування воркспейсу через повільний покроковий флоу. Я обʼєднав бекенд-ініціалізацію в транзакційний сервіс на PostgreSQL, побудував чутливий React-інтерфейс із валідацією через Zod та скоротив час до першої дії користувача з 6 хвилин до 45 секунд. Кількість звернень до підтримки щодо старту впала на 52% за півтора місяця.

Ваша вакансія поєднує складний продуктовий інтерфейс із надійною мультитенантною архітектурою — саме на перетині фронтенду та бекенду я приношу найбільше користі.

Буду радий познайомитися та обговорити ваші задачі на інтервʼю.

З повагою,
Артем Савченко`,
      },
      de: {
        roleName: 'Full-Stack-Entwickler',
        title: 'Anschreiben Full-Stack-Entwickler: Vorlagen & KI | AI-Letter',
        description: 'Erstellen Sie ein starkes Anschreiben als Full-Stack-Entwickler. TypeScript, React, Next.js, Node.js, PostgreSQL & End-to-End-Produktverantwortung.',
        h1: 'Anschreiben für Full-Stack-Entwickler: Guide & Generator',
        lead: 'Belegen Sie Ihre End-to-End-Stärke: von der Datenbankstruktur über saubere APIs bis zum reaktionsschnellen Frontend.',
        skillsPlaceholder: 'z. B. TypeScript, React, Next.js, Node.js, PostgreSQL, Prisma, Docker',
        jdPlaceholder: 'Stellenanzeige für Full-Stack-Entwickler hier einfügen...',
        ruleTitle: '3 Erfolgsregeln für Full-Stack-Entwickler:',
        rules: [
          'Zeigen Sie vertikale Feature-Verantwortung: vom Datenbankschema und API-Endpoint bis zum fertigen UI-Flow.',
          'Nennen Sie Zahlen aus beiden Welten: bessere Onboarding-Conversion, schnellere Ladezeiten und stabile API-Antworten.',
          'Betonen Sie durchgängige Typsicherheit (TypeScript, Zod, OpenAPI), um Reibungsverluste zwischen Frontend und Backend zu vermeiden.',
        ],
        exampleTitle: 'Beispiel für einen starken Einstieg:',
        exampleText: '"Als Full-Stack-Entwickler schätze ich die Verantwortung für den gesamten Feature-Slice. In vier Jahren mit TypeScript, React, Node.js und PostgreSQL habe ich Onboarding- und Billing-Flows umgesetzt, die die Trial-to-Paid-Conversion um 19 % steigerten."',
        fullExampleTitle: 'Vollständiges Muster-Anschreiben Full-Stack-Entwickler:',
        fullExampleLetter: `Sehr geehrte Damen und Herren,

effiziente Produktteams brauchen Entwickler, die komplette Funktionen von der Datenbank bis zur Benutzeroberfläche durchgängig umsetzen. In den vergangenen vier Jahren als Full-Stack-Entwickler mit TypeScript, React, Next.js, Node.js und PostgreSQL habe ich End-to-End-Features geliefert, die unsere Trial-to-Paid-Conversion um 19 % erhöhten.

Bei TaskGrid brachen viele Unternehmenskunden die Einrichtung aufgrund langsamer, verteilter Formularschritte ab. Ich bündelte die Backend-Provisionierung in einem transaktionalen PostgreSQL-Service, entwickelte dazu ein reaktives React-Interface mit gemeinsamen Zod-Schemas und verkürzte die Time-to-First-Value von sechs Minuten auf 45 Sekunden. Die Support-Anfragen beim Setup sanken innerhalb von sechs Wochen um 52 %.

Ihre Produktentwicklung verbindet anspruchsvolle UI-Workflows mit sauberer Mandantentrennung im Backend — genau diese Schnittstelle macht mir am meisten Freude.

Ich freue mich auf ein Gespräch über Ihre nächsten Produktziele.

Mit freundlichen Grüßen
Jonas Richter`,
      },
      it: {
        roleName: 'Sviluppatore Full-Stack',
        title: 'Lettera di Presentazione Full-Stack Developer | AI-Letter',
        description: 'Scrivi una lettera di presentazione per Full-Stack Developer con React, Next.js, TypeScript, Node.js, PostgreSQL e visione prodotto end-to-end.',
        h1: 'Lettera di Presentazione per Sviluppatore Full-Stack',
        lead: 'Mostra di saper portare una funzionalità dallo schema database fino a un’interfaccia veloce e curata.',
        skillsPlaceholder: 'es. TypeScript, React, Next.js, Node.js, PostgreSQL, Tailwind, Docker',
        jdPlaceholder: 'Incolla la job description per Full-Stack Developer qui...',
        ruleTitle: "3 regole d'oro per Full-Stack Developer:",
        rules: [
          'Evidenzia la padronanza end-to-end: dalla modellazione del database e API fino alla UI reattiva e al tracking prodotto.',
          'Unisci metriche tecniche e di business: tasso di conversione, velocità di caricamento e stabilità dei rilasci.',
          'Valorizza contratti condivisi e type safety (TypeScript, Zod, OpenAPI) per accelerare lo sviluppo senza bug tra front e back.',
        ],
        exampleTitle: 'Esempio di apertura efficace:',
        exampleText: '"Essere Full-Stack significa curare l’intera filiera di una funzionalità senza compromessi tra UX e integrità dei dati. In 4 anni con TypeScript, React, Node.js e PostgreSQL ho realizzato flussi end-to-end che hanno aumentato del 19% la conversione da trial a piano a pagamento."',
        fullExampleTitle: 'Esempio Completo di Lettera per Full-Stack Developer:',
        fullExampleLetter: `Gentile Hiring Manager,

Lavorare con efficacia in un team prodotto significa seguire ogni funzionalità dal database fino all’esperienza utente finale. Negli ultimi quattro anni come Full-Stack Developer con TypeScript, React, Next.js, Node.js e PostgreSQL ho sviluppato flussi completi di onboarding e billing, incrementando del 19% la conversione da trial a cliente pagante.

In TaskGrid molti clienti aziendali abbandonavano la configurazione iniziale a causa di passaggi lenti e frammentati. Ho unificato il provisioning backend in un servizio transazionale su PostgreSQL, collegato a una UI React reattiva con validazione condivisa via Zod, riducendo il tempo alla prima azione utile da sei minuti a 45 secondi. I ticket di supporto sul setup sono calati del 52% in sei settimane.

Il vostro prodotto unisce interfacce ricche e rigorosa sicurezza dei dati multi-tenant: è esattamente l’equilibrio tecnico in cui do il meglio.

Resto a disposizione per approfondire i miei progetti in un colloquio.

Cordiali saluti,
Chiara Fontana`,
      },
    },
  },

  {
    slug: 'cover-letter-devops-engineer',
    path: '/cover-letter-devops-engineer',
    locales: {
      en: {
        roleName: 'DevOps & Cloud Engineer',
        title: 'DevOps & Cloud Engineer Cover Letter Examples | AI-Letter',
        description: 'Create a DevOps or SRE cover letter highlighting Kubernetes, Terraform, AWS/GCP, CI/CD automation, uptime SLAs, and FinOps cloud cost savings.',
        h1: 'DevOps & Cloud Engineer Cover Letter Guide & AI Generator',
        lead: 'Turn infrastructure-as-code, deployment speedups, and cloud cost reductions into a compelling engineering story.',
        skillsPlaceholder: 'e.g. Kubernetes, Terraform, AWS, GitHub Actions, Docker, Prometheus, Grafana',
        jdPlaceholder: 'Paste the DevOps, SRE, or Cloud Engineer job description here...',
        ruleTitle: '3 Golden Rules for a DevOps Cover Letter:',
        rules: [
          'Lead with DORA and reliability numbers: deployment time reduced, MTTR improvement, uptime SLA (99.99%), and monthly cloud FinOps savings.',
          'Cite concrete Infrastructure-as-Code and CI/CD pipelines built with Terraform, Helm, Kubernetes, AWS/GCP, and GitHub Actions or GitLab CI.',
          'Highlight security-by-default practices: IAM least privilege, secrets rotation, container scanning, and disaster recovery drills.',
        ],
        exampleTitle: 'Example of a High-Converting DevOps Opening:',
        exampleText: '"Every minute developers wait on fragile pipelines slows the entire company down. Over the past 5 years as a DevOps Engineer, I codified multi-region AWS and Kubernetes environments in Terraform, cutting deploy times from 40 to 6 minutes and trimming cloud spend by 31%."',
        fullExampleTitle: 'Full DevOps Engineer Cover Letter Sample (Copy & Customize):',
        fullExampleLetter: `Dear Hiring Manager,

Every minute engineers spend babysitting fragile deployments slows down the entire product roadmap. Over the past five years as a DevOps and Cloud Engineer, I have built reproducible infrastructure on AWS, Kubernetes, and Terraform — cutting deployment duration from 40 minutes to 6 minutes while reducing monthly cloud waste by 31%.

At ScaleCommerce, production releases required manual SSH checklists and caused bi-weekly downtime windows. I migrated all clusters to modular Terraform with GitOps workflows via ArgoCD, implemented autoscaling spot node groups, and unified observability in Prometheus and Grafana with actionable PagerDuty alerts. MTTR dropped from 75 minutes to 11 minutes, and the company saved €14,500 per month on EC2 and RDS spend without compromising resilience.

Your job description highlights SOC 2 readiness alongside Kubernetes scaling — two initiatives I personally drove from IAM hardening and automated Trivy container scans through successful external audit.

I welcome the opportunity to discuss how I can strengthen your platform reliability and release velocity.

Best regards,
Stefan Kraus`,
      },
      uk: {
        roleName: 'DevOps & Cloud Engineer',
        title: 'Супровідний лист DevOps / Cloud Engineer | AI-Letter',
        description: 'Напишіть супровідний лист для DevOps або SRE інженера. Покажіть Kubernetes, Terraform, AWS/GCP, автоматизацію CI/CD, SLA та оптимізацію витрат на хмару.',
        h1: 'Супровідний лист для DevOps та Cloud Engineer',
        lead: 'Перетворіть Infrastructure-as-Code, пришвидшення релізів та економію на хмарі на сильний аргумент для роботодавця.',
        skillsPlaceholder: 'напр. Kubernetes, Terraform, AWS, Docker, GitHub Actions, ArgoCD, Prometheus',
        jdPlaceholder: 'Вставте опис вакансії DevOps / SRE / Cloud Engineer сюди...',
        ruleTitle: '3 головні правила для DevOps / SRE:',
        rules: [
          'Починайте з вимірюваних метрик інфраструктури: скорочення часу деплою, зменшення MTTR, аптайм 99.99% та економія на хмарі (FinOps).',
          'Показуйте реальний стек: Terraform/OpenTofu, Kubernetes, Helm, GitLab CI або GitHub Actions, AWS чи GCP.',
          'Додайте безпеку та надійність: IAM least privilege, ротація секретів, сканування контейнерів і протестовані бекапи.',
        ],
        exampleTitle: 'Приклад сильного початку для DevOps:',
        exampleText: '"Кожна хвилина простою або очікування крихкого деплою гальмує всю команду. За 5 років як DevOps Engineer я описав мультирегіональну інфраструктуру AWS і Kubernetes у Terraform, скоротивши час релізу з 40 до 6 хвилин та зменшивши рахунки за хмару на 31%."',
        fullExampleTitle: 'Повний приклад супровідного листа DevOps Engineer:',
        fullExampleLetter: `Вітаю!

Кожна хвилина, витрачена розробниками на ручні деплої чи нестабільні середовища, напряму гальмує бізнес. За останні пʼять років як DevOps та Cloud Engineer я перевів продакшн-кластери на AWS, Kubernetes і Terraform, скоротивши час викатки релізів з 40 хвилин до 6 хвилин і зменшивши щомісячні витрати на хмару на 31%.

У ScaleCommerce релізи вимагали ручних чеклістів і регулярно спричиняли короткі простої. Я переніс усю інфраструктуру в модульний Terraform із GitOps-деплоями через ArgoCD, налаштував автоскейлінг та зібрав прозорий моніторинг у Prometheus і Grafana. Середній час відновлення (MTTR) упав з 75 до 11 хвилин, а економія на EC2 та RDS склала €14,500 на місяць за вищої відмовостійкості.

У вашій вакансії згадано поєднання масштабування Kubernetes та вимог безпеки — саме такий шлях від посилення IAM та сканування образів до успішного аудиту я вже пройшов у попередній компанії.

Буду радий обговорити інфраструктурні задачі вашої команди.

З повагою,
Максим Ткаченко`,
      },
      de: {
        roleName: 'DevOps- & Cloud-Ingenieur',
        title: 'Anschreiben DevOps Engineer & Cloud: Muster & KI | AI-Letter',
        description: 'Professionelles Anschreiben für DevOps Engineers & SREs. Kubernetes, Terraform, AWS/Azure, CI/CD-Pipelines, Hochverfügbarkeit und FinOps betonen.',
        h1: 'Anschreiben für DevOps- & Cloud-Ingenieure',
        lead: 'Belegen Sie Automatisierung, Deployment-Geschwindigkeit und Cloud-Kostenoptimierung mit klaren Produktionskennzahlen.',
        skillsPlaceholder: 'z. B. Kubernetes, Terraform, AWS, Azure, GitLab CI, ArgoCD, Prometheus',
        jdPlaceholder: 'Stellenanzeige für DevOps / Cloud Engineer hier einfügen...',
        ruleTitle: '3 Erfolgsregeln für DevOps & SRE:',
        rules: [
          'Nennen Sie belastbare Betriebsmetriken: verkürzte Deployment-Dauer, geringere MTTR, 99,99 % SLA oder eingesparte Cloud-Kosten.',
          'Beschreiben Sie produktive IaC- und CI/CD-Setups mit Terraform, Kubernetes, Helm und GitHub Actions bzw. GitLab CI.',
          'Integrieren Sie Security-Aspekte wie IAM Least Privilege, Secret Management, Container-Scans und getestete Disaster-Recovery-Pläne.',
        ],
        exampleTitle: 'Beispiel für einen starken Einstieg:',
        exampleText: '"Instabile Pipelines bremsen ganze Entwicklungsteams aus. In fünf Jahren als DevOps Engineer habe ich AWS- und Kubernetes-Plattformen vollständig in Terraform abgebildet, Deployments von 40 auf 6 Minuten verkürzt und Cloud-Kosten um 31 % gesenkt."',
        fullExampleTitle: 'Vollständiges Muster-Anschreiben DevOps Engineer:',
        fullExampleLetter: `Sehr geehrte Damen und Herren,

jede Minute, die Entwickler auf fragile Deployments warten, kostet das gesamte Unternehmen wertvolle Liefergeschwindigkeit. In den letzten fünf Jahren als DevOps- und Cloud-Ingenieur habe ich produktive Plattformen auf Basis von AWS, Kubernetes und Terraform aufgebaut, die Release-Zeiten von 40 auf 6 Minuten verkürzt und monatliche Cloud-Ausgaben um 31 % gesenkt.

Bei ScaleCommerce erforderten Releases manuelle Eingriffe und führten regelmäßig zu kurzen Ausfallfenstern. Ich überführte die gesamte Infrastruktur in modularen Terraform-Code mit GitOps-Deployments über ArgoCD, richtete Spot-Autoscaling ein und bündelte das Monitoring in Prometheus und Grafana. Dadurch sank die mittlere Wiederherstellungszeit (MTTR) von 75 auf 11 Minuten bei gleichzeitiger Einsparung von 14.500 € pro Monat.

Ihre Ausschreibung verbindet Kubernetes-Skalierung mit hohen Compliance-Anforderungen — genau diesen Weg inklusive IAM-Härtung und automatisierter Container-Scans habe ich bereits erfolgreich bis zur Audit-Reife geführt.

Auf ein persönliches Fachgespräch freue ich mich sehr.

Mit freundlichen Grüßen
Stefan Kraus`,
      },
      it: {
        roleName: 'DevOps & Cloud Engineer',
        title: 'Lettera di Presentazione DevOps & Cloud Engineer | AI-Letter',
        description: 'Scrivi una lettera di presentazione per DevOps o SRE. Evidenzia Kubernetes, Terraform, AWS/GCP, pipeline CI/CD, affidabilità SLA e ottimizzazione costi cloud.',
        h1: 'Lettera di Presentazione per DevOps & Cloud Engineer',
        lead: 'Trasforma Infrastructure-as-Code, riduzione dei tempi di rilascio e risparmio cloud in un profilo ad alto impatto.',
        skillsPlaceholder: 'es. Kubernetes, Terraform, AWS, Docker, GitHub Actions, ArgoCD, Prometheus',
        jdPlaceholder: 'Incolla la job description per DevOps / Cloud Engineer qui...',
        ruleTitle: "3 regole d'oro per DevOps & Cloud Engineer:",
        rules: [
          'Parti da numeri concreti: tempi di deploy ridotti, miglioramento del MTTR, uptime SLA (99,99%) e tagli ai costi cloud (FinOps).',
          'Specifica le tecnologie usate in produzione: Terraform, Kubernetes, Helm, AWS/GCP e pipeline CI/CD con ArgoCD o GitHub Actions.',
          'Mostra attenzione alla sicurezza: gestione segreti, IAM least privilege, scansione container e test di disaster recovery.',
        ],
        exampleTitle: 'Esempio di apertura efficace:',
        exampleText: '"Pipeline fragili rallentano l’intero team di prodotto. Negli ultimi 5 anni come DevOps Engineer ho automatizzato ambienti AWS e Kubernetes in Terraform, riducendo i tempi di deploy da 40 a 6 minuti e tagliando i costi cloud del 31%."',
        fullExampleTitle: 'Esempio Completo di Lettera per DevOps Engineer:',
        fullExampleLetter: `Gentile Hiring Manager,

Ogni minuto perso dietro a deploy manuali o ambienti instabili rallenta l’intera roadmap aziendale. Negli ultimi cinque anni come DevOps e Cloud Engineer ho costruito infrastrutture riproducibili su AWS, Kubernetes e Terraform, riducendo i tempi di rilascio da 40 minuti a 6 minuti e ottimizzando la spesa cloud del 31%.

In ScaleCommerce i rilasci in produzione richiedevano procedure manuali con frequenti finestre di fermo. Ho migrato i cluster su moduli Terraform con flussi GitOps su ArgoCD, introdotto autoscaling su nodi spot e centralizzato l’osservabilità con Prometheus e Grafana. Il tempo medio di ripristino (MTTR) è sceso da 75 a 11 minuti, generando un risparmio di 14.500 € al mese senza compromettere la resilienza.

La vostra ricerca unisce scalabilità Kubernetes e conformità di sicurezza: un percorso che ho già completato dall’hardening IAM fino alla certificazione esterna.

Resto a disposizione per un colloquio tecnico di approfondimento.

Cordiali saluti,
Davide Rinaldi`,
      },
    },
  },

  {
    slug: 'cover-letter-ui-ux-designer',
    path: '/cover-letter-ui-ux-designer',
    locales: {
      en: {
        roleName: 'UI/UX Designer',
        title: 'UI/UX Designer Cover Letter Generator & Examples | AI-Letter',
        description: 'Write a compelling UI/UX or Product Designer cover letter. Showcase Figma design systems, usability research, conversion gains, and accessibility.',
        h1: 'UI/UX & Product Designer Cover Letter Guide & AI Generator',
        lead: 'Connect your Figma craft, user research, and design systems directly to measurable activation and retention gains.',
        skillsPlaceholder: 'e.g. Figma, Design Systems, Prototyping, User Research, WCAG Accessibility, UX Writing',
        jdPlaceholder: 'Paste the UI/UX or Product Designer job description here...',
        ruleTitle: '3 Golden Rules for a UI/UX Designer Cover Letter:',
        rules: [
          'Treat the cover letter as a mini case study: problem discovered via user research, design decision made, and business metric moved.',
          'Show mastery of Figma design systems, tokens, developer handoff, and WCAG accessibility standards — not just visual polish.',
          'Include a direct, frictionless link to your portfolio and highlight cross-functional pairing with PMs and frontend engineers.',
        ],
        exampleTitle: 'Example of a High-Converting UI/UX Opening:',
        exampleText: '"Great UX removes friction before users notice there was a problem. Over the past 4 years as a Product & UI/UX Designer, I rebuilt B2B onboarding flows and scalable Figma design systems that boosted activation by 27% and halved frontend handoff iterations."',
        fullExampleTitle: 'Full UI/UX Designer Cover Letter Sample (Copy & Customize):',
        fullExampleLetter: `Dear Hiring Manager,

Thoughtful design removes friction before users ever think to contact support. Over the past four years as a UI/UX and Product Designer, I have partnered with product and engineering teams to run user research, maintain token-based Figma design systems, and ship interfaces that increased trial activation by 27%.

At Metricly, new users abandoned our dashboard setup at a 48% rate because configuration screens exposed too many empty states at once. Through 14 moderated usability sessions and rapid interactive Figma prototypes, I restructured the flow into a guided 3-step template picker and standardized 40+ accessible WCAG AA components with dev tokens. Within one release cycle, setup completion jumped from 52% to 79% and engineering UI implementation speed doubled.

What excites me about your team is your focus on simplifying complex financial workflows for everyday users — the exact balance of clarity, research rigor, and craft shown in my portfolio.

I would love to walk you through two relevant case studies in a short call.

Best regards,
Clara Lindqvist`,
      },
      uk: {
        roleName: 'UI/UX Designer',
        title: 'Супровідний лист UI/UX Designer: приклади та ШІ | AI-Letter',
        description: 'Створіть супровідний лист для UI/UX або Product дизайнера. Покажіть дизайн-системи у Figma, UX-дослідження, зростання конверсії та доступність.',
        h1: 'Супровідний лист для UI/UX та Product дизайнера',
        lead: 'Поєднайте роботу у Figma, дослідження користувачів та дизайн-системи з вимірюваним ростом активації та конверсії.',
        skillsPlaceholder: 'напр. Figma, Дизайн-системи, Прототипування, UX-дослідження, WCAG, CJM',
        jdPlaceholder: 'Вставте опис вакансії UI/UX або Product Designer сюди...',
        ruleTitle: '3 головні правила для UI/UX дизайнера:',
        rules: [
          'Побудуйте лист як міні-кейс: яку проблему виявили в дослідженнях, яке UX-рішення ухвалили та як змінилися метрики продукту.',
          'Покажіть системну роботу: токени й компоненти у Figma, хендофф розробникам та стандарти доступності WCAG.',
          'Обовʼязково акцентуйте партнерство з продакт-менеджерами та фронтенд-командою, а не лише візуальну естетику.',
        ],
        exampleTitle: 'Приклад сильного початку для UI/UX дизайнера:',
        exampleText: '"Сильний UX прибирає тертя ще до того, як користувач звернеться в підтримку. За 4 роки як UI/UX та Product Designer я оновив B2B-онбординг і дизайн-систему у Figma, піднявши активацію на 27% та вдвічі прискоривши передачу макетів у розробку."',
        fullExampleTitle: 'Повний приклад супровідного листа UI/UX Designer:',
        fullExampleLetter: `Вітаю!

Продуманий дизайн прибирає барʼєри ще до того, як користувач встигне розчаруватися в продукті. Протягом останніх чотирьох років як UI/UX та Product Designer я створював токенізовані дизайн-системи у Figma, проводив юзабіліті-тести та допоміг підняти активацію нових користувачів на 27%.

У сервісі Metricly майже 48% користувачів кидали налаштування кабінету на першому кроці через перевантажений інтерфейс. Провівши 14 модерованих інтервʼю та перевіривши кілька прототипів у Figma, я спростив флоу до покрокового вибору шаблонів і стандартизував понад 40 компонентів за стандартом WCAG AA. У результаті завершення онбордингу зросло з 52% до 79%, а швидкість верстки у фронтенд-команди подвоїлась.

У вашій компанії мене приваблює задача зробити складну аналітику інтуїтивною для щоденної роботи — саме такі кейси складають основу мого портфоліо.

Буду радий показати деталі двох ключових кейсів на зустрічі.

З повагою,
Ірина Бондар`,
      },
      de: {
        roleName: 'UI/UX-Designer',
        title: 'Anschreiben UI/UX-Designer: Beispiele & KI-Tool | AI-Letter',
        description: 'Erstellen Sie ein überzeugendes Anschreiben für UI/UX- oder Product-Designer. Figma Design-Systeme, User Research, Conversion-Steigerung & Barrierefreiheit.',
        h1: 'Anschreiben für UI/UX- & Product-Designer',
        lead: 'Verbinden Sie Figma-Designsysteme und Nutzerforschung direkt mit messbarer Aktivierung und besserer Conversion.',
        skillsPlaceholder: 'z. B. Figma, Design-Systeme, Prototyping, User Research, Barrierefreiheit (WCAG)',
        jdPlaceholder: 'Stellenanzeige für UI/UX- oder Product-Designer hier einfügen...',
        ruleTitle: '3 Erfolgsregeln für UI/UX-Designer:',
        rules: [
          'Strukturieren Sie Ihren Hauptabsatz wie eine Mini-Case-Study: Nutzerproblem, Design-Entscheidung und messbarer Produkt-Effekt.',
          'Belegen Sie professionelle Praxis mit Figma-Design-Systemen, Design Tokens, Barrierefreiheit (WCAG) und Entwickler-Handoff.',
          'Zeigen Sie enge Zusammenarbeit mit Product Management und Frontend-Engineering statt rein visueller Gestaltung.',
        ],
        exampleTitle: 'Beispiel für einen starken Einstieg:',
        exampleText: '"Gutes UX-Design beseitigt Hürden, bevor Nutzer den Support anschreiben. In vier Jahren als UI/UX-Designer habe ich Figma-Designsysteme und Onboarding-Flows neu gedacht und so die Produktaktivierung um 27 % gesteigert."',
        fullExampleTitle: 'Vollständiges Muster-Anschreiben UI/UX-Designer:',
        fullExampleLetter: `Sehr geehrte Damen und Herren,

überzeugendes Produktdesign beseitigt Reibungspunkte, bevor Nutzer überhaupt nach Hilfe suchen müssen. In den vergangenen vier Jahren als UI/UX- und Product-Designer habe ich mit Produkt- und Entwicklerteams nutzerzentrierte Workflows sowie skalierbare Figma-Design-Systeme entwickelt und damit die Aktivierungsrate um 27 % erhöht.

Bei Metricly brachen 48 % der neuen Nutzer die Ersteinrichtung ab, weil zu viele leere Konfigurationsmasken gleichzeitig erschienen. Durch 14 moderierte Usability-Tests und interaktive Figma-Prototypen entwickelte ich eine geführte 3-Schritte-Auswahl und vereinheitlichte über 40 barrierefreie WCAG-AA-Komponenten samt Design Tokens. Die Abschlussquote stieg von 52 % auf 79 %, während sich die Umsetzungszeit im Frontend halbierte.

Besonders reizt mich Ihr Anspruch, komplexe Finanzprozesse klar und intuitiv darzustellen — genau diese Verbindung aus Research-Tiefe und präziser UI-Umsetzung zeige ich auch in meinem Portfolio.

Gerne stelle ich Ihnen zwei passende Case Studies im persönlichen Gespräch vor.

Mit freundlichen Grüßen
Clara Lindqvist`,
      },
      it: {
        roleName: 'UI/UX Designer',
        title: 'Lettera di Presentazione UI/UX Designer | AI-Letter',
        description: 'Crea una lettera di presentazione per UI/UX o Product Designer. Valorizza design system in Figma, user research, accessibilità e aumento conversioni.',
        h1: 'Lettera di Presentazione per UI/UX & Product Designer',
        lead: 'Collega ricerca utenti, prototipi Figma e design system a risultati concreti di attivazione e usabilità.',
        skillsPlaceholder: 'es. Figma, Design System, Prototipazione, User Research, Accessibilità WCAG',
        jdPlaceholder: 'Incolla la job description per UI/UX o Product Designer qui...',
        ruleTitle: "3 regole d'oro per UI/UX Designer:",
        rules: [
          'Struttura la lettera come un mini case study: problema emerso dai test utenti, scelta progettuale e metrica migliorata.',
          'Evidenzia competenze concrete in Design System su Figma, design token, accessibilità WCAG e handoff con gli sviluppatori.',
          'Mostra capacità di collaborare ogni giorno con Product Manager e Frontend Developer per validare soluzioni reali.',
        ],
        exampleTitle: 'Esempio di apertura efficace:',
        exampleText: '"Un buon design elimina gli ostacoli prima che l’utente noti il problema. Negli ultimi 4 anni come Product e UI/UX Designer ho progettato flussi di onboarding e design system su Figma aumentando l’attivazione del 27%."',
        fullExampleTitle: 'Esempio Completo di Lettera per UI/UX Designer:',
        fullExampleLetter: `Gentile Hiring Manager,

Un design efficace elimina ogni attrito prima ancora che l’utente abbia bisogno di chiedere supporto. Negli ultimi quattro anni come UI/UX e Product Designer ho collaborato con team prodotto e sviluppo creando design system su Figma basati su token e conducendo test di usabilità che hanno aumentato l’attivazione dei nuovi utenti del 27%.

In Metricly il 48% dei nuovi iscritti abbandonava la configurazione iniziale a causa di schermate troppo dense. Attraverso 14 sessioni di test moderati e prototipi interattivi su Figma, ho ridisegnato il percorso in una scelta guidata in tre passaggi, standardizzando oltre 40 componenti accessibili WCAG AA. Il tasso di completamento è salito dal 52% al 79% e i tempi di sviluppo frontend si sono dimezzati.

La vostra attenzione nel rendere intuitivi flussi digitali complessi rispecchia esattamente i casi studio presenti nel mio portfolio.

Sarei lieta di mostrarvi nel dettaglio due progetti rilevanti durante un colloquio.

Cordiali saluti,
Giulia Moretti`,
      },
    },
  },

  {
    slug: 'cover-letter-business-analyst',
    path: '/cover-letter-business-analyst',
    locales: {
      en: {
        roleName: 'Business Analyst',
        title: 'Business Analyst Cover Letter Generator & Examples | AI-Letter',
        description: 'Write a results-driven Business Analyst cover letter. Highlight BPMN, SQL, requirements engineering, stakeholder alignment, and ROI.',
        h1: 'Business Analyst Cover Letter Guide & AI Generator',
        lead: 'Demonstrate how you translate ambiguous business goals into crisp requirements, process improvements, and measurable ROI.',
        skillsPlaceholder: 'e.g. Requirements Engineering, BPMN 2.0, SQL, Jira, Confluence, User Stories, Acceptance Criteria',
        jdPlaceholder: 'Paste the Business Analyst job description here...',
        ruleTitle: '3 Golden Rules for a Business Analyst Cover Letter:',
        rules: [
          'Show tangible business outcomes: hours saved via process re-engineering, reduced rework from clear Acceptance Criteria, or revenue unlocked.',
          'Cite concrete BA artifacts and standards you produce daily: BPMN 2.0 diagrams, User Stories with Acceptance Criteria, RACI matrices, and SQL gap analysis.',
          'Prove your ability to bridge non-technical executive stakeholders and engineering teams without scope creep.',
        ],
        exampleTitle: 'Example of a High-Converting Business Analyst Opening:',
        exampleText: '"Unclear requirements are the most expensive bug in software delivery. Over the past 4 years as an IT Business Analyst, I mapped end-to-end BPMN workflows and wrote testable User Stories that cut development rework by 38% across ERP and FinTech launches."',
        fullExampleTitle: 'Full Business Analyst Cover Letter Sample (Copy & Customize):',
        fullExampleLetter: `Dear Hiring Manager,

Ambiguous requirements are often the single costliest bottleneck in software delivery. Over the past four years as an IT Business Analyst, I have partnered with finance, operations, and engineering teams to turn complex regulatory and business needs into clear BPMN process models and testable User Stories — cutting sprint rework by 38%.

At FinBridge, manual invoice exception handling cost operations 110 hours per week due to disconnected CRM and ERP rules. I ran structured discovery workshops using MECE decomposition, validated edge cases directly in PostgreSQL, and authored prioritized epics with clear Acceptance Criteria and a cross-team RACI matrix. Within three months of rollout, automated straight-through processing rose from 61% to 91%, reclaiming 78 team hours weekly.

Your search emphasizes both domain discovery with senior stakeholders and hands-on SQL data verification — two strengths I use on every engagement.

I welcome the opportunity to discuss how I can support your upcoming transformation roadmap.

Best regards,
Martin Hoffman`,
      },
      uk: {
        roleName: 'Business Analyst (Бізнес-аналітик)',
        title: 'Супровідний лист Business Analyst: приклади та ШІ | AI-Letter',
        description: 'Створіть супровідний лист для Business Analyst (IT / бізнес-аналітика). Покажіть BPMN, SQL, збір вимог, User Stories та бізнес-результат.',
        h1: 'Супровідний лист для Business Analyst (Бізнес-аналітика)',
        lead: 'Покажіть, як ви перетворюєте розмиті бізнес-запити на чіткі вимоги, оптимізовані процеси та економію бюджету розробки.',
        skillsPlaceholder: 'напр. BPMN 2.0, UML, SQL, Jira, User Stories, Acceptance Criteria, Gap-аналіз',
        jdPlaceholder: 'Вставте опис вакансії Business Analyst сюди...',
        ruleTitle: '3 золоті правила для Business Analyst:',
        rules: [
          'Показуйте вартість якісного аналізу в цифрах: скорочення доробок (rework), прискорення релізів або зекономлені операційні години.',
          'Називайте робочі артефакти: моделі BPMN 2.0, специфікації вимог, User Stories з Acceptance Criteria, матриці RACI та перевірку гіпотез через SQL.',
          'Підкресліть роль містка між стейкхолдерами та командою розробки, що тримає фокус на бізнес-цінності.',
        ],
        exampleTitle: 'Приклад сильного початку для Business Analyst:',
        exampleText: '"Нечіткі вимоги — найдорожчий баг у розробці. За 4 роки на позиції IT Business Analyst я моделював процеси в BPMN 2.0 та формував тестовані User Stories, що скоротило кількість доробок у спринтах на 38% на FinTech та ERP проєктах."',
        fullExampleTitle: 'Повний приклад супровідного листа Business Analyst:',
        fullExampleLetter: `Вітаю!

Неоднозначні вимоги на старті майже завжди коштують команді зайвих тижнів переробок. Протягом останніх чотирьох років як IT Business Analyst я перекладав складні операційні та регуляторні вимоги в прозорі моделі BPMN і чіткі User Stories, скоротивши повернення задач із тестування та демо на 38%.

У компанії FinBridge ручна обробка виключень у рахунках забирала в операційного відділу 110 годин щотижня через розбіжності між CRM та ERP. Я провів серію інтервʼю за принципом MECE, перевірив крайові випадки запитами в PostgreSQL, підготував декомпозований беклог із критеріями приймання (Acceptance Criteria) та узгодив RACI. За три місяці після релізу частка автоматичної обробки зросла з 61% до 91%, вивільнивши 78 годин роботи команди на тиждень.

У вашій вакансії мені особливо близьке поєднання фасилітації стейкхолдерів із практичною перевіркою даних через SQL.

Буду радий обговорити, як мій досвід допоможе вашим продуктовим ініціативам.

З повагою,
Андрій Литвин`,
      },
      de: {
        roleName: 'Business Analyst',
        title: 'Anschreiben Business Analyst: Vorlage & KI-Generator | AI-Letter',
        description: 'Erstellen Sie ein starkes Anschreiben als Business Analyst (IT). Requirements Engineering, BPMN 2.0, SQL, User Stories & messbarer ROI.',
        h1: 'Anschreiben für Business Analysten: Tipps & Generator',
        lead: 'Zeigen Sie, wie Sie komplexe Fachanforderungen in präzise Konzepte, schlanke Prozesse und klare User Stories übersetzen.',
        skillsPlaceholder: 'z. B. Requirements Engineering, BPMN 2.0, SQL, Jira, Confluence, User Stories',
        jdPlaceholder: 'Stellenanzeige für Business Analyst hier einfügen...',
        ruleTitle: '3 Erfolgsregeln für Business Analysten:',
        rules: [
          'Belegen Sie Ihren Beitrag mit Zahlen: weniger Nacharbeit in der Entwicklung, schnellere Durchlaufzeiten oder eingesparte Prozessstunden.',
          'Nennen Sie konkrete Methoden und Artefakte: BPMN 2.0, User Stories mit Akzeptanzkriterien, RACI-Matrizen und SQL-Datenanalysen.',
          'Verdeutlichen Sie Ihre Brückenfunktion zwischen Fachbereich, Management und Softwareentwicklung.',
        ],
        exampleTitle: 'Beispiel für einen starken Einstieg:',
        exampleText: '"Unklare Anforderungen sind der teuerste Fehler in IT-Projekten. In vier Jahren als Business Analyst habe ich Prozesse in BPMN modelliert und testbare User Stories verfasst, wodurch wir den Nacharbeitsaufwand in der Entwicklung um 38 % senkten."',
        fullExampleTitle: 'Vollständiges Muster-Anschreiben Business Analyst:',
        fullExampleLetter: `Sehr geehrte Damen und Herren,

unklare Fachanforderungen gehören zu den kostspieligsten Verzögerungsfaktoren in digitalen Projekten. In den vergangenen vier Jahren als IT Business Analyst habe ich komplexe Geschäfts- und Compliance-Vorgaben in präzise BPMN-Prozesse und klar abgegrenzte User Stories übersetzt — und dadurch Nacharbeit in Sprints um 38 % reduziert.

Bei FinBridge band die manuelle Klärung fehlerhafter Rechnungen durch uneinheitliche CRM- und ERP-Regeln wöchentlich 110 Arbeitsstunden. Mithilfe strukturierter Workshops nach dem MECE-Prinzip, eigenen SQL-Auswertungen in PostgreSQL und sauber definierten Akzeptanzkriterien schuf ich eine eindeutige Entscheidungsgrundlage für Produkt und Technik. Drei Monate nach Go-live stieg die Dunkelverarbeitungsquote von 61 % auf 91 % und sparte 78 Teamstunden pro Woche ein.

Ihre Position verlangt sowohl sicheres Stakeholder-Management als auch analytische Tiefe direkt an den Daten — genau diese Kombination bringe ich täglich ein.

Über die Einladung zu einem Kennenlerngespräch freue ich mich sehr.

Mit freundlichen Grüßen
Martin Hoffman`,
      },
      it: {
        roleName: 'Business Analyst',
        title: 'Lettera di Presentazione Business Analyst | AI-Letter',
        description: 'Scrivi una lettera di presentazione per Business Analyst. Metti in evidenza analisi requisiti, BPMN 2.0, SQL, User Stories e impatto operativo.',
        h1: 'Lettera di Presentazione per Business Analyst',
        lead: 'Dimostra come traduci esigenze aziendali complesse in requisiti chiari, processi snelli e risparmi misurabili.',
        skillsPlaceholder: 'es. Analisi Requisiti, BPMN 2.0, SQL, Jira, User Stories, Acceptance Criteria',
        jdPlaceholder: 'Incolla la job description per Business Analyst qui...',
        ruleTitle: "3 regole d'oro per Business Analyst:",
        rules: [
          'Quantifica il valore dell’analisi: riduzione delle rilavorazioni in sviluppo, ore operative risparmiate o maggiore automazione dei processi.',
          'Cita strumenti e standard reali: diagrammi BPMN 2.0, User Stories con Acceptance Criteria, analisi gap su SQL e matrici RACI.',
          'Mostra di saper fare da ponte tra stakeholder aziendali e team tecnici evitando ambiguità e scope creep.',
        ],
        exampleTitle: 'Esempio di apertura efficace:',
        exampleText: '"Requisiti ambigui sono il bug più costoso in qualsiasi rilascio software. Negli ultimi 4 anni come IT Business Analyst ho mappato flussi BPMN e redatto User Stories testabili riducendo del 38% le rilavorazioni in sprint su progetti FinTech."',
        fullExampleTitle: 'Esempio Completo di Lettera per Business Analyst:',
        fullExampleLetter: `Gentile Hiring Manager,

Requisiti poco chiari rappresentano spesso il costo nascosto più alto nello sviluppo software. Negli ultimi quattro anni come IT Business Analyst ho affiancato direzione, operations e team tecnici traducendo obiettivi aziendali in modelli BPMN e User Stories verificabili, riducendo del 38% le rilavorazioni in fase di sviluppo.

In FinBridge la gestione manuale delle anomalie di fatturazione richiedeva 110 ore settimanali a causa di regole disallineate tra CRM ed ERP. Ho condotto workshop di analisi con approccio MECE, verificato i casi limite tramite query PostgreSQL e definito criteri di accettazione chiari insieme a una matrice RACI condivisa. Entro tre mesi dal rilascio, l’elaborazione automatica è salita dal 61% al 91%, liberando 78 ore a settimana.

La vostra ricerca richiede al tempo stesso ascolto degli stakeholder e verifica analitica sui dati via SQL: esattamente il metodo con cui lavoro ogni giorno.

Resto a disposizione per un colloquio di approfondimento.

Cordiali saluti,
Federico Conti`,
      },
    },
  },

  {
    slug: 'cover-letter-cybersecurity-analyst',
    path: '/cover-letter-cybersecurity-analyst',
    locales: {
      en: {
        roleName: 'Cybersecurity Analyst',
        title: 'Cybersecurity Analyst Cover Letter Examples & AI | AI-Letter',
        description: 'Create a sharp Cybersecurity / SOC Analyst cover letter highlighting SIEM triage, vulnerability management, ISO 27001, and incident response.',
        h1: 'Cybersecurity & SOC Analyst Cover Letter Guide & AI Generator',
        lead: 'Demonstrate calm incident triage, proactive threat hunting, and compliance execution in clear business terms.',
        skillsPlaceholder: 'e.g. SIEM, Splunk, Microsoft Sentinel, Incident Response, ISO 27001, Vulnerability Management',
        jdPlaceholder: 'Paste the Cybersecurity, SOC Analyst, or InfoSec job description here...',
        ruleTitle: '3 Golden Rules for a Cybersecurity Cover Letter:',
        rules: [
          'Quantify risk reduction: mean time to detect/respond (MTTD/MTTR), false-positive noise cut, or critical CVEs remediated within SLA.',
          'List your hands-on defensive stack and standards: SIEM (Splunk, Sentinel), EDR, cloud security, OWASP, NIST, or ISO 27001.',
          'Show how you communicate security risks calmly to non-security engineers and leadership without slowing the business down.',
        ],
        exampleTitle: 'Example of a High-Converting Cybersecurity Opening:',
        exampleText: '"Effective security cuts risk without paralyzing engineering speed. Over 4 years as a Cybersecurity & SOC Analyst, I tuned Microsoft Sentinel correlation rules to slash false-positive alerts by 62% and cut incident containment time under 18 minutes."',
        fullExampleTitle: 'Full Cybersecurity Analyst Cover Letter Sample (Copy & Customize):',
        fullExampleLetter: `Dear Hiring Manager,

Strong security reduces real organizational risk without grinding engineering delivery to a halt. Over the past four years as a Cybersecurity and SOC Analyst, I have led threat detection, vulnerability management, and incident response across hybrid cloud environments — cutting alert fatigue by 62% while keeping mean time to containment under 18 minutes.

At NordPay Financial, our SOC team was overwhelmed by 1,400 daily low-signal alerts across endpoints and AWS workloads. I audited our correlation rules in Microsoft Sentinel, built automated SOAR enrichment playbooks for phishing and IAM anomalies, and partnered with DevOps to enforce critical CVE patching SLAs in CI/CD. False positives fell from 68% to 22%, and we achieved clean ISO 27001 surveillance audits two years running.

Your role combines hands-on SIEM investigation with proactive cloud posture hardening across Azure and Kubernetes — areas where my daily operational background translates directly into faster response.

I look forward to discussing how I can help protect your infrastructure and customer trust.

Best regards,
Jonas Lindner`,
      },
      uk: {
        roleName: 'Cybersecurity Analyst (Кібербезпека)',
        title: 'Супровідний лист Cybersecurity / SOC Analyst | AI-Letter',
        description: 'Створіть супровідний лист для спеціаліста з кібербезпеки або SOC-аналітика. SIEM, інцидент-менеджмент, ISO 27001 та зменшення вразливостей.',
        h1: 'Супровідний лист для Cybersecurity та SOC Analyst',
        lead: 'Покажіть реальний досвід реагування на інциденти, роботи з SIEM та захисту інфраструктури без зайвої теорії.',
        skillsPlaceholder: 'напр. SIEM, Splunk, Microsoft Sentinel, EDR, ISO 27001, OWASP, Incident Response',
        jdPlaceholder: 'Вставте опис вакансії Cybersecurity або SOC Analyst сюди...',
        ruleTitle: '3 головні правила для спеціаліста з кібербезпеки:',
        rules: [
          'Показуйте зниження ризиків у цифрах: скорочення MTTD/MTTR, зменшення хибних спрацювань (false positives) та закриття критичних CVE в SLA.',
          'Вказуйте конкретні інструменти й стандарти: SIEM (Splunk, Sentinel, QRadar), EDR, OWASP, NIST або ISO 27001.',
          'Підкресліть вміння конструктивно взаємодіяти з DevOps та розробниками, щоб безпека допомагала релізам, а не блокувала їх.',
        ],
        exampleTitle: 'Приклад сильного початку для Cybersecurity:',
        exampleText: '"Ефективна кібербезпека знижує ризики, не зупиняючи розробку. За 4 роки на позиції SOC та Cybersecurity Analyst я налаштував правила кореляції в Microsoft Sentinel, скоротивши хибні алерти на 62% та час локалізації інцидентів до 18 хвилин."',
        fullExampleTitle: 'Повний приклад листа для Cybersecurity Analyst:',
        fullExampleLetter: `Вітаю!

Надійна кібербезпека захищає бізнес від реальних загроз, не перетворюючи роботу розробників на суцільні блокпости. За чотири роки як Cybersecurity та SOC Analyst я відповідав за моніторинг, управління вразливостями та реагування на інциденти в гібридній хмарі, знизивши шум хибних алертів на 62% і довівши час локалізації інциденту до 18 хвилин.

У NordPay Financial команда SOC щодня отримувала понад 1,400 низькопріоритетних сповіщень із хмарних сервісів та кінцевих точок. Я переглянув правила кореляції в Microsoft Sentinel, налаштував автоматизовані плейбуки для перевірки фішингу й IAM-аномалій та разом із DevOps запровадив жорсткий SLA на патчінг критичних CVE у CI/CD. Частка хибних тривог впала з 68% до 22%, а компанія два роки поспіль без зауважень пройшла аудит ISO 27001.

Ваша вакансія поєднує розслідування інцидентів у SIEM із захистом хмарної інфраструктури — саме в цій площині я працюю щодня.

Буду радий обговорити, як можу підсилити безпеку вашої платформи.

З повагою,
Владислав Савенко`,
      },
      de: {
        roleName: 'IT-Sicherheitsanalyst (Cybersecurity)',
        title: 'Anschreiben Cybersecurity & IT-Sicherheit: Muster | AI-Letter',
        description: 'Erstellen Sie ein überzeugendes Anschreiben für Cybersecurity & SOC Analysten. SIEM, Incident Response, ISO 27001, Schwachstellenmanagement.',
        h1: 'Anschreiben für IT-Sicherheitsanalysten & SOC Analysts',
        lead: 'Belegen Sie schnelle Vorfallserkennung, strukturiertes Schwachstellenmanagement und sichere Cloud-Architektur.',
        skillsPlaceholder: 'z. B. SIEM, Microsoft Sentinel, Splunk, EDR, ISO 27001, NIS2, Incident Response',
        jdPlaceholder: 'Stellenanzeige für Cybersecurity / IT-Sicherheit hier einfügen...',
        ruleTitle: '3 Erfolgsregeln für Cybersecurity-Anschreiben:',
        rules: [
          'Nennen Sie konkrete Sicherheitskennzahlen: verkürzte MTTD/MTTR, weniger Fehlalarme (False Positives) oder termingerecht geschlossene CVEs.',
          'Führen Sie Ihre operativen Werkzeuge und Normen an: SIEM (Sentinel, Splunk), EDR, ISO 27001, BSI-Grundschutz oder NIS2.',
          'Zeigen Sie kooperative Kommunikation mit IT-Betrieb und Entwicklung statt reiner Verbotspolitik.',
        ],
        exampleTitle: 'Beispiel für einen starken Einstieg:',
        exampleText: '"Wirksame IT-Sicherheit senkt Risiken, ohne Produktteams auszubremsen. In vier Jahren als Cybersecurity Analyst habe ich SIEM-Regeln in Microsoft Sentinel so geschärft, dass Fehlalarme um 62 % sanken und Vorfälle in unter 18 Minuten eingegrenzt wurden."',
        fullExampleTitle: 'Vollständiges Muster-Anschreiben IT-Sicherheitsanalyst:',
        fullExampleLetter: `Sehr geehrte Damen und Herren,

moderne Informationssicherheit schützt geschäftskritische Systeme zuverlässig, ohne Entwicklungsprozesse unnötig zu blockieren. In den letzten vier Jahren als Cybersecurity und SOC Analyst verantwortete ich Threat Detection, Schwachstellenmanagement und Incident Response in hybriden Cloud-Umgebungen — bei 62 % weniger Fehlalarmen und einer Eindämmungszeit unter 18 Minuten.

Bei NordPay Financial sah sich unser SOC täglich mit rund 1.400 wenig aussagekräftigen Meldungen konfrontiert. Ich überarbeitete die Korrelationsregeln in Microsoft Sentinel, automatisierte Phishing- und IAM-Vorprüfungen via SOAR-Playbooks und etablierte gemeinsam mit DevOps verbindliche Patch-SLAs in der CI/CD-Pipeline. Der Anteil an False Positives sank von 68 % auf 22 %, und wir bestanden das ISO-27001-Audit zweimal in Folge ohne Abweichungen.

Ihre Position verbindet operative SIEM-Analyse mit präventiver Cloud-Absicherung und NIS2-Compliance — genau meine täglichen Schwerpunkte.

Gerne bespreche ich im Gespräch, wie ich Ihr Security-Team gezielt verstärken kann.

Mit freundlichen Grüßen
Jonas Lindner`,
      },
      it: {
        roleName: 'Analista Cybersecurity',
        title: 'Lettera di Presentazione Cybersecurity & SOC Analyst | AI-Letter',
        description: 'Scrivi una lettera di presentazione per Cybersecurity o SOC Analyst. SIEM, incident response, gestione vulnerabilità, ISO 27001 e NIS2.',
        h1: 'Lettera di Presentazione per Cybersecurity & SOC Analyst',
        lead: 'Dimostra prontezza operativa su monitoraggio SIEM, risposta agli incidenti e riduzione concreta dei rischi.',
        skillsPlaceholder: 'es. SIEM, Splunk, Microsoft Sentinel, EDR, ISO 27001, Vulnerability Management',
        jdPlaceholder: 'Incolla la job description per Cybersecurity o SOC Analyst qui...',
        ruleTitle: "3 regole d'oro per Cybersecurity Analyst:",
        rules: [
          'Esprimi la riduzione del rischio con metriche: MTTD/MTTR ridotti, calo dei falsi positivi o remediation puntuale delle CVE critiche.',
          'Indica chiaramente piattaforme e standard seguiti: SIEM (Splunk, Sentinel), EDR, OWASP, NIST, ISO 27001 o direttiva NIS2.',
          'Evidenzia come collabori in modo costruttivo con DevOps e sviluppatori per integrare la sicurezza senza bloccare i rilasci.',
        ],
        exampleTitle: 'Esempio di apertura efficace:',
        exampleText: '"Una sicurezza efficace riduce i rischi reali senza paralizzare il team tecnico. Negli ultimi 4 anni come Cybersecurity e SOC Analyst ho ottimizzato regole su Microsoft Sentinel riducendo i falsi positivi del 62% e portando il contenimento incidenti sotto i 18 minuti."',
        fullExampleTitle: 'Esempio Completo di Lettera per Cybersecurity Analyst:',
        fullExampleLetter: `Gentile Hiring Manager,

Proteggere asset digitali critici significa ridurre l’esposizione al rischio senza frenare la continuità operativa. Negli ultimi quattro anni come Cybersecurity e SOC Analyst ho gestito rilevamento minacce, gestione vulnerabilità e incident response in ambienti ibridi, tagliando i falsi positivi del 62% e mantenendo il tempo medio di contenimento sotto i 18 minuti.

In NordPay Financial il team SOC era sommerso da oltre 1.400 alert giornalieri a basso segnale. Ho rifinito le regole di correlazione su Microsoft Sentinel, creato playbook automatici per anomalie IAM e phishing e definito SLA condivisi con il team DevOps per la chiusura delle CVE critiche in CI/CD. I falsi allarmi sono scesi dal 68% al 22% e l’azienda ha superato senza rilievi due audit ISO 27001 consecutivi.

La vostra ricerca unisce analisi operativa su SIEM e rafforzamento della postura cloud: esattamente l’ambito in cui opero quotidianamente.

Resto a disposizione per un colloquio tecnico di approfondimento.

Cordiali saluti,
Simone Ferri`,
      },
    },
  },

  {
    slug: 'cover-letter-mobile-developer',
    path: '/cover-letter-mobile-developer',
    locales: {
      en: {
        roleName: 'Mobile Developer (iOS / Android)',
        title: 'Mobile Developer (iOS & Android) Cover Letter Examples | AI-Letter',
        description: 'Generate a Mobile Developer cover letter for Swift, Kotlin, React Native, or Flutter. Highlight crash-free sessions, app store ratings, and UX.',
        h1: 'Mobile Developer (iOS / Android) Cover Letter Guide & AI Generator',
        lead: 'Turn crash-free rates, app ratings, offline sync, and smooth animations into a high-impact developer application.',
        skillsPlaceholder: 'e.g. Swift, SwiftUI, Kotlin, Jetpack Compose, React Native, Flutter, REST API',
        jdPlaceholder: 'Paste the iOS, Android, React Native, or Flutter job description here...',
        ruleTitle: '3 Golden Rules for a Mobile Developer Cover Letter:',
        rules: [
          'Include hard mobile metrics: crash-free user rate (e.g. 99.8%), App Store / Google Play rating gains, cold-start time, or frame smoothness.',
          'Show awareness of mobile constraints: offline-first persistence, background sync, memory leaks, battery impact, and App Store review rules.',
          'Mention automated UI/unit testing and Fastlane / CI mobile release pipelines that keep weekly releases safe.',
        ],
        exampleTitle: 'Example of a High-Converting Mobile Dev Opening:',
        exampleText: '"Mobile users judge quality in the first 3 seconds of cold launch. Over 4 years building native iOS and cross-platform React Native apps, I lifted App Store ratings from 3.9 to 4.7 stars while maintaining a 99.85% crash-free session rate."',
        fullExampleTitle: 'Full Mobile Developer Cover Letter Sample (Copy & Customize):',
        fullExampleLetter: `Dear Hiring Manager,

Mobile users forgive almost nothing when an app stutters, drains battery, or loses data offline. Over the past four years as a Mobile Developer building with Swift, Kotlin, and React Native, I have shipped consumer apps serving 450,000+ monthly users with a 99.85% crash-free session rate and a 4.7-star App Store rating.

At FitPulse, our workout tracking app lost 18% of sessions in poor connectivity areas and took nearly 4 seconds on cold launch. I introduced an offline-first SQLite sync queue with conflict resolution, eliminated blocking initialization calls, and automated weekly beta builds via Fastlane. Cold start dropped to 1.1 seconds, offline sync errors fell by 94%, and user retention after 30 days improved by 14%.

Your roadmap highlights real-time Bluetooth device pairing alongside smooth native animations — two challenges I am eager to tackle directly with your mobile team.

I would welcome the chance to walk through my shipped apps and code architecture.

Best regards,
Lukas Berg`,
      },
      uk: {
        roleName: 'Mobile Developer (iOS / Android)',
        title: 'Супровідний лист Mobile Developer (iOS / Android) | AI-Letter',
        description: 'Напишіть супровідний лист для iOS, Android, React Native або Flutter розробника. Crash-free сесії, рейтинг у сторах та офлайн-архітектура.',
        h1: 'Супровідний лист для Mobile Developer (iOS / Android)',
        lead: 'Покажіть crash-free метрики, оптимізацію холодного старту, офлайн-режим та успішні релізи в App Store і Google Play.',
        skillsPlaceholder: 'напр. Swift, SwiftUI, Kotlin, Jetpack Compose, Flutter, React Native, Fastlane',
        jdPlaceholder: 'Вставте опис вакансії Mobile / iOS / Android Developer сюди...',
        ruleTitle: '3 головні правила для Mobile Developer:',
        rules: [
          'Наводьте мобільні метрики: відсоток crash-free сесій (99.8%+), ріст рейтингу в App Store / Google Play та скорочення часу запуску (cold start).',
          'Показуйте розуміння специфіки мобільної розробки: офлайн-кешування, робота з памʼяттю, батарея, push-сповіщення та вимоги модерації сторів.',
          'Згадуйте автотести та CI/CD для мобільних білдів (Fastlane, Firebase App Distribution) для стабільних релізів.',
        ],
        exampleTitle: 'Приклад сильного початку для Mobile Developer:',
        exampleText: '"Мобільні користувачі оцінюють продукт за перші 3 секунди запуску. За 4 роки розробки під iOS та React Native я підняв рейтинг застосунку в App Store з 3.9 до 4.7 зірки за стабільності 99.85% crash-free сесій."',
        fullExampleTitle: 'Повний приклад супровідного листа Mobile Developer:',
        fullExampleLetter: `Вітаю!

Користувачі миттєво видаляють мобільний застосунок, якщо він гальмує, втрачає дані в офлайні чи падає на старті. За останні чотири роки як Mobile Developer на Swift, Kotlin та React Native я випустив і розвивав застосунки з аудиторією понад 450,000 активних користувачів на місяць за рівня 99.85% crash-free сесій і рейтингу 4.7 в App Store.

У продукті FitPulse трекінг тренувань втрачав до 18% сесій через слабкий інтернет, а холодний старт тривав майже 4 секунди. Я реалізував offline-first чергу синхронізації на SQLite, переніс важку ініціалізацію з головного потоку та автоматизував випуск білдів через Fastlane. Час запуску скоротився до 1.1 секунди, втрати даних у офлайні впали на 94%, а 30-денне утримання користувачів зросло на 14%.

Ваша команда розвиває інтерактивні фічі з плавними нативними анімаціями та роботою з пристроями — саме такі задачі дають мені найбільше драйву.

Буду радий обговорити мої релізи та технічні підходи на співбесіді.

З повагою,
Денис Савчук`,
      },
      de: {
        roleName: 'Mobile-Entwickler (iOS / Android)',
        title: 'Anschreiben Mobile-Entwickler (iOS/Android) | AI-Letter',
        description: 'Erstellen Sie ein Anschreiben als Mobile-Entwickler für Swift, Kotlin, Flutter oder React Native. Crash-Free-Rate, App-Store-Rating & Performance.',
        h1: 'Anschreiben für Mobile-Entwickler (iOS / Android / Flutter)',
        lead: 'Überzeugen Sie mit hohen Crash-Free-Quoten, schnellen Startzeiten und stabilen Releases im App Store und Google Play.',
        skillsPlaceholder: 'z. B. Swift, SwiftUI, Kotlin, Jetpack Compose, Flutter, React Native, Fastlane',
        jdPlaceholder: 'Stellenanzeige für Mobile / iOS / Android Entwickler hier einfügen...',
        ruleTitle: '3 Erfolgsregeln für Mobile-Entwickler:',
        rules: [
          'Nennen Sie belastbare App-Kennzahlen: Crash-Free-Rate (z. B. 99,85 %), Store-Bewertung, Startzeit oder flüssige Frame-Raten.',
          'Belegen Sie Praxiswissen zu Offline-Datenhaltung, Speicher- und Akkuverbrauch sowie den Review-Richtlinien von Apple und Google.',
          'Erwähnen Sie automatisierte UI-Tests und Mobile-CI/CD-Pipelines mit Fastlane für verlässliche wöchentliche Releases.',
        ],
        exampleTitle: 'Beispiel für einen starken Einstieg:',
        exampleText: '"Mobile Nutzer entscheiden in den ersten drei Sekunden nach dem App-Start. In vier Jahren als Mobile-Entwickler für iOS und React Native habe ich unsere App-Store-Bewertung von 3,9 auf 4,7 Sterne gesteigert — bei 99,85 % absturzfreien Sitzungen."',
        fullExampleTitle: 'Vollständiges Muster-Anschreiben Mobile-Entwickler:',
        fullExampleLetter: `Sehr geehrte Damen und Herren,

mobile Nutzer verzeihen kaum Verzögerungen, Datenverlust im Funkloch oder Abstürze. In den letzten vier Jahren als Mobile-Entwickler mit Swift, Kotlin und React Native habe ich Consumer-Apps für über 450.000 monatliche Nutzer betreut — mit einer Crash-Free-Rate von 99,85 % und einem App-Store-Rating von 4,7 Sternen.

Bei FitPulse gingen 18 % der Trainingsaufzeichnungen bei schlechter Netzverbindung verloren, und der Kaltstart dauerte fast vier Sekunden. Ich implementierte eine Offline-First-Synchronisation auf SQLite-Basis, entfernte blockierende Initialisierungen vom Main-Thread und automatisierte Beta-Releases mit Fastlane. Die Startzeit sank auf 1,1 Sekunden, Sync-Fehler fielen um 94 % und die 30-Tage-Retention stieg um 14 %.

Ihre Roadmap verbindet flüssige native Animationen mit der Anbindung externer Hardware — genau die Themen, auf die ich mich spezialisiert habe.

Auf ein persönliches Gespräch mit Ihrem Mobile-Team freue ich mich sehr.

Mit freundlichen Grüßen
Lukas Berg`,
      },
      it: {
        roleName: 'Sviluppatore Mobile (iOS / Android)',
        title: 'Lettera di Presentazione Mobile Developer | AI-Letter',
        description: 'Crea una lettera di presentazione per Mobile Developer (Swift, Kotlin, Flutter, React Native). Sessioni crash-free, rating store e modalità offline.',
        h1: 'Lettera di Presentazione per Mobile Developer (iOS / Android)',
        lead: 'Metti in luce stabilità crash-free, fluidità delle interfacce, sincronizzazione offline e rilasci sugli store.',
        skillsPlaceholder: 'es. Swift, SwiftUI, Kotlin, Jetpack Compose, Flutter, React Native, Fastlane',
        jdPlaceholder: 'Incolla la job description per Mobile Developer qui...',
        ruleTitle: "3 regole d'oro per Mobile Developer:",
        rules: [
          'Inserisci metriche reali delle app: tasso di sessioni crash-free (99,8%+), punteggio su App Store / Play Store e tempo di avvio a freddo.',
          'Dimostra padronanza dei vincoli mobile: persistenza offline, consumi batteria, memoria e regole di review degli store.',
          'Cita test automatici e pipeline di rilascio mobile (Fastlane, CI/CD) che garantiscono aggiornamenti rapidi e sicuri.',
        ],
        exampleTitle: 'Esempio di apertura efficace:',
        exampleText: '"Gli utenti giudicano un’app nei primi tre secondi di avvio. In 4 anni come Mobile Developer tra iOS nativo e React Native ho portato il rating su App Store da 3,9 a 4,7 stelle mantenendo il 99,85% di sessioni senza crash."',
        fullExampleTitle: 'Esempio Completo di Lettera per Mobile Developer:',
        fullExampleLetter: `Gentile Hiring Manager,

Su mobile gli utenti abbandonano subito un’app che rallenta, consuma troppa batteria o perde i dati offline. Negli ultimi quattro anni come Mobile Developer con Swift, Kotlin e React Native ho sviluppato applicazioni per oltre 450.000 utenti mensili, raggiungendo il 99,85% di sessioni senza crash e una valutazione di 4,7 stelle.

In FitPulse il 18% delle sessioni si perdeva in aree con segnale scarso e il cold start superava i 4 secondi. Ho introdotto una coda di sincronizzazione offline-first basata su SQLite, snellito i processi bloccanti in avvio e automatizzato i rilasci beta tramite Fastlane. L’avvio è sceso a 1,1 secondi, gli errori di sync si sono ridotti del 94% e la retention a 30 giorni è cresciuta del 14%.

Il vostro progetto punta su interazioni native fluide e integrazione con dispositivi connessi: sfide tecniche che conosco bene e che affronto con entusiasmo.

Resto a disposizione per mostrarvi il mio lavoro sugli store in un colloquio.

Cordiali saluti,
Marco De Luca`,
      },
    },
  },

  {
    slug: 'cover-letter-data-scientist',
    path: '/cover-letter-data-scientist',
    locales: {
      en: {
        roleName: 'Data Scientist & ML Engineer',
        title: 'Data Scientist & ML Cover Letter Generator | AI-Letter',
        description: 'Write a high-impact Data Scientist or ML Engineer cover letter. Showcase Python, PyTorch, XGBoost, A/B experimentation, and production model ROI.',
        h1: 'Data Scientist & ML Engineer Cover Letter Guide & AI Generator',
        lead: 'Prove your models ship to production and move business KPIs — beyond Jupyter notebooks.',
        skillsPlaceholder: 'e.g. Python, PyTorch, scikit-learn, XGBoost, SQL, MLflow, A/B Testing',
        jdPlaceholder: 'Paste the Data Scientist or ML Engineer job description here...',
        ruleTitle: '3 Golden Rules for a Data Scientist Cover Letter:',
        rules: [
          'Connect model accuracy directly to commercial outcomes: churn prevented, incremental revenue from recommendations, or fraud losses blocked.',
          'Show production ML literacy: feature stores, drift monitoring, latency constraints, and reproducible pipelines (MLflow, Docker, Airflow).',
          'Emphasize statistical rigor: online A/B test design, uplift modeling, and explaining trade-offs clearly to business leaders.',
        ],
        exampleTitle: 'Example of a High-Converting Data Scientist Opening:',
        exampleText: '"A model with 0.94 AUC delivers zero value sitting inside a notebook. Over 4 years as a Data Scientist, I deployed churn and dynamic pricing models in Python and XGBoost that generated €620k in incremental annual retention."',
        fullExampleTitle: 'Full Data Scientist Cover Letter Sample (Copy & Customize):',
        fullExampleLetter: `Dear Hiring Manager,

A machine learning model only creates business value once it runs reliably in production and holds up in live A/B tests. Over the past four years as a Data Scientist, I have built and deployed predictive models in Python, SQL, and XGBoost — driving €620,000 in retained annual recurring revenue through actionable scoring pipelines.

At StreamBox, marketing ran uniform win-back discounts that eroded margin without isolating true churn risk. I engineered behavior-based features in BigQuery, trained an uplift-calibrated gradient boosting model tracked with MLflow, and deployed batch/API inference inside Docker. In a controlled 8-week online A/B test, targeted retention offers lifted net retained margin by 17% while cutting promotional spend by 29%.

Your team is scaling personalization from offline experiments into real-time inference — the exact bridge between statistical experimentation and production ML engineering where I focus.

I would welcome the chance to discuss how my modeling experience fits your roadmap.

Best regards,
Nadia Koval`,
      },
      uk: {
        roleName: 'Data Scientist / ML Engineer',
        title: 'Супровідний лист Data Scientist & ML Engineer | AI-Letter',
        description: 'Напишіть супровідний лист для Data Scientist або ML-інженера. Python, PyTorch, XGBoost, A/B-тести та виведення моделей у продакшн із бізнес-ROI.',
        h1: 'Супровідний лист для Data Scientist та ML Engineer',
        lead: 'Покажіть, що ваші моделі виходять за межі Jupyter-ноутбуків у продакшн і дають вимірюваний бізнес-ефект.',
        skillsPlaceholder: 'напр. Python, PyTorch, XGBoost, SQL, BigQuery, MLflow, A/B-тестування',
        jdPlaceholder: 'Вставте опис вакансії Data Scientist або ML Engineer сюди...',
        ruleTitle: '3 головні правила для Data Scientist / ML:',
        rules: [
          'Переводьте метрики моделей (AUC, F1, RMSE) у мову бізнесу: зменшений відтік клієнтів, додатковий дохід або заблокований фрод.',
          'Підкреслюйте продакшн-досвід: моніторинг дрифту даних, версіонування через MLflow, контейнеризація та оптимізація latency.',
          'Покажіть статистичну строгість: правильний дизайн онлайн A/B-тестів, uplift-моделювання та зрозуміла візуалізація висновків.',
        ],
        exampleTitle: 'Приклад сильного початку для Data Scientist:',
        exampleText: '"Модель із високим AUC не приносить користі, доки залишається лише в ноутбуці. За 4 роки як Data Scientist я вивів у продакшн моделі відтоку та динамічного ціноутворення на Python і XGBoost, зберігши компанії €620 тис. річного доходу."',
        fullExampleTitle: 'Повний приклад супровідного листа Data Scientist:',
        fullExampleLetter: `Вітаю!

ML-модель створює цінність для компанії лише тоді, коли працює в продакшні й підтверджує ефект у реальному A/B-тесті. За останні чотири роки як Data Scientist я розробляв і виводив у продакшн предиктивні моделі на Python, SQL та XGBoost, принісши €620,000 додаткового збереженого виторгу на рік.

У StreamBox маркетинг запускав однакові знижки для всіх користувачів, що знижувало маржинальність. Я побудував поведінкові фічі в BigQuery, натренував uplift-модель із трекінгом у MLflow та розгорнув інференс у Docker. За результатами 8-тижневого онлайн A/B-тесту таргетовані пропозиції підвищили чистий збережений дохід на 17% і водночас скоротили бюджет на промо на 29%.

Зараз ваша команда масштабує персоналізацію з офлайн-експериментів у продакшн-інференс — саме на цьому стику статистики та інженерії я приношу найбільше користі.

Буду радий обговорити наші спільні задачі на співбесіді.

З повагою,
Юрій Тимошенко`,
      },
      de: {
        roleName: 'Data Scientist & ML-Ingenieur',
        title: 'Anschreiben Data Scientist & ML Engineer: Muster | AI-Letter',
        description: 'Erstellen Sie ein präzises Anschreiben für Data Scientists & Machine Learning Engineers. Python, PyTorch, XGBoost, A/B-Tests & produktives ML.',
        h1: 'Anschreiben für Data Scientists & Machine Learning Engineers',
        lead: 'Zeigen Sie, wie Ihre Modelle den Weg aus dem Notebook in den Produktivbetrieb schaffen und echte KPIs bewegen.',
        skillsPlaceholder: 'z. B. Python, PyTorch, XGBoost, SQL, BigQuery, MLflow, A/B-Testing',
        jdPlaceholder: 'Stellenanzeige für Data Scientist oder ML Engineer hier einfügen...',
        ruleTitle: '3 Erfolgsregeln für Data Science & ML:',
        rules: [
          'Übersetzen Sie Modellmetriken (AUC, F1, RMSE) in wirtschaftliche Wirkung: reduzierter Churn, Mehrumsatz oder verhinderte Betrugsfälle.',
          'Belegen Sie Produktivreife durch Feature-Pipelines, Modell-Monitoring, MLflow, Docker und saubere Inferenz-Latenzen.',
          'Zeigen Sie methodische Sauberkeit bei Online-A/B-Tests, Uplift-Modellierung und verständlicher Ergebnisaufbereitung für Entscheider.',
        ],
        exampleTitle: 'Beispiel für einen starken Einstieg:',
        exampleText: '"Ein Modell mit hohem AUC stiftet im Jupyter-Notebook noch keinen Nutzen. In vier Jahren als Data Scientist habe ich Churn- und Pricing-Modelle in Python und XGBoost produktiv eingesetzt und 620.000 € jährlichen Bestandsumsatz gesichert."',
        fullExampleTitle: 'Vollständiges Muster-Anschreiben Data Scientist:',
        fullExampleLetter: `Sehr geehrte Damen und Herren,

ein Machine-Learning-Modell schafft erst dann geschäftlichen Mehrwert, wenn es stabil in Produktion läuft und sich im Live-A/B-Test bewährt. In den letzten vier Jahren als Data Scientist habe ich Vorhersagemodelle in Python, SQL und XGBoost bis zum Produktiveinsatz begleitet und dadurch 620.000 € an wiederkehrendem Jahresumsatz gesichert.

Bei StreamBox vergab das Marketing pauschale Rückgewinnungsrabatte ohne echte Abwanderungsprognose. Ich entwickelte Verhaltensmerkmale in BigQuery, trainierte ein Uplift-kalibriertes Gradient-Boosting-Modell mit MLflow-Tracking und integrierte die Inferenz über Docker. In einem achtwöchigen Online-A/B-Test steigerte der gezielte Einsatz den Netto-Deckungsbeitrag um 17 % bei gleichzeitig 29 % geringeren Rabattkosten.

Ihr Team überführt derzeit Personalisierungsansätze von Prototypen in Echtzeit-Systeme — genau diese Brücke zwischen Statistik und verlässlichem ML-Engineering reizt mich besonders.

Über die Einladung zu einem Fachgespräch freue ich mich sehr.

Mit freundlichen Grüßen
Nadia Koval`,
      },
      it: {
        roleName: 'Data Scientist & ML Engineer',
        title: 'Lettera di Presentazione Data Scientist & ML | AI-Letter',
        description: 'Scrivi una lettera di presentazione per Data Scientist o ML Engineer. Python, PyTorch, XGBoost, test A/B e modelli portati in produzione con ROI chiaro.',
        h1: 'Lettera di Presentazione per Data Scientist & ML Engineer',
        lead: 'Dimostra che i tuoi modelli superano la fase di notebook e generano valore misurabile in produzione.',
        skillsPlaceholder: 'es. Python, PyTorch, XGBoost, SQL, BigQuery, MLflow, A/B Testing',
        jdPlaceholder: 'Incolla la job description per Data Scientist o ML Engineer qui...',
        ruleTitle: "3 regole d'oro per Data Scientist & ML Engineer:",
        rules: [
          'Traduci l’accuratezza del modello in impatto aziendale: churn evitato, margine aggiuntivo o frodi bloccate in tempo reale.',
          'Dimostra esperienza di MLOps e produzione: MLflow, monitoraggio data drift, container Docker e tempi di inferenza controllati.',
          'Evidenzia rigore sperimentale su A/B test online e capacità di spiegare i trade-off statistici al management.',
        ],
        exampleTitle: 'Esempio di apertura efficace:',
        exampleText: '"Un modello con ottimo AUC non genera valore finché resta chiuso in un notebook. Negli ultimi 4 anni come Data Scientist ho portato in produzione modelli Python e XGBoost per churn e pricing, proteggendo 620.000 € di ricavi annui."',
        fullExampleTitle: 'Esempio Completo di Lettera per Data Scientist:',
        fullExampleLetter: `Gentile Hiring Manager,

Un modello predittivo crea valore reale solo quando funziona in modo affidabile in produzione e supera la verifica di un A/B test sul campo. Negli ultimi quattro anni come Data Scientist ho sviluppato e rilasciato modelli in Python, SQL e XGBoost generando 620.000 € di ricavi ricorrenti preservati su base annua.

In StreamBox le campagne di retention offrivano sconti indistinti che erodevano il margine. Ho costruito feature comportamentali in BigQuery, addestrato un modello uplift tracciato su MLflow e distribuito l’inferenza in Docker. Un A/B test controllato di otto settimane ha dimostrato un incremento del 17% sul margine netto trattenuto, riducendo del 29% la spesa promozionale.

La vostra evoluzione verso sistemi di raccomandazione in tempo reale unisce rigore statistico e ingegneria di produzione: esattamente il terreno su cui lavoro meglio.

Resto a disposizione per un colloquio tecnico conoscitivo.

Cordiali saluti,
Alessandro Galli`,
      },
    },
  },

  {
    slug: 'cover-letter-scrum-master',
    path: '/cover-letter-scrum-master',
    locales: {
      en: {
        roleName: 'Scrum Master & Agile Coach',
        title: 'Scrum Master & Agile Coach Cover Letter Examples | AI-Letter',
        description: 'Write a standout Scrum Master or Agile Coach cover letter. Highlight Servant Leadership, Sprint Velocity, Jira, retrospectives, and blocker removal.',
        h1: 'Scrum Master & Agile Coach Cover Letter Guide & AI Generator',
        lead: 'Show how your facilitation removes cross-team blockers, stabilizes sprint predictability, and builds autonomous teams.',
        skillsPlaceholder: 'e.g. Scrum, Kanban, Servant Leadership, Jira, Facilitation, PDCA Retrospectives, Team Coaching',
        jdPlaceholder: 'Paste the Scrum Master or Agile Coach job description here...',
        ruleTitle: '3 Golden Rules for a Scrum Master Cover Letter:',
        rules: [
          'Prove Agile impact with flow metrics: sprint predictability gains, cycle-time reduction, fewer carry-over tickets, or healthier team eNPS.',
          'Frame yourself clearly as a servant leader and facilitator — not a Jira admin — who coaches squads through Forming and Storming stages.',
          'Mention crisp ceremonies: 15-minute Daily Scrums for rhythm, splitting oversized stories, and PDCA actions after retrospectives.',
        ],
        exampleTitle: 'Example of a High-Converting Scrum Master Opening:',
        exampleText: '"Agile ceremonies fail when they turn into status theater. Over 5 years as a Scrum Master supporting 4 engineering squads, I reshaped sprint refinement and PDCA retrospectives to cut story cycle time by 34% and lift sprint predictability from 62% to 91%."',
        fullExampleTitle: 'Full Scrum Master Cover Letter Sample (Copy & Customize):',
        fullExampleLetter: `Dear Hiring Manager,

Scrum frameworks only deliver value when teams experience less friction, clearer goals, and genuine psychological safety. Over the past five years as a Scrum Master and Agile Coach, I have supported distributed product and engineering squads, lifting sprint goal predictability from 62% to 91% while cutting average ticket cycle time by 34%.

At CloudOps EU, two newly formed squads struggled with constant mid-sprint scope changes and 45-minute Daily calls that drained focus. Acting as a servant leader, I partnered with Product Owners to slice backlog stories under 12 hours of effort, protected a tight 15-minute Daily Scrum rhythm, and anchored every retrospective in one measurable PDCA experiment. Within three sprints, unplanned carry-over dropped by half and engineering satisfaction scores rose sharply.

Your current transition from project-based handoffs to autonomous stream-aligned squads is exactly where structured coaching through the team Forming and Storming phases delivers lasting momentum.

I would enjoy discussing how I can support your teams and delivery leaders.

Best regards,
Katrin Schulz`,
      },
      uk: {
        roleName: 'Scrum Master / Agile Coach',
        title: 'Супровідний лист Scrum Master / Agile Coach | AI-Letter',
        description: 'Створіть супровідний лист для Scrum Master або Agile Coach. Servant Leadership, передбачуваність спринтів, ретроспективи PDCA та усунення блокерів.',
        h1: 'Супровідний лист для Scrum Master та Agile Coach',
        lead: 'Покажіть, як ви знімаєте блокери команд, скорочуєте cycle time і налагоджуєте стабільний ритм спринтів.',
        skillsPlaceholder: 'напр. Scrum, Kanban, Servant Leadership, Jira, Фасилітація, PDCA, Ретроспективи',
        jdPlaceholder: 'Вставте опис вакансії Scrum Master або Agile Coach сюди...',
        ruleTitle: '3 золоті правила для Scrum Master:',
        rules: [
          'Підтверджуйте роботу метриками потоку: передбачуваність досягнення Sprint Goal, скорочення cycle time та зменшення перенесених задач.',
          'Позиціонуйте себе як Servant Leader і коуча, який допомагає команді пройти етапи Forming/Storming до високої автономності, а не просто «адміна Jira».',
          'Підкресліть дисципліну церемоній: 15-хвилинний Daily Scrum для ритму, декомпозиція великих задач та конкретні експерименти PDCA після ретро.',
        ],
        exampleTitle: 'Приклад сильного початку для Scrum Master:',
        exampleText: '"Agile-церемонії втрачають сенс, коли перетворюються на формальні звіти. За 5 років на позиції Scrum Master у 4 продуктових командах я перебудував refinement і PDCA-ретроспективи, скоротивши cycle time на 34% та піднявши виконання цілей спринта з 62% до 91%."',
        fullExampleTitle: 'Повний приклад супровідного листа Scrum Master:',
        fullExampleLetter: `Вітаю!

Scrum працює лише тоді, коли команда відчуває менше тертя, прозорі цілі та довіру всередині. Протягом пʼяти років як Scrum Master та Agile Coach я супроводжував розподілені команди розробки, піднявши передбачуваність виконання Sprint Goal з 62% до 91% та скоротивши середній cycle time задач на 34%.

У CloudOps EU дві нові команди постійно стикалися з неконтрольованим додаванням задач посеред спринта і затягнутими 45-хвилинними дейлі. Як Servant Leader, я налагодив із Product Owner нарізку історій на дрібні задачі до 12 годин, повернув чіткий 15-хвилинний таймбокс для Daily Scrum і впровадив фіксацію одного конкретного PDCA-покращення після кожної ретроспективи. За три спринти кількість перенесених тікетів зменшилась удвічі, а атмосфера в командах стала помітно здоровішою.

Ваш перехід до автономних продуктових команд — саме той етап, де грамотна фасилітація фаз становлення команди дає найбільший результат.

Буду рада обговорити ваші процеси та командну динаміку на співбесіді.

З повагою,
Тетяна Мороз`,
      },
      de: {
        roleName: 'Scrum Master & Agile Coach',
        title: 'Anschreiben Scrum Master & Agile Coach: Muster | AI-Letter',
        description: 'Erstellen Sie ein starkes Anschreiben als Scrum Master oder Agile Coach. Servant Leadership, Sprint-Vorhersagbarkeit, Retrospektiven & Flow.',
        h1: 'Anschreiben für Scrum Master & Agile Coaches',
        lead: 'Zeigen Sie, wie Sie Blockaden auflösen, die Vorhersagbarkeit im Sprint steigern und Teams in echte Eigenverantwortung führen.',
        skillsPlaceholder: 'z. B. Scrum, Kanban, Servant Leadership, Jira, Moderation, PDCA-Retrospektiven',
        jdPlaceholder: 'Stellenanzeige für Scrum Master oder Agile Coach hier einfügen...',
        ruleTitle: '3 Erfolgsregeln für Scrum Master:',
        rules: [
          'Belegen Sie wirksame Begleitung mit Flow-Metriken: stabilere Sprint-Ziele, kürzere Durchlaufzeiten (Cycle Time) und weniger Überhang.',
          'Positionieren Sie sich als Servant Leader und Team-Coach — nicht als reiner Ticket-Verwalter — über alle Phasen der Teamentwicklung hinweg.',
          'Nennen Sie praxisnahe Rituale: fokussierte 15-Minuten-Dailys, handliche Aufgabengrößen und verbindliche PDCA-Maßnahmen aus Retrospektiven.',
        ],
        exampleTitle: 'Beispiel für einen starken Einstieg:',
        exampleText: '"Agile Meetings scheitern, sobald sie zum reinen Statusbericht verkommen. In fünf Jahren als Scrum Master für vier Produktteams habe ich Refinements und PDCA-Retrospektiven so geschärft, dass die Durchlaufzeit um 34 % sank und die Sprint-Vorhersagbarkeit auf 91 % stieg."',
        fullExampleTitle: 'Vollständiges Muster-Anschreiben Scrum Master:',
        fullExampleLetter: `Sehr geehrte Damen und Herren,

agile Methoden entfalten ihren Nutzen erst dann, wenn Teams spürbar weniger Reibung erleben und auf Basis von Vertrauen zusammenarbeiten. In den letzten fünf Jahren als Scrum Master und Agile Coach habe ich verteilte Entwicklungsteams begleitet, die Sprint-Vorhersagbarkeit von 62 % auf 91 % gesteigert und die durchschnittliche Durchlaufzeit um 34 % gesenkt.

Bei CloudOps EU litten zwei neu gebildete Squads unter häufigen Zieländerungen im laufenden Sprint sowie ermüdenden 45-Minuten-Dailys. Als Servant Leader unterstützte ich den Product Owner beim sauberen Schneiden kleiner Arbeitspakete unter zwölf Stunden, etablierte konsequent einen 15-Minuten-Rhythmus im Daily Scrum und verankerte pro Retrospektive ein klares PDCA-Experiment. Innerhalb von drei Sprints halbierte sich der Ticket-Überhang spürbar.

Ihr aktueller Wandel hin zu eigenständigen, wertstromorientierten Teams passt exakt zu meiner Erfahrung in der Begleitung von Forming- und Storming-Phasen.

Auf ein persönliches Gespräch freue ich mich sehr.

Mit freundlichen Grüßen
Katrin Schulz`,
      },
      it: {
        roleName: 'Scrum Master & Agile Coach',
        title: 'Lettera di Presentazione Scrum Master & Agile Coach | AI-Letter',
        description: 'Scrivi una lettera di presentazione per Scrum Master o Agile Coach. Servant Leadership, prevedibilità sprint, retrospettive PDCA e rimozione blocchi.',
        h1: 'Lettera di Presentazione per Scrum Master & Agile Coach',
        lead: 'Mostra come rimuovi i blocchi operativi, stabilizzi la cadenza degli sprint e fai crescere team autonomi.',
        skillsPlaceholder: 'es. Scrum, Kanban, Servant Leadership, Jira, Facilitazione, Retrospettive PDCA',
        jdPlaceholder: 'Incolla la job description per Scrum Master o Agile Coach qui...',
        ruleTitle: "3 regole d'oro per Scrum Master & Agile Coach:",
        rules: [
          'Dimostra l’impatto Agile con metriche di flusso: prevedibilità degli obiettivi di sprint, riduzione del cycle time e meno task trascinati.',
          'Presentati come Servant Leader e facilitatore — non come semplice amministratore di Jira — capace di guidare il team tra Forming e Performing.',
          'Richiama pratiche concrete: Daily Scrum snelli da 15 minuti, suddivisione delle storie complesse e azioni PDCA misurabili dopo le retro.',
        ],
        exampleTitle: 'Esempio di apertura efficace:',
        exampleText: '"Le cerimonie Agile perdono valore quando diventano semplici report di avanzamento. Negli ultimi 5 anni come Scrum Master per 4 squad ho ridisegnato refinement e retrospettive PDCA, riducendo il cycle time del 34% e portando la prevedibilità degli sprint al 91%."',
        fullExampleTitle: 'Esempio Completo di Lettera per Scrum Master:',
        fullExampleLetter: `Gentile Hiring Manager,

Le pratiche Agile funzionano davvero quando riducono gli attriti quotidiani e danno al team obiettivi chiari e sicurezza psicologica. Negli ultimi cinque anni come Scrum Master e Agile Coach ho affiancato squad distribuite portando la prevedibilità dello Sprint Goal dal 62% al 91% e riducendo il cycle time medio del 34%.

In CloudOps EU due nuovi team soffrivano continui cambi di priorità a sprint iniziato e Daily da 45 minuti poco efficaci. Con approccio da Servant Leader ho lavorato con i Product Owner per scomporre le storie in attività sotto le 12 ore, ripristinato un ritmo rigoroso di 15 minuti per il Daily Scrum e collegato ogni retrospettiva a un esperimento PDCA concreto. In tre sprint i task non completati si sono dimezzati.

La vostra transizione verso team autonomi allineati al prodotto è il contesto ideale in cui facilitazione ed empatia producono risultati duraturi.

Resto a disposizione per un colloquio conoscitivo.

Cordiali saluti,
Elena Marchetti`,
      },
    },
  },
];
