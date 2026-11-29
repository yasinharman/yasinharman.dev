import { useLanguage } from '../i18n/LanguageContext';

/**
 * Şirket logoları src/assets/ klasöründen alınır ve kartın üst bölümünde arka plan
 * olarak kullanılır.
 *
 * Buradaki PNG'ler saydam zeminli ve markası beyazdır; koyu kart üzerinde
 * doğrudan çalışırlar, CSS filtresi gerekmez. Yeni bir logo eklerken de aynı
 * biçimi kullanın (saydam zemin + açık renkli marka), yoksa koyu kartın üstünde
 * görünmez veya beyaz bir kutu olarak çıkar.
 *
 * Yeni bir logo eklemek için: src/assets/ klasörüne dosyayı koy, aşağıya import et ve
 * ilgili deneyimin `logo` alanına yaz. `logo: null` bırakılırsa kart logosuz
 * görünür, bozulmaz.
 */
// ⬇️ DÜZENLE: MegaGear logosu — src/assets/ içindeki dosya adını yaz
import megagearLogo from '../assets/megagear-logo.png';
// ⬇️ DÜZENLE: Upwork logosu — src/assets/ içindeki dosya adını yaz
import upworkLogo from '../assets/upwork-logo.png';

/**
 * İş deneyimi verisi.
 * Maddeler Yasin'in CV'sindeki "Tecrübeler" bölümünden birebir alınmıştır ve
 * CV'nin birinci şahıs anlatımını korur. CV güncellenirse burası da güncellenmeli.
 * CV dosyasının kendisi repoda tutulmuyor (kişisel iletişim bilgisi içeriyor,
 * .gitignore'da).
 *
 * Not: backend/data/deneyim.md aynı bilgiyi üçüncü şahısla anlatır — asistan o
 * tonda konuştuğu için bilerek farklıdır, ikisini birbirine eşitlemeyin.
 *
 * Yeni bir deneyim eklemek için bu diziye yeni bir obje ekleyin; kartlar
 * ikişerli grid'de yukarıdan aşağı, dizideki sırayla akar.
 */
const EXPERIENCE_DATA = [
  {
    id: 'megagear',
    company: 'MegaGear',
    logo: megagearLogo,
    role: { tr: 'Software Engineer', en: 'Software Engineer' },
    type: { tr: 'Tam Zamanlı', en: 'Full-time' },
    period: { tr: 'Mayıs 2026 – Temmuz 2026', en: 'May 2026 – July 2026' },
    link: null,
    highlights: {
      tr: [
        "Shopify verilerini işleyen 8 aşamalı günlük ETL pipeline'ını ve Etsy verileriyle ortak PostgreSQL analytics layer'ını geliştirdim; müşteri, sipariş, ürün, stok ve iade verilerini incremental sync ve otomatik data quality kontrolleriyle analiz ve skorlama için hazır hâle getirdim.",
        "Explainable Customer/Product Scoring Engine geliştirerek 176.956 müşteri ve 618 ürünü; LTV, purchase propensity, churn risk ve RFM gibi metriklere göre skorladım ve CRM ile reklam kampanyalarında kullanılabilecek segmentlere ayırdım.",
        "Production data pipeline'larını retry, idempotent batch processing ve job monitoring mekanizmalarıyla daha güvenilir hâle getirdim; müşteri eşleştirme, sipariş durumu ve iade hesaplamalarındaki veri tutarsızlıklarını root cause analysis ile tespit ederek giderdim.",
        "Dört müşteri segmentini, en büyük audience'da 128 binin üzerinde kayıt ölçeğinde, her gece Meta Custom Audiences ve Google Customer Match'e aktaran Docker-based sync pipeline'ını geliştirdim; SHA-256 identity hashing, health checks ve hata loglarıyla güvenli ve izlenebilir bir operasyon kurdum.",
      ],
      en: [
        "Built an 8-stage daily ETL pipeline for Shopify and a shared PostgreSQL analytics layer with Etsy; prepared customer, order, product, inventory, and refund data for analysis and scoring through incremental sync and automated data quality checks.",
        "Developed an explainable Customer/Product Scoring Engine that scored 176,956 customers and 618 products using metrics including LTV, purchase propensity, churn risk, and RFM, producing segments ready for CRM and advertising campaigns.",
        "Improved production data pipeline reliability with retry mechanisms, idempotent batch processing, and job monitoring; used root cause analysis to identify and resolve data inconsistencies in customer matching, order status, and refund calculations.",
        "Built a Docker-based nightly sync pipeline that delivered four customer segments—scaling to 128K+ records in the largest audience—to Meta Custom Audiences and Google Customer Match, with SHA-256 identity hashing, health checks, and error logging.",
      ],
    },
    techStack: ['Python', 'PostgreSQL', 'ETL', 'Meta Custom Audiences', 'Google Customer Match', 'Docker'],
  },
  {
    id: 'upwork',
    company: 'Upwork — Scale AI',
    logo: upworkLogo,
    role: { tr: 'AI Engineer', en: 'AI Engineer' },
    type: { tr: 'Freelance', en: 'Freelance' },
    period: { tr: 'Mayıs 2026 – Günümüz', en: 'May 2026 – Present' },
    link: 'https://www.upwork.com/freelancers/~013fbee1828b285d61',
    highlights: {
      tr: [
        "Scale AI ile kontratlı olarak çeşitli projelerde, yazılım geliştirme odaklı gerçek kullanıcı ihtiyaçlarını (PR ve codebase'lerde bug analizi, regression test ve patch üretimi, release-readiness doğrulaması) multi-turn LLM evaluation ve benchmark senaryolarına dönüştürdüm; iki frontier modeli aynı prompt ve ortam koşullarında karşılaştırdım.",
        "Kod, doküman, sunum, e-posta, takvim ve browser tabanlı agent workflow'larını; safety, factuality, instruction following, memory, communication ve tool reliability boyutlarında değerlendiren rubric ve LLM-as-a-judge kriterleri tasarlayıp doğruladım.",
        "Model iddialarını code patch, test, dosya ve uygulama durumuyla doğruladım; başarısız run'larda capability gap ile connector, altyapı ve scoring hatalarını ayırarak root cause analysis gerçekleştirdim ve evaluation sürecinin güvenilirliğini artırdım.",
        "Upwork üzerinden AI evaluation, AI training ve automation projelerinde bugüne kadar 11.000$+ değerinde iş ürettim.",
      ],
      en: [
        "As a contractor for Scale AI across multiple projects, translated software development needs (analyzing bugs in PRs and codebases, producing regression tests and patches, and validating release readiness) into multi-turn LLM evaluation and benchmark scenarios; compared two frontier models under identical prompts and environment conditions.",
        "Designed and validated rubrics and LLM-as-a-judge criteria for agent workflows involving code, documents, presentations, email, calendars, and browsers across safety, factuality, instruction following, memory, communication, and tool reliability.",
        "Verified model claims against code patches, tests, files, and application state; performed root cause analysis to separate capability gaps from connector, infrastructure, and scoring failures, improving evaluation reliability.",
        "Delivered over $11,000 in client work through AI evaluation, AI training, and automation projects on Upwork.",
      ],
    },
    techStack: ['LLM Evaluation', 'LLM-as-a-Judge', 'AI Agent Benchmarking', 'Rubric Design', 'Root Cause Analysis'],
  },
];

