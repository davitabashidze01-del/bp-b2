/* Deutsch A1–A2: content. Lines are "Deutsch = ქართული". */
const CATS_RAW = [
{id:'greet',g:'com',t:'მისალმება და თავაზიანობა',de:'Begrüßung',
w:`Hallo = გამარჯობა
Guten Morgen = დილა მშვიდობისა
Guten Tag = გამარჯობა (დღისით)
Guten Abend = საღამო მშვიდობისა
Gute Nacht = ღამე მშვიდობისა
Tschüss = ნახვამდის (არაფორმალურად)
Auf Wiedersehen = ნახვამდის
Bis bald = მალე გნახავ
Bis morgen = ხვალამდე
Danke = მადლობა
Danke schön = დიდი მადლობა
Bitte = გთხოვთ / არაფრის
Entschuldigung = უკაცრავად
ja = კი
nein = არა
der Herr = ბატონი
die Frau = ქალბატონი / ქალი
gut = კარგი / კარგად
schlecht = ცუდი / ცუდად
sehr = ძალიან
auch = ასევე
und = და
aber = მაგრამ
oder = ან
willkommen = კეთილი იყოს თქვენი მობრძანება`,
p:`Wie geht es Ihnen? = როგორ ბრძანდებით?
Wie geht's? = როგორ ხარ?
Mir geht es gut, danke. = კარგად ვარ, მადლობა.
Und dir? = შენ?
Freut mich! = სასიამოვნოა!
Schönen Tag noch! = კარგ დღეს გისურვებ!
Wie bitte? = უკაცრავად, ვერ გავიგე?
Ich verstehe nicht. = არ მესმის.
Können Sie das wiederholen? = შეგიძლიათ გაიმეოროთ?
Sprechen Sie Englisch? = ინგლისურად ლაპარაკობთ?
Langsamer, bitte. = უფრო ნელა, თუ შეიძლება.
Was bedeutet das? = რას ნიშნავს ეს?`},
{id:'intro',g:'com',t:'თავის წარდგენა',de:'Sich vorstellen',
w:`der Name = სახელი
der Vorname = სახელი (პირადი)
der Nachname = გვარი
das Alter = ასაკი
das Land = ქვეყანა
die Stadt = ქალაქი
die Sprache = ენა
der Beruf = პროფესია
die Adresse = მისამართი
die Telefonnummer = ტელეფონის ნომერი
die E-Mail = ელფოსტა
heißen = ერქმევა (სახელად)
kommen = მოსვლა
wohnen = ცხოვრება (სადმე)
sprechen = ლაპარაკი
lernen = სწავლა
arbeiten = მუშაობა
studieren = სწავლა (უნივერსიტეტში)
verheiratet = დაქორწინებული
ledig = დაუქორწინებელი
Georgien = საქართველო
Deutschland = გერმანია
Georgisch = ქართული ენა
Deutsch = გერმანული ენა
Englisch = ინგლისური ენა
der Student = სტუდენტი
die Studentin = სტუდენტი (ქალი)
geboren = დაბადებული
das Hobby = ჰობი
ein bisschen = ცოტა`,
p:`Ich heiße Nino. = მე ნინო მქვია.
Mein Name ist Giorgi Beridze. = ჩემი სახელია გიორგი ბერიძე.
Ich komme aus Georgien. = საქართველოდან ვარ.
Ich wohne in Tiflis. = თბილისში ვცხოვრობ.
Ich bin 25 Jahre alt. = 25 წლის ვარ.
Ich bin Ingenieur von Beruf. = პროფესიით ინჟინერი ვარ.
Ich spreche Georgisch und ein bisschen Deutsch. = ვლაპარაკობ ქართულად და ცოტა გერმანულად.
Ich lerne Deutsch. = გერმანულს ვსწავლობ.
Meine Hobbys sind Fußball und Musik. = ჩემი ჰობია ფეხბურთი და მუსიკა.
Wie heißen Sie? = რა გქვიათ?
Woher kommst du? = საიდან ხარ?
Wo wohnen Sie? = სად ცხოვრობთ?
Was machst du beruflich? = რას საქმიანობ?
Wie alt bist du? = რამდენი წლის ხარ?
Wie ist Ihre Telefonnummer? = რა არის თქვენი ტელეფონის ნომერი?`},
{id:'opinion',g:'com',t:'აზრის გამოთქმა',de:'Meinung äußern',
w:`die Meinung = აზრი
finden = პოვნა / მიჩნევა
glauben = ფიქრი / დაჯერება
denken = ფიქრი
meinen = აზრის ქონა
richtig = სწორი
falsch = არასწორი
wichtig = მნიშვნელოვანი
interessant = საინტერესო
langweilig = მოსაწყენი
toll = მშვენიერი
schlimm = ცუდი / საშინელი
einverstanden = თანახმა
natürlich = რა თქმა უნდა
besser = უკეთესი
lieber = უფრო (მირჩევნია)
der Vorteil = უპირატესობა
der Nachteil = ნაკლი
weil = რადგან
deshalb = ამიტომ
dass = რომ
sicher = დარწმუნებული / უსაფრთხო`,
p:`Ich finde das gut. = ეს კარგად მიმაჩნია.
Ich finde das nicht so gut. = ეს არც ისე კარგად მიმაჩნია.
Meiner Meinung nach ist das zu teuer. = ჩემი აზრით, ეს ძალიან ძვირია.
Ich glaube, dass du recht hast. = მგონი, მართალი ხარ.
Das stimmt. = ეს მართალია.
Das stimmt nicht. = ეს არ არის მართალი.
Ich bin dafür. = მომხრე ვარ.
Ich bin dagegen. = წინააღმდეგი ვარ.
Ich bin einverstanden. = თანახმა ვარ.
Ich bin nicht sicher. = დარწმუნებული არ ვარ.
Was denkst du? = შენ რას ფიქრობ?
Wie findest du das? = რას ფიქრობ ამაზე?
Mir gefällt die Stadt sehr. = ქალაქი ძალიან მომწონს.
Ich trinke lieber Tee als Kaffee. = ყავას ჩაი მირჩევნია.
Einerseits ist es billig, andererseits ist es weit. = ერთი მხრივ იაფია, მეორე მხრივ შორსაა.
Das ist eine gute Idee. = ეს კარგი იდეაა.`},
{id:'request',g:'com',t:'თხოვნა და პასუხი',de:'Bitten und antworten',
w:`bitten = თხოვნა
die Bitte = თხოვნა
helfen = დახმარება
die Hilfe = დახმარება
können = შეძლება
dürfen = ნებართვის ქონა
möchten = მინდა (თავაზიანად)
geben = მიცემა
zeigen = ჩვენება
erklären = ახსნა
wiederholen = გამეორება
leihen = თხოვება (ნივთის)
öffnen = გაღება
schließen = დაკეტვა
warten = ლოდინი
klar = გასაგებია
kein Problem = პრობლემა არაა
gleich = ახლავე / იგივე
sofort = დაუყოვნებლივ
leider = სამწუხაროდ
gern = სიამოვნებით`,
p:`Können Sie mir bitte helfen? = შეგიძლიათ დამეხმაროთ?
Könnten Sie das Fenster öffnen? = ხომ ვერ გააღებდით ფანჯარას?
Darf ich hier sitzen? = შეიძლება აქ დავჯდე?
Darf ich Sie etwas fragen? = შეიძლება რამე გკითხოთ?
Würden Sie mir das bitte erklären? = ხომ ვერ ამიხსნიდით ამას?
Kannst du mir deinen Stift leihen? = კალამს მათხოვებ?
Ja, gern. = კი, სიამოვნებით.
Natürlich, kein Problem. = რა თქმა უნდა, პრობლემა არაა.
Einen Moment, bitte. = ერთი წუთით.
Tut mir leid, das geht leider nicht. = ბოდიში, სამწუხაროდ ეს შეუძლებელია.
Leider habe ich keine Zeit. = სამწუხაროდ, დრო არ მაქვს.
Vielen Dank für Ihre Hilfe! = დიდი მადლობა დახმარებისთვის!
Gern geschehen. = არაფრის.
Was kann ich für Sie tun? = რით შემიძლია დაგეხმაროთ?`},
{id:'restaurant',g:'sit',t:'რესტორანი და კაფე',de:'Im Restaurant',
w:`das Restaurant = რესტორანი
das Café = კაფე
der Kellner = მიმტანი
die Kellnerin = მიმტანი (ქალი)
die Speisekarte = მენიუ
der Tisch = მაგიდა
der Stuhl = სკამი
die Rechnung = ანგარიში
das Trinkgeld = ჩაის ფული
die Vorspeise = საწყისი კერძი
die Hauptspeise = მთავარი კერძი
die Nachspeise = დესერტი
das Getränk = სასმელი
das Glas = ჭიქა
die Tasse = ფინჯანი
der Teller = თეფში
die Gabel = ჩანგალი
das Messer = დანა
der Löffel = კოვზი
bestellen = შეკვეთა
bezahlen = გადახდა
reservieren = დაჯავშნა
frei = თავისუფალი
besetzt = დაკავებული
bar = ნაღდით
zusammen = ერთად
getrennt = ცალ-ცალკე
scharf = ცხარე
süß = ტკბილი
warm = თბილი
kalt = ცივი`,
p:`Ich möchte einen Tisch für zwei Personen reservieren. = მინდა ორ კაცზე მაგიდის დაჯავშნა.
Ist dieser Tisch frei? = ეს მაგიდა თავისუფალია?
Die Speisekarte, bitte. = მენიუ, თუ შეიძლება.
Was möchten Sie trinken? = რას დალევთ?
Was empfehlen Sie? = რას გვირჩევთ?
Ich nehme die Suppe. = წვნიანს ავიღებ.
Ich hätte gern ein Glas Wasser. = ერთი ჭიქა წყალი მინდა.
Für mich einen Kaffee, bitte. = ჩემთვის ერთი ყავა, თუ შეიძლება.
Ohne Zucker, bitte. = შაქრის გარეშე, თუ შეიძლება.
Ist das scharf? = ცხარეა?
Die Rechnung, bitte. = ანგარიში, თუ შეიძლება.
Zusammen oder getrennt? = ერთად თუ ცალ-ცალკე?
Kann ich mit Karte zahlen? = ბარათით შემიძლია გადახდა?
Stimmt so. = ხურდა დაიტოვეთ.
Guten Appetit! = გემრიელად მიირთვით!
Hat es Ihnen geschmeckt? = მოგეწონათ კერძი?`},
{id:'shop',g:'sit',t:'მაღაზია და საყიდლები',de:'Einkaufen',
w:`der Supermarkt = სუპერმარკეტი
das Geschäft = მაღაზია
die Kasse = სალარო
der Preis = ფასი
das Angebot = აქცია / შეთავაზება
die Tüte = პარკი
die Flasche = ბოთლი
die Packung = შეკვრა
das Kilo = კილო
das Stück = ცალი
die Quittung = ქვითარი
das Wechselgeld = ხურდა
kaufen = ყიდვა
verkaufen = გაყიდვა
kosten = ღირება
brauchen = საჭიროება
suchen = ძებნა
nehmen = აღება
billig = იაფი
teuer = ძვირი
geöffnet = ღიაა
geschlossen = დაკეტილია
die Größe = ზომა
anprobieren = მოზომება
die Umkleidekabine = გამოსაცვლელი ოთახი
umtauschen = გადაცვლა`,
p:`Kann ich Ihnen helfen? = რით შემიძლია დაგეხმაროთ?
Ich suche eine Jacke. = ქურთუკს ვეძებ.
Ich schaue nur, danke. = მხოლოდ ვათვალიერებ, მადლობა.
Wo finde ich Milch? = სად ვიპოვო რძე?
Was kostet das? = რა ღირს ეს?
Das ist zu teuer. = ეს ძალიან ძვირია.
Haben Sie das eine Nummer größer? = ერთი ზომით დიდი გაქვთ?
Kann ich das anprobieren? = შემიძლია მოვიზომო?
Ich nehme das. = ამას ავიღებ.
Brauchen Sie eine Tüte? = პარკი გჭირდებათ?
Ein Kilo Äpfel, bitte. = ერთი კილო ვაშლი, თუ შეიძლება.
Sonst noch etwas? = კიდევ რამე?
Nein danke, das ist alles. = არა, მადლობა, სულ ეს არის.
Kann ich das umtauschen? = შემიძლია ეს გადავცვალო?
Wann haben Sie geöffnet? = როდის ხართ ღია?`},
{id:'airport',g:'sit',t:'აეროპორტი და თვითმფრინავი',de:'Am Flughafen',
w:`der Flughafen = აეროპორტი
das Flugzeug = თვითმფრინავი
der Flug = ფრენა / რეისი
das Ticket = ბილეთი
die Bordkarte = ჩასხდომის ბარათი
der Reisepass = პასპორტი
der Koffer = ჩემოდანი
das Gepäck = ბარგი
das Handgepäck = ხელბარგი
der Schalter = დახლი
der Abflug = გაფრენა
die Ankunft = ჩამოფრენა
das Gate = გასასვლელი (გეითი)
der Sitzplatz = ადგილი
der Fensterplatz = ადგილი ფანჯარასთან
der Gangplatz = ადგილი დერეფანთან
die Verspätung = დაგვიანება
der Zoll = საბაჟო
die Passkontrolle = საპასპორტო კონტროლი
einchecken = რეგისტრაციის გავლა
abfliegen = გაფრენა
landen = დაჯდომა (თვითმფრინავის)
umsteigen = გადაჯდომა
der Notausgang = საავარიო გასასვლელი
der Flugbegleiter = ბორტგამცილებელი
pünktlich = დროულად
verloren = დაკარგული`,
p:`Wo ist der Check-in-Schalter? = სად არის სარეგისტრაციო დახლი?
Ihren Reisepass, bitte. = თქვენი პასპორტი, თუ შეიძლება.
Ich habe einen Koffer und ein Handgepäck. = ერთი ჩემოდანი და ერთი ხელბარგი მაქვს.
Einen Fensterplatz, bitte. = ფანჯარასთან ადგილი, თუ შეიძლება.
Wann ist das Boarding? = როდის იწყება ჩასხდომა?
Der Flug hat eine Stunde Verspätung. = რეისი ერთი საათით აგვიანებს.
Von welchem Gate fliegt der Flug nach Berlin? = ბერლინის რეისი რომელი გასასვლელიდან გადის?
Bitte schnallen Sie sich an. = გთხოვთ, შეიკრათ ღვედები.
Kann ich bitte ein Wasser haben? = შეიძლება ერთი წყალი?
Mein Koffer ist nicht angekommen. = ჩემი ჩემოდანი არ ჩამოვიდა.
Haben Sie etwas zu verzollen? = დეკლარირების საგანი გაქვთ?
Ich bin als Tourist hier. = აქ ტურისტად ვარ.
Ich bleibe zwei Wochen. = ორ კვირას დავრჩები.
Wo muss ich umsteigen? = სად უნდა გადავჯდე?`},
{id:'hotel',g:'sit',t:'სასტუმრო',de:'Im Hotel',
w:`das Hotel = სასტუმრო
die Rezeption = მიმღები (რეცეფცია)
das Zimmer = ოთახი
das Einzelzimmer = ერთადგილიანი ოთახი
das Doppelzimmer = ორადგილიანი ოთახი
der Schlüssel = გასაღები
die Reservierung = ჯავშანი
das Bett = საწოლი
die Dusche = შხაპი
das Handtuch = პირსახოცი
der Aufzug = ლიფტი
der Stock = სართული
die Heizung = გათბობა
die Klimaanlage = კონდიციონერი
das WLAN = Wi-Fi
das Passwort = პაროლი
auschecken = სასტუმროდან გაწერა
kaputt = გაფუჭებული
laut = ხმამაღალი / ხმაურიანი
ruhig = მშვიდი
sauber = სუფთა
schmutzig = ჭუჭყიანი`,
p:`Ich habe ein Zimmer reserviert. = ოთახი მაქვს დაჯავშნილი.
Auf welchen Namen? = ვის სახელზე?
Haben Sie noch ein Zimmer frei? = კიდევ გაქვთ თავისუფალი ოთახი?
Für wie viele Nächte? = რამდენი ღამით?
Was kostet ein Doppelzimmer pro Nacht? = რა ღირს ორადგილიანი ოთახი ერთი ღამე?
Ist das Frühstück inklusive? = საუზმე შედის ფასში?
Wie ist das WLAN-Passwort? = რა არის Wi-Fi-ს პაროლი?
Die Dusche ist kaputt. = შხაპი გაფუჭებულია.
Das Zimmer ist zu laut. = ოთახი ძალიან ხმაურიანია.
Bis wann muss ich auschecken? = რომელ საათამდე უნდა გავეწერო?
Kann ich mein Gepäck hier lassen? = შემიძლია ბარგი აქ დავტოვო?`},
{id:'transport',g:'sit',t:'ტრანსპორტი და სადგური',de:'Unterwegs',
w:`der Bahnhof = რკინიგზის სადგური
der Zug = მატარებელი
der Bus = ავტობუსი
die U-Bahn = მეტრო
die Straßenbahn = ტრამვაი
das Taxi = ტაქსი
das Auto = მანქანა
das Fahrrad = ველოსიპედი
die Haltestelle = გაჩერება
das Gleis = ბაქანი
die Fahrkarte = მგზავრობის ბილეთი
der Fahrplan = განრიგი
die Abfahrt = გასვლა
einsteigen = ჩაჯდომა
aussteigen = ჩამოსვლა (ტრანსპორტიდან)
fahren = მგზავრობა / ტარება
die Fahrt = მგზავრობა
hin und zurück = იქით და უკან
einfach = ცალმხრივი / მარტივი
direkt = პირდაპირ
die Richtung = მიმართულება
der Automat = ავტომატი`,
p:`Eine Fahrkarte nach München, bitte. = ერთი ბილეთი მიუნხენამდე, თუ შეიძლება.
Einfach oder hin und zurück? = ცალმხრივი თუ ორმხრივი?
Von welchem Gleis fährt der Zug? = რომელი ბაქნიდან გადის მატარებელი?
Wann fährt der nächste Bus? = როდის გადის შემდეგი ავტობუსი?
Hält dieser Bus am Bahnhof? = ეს ავტობუსი სადგურთან ჩერდება?
Wo muss ich aussteigen? = სად უნდა ჩამოვიდე?
Zum Flughafen, bitte. = აეროპორტში, თუ შეიძლება.
Wie lange dauert die Fahrt? = რამდენ ხანს გრძელდება მგზავრობა?`},
{id:'city',g:'sit',t:'ქალაქი და გზის კითხვა',de:'In der Stadt',
w:`die Straße = ქუჩა
der Platz = მოედანი / ადგილი
die Kreuzung = გზაჯვარედინი
die Ampel = შუქნიშანი
die Brücke = ხიდი
die Kirche = ეკლესია
das Museum = მუზეუმი
der Park = პარკი
das Kino = კინო
die Post = ფოსტა
die Apotheke = აფთიაქი
das Krankenhaus = საავადმყოფო
die Polizei = პოლიცია
die Schule = სკოლა
links = მარცხნივ
rechts = მარჯვნივ
geradeaus = პირდაპირ
hier = აქ
dort = იქ
nah = ახლოს
weit = შორს
gegenüber = მოპირდაპირე მხარეს
neben = გვერდით
zwischen = შორის
hinter = უკან
vor = წინ
die Ecke = კუთხე`,
p:`Entschuldigung, wo ist der Bahnhof? = უკაცრავად, სად არის სადგური?
Wie komme ich zum Museum? = როგორ მივიდე მუზეუმამდე?
Gehen Sie geradeaus und dann links. = იარეთ პირდაპირ და მერე მარცხნივ.
Nehmen Sie die zweite Straße rechts. = მეორე ქუჩაზე მარჯვნივ გადაუხვიეთ.
Ist das weit von hier? = შორსაა აქედან?
Das sind nur fünf Minuten zu Fuß. = ფეხით მხოლოდ ხუთი წუთია.
Die Apotheke ist neben der Bank. = აფთიაქი ბანკის გვერდითაა.
Ich habe mich verlaufen. = გზა ამებნა.`},
{id:'doctor',g:'sit',t:'ექიმი და აფთიაქი',de:'Beim Arzt',
w:`der Arzt = ექიმი
die Ärztin = ექიმი (ქალი)
die Praxis = ექიმის კაბინეტი
der Termin = ვიზიტი / დათქმული დრო
der Körper = სხეული
der Kopf = თავი
der Hals = ყელი
der Bauch = მუცელი
der Rücken = ზურგი
der Arm = მკლავი
die Hand = ხელი
das Bein = ფეხი
der Fuß = ტერფი
das Auge = თვალი
das Ohr = ყური
der Zahn = კბილი
die Nase = ცხვირი
der Mund = პირი
die Schmerzen = ტკივილი
das Fieber = სიცხე
der Husten = ხველა
die Erkältung = გაციება
krank = ავად
gesund = ჯანმრთელი
das Medikament = წამალი
die Tablette = აბი
das Rezept = რეცეპტი
der Notfall = გადაუდებელი შემთხვევა
wehtun = ტკივილი (მტკივა)
müde = დაღლილი`,
p:`Ich möchte einen Termin machen. = მინდა ვიზიტზე ჩავეწერო.
Was fehlt Ihnen? = რა გაწუხებთ?
Ich habe Kopfschmerzen. = თავი მტკივა.
Mir tut der Bauch weh. = მუცელი მტკივა.
Ich habe seit zwei Tagen Fieber. = ორი დღეა სიცხე მაქვს.
Ich bin erkältet. = გაციებული ვარ.
Ich bin allergisch gegen Penicillin. = პენიცილინზე ალერგია მაქვს.
Nehmen Sie dreimal täglich eine Tablette. = დღეში სამჯერ თითო აბი მიიღეთ.
Haben Sie etwas gegen Husten? = ხველის საწინააღმდეგო რამე გაქვთ?
Brauche ich ein Rezept? = რეცეპტი მჭირდება?
Gute Besserung! = გამოჯანმრთელებას გისურვებ!
Rufen Sie einen Krankenwagen! = სასწრაფო გამოიძახეთ!`},
{id:'bank',g:'sit',t:'ბანკი და ფოსტა',de:'Bank und Post',
w:`die Bank = ბანკი
das Konto = საბანკო ანგარიში
die Karte = ბარათი
der Geldautomat = ბანკომატი
das Geld = ფული
das Bargeld = ნაღდი ფული
die Gebühr = საკომისიო
überweisen = გადარიცხვა
abheben = ფულის გამოტანა
wechseln = გადაცვლა (ვალუტის)
die Unterschrift = ხელმოწერა
das Formular = ფორმა (ბლანკი)
ausfüllen = შევსება
unterschreiben = ხელის მოწერა
der Brief = წერილი
das Paket = ამანათი
die Briefmarke = მარკა
schicken = გაგზავნა
der Ausweis = პირადობის მოწმობა`,
p:`Ich möchte ein Konto eröffnen. = მინდა ანგარიშის გახსნა.
Ich möchte Geld wechseln. = ფულის გადაცვლა მინდა.
Wo ist der nächste Geldautomat? = სად არის უახლოესი ბანკომატი?
Füllen Sie bitte dieses Formular aus. = გთხოვთ, შეავსოთ ეს ფორმა.
Unterschreiben Sie hier, bitte. = აქ მოაწერეთ ხელი, თუ შეიძლება.
Ich möchte dieses Paket nach Georgien schicken. = ამ ამანათის საქართველოში გაგზავნა მინდა.
Was kostet eine Briefmarke? = რა ღირს მარკა?`},
{id:'work',g:'sit',t:'სამსახური',de:'Arbeit',
w:`die Arbeit = სამუშაო
die Firma = ფირმა
das Büro = ოფისი
der Chef = უფროსი
die Chefin = უფროსი (ქალი)
der Kollege = კოლეგა
die Kollegin = კოლეგა (ქალი)
das Gehalt = ხელფასი
die Besprechung = თათბირი
die Pause = შესვენება
der Urlaub = შვებულება
die Bewerbung = განაცხადი სამსახურზე
die Stelle = თანამდებობა / ვაკანსია
der Lehrer = მასწავლებელი
der Ingenieur = ინჟინერი
der Verkäufer = გამყიდველი
der Koch = მზარეული
der Fahrer = მძღოლი
der Computer = კომპიუტერი
verdienen = გამომუშავება
anfangen = დაწყება
aufhören = შეწყვეტა`,
p:`Ich arbeite als Programmierer. = პროგრამისტად ვმუშაობ.
Ich arbeite bei einer Bank. = ბანკში ვმუშაობ.
Ich arbeite von neun bis fünf. = ცხრიდან ხუთამდე ვმუშაობ.
Meine Arbeit macht mir Spaß. = ჩემი სამუშაო მსიამოვნებს.
Ich habe nächste Woche Urlaub. = შემდეგ კვირას შვებულებაში ვარ.
Ich suche eine neue Stelle. = ახალ სამსახურს ვეძებ.`},
{id:'home',g:'sit',t:'სახლი და ბინა',de:'Wohnen',
w:`die Wohnung = ბინა
das Haus = სახლი
die Küche = სამზარეულო
das Schlafzimmer = საძინებელი
das Wohnzimmer = მისაღები ოთახი
das Badezimmer = სააბაზანო
der Balkon = აივანი
die Tür = კარი
das Fenster = ფანჯარა
die Miete = ქირა
der Vermieter = გამქირავებელი
der Nachbar = მეზობელი
das Sofa = დივანი
der Schrank = კარადა
der Kühlschrank = მაცივარი
die Lampe = ლამპა
die Waschmaschine = სარეცხი მანქანა
hell = ნათელი
dunkel = ბნელი
gemütlich = მყუდრო
umziehen = ბინის გამოცვლა
putzen = დასუფთავება
aufräumen = მოწესრიგება`,
p:`Ich suche eine Wohnung mit zwei Zimmern. = ოროთახიან ბინას ვეძებ.
Wie hoch ist die Miete? = რამდენია ქირა?
Sind die Nebenkosten inklusive? = კომუნალური ხარჯები შედის?
Die Wohnung liegt im dritten Stock. = ბინა მესამე სართულზეა.
Wann kann ich die Wohnung besichtigen? = როდის შემიძლია ბინის ნახვა?
Die Heizung funktioniert nicht. = გათბობა არ მუშაობს.`},
{id:'phone',g:'sit',t:'ტელეფონი და შეხვედრები',de:'Termine',
w:`das Handy = მობილური
anrufen = დარეკვა
die Nachricht = შეტყობინება
zurückrufen = გადმორეკვა
treffen = შეხვედრა
einladen = დაპატიჟება
die Einladung = მოწვევა
die Party = წვეულება
der Geburtstag = დაბადების დღე
das Geschenk = საჩუქარი
feiern = აღნიშვნა
absagen = გაუქმება (შეხვედრის)
verschieben = გადატანა (დროის)
vielleicht = იქნებ
die Zeit = დრო`,
p:`Hallo, hier ist Nino. = ალო, ნინო ვარ.
Kann ich bitte mit Herrn Weber sprechen? = შეიძლება ბატონ ვებერს დაველაპარაკო?
Er ist leider nicht da. = სამწუხაროდ, ის აქ არ არის.
Kann ich eine Nachricht hinterlassen? = შემიძლია შეტყობინება დავტოვო?
Ich rufe später zurück. = მოგვიანებით გადმოვრეკავ.
Hast du am Samstag Zeit? = შაბათს გცალია?
Wollen wir ins Kino gehen? = კინოში ხომ არ წავიდეთ?
Gute Idee! Wann treffen wir uns? = კარგი იდეაა! როდის შევხვდეთ?
Treffen wir uns um acht vor dem Kino. = რვაზე კინოს წინ შევხვდეთ.
Leider kann ich nicht, ich muss arbeiten. = სამწუხაროდ ვერ შევძლებ, უნდა ვიმუშაო.
Ich lade dich zu meinem Geburtstag ein. = ჩემს დაბადების დღეზე გეპატიჟები.
Alles Gute zum Geburtstag! = გილოცავ დაბადების დღეს!`},
{id:'numbers',g:'base',t:'რიცხვები და ფასები',de:'Zahlen',
w:`null = ნული
eins = ერთი
zwei = ორი
drei = სამი
vier = ოთხი
fünf = ხუთი
sechs = ექვსი
sieben = შვიდი
acht = რვა
neun = ცხრა
zehn = ათი
elf = თერთმეტი
zwölf = თორმეტი
dreizehn = ცამეტი
zwanzig = ოცი
einundzwanzig = ოცდაერთი
dreißig = ოცდაათი
vierzig = ორმოცი
fünfzig = ორმოცდაათი
hundert = ასი
tausend = ათასი
der Euro = ევრო
die Zahl = რიცხვი
viel = ბევრი
wenig = ცოტა`,
p:`Wie viel kostet das? = რა ღირს ეს?
Das kostet zwölf Euro. = ეს თორმეტი ევრო ღირს.
Das macht zwanzig Euro fünfzig. = სულ ოცი ევრო და ორმოცდაათი ცენტი.
Meine Hausnummer ist dreiundvierzig. = ჩემი სახლის ნომერია ორმოცდასამი.`},
{id:'time',g:'base',t:'დრო და კვირის დღეები',de:'Zeit',
w:`der Montag = ორშაბათი
der Dienstag = სამშაბათი
der Mittwoch = ოთხშაბათი
der Donnerstag = ხუთშაბათი
der Freitag = პარასკევი
der Samstag = შაბათი
der Sonntag = კვირა
die Woche = კვირა (7 დღე)
das Wochenende = შაბათ-კვირა
der Tag = დღე
der Monat = თვე
das Jahr = წელი
die Stunde = საათი (60 წუთი)
die Minute = წუთი
die Uhr = საათი
heute = დღეს
morgen = ხვალ
gestern = გუშინ
der Morgen = დილა
der Abend = საღამო
die Nacht = ღამე
jetzt = ახლა
später = მოგვიანებით
früh = ადრე
spät = გვიან
immer = ყოველთვის
oft = ხშირად
manchmal = ზოგჯერ
nie = არასდროს
der Sommer = ზაფხული
der Winter = ზამთარი`,
p:`Wie spät ist es? = რომელი საათია?
Es ist halb drei. = ორის ნახევარია.
Um wie viel Uhr? = რომელ საათზე?
Am Montag habe ich frei. = ორშაბათს თავისუფალი ვარ.
Ich stehe um sieben Uhr auf. = შვიდ საათზე ვდგები.`},
{id:'family',g:'base',t:'ოჯახი',de:'Familie',
w:`die Familie = ოჯახი
die Mutter = დედა
der Vater = მამა
die Eltern = მშობლები
der Bruder = ძმა
die Schwester = და
die Geschwister = და-ძმა
der Sohn = ვაჟი
die Tochter = ქალიშვილი
das Kind = ბავშვი
der Mann = კაცი / ქმარი
die Großmutter = ბებია
der Großvater = ბაბუა
der Onkel = ბიძა
die Tante = დეიდა / მამიდა
der Freund = მეგობარი
die Freundin = მეგობარი (ქალი)
das Baby = ჩვილი
alt = ძველი / მოხუცი
jung = ახალგაზრდა`,
p:`Ich habe einen Bruder und eine Schwester. = მყავს ერთი ძმა და ერთი და.
Hast du Kinder? = შვილები გყავს?
Meine Mutter heißt Lela. = დედაჩემს ლელა ჰქვია.
Mein Vater ist Arzt. = მამაჩემი ექიმია.
Das ist meine Familie. = ეს ჩემი ოჯახია.`},
{id:'food',g:'base',t:'საჭმელი და სასმელი',de:'Essen und Trinken',
w:`das Brot = პური
das Brötchen = ფუნთუშა
die Butter = კარაქი
der Käse = ყველი
das Fleisch = ხორცი
das Hähnchen = ქათამი
der Fisch = თევზი
das Ei = კვერცხი
die Milch = რძე
der Reis = ბრინჯი
die Kartoffel = კარტოფილი
das Gemüse = ბოსტნეული
die Tomate = პომიდორი
der Salat = სალათი
das Obst = ხილი
der Apfel = ვაშლი
der Zucker = შაქარი
das Salz = მარილი
das Wasser = წყალი
der Kaffee = ყავა
der Tee = ჩაი
der Saft = წვენი
das Bier = ლუდი
der Wein = ღვინო
der Kuchen = ნამცხვარი
die Suppe = წვნიანი
essen = ჭამა
trinken = დალევა
kochen = საჭმლის მომზადება
das Frühstück = საუზმე
das Mittagessen = სადილი
das Abendessen = ვახშამი
lecker = გემრიელი
der Hunger = შიმშილი
der Durst = წყურვილი`,
p:`Ich habe Hunger. = მშია.
Ich habe Durst. = მწყურია.
Ich esse gern Fisch. = თევზი მიყვარს.
Ich trinke keinen Alkohol. = ალკოჰოლს არ ვსვამ.
Das schmeckt gut! = გემრიელია!
Ich bin Vegetarier. = ვეგეტარიანელი ვარ.`},
{id:'clothes',g:'base',t:'ტანსაცმელი და ფერები',de:'Kleidung und Farben',
w:`die Kleidung = ტანსაცმელი
die Hose = შარვალი
das Hemd = პერანგი
das T-Shirt = მაისური
der Pullover = სვიტერი
die Jacke = ქურთუკი
der Mantel = პალტო
das Kleid = კაბა
der Rock = ქვედაბოლო
die Schuhe = ფეხსაცმელი
die Tasche = ჩანთა
rot = წითელი
blau = ლურჯი
grün = მწვანე
gelb = ყვითელი
schwarz = შავი
weiß = თეთრი
grau = ნაცრისფერი
braun = ყავისფერი
groß = დიდი
klein = პატარა
lang = გრძელი
kurz = მოკლე
neu = ახალი
schön = ლამაზი
tragen = ტარება`,
p:`Ich trage gern Jeans. = ჯინსის ტარება მიყვარს.
Die Jacke ist zu klein. = ქურთუკი ძალიან პატარაა.
Haben Sie das auch in Blau? = ეს ლურჯშიც გაქვთ?`},
{id:'verbs',g:'base',t:'ძირითადი ზმნები',de:'Verben',
w:`sein = ყოფნა
haben = ქონა
werden = გახდომა
machen = კეთება
gehen = სიარული / წასვლა
sagen = თქმა
fragen = კითხვა (შეკითხვა)
antworten = პასუხის გაცემა
sehen = დანახვა
hören = მოსმენა
lesen = კითხვა (ტექსტის)
schreiben = წერა
spielen = თამაში
schlafen = ძილი
wissen = ცოდნა
kennen = ცნობა (ვინმესი)
verstehen = გაგება
mögen = მოწონება
lieben = სიყვარული
wollen = ნდომა
müssen = უნდა (აუცილებლობა)
bleiben = დარჩენა
liegen = წოლა / მდებარეობა
stehen = დგომა
sitzen = ჯდომა
reisen = მოგზაურობა
besuchen = მონახულება
bekommen = მიღება
vergessen = დავიწყება
beginnen = დაწყება
aufstehen = ადგომა
einkaufen = საყიდლების გაკეთება
fernsehen = ტელევიზორის ყურება
mitkommen = თან წამოსვლა
ankommen = ჩასვლა`,
p:`Ich gehe jetzt nach Hause. = ახლა სახლში მივდივარ.
Ich weiß es nicht. = არ ვიცი.
Kennst du Anna? = ანას იცნობ?
Am Abend sehe ich fern. = საღამოს ტელევიზორს ვუყურებ.`},
{id:'adj',g:'base',t:'ზედსართავები',de:'Adjektive',
w:`schnell = სწრაფი
langsam = ნელი
leicht = მარტივი / მსუბუქი
schwer = რთული / მძიმე
glücklich = ბედნიერი
traurig = სევდიანი
nett = საყვარელი (კარგი ადამიანი)
freundlich = მეგობრული
voll = სავსე
leer = ცარიელი
alle = ყველა
nichts = არაფერი
etwas = რაღაც
billig = იაფი
modern = თანამედროვე
wichtig = მნიშვნელოვანი
fertig = მზად / დასრულებული
zufrieden = კმაყოფილი`,
p:`Das ist nicht schwer. = ეს რთული არ არის.
Ich bin sehr glücklich. = ძალიან ბედნიერი ვარ.
Bist du fertig? = მზად ხარ?`},
{id:'questions',g:'base',t:'კითხვითი სიტყვები და ნაცვალსახელები',de:'Fragewörter',
w:`wer = ვინ
was = რა
wo = სად
woher = საიდან
wohin = საით
wann = როდის
wie = როგორ
warum = რატომ
welcher = რომელი
wie viel = რამდენი
wie lange = რამდენ ხანს
ich = მე
du = შენ
er = ის (კაცი)
sie = ის (ქალი) / ისინი
wir = ჩვენ
ihr = თქვენ (მრავლობითი)
Sie = თქვენ (თავაზიანი)
mit = -თან ერთად
ohne = გარეშე
für = -თვის
von = -დან
nach = -კენ / შემდეგ
in = -ში
auf = -ზე`,
p:`Wer ist das? = ვინ არის ეს?
Was ist das? = რა არის ეს?
Warum lernst du Deutsch? = რატომ სწავლობ გერმანულს?
Wohin fährst du? = საით მიდიხარ?`},
{id:'weather',g:'base',t:'ამინდი',de:'Wetter',
w:`das Wetter = ამინდი
die Sonne = მზე
der Regen = წვიმა
der Schnee = თოვლი
der Wind = ქარი
die Wolke = ღრუბელი
es regnet = წვიმს
es schneit = თოვს
sonnig = მზიანი
heiß = ცხელი
das Grad = გრადუსი
der Frühling = გაზაფხული
der Herbst = შემოდგომა`,
p:`Wie ist das Wetter heute? = როგორი ამინდია დღეს?
Es ist kalt und es regnet. = ცივა და წვიმს.
Morgen wird es sonnig. = ხვალ მზიანი ამინდი იქნება.
Es sind zwanzig Grad. = ოცი გრადუსია.`},
{id:'leisure',g:'base',t:'თავისუფალი დრო',de:'Freizeit',
w:`die Freizeit = თავისუფალი დრო
der Sport = სპორტი
der Fußball = ფეხბურთი
schwimmen = ცურვა
wandern = ლაშქრობა
tanzen = ცეკვა
singen = სიმღერა
die Musik = მუსიკა
das Buch = წიგნი
der Film = ფილმი
das Konzert = კონცერტი
das Spiel = თამაში
fotografieren = ფოტოს გადაღება
das Meer = ზღვა
der Berg = მთა
der Strand = პლაჟი`,
p:`Was machst du in deiner Freizeit? = რას აკეთებ თავისუფალ დროს?
Ich spiele gern Fußball. = ფეხბურთის თამაში მიყვარს.
Am Wochenende gehe ich wandern. = შაბათ-კვირას სალაშქროდ დავდივარ.
Ich lese gern Bücher. = წიგნების კითხვა მიყვარს.`}
];

