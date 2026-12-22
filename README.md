# UpLevel: ბიზნეს ინგლისური B2

უფასო PWA აპი: დონის ტესტი, ეტაპობრივი გზა (საფუძველი + Unit 1–8 + ფინალი), 1024 სიტყვა/ფრაზა,
გრამატიკა ქართული ახსნით, „ააწყე წინადადება“, თარგმანი, ლაპარაკი, ტექსტის გააზრება, წერითი დავალებები,
გამოცდის სიმულაცია, რეალური პროგრესი. მუშაობს offline-ც.

ლინკი (Google-ში არ ჩანს, noindex): https://davitabashidze01-del.github.io/nextlevel/

## ფაილები
- `index.html`, `app.css`, `app.js`: აპი (build-ის გარეშე)
- `data.js`: გენერირებულია `python3 src/merge.py`-ით, ხელით არ შეცვალო
- `src/vocab_*.json`: თემატური სიტყვები `[term, ქართული, example]`
- `src/read_*.json`: ტექსტები კითხვებით · `src/write.json`: წერითი დავალებები · `src/core.json`: დონის ტესტი და საფუძველი
- `src/base_*.json`: იუნიტების მასალა (Units 1–8)
- `sw.js`: offline cache. ცვლილების შემდეგ გაზარდე `C` ვერსია და `?v=` index.html-ში.

## ცვლილება
1. შეცვალე `src/*.json` ან `app.js`
2. `python3 src/merge.py`
3. commit და push `main`-ზე. GitHub Pages 1–2 წუთში განახლდება.

## კითხვა (`reader/`)
წიგნების ხმამაღლა კითხვის აპი, ინტერნეტისა და რეგისტრაციის გარეშე: https://davitabashidze01-del.github.io/bp-b2/reader/ · დეტალები: `reader/README.md`.

## ბეჭდვა (`typing/`)
ტერმინების, განმარტებებისა და ტექსტების ბეჭდვის ვარჯიში: https://davitabashidze01-del.github.io/bp-b2/typing/ · დეტალები: `typing/README.md`.