export function ExperiencePage() {
  const { language, t } = useLanguage();

  return (
    <div className="w-full min-h-screen bg-transparent py-12 px-4 sm:px-6 lg:px-8 font-sans selection:bg-orange-500/30">
      <div className="max-w-6xl mx-auto relative">
        <div className="absolute inset-0 bg-zinc-900/85 rounded-[2.5rem] border border-white/5 z-0 pointer-events-none" />

        <div className="relative z-10 py-16 px-6 md:px-12 flex flex-col items-center">
          <h1 className="text-3xl md:text-4xl font-medium tracking-tight text-zinc-100 mb-16 flex items-center gap-6 text-center">
            <span className="w-12 h-px bg-gradient-to-r from-transparent to-white/20 hidden sm:block" />
            {t.experience.heading}
            <span className="w-12 h-px bg-gradient-to-l from-transparent to-white/20 hidden sm:block" />
          </h1>

          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
            {EXPERIENCE_DATA.map((exp) => (
              <article
                key={exp.id}
                className="group relative flex flex-col rounded-[2rem] overflow-hidden bg-zinc-950/80 border border-white/5 transition-colors duration-300 hover:border-orange-500/30"
              >
                <div className="relative flex flex-col justify-center px-6 py-8 md:px-8 min-h-[16rem] overflow-hidden">
                  {/* Bölümün arka planını kaplayan şirket logosu. */}
                  {exp.logo && (
                    <img
                      src={exp.logo}
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none select-none absolute top-0 right-0 h-full w-1/2 md:w-[46%] object-contain object-center p-4"
                      loading="lazy"
                      decoding="async"
                    />
                  )}

                  {/* Logoyu karartmadan metin tarafında kontrastı garantileyen
                      geçiş: soldan itibaren kararıyor, logonun başladığı yerde
                      tamamen saydam. */}
                  <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 from-20% via-zinc-950/60 via-45% to-transparent to-55% pointer-events-none" />

                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(249,115,22,0.16)_0%,rgba(10,8,15,0)_65%)] pointer-events-none" />

                  <div className="relative min-w-0 max-w-[56%]">
                    <span className="text-orange-500 text-xs font-semibold tracking-widest uppercase mb-3 block">
                      {exp.type[language]}
                    </span>
                    <h2 className="text-2xl font-medium tracking-tight text-white text-balance leading-snug">
                      {exp.company}
                    </h2>
                    <p className="text-zinc-400 text-sm mt-1.5">{exp.role[language]}</p>
                  </div>

                  <div className="relative self-start mt-5 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-zinc-400">
                    <iconify-icon icon="solar:calendar-minimalistic-linear" class="text-sm"></iconify-icon>
                    <span>{exp.period[language]}</span>
                  </div>
                </div>

                <div className="flex flex-col flex-1 px-6 pb-6 md:px-8 md:pb-8 bg-zinc-950">
                  <div className="border-t border-white/5 pt-5">
                    <ul className="space-y-3">
                      {exp.highlights[language].map((item, i) => (
                        <li key={i} className="flex gap-3 text-sm text-zinc-400 leading-relaxed font-light">
                          <iconify-icon
                            icon="solar:check-circle-linear"
                            class="text-base text-orange-500/70 shrink-0 mt-0.5"
                          ></iconify-icon>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-6">
                    <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-3">
                      {t.experience.technologies}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {exp.techStack.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 border border-white/10 text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {exp.link && (
                      <a
                        href={exp.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-zinc-300 hover:border-orange-500/40 hover:text-orange-400 transition-colors duration-300"
                      >
                        <iconify-icon icon="solar:link-linear" class="text-lg"></iconify-icon>
                        <span className="text-xs font-medium tracking-wide">{t.experience.viewProfile}</span>
                        <iconify-icon icon="solar:arrow-right-up-linear" class="text-sm"></iconify-icon>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
