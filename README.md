# AI Job Match Dashboard

Full-stack adaylar icin CV ile is ilanini karsilastiran, beceri eslesmesi ve eksik alan analizi yapan AI odakli statik frontend projesi.

Bu proje, senior full-stack adaylarin basvuru oncesinde CV anlatimini hedef ilana gore iyilestirmesine yardimci olmak icin tasarlandi. .NET, React, SQL ve performans deneyimini AI-assisted development, prompt engineering ve agent workflow pratikleriyle birlikte konumlandirir. API anahtari gerektirmez; tum analiz tarayici icinde basit kural tabanli mantikla calisir.

## Canli Demo

GitHub Pages yayini acildiktan sonra:

https://cigdemaltinel.github.io/ai-job-match-dashboard/

## Ekran Onizlemesi

![AI Job Match Dashboard preview](screenshots/dashboard-overview.png)

## Ozellikler

- CV ve is ilani metni karsilastirma
- CV dosyasi yukleme icin hazir arayuz
- CV'ye gore uygun ilanlari skorlayip listeleme
- Demo ilanlar veya guvenli API proxy uzerinden gercek ilan baglantisi
- Ilana tiklayinca detayli eksik beceri analizi
- CV revizyon onerisi ve kullanici onayi
- Basvuru mesaji hazirlama ve kopyalama
- Turkce/Ingilizce basvuru dili secimi
- Yuzdelik uyum skoru
- Eslesen teknik beceri etiketleri
- Eksik veya zayif kalan beceri sinyalleri
- GitHub proje fikri onerisi
- Mulakat hazirlik sorulari
- 7 gunluk basvuru aksiyon plani
- LinkedIn About, Featured proje aciklamasi ve paylasim metni uretimi
- Full Stack + AI profil konumlandirmasi
- Mobil uyumlu dashboard arayuzu

## Kullanilan Teknolojiler

- HTML5
- CSS3
- JavaScript
- Responsive UI
- Client-side text analysis

## Nasil Calistirilir?

`index.html` dosyasini tarayicida acman yeterli.

Ek kurulum, backend veya API anahtari gerekmez.

## Gercek Ilan API Baglantisi

Frontend icinde API key tutulmaz. Gercek ilanlar icin kucuk bir backend/proxy kullanilmalidir.

Arayuzde:

1. `Kaynak` alanini `API proxy` sec.
2. `API endpoint` alanina proxy adresini yaz.
3. `Ilanlari listele` butonuna bas.

Beklenen endpoint ornegi:

```text
GET https://your-domain.com/api/jobs?query=Senior%20Full%20Stack%20Developer
```

Beklenen JSON formati:

```json
{
  "results": [
    {
      "id": "job-1",
      "title": "Senior Full Stack Developer",
      "company": "Example Company",
      "location": "Remote",
      "description": ".NET, React, SQL Server, CI/CD...",
      "url": "https://example.com/apply"
    }
  ]
}
```

`api-proxy-example/server.js` dosyasi Adzuna benzeri bir API icin ornek proxy gosterir. API anahtarlari ortam degiskeni olarak verilmelidir:

```bash
ADZUNA_APP_ID=your_id ADZUNA_APP_KEY=your_key node api-proxy-example/server.js
```

Sonra arayuzde endpoint olarak sunu kullan:

```text
http://localhost:8787/api/jobs
```

## GitHub Pages Yayini

1. GitHub reposunda `Settings` sekmesine gir.
2. Sol menuden `Pages` bolumunu ac.
3. `Build and deployment` altinda `Deploy from a branch` sec.
4. Branch olarak `main`, klasor olarak `/root` sec.
5. Kaydettikten sonra yayinin hazirlanmasi icin kisa bir sure bekle.

## CV Icin Kisa Aciklama

AI Job Match Dashboard projesini gelistirdim: Full-stack adaylar icin CV ve is ilani metinlerini karsilastirarak teknik beceri eslesmesi, eksik alan analizi, mulakat hazirlik sorulari ve basvuru aksiyon plani ureten AI odakli responsive frontend uygulamasi.

## GitHub Repo Aciklamasi

AI-powered job match dashboard for CV-to-job-posting analysis, skill gap detection, interview prep, and application planning.

## Onerilen Repo Bilgisi

- GitHub profil: https://github.com/cigdemaltinel
- Repo adi: ai-job-match-dashboard
- Repo linki: https://github.com/cigdemaltinel/ai-job-match-dashboard

## Gelistirme Fikirleri

- PDF CV yukleme destegi
- Gercek LLM API entegrasyonu
- Basvuru takip panosu
- Gercek ilan API entegrasyonu
- PDF CV metni cikarma
- Onayli basvurular icin takip listesi
- Pozisyona gore CV ozet onerileri
- LinkedIn OAuth ile profil verisi okuma
- Test otomasyonu ve GitHub Actions pipeline
