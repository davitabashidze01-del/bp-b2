# ბეჭდვის ვარჯიში

ბიზნეს ინგლისურის (Unit 1–8) ბეჭდვა: ღია ფერის ტექსტი ანათებს, როცა ასოს აკრეფ. PWA: ყენდება ტელეფონზე და კომპიუტერზე, მუშაობს offline.

ორი სავარჯიშო: სიტყვა და მისი ინგლისური განმარტება; ტექსტები და writing-ის ნიმუშები. ბეჭდვა ინგლისურად ან ქართულად, ტექსტი ჩანს ან დამალულია („ზეპირად“).

- `index.html`, `app.css`, `app.js`: აპი (build-ის გარეშე)
- `data.js`: გენერირებულია, ხელით არ შეცვალო. `node typing/src/build_data.js` (საჭიროა `business-english` რეპო `bp-b2`-ის გვერდით)
- `src/defs.txt`: განმარტებები `unit|term = definition` · `src/deck.json`: პრეზენტაციების ტერმინები · `src/book_writing.json`: წიგნის writing დავალებები
- `sw.js`: offline cache. ცვლილების შემდეგ გაზარდე `C` და `V` აქ და `?v=` index.html-ში.

`main`-ში მოხვედრის შემდეგ: https://davitabashidze01-del.github.io/bp-b2/typing/