/* Grammar. Drill: "sentence with _ | answer | wrong1,wrong2 | ქართული" */
const GRAM = [
{id:'sein',l:'A1',t:'ზმნა sein (ყოფნა)',x:`<p><b>sein</b> = ყოფნა („ვარ“, „არის“). არაწესიერია, ამიტომ ფორმები ზეპირად ისწავლე.</p><p>თხრობით წინადადებაში ზმნა ყოველთვის <b>მეორე ადგილზეა</b>: Ich <b>bin</b> müde. Heute <b>bin</b> ich müde.</p>`,
tb:[['პირი','sein','ქართ.'],['ich','bin','მე ვარ'],['du','bist','შენ ხარ'],['er / sie / es','ist','ის არის'],['wir','sind','ჩვენ ვართ'],['ihr','seid','თქვენ ხართ'],['sie / Sie','sind','ისინი არიან / თქვენ ბრძანდებით']],
ex:`Ich bin Student. = სტუდენტი ვარ.
Bist du müde? = დაღლილი ხარ?
Wir sind in Berlin. = ბერლინში ვართ.`,
d:`Ich _ Student. | bin | bist,ist | სტუდენტი ვარ.
Du _ sehr nett. | bist | bin,sind | ძალიან კარგი ხარ.
Das _ meine Mutter. | ist | sind,bin | ეს დედაჩემია.
Wir _ aus Georgien. | sind | seid,ist | საქართველოდან ვართ.
Ihr _ müde. | seid | sind,ist | დაღლილი ხართ.
Frau Klein _ Ärztin. | ist | sind,bist | ქალბატონი კლაინი ექიმია.
Wo _ du? | bist | ist,bin | სად ხარ?
Die Kinder _ im Park. | sind | ist,seid | ბავშვები პარკში არიან.`},
{id:'haben',l:'A1',t:'ზმნა haben (ქონა)',x:`<p><b>haben</b> = ქონა (მაქვს, მყავს). გამოთქმებში: Hunger haben (მშია), Durst haben (მწყურია), Zeit haben (მცალია), Angst haben (მეშინია).</p><p>A2-ზე haben-ით იწარმოება წარსული დრო (Perfekt).</p>`,
tb:[['პირი','haben'],['ich','habe'],['du','hast'],['er / sie / es','hat'],['wir','haben'],['ihr','habt'],['sie / Sie','haben']],
ex:`Ich habe eine Schwester. = ერთი და მყავს.
Hast du Zeit? = გცალია?
Wir haben Hunger. = გვშია.`,
d:`Ich _ einen Bruder. | habe | hat,hast | ერთი ძმა მყავს.
_ du Zeit? | Hast | Hat,Habe | გცალია?
Er _ ein Auto. | hat | habt,hast | მას მანქანა აქვს.
Wir _ Hunger. | haben | habt,hat | გვშია.
Ihr _ ein schönes Haus. | habt | haben,hat | ლამაზი სახლი გაქვთ.
Meine Eltern _ einen Hund. | haben | hat,habt | ჩემს მშობლებს ძაღლი ჰყავთ.
_ Sie ein Zimmer frei? | Haben | Hat,Habt | თავისუფალი ოთახი გაქვთ?
Nino _ heute Geburtstag. | hat | haben,hast | ნინოს დღეს დაბადების დღე აქვს.`},
{id:'praes',l:'A1',t:'აწმყო დრო (Präsens)',x:`<p>ზმნის საწყისი ფორმა ბოლოვდება <b>-en</b>-ზე: wohn<b>en</b>, lern<b>en</b>. აწმყოში ფუძეს პირის მიხედვით ემატება დაბოლოება.</p><p>ზოგ ზმნას du და er/sie/es ფორმებში ხმოვანი ეცვლება: fahren → du f<b>ä</b>hrst; essen → du <b>i</b>sst; sprechen → er spr<b>i</b>cht; lesen → er l<b>ie</b>st; nehmen → er n<b>imm</b>t.</p><p>თუ ფუძე -t ან -d-ზე მთავრდება, ემატება -e-: du arbeit<b>e</b>st, er arbeit<b>e</b>t.</p>`,
tb:[['პირი','დაბოლოება','wohnen','fahren'],['ich','-e','wohne','fahre'],['du','-st','wohnst','fährst'],['er / sie / es','-t','wohnt','fährt'],['wir','-en','wohnen','fahren'],['ihr','-t','wohnt','fahrt'],['sie / Sie','-en','wohnen','fahren']],
ex:`Ich wohne in Tiflis. = თბილისში ვცხოვრობ.
Er fährt nach Berlin. = ის ბერლინში მიდის.
Was isst du gern? = რა გიყვარს საჭმელად?`,
d:`Ich _ in Tiflis. (wohnen) | wohne | wohnst,wohnt | თბილისში ვცხოვრობ.
Du _ Deutsch. (lernen) | lernst | lernt,lerne | გერმანულს სწავლობ.
Er _ bei Siemens. (arbeiten) | arbeitet | arbeite,arbeiten | ის „სიმენსში“ მუშაობს.
Wir _ aus Batumi. (kommen) | kommen | kommt,komme | ბათუმიდან ვართ.
Was _ du gern? (essen) | isst | esst,essen | რა გიყვარს საჭმელად?
Maria _ gut Englisch. (sprechen) | spricht | sprecht,sprichst | მარია კარგად ლაპარაკობს ინგლისურად.
Er _ nach Berlin. (fahren) | fährt | fahrt,fahre | ის ბერლინში მიდის.
Ihr _ Fußball. (spielen) | spielt | spielen,spielst | ფეხბურთს თამაშობთ.
Was _ du? (lesen) | liest | lest,lesen | რას კითხულობ?`},
{id:'artikel',l:'A1',t:'არტიკლები der / die / das',x:`<p>გერმანულში არსებით სახელს სამი სქესი აქვს: მამრობითი <b class="a-der">der</b>, მდედრობითი <b class="a-die">die</b>, საშუალო <b class="a-das">das</b>. მრავლობითში ყოველთვის <b class="a-die">die</b>. სქესი ხშირად ლოგიკას არ ემორჩილება (das Mädchen = გოგო), ამიტომ ყოველი სიტყვა <b>არტიკლთან ერთად</b> ისწავლე.</p><p>განუსაზღვრელი არტიკლი: ein (der, das), eine (die).</p><p>მინიშნებები: -ung, -heit, -keit, -ion → die; -chen, -lein → das; კვირის დღეები, თვეები, სეზონები → der.</p>`,
tb:[['','მამრ.','მდედრ.','საშ.','მრავლ.'],['განსაზღვრული','der','die','das','die'],['განუსაზღვრელი','ein','eine','ein','—']],
ex:`Der Kaffee ist heiß. = ყავა ცხელია.
Das ist eine Tasche. = ეს ჩანთაა.
Das Kind spielt. = ბავშვი თამაშობს.`,
d:`Das ist _ Apfel. | ein | eine,einen | ეს ვაშლია.
Das ist _ Tasche. | eine | ein,einen | ეს ჩანთაა.
Das ist _ Buch. | ein | eine,einen | ეს წიგნია.
_ Frau heißt Anna. | Die | Der,Das | ქალს ანა ჰქვია.
_ Kind spielt. | Das | Der,Die | ბავშვი თამაშობს.
_ Mann ist mein Vater. | Der | Die,Das | ის კაცი მამაჩემია.
_ Kaffee ist heiß. | Der | Die,Das | ყავა ცხელია.
_ Milch ist kalt. | Die | Der,Das | რძე ცივია.`},
{id:'plural',l:'A1',t:'მრავლობითი რიცხვი',x:`<p>მრავლობითი ერთი წესით არ იწარმოება, ამიტომ სიტყვასთან ერთად ისწავლე. ძირითადი ტიპები:</p><ul><li><b>-e</b>: der Tisch → die Tische</li><li><b>უმლაუტი + -e</b>: der Stuhl → die Stühle</li><li><b>-er</b>: das Kind → die Kinder, das Buch → die Bücher</li><li><b>-(e)n</b>: die Frau → die Frauen (მდედრობითების უმეტესობა)</li><li><b>-s</b>: das Auto → die Autos (ნასესხები სიტყვები)</li><li><b>უცვლელი</b> ან მხოლოდ უმლაუტი: der Lehrer → die Lehrer, der Apfel → die Äpfel</li></ul>`,
ex:`Ich habe zwei Kinder. = ორი შვილი მყავს.
Die Äpfel sind rot. = ვაშლები წითელია.`,
d:`Ein Buch, zwei _. | Bücher | Buchs,Büchen | ერთი წიგნი, ორი წიგნი.
Ein Apfel, zwei _. | Äpfel | Apfels,Apfeln | ერთი ვაშლი, ორი ვაშლი.
Eine Tomate, drei _. | Tomaten | Tomates,Tomate | ერთი პომიდორი, სამი პომიდორი.
Ein Auto, zwei _. | Autos | Autoen,Auto | ერთი მანქანა, ორი მანქანა.
Ein Mann, zwei _. | Männer | Manne,Männen | ერთი კაცი, ორი კაცი.
Eine Frau, zwei _. | Frauen | Fraus,Fräue | ერთი ქალი, ორი ქალი.
Ein Tisch, zwei _. | Tische | Tischen,Tischs | ერთი მაგიდა, ორი მაგიდა.
Ein Kind, zwei _. | Kinder | Kinds,Kinden | ერთი ბავშვი, ორი ბავშვი.`},
{id:'neg',l:'A1',t:'უარყოფა: nicht და kein',x:`<p><b>kein</b> უარყოფს არსებით სახელს ein/eine-ით ან არტიკლის გარეშე: Ich habe ein Auto → Ich habe <b>kein</b> Auto. Ich habe Zeit → Ich habe <b>keine</b> Zeit.</p><p><b>nicht</b> უარყოფს ზმნას, ზედსართავს ან der/die/das-იან სიტყვას: Ich komme <b>nicht</b>. Das ist <b>nicht</b> teuer.</p>`,
tb:[['','der','die','das','მრავლ.'],['Nominativ','kein','keine','kein','keine'],['Akkusativ','keinen','keine','kein','keine']],
ex:`Ich habe keine Zeit. = დრო არ მაქვს.
Das ist nicht teuer. = ეს ძვირი არ არის.`,
d:`Ich habe _ Auto. | kein | nicht,keine | მანქანა არ მაქვს.
Das ist _ teuer. | nicht | kein,keine | ეს ძვირი არ არის.
Ich habe _ Zeit. | keine | kein,nicht | დრო არ მაქვს.
Er kommt heute _. | nicht | kein,keine | ის დღეს არ მოდის.
Wir haben _ Kinder. | keine | kein,nicht | შვილები არ გვყავს.
Ich trinke _ Kaffee. | keinen | kein,nicht | ყავას არ ვსვამ.
Das ist _ Problem. | kein | keine,nicht | ეს პრობლემა არ არის.
Ich spreche _ gut Deutsch. | nicht | kein,keine | კარგად არ ვლაპარაკობ გერმანულად.`},
{id:'wfragen',l:'A1',t:'კითხვები და სიტყვათა წყობა',x:`<p>კითხვითი სიტყვა პირველ ადგილზეა, ზმნა მეორეზე: <b>Wo</b> wohnst du? კი/არა კითხვაში ზმნა პირველია: <b>Wohnst</b> du in Berlin?</p><p>თხრობით წინადადებაში ზმნა ყოველთვის მეორე ადგილზეა, თუნდაც წინადადება სხვა სიტყვით დაიწყოს: Morgen <b>fahre</b> ich nach Berlin.</p>`,
tb:[['სიტყვა','ქართ.','მაგალითი'],['wer','ვინ','Wer ist das?'],['was','რა','Was machst du?'],['wo','სად','Wo wohnst du?'],['woher','საიდან','Woher kommst du?'],['wohin','საით','Wohin fährst du?'],['wann','როდის','Wann kommst du?'],['wie','როგორ','Wie heißt du?'],['warum','რატომ','Warum lernst du Deutsch?'],['wie viel','რამდენი','Wie viel kostet das?']],
ex:`Morgen fahre ich nach Berlin. = ხვალ ბერლინში მივდივარ.
Wohnst du in Berlin? = ბერლინში ცხოვრობ?`,
d:`_ heißt du? | Wie | Wo,Wer | რა გქვია?
_ wohnst du? | Wo | Wie,Wann | სად ცხოვრობ?
_ kommst du? Aus Georgien. | Woher | Wohin,Wer | საიდან ხარ? საქართველოდან.
_ ist das? Das ist mein Bruder. | Wer | Was,Wo | ვინ არის ეს? ჩემი ძმაა.
_ beginnt der Kurs? Um neun. | Wann | Wo,Wie | როდის იწყება კურსი? ცხრაზე.
_ kostet das? | Wie viel | Wann,Wer | რა ღირს ეს?
_ lernst du Deutsch? | Warum | Wer,Wo | რატომ სწავლობ გერმანულს?
_ fährst du? Nach Berlin. | Wohin | Woher,Wo | საით მიდიხარ? ბერლინში.`},
{id:'akk',l:'A1',t:'ბრალდებითი ბრუნვა (Akkusativ)',x:`<p>Akkusativ — პირდაპირი დამატება (ვის? რას?): Ich kaufe <b>einen</b> Tisch.</p><p>იცვლება <b>მხოლოდ მამრობითი</b>: der → <b>den</b>, ein → <b>einen</b>, kein → <b>keinen</b>, mein → <b>meinen</b>. die, das და მრავლობითი უცვლელია.</p><p>Akkusativ-ს ითხოვს ზმნები: haben, kaufen, brauchen, nehmen, sehen, möchten, essen, trinken, suchen და წინდებულები für, ohne, gegen, um.</p><p>ნაცვალსახელები: ich → mich, du → dich, er → ihn, wir → uns, ihr → euch.</p>`,
tb:[['','der','die','das','მრავლ.'],['Nominativ','der / ein','die / eine','das / ein','die'],['Akkusativ','den / einen','die / eine','das / ein','die']],
ex:`Ich brauche einen Stift. = კალამი მჭირდება.
Ich liebe dich. = მიყვარხარ.`,
d:`Ich kaufe _ Tisch. | einen | ein,eine | მაგიდას ვყიდულობ.
Ich sehe _ Mann. | den | der,dem | იმ კაცს ვხედავ.
Ich brauche _ Tasche. | eine | einen,ein | ჩანთა მჭირდება.
Er trinkt _ Bier. | ein | einen,eine | ის ერთ ლუდს სვამს.
Hast du _ Bruder? | einen | ein,eine | ძმა გყავს?
Ich nehme _ Salat. | den | der,das | სალათს ავიღებ.
Ich liebe _. | dich | du,dir | მიყვარხარ.
Kennst du _? | mich | ich,mir | მიცნობ?`},
{id:'poss',l:'A1',t:'კუთვნილებითი: mein, dein…',x:`<p>კუთვნილებითი ნაცვალსახელები იცვლება ein-ის მსგავსად: mein Vater, mein<b>e</b> Mutter, mein Kind, mein<b>e</b> Eltern.</p><p><b>sein</b> = მისი (კაცის), <b>ihr</b> = მისი (ქალის) ან მათი, <b>Ihr</b> დიდი ასოთი = თქვენი (თავაზიანი).</p>`,
tb:[['პირი','der / das','die / მრავლ.'],['ich','mein','meine'],['du','dein','deine'],['er / es','sein','seine'],['sie','ihr','ihre'],['wir','unser','unsere'],['ihr','euer','eure'],['sie / Sie','ihr / Ihr','ihre / Ihre']],
ex:`Das ist meine Schwester. = ეს ჩემი დაა.
Wie ist Ihr Name? = რა არის თქვენი სახელი?`,
d:`Das ist _ Mutter. (ჩემი) | meine | mein,meinen | ეს დედაჩემია.
Das ist _ Vater. (ჩემი) | mein | meine,meiner | ეს მამაჩემია.
Ist das _ Handy? (შენი) | dein | deine,deinen | ეს შენი მობილურია?
Peter und _ Frau. (მისი) | seine | ihre,sein | პეტერი და მისი ცოლი.
Anna und _ Bruder. (მისი) | ihr | sein,ihre | ანა და მისი ძმა.
Das ist _ Haus. (ჩვენი) | unser | unsere,euer | ეს ჩვენი სახლია.
Wie ist _ Name? (თქვენი) | Ihr | Ihre,dein | რა არის თქვენი სახელი?
_ Kinder sind klein. (ჩვენი) | Unsere | Unser,Eure | ჩვენი შვილები პატარები არიან.`},
{id:'modal',l:'A1',t:'მოდალური ზმნები',x:`<p>მოდალური ზმნები გამოხატავს შესაძლებლობას, სურვილს, ვალდებულებას. მეორე ზმნა <b>ინფინიტივში, წინადადების ბოლოშია</b>: Ich <b>kann</b> gut Deutsch <b>sprechen</b>.</p><p>ich და er/sie/es ფორმები ერთნაირია: ich kann, er kann.</p><ul><li>können — შეძლება</li><li>müssen — უნდა (აუცილებლობა)</li><li>wollen — ნდომა</li><li>möchten — მინდა (თავაზიანი)</li><li>dürfen — შეიძლება (ნებართვა)</li><li>sollen — უნდა (სხვისი მითითებით)</li></ul>`,
tb:[['','können','müssen','wollen','dürfen','möchten'],['ich','kann','muss','will','darf','möchte'],['du','kannst','musst','willst','darfst','möchtest'],['er / sie / es','kann','muss','will','darf','möchte'],['wir','können','müssen','wollen','dürfen','möchten'],['ihr','könnt','müsst','wollt','dürft','möchtet'],['sie / Sie','können','müssen','wollen','dürfen','möchten']],
ex:`Ich muss morgen arbeiten. = ხვალ უნდა ვიმუშაო.
Kannst du mir helfen? = შეგიძლია დამეხმარო?`,
d:`Ich _ gut schwimmen. | kann | kannst,können | კარგად ვცურავ.
Du _ heute arbeiten. | musst | muss,müssen | დღეს უნდა იმუშაო.
Er _ einen Kaffee. | möchte | möchtest,möchten | მას ყავა უნდა.
_ ich hier rauchen? | Darf | Darfst,Dürfen | აქ შეიძლება მოწევა?
Wir _ nach Spanien fahren. | wollen | wollt,will | ესპანეთში წასვლა გვინდა.
Ihr _ leise sein. | sollt | sollen,soll | ჩუმად უნდა იყოთ.
_ Sie mir helfen? | Können | Kann,Könnt | შეგიძლიათ დამეხმაროთ?
Ich _ morgen früh aufstehen. | muss | musst,müssen | ხვალ ადრე უნდა ავდგე.`},
{id:'trenn',l:'A1',t:'მოცილებადთავსართიანი ზმნები',x:`<p>ბევრ ზმნას აქვს მოცილებადი თავსართი: <b>auf</b>stehen, <b>ein</b>kaufen, <b>an</b>rufen, <b>fern</b>sehen, <b>mit</b>kommen. აწმყოში თავსართი წინადადების <b>ბოლოში</b> გადადის: Ich <b>stehe</b> um 7 Uhr <b>auf</b>.</p><p>მოდალურ ზმნასთან ზმნა მთლიანად ბოლოშია: Ich muss um 7 Uhr <b>aufstehen</b>.</p>`,
ex:`Ich stehe um sieben Uhr auf. = შვიდ საათზე ვდგები.
Ich rufe dich morgen an. = ხვალ დაგირეკავ.`,
d:`Ich stehe um 7 Uhr _. | auf | an,ab | შვიდზე ვდგები.
Der Zug _ um 10 Uhr an. | kommt | ankommt,kommen | მატარებელი ათზე ჩამოდის.
Wann rufst du mich _? | an | auf,ein | როდის დამირეკავ?
Ich kaufe im Supermarkt _. | ein | auf,an | სუპერმარკეტში საყიდლებს ვაკეთებ.
Er _ am Abend fern. | sieht | fernsieht,sehen | საღამოს ტელევიზორს უყურებს.
Bitte steigen Sie hier _. | aus | ein,an | გთხოვთ, აქ ჩამობრძანდით.
Kommst du _? | mit | an,auf | თან წამოხვალ?
Wir _ morgen um. | ziehen | umziehen,zieht | ხვალ გადავდივართ (ბინაში).`},
{id:'imp',l:'A1',t:'ბრძანებითი კილო',x:`<ul><li><b>Sie</b>: ზმნა + Sie: <b>Kommen Sie</b> bitte!</li><li><b>du</b>: du-ფორმა -st-ის გარეშე: du kommst → <b>Komm!</b> du isst → <b>Iss!</b> du nimmst → <b>Nimm!</b></li><li><b>ihr</b>: ihr-ფორმა ნაცვალსახელის გარეშე: <b>Kommt!</b></li></ul><p>sein: Sei! Seid! Seien Sie! სიტყვა bitte თხოვნას არბილებს.</p>`,
ex:`Sprechen Sie bitte langsam! = გთხოვთ, ნელა ილაპარაკეთ!
Komm mal her! = აქ მოდი!`,
d:`_ Sie bitte langsam! (sprechen) | Sprechen | Sprich,Sprecht | გთხოვთ, ნელა ილაპარაკეთ!
_ mal! (kommen, du) | Komm | Kommst,Kommen | მოდი!
_ das Fenster! (öffnen, du) | Öffne | Öffnest,Öffnen | ფანჯარა გააღე!
_ leise! (sein, ihr) | Seid | Sind,Sei | ჩუმად იყავით!
_ Sie Platz! (nehmen) | Nehmen | Nimm,Nehmt | დაბრძანდით!
_ nicht so viel! (essen, du) | Iss | Isst,Esst | ამდენს ნუ ჭამ!
_ mir bitte! (helfen, du) | Hilf | Hilfst,Helft | დამეხმარე, გეთაყვა!
_ Sie hier links! (gehen) | Gehen | Geh,Geht | აქ მარცხნივ წადით!`},
{id:'praep',l:'A1',t:'დროისა და ადგილის წინდებულები',x:`<p><b>დრო:</b> <b>um</b> + საათი (um 8 Uhr), <b>am</b> + დღე (am Montag, am Abend), <b>im</b> + თვე/სეზონი (im Juli, im Winter), <b>von … bis</b>.</p><p><b>ადგილი/მიმართულება:</b> <b>in</b> Berlin (სად), <b>nach</b> Berlin (საით), <b>nach Hause</b> = სახლისკენ, <b>zu Hause</b> = სახლში, <b>zu</b> + პირი/დაწესებულება (zum Arzt, zur Bank), <b>aus</b> Georgien (საიდან), <b>mit</b> dem Bus.</p><p>შერწყმა: zu dem = zum, zu der = zur, in dem = im, an dem = am.</p>`,
ex:`Am Montag um acht Uhr gehe ich zum Arzt. = ორშაბათს რვა საათზე ექიმთან მივდივარ.
Im Sommer fahre ich nach Deutschland. = ზაფხულში გერმანიაში მივდივარ.`,
d:`Der Kurs ist _ Montag. | am | um,im | კურსი ორშაბათსაა.
Ich komme _ 8 Uhr. | um | am,im | რვა საათზე მოვალ.
_ Sommer fahre ich ans Meer. | Im | Am,Um | ზაფხულში ზღვაზე მივდივარ.
Ich fahre _ Berlin. | nach | zu,aus | ბერლინში მივდივარ.
Ich gehe _ Hause. | nach | zu,in | სახლში მივდივარ.
Ich bin _ Hause. | zu | nach,aus | სახლში ვარ.
Ich komme _ Georgien. | aus | nach,zu | საქართველოდან ვარ.
Ich fahre _ dem Bus. | mit | bei,aus | ავტობუსით მივდივარ.
Ich gehe _ Arzt. | zum | nach,im | ექიმთან მივდივარ.`},
{id:'perf1',l:'A2',t:'წარსული დრო: Perfekt + haben',x:`<p>სასაუბრო გერმანულში წარსულზე <b>Perfekt</b>-ით ვლაპარაკობთ: haben (მეორე ადგილზე) + მიმღეობა (ბოლოში). Ich <b>habe</b> gestern Fußball <b>gespielt</b>.</p><p>წესიერი: <b>ge-</b>ფუძე<b>-t</b>: spielen → gespielt, kaufen → gekauft.</p><p>არაწესიერი: <b>ge-…-en</b>: essen → gegessen, sehen → gesehen, trinken → getrunken, schreiben → geschrieben.</p><p>მოცილებადი: anrufen → an<b>ge</b>rufen. -ieren და be-/ver-/er- ზმნები ge-ს არ იღებენ: studiert, bezahlt, verstanden.</p>`,
tb:[['ინფინიტივი','Perfekt'],['machen','hat gemacht'],['kaufen','hat gekauft'],['arbeiten','hat gearbeitet'],['essen','hat gegessen'],['trinken','hat getrunken'],['sehen','hat gesehen'],['lesen','hat gelesen'],['schreiben','hat geschrieben'],['nehmen','hat genommen'],['schlafen','hat geschlafen'],['anrufen','hat angerufen'],['bezahlen','hat bezahlt']],
ex:`Ich habe gestern Pizza gegessen. = გუშინ პიცა ვჭამე.
Hast du das Buch gelesen? = წიგნი წაიკითხე?`,
d:`Ich habe gestern Fußball _. | gespielt | spielt,gespielen | გუშინ ფეხბურთი ვითამაშე.
Hast du schon _? (essen) | gegessen | geesst,essen | უკვე ჭამე?
Wir haben einen Film _. (sehen) | gesehen | gesieht,sehen | ფილმს ვუყურეთ.
Er hat lange _. (schlafen) | geschlafen | geschlaft,schläft | დიდხანს ეძინა.
Ich _ Deutsch gelernt. | habe | bin,hat | გერმანული ვისწავლე.
Was hast du _? (kaufen) | gekauft | gekaufen,kaufte | რა იყიდე?
Sie hat mich _. (anrufen) | angerufen | geanrufen,anrufen | დამირეკა.
Ich habe die Rechnung _. (bezahlen) | bezahlt | gebezahlt,bezahlen | ანგარიში გადავიხადე.`},
{id:'perf2',l:'A2',t:'Perfekt + sein',x:`<p><b>sein</b>-ით იწარმოება Perfekt ზმნებისთვის, რომლებიც <b>მოძრაობას ან მდგომარეობის ცვლილებას</b> აღნიშნავს: gehen → ist gegangen, fahren → ist gefahren, fliegen → ist geflogen, kommen → ist gekommen, aufstehen → ist aufgestanden. ასევე: sein → ist gewesen, bleiben → ist geblieben, passieren → ist passiert.</p>`,
tb:[['ინფინიტივი','Perfekt'],['gehen','ist gegangen'],['fahren','ist gefahren'],['fliegen','ist geflogen'],['kommen','ist gekommen'],['aufstehen','ist aufgestanden'],['bleiben','ist geblieben'],['sein','ist gewesen'],['landen','ist gelandet']],
ex:`Ich bin nach Berlin geflogen. = ბერლინში გავფრინდი.
Wir sind zu Hause geblieben. = სახლში დავრჩით.`,
d:`Ich _ nach Berlin geflogen. | bin | habe,ist | ბერლინში გავფრინდი.
Wir _ mit dem Zug gefahren. | sind | haben,seid | მატარებლით ვიმგზავრეთ.
Wann _ du aufgestanden? | bist | hast,bin | როდის ადექი?
Er ist gestern _. (kommen) | gekommen | gekommt,kam | გუშინ მოვიდა.
Der Flug ist pünktlich _. (landen) | gelandet | gelandt,landen | რეისი დროულად დაჯდა.
Ich bin zu Hause _. (bleiben) | geblieben | gebleibt,bleibe | სახლში დავრჩი.
Anna _ ins Kino gegangen. | ist | hat,sind | ანა კინოში წავიდა.
_ ihr schon in Georgien gewesen? | Seid | Habt,Sind | უკვე ყოფილხართ საქართველოში?`},
{id:'praet',l:'A2',t:'Präteritum: war, hatte, konnte',x:`<p>sein, haben და მოდალური ზმნები წარსულში უფრო ხშირად Präteritum-ში გამოიყენება: Ich <b>war</b> krank. Ich <b>hatte</b> keine Zeit. Ich <b>konnte</b> nicht kommen.</p>`,
tb:[['','sein','haben','können','müssen'],['ich','war','hatte','konnte','musste'],['du','warst','hattest','konntest','musstest'],['er / sie / es','war','hatte','konnte','musste'],['wir','waren','hatten','konnten','mussten'],['ihr','wart','hattet','konntet','musstet'],['sie / Sie','waren','hatten','konnten','mussten']],
ex:`Gestern war ich krank. = გუშინ ავად ვიყავი.
Ich konnte nicht kommen. = ვერ მოვედი.`,
d:`Gestern _ ich krank. | war | bin,hatte | გუშინ ავად ვიყავი.
Wir _ keine Zeit. | hatten | waren,haben | დრო არ გვქონდა.
_ du schon in Berlin? | Warst | Hattest,Bist | ბერლინში ყოფილხარ?
Das Wetter _ schön. | war | ist,hatte | ამინდი კარგი იყო.
Ich _ nicht kommen. | konnte | kann,könnte | ვერ მოვედი.
Er _ arbeiten. | musste | muss,müsste | მას მუშაობა მოუწია.
Ihr _ müde. | wart | waren,war | დაღლილები იყავით.
Als Kind _ ich einen Hund. | hatte | war,habe | ბავშვობაში ძაღლი მყავდა.`},
{id:'dativ',l:'A2',t:'მიცემითი ბრუნვა (Dativ)',x:`<p>Dativ — ირიბი დამატება (ვის?): Ich gebe <b>dem</b> Kind ein Buch.</p><p>Dativ-ს ყოველთვის ითხოვს: <b>aus, bei, mit, nach, seit, von, zu</b>. ზმნები: helfen, danken, gefallen, gehören, schmecken, antworten. გამოთქმები: Wie geht es <b>dir</b>? Mir ist kalt. Mir tut der Kopf weh.</p><p>ნაცვალსახელები: ich → mir, du → dir, er → ihm, sie → ihr, wir → uns, ihr → euch, Sie → Ihnen.</p>`,
tb:[['','der','die','das','მრავლ.'],['Nominativ','der / ein','die / eine','das / ein','die'],['Dativ','dem / einem','der / einer','dem / einem','den (+n)']],
ex:`Ich fahre mit dem Bus. = ავტობუსით მივდივარ.
Das gefällt mir. = ეს მომწონს.`,
d:`Ich fahre mit _ Bus. | dem | den,der | ავტობუსით მივდივარ.
Ich wohne bei _ Freundin. | meiner | meine,meinen | მეგობართან ვცხოვრობ.
Ich helfe _ Mann. | dem | den,der | იმ კაცს ვეხმარები.
Das gefällt _. | mir | mich,ich | ეს მომწონს.
Wie geht es _? | dir | dich,du | როგორ ხარ?
Ich gebe _ Kind ein Buch. | dem | das,den | ბავშვს წიგნს ვაძლევ.
Er kommt aus _ Türkei. | der | die,den | ის თურქეთიდანაა.
Ich danke _. | Ihnen | Sie,Ihr | მადლობას გიხდით.
Das Buch gehört _. | ihm | ihn,er | წიგნი მისია.`},
{id:'wechsel',l:'A2',t:'წინდებულები: სად? და საით?',x:`<p>9 წინდებული — <b>in, an, auf, unter, über, vor, hinter, neben, zwischen</b> — ორ ბრუნვას იღებს:</p><ul><li><b>Wo?</b> (სად, ადგილი) → <b>Dativ</b>: Das Buch liegt auf <b>dem</b> Tisch.</li><li><b>Wohin?</b> (საით, მოძრაობა) → <b>Akkusativ</b>: Ich lege das Buch auf <b>den</b> Tisch.</li></ul><p>წყვილები: liegen/legen, stehen/stellen, sitzen/setzen, hängen.</p>`,
ex:`Das Buch liegt auf dem Tisch. = წიგნი მაგიდაზე დევს.
Ich lege das Buch auf den Tisch. = წიგნს მაგიდაზე ვდებ.`,
d:`Das Buch liegt auf _ Tisch. | dem | den,der | წიგნი მაგიდაზე დევს.
Ich lege das Buch auf _ Tisch. | den | dem,der | წიგნს მაგიდაზე ვდებ.
Ich hänge das Bild an _ Wand. | die | der,den | სურათს კედელზე ვკიდებ.
Das Bild hängt an _ Wand. | der | die,den | სურათი კედელზე კიდია.
Die Katze sitzt unter _ Stuhl. | dem | den,der | კატა სკამის ქვეშ ზის.
Ich stelle die Flasche in _ Kühlschrank. | den | dem,der | ბოთლს მაცივარში ვდგამ.
Er wartet vor _ Bahnhof. | dem | den,der | ის სადგურის წინ ელოდება.
Wir fahren in _ Stadt. | die | der,den | ქალაქში მივდივართ.`},
{id:'komp',l:'A2',t:'შედარება: größer, am größten',x:`<p>შედარებითი: ზედსართავი + <b>-er</b> და <b>als</b>: Berlin ist größ<b>er als</b> Tiflis. ერთმარცვლიანებს ხშირად უმლაუტი ემატება: alt → älter, warm → wärmer.</p><p>აღმატებითი: <b>am …-sten</b>: am schnellsten; ან არტიკლით: der schnellste Zug.</p><p>თანასწორობა: <b>so … wie</b>: Anna ist so alt wie ich.</p>`,
tb:[['ზედსართავი','შედარ.','აღმატ.'],['schnell','schneller','am schnellsten'],['alt','älter','am ältesten'],['groß','größer','am größten'],['gut','besser','am besten'],['gern','lieber','am liebsten'],['viel','mehr','am meisten']],
ex:`Der Zug ist schneller als der Bus. = მატარებელი ავტობუსზე სწრაფია.
Ich trinke am liebsten Tee. = ყველაზე მეტად ჩაი მიყვარს.`,
d:`Ich trinke _ Tee als Kaffee. | lieber | gern,am liebsten | ყავას ჩაი მირჩევნია.
Berlin ist _ als Tiflis. | größer | groß,am größten | ბერლინი თბილისზე დიდია.
Das Auto ist _ als das Fahrrad. | schneller | schnell,am schnellsten | მანქანა ველოსიპედზე სწრაფია.
Im Sommer ist es _ als im Winter. | wärmer | warm,warmer | ზაფხულში ზამთარზე თბილა.
Das ist das _ Restaurant hier. | beste | besser,gut | ეს აქ საუკეთესო რესტორანია.
Ich esse _ Pizza. | am liebsten | lieber,gern | ყველაზე მეტად პიცა მიყვარს.
Anna ist so alt _ ich. | wie | als,dann | ანა ჩემი ტოლია.
Mein Bruder ist älter _ ich. | als | wie,dann | ჩემი ძმა ჩემზე უფროსია.`},
{id:'neben',l:'A2',t:'weil, dass, wenn (ზმნა ბოლოში)',x:`<p>დაქვემდებარებულ წინადადებაში ზმნა <b>ბოლოში</b> გადადის:</p><ul><li><b>weil</b> = რადგან: Ich lerne Deutsch, weil ich in Berlin arbeiten <b>möchte</b>.</li><li><b>dass</b> = რომ: Ich glaube, dass er recht <b>hat</b>.</li><li><b>wenn</b> = თუ / როცა: Wenn ich Zeit <b>habe</b>, komme ich.</li></ul><p>თუ დაქვემდებარებული წინადადება პირველია, მთავარი ზმნით იწყება: Wenn es regnet, <b>nehme</b> ich ein Taxi.</p><p><b>denn</b> (რადგან) და <b>deshalb</b> (ამიტომ) ზმნას ბოლოში არ გადაიტანს.</p>`,
ex:`Ich bleibe zu Hause, weil ich krank bin. = სახლში ვრჩები, რადგან ავად ვარ.
Wenn ich Zeit habe, rufe ich dich an. = თუ მეცლება, დაგირეკავ.`,
d:`Ich bleibe zu Hause, _ ich krank bin. | weil | dass,wenn | სახლში ვრჩები, რადგან ავად ვარ.
Ich glaube, _ er recht hat. | dass | weil,wenn | მგონი, ის მართალია.
_ es regnet, nehme ich ein Taxi. | Wenn | Dass,Oder | თუ წვიმს, ტაქსით წავალ.
Ich komme nicht, weil ich keine Zeit _. | habe | hat,haben | ვერ მოვალ, რადგან დრო არ მაქვს.
Sie sagt, dass sie morgen _. | kommt | kommen,komme | ამბობს, რომ ხვალ მოვა.
Ruf mich an, wenn du Zeit _. | hast | hat,habe | დამირეკე, როცა მოიცლი.
Ich bin müde, _ ich schlecht geschlafen habe. | weil | dass,und | დაღლილი ვარ, რადგან ცუდად მეძინა.
Ich weiß, _ das schwer ist. | dass | weil,wenn | ვიცი, რომ ეს რთულია.`},
{id:'konj2',l:'A2',t:'თავაზიანი თხოვნა: könnten, würden',x:`<ul><li><b>könnten</b>: Könnten Sie mir helfen? — ხომ ვერ დამეხმარებოდით?</li><li><b>würden</b> + ინფინიტივი: Würden Sie das Fenster öffnen? Ich würde gern reisen.</li><li><b>hätte gern</b>: Ich hätte gern einen Kaffee. — ერთი ყავა მინდა.</li><li><b>wäre</b>: Das wäre toll! — ეს მშვენიერი იქნებოდა!</li></ul><p>რჩევა: An deiner Stelle würde ich … / Du solltest …</p>`,
tb:[['','können','werden','haben','sein'],['ich','könnte','würde','hätte','wäre'],['du','könntest','würdest','hättest','wärst'],['er / sie / es','könnte','würde','hätte','wäre'],['wir','könnten','würden','hätten','wären'],['sie / Sie','könnten','würden','hätten','wären']],
ex:`Könnten Sie mir bitte helfen? = ხომ ვერ დამეხმარებოდით?
Ich hätte gern ein Doppelzimmer. = ორადგილიანი ოთახი მინდა.`,
d:`_ Sie mir bitte helfen? | Könnten | Konnten,Könntest | ხომ ვერ დამეხმარებოდით?
Ich _ gern einen Kaffee. | hätte | hatte,hättest | ერთი ყავა მინდა.
_ du mir das Salz geben? | Würdest | Würde,Wurdest | მარილს ხომ ვერ მომაწვდი?
Ich _ gern nach Italien fahren. | würde | wurde,würdest | იტალიაში წასვლა მინდა.
Das _ schön! | wäre | war,wären | ეს კარგი იქნებოდა!
An deiner Stelle _ ich zum Arzt gehen. | würde | wurde,werde | შენს ადგილას ექიმთან წავიდოდი.
_ ich bitte die Rechnung haben? | Könnte | Konnte,Könnten | შეიძლება ანგარიში?
Wir _ gern ein Doppelzimmer. | hätten | hatten,hätte | ორადგილიანი ოთახი გვინდა.`},
{id:'reflex',l:'A2',t:'უკუქცევითი ზმნები (sich)',x:`<p>ზმნები ნაცვალსახელ <b>sich</b>-ით: sich freuen (გახარება), sich waschen, sich anziehen, sich treffen, sich interessieren für, sich beeilen, sich setzen, sich erinnern.</p>`,
tb:[['პირი','ნაცვალსახ.','მაგალითი'],['ich','mich','Ich freue mich.'],['du','dich','Du freust dich.'],['er / sie / es','sich','Er freut sich.'],['wir','uns','Wir freuen uns.'],['ihr','euch','Ihr freut euch.'],['sie / Sie','sich','Sie freuen sich.']],
ex:`Ich freue mich auf das Wochenende. = შაბათ-კვირას მოუთმენლად ველი.
Wir treffen uns um acht. = რვაზე ვხვდებით.`,
d:`Ich freue _ auf das Wochenende. | mich | mir,sich | შაბათ-კვირას მოუთმენლად ველი.
Er wäscht _. | sich | ihn,ihm | ის იბანს.
Wir treffen _ um acht. | uns | euch,sich | რვაზე ვხვდებით.
Interessierst du _ für Musik? | dich | dir,sich | მუსიკით გაინტერესდები?
Ihr müsst _ beeilen. | euch | uns,sich | უნდა იჩქაროთ.
Ich ziehe _ an. | mich | mir,sich | ვიცვამ.
Anna erinnert _ nicht. | sich | ihr,sie | ანას არ ახსოვს.
Setzen Sie _ bitte! | sich | Sie,Ihnen | დაბრძანდით!`},
{id:'adjd',l:'A2',t:'ზედსართავის დაბოლოებები',x:`<p>შემასმენელში ზედსართავი უცვლელია: Das Auto ist <b>neu</b>. არსებითის წინ დაბოლოებას იღებს.</p><p>der/die/das-ის შემდეგ — <b>-e</b> ან <b>-en</b>. ein-ის შემდეგ, როცა არტიკლი სქესს არ აჩვენებს, ზედსართავი აჩვენებს: ein neu<b>er</b> Tisch, ein neu<b>es</b> Auto.</p><p>Dativ-ში და მრავლობითში (der/die/das-ის შემდეგ) ყოველთვის <b>-en</b>.</p>`,
tb:[['','der','die','das','მრავლ.'],['Nom. der…','der neue','die neue','das neue','die neuen'],['Nom. ein…','ein neuer','eine neue','ein neues','neue'],['Akk. der…','den neuen','die neue','das neue','die neuen'],['Akk. ein…','einen neuen','eine neue','ein neues','neue'],['Dativ','dem neuen','der neuen','dem neuen','den neuen']],
ex:`Ich habe eine neue Wohnung. = ახალი ბინა მაქვს.
Das ist ein schönes Kleid. = ეს ლამაზი კაბაა.`,
d:`Das ist ein _ Auto. | neues | neue,neuer | ეს ახალი მანქანაა.
Ich habe einen _ Hund. | kleinen | kleiner,kleine | პატარა ძაღლი მყავს.
Der _ Mann ist mein Lehrer. | alte | alter,alten | ის მოხუცი კაცი ჩემი მასწავლებელია.
Ich trinke gern _ Kaffee. | schwarzen | schwarzer,schwarze | შავი ყავა მიყვარს.
Sie trägt eine _ Jacke. | rote | roten,roter | წითელი ქურთუკი აცვია.
Wir fahren mit dem _ Zug. | schnellen | schnelle,schneller | სწრაფი მატარებლით მივდივართ.
Das ist eine _ Idee. | gute | guter,guten | ეს კარგი იდეაა.
Wir wohnen in einem _ Haus. | großen | großes,große | დიდ სახლში ვცხოვრობთ.`}
];

