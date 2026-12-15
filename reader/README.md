# კითხვა: წიგნების ხმამაღლა კითხვა ინტერნეტის გარეშე

ლინკი: https://davitabashidze01-del.github.io/bp-b2/reader/

უფასო PWA აპი ტელეფონისა და კომპიუტერისთვის. რეგისტრაცია არ სჭირდება, ყველაფერი მოწყობილობაზე რჩება.

- ფორმატები: PDF (დასკანერებულიც), EPUB, Word (DOCX, DOC), PowerPoint (PPTX, PPT), ODT, ODP, RTF, HTML, FB2, TXT, ფოტოები (JPG, PNG…) და კამერით გადაღებული გვერდები
- ენა ავტომატურად ამოიცნობა: ქართული, English, Deutsch (ქართულ ტექსტში უცხო წინადადება თავისი ხმით იკითხება)
- ხმა ჩაშენებულია (Piper): მოდელი ერთხელ ჩამოიტვირთება, შემდეგ ყველაფერი ოფლაინ მუშაობს
- წიგნის შიგნით: კითხვა, შინაარსი, ტესტი (უსასრულო, წიგნის ტექსტიდან), სანიშნეები, ძებნა
- სიჩქარე, „გაიმეორე“, ჩაკეტილი ეკრანიდან მართვა, სიცხადის 3 დონე, წარმოთქმის გასწორება

## ფაილები
- `index.html`, `app.css`, `app.js`: აპი (build-ის გარეშე)
- `import.js`: ფაილიდან ტექსტის, თავებისა და ენის ამოღება
- `tts-worker.js`: ხმის შექმნა ბრაუზერში (espeak-ng + ONNX)
- `sw.js`: offline cache. ცვლილების შემდეგ გაზარდე `C` ვერსია და `?v=` ბმულები.
- `vendor/`: გარე ბიბლიოთეკები, უცვლელად

## ლიცენზიები
- ONNX Runtime Web 1.18.0: MIT
- piper-phonemize WASM (@diffusionstudio/piper-wasm 1.0.0): MIT, შეიცავს espeak-ng-ს (GPL-3.0, წყარო: github.com/espeak-ng/espeak-ng)
- Tesseract.js 6.0.1 + tesseract.js-core 6.1.2: Apache-2.0 · ენების მონაცემები (tessdata_fast: kat, eng, deu): Apache-2.0
- pdf.js 4.10.38: Apache-2.0 · mammoth 1.10.0: BSD-2-Clause · JSZip 3.10.1: MIT
- ხმები (rhasspy/piper-voices, Hugging Face): ka_GE natia, en_US lessac, de_DE thorsten. თითოეულის პირობები მის MODEL_CARD-შია; პირადი გამოყენებისთვის თავისუფალია.
