# Dağıtım durumu / Distribution status

28 Aralık 2026 — Önceki paketler için kaynak/lisans incelemesi nedeniyle yeni Windows dağıtımları ve eski sürümleri yeniden yayımlayan iş akışları geçici olarak duraklatıldı.

- Arşivdeki eski `AZiL_Arazi_Atlasi_Masaustu_0_2_QR.zip` güncel kaynak ağacından kaldırıldı; özgün arşiv yedeği korundu. Git commit geçmişine müdahale edilmedi.
- [Veri kaynakları](desktop-source/app/app/data/SOURCES.md) belgesinde açıklanan SYGM havza geometrilerinin açık yeniden kullanım izni doğrulanana kadar bunları ve bu sınırlarla kesilmiş katmanları yeni yayımlanan pakete eklemeyin. OSM verileri ayrıca ODbL koşullarına tabidir.
- [Üçüncü taraf lisans bildirimleri](desktop-source/app/app/vendor/THIRD_PARTY_NOTICES.md) mevcut kaynak ağacında korunur. Paketleme sırasında dağıtılan bağımlılıkların lisansları ve tüm bildirimleri ayrıca doğrulanmalıdır.
- Uygulamanın kaynak kodu, yerel arşiv biçimi ve kullanıcıların mevcut saha kayıtları bu işleme dahil değildir.
- Yeni sürüm ancak izinli veya sentetik veri, eksiksiz üçüncü taraf bildirimleri, temiz derleme ve testlerle yayımlanmalıdır. Eski paketlerden doğrudan yeniden yayımlama yapılmamalıdır.