/* Reading I: how German letters sound. [letters, ქართ. ბგერა, მაგალითი, ახსნა] */
const PHON = [
{t:'ხმოვნები და გრძელი/მოკლე',r:[
['a, e, i, o, u','ა, ე, ი, ო, უ','Name, Tee, Kino, Brot, gut','ხმოვნები ქართულის მსგავსია. ორმაგი ხმოვანი ან ხმოვნის შემდეგ h = გრძელი: Tee, Sohn.'],
['h ხმოვნის შემდეგ','არ წარმოითქმის','Sohn, fahren, Uhr','h ხმოვანს აგრძელებს, თავად არ ისმის. სიტყვის დასაწყისში ჰ-ა: Haus.'],
['ორმაგი თანხმოვანი','მოკლე ხმოვანი','Bett, Mutter, kommen','ორმაგი თანხმოვნის წინ ხმოვანი მოკლეა.'],
['-e ბოლოში','სუსტი ე','Liebe, Name, Tasche','ბოლო e ყოველთვის წარმოითქმის, მაგრამ სუსტად.'],
['-er ბოლოში','ა-ს მსგავსი','Vater, Lehrer, Wasser','-er ბოლოში ჟღერს როგორც მოკლე „ა“: ფატა.']]},
{t:'უმლაუტები: ä, ö, ü, ß',r:[
['ä','ე','Mädchen, Käse, spät','ä ≈ ქართული ე.'],
['ö','ო და ე ერთად','schön, Österreich, hören','ტუჩები ო-სთვის დაამრგვალე და თქვი ე.'],
['ü','უ და ი ერთად','Tür, müde, fünf','ტუჩები უ-სთვის დაამრგვალე და თქვი ი.'],
['ß','ს','Straße, groß, heißen','ß = ორმაგი ს, გრძელი ხმოვნის შემდეგ.']]},
{t:'ხმოვანთა წყვილები: ei, ie, eu, au',r:[
['ei','აი','mein, Zeit, drei','ei ყოველთვის „აი“-ა: მაინ.'],
['ie','ი (გრძელი)','Liebe, vier, Bier','ie ყოველთვის გრძელი „ი“-ა.'],
['eu, äu','ოი','heute, neu, Häuser','eu და äu = „ოი“: ჰოიტე.'],
['au','აუ','Haus, Frau, kaufen','au = „აუ“.']]},
{t:'sch, sp, st, ch',r:[
['sch','შ','Schule, schön, Tasche','sch = შ.'],
['sp, st დასაწყისში','შპ, შტ','Sprache, Straße, Stadt','სიტყვის ან ფუძის დასაწყისში s ჟღერს როგორც შ: შპრახე.'],
['ch (a, o, u, au შემდეგ)','ხ','Buch, Nacht, auch','ღრმა „ხ“.'],
['ch (e, i, ä, ö, ü შემდეგ)','რბილი ხ / ჰ','ich, nicht, Milch','ენის შუა ნაწილით, რბილად, „ჰ“-სა და „ხ“-ს შორის.'],
['chs','ქს','sechs, wachsen','chs = ქს: ზექს.']]},
{t:'z, w, v, s, j',r:[
['z, tz','ც','Zeit, zehn, Platz','z ყოველთვის „ც“-ა: ცაიტ.'],
['w','ვ','Wasser, wo, wie','w = ვ.'],
['v','ფ (ხშირად)','Vater, viel, vier','v უმეტესად „ფ“-ა; ნასესხებ სიტყვებში ვ: Vase.'],
['s ხმოვნის წინ','ზ','Sonne, sieben, Rose','ხმოვნის წინ s = ზ: ზონე.'],
['j','ი (იოტი)','ja, Jahr, Juli','j = მოკლე „ი“: ია.']]},
{t:'ბოლოს: -ig, -b/-d/-g, r, qu, pf',r:[
['-ig ბოლოში','იხ (რბილი)','zwanzig, richtig, billig','-ig ჟღერს როგორც -იხ: ცვანციხ.'],
['b, d, g ბოლოში','პ, ტ, კ','gelb, Hund, Tag','სიტყვის ბოლოს ჟღერადი ყრუვდება: ჰუნტ, ტაკ.'],
['r','ხახისმიერი რ','rot, Brot, Reise','r წარმოითქმის ყელში, ღ-ს მსგავსად.'],
['qu','კვ','Quittung, bequem','qu = კვ.'],
['pf','პფ','Apfel, Kopf, Pferd','ორივე ბგერა ისმის: აპფელ.']]},
{t:'მახვილი და წინადადების მელოდია',r:[
['მახვილი','პირველ მარცვალზე','Name, Arbeit, Kinder','გერმანულ სიტყვებში მახვილი ჩვეულებრივ პირველ მარცვალზეა.'],
['be-, ge-, ver-, er-','მახვილის გარეშე','bezahlen, gesehen, verstehen','ამ თავსართებზე მახვილი არ მოდის.'],
['-ieren, -ion, -ei','მახვილი ბოლოში','studieren, Station, Bäckerei','ამ დაბოლოებებზე მახვილი ბოლოსკენ მოდის.'],
['კითხვა','ხმა მაღლდება','Kommst du?','კი/არა კითხვაში ბოლოში ხმა მაღლდება; W-კითხვაში დაბლდება.']]}
];

