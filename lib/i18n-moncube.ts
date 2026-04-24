export const moncubePageTranslations = {
  id: {
    hero: {
      eyebrow: "Platform Monitoring & Analisis Berbasis AI",
      title: "Moncube",
      summary:
        "Platform monitoring & analisis berbasis AI untuk infrastruktur kelistrikan — monitoring real-time, analitik prediktif, dan manajemen pemeliharaan cerdas.",
      intro:
        "Moncube menghubungkan sensor IoT di switchgear, cubicle, dan trafo ke analitik berbasis AI — memberi operator visibilitas penuh, insight prediktif, dan alur kerja pemeliharaan yang dapat ditindaklanjuti dalam satu dashboard.",
      tags: ["AI/ML", "IoT", "Industrial", "Kubernetes"],
      ctaPrimary: "Diskusikan Kebutuhan",
      ctaSecondary: "Lihat Semua Produk",
    },
    overviewCards: [
      {
        title: "Monitoring IoT Real-Time",
        description:
          "Pemantauan berkelanjutan aset kelistrikan melalui sensor IoT — temperatur, partial discharge, arus, tegangan, dan lainnya.",
        icon: "📡",
      },
      {
        title: "Analitik Berbasis AI",
        description:
          "Model machine learning menghitung Health, Criticality, dan Risk Index untuk mengklasifikasikan kondisi peralatan dan memprediksi kegagalan lebih dini.",
        icon: "🧠",
      },
      {
        title: "Pemeliharaan Prediktif",
        description:
          "Berpindah dari reaktif ke proaktif — ticketing otomatis, operasi lapangan berbasis mobile, dan workflow penyelesaian berbasis SLA.",
        icon: "🔧",
      },
      {
        title: "Intelijen Bisnis",
        description:
          "Ubah data operasional menjadi perhitungan cost avoidance, laporan risiko, dan dokumen justifikasi investasi.",
        icon: "📈",
      },
    ],
    sensorToInsight: {
      eyebrow: "Data Pipeline",
      title: "Dari Sensor ke Insight",
      description:
        "Data mentah dari 9 tipe sensor dikumpulkan, diproses AI, lalu ditransformasikan menjadi dashboard real-time dan alert yang dapat ditindaklanjuti.",
    },
    dashboardViews: {
      eyebrow: "Tampilan Monitoring",
      title: "Lihat Semua, Tanpa Terlewat",
      description:
        "Empat tampilan khusus — dirancang untuk peran operator, lingkungan, dan kecepatan keputusan yang berbeda.",
      items: [
        {
          title: "Dashboard Interaktif",
          description:
            "Status real-time per lokasi dengan severity berwarna, grafik tren per parameter, dan klasifikasi kondisi perangkat. Operator dapat melihat health index sekilas dan drill down detail dengan cepat.",
          icon: "📊",
        },
        {
          title: "Monitoring Wall Control Room",
          description:
            "Mode layar besar untuk control room/NOC. Data auto-refresh, rotasi lokasi otomatis, dan alarm kritikal ditonjolkan secara visual.",
          icon: "🖥️",
        },
        {
          title: "Tampilan Peta",
          description:
            "Overlay status pada peta — dari ringkasan nasional hingga cubicle. Setiap titik membawa health data dan state alarm secara live.",
          icon: "🗺️",
        },
        {
          title: "Akses Mobile Lapangan",
          description:
            "Monitoring ringkas saat di lapangan — engineer menerima notifikasi alarm kritikal, melihat status cubicle, dan mengelola tiket dari perangkat mobile.",
          icon: "📱",
        },
      ],
    },
    aiEngine: {
      eyebrow: "Mesin Intelijen",
      title: "Klasifikasi Otomatis & Rekomendasi AI",
      description:
        "Model ML menghitung Health Index, Criticality Index, dan Risk Index untuk setiap cubicle — mengklasifikasikan kondisi peralatan secara real time. AI menganalisis tren degradasi dan pola historis untuk menghasilkan rekomendasi pemeliharaan prioritas.",
    },
    maintenance: {
      eyebrow: "Operasional",
      title: "Alur Pemeliharaan Ringkas",
      description:
        "Dari alarm hingga selesai — alur kerja lengkap yang menghubungkan engineer lapangan dengan intelijen real-time.",
      items: [
        {
          title: "Ticketing Pemeliharaan",
          description:
            "Tiket dibuat otomatis dari alarm atau manual oleh engineer. Pelacakan lifecycle lengkap dengan penerapan SLA.",
          bullets: [
            "Tenant, lokasi, device, parameter, prioritas, SLA",
            "Bisa dibuka kembali jika anomali berulang",
            "Riwayat untuk evaluasi performa",
          ],
          icon: "🎫",
        },
        {
          title: "Aplikasi Mobile",
          description:
            "Engineer menerima notifikasi real-time, klaim tiket, unggah dokumentasi, dan update status saat di lapangan.",
          bullets: [
            "Monitoring ringkas per Region / Unit / Cubicle",
            "Upload foto & catatan lapangan",
            "Push notification alarm kritikal",
          ],
          icon: "📱",
        },
        {
          title: "Alarm & Pencatatan",
          description:
            "Setiap alarm diberi timestamp dan disimpan lengkap dengan status sebelum/sesudah. Pencarian berdasarkan lokasi, tanggal, atau tipe anomali.",
          bullets: [
            "Pelacakan trigger berbasis parameter",
            "Riwayat transisi status",
            "Audit trail bisa diekspor",
          ],
          icon: "🔔",
        },
      ],
    },
    businessIntel: {
      eyebrow: "Intelijen Bisnis",
      title: "Dari Data ke Keputusan",
      description:
        "Ubah telemetri sensor dan histori pemeliharaan menjadi model finansial, scorecard risiko, dan proposal investasi siap eksekutif — otomatis.",
      items: [
        {
          title: "Kalkulator Risiko & Biaya",
          description:
            "Kuantifikasi risiko operasional dari tren alarm dan kurva degradasi. Bandingkan skenario repair vs replace dengan model biaya berbasis data.",
          bullets: [
            "Risk scoring gabungan dari frekuensi alarm & degradasi",
            "Perbandingan: biaya maintenance vs replacement",
            "Dampak downtime dan kerugian operasional",
            "Dokumen justifikasi investasi dibuat otomatis",
          ],
          icon: "💰",
        },
        {
          title: "Laporan Eksekutif Otomatis",
          description:
            "Brief mingguan dan bulanan terjadwal — merangkum alarm, tren health, dan dampak finansial menjadi format siap presentasi.",
          bullets: [
            "Weekly: ringkasan alarm, tiket terbuka, aset menurun",
            "Monthly: tren HI/RI, analisis downtime, trajectory biaya",
            "Skor efektivitas maintenance & perbandingan benchmark",
            "Rekomendasi CAPEX strategis dengan data pendukung",
          ],
          icon: "📄",
        },
      ],
    },
    scada: {
      eyebrow: "Integrasi SCADA",
      title: "Jembatani Legacy & Modern",
      description:
        "Moncube mengekspos data hasil olahan ke sistem SCADA melalui Modbus TCP — control room menarik insight AI secara real time.",
      items: [
        {
          title: "Modbus TCP Server",
          description:
            "Moncube bertindak sebagai Modbus TCP server — sistem SCADA menarik data olahan dengan operasi read standar pada port 502.",
          icon: "🔌",
        },
        {
          title: "Register Siap SCADA",
          description:
            "Health index, state alarm, dan pembacaan sensor dipetakan ke register Modbus — plug-and-play untuk SCADA/HMI apa pun.",
          icon: "📋",
        },
        {
          title: "Bridge Legacy & Modern",
          description:
            "Infrastruktur SCADA lama mendapatkan insight AI dan analitik prediktif tanpa mengganti hardware atau sistem kontrol.",
          icon: "🔗",
        },
      ],
    },
    platform: {
      eyebrow: "Platform",
      title: "Dibangun untuk Skala",
      description:
        "Isolasi multi-tenant, keamanan berbasis peran, dan desain responsif di semua perangkat.",
      items: [
        {
          title: "Multi-Tenancy",
          description: "Melayani banyak unit bisnis dari satu sistem terpusat.",
          bullets: [
            "Isolasi data, user, alarm, dan dashboard",
            "Pengelompokan lokasi: region → unit → cubicle",
            "Rule & konfigurasi alarm per tenant",
          ],
          icon: "🏢",
        },
        {
          title: "Keamanan & Akses",
          description: "Kontrol akses berbasis peran untuk setiap tipe pengguna.",
          bullets: [
            "Role: Admin, Engineer, Viewer",
            "Isolasi data berbasis tenant",
            "Monitoring saja — tanpa kontrol perangkat",
          ],
          icon: "🔒",
        },
        {
          title: "Web Responsif & Mobile",
          description: "Akses dari desktop, tablet, atau mobile dengan UX optimal.",
          bullets: [
            "Antarmuka monitoring yang ringan",
            "Load cepat & update real-time",
            "Aplikasi mobile dengan push notification",
          ],
          icon: "📲",
        },
      ],
    },
    cta: {
      eyebrow: "Tingkatkan Operasi",
      title: "Siap memodernisasi manajemen aset kelistrikan?",
      description:
        "Dengan Moncube, Anda bisa membangun manajemen aset kelistrikan yang proaktif, berbasis data, dan siap berkembang mengikuti kebutuhan industri.",
      primary: "Diskusikan Kebutuhan",
      secondary: "Email Kami",
    },
  },
  en: {
    hero: {
      eyebrow: "AI-Powered Monitoring & Analysis Platform",
      title: "Moncube",
      summary:
        "AI-powered monitoring & analysis platform for electrical infrastructure — real-time monitoring, predictive analytics, and intelligent maintenance management.",
      intro:
        "Moncube is an end-to-end platform that connects IoT sensors on switchgears, cubicles, and transformers to AI-driven analytics — giving operators full visibility, predictive insights, and actionable maintenance workflows from a single dashboard.",
      tags: ["AI/ML", "IoT", "Industrial", "Kubernetes"],
      ctaPrimary: "Discuss Your Project",
      ctaSecondary: "View All Products",
    },
    overviewCards: [
      {
        title: "Real-Time IoT Monitoring",
        description:
          "Continuous surveillance of electrical infrastructure through IoT sensors — temperature, partial discharge, current, voltage, and more.",
        icon: "📡",
      },
      {
        title: "AI-Powered Analytics",
        description:
          "Machine learning models calculate Health, Criticality, and Risk indexes to classify equipment condition and predict failures before they happen.",
        icon: "🧠",
      },
      {
        title: "Predictive Maintenance",
        description:
          "Shift from reactive to proactive maintenance — automated ticketing, mobile field operations, and SLA-driven resolution workflows.",
        icon: "🔧",
      },
      {
        title: "Business Intelligence",
        description:
          "Transform operational data into cost avoidance calculations, risk reports, and investment justification documentation.",
        icon: "📈",
      },
    ],
    sensorToInsight: {
      eyebrow: "Data Pipeline",
      title: "From Sensor to Insight",
      description:
        "Raw data from 9 sensor types is aggregated, processed by AI, and transformed into real-time dashboards and actionable alerts.",
    },
    dashboardViews: {
      eyebrow: "Monitoring Views",
      title: "See Everything, Miss Nothing",
      description:
        "Four purpose-built views — each designed for a different operator, environment, and decision speed.",
      items: [
        {
          title: "Interactive Dashboard",
          description:
            "Real-time status per location with color-coded severity, trend graphs per parameter, and device condition classification. Operators see health indexes at a glance and drill into details instantly.",
          icon: "📊",
        },
        {
          title: "Control Room Monitoring Wall",
          description:
            "Dedicated large-screen mode built for control rooms and NOCs. Auto-refreshes data, auto-rotates between locations, and highlights critical alarms with prominent visual indicators.",
          icon: "🖥️",
        },
        {
          title: "Geographic Map View",
          description:
            "Status overlays on a geographic map — drill down from a national overview to individual cubicles. Every point carries live health data and alarm state.",
          icon: "🗺️",
        },
        {
          title: "Mobile Field Access",
          description:
            "Compact monitoring on the go — field engineers receive push notifications for critical alarms, view cubicle status, and manage tickets from their mobile devices.",
          icon: "📱",
        },
      ],
    },
    aiEngine: {
      eyebrow: "Intelligence Engine",
      title: "Auto Classification & AI-Powered Suggestions",
      description:
        "ML models calculate Health Index, Criticality Index, and Risk Index for every cubicle — automatically classifying equipment condition in real time. The AI analyzes degradation trends and historical patterns to generate prioritized maintenance recommendations.",
    },
    maintenance: {
      eyebrow: "Operations",
      title: "Streamlined Maintenance",
      description:
        "From alarm to resolution — a complete workflow that connects field engineers with real-time intelligence.",
      items: [
        {
          title: "Maintenance Ticketing",
          description:
            "Tickets auto-generated from alarms or created manually by engineers. Full lifecycle tracking with SLA enforcement.",
          bullets: [
            "Tenant, location, device, parameters, priority, SLA",
            "Reopenable if anomaly recurs",
            "History for performance evaluation",
          ],
          icon: "🎫",
        },
        {
          title: "Mobile App",
          description:
            "Field engineers receive real-time notifications, claim tickets, upload documentation, and update status on the go.",
          bullets: [
            "Compact monitoring per Region / Unit / Cubicle",
            "Photo upload & field notes",
            "Critical alarm push notifications",
          ],
          icon: "📱",
        },
        {
          title: "Alarm & Logging",
          description:
            "Every alarm event is timestamped and stored with before/after status. Fully searchable by location, date, or anomaly type.",
          bullets: [
            "Parameter-based trigger tracking",
            "Status transition history",
            "Exportable audit trail",
          ],
          icon: "🔔",
        },
      ],
    },
    businessIntel: {
      eyebrow: "Business Intelligence",
      title: "From Data to Decision",
      description:
        "Translate complex sensor telemetry and maintenance history into clear financial models, risk scorecards, and executive-ready investment proposals — automatically.",
      items: [
        {
          title: "Risk & Cost Calculator",
          description:
            "Automatically quantify operational risk from alarm trends and degradation curves. Compare repair-vs-replace scenarios with evidence-based cost models.",
          bullets: [
            "Compound risk scoring from alarm frequency & degradation",
            "Side-by-side: maintenance cost vs. full replacement",
            "Operational loss & downtime revenue impact",
            "Auto-generated investment justification documents",
          ],
          icon: "💰",
        },
        {
          title: "Automated Executive Reports",
          description:
            "Scheduled weekly and monthly intelligence briefs — synthesizing alarm data, health trends, and financial impact into presentation-ready formats.",
          bullets: [
            "Weekly brief: alarm summaries, open tickets, degrading assets",
            "Monthly digest: HI/RI trends, downtime analysis, cost trajectory",
            "Maintenance effectiveness scoring & benchmark comparison",
            "Strategic CAPEX recommendations with supporting data",
          ],
          icon: "📄",
        },
      ],
    },
    scada: {
      eyebrow: "SCADA Integration",
      title: "Bridge Legacy & Modern",
      description:
        "Moncube exposes processed data to existing SCADA systems via Modbus TCP — control rooms pull real-time AI insights directly.",
      items: [
        {
          title: "Modbus TCP Server",
          description:
            "Moncube acts as a Modbus TCP server — existing SCADA systems pull processed data using standard Modbus read operations on port 502.",
          icon: "🔌",
        },
        {
          title: "SCADA-Ready Registers",
          description:
            "Health indexes, alarm states, and sensor readings are mapped to Modbus registers — plug-and-play for any SCADA/HMI system.",
          icon: "📋",
        },
        {
          title: "Bridge Legacy & Modern",
          description:
            "Existing SCADA infrastructure gains AI-powered insights and predictive analytics without replacing any hardware or control systems.",
          icon: "🔗",
        },
      ],
    },
    platform: {
      eyebrow: "Platform",
      title: "Built for Scale",
      description:
        "Multi-tenant isolation, role-based security, and responsive design across all devices.",
      items: [
        {
          title: "Multi-Tenancy",
          description: "Serve multiple business units from one centralized system.",
          bullets: [
            "Data, user, alarm & dashboard isolation",
            "Location grouping: region → unit → cubicle",
            "Per-tenant rule & alarm configuration",
          ],
          icon: "🏢",
        },
        {
          title: "Security & Access",
          description: "Role-based access control for every user type.",
          bullets: [
            "Roles: Admin, Engineer, Viewer",
            "Tenant-based data isolation",
            "Monitoring only — no device control",
          ],
          icon: "🔒",
        },
        {
          title: "Responsive Web & Mobile",
          description: "Access from desktop, tablet, or mobile with optimized UX.",
          bullets: [
            "Lightweight monitoring interface",
            "Fast load times & real-time updates",
            "Native mobile app with push notifications",
          ],
          icon: "📲",
        },
      ],
    },
    cta: {
      eyebrow: "Transform Your Operations",
      title: "Ready to modernize your electrical asset management?",
      description:
        "With Moncube, you can shift electrical asset management into a proactive, data-driven system that scales with future industrial demands.",
      primary: "Discuss Your Project",
      secondary: "Email Us",
    },
  },
} as const;

