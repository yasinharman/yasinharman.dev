# Projeler

## Projelerin Listesi

Yasin Harman'ın geliştirdiği üç ana proje şunlardır:

- Kişisel Yapay Zeka Asistanı (yasinharman.dev) — RAG Agent (Jarvis)
- Internship Tracker — Uçtan Uca Otomatize İş İlanı ETL ve Dashboard Sistemi
- Business Data Finder (BusinessInfoFinder) — n8n Tabanlı Şirket İletişim Bilgisi
  Bulma Aracı

Yasin'in tüm projeleri ve iş deneyimleri yasinharman.dev sitesinde sergilenir:
projeler görselleri, teknolojileri ve GitHub linkleriyle "Projelerim" sayfasında,
iş deneyimleri "İş Tecrübelerim" sayfasında yer alır.

## Kişisel Yapay Zeka Asistanı (yasinharman.dev) — RAG Agent

Şu anda konuşmakta olduğunuz, RAG (Retrieval-Augmented Generation) mimarisine sahip
yapay zeka asistanıdır (Jarvis). Amaç, kullanıcıların Yasin hakkındaki bilgilere
doğal dil ile erişebilmesidir; Yasin'in tüm projelerine ve deneyimine
yasinharman.dev üzerinden ulaşılabilir. Teknik bileşenler:

- Frontend: React + Vite tabanlı arayüz (ilk tasarım Aura Build ile yapıldı).
- Backend: Python FastAPI + LangChain tabanlı RAG servisi; agent, portfolio_kb
  adlı retrieval tool'unu kullanır.
- Retrieval: Supabase (PostgreSQL + pgvector) vektör veritabanında OpenAI
  embedding ve Cohere Rerank ile iki aşamalı arama; skor eşiğinin altındaki
  sonuçlar elenir ve GPT-4o-mini modeli yalnızca Yasin hakkındaki doğru bilgilerle
  beslenir.
- Prompt mühendisliği ile asistanın yalnızca tanımlı veri seti dahilinde cevap
  vermesi sağlandı; retrieval kalitesi bir golden set (soru seti) ile ölçülür.
- Deployment: Docker ile containerize edildi, Coolify üzerinden Yasin'in kendi
  sunucusunda canlıya alındı.
- Kaynak kod: github.com/yasinharman/yasinharman.dev

## Internship Tracker — Uçtan Uca Otomatize İş İlanı ETL ve Dashboard Sistemi

Projenin adı Internship Tracker'dır; dashboard'a bu adla erişilir
(dashboard.yasinharman.dev). Başlıca kariyer platformlarından part-time iş ve
staj ilanlarını belirli aralıklarla otomatik olarak çeken, tamamen otomatize
çalışan bir ETL sistemidir. Toplanan ilanlar kaynağa, tipe ve alana göre
filtrelenebilen bir dashboard üzerinden takip edilir. Teknik bileşenler:

- Python ve Scrapy ile ölçeklenebilir bir veri çekme (web scraping) katmanı.
- Çekilen verilerin ön işleme, normalleştirme ve doğrulama süreçleri.
- Yapılandırılmış verilerin SQLAlchemy ORM ile PostgreSQL veritabanına asenkron
  aktarımı.
- APScheduler ile 7/24 çalışan otomasyon.
- Docker konteyner yapısı ve DigitalOcean üzerinde canlı ortam.
- Streamlit ile interaktif Dashboard: ham verilerin kullanıcıya görsel sunumu.

## Business Data Finder — n8n Tabanlı Şirket İletişim Bilgisi Bulma Aracı

"Cold Approach" formatında çalışan firmalara müşteri verisi sağlamak amacıyla
geliştirilmiş, SerpAPI tabanlı ve herkesin kullanabileceği basit arayüze sahip bir
uygulamadır (BusinessInfoFinder). Teknik bileşenler:

- Backend ile frontend arasındaki veri akışı, n8n otomasyon platformu üzerinde
  kurgulanan dinamik bir iş akışı ile yönetilir; kullanıcı aramayı tetikler, n8n
  arama kriterlerine göre veriyi toplar ve sonuçları arayüze döner.
- Kullanıcının doğal dildeki isteği, OpenAI GPT-4o-mini modeli ile SerpAPI'nin
  anlayabileceği yapılandırılmış JSON search query formatına dönüştürülür.
- Uygulama Docker ile containerize edilmiş ve Dokploy üzerinden deploy edilmiştir.
- Arayüz: Streamlit tabanlı basit bir web arayüzü.
- Kullanılan teknolojiler: n8n, SerpAPI, OpenAI GPT-4o-mini, Docker, Dokploy,
  Streamlit.