/* Reading II: texts. s: "Deutsch = ქართული" sentences. q: question | right | wrong1;wrong2 */
const TEXTS = [
{id:'t1',l:'A1',t:'Ich heiße Nino',s:`Hallo! Ich heiße Nino. = გამარჯობა! მე ნინო მქვია.
Ich bin 24 Jahre alt. = 24 წლის ვარ.
Ich komme aus Georgien, aus Kutaissi. = საქართველოდან ვარ, ქუთაისიდან.
Jetzt wohne ich in Tiflis. = ახლა თბილისში ვცხოვრობ.
Ich bin Studentin. = სტუდენტი ვარ.
Ich lerne Deutsch, weil ich in Deutschland studieren möchte. = გერმანულს ვსწავლობ, რადგან გერმანიაში სწავლა მინდა.
Ich spreche Georgisch, Englisch und ein bisschen Deutsch. = ვლაპარაკობ ქართულად, ინგლისურად და ცოტა გერმანულად.
Meine Hobbys sind Lesen und Tanzen. = ჩემი ჰობია კითხვა და ცეკვა.`,
q:`საიდან არის ნინო? | ქუთაისიდან | თბილისიდან;ბერლინიდან
რას აკეთებს ნინო? | სწავლობს | მუშაობს ექიმად;ასწავლის
რატომ სწავლობს გერმანულს? | გერმანიაში სწავლა უნდა | გერმანიაში მეგობარი ჰყავს;სამსახურისთვის`},
{id:'t2',l:'A1',t:'Meine Familie',s:`Das ist meine Familie. = ეს ჩემი ოჯახია.
Mein Vater heißt Levan. Er ist Lehrer. = მამაჩემს ლევანი ჰქვია. ის მასწავლებელია.
Meine Mutter heißt Tamar. Sie arbeitet im Krankenhaus. = დედაჩემს თამარი ჰქვია. ის საავადმყოფოში მუშაობს.
Ich habe einen Bruder und eine Schwester. = ერთი ძმა და ერთი და მყავს.
Mein Bruder ist 16 und geht noch zur Schule. = ჩემი ძმა 16 წლისაა და ჯერ კიდევ სკოლაში დადის.
Meine Schwester ist verheiratet und hat ein Kind. = ჩემი და გათხოვილია და ერთი შვილი ჰყავს.
Am Sonntag essen wir immer zusammen. = კვირაობით ყოველთვის ერთად ვსადილობთ.`,
q:`რა პროფესიისაა მამა? | მასწავლებელი | ექიმი;მზარეული
სად მუშაობს დედა? | საავადმყოფოში | სკოლაში;ბანკში
როდის სადილობენ ერთად? | კვირას | შაბათს;ყოველდღე`},
{id:'t3',l:'A1',t:'Im Supermarkt',s:`Heute ist Samstag. Anna geht in den Supermarkt. = დღეს შაბათია. ანა სუპერმარკეტში მიდის.
Sie braucht Brot, Milch, Käse und Obst. = მას სჭირდება პური, რძე, ყველი და ხილი.
Die Äpfel sind heute im Angebot. = ვაშლები დღეს აქციაშია.
Ein Kilo kostet nur 1,99 Euro. = ერთი კილო მხოლოდ 1,99 ევრო ღირს.
Anna kauft zwei Kilo. = ანა ორ კილოს ყიდულობს.
An der Kasse bezahlt sie mit Karte. = სალაროსთან ბარათით იხდის.
Sie braucht keine Tüte, sie hat eine Tasche. = პარკი არ სჭირდება, ჩანთა აქვს.`,
q:`რა არის დღეს აქციაში? | ვაშლი | ყველი;პური
როგორ იხდის ანა? | ბარათით | ნაღდით;არ იხდის
რატომ არ სჭირდება პარკი? | ჩანთა აქვს | ძალიან ძვირია;ცოტა იყიდა`},
{id:'t4',l:'A1',t:'Mein Tag',s:`Ich stehe jeden Tag um sieben Uhr auf. = ყოველდღე შვიდ საათზე ვდგები.
Zuerst trinke ich einen Kaffee. = ჯერ ყავას ვსვამ.
Um acht Uhr fahre ich mit dem Bus zur Arbeit. = რვა საათზე ავტობუსით სამსახურში მივდივარ.
Ich arbeite von neun bis fünf Uhr. = ცხრიდან ხუთ საათამდე ვმუშაობ.
Am Mittag esse ich mit meinen Kollegen. = შუადღეს კოლეგებთან ერთად ვსადილობ.
Am Abend koche ich und sehe fern. = საღამოს ვამზადებ საჭმელს და ტელევიზორს ვუყურებ.
Um elf Uhr gehe ich ins Bett. = თერთმეტ საათზე ვწვები.`,
q:`რომელ საათზე დგება? | 7-ზე | 8-ზე;9-ზე
რით მიდის სამსახურში? | ავტობუსით | მატარებლით;ფეხით
რას აკეთებს საღამოს? | ამზადებს საჭმელს და უყურებს ტელევიზორს | თამაშობს ფეხბურთს;მუშაობს`},
{id:'t5',l:'A1',t:'Eine Nachricht von Max',s:`Hallo Giorgi, = გამარჯობა, გიორგი,
hast du am Freitag Zeit? = პარასკევს გცალია?
Ich habe Geburtstag und mache eine kleine Party. = დაბადების დღე მაქვს და პატარა წვეულებას ვაწყობ.
Die Party beginnt um acht Uhr bei mir zu Hause. = წვეულება რვა საათზე იწყება ჩემთან სახლში.
Kannst du bitte Musik mitbringen? = მუსიკის მოტანა შეგიძლია?
Bitte antworte bis Mittwoch. = გთხოვ, ოთხშაბათამდე მიპასუხე.
Viele Grüße, Max = მრავალი მოკითხვით, მაქსი`,
q:`რატომ აწყობს მაქსი წვეულებას? | დაბადების დღე აქვს | ახალ ბინაში გადავიდა;სამსახური იშოვა
სად იქნება წვეულება? | მაქსის სახლში | რესტორანში;კაფეში
რა უნდა მოიტანოს გიორგიმ? | მუსიკა | ნამცხვარი;სასმელი`},
{id:'t6',l:'A1',t:'Im Café',s:`Kellner: Guten Tag! Was möchten Sie? = მიმტანი: გამარჯობა! რას ინებებთ?
Gast: Ich hätte gern einen Tee mit Milch. = სტუმარი: ერთი ჩაი რძით მინდა.
Kellner: Möchten Sie auch etwas essen? = მიმტანი: საჭმელსაც ხომ არ ინებებთ?
Gast: Ja, ein Stück Apfelkuchen, bitte. = სტუმარი: კი, ერთი ნაჭერი ვაშლის ღვეზელი, თუ შეიძლება.
Kellner: Gern. Das macht 6,50 Euro. = მიმტანი: სიამოვნებით. სულ 6,50 ევრო.
Gast: Hier sind sieben Euro. Stimmt so. = სტუმარი: აი შვიდი ევრო. ხურდა დაიტოვეთ.`,
q:`რას სვამს სტუმარი? | ჩაის რძით | ყავას;წვენს
რამდენი იყო ანგარიში? | 6,50 ევრო | 7 ევრო;5 ევრო
რამდენს იტოვებს მიმტანი? | 50 ცენტს | ერთ ევროს;არაფერს`},
{id:'t7',l:'A1',t:'Wohnung zu vermieten',s:`Schöne 2-Zimmer-Wohnung in Berlin-Mitte. = ლამაზი ოროთახიანი ბინა ბერლინის ცენტრში.
55 Quadratmeter, 3. Stock, mit Balkon. = 55 კვადრატული მეტრი, მე-3 სართული, აივნით.
Die Küche ist neu. = სამზარეულო ახალია.
Miete: 850 Euro plus Nebenkosten. = ქირა: 850 ევრო პლუს კომუნალური ხარჯები.
Die U-Bahn ist nur 5 Minuten entfernt. = მეტრომდე მხოლოდ 5 წუთია.
Frei ab 1. März. = თავისუფალია 1 მარტიდან.
Bitte rufen Sie Frau Schulz an: 030 555 1234. = გთხოვთ, დაურეკოთ ქალბატონ შულცს: 030 555 1234.`,
q:`რამდენ ოთახიანია ბინა? | ორ | სამ;ერთ
რა შედის ქირაში 850 ევროს გარდა? | კომუნალური ხარჯები ცალკეა | ყველაფერი შედის;ავეჯი
როდიდან არის თავისუფალი? | 1 მარტიდან | ახლავე;1 მაისიდან`},
{id:'t8',l:'A2',t:'Mein Wochenende',s:`Am Wochenende war ich mit meiner Freundin in München. = შაბათ-კვირას მეგობართან ერთად მიუნხენში ვიყავი.
Wir sind am Samstagmorgen mit dem Zug gefahren. = შაბათს დილით მატარებლით ვიმგზავრეთ.
Die Fahrt hat vier Stunden gedauert. = მგზავრობა ოთხ საათს გაგრძელდა.
Zuerst haben wir die Altstadt besichtigt. = ჯერ ძველი ქალაქი დავათვალიერეთ.
Am Abend haben wir in einem typischen Restaurant gegessen. = საღამოს ტიპურ რესტორანში ვივახშმეთ.
Am Sonntag hat es leider geregnet. = კვირას სამწუხაროდ იწვიმა.
Deshalb sind wir ins Museum gegangen. = ამიტომ მუზეუმში წავედით.
Es war ein tolles Wochenende! = მშვენიერი შაბათ-კვირა იყო!`,
q:`რით იმგზავრეს? | მატარებლით | თვითმფრინავით;მანქანით
რამდენ ხანს გაგრძელდა მგზავრობა? | ოთხ საათს | ორ საათს;მთელ დღეს
რატომ წავიდნენ კვირას მუზეუმში? | წვიმდა | მუზეუმი უფასო იყო;დაიღალნენ`},
{id:'t9',l:'A2',t:'Am Flughafen',s:`Levan fliegt heute von Tiflis nach Frankfurt. = ლევანი დღეს თბილისიდან ფრანკფურტში მიფრინავს.
Er ist schon um vier Uhr morgens am Flughafen. = ის უკვე დილის ოთხ საათზე აეროპორტშია.
Am Schalter checkt er seinen Koffer ein. = დახლთან ჩემოდანს აბარებს.
Er möchte einen Fensterplatz, aber es gibt nur noch Gangplätze. = ფანჯარასთან ადგილი უნდა, მაგრამ მხოლოდ დერეფანთან ადგილებია დარჩენილი.
Dann geht er durch die Passkontrolle. = მერე საპასპორტო კონტროლს გადის.
Leider hat der Flug eine Stunde Verspätung. = სამწუხაროდ, რეისი ერთი საათით აგვიანებს.
Levan trinkt einen Kaffee und liest ein Buch. = ლევანი ყავას სვამს და წიგნს კითხულობს.
In Frankfurt muss er nach Hamburg umsteigen. = ფრანკფურტში ჰამბურგის რეისზე უნდა გადაჯდეს.`,
q:`რა ადგილი მიიღო ლევანმა? | დერეფანთან | ფანჯარასთან;პირველ რიგში
რა პრობლემაა რეისთან? | ერთი საათით აგვიანებს | გაუქმდა;ჩემოდანი დაიკარგა
სად არის ლევანის საბოლოო მიმართულება? | ჰამბურგი | ფრანკფურტი;მიუნხენი`},
{id:'t10',l:'A2',t:'Beim Arzt',s:`Herr Kipiani fühlt sich seit drei Tagen nicht gut. = ბატონი ყიფიანი სამი დღეა ცუდად გრძნობს თავს.
Er hat Halsschmerzen, Husten und ein bisschen Fieber. = ყელი სტკივა, ახველებს და ოდნავ სიცხე აქვს.
Am Montag ruft er in der Praxis an und bekommt einen Termin. = ორშაბათს კლინიკაში რეკავს და ვიზიტის დროს იღებს.
Die Ärztin untersucht ihn und sagt: „Sie haben eine Erkältung.“ = ექიმი სინჯავს და ეუბნება: „გაციებული ხართ“.
Sie schreibt ihm ein Rezept für Tabletten. = აბებზე რეცეპტს უწერს.
Er soll viel Tee trinken und drei Tage zu Hause bleiben. = ბევრი ჩაი უნდა დალიოს და სამი დღე სახლში დარჩეს.
Er bekommt eine Krankmeldung für seinen Chef. = უფროსისთვის ავადმყოფობის ცნობას იღებს.`,
q:`რა ჭირს ბატონ ყიფიანს? | გაციება | მუცლის ტკივილი;ალერგია
რამდენი დღე უნდა დარჩეს სახლში? | სამი | ერთი;ერთი კვირა
რას აძლევს ექიმი? | რეცეპტს და ავადმყოფობის ცნობას | მხოლოდ ჩაის;არაფერს`},
{id:'t11',l:'A2',t:'Eine E-Mail an die Sprachschule',s:`Sehr geehrte Damen und Herren, = ძვირფასო ქალბატონებო და ბატონებო,
ich interessiere mich für Ihren Deutschkurs A2. = მაინტერესებს თქვენი A2 დონის გერმანულის კურსი.
Ich arbeite von Montag bis Freitag, deshalb kann ich nur am Abend oder am Wochenende. = ორშაბათიდან პარასკევამდე ვმუშაობ, ამიტომ მხოლოდ საღამოს ან შაბათ-კვირას შემიძლია.
Könnten Sie mir bitte sagen, wann der nächste Kurs beginnt? = ხომ ვერ მეტყოდით, როდის იწყება შემდეგი კურსი?
Ich möchte auch wissen, was der Kurs kostet. = ასევე მინდა ვიცოდე, რა ღირს კურსი.
Vielen Dank im Voraus. = წინასწარ დიდი მადლობა.
Mit freundlichen Grüßen = პატივისცემით,
Davit Beridze = დავით ბერიძე`,
q:`რა დონის კურსი აინტერესებს? | A2 | A1;B1
როდის შეუძლია სწავლა? | საღამოს ან შაბათ-კვირას | მხოლოდ დილით;ყოველთვის
რა ორ რამეს კითხულობს? | როდის იწყება და რა ღირს | სად არის და ვინ ასწავლის;რამდენი სტუდენტია`},
{id:'t12',l:'A2',t:'Wetter und Pläne',s:`Morgen wird das Wetter in ganz Deutschland schön. = ხვალ მთელ გერმანიაში კარგი ამინდი იქნება.
Im Süden scheint die Sonne und es wird bis zu 25 Grad warm. = სამხრეთში მზე ანათებს და 25 გრადუსამდე დათბება.
Im Norden gibt es am Nachmittag ein paar Wolken. = ჩრდილოეთში შუადღისას რამდენიმე ღრუბელი იქნება.
Am Wochenende kommt Regen aus dem Westen. = შაბათ-კვირას დასავლეთიდან წვიმა მოვა.
Wenn das Wetter gut ist, gehen viele Leute wandern oder schwimmen. = თუ ამინდი კარგია, ბევრი ადამიანი ლაშქრობაზე ან საცურაოდ მიდის.
Wenn es regnet, gehen sie lieber ins Kino oder ins Café. = თუ წვიმს, კინოში ან კაფეში წასვლა ურჩევნიათ.`,
q:`სად იქნება ყველაზე თბილა? | სამხრეთში | ჩრდილოეთში;დასავლეთში
როდის მოვა წვიმა? | შაბათ-კვირას | ხვალ;დღეს საღამოს
რას აკეთებენ ხალხი წვიმაში? | კინოში ან კაფეში მიდიან | ლაშქრობაზე მიდიან;ცურავენ`},
{id:'t13',l:'A2',t:'Meine neue Arbeit',s:`Seit einem Monat arbeite ich in einer IT-Firma in Hamburg. = ერთი თვეა ჰამბურგში IT კომპანიაში ვმუშაობ.
Meine Kollegen sind sehr nett und hilfsbereit. = ჩემი კოლეგები ძალიან კარგები და დამხმარეები არიან.
Wir sprechen im Büro meistens Deutsch, manchmal auch Englisch. = ოფისში უმეტესად გერმანულად ვლაპარაკობთ, ზოგჯერ ინგლისურადაც.
Am Anfang war es schwer, weil ich nicht alles verstanden habe. = თავიდან რთული იყო, რადგან ყველაფერი არ მესმოდა.
Jetzt geht es schon viel besser. = ახლა უკვე ბევრად უკეთესადაა.
Jeden Montag haben wir eine Besprechung. = ყოველ ორშაბათს თათბირი გვაქვს.
Ich finde meine Arbeit interessant, aber das Gehalt könnte höher sein. = ჩემს სამუშაოს საინტერესოდ მივიჩნევ, მაგრამ ხელფასი შეიძლებოდა უფრო მაღალი ყოფილიყო.`,
q:`რამდენი ხანია მუშაობს ახალ სამსახურში? | ერთი თვე | ერთი წელი;ერთი კვირა
რატომ იყო თავიდან რთული? | ყველაფერი არ ესმოდა | კოლეგები არ იყვნენ კარგები;ბევრს მუშაობდა
რით არ არის კმაყოფილი? | ხელფასით | კოლეგებით;ოფისით`},
{id:'t14',l:'A2',t:'Ein Brief an die Vermieterin',s:`Liebe Frau Schulz, = ძვირფასო ქალბატონო შულც,
leider funktioniert die Heizung in meiner Wohnung seit gestern nicht. = სამწუხაროდ, ჩემს ბინაში გათბობა გუშინდელი დღიდან არ მუშაობს.
Es ist sehr kalt, besonders am Abend. = ძალიან ცივა, განსაკუთრებით საღამოს.
Könnten Sie bitte einen Techniker schicken? = ხომ ვერ გამოგზავნიდით ტექნიკოსს?
Ich bin morgen ab 16 Uhr zu Hause. = ხვალ 16 საათიდან სახლში ვარ.
Wenn das nicht geht, rufen Sie mich bitte an. = თუ ეს არ გამოვა, გთხოვთ, დამირეკოთ.
Vielen Dank und viele Grüße = დიდი მადლობა და მრავალი მოკითხვა,
Nino Abashidze = ნინო აბაშიძე`,
q:`რა პრობლემაა? | გათბობა არ მუშაობს | შხაპი გაფუჭდა;ფანჯარა გატყდა
რას სთხოვს ნინო? | ტექნიკოსის გამოგზავნას | ქირის შემცირებას;ახალ ბინას
როდის არის სახლში? | ხვალ 16 საათიდან | დღეს დილით;შაბათს`}
];

