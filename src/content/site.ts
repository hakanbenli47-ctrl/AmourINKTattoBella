import type { SiteConfig } from './types.js'

/**
 * ================================================================
 * AMOUR INK TATTO BELLA — SİTE AYARLARI
 * ================================================================
 * Site içerisindeki metinleri, iletişim bilgilerini, fiyatları,
 * görselleri, temayı ve sayfa yapısını buradan değiştirebilirsiniz.
 *
 * Görseller public/images klasöründedir.
 * Metinleri tırnakların içinden değiştirin; virgülleri silmeyin.
 */
export const siteConfig: SiteConfig = {
  // İŞLETME: Marka ve sektör adı.
  "title": "Amour INK Tatto Bella",
  "sector": "Dövme & Piercing Stüdyosu",

  // TASARIM KARAKTERİ: Değiştirmeniz gerekmez.
  "designVariant": "ink-noir",

  /**
   * SAYFA YAPISI:
   * "single" = Tek sayfalı site
   * "multi"  = Gerçek ayrı sayfalardan oluşan site
   */
  "siteMode": "multi",

  /**
   * AKTİF TEMA:
   * noir, bone veya cobalt yazabilirsiniz.
   */
  "defaultTheme": "noir",

  // MENÜ: id değerlerini değiştirmeyin.
  "nav": [
    {
      "id": "services",
      "label": "Hizmetler"
    },
    {
      "id": "gallery",
      "label": "Çalışmalar"
    },
    {
      "id": "about",
      "label": "Stüdyo"
    },
    {
      "id": "contact",
      "label": "Randevu"
    }
  ],

  // ÜST DUYURU VE GÜVEN MESAJLARI.
  "announcement": "Avsallar • Alanya • Özel tasarım • WhatsApp’tan randevu",
  "badge": "Alanya’da dövme ve piercing stüdyosu",
  "reviewSummary": "Özel tasarım • Hijyen • Birebir danışmanlık",
  "reviewLabel": "Amour INK yaklaşımı",

  // ANA SAYFANIN AÇILIŞ ALANI.
  "hero": {
    "eyebrow": "TATTOO • PIERCING • CUSTOM DESIGN",
    "title": "Hikâyeni",
    "accent": "sanata",
    "title2": "dönüştür.",
    "copy": "Amour INK Tatto Bella’da her çalışma fikrine, tarzına ve vücut yapına göre özel olarak planlanır. Dövme veya piercing fikrini gönder, sana uygun uygulama sürecini birlikte oluşturalım.",
    "primary": "WhatsApp’tan Randevu Al",
    "secondary": "Çalışmaları İncele",
    "noteLabel": "Randevu",
    "note": "Yeni dövme ve piercing talepleri açık",
    "image": "/images/hero.jpg"
  },

  /**
   * GÜVEN VE TANITIM ALANI:
   * Buradaki değerler doğrulanmamış müşteri sayıları yerine
   * stüdyonun hizmet yaklaşımını anlatır.
   */
  "stats": [
    {
      "value": "Özel",
      "label": "Kişiye özel tasarım"
    },
    {
      "value": "1:1",
      "label": "Birebir ön görüşme"
    },
    {
      "value": "Steril",
      "label": "Hijyenik uygulama alanı"
    },
    {
      "value": "Alanya",
      "label": "Avsallar stüdyosu"
    }
  ],

  // HİZMETLER BÖLÜMÜNÜN BAŞLIĞI.
  "servicesIntro": {
    "kicker": "DÖVME & PIERCING",
    "title": "Tarzını teninde taşı.",
    "copy": "Minimal çalışmalardan özel tasarımlara, cover-up projelerinden piercing uygulamalarına kadar fikrin için doğru yaklaşımı birlikte belirleyelim."
  },

  /**
   * HİZMETLER:
   * Fiyatlar proje, ölçü, bölge ve detay seviyesine göre değişebileceği
   * için doğrulanmamış sabit fiyat kullanılmamıştır.
   */
  "services": [
    {
      "name": "Kişiye Özel Dövme",
      "description": "Fikrinden, hikâyenden ve referanslarından yola çıkılarak sana özel hazırlanan özgün dövme tasarımı.",
      "price": "Proje ile",
      "meta": "Ön görüşme",
      "icon": "Palette"
    },
    {
      "name": "Fine Line",
      "description": "İnce çizgiler, dengeli detaylar ve zarif kompozisyonlarla hazırlanan modern dövme çalışmaları.",
      "price": "Ölçüye göre",
      "meta": "Randevulu",
      "icon": "Sparkles"
    },
    {
      "name": "Minimal Tattoo",
      "description": "Küçük, anlamlı ve sade çizgilerden oluşan kişisel minimal dövme tasarımları.",
      "price": "Tasarıma göre",
      "meta": "Kısa seans",
      "icon": "Zap"
    },
    {
      "name": "Blackwork & Realism",
      "description": "Yoğun siyah alanlar, yüksek kontrast, gerçekçi detaylar ve güçlü kompozisyonlar.",
      "price": "Proje ile",
      "meta": "Seans planı",
      "icon": "Eye"
    },
    {
      "name": "Cover-up",
      "description": "Eski veya istenmeyen dövmeyi analiz ederek yeni tasarımın parçasına dönüştüren kapatma çalışmaları.",
      "price": "Analiz ile",
      "meta": "Fotoğraf gerekli",
      "icon": "ShieldCheck"
    },
    {
      "name": "Piercing",
      "description": "Uygun yerleşim, doğru takı seçimi ve uygulama sonrası bakım bilgisiyle piercing hizmeti.",
      "price": "Uygulamaya göre",
      "meta": "Bilgi alın",
      "icon": "Activity"
    }
  ],

  /**
   * STÜDYO UZMANLIKLARI:
   * Gerçek sanatçı isimleri doğrulanamadığı için hayalî çalışan
   * isimleri kullanılmamıştır. Dilerseniz buraya gerçek isimleri yazın.
   */
  "artists": [
    {
      "name": "Custom & Fine Line",
      "role": "Stüdyo Uzmanlığı",
      "specialty": "Özel tasarım • Fine line • Minimal",
      "image": "/images/gallery-1.jpg"
    },
    {
      "name": "Blackwork & Realism",
      "role": "Stüdyo Uzmanlığı",
      "specialty": "Blackwork • Realism • Cover-up",
      "image": "/images/gallery-2.jpg"
    },
    {
      "name": "Piercing & Aftercare",
      "role": "Stüdyo Hizmeti",
      "specialty": "Piercing • Takı seçimi • Bakım bilgisi",
      "image": "/images/gallery-3.jpg"
    }
  ],

  // STÜDYO HAKKINDAKİ TANITIM ALANI.
  "about": {
    "kicker": "AMOUR INK YAKLAŞIMI",
    "title": "Her çizgi sana ait.",
    "copy": "Amour INK Tatto Bella, hazır bir tasarımı uygulamaktan daha fazlasını hedefler. Fikrini dinler, uygulama bölgesini değerlendirir ve teninle uyumlu kişisel bir çalışma oluşturur.",
    "points": [
      "Tek kullanımlık sarf malzemeleri ve hijyenik çalışma alanı",
      "Dövme öncesinde birebir tasarım ve yerleşim görüşmesi",
      "Uygulama sonrasında bakım ve iyileşme bilgilendirmesi"
    ]
  },

  // RANDEVUDAN UYGULAMAYA KADAR OLAN SÜREÇ.
  "process": {
    "kicker": "NASIL İLERLİYOR?",
    "title": "Fikrinden uygulamaya.",
    "steps": [
      {
        "title": "Fikrini gönder",
        "copy": "İstediğin stil, ölçü, uygulama bölgesi ve varsa referans görsellerini WhatsApp’tan paylaş."
      },
      {
        "title": "Ön değerlendirme",
        "copy": "Tasarımın uygulanabilirliği, yaklaşık seans süresi ve proje detayları değerlendirilsin."
      },
      {
        "title": "Tasarımı netleştir",
        "copy": "Kompozisyon, ölçü ve yerleşim uygulama öncesinde birlikte netleştirilsin."
      },
      {
        "title": "Uygulama ve bakım",
        "copy": "Randevu gününde uygulaman tamamlansın ve gerekli bakım bilgilerini al."
      }
    ]
  },

  // SAYFA ORTASINDAKİ GÜÇLÜ İLETİŞİM ALANI.
  "conversion": {
    "eyebrow": "AKLINDA BİR DÖVME FİKRİ Mİ VAR?",
    "title": "Fikrini gönder. Sana özel tasarlayalım.",
    "copy": "Referans görselini, ölçüyü ve uygulama bölgesini WhatsApp’tan gönder; proje hakkında hızlıca bilgi al.",
    "primary": "WhatsApp’tan Yaz",
    "secondary": "Stüdyoyu Ara"
  },

  // PORTFOLYO BÖLÜMÜNÜN BAŞLIĞI.
  "galleryIntro": {
    "kicker": "AMOUR INK PORTFOLYO",
    "title": "Çizgiler kendini anlatsın.",
    "copy": "Fine line, minimal, blackwork, realism, cover-up ve piercing çalışmalarından seçkiler."
  },

  /**
   * PORTFOLYO GÖRSELLERİ:
   * Görselleri public/images klasörüne koyun.
   * Dosya adları aynı kalırsa başka kod değiştirmeniz gerekmez.
   */
  "gallery": [
    "/images/gallery-1.jpg",
    "/images/gallery-2.jpg",
    "/images/gallery-3.jpg"
  ],

  // STÜDYO STANDARTLARI BÖLÜMÜ.
  "testimonialsIntro": {
    "kicker": "AMOUR INK STANDARDI",
    "title": "İlk mesajdan son kontrole.",
    "copy": "Amour INK Tatto Bella’da tasarım, iletişim, uygulama ve bakım sürecinde önem verilen temel noktalar."
  },

  /**
   * Gerçek müşteri yorumları bulunmadığı için sahte yorum yazılmamıştır.
   * Bu alan stüdyonun çalışma prensiplerini anlatır.
   * İsterseniz daha sonra gerçek müşteri yorumlarıyla değiştirebilirsiniz.
   */
  "testimonials": [
    {
      "name": "Kişisel Tasarım",
      "quote": "“Her proje, kişinin fikri ve uygulama bölgesi değerlendirilerek özel olarak planlanır.”"
    },
    {
      "name": "Hijyen",
      "quote": "“Uygulama sürecinde hijyen, doğru ekipman kullanımı ve çalışma alanı düzeni önceliklidir.”"
    },
    {
      "name": "Bakım Bilgisi",
      "quote": "“Dövme veya piercing uygulamasından sonra iyileşme süreci için gerekli bakım bilgileri paylaşılır.”"
    }
  ],

  // SIK SORULAN SORULAR.
  "faq": {
    "kicker": "RANDEVU REHBERİ",
    "title": "Randevu almadan önce.",
    "copy": "Dövme fiyatı, tasarım, piercing, cover-up ve bakım süreci hakkında en çok sorulan sorular.",
    "items": [
      {
        "question": "Dövme fiyatı nasıl belirleniyor?",
        "answer": "Fiyat; tasarımın ölçüsü, uygulama bölgesi, detay seviyesi, kullanılacak teknik ve tahmini seans süresine göre belirlenir. Referans görselinizi WhatsApp’tan göndererek bilgi alabilirsiniz."
      },
      {
        "question": "Kendi çizimimi veya referansımı gönderebilir miyim?",
        "answer": "Evet. Referanslar istediğiniz tarzı anlamaya yardımcı olur. Tasarım uygulama öncesinde vücut yapınıza ve istediğiniz ölçüye göre yeniden değerlendirilir."
      },
      {
        "question": "Cover-up için nasıl bilgi alabilirim?",
        "answer": "Eski dövmenizin gün ışığında çekilmiş net bir fotoğrafını, yaklaşık ölçüsünü ve kapatmak istediğiniz bölgeyi WhatsApp’tan gönderebilirsiniz."
      },
      {
        "question": "Piercing sonrasında bakım bilgisi veriliyor mu?",
        "answer": "Evet. Piercing uygulamasından sonra bölgeye uygun temizlik, bakım ve iyileşme süreci hakkında bilgi paylaşılır."
      },
      {
        "question": "Randevu almak için ne yapmalıyım?",
        "answer": "Telefon veya WhatsApp üzerinden ulaşarak istediğiniz işlem, uygun tarih ve proje detayları hakkında bilgi alabilirsiniz."
      }
    ]
  },

  /**
   * İLETİŞİM BİLGİLERİ:
   * WhatsApp numarası sadece rakamlardan oluşmalıdır.
   * E-posta bilgisi doğrulanamadığı için boş bırakılmıştır.
   */
  "contact": {
    "phone": "+90 543 228 05 22",
    "whatsapp": "905432280522",
    "email": "",
    "address": "Avsallar Mahallesi, Söğüt Caddesi, Belediye İş Hanı No:1, 07410 Alanya / Antalya",
    "instagram": "@amourinktatto",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Avsallar+Mahallesi+S%C3%B6%C4%9F%C3%BCt+Caddesi+Belediye+%C4%B0%C5%9F+Han%C4%B1+No%3A1+Alanya+Antalya"
  },

  /**
   * ÇALIŞMA SAATLERİ:
   * Güncel saatler doğrulanamadığı için randevu bilgisi kullanıldı.
   */
  "hours": [
    {
      "day": "Pazartesi–Cumartesi",
      "time": "Randevu ile"
    },
    {
      "day": "Pazar",
      "time": "WhatsApp’tan bilgi alın"
    }
  ],

  // WHATSAPP’A YÖNLENDİREN PROJE VE RANDEVU FORMU.
  "form": {
    "title": "Dövme fikrini anlat.",
    "copy": "İstediğin stil, uygulama bölgesi, yaklaşık ölçü ve varsa referans görselini paylaş; talebini WhatsApp üzerinden tamamla.",
    "button": "WhatsApp’tan Randevu Al",
    "fields": [
      "Ad Soyad",
      "Telefon",
      "Dövme / Piercing İşlemi",
      "Bölge / Yaklaşık Ölçü"
    ]
  },

  /**
   * SİTENİN 3 RENK TEMASI:
   * Yukarıdaki defaultTheme alanına tema id değerini yazın.
   */
  "themes": [
    {
      "id": "noir",
      "name": "Noir",
      "preview": "#c64138",
      "colors": {
        "bg": "#0b0b0b",
        "surface": "#151413",
        "text": "#f4efe7",
        "muted": "#aaa197",
        "accent": "#c64138",
        "accent2": "#d2ad68",
        "dark": "#050505",
        "line": "#302d29"
      }
    },
    {
      "id": "bone",
      "name": "Kemik",
      "preview": "#171717",
      "colors": {
        "bg": "#eee8dc",
        "surface": "#f8f3e9",
        "text": "#181715",
        "muted": "#6f685f",
        "accent": "#8b2727",
        "accent2": "#a67c43",
        "dark": "#171615",
        "line": "#d2c7b6"
      }
    },
    {
      "id": "cobalt",
      "name": "Kobalt",
      "preview": "#4169e1",
      "colors": {
        "bg": "#080b13",
        "surface": "#101622",
        "text": "#f4f6fb",
        "muted": "#9ca7ba",
        "accent": "#4169e1",
        "accent2": "#d4a84f",
        "dark": "#04060b",
        "line": "#263145"
      }
    }
  ]
}