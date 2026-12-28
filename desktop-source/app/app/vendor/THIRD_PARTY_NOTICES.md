# Third-party notices / Üçüncü taraf bildirimleri

Bu bildirimler yalnızca aşağıdaki dağıtılan üçüncü taraf bileşenlerini kapsar; AZiL'in özgün koduna veya harita verilerine genel bir lisans vermez.

| Dosya | Kaynak/sürüm | Lisans |
|---|---|---|
| leaflet.js, leaflet.css | [Leaflet 1.9.4](https://www.npmjs.com/package/leaflet/v/1.9.4) | BSD-2-Clause; `LEAFLET-1.9.4-LICENSE` |
| fflate.js | [fflate 0.8.2](https://www.npmjs.com/package/fflate/v/0.8.2) | MIT; `FFLATE-0.8.2-LICENSE` |
| jsqr.js | [jsQR 1.4.0](https://www.npmjs.com/package/jsqr/v/1.4.0) | Apache-2.0; `JSQR-1.4.0-LICENSE` |
| qrcode.js | [qrcode-generator 1.4.4](https://www.npmjs.com/package/qrcode-generator/v/1.4.4) | MIT; `QRCODE-GENERATOR-LICENSE` |
| proj4.js | [Proj4js 2.12.1](https://github.com/proj4js/proj4js/tree/2.12.1) | MIT; mevcut `PROJ4-LICENSE.md` |
| turf.js | [Turf 7.2.0](https://www.npmjs.com/package/@turf/turf/v/7.2.0) | MIT; `TURF-LICENSE`; mevcut gömülü bildirimleri koruyun |
| trystero.js | [Trystero](https://github.com/dmotz/trystero) (paketlenmiş core/nostr; kesin sürüm teyit edilmedi) | MIT; `TRYSTERO-LICENSE` |
| trystero.js içindeki @noble/secp256k1 | [noble-secp256k1](https://github.com/paulmillr/noble-secp256k1) | MIT; `SECP256K1-LICENSE` |

Leaflet, fflate, jsQR, qrcode-generator ve Turf dosyaları yukarıdaki npm sürümleriyle bayt düzeyinde eşleşir. QR kod lisans metni [upstream LICENSE](https://github.com/kazuhikoarase/qrcode-generator/blob/master/LICENSE) ve dağıtılan dosyanın telif başlığıyla uyumludur. Trystero ve secp256k1 lisansları, aynı trystero.js dosyası bulunan önceki kaynak ZIP arşivinden korunarak aktarılmıştır; bunların kesin bağımlılık sürümleri ve tüm transitif bildirimleri yeni derlemeden önce doğrulanmalıdır.

Yeni paketler ve sürümler bu lisans dosyalarını ve bağımlılıkların geçerli telif bildirimlerini içermelidir. Eski paketlerin bu eklemeleri içerdiği varsayılmamalıdır. Veri kaynağı ve koşulları için [SOURCES.md](../data/SOURCES.md) ayrı değerlendirilmeli; yeniden kullanım izni doğrulanmamış havza geometrilerinin yeni paketlerde yayımlanmasından önce koşullar netleştirilmelidir. OpenStreetMap veri lisansı ve atfı ayrıca korunur.