/* Writing: models and tasks */
const MAILPH = [
['მიმართვა (არაფორმალური)','Liebe Anna, / Lieber Max, / Hallo Giorgi,'],
['მიმართვა (ფორმალური)','Sehr geehrte Frau Weber, / Sehr geehrter Herr Klein, / Sehr geehrte Damen und Herren,'],
['დაწყება','Vielen Dank für deine Nachricht. / Wie geht es dir? / Ich schreibe Ihnen, weil …'],
['თხოვნა','Könnten Sie mir bitte … ? / Kannst du bitte … ? / Ich hätte gern Informationen über …'],
['ბოდიში და უარი','Leider kann ich nicht kommen, weil … / Es tut mir leid, aber …'],
['თანხმობა','Ja, ich komme gern. / Das ist eine gute Idee! / Ich bin einverstanden.'],
['დასრულება','Ich freue mich auf deine Antwort. / Bis bald! / Vielen Dank im Voraus.'],
['გამოთხოვება (არაფორმალური)','Viele Grüße / Liebe Grüße / Bis dann'],
['გამოთხოვება (ფორმალური)','Mit freundlichen Grüßen']
];
const MODELS = [
{t:'ვაგვიანებ (SMS მეგობარს)',de:`Hallo Lisa, tut mir leid, ich komme 15 Minuten später. Der Bus hat Verspätung. Bestell schon mal einen Kaffee für mich! Bis gleich, Davit`,ka:`გამარჯობა ლიზა, ბოდიში, 15 წუთით დავაგვიანებ. ავტობუსი აგვიანებს. ჩემთვისაც შეუკვეთე ყავა! მალე გნახავ, დავითი`},
{t:'მოწვევაზე თანხმობა',de:`Liebe Maria, vielen Dank für die Einladung! Ich komme sehr gern zu deiner Party. Soll ich etwas mitbringen? Vielleicht einen Salat oder Getränke? Liebe Grüße, Nino`,ka:`ძვირფასო მარია, დიდი მადლობა მოწვევისთვის! ძალიან სიამოვნებით მოვალ შენს წვეულებაზე. რამე ხომ არ მოვიტანო? იქნებ სალათი ან სასმელი? თბილი მოკითხვით, ნინო`},
{t:'ვიზიტის გაუქმება (ფორმალური)',de:`Sehr geehrte Frau Doktor Braun, leider kann ich am Dienstag um 10 Uhr nicht zum Termin kommen, weil ich arbeiten muss. Könnten wir den Termin auf Donnerstag verschieben? Mit freundlichen Grüßen, Giorgi Beridze`,ka:`პატივცემულო ექიმო ბრაუნ, სამწუხაროდ, სამშაბათს 10 საათზე ვიზიტზე ვერ მოვალ, რადგან უნდა ვიმუშაო. ხომ ვერ გადავიტანდით ვიზიტს ხუთშაბათზე? პატივისცემით, გიორგი ბერიძე`},
{t:'სასტუმროს დაჯავშნა',de:`Sehr geehrte Damen und Herren, ich möchte vom 12. bis 15. Mai ein Doppelzimmer reservieren. Ist das Frühstück inklusive? Gibt es einen Parkplatz? Vielen Dank im Voraus. Mit freundlichen Grüßen, Tamar Kapanadze`,ka:`ძვირფასო ქალბატონებო და ბატონებო, მინდა 12-დან 15 მაისამდე ორადგილიანი ოთახის დაჯავშნა. საუზმე შედის ფასში? არის პარკინგი? წინასწარ დიდი მადლობა. პატივისცემით, თამარ კაპანაძე`},
{t:'კოლეგას: ავად ვარ',de:`Hallo Thomas, ich bin heute leider krank und kann nicht ins Büro kommen. Kannst du bitte die Besprechung um 11 Uhr übernehmen? Ich schicke dir die Präsentation per E-Mail. Danke und viele Grüße, Levan`,ka:`გამარჯობა თომას, დღეს სამწუხაროდ ავად ვარ და ოფისში ვერ მოვალ. შეგიძლია 11 საათის თათბირი შენ წაიყვანო? პრეზენტაციას ელფოსტით გამოგიგზავნი. მადლობა და მოკითხვა, ლევანი`}
];
/* tasks: t, prompt (ka), points, need (keywords any of each group, separated by |), min words, model */
const TASKS = [
{id:'w1',l:'A1',t:'თავის წარდგენა',p:'დაწერე 5–6 წინადადება შენს თავზე: სახელი, ასაკი, საიდან ხარ, სად ცხოვრობ, რას საქმიანობ, რა ენებზე ლაპარაკობ.',k:['heiße|name','jahre','komme','wohne','spreche|lerne'],min:30,m:`Hallo! Ich heiße Davit. Ich bin 28 Jahre alt. Ich komme aus Georgien und wohne in Tiflis. Ich bin Ingenieur von Beruf. Ich spreche Georgisch, Englisch und ein bisschen Deutsch. Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.`},
{id:'w2',l:'A1',t:'SMS: ვაგვიანებ',p:'მეგობარს უნდა შეხვდე, მაგრამ აგვიანებ. მისწერე: რამდენით აგვიანებ, რატომ, და სთხოვე, დაგელოდოს.',k:['hallo|hi|liebe|lieber','später|verspätung','weil|bus|zug','warte|warten','grüße|bis'],min:20,m:`Hallo Anna, tut mir leid, ich komme 20 Minuten später, weil mein Bus Verspätung hat. Kannst du bitte im Café auf mich warten? Bis gleich! Viele Grüße, Davit`},
{id:'w3',l:'A1',t:'მოწვევაზე პასუხი',p:'მეგობარი შაბათს დაბადების დღეზე გეპატიჟება. უპასუხე: მადლობა, მოხვალ თუ არა, და იკითხე, რა მოიტანო.',k:['liebe|lieber|hallo','danke','komme','mitbringen|bringen','grüße'],min:25,m:`Liebe Sophie, vielen Dank für deine Einladung! Ich komme sehr gern am Samstag. Was soll ich mitbringen? Ich kann einen Kuchen backen. Liebe Grüße, Davit`},
{id:'w4',l:'A1',t:'ფორმალური: ინფორმაცია კურსზე',p:'მისწერე ენის სკოლას: გაინტერესებს A1 კურსი, იკითხე როდის იწყება, რა ღირს და არის თუ არა საღამოს კურსი.',k:['sehr geehrte','kurs','wann|beginnt','kostet|preis','freundlichen'],min:35,m:`Sehr geehrte Damen und Herren, ich interessiere mich für einen Deutschkurs A1. Wann beginnt der nächste Kurs? Was kostet der Kurs? Gibt es auch einen Kurs am Abend? Ich arbeite tagsüber. Mit freundlichen Grüßen, Davit Beridze`},
{id:'w5',l:'A2',t:'ვიზიტის გაუქმება',p:'ექიმთან ვიზიტი გაქვს ორშაბათს, მაგრამ ვერ მიდიხარ. დაწერე: ბოდიში, მიზეზი (weil…), ითხოვე ახალი დრო.',k:['sehr geehrte','leider|tut mir leid','weil','termin','freundlichen'],min:35,m:`Sehr geehrte Frau Doktor Müller, leider kann ich am Montag um 9 Uhr nicht zum Termin kommen, weil ich eine wichtige Besprechung bei der Arbeit habe. Könnte ich bitte einen neuen Termin bekommen? Am Mittwoch oder Donnerstag habe ich Zeit. Mit freundlichen Grüßen, Davit Beridze`},
{id:'w6',l:'A2',t:'შაბათ-კვირა (წარსული)',p:'მეგობარს მისწერე, რა გააკეთე შაბათ-კვირას: სად იყავი, რა ნახე, რა ჭამე, როგორი იყო. გამოიყენე Perfekt.',k:['liebe|lieber|hallo','habe|bin','gegessen|gesehen|gefahren|gegangen|gemacht','war','grüße'],min:40,m:`Lieber Max, wie geht es dir? Am Wochenende bin ich mit meiner Schwester nach Batumi gefahren. Wir haben am Strand gelegen und sind im Meer geschwommen. Am Abend haben wir Fisch gegessen. Das Wetter war super! Was hast du gemacht? Viele Grüße, Davit`},
{id:'w7',l:'A2',t:'პრობლემა ბინაში',p:'მეპატრონეს მისწერე: რა არ მუშაობს ბინაში, რამდენი ხანია, სთხოვე დახმარება და მიუთითე, როდის ხარ სახლში.',k:['sehr geehrte|liebe|lieber','funktioniert|kaputt','seit','könnten|bitte','zu hause'],min:35,m:`Sehr geehrter Herr Wagner, leider funktioniert die Waschmaschine in meiner Wohnung seit Montag nicht. Könnten Sie bitte einen Techniker schicken? Ich bin jeden Tag ab 17 Uhr zu Hause. Vielen Dank. Mit freundlichen Grüßen, Davit Beridze`},
{id:'w8',l:'A2',t:'შენი აზრი: ქალაქი თუ სოფელი?',p:'დაწერე შენი აზრი: სად ჯობია ცხოვრება — ქალაქში თუ სოფელში? ორი არგუმენტი (weil, deshalb) და დასკვნა.',k:['meiner meinung|ich finde|ich glaube','weil','deshalb|aber','stadt','dorf|land'],min:45,m:`Ich finde, das Leben in der Stadt ist besser. Es gibt viele Geschäfte, Kinos und Restaurants. Außerdem findet man in der Stadt leichter Arbeit. Aber die Stadt ist laut und teuer, deshalb wohnen viele Familien lieber auf dem Land. Meiner Meinung nach ist die Stadt für junge Leute ideal und das Land für Familien mit Kindern.`}
];

