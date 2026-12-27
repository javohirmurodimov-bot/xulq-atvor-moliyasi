# Xulq-atvor moliyasi – og‘zaki nazoratga tayyorgarlik

70 variant (210 savol) va 60 atama. Bilet torting, ovozda yoki yozib javob bering, sayt javobni tekshirib ball qo‘yadi.

- Sayt bitta fayldan iborat (`docs/index.html`), serveri yo‘q. Natijalar faqat brauzerda saqlanadi.
- Baho qoidalar asosida qo‘yiladi: 75 ball mazmun, 15 ball to‘liqlik, 10 ball sabab va misol. Bu taxminiy baho.
- Javoblar fan darsligi va ma’ruzalarga tayanadi, nazariya va raqamlar xalqaro manbalar bilan solishtirilgan (`data/manbalar.txt`).
- Har savolda “Ustoz so‘rasa” bo‘limi bor: hayotiy misol va ikkita qo‘shimcha savol javobi bilan (`data/ustoz1–5.txt`). Misollar tushuntirish uchun tuzilgan, ism va summalar shartli; bahoga ta’sir qilmaydi.

```
node build.js   # data + src -> docs/index.html
node test.js    # tekshiruvlar
```

Ovoz: `docs/a/<ovoz>/<matn kodi>.mp3`, fayl nomi matndan hisoblanadi (`src/voice.js`). Matn o‘zgarsa, shu gapning ovozi ham qayta yaratiladi, aks holda `node test.js` xato beradi.

Madina va Sardor – Microsoft Edge ovozlari (`uz-UZ-MadinaNeural`, `uz-UZ-SardorNeural`). Yozuvlar norasmiy [edge-tts](https://github.com/rany2/edge-tts) dasturi bilan bir marta yaratilgan va faqat notijorat o‘quv maqsadida ishlatiladi. Loyiha Microsoft bilan bog‘liq emas.

Shrift: Mona Sans (SIL Open Font License, `docs/f/OFL.txt`).

Sayt: https://javohirmurodimov-bot.github.io/xulq-atvor-moliyasi/
