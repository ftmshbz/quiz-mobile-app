# Quiz Mobile App (Taslak)

HAC 2018 karma sorularından oluşan çoktan seçmeli test uygulaması taslağı (Expo + React Native).

## Özellikler
- Tek kategori: HAC 2018 (48 soru, 5 şık)
- Cevap sonrası doğru/yanlış geri bildirimi, skor ve ilerleme
- Sonuç ekranında yanlış sayısı
- 3'ten fazla yanlış yapan kullanıcı için 15 sn reklam ekranı (geçiş kilidi)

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
Sorular `HAC 2018.docx` kaynağından taslağa dönüştürülmüştür; doğruluk kontrolü/yeniden gruplama yapılacaktır. Reklam ekranı yer tutucudur.
