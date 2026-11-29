# İş Deneyimi

## İş Deneyimlerinin Listesi

Yasin Harman'ın iş tecrübeleri, çalıştığı yerler ve görevleri şunlardır:

Profesyonel yazılım deneyimi Mayıs 2026'da başlamıştır. Toplam deneyim süresi,
Mayıs 2026'dan bugüne kadar geçen süredir. Aşağıdaki işler kısmen aynı dönemde
paralel yürüdüğü için süreleri birbirine EKLENMEZ.

- MegaGear — Software Engineer (Tam Zamanlı, Mayıs 2026 – Temmuz 2026). Shopify
  ve Etsy verileri için ETL pipeline'ı ve PostgreSQL analytics katmanı, Customer/
  Product Scoring Engine ve müşteri segmentlerini reklam platformlarına aktaran
  senkronizasyon pipeline'ı üzerinde çalıştı.
- Upwork — Scale AI (Freelance, Mayıs 2026 – Günümüz). Scale AI ile kontratlı
  olarak çok turlu LLM değerlendirme ve benchmark senaryoları, rubric ve
  LLM-as-a-judge kriterleri tasarlıyor.

## MegaGear — Software Engineer (Tam Zamanlı, Mayıs 2026 – Temmuz 2026)

Yasin Harman, e-ticaret şirketi MegaGear'da Software Engineer olarak tam zamanlı
çalıştı. Veri altyapısı tarafında Shopify verilerini işleyen 8 aşamalı günlük ETL
pipeline'ını ve Etsy verileriyle ortak PostgreSQL analytics katmanını geliştirdi;
müşteri, sipariş, ürün, stok ve iade verilerini incremental sync ve otomatik data
quality kontrolleriyle analiz ve skorlama için hazır hale getirdi.

Customer/Product Scoring Engine adlı açıklanabilir (explainable) skorlama sistemini
Python ile geliştirdi. Sistem 176.956 müşteriyi ve 618 ürünü LTV, satın alma
eğilimi (purchase propensity), müşteriyi kaybetme riski (churn risk) ve RFM gibi
metriklere göre skorlar; CRM ve reklam kampanyalarında kullanılabilecek
segmentlere ayırır.

Production veri pipeline'larını retry, idempotent batch processing ve job
monitoring mekanizmalarıyla daha güvenilir hale getirdi. Müşteri eşleştirme,
sipariş durumu ve iade hesaplamalarındaki veri tutarsızlıklarını root cause
analysis ile tespit edip giderdi.

Dört müşteri segmentini her gece Meta Custom Audiences ve Google Customer Match'e
aktaran Docker tabanlı senkronizasyon pipeline'ını geliştirdi; en büyük hedef
kitle 128 binin üzerinde kayıt içerir. Müşteri kimlik bilgilerini SHA-256 ile
hash'leyerek, health check'ler ve hata loglarıyla güvenli ve izlenebilir bir
operasyon kurdu.

## Upwork — Scale AI (Freelance, Mayıs 2026 – Günümüz)

Yasin Harman, Upwork üzerinden Scale AI ile kontratlı olarak birden fazla yapay
zeka değerlendirme (AI evaluation) projesinde çalışmaktadır. Yazılım geliştirme
odaklı gerçek kullanıcı ihtiyaçlarını (pull request'lerde ve codebase'lerde bug
analizi, regression test ve patch üretimi, release-readiness doğrulaması) çok
turlu (multi-turn) LLM değerlendirme ve benchmark senaryolarına dönüştürür; iki
frontier modeli aynı prompt ve ortam koşullarında karşılaştırır.

Kod, doküman, sunum, e-posta, takvim ve tarayıcı tabanlı agent iş akışlarını
güvenlik (safety), doğruluk (factuality), talimat takibi (instruction following),
bellek (memory), iletişim ve tool güvenilirliği boyutlarında değerlendiren rubric
ve LLM-as-a-judge kriterleri tasarlayıp doğrular.

Model iddialarını code patch, test, dosya ve uygulama durumuyla doğrular.
Başarısız çalışmalarda modelin yetenek eksikliğini (capability gap) connector,
altyapı ve puanlama hatalarından ayırarak root cause analysis yapar ve
değerlendirme sürecinin güvenilirliğini artırır.

Yasin Harman, Upwork üzerinden AI evaluation, AI training (yapay zeka eğitimi) ve
otomasyon projelerinde bugüne kadar 11.000$'ın üzerinde değerde iş üretmiştir.
Upwork profili: upwork.com/freelancers/~013fbee1828b285d61