/* 30-day path */
const LES = [
{t:'მისალმება',c:['greet'],g:['sein']},
{t:'რიცხვები და ფასები',c:['numbers'],g:['haben']},
{t:'თავის წარდგენა',c:['intro'],g:['praes']},
{t:'ოჯახი',c:['family'],g:['poss']},
{t:'კითხვები',c:['questions'],g:['wfragen']},
{t:'საჭმელი და სასმელი',c:['food'],g:['artikel']},
{t:'კაფე და რესტორანი',c:['restaurant'],g:['neg']},
{t:'მაღაზია',c:['shop'],g:['akk']},
{t:'ტანსაცმელი და ფერები',c:['clothes'],g:['plural']},
{t:'დრო და დღეები',c:['time'],g:['praep']},
{t:'ყოველდღიური ზმნები',c:['verbs'],g:['trenn']},
{t:'სახლი და ბინა',c:['home'],g:['modal']},
{t:'ქალაქი და გზა',c:['city'],g:['imp']},
{t:'ტრანსპორტი',c:['transport'],g:['praep','modal']},
{t:'A1 გამოცდა',test:1},
{t:'აეროპორტი და ფრენა',c:['airport'],g:['perf1']},
{t:'სასტუმრო',c:['hotel'],g:['perf2']},
{t:'ექიმი და აფთიაქი',c:['doctor'],g:['dativ']},
{t:'ამინდი და დასვენება',c:['weather','leisure'],g:['praet']},
{t:'ბანკი და ფოსტა',c:['bank'],g:['wechsel']},
{t:'სამსახური',c:['work'],g:['neben']},
{t:'ტელეფონი და შეხვედრები',c:['phone'],g:['reflex']},
{t:'აზრის გამოთქმა',c:['opinion'],g:['komp']},
{t:'თხოვნა და პასუხი',c:['request'],g:['konj2']},
{t:'აღწერა და ზედსართავები',c:['adj','intro'],g:['adjd']},
{t:'მოგზაურობა: გამეორება',c:['airport','hotel','transport'],g:['perf1','perf2']},
{t:'საყიდლები: გამეორება',c:['shop','restaurant','clothes'],g:['akk','adjd']},
{t:'ქალაქი და სერვისები',c:['doctor','bank','city'],g:['dativ','wechsel']},
{t:'კომუნიკაცია',c:['intro','opinion','request'],g:['neben','konj2']},
{t:'A2 გამოცდა',test:1}
];
