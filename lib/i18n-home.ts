import { hero, about, capabilities, salesHighlights, benefits, projects, products } from "@/lib/content";

export const translations = {
  id: {
    hero,
    about: {
      ...about,
      eyebrow: "Tentang Kami",
      metricPrefix: "Sejak",
    },
    capabilities: {
      title: "Kapabilitas",
      description: "Ruang lingkup delivery berbasis perusahaan: asesmen, implementasi, integrasi, dan dukungan operasional untuk keandalan.",
      items: capabilities,
    },
    readiness: {
      title: "Bukti Kesiapan Staris",
      description: "Mitra PLN sejak 2020, delivery siap lapangan, serta solusi proteksi dan monitoring yang dirancang untuk aset kelistrikan kritikal.",
      items: salesHighlights,
    },
    value: {
      title: "Nilai untuk Mitra",
      items: benefits,
    },
    footprint: {
      title: "Jejak Implementasi",
      items: projects,
    },
    portfolio: {
      title: "Portofolio Produk",
      description: "Ringkasan lini produk utama. Detail lengkap tersedia di halaman Produk.",
      items: products,
    },
    contact: {
      titlePart1: "Mari perkuat keandalan bersama ",
      titleBrand: "Staris",
      description: "Diskusikan prioritas site Anda, rencanakan fase implementasi berikutnya, atau minta konsultasi untuk kesiapan proteksi dan monitoring.",
      btnContact: "Hubungi Kami",
      btnProducts: "Lihat Produk",
    }
  },
  en: {
    hero: {
      ...hero,
      title: "More Reliable Operations",
      accent: "Ready in the field.",
      description: "PT Staris Semesta Perkasa helps operators through protection, monitoring, and field implementation capabilities to improve uptime, asset resilience, and preventive response.",
    },
    about: {
      title: "About PT Staris Semesta Perkasa",
      description: "PT Staris Semesta Perkasa is an engineering and construction company present to answer project needs with a structured work approach, competent personnel, and a strong orientation towards quality results.",
      quote: "Delivering quality projects to world class standards.",
      metric: "2022",
      metricPrefix: "Since",
      metricDescription: "the founding year of PT Staris Semesta Perkasa as stated in the company profile.",
      eyebrow: "About Us",
    },
    capabilities: {
      title: "Capabilities",
      description: "Company-based delivery scope: assessment, implementation, integration, and operational support for reliability.",
      items: capabilities.map(c => {
        if (c.title === "Asesmen & perencanaan") return { ...c, title: "Assessment & Planning", description: "Aligning needs, site constraints, and reliability priorities before implementation." };
        if (c.title === "Implementasi proteksi") return { ...c, title: "Protection Implementation", description: "Applying protection to reduce external disturbance exposure in field conditions." };
        if (c.title === "Deploy monitoring") return { ...c, title: "Deploy Monitoring", description: "Integrating monitoring signals and visibility supporting early warning response." };
        if (c.title === "Dukungan operasi") return { ...c, title: "Operational Support", description: "Supporting handover, documentation, and post-installation coordination." };
        return c;
      })
    },
    readiness: {
      title: "Staris Readiness Proof",
      description: "PLN partner since 2020, field-ready delivery, and protection and monitoring solutions designed for critical electrical assets.",
      items: salesHighlights.map(s => {
        if (s.title === "Mitra PLN sejak 2020") return { ...s, title: "PLN Partner Since 2020", description: "Partnership proof point showing delivery readiness and understanding of electrical operational needs." };
        if (s.title === "Proteksi yang relevan di lapangan") return { ...s, title: "Relevant Field Protection", description: "Protection solutions to reduce external disturbances on vulnerable connections and RTU/keypoint panels." };
        if (s.title === "Monitoring early warning terukur") return { ...s, title: "Measurable Early Warning Monitoring", description: "Real-time visibility helping early detection, accelerating preventive response, and maintaining critical asset uptime." };
        if (s.title === "Implementasi end-to-end") return { ...s, title: "End-to-End Implementation", description: "Approach from assessment to post-installation support—helping integration run smoothly and operationally ready." };
        return s;
      })
    },
    value: {
      title: "Value for Partners",
      items: benefits.map(b => {
        if (b.title === "Keandalan meningkat") return { ...b, title: "Increased Reliability", description: "Supporting more stable service continuity and faster preventive interventions." };
        if (b.title === "Downtime berkurang") return { ...b, title: "Reduced Downtime", description: "Helping limit disturbance duration and interruption windows from maintenance work." };
        if (b.title === "Efisiensi operasional") return { ...b, title: "Operational Efficiency", description: "Directing inspections and responses from reactive to monitoring-based decision making." };
        if (b.title === "Keselamatan aset lebih baik") return { ...b, title: "Better Asset Safety", description: "Strengthening protection for field personnel and critical equipment in challenging environments." };
        if (b.title === "Dokumentasi digital") return { ...b, title: "Digital Documentation", description: "Forming monitoring logs and event visibility to support tracked analysis." };
        if (b.title === "Skalabilitas terjaga") return { ...b, title: "Maintained Scalability", description: "A structured approach that can grow according to monitoring and protection needs." };
        return b;
      })
    },
    footprint: {
      title: "Implementation Footprint",
      items: projects.map(p => {
        if (p.summary === "Contoh implementasi yang ditampilkan pada company profile.") return { ...p, summary: "Implementation example shown in the company profile." };
        if (p.summary === "Implementasi lapangan.") return { ...p, summary: "Field implementation." };
        if (p.summary === "Referensi footprint proyek yang tercantum pada materi company profile.") return { ...p, summary: "Project footprint reference listed in the company profile material." };
        if (p.summary === "Contoh deployment untuk memperkuat positioning kesiapan lapangan Staris.") return { ...p, summary: "Deployment example to strengthen Staris's field readiness positioning." };
        if (p.summary === "Cakupan portofolio yang menunjukkan jangkauan implementasi.") return { ...p, summary: "Portfolio scope showing implementation reach." };
        return p;
      })
    },
    portfolio: {
      title: "Product Portfolio",
      description: "Summary of main product lines. Full details available on the Products page.",
      items: products.map(p => {
        if (p.slug === "moncube") return {
          ...p,
          description: "Moncube is a monitoring platform for switchgear environments designed to detect anomalies early, provide 24/7 dashboard visibility, and support faster preventive action before disturbances develop into failures.",
          shortDescription: "Early warning monitoring system to increase switchgear reliability and operational visibility.",
          category: "Featured Monitoring Product",
          bullets: [
            "Multi-parameter monitoring through smart sensors",
            "24/7 real-time monitoring dashboard",
            "AI-based predictive analytics",
            "Supports arc, PD, humidity, temperature, DC supply, and more",
          ],
          stats: ["24/7 Visibility", "AI Insights", "Early Warning"],
        };
        if (p.slug === "cover-protector-20kv") return {
          ...p,
          name: "Cover Protector 20 kV",
          description: "A protection line designed to reduce external disturbances caused by wildlife, vegetation, and environmental contact at exposed electrical connection points.",
          shortDescription: "Protective isolation solution for exposed critical connection points on 20 kV distribution systems.",
          category: "Protection Solution",
          bullets: [
            "Supports various connection point configurations",
            "Designed for field use on distribution assets",
            "Helps reduce external disturbance incidents",
          ],
        };
        if (p.slug === "panel-protection-keypoints-rtu") return {
          ...p,
          name: "Panel Protection for RTU Keypoints",
          description: "Panel protection to reduce risks of tampering, component loss, wiring damage, and monitoring downtime in RTU installations.",
          shortDescription: "Physical protection and access security system for field RTU/keypoint panels.",
          category: "Panel Security Solution",
          bullets: [
            "Padlock access concept with password",
            "Engineered steel enclosure approach",
            "Dual-layer protection structure for field use",
          ],
        };
        return p;
      })
    },
    contact: {
      titlePart1: "Let's strengthen reliability with ",
      titleBrand: "Staris",
      description: "Discuss your site priorities, plan the next implementation phase, or request a consultation for protection and monitoring readiness.",
      btnContact: "Contact Us",
      btnProducts: "View Products",
    }
  }
};
