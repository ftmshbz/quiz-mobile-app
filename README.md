# Quiz Mobile App (Taslak)

Din, Siyer, Hac ve Sağlık kategorilerinden oluşan çoktan seçmeli test uygulaması taslağı (Expo + React Native).

## Özellikler
- 4 kategori (Din, Siyer, Hac, Sağlık), her biri 12 soru
- Her soruda 5 şık
- Cevap sonrası doğru/yanlış geri bildirimi, skor ve ilerleme
- Sonuç ekranında yanlış sayısı
- 3'ten fazla yanlış yapan kullanıcı için 15 sn reklam ekranı (diğer kategoriye geçiş kilidi)

## Çalıştırma
```bash
npm install
npm run start
```

## Yapı
- `App.tsx` - ekran akışı (kategori -> quiz -> sonuç -> reklam)
- `src/data/categories.ts` - kategoriler ve sorular
- `src/screens/` - ekranlar (`AdScreen` dahil)
- `src/components/` - UI bileşenleri
- `src/types/` - tipler

## Not
Reklam ekranı şu an yer tutucu (15 sn sayaç). Gerçek reklam için AdMob/SDK entegrasyonu eklenmelidir.
