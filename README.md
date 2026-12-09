# Quiz Mobile App (Taslak)

Din, Siyer, Hac ve Sağlık kategorilerinden oluşan çoktan seçmeli test uygulaması taslağı (Expo + React Native).

## Özellikler
- Kategori listesi (Din, Siyer, Hac, Sağlık)
- Çoktan seçmeli sorular (4 seçenek)
- Cevap sonrası doğru/yanlış geri bildirimi
- İlerleme çubuğu ve skor/sonuç ekranı

## Çalıştırma
```bash
npm install
npm run start
```

## Yapı
- `App.tsx` - ekran akışı (kategori -> quiz -> sonuç)
- `src/data/categories.ts` - kategoriler ve sorular
- `src/screens/` - ekranlar
- `src/components/` - UI bileşenleri
- `src/types/` - tipler
