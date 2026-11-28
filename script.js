/*Sprache wechseln*/
let currentLang = 'de';
let hasPendingLanguageSelection = false;

const translations = {
    de: {
    hero_description: 'Individuelles Einzeltraining für nachhaltige Kraft, Beweglichkeit und körperliche Balance.',
    telefon: 'Telefon: +49 174 8238738',
    email: 'EMail: rebellpilates@pm.me',
    pilates: 'Pilates',
    instruktor: 'Instrukteurin',
    leistungsangebote: 'Leistungsangebote',
    apparate: 'Apparate',
    training: 'Training',
    trainingdescription: 'Gesunde Menschen ohne Verletzungen fangen normalerweise am Universal Reformer an. Die vier gleichmäßigen Federn wirken wie ein Raster und ermöglichen es der Trainerin, deine Ausrichtung schnell zu korrigieren. Bitte trage bequeme Sportkleidung, die deine Knöchel freilegt, damit deine Ausrichtung leichter erkannt werden kann. Wir vermeiden Kleidung mit Reißverschlüssen, da diese die Polsterung beschädigen können. Während des Workouts werden Socken getragen. Du kannst gerne ein Handtuch und eine Flasche Wasser mitbringen. Um Fortschritte zu erzielen und konsequent zu bleiben, lernst du 3-8 Mattenübungen, die du auch zu Hause durchführen kannst. Wir werden danach die gesamte Ausstattung des Studios gebrauchen, um dein Training am Reformer – das Herzstück und die Grundlage für Mattenübungen – weiterzuentwickeln. Für jede Einzelstunde wird die Instrukteurin ein individuell auf dich maßgeschneidertes Workout mit einem klaren Schwerpunkt und einem gut durchdachten Abschluss erstellen. Eine Trainingseinheit dauert in der Regel 50 Minuten. Wenn Contrology mit fachkundiger Anleitung und originaler Ausrüstung korrekt ausgeführt wird, wird es zu einer Investition, die deine Lebensqualität steigert. Jedes Training wird dir ein besseres Verständnis dafür vermitteln, wie du Contrology täglich in deinem Alltag integrieren kannst. Wenn du ein kurzfristiges Ziel hast (Rückbildung, bevorstehende Skireise oder Aufnahme einer neuen Sportart) oder ein mittelfristiges Ziel verfolgst (Linderung von Rückenschmerzen, Stärkung Ihres Beckenbodens, Vorbereitung auf einen Marathon) oder ein langfristiges Ziel anstrebst (schmerzfrei mit deinen Enkelkindern spielen, Osteoporose vorbeugen, Sarkopenie verlangsamen), teile dies deiner Instrukteurin bitte bei der Terminvereinbarung mit, damit sie dies bei der Planung deines Trainingsprogramms berücksichtigen kann.',
    erfahrungen: 'Erfahrungen',
    studio: 'Studio',
    welcome: "Herzlich willkommen bei Rebell Pilates, wo Du die ursprüngliche Methode von Joseph Pilates in ruhiger und privater Atmosphäre erleben kannst.",
    welcome2: "<span>Wer</span> Du bist bei Rebell Pilates genau richtig, wenn Du nach langfristigem Fitness und lebenslanger Beweglichkeit durch diszipliniertes Training suchst.",
    welcome3: "<span>Was</span> Du übst Contrology auf über Dutzend authentischen Geräten, basierend auf den ursprünglichen Patenten von Joseph Pilates. Beginne mit privater Einführung. Entwickle Deine Praxis durch kontinuierliches eigenständiges Üben unter Aufsicht.",
    welcome4: "<span>Wann</span> Du bestimmst Deine Trainingszeiten von montags bis freitags von 6:00 bis 20:00 Uhr und nach Vereinbarung an Wochenenden.",
    welcome5: "<span>Wo</span> Du erreichst Rebell Pilates Am Georgenstein 14 von Solln, Pullach, Harlaching, Grünwald, Schäftlarn, Straßlach-Dingharting und Icking-Wolfratshausen oder mit der S-Bahn von S7 Station Buchenhain",
    welcome6: "<span>Warum</span> Menschen beginnen mit Contrology zur Haltungskorrektur, zur Linderung chronischer Beschwerden, zur Verbesserung der Beweglichkeit, für mehr Rumpfstabilität und langfristige Kraft. Sie bleiben dabei, weil die Veränderungen messbar, funktional und nachhaltig sind.",
    josephpilates: "Hubertus Joseph Pilates hat seine Methode Contrology genannt und entwickelt, um das strukturelle Gleichgewicht wiederherzustellen, den Körper auf intelligente Weise zu stärken und eine echte muskuläre Kontrolle zu entwickeln. Contrology unterscheidet sich von anderen Trainingsarten durch seine einzigartigen Abläufe, fließenden Übergänge und speziell für diese Übungen entwickelten Apparate.",
    josephpilates2: "<span>1883</span> Pilates wurde in Mönchengladbach geboren.",
    josephpilates3: "<span>1915</span> Während des Ersten Weltkriegs kam Pilates in das Lager Knockaloe und fing dort an, Contrology zu entwickeln.",
    josephpilates4: "<span>1926</span> Pilates reiste zum zweiten Mal nach New York City, wo er mit seiner Lebensgefährtin Clara Zeuner ein Contrology Gym in der Nähe von Madison Square Gardens gründete.",
    josephpilates5: "<span>1934</span> Pilates veröffentlichte sein Buch „Your Health“, in dem er seine Philosophie darlegt.",
    josephpilates6: "<span>1945</span> Zusammen mit William John Miller veröffentlichte Pilates das Buch Return to Life Through Contrology, in dem die originalen Übungen präsentiert wurden.",
    josephpilates7: "<span>1967</span> Nach dem Tod von Pilates führt Clara das Studio in 939 8th Avenue weiter.",
    josephpilates8: "<span>1989</span> Das Pilates Studio verlegte sich nach 50 West 57th Street bei Drago’s Gym, wo es weiter von Romana Kryzanowska geführt wurde. Hier ist Deine Instrukteurin ausgebildet worden.",    instruktorin: 'Instrukteurin',
    instruktorin_text: 'Ehemalige Tänzerin Alice R. Talkington trainierte u.a. mit vormaligen Schülern von Joe und Clara Pilates wie z.B. Jay Grimes (1940-2024) und Edwina Fontaine (1928-2014). Nach der Ausbildung bei Romana’s Pilates arbeitete Alice in London, Genf, Wien und München als Instrukteurin. 2015 veranstaltete sie Deutschlands ersten Kongress für Contrology in Berlin mit Gratz Pilates als Equipment Sponsor. Während ihres vierjährigen Aufenthalts in Berlin war Alices Coach Moses Urbano, ein  Protégé von Romana Kryzanowska, ehemalige Schülerin von Pilates, die die Führung des umgezogenen Gyms nach Joes Tod übernommen hatte. Zu Alice`s ehemaligen Kunden gehören Christine Kaufmann (1945-2017), Opernsängerin Albina Shagimuratova, Schauspielerin Astrid Posner,  Musiker David Alan Cooper und Schriftsteller Benjamin von Stuckrad-Barre. Alice hatte die Gelegenheit, Lady Gaga während ihrer Chromatica Ball Tour in Boston zu trainieren. Bevor sie 2024 Rebell Pilates zunächst in Regensburg gründete, war Alice in Frankreich, Hongkong und den USA tätig. 2026 verlegte sie das Gym nach Baierbrunn. Sie lässt sich von weltweit renommierten Trainerinnen weiterbilden, u.a. Inelia Garcia, Dorothee Vandewalle und MeJo Wiggin.',
    leistungsangebote: 'Leistungsangebote',
    leistungsangebotedescription: "Rebell Pilates bietet etwas, das in der heutigen überfüllten Fitnesslandschaft selten geworden ist: echtes, originales Contrology mit Tiefe, Integrität und Zielbewusstsein. In einer Zeit, in der viele “Pilates” Studios 3 bis 14 Teilnehmern Bewegungen auf Reformer-ähnlichen Maschinen vorzeigen, unterrichten wir Contrology und nicht Choreographie. Wir machen keine Übungen auf Pilates-ähnlichen Geräten. Wir bieten die gesamte Methode von Pilates an – so, wie es ursprünglich in Form von Einzelstunden und eigenständigem Training auf authentischer Apparatur gelernt werden sollte.",
    leistungsangebotedescription2: "<span>Soli</span> 50 minütiges Einzeltraining für eine Person. Für Neulinge wird die 2. Soli bei Buchung innerhalb derselben Woche geschenkt.",
    leistungsangebotedescription3: "<span>Camaraderie</span> 50 minütiges privates Training für zwei Personen.",
    leistungsangebotedescription4: "<span>Class</span> Contrology unter Aufsicht üben und Deine Eigenständigkeit entwickeln, mindestens zweimal pro Woche.",
    apparate: 'Apparate',
    apparatedescription: "Genau so wie man auf einem englischen Sattel nicht Western reiten kann, ist es wichtig, Ausrüstung mit den richtigen Abmessungen und Federspannung zu verwenden, um eine sichere und angemessene Technik zu gewährleisten. Joseph Pilates baute mit seinem Bruder Friedrich eigene Geräte. Insgesamt hatte Pilates 26 Patente, beginnend 1922 mit dem Foot Corrector.",
    apparatedescription2: "<span>Reformer</span> Das Universal Reformer ist das bekannteste Großgerät, das sich 1924 patentieren ließ, bevor Pilates 1926 nach New York City auswanderte. Das von Pilates konzipierte Universal Reformer unterscheidet sich von anderen ähnlich aussehenden “Reformern”, indem der Rahmen nur 80 Zoll lang ist und es über nur vier Federn mit gleichem Widerstand verfügt. Die Riemen sind aus Leder gefertigt, nicht aus Seil, und bieten eine langanhaltende Nutzung. Die Räder für die Lederriemen sind direkt am Rahmen angesetzt und nicht auf sogenannten Risers, die den Federwiderstand und den Winkel der Bewegungen deutlich verändern. Die Fußstange ist nicht arretiert und kann mit den Füßen abgesenkt werden, wodurch fließende Übergänge zwischen den Übungen ermöglicht werden. Diese Eigenschaften ermöglichen es, ein Workout am Reformer ohne Pause der Reihe nach auszuführen und so ein intensives Cardio-Training zu absolvieren, was nicht möglich wäre, wenn man nach jeder Übung das Gerät einrichten oder anpassen muss.",
    apparatedescription3: "<span>Ped-o-Pull</span> Pilates hat nicht nur das Training, sondern auch die Geräte auf Kunden abgestimmt. Er hat zum Beispiel das Ped-o-Pull für die amerikanische Sopranistin Rise Stevens entwickelt.",
    apparatedescription4: "<span>Wunda Chair</span> Pilates schloss sein New Yorker Studio immer im August für die Sommerpause. Fortgeschrittenen Schülern baute und schenkte er ein Wunda Chair, ein Sitzmöbelstück, das in ein kompaktes Reformer verwandelt werden kann. Es ist auch als “Universal Home Gym” bekannt.",
    apparatedescription5: "<span>Chairs</span> Neben dem Wunda Chair baute Pilates das High Chair mit den stärksten Federn sowie das Armchair mit den leichtesten Federn.",
    apparatedescription6: "<span>Kleingeräte</span> Noch kleineren und leichteren Federwiderstand gibt es bei Kleingeräten wie beim Toe Tensometer. Das Push-Up Device ist beispielsweise ein Hilfsmittel ohne Federn.",
    apparatedescription7: "<span>Barrels und Matten</span> Apparate ohne Federspannung umfassen verschiedene Matten und Barrels (Spine Corrector, Mini, Arc, und Ladder Barrel), die man normalerweise nur in echten Pilates-Studios sieht.",
    apparatedescription8: "<span>Tower</span> Ursprünglich als “Universal Doorway Gym” geplant, gaben die Kunden dem Gerät den Spitznamen “Guillotine” wegen des Türrahmens, in dem eine querlaufende Stange befestigt ist.",
    apparatedescription9: "<span>Trapeze Table</span> Einem Kunden von Pilates hat dieses Apparat so gut gefallen, dass er ihm den Spitznamen “Cadillac” gab, weil damals das beste Auto war. Pilates hat das Cadillac spät in seinem Leben entwickelt und es entsteht aus einem Konglomerat aus dem Tower, Matte und Wunda Chair.",
    testimonials: 'Erfahrungen',
    testimonial1: 'Ich habe an einem dreiwöchigen Pilatesprogramm mit Alice von Rebell Pilates teilgenommen. Als Arzt weiß ich um die Bedeutung einer guten Rückenschule, um Mobilität, Belastbarkeit und Lebensfreude bis ins hohe Alter zu erhalten. Dementsprechend sah ich meinen Kurs bei Rebell Pilates mit Spannung an. Auch ohne Vorerfahrung im Bereich Pilates holte mich Alice bei meinem aktuellen Kenntnisstand ab und passte die Übungen individuell an mein physisches Niveau an. In dem modern ausgestatteten Studio leitete sie mich bei der Ausführung der Übungen professionell an. Die Kombination aus geführten Übungen an Geräten und freien Körperübungen sicherte eine ausgewogene Belastung und gezielte Förderung der Kernaspekte Kraft und Flexibilität. Alices langjährige Erfahrung im Bereich Pilates zeigte sich in ihrem geschulten Auge und dem Feedback zur Ausführung der einzelnen Übungen. Dabei lag der Fokus stets auf konkreter Ausübung, um einen rückenschonenden Bewegungsablauf zu gewährleisten. Die Trainingseinheiten waren fordernd, doch durch Alices lebendige und positive Art fühlte ich mich nie überfordert. Bereits nach drei Wochen merkte ich, wie sich meine Muskulatur an die neuen funktionellen Anforderungen anpasste und ich mit einer neuen Leichtigkeit im Rückenbereich durch die Woche ging. Zum Ende jeder Trainingseinheit verließ ich das Studio von Rebell Pilates glücklich, angenehm aktiviert und mit Lust auf die nächste Einheit.',
    testimonial1_author: 'Dr. med Leonard Kierer',
    testimonial2: '"Pilates hat mir geholfen, fokussierter zu sein und meine innere Mitte zu finden und dabei ruhig und gelassen zu bleiben. Ich glaube, dass mir Pilates den entscheidenden Vorteil verschafft hat, als ich mich auf ein wichtiges Vorsprechen vorbereitet habe und auch dabei, im Beruf über mich hinauszuwachsen. Für mich ist Pilates ein Konzept für ein gesundes Leben, das ich regelmäßig in meinen Alltag integrieren kann. Es wurde entwickelt, um Körper und Geist zu stärken, und man kann es täglich machen, ohne danach völlig erschöpft zu sein und trotzdem ein großartiges Training zu bekommen. Das ist für mich die grundlegende Bedeutung von Pilates in meinem Leben. Ich kehre immer wieder dazu zurück und bin jedes Mal froh darüber!"',
    testimonial2_author: 'Dr. med Annalisa De Rosa',
    testimonial3: 'Alice ist eine ganz hervorragende Pilatestrainerin. Ihr Studio ist perfekt ausgestattet und sie nutzt die Geräte mit großer Kenntnis sehr effektiv. Ich bin immer wieder verwundert über ihr breites Spektrum an Übungen, die sie für meine Beschwerden zielgerichtet einsetzt. Pilatestraining auf ganz hohem Niveau. Ich mache Pilates (mangels guter Trainer mit vielen Unterbrechungen) seit 40 Jahren.',
    testimonial3_author: 'Dr. Waltraud Wörle',
    contact_hero_h1: 'Studio',
    contact_hero_lead: 'Rebell Pilates liegt im Souterrain und bietet volle Diskretion an - fernab von vollen Fitnessstudios und Gruppenkursen. Große Fenster über den Räumlichkeiten sorgen für ausreichend Tageslicht. Ein separater Umkleideraum mit Dusche befindet sich neben dem Trainingsraum. Das Studio befindet sich am Georgenstein 14 gegenüber dem Tennispark Isartal (tennispark-isartal.de) und dem Waldgasthof (www.hotelbuchenhain.de) in Buchenhain und verfügt über einen ausgewiesenen Stellplatz hinter dem Gebäude.',
    contact_hero_lead2: 'Es gibt genügend Parkplätze vor dem Gebäude und auf den angrenzenden Straßen. Mit dem Auto ist das Studio über die Wolfratshauser Str. und das Abbiegen auf den Schulweg erreichbar. Mit öffentlichen Verkehrsmitteln ist Rebell Pilates mit der S7 erreichbar. Das Studio liegt 350 Meter von der Haltestelle Buchenhain entfernt. In Buchenhain angekommen, begibst du dich auf der Forststraße Richtung Süden. Nach 50 Metern biegst du links Am Einfang ab und nach 270 Meter hast du das Ziel erreicht. Vor der Haustür sind mehrere Stellplätze für Fahrräder vorhanden.',
    contact_info_h2: 'Kontakt',
    contact_info_email: 'E-Mail:',
    contact_info_email_link: 'rebellpilates@pm.me',
    contact_info_phone: 'Telefonnummer:',
    contact_info_phone_link: '+49 174 8238738',
    contact_info_address: 'Adresse:',
    contact_info_address_value: 'Am Georgenstein 14, 82065 Baierbrunn',
    booking_h2: 'Hier buchen',
    location_h2: 'Standort',
    location_address: 'Am Georgenstein 14, 82065 Baierbrunn',
    location_hours: 'Öffnungszeiten: nach Vereinbarung',
    location_map: 'Karte anzeigen',
    contact_form_name: 'Name',
    contact_form_email: 'E-Mail',
    contact_form_message: 'Nachricht',
    contact_form_telefon: 'Telefonnummer (optional)',
    contact_form_submit: 'Absenden',
    contact_form_success: 'Vielen Dank für deine Nachricht! Ich werde mich so schnell wie möglich bei dir melden.',
    contact_form_error: 'Es gab ein Problem beim Senden deiner Nachricht. Bitte versuche es später erneut.',
    cookie_settings: 'Cookie-Einstellungen',
    cookie_consent_youtube: 'Bitte stimme der Nutzung von YouTube zu, um das Video zu laden.',
    cookie_consent_maps: 'Bitte stimme der Nutzung von Google Maps zu, um die Karte zu laden.',
    cookie_consent_button: 'Zustimmung erteilen',
    footer_contact: 'Kontakt',
    footer_information: 'Informationen',
    footer_impressum: 'Impressum',
    footer_datenschutz: 'Datenschutz',
    footer_agb: 'Allgemeine Geschäftsbedingungen',
    footer_phone: 'Telefon: +49 174 8238738',
    impressum: 'Impressum',
    impressum_angaben: 'Angaben gemäß § 5 DDG',
    impressum_umsatzsteuer: 'Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG:',
    impressum_kontakt: 'Kontakt',
    datenschutz: 'Datenschutzerklärung',
    datenschutz_h2: '1. Datenschutz auf einen Blick',
    datenschutz_allgemeine_hinweise: 'Allgemeine Hinweise',
    datenschutz_allgemeine_hinweise_text: 'Der Schutz deiner personenbezogenen Daten ist uns wichtig. Wir behandeln deine Daten vertraulich und entsprechend den geltenden Datenschutzvorschriften, insbesondere der Datenschutz-Grundverordnung (DSGVO), sowie dieser Datenschutzerklärung.',
    datenschutz_allgemeine_hinweise_text2: 'Auf dieser Website werden personenbezogene Daten nur verarbeitet, soweit dies für den Betrieb der Website, die Bearbeitung deiner Anfragen oder aufgrund deiner Einwilligung erforderlich ist.',
    datenschutz_verantwortliche_stelle: 'Verantwortliche Stelle',
    datenschutz_verantwortliche_stelle2: 'Verantwortlich für die Verarbeitung personenbezogener Daten auf dieser Website ist:',
    telefon2: 'Telefon:',
    email2: 'E-Mail:',
    datenschutz_hosting: "2. Hosting und technische Bereitstellung",
    datenschutz_hosting_text: "Diese Website wird über Cloudflare Pages, einen Dienst der Cloudflare, Inc., bereitgestellt. Anbieter ist:",
    datenschutz_hosting_text2: "Beim Aufruf unserer Website werden durch den Hosting-Anbieter technisch erforderliche Daten verarbeitet. Hierzu können insbesondere die IP-Adresse, Datum und Uhrzeit des Zugriffs, aufgerufene Seiten, Browsertyp und Betriebssystem gehören.",
    datenschutz_hosting_text3: "Die Verarbeitung erfolgt zur sicheren, stabilen und technisch zuverlässigen Bereitstellung der Website.",
    datenschutz_hosting_text4: "<strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt in der sicheren und zuverlässigen Bereitstellung unseres Online-Angebots.",
    datenschutz_server_logfiles: "3. Server-Log-Dateien",
    datenschutz_server_logfiles_text: "Bei jedem Aufruf unserer Website können durch den Server bzw. Hosting-Anbieter automatisch technische Informationen erfasst und in sogenannten Server-Log-Dateien gespeichert werden.",
    datenschutz_server_logfiles_text2: "Hierzu können insbesondere gehören:",
    datenschutz_server_logfiles_ip: "IP-Adresse",
    datenschutz_server_logfiles_date: "Datum und Uhrzeit des Zugriffs",
    datenschutz_server_logfiles_page: "aufgerufene Seite bzw. Datei",
    datenschutz_server_logfiles_referrer: "Referrer URL",
    datenschutz_server_logfiles_browser: "Browsertyp und Browserversion",
    datenschutz_server_logfiles_os: "Betriebssystem",
    datenschutz_server_logfiles_hostname: "Hostname des zugreifenden Rechners",
    datenschutz_server_logfiles_text3: "Die Verarbeitung dient insbesondere der technischen Sicherheit, der Fehleranalyse und der Sicherstellung eines störungsfreien Betriebs der Website.",
    datenschutz_server_logfiles_text4: "Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt im sicheren und zuverlässigen Betrieb unserer Website.",
    datenschutz_kontaktformular: "4. Kontaktformular und Kontaktaufnahme per E-Mail",
    datenschutz_kontaktformular_h3: "Kontaktformular",
    datenschutz_kontaktformular_text: "Wenn Sie uns über das Kontaktformular kontaktieren, werden die von Ihnen eingegebenen Daten zur Bearbeitung Ihrer Anfrage und für mögliche Anschlussfragen verarbeitet.",
    datenschutz_kontaktformular_text2: "Über das Kontaktformular werden folgende Angaben verarbeitet:",
    datenschutz_kontaktformular_name: "Name",
    datenschutz_kontaktformular_email: "E-Mail-Adresse",
    datenschutz_kontaktformular_telefon: "Telefonnummer, sofern angegeben",
    datenschutz_kontaktformular_nachricht: "Inhalt Ihrer Nachricht",
    datenschutz_kontaktformular_text3: "Die Angabe von Name und E-Mail-Adresse ist erforderlich, um Ihre Anfrage bearbeiten und beantworten zu können. Die Angabe einer Telefonnummer ist freiwillig. Die Nachricht selbst wird ebenfalls zur Bearbeitung Ihrer Anfrage verarbeitet.",
    datenschutz_kontaktformular_formspree: "Formspree",
    datenschutz_kontaktformular_formspree_text: "Für die technische Verarbeitung und Übermittlung der über das Kontaktformular gesendeten Nachrichten verwenden wir den Dienst Formspree.",
    datenschutz_kontaktformular_formspree_text2: "Anbieter ist:",
    datenschutz_kontaktformular_formspree_text3: "Wenn Sie das Kontaktformular absenden, werden die eingegebenen Daten (Name, E-Mail-Adresse, gegebenenfalls Telefonnummer und Nachricht) über Formspree verarbeitet. Dabei werden die Daten an die Server von Formspree übermittelt und dort entsprechend der Konfiguration des von uns genutzten Formspree-Dienstes verarbeitet.",
    datenschutz_kontaktformular_formspree_text4: "Formspree kann personenbezogene Daten auch außerhalb der Europäischen Union bzw. des Europäischen Wirtschaftsraums verarbeiten. Nach Angaben von Formspree werden für internationale Datenübermittlungen geeignete datenschutzrechtliche Garantien eingesetzt.",
    datenschutz_kontaktformular_formspree_text5: "Weitere Informationen zur Verarbeitung personenbezogener Daten durch Formspree finden Sie in der <a href=\"https://formspree.io/legal/privacy-policy/\" target=\"_blank\" rel=\"noopener noreferrer\">Datenschutzerklärung von Formspree</a>.",
    datenschutz_kontaktformular_formspree_link: "Datenschutzerklärung von Formspree",
    datenschutz_kontaktformular_formspree_text6: "Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit der Anbahnung oder Durchführung eines Vertrags zusammenhängt, sowie Art. 6 Abs. 1 lit. f DSGVO bei sonstigen Anfragen. Unser berechtigtes Interesse liegt in der effizienten Bearbeitung und Beantwortung von Kontaktanfragen.",
    datenschutz_kontaktformular_email: "Kontaktaufnahme per E-Mail",
    datenschutz_kontaktformular_email_text: "Wenn Sie uns per E-Mail kontaktieren, verarbeiten wir die von Ihnen übermittelten personenbezogenen Daten ausschließlich zur Bearbeitung Ihrer Anfrage und für mögliche Anschlussfragen.",
    datenschutz_kontaktformular_email_text2: "Die Daten werden gelöscht, sobald der Zweck der Verarbeitung entfällt, sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen.",
    datenschutz_kontaktformular_email_text3: "Soweit gesetzliche Aufbewahrungspflichten bestehen, werden die betreffenden Daten für die Dauer der jeweiligen gesetzlichen Aufbewahrungsfrist gespeichert.",
    datenschutz_kontaktformular_google_maps: "5. Google Maps",
    datenschutz_kontaktformular_google_maps_text: "Auf unserer Website verwenden wir Google Maps, um Ihnen unseren Standort und die Anfahrt zu unserem Studio anzuzeigen.",
    datenschutz_kontaktformular_google_maps_text2: "Anbieter ist die Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland.",
    datenschutz_kontaktformular_google_maps_text3: "Die Karte wird erst geladen, nachdem Sie hierzu über unser Einwilligungsbanner bzw. die Zwei-Klick-Lösung Ihre Einwilligung erteilt haben. Beim Aufruf der Karte wird eine Verbindung zu Servern von Google hergestellt. Dabei können insbesondere Ihre IP-Adresse, Standortdaten (sofern Sie diese freigeben) und weitere technische Daten an Google übermittelt sowie Cookies bzw. ähnliche Speichertechnologien eingesetzt werden. Dabei kann es auch zu einer Übermittlung personenbezogener Daten in Länder außerhalb der Europäischen Union bzw. des Europäischen Wirtschaftsraums, insbesondere an die Google LLC in den USA, kommen. Für Datenübermittlungen in die USA stützt sich Google auf das EU-US Data Privacy Framework sowie auf Standardvertragsklauseln der Europäischen Kommission.",
    datenschutz_kontaktformular_google_maps_text4: "Rechtsgrundlage: Ihre Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO sowie § 25 Abs. 1 TDDDG. Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft über die Cookie-Einstellungen auf unserer Website widerrufen.",
    datenschutz_kontaktformular_google_maps_text5: 'Weitere Informationen zum Datenschutz bei Google finden Sie unter: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">https://policies.google.com/privacy</a>',
    datenschutz_kontaktformular_youtube: "6. YouTube",
    datenschutz_kontaktformular_youtube_text: "Auf unserer Website werden Videos der Plattform YouTube eingebunden. Anbieter ist die Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland.",
    datenschutz_kontaktformular_youtube_text2: "Die Videos werden erst geladen, nachdem Sie hierzu über unser Einwilligungsbanner bzw. die Zwei-Klick-Lösung Ihre Einwilligung erteilt haben. Beim Laden und Abspielen eines Videos wird eine Verbindung zu Servern von YouTube bzw. Google hergestellt. Dabei können insbesondere Ihre IP-Adresse, Informationen zum aufgerufenen Video und weitere technische Daten übermittelt sowie Cookies bzw. ähnliche Speichertechnologien (z. B. zur Wiedergabe und Nutzungsanalyse) eingesetzt werden. Dabei kann es auch zu einer Übermittlung personenbezogener Daten in Länder außerhalb der Europäischen Union bzw. des Europäischen Wirtschaftsraums, insbesondere an die Google LLC in den USA, kommen. Für Datenübermittlungen in die USA stützt sich Google auf das EU-US Data Privacy Framework sowie auf Standardvertragsklauseln der Europäischen Kommission.",
    datenschutz_kontaktformular_youtube_text3: "Rechtsgrundlage: Ihre Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO sowie § 25 Abs. 1 TDDDG. Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft über die Cookie-Einstellungen auf unserer Website widerrufen.",
    datenschutz_kontaktformular_youtube_text4: 'Weitere Informationen zu YouTube und dem Datenschutz finden Sie unter: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">https://policies.google.com/privacy</a>',
    datenschutz_cookes_title: "7. Cookies, Einwilligungsmanagement und Webanalyse",
    datenschutz_cookes_text1: "Cookie-Einstellungen und CookieHub",
    datenschutz_cookes_text2: "Unsere Website verwendet Cookies und ähnliche Technologien. Cookies sind kleine Textdateien, die von Ihrem Browser auf Ihrem Endgerät gespeichert werden. Einige Cookies sind technisch erforderlich, damit unsere Website sicher und korrekt funktioniert (z. B. das Cookie „cookiehub“ zur Speicherung Ihrer Einwilligungseinstellungen mit einer Speicherdauer von bis zu 365 Tagen).",
    datenschutz_cookes_text3: "Für die Verwaltung Ihrer Einwilligungen setzen wir den Dienst CookieHub ein (Anbieter: CookieHub ehf., Garðastræti 2, 101 Reykjavík, Island). Über das Einwilligungsbanner sowie über den Link bzw. Button zu den Cookie-Einstellungen können Sie Ihre Auswahl jederzeit einsehen, ändern oder mit Wirkung für die Zukunft widerrufen. Ohne ausdrückliche Einwilligung werden nicht erforderliche Cookies nicht gesetzt (Google Consent Mode v2).",
    datenschutz_cookes_text4: "Rechtsgrundlage: Soweit Cookies technisch zwingend erforderlich sind, erfolgt die Verarbeitung auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO bzw. § 25 Abs. 2 Nr. 2 TDDDG. Für Statistik- und sonstige einwilligungspflichtige Cookies ist Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO sowie § 25 Abs. 1 TDDDG die Rechtsgrundlage.",
    datenschutz_cookes_text5: "Google Tag Manager",
    datenschutz_cookes_text6: "Wir nutzen den Google Tag Manager (Anbieter: Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland). Der Google Tag Manager selbst legt in der Regel keine eigenen Nutzerprofile an und speichert keine dauerhaften Tracking-Cookies, sondern dient dazu, Tags und Skripte (wie Google Analytics) gesteuert und im Einklang mit Ihrem Einwilligungsstatus auszulösen.",
    datenschutz_cookes_text7: "Google Analytics 4",
    datenschutz_cookes_text8: "Sofern Sie eingewilligt haben, verwenden wir Google Analytics 4 (Anbieter: Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland), um Zugriffe und Nutzerinteraktionen auf unserer Website auszuwerten. Dabei werden unter anderem die Cookies „_ga“ sowie „_ga_*“ (Speicherdauer in der Regel bis zu 400 Tage) gesetzt und pseudonymisierte Nutzungsdaten verarbeitet.",
    datenschutz_cookes_text9: "Im Rahmen der Nutzung von Google Analytics kann es auch zu einer Übermittlung von Daten an Server der Google LLC in den USA kommen. Für internationale Datenübermittlungen werden nach Angaben von Google geeignete Garantien wie das EU-US Data Privacy Framework bzw. Standardvertragsklauseln eingesetzt.",
    datenschutz_cookes_text10: "Google Fonts",
    datenschutz_cookes_text11: "Zur einheitlichen Darstellung von Schriftarten können Google Fonts (Anbieter: Google Ireland Limited) eingesetzt werden. Beim Laden von Schriftarten können technische Verbindungsdaten (wie IP-Adresse und Browserinformationen) an Server von Google übermittelt werden.",
    datenschutz_cookes_text12: 'Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO (Einwilligung) bzw. Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer einheitlichen Darstellung). Weitere Informationen zum Datenschutz bei Google finden Sie unter: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">https://policies.google.com/privacy</a>',
    datenschutz_kontaktformular_rechte: "8. Ihre Rechte",
    datenschutz_kontaktformular_rechte_text: "Sie haben im Rahmen der gesetzlichen Bestimmungen das Recht auf Auskunft über Ihre bei uns gespeicherten personenbezogenen Daten sowie auf Berichtigung, Löschung und Einschränkung der Verarbeitung.",
    datenschutz_kontaktformular_rechte_text2: "Darüber hinaus haben Sie, soweit die gesetzlichen Voraussetzungen vorliegen, das Recht auf Datenübertragbarkeit und das Recht, der Verarbeitung Ihrer personenbezogenen Daten zu widersprechen.",
    datenschutz_kontaktformular_rechte_text3: "Soweit die Verarbeitung auf Ihrer Einwilligung beruht, können Sie diese jederzeit mit Wirkung für die Zukunft widerrufen. Die Rechtmäßigkeit der bis zum Widerruf erfolgten Verarbeitung bleibt davon unberührt.",
    datenschutz_kontaktformular_rechte_text4: "Zur Ausübung Ihrer Rechte können Sie sich jederzeit an die oben genannte verantwortliche Stelle wenden.",
    datenschutz_kontaktformular_beschwerderecht_h3: "Beschwerderecht bei einer Aufsichtsbehörde",
    datenschutz_kontaktformular_beschwerderecht: "Sie haben das Recht, sich bei einer Datenschutzaufsichtsbehörde über die Verarbeitung Ihrer personenbezogenen Daten zu beschweren.",
    datenschutz_kontaktformular_widerspruch: "9. Widerspruch gegen die Nutzung von Kontaktdaten für Werbung",
    datenschutz_kontaktformular_widerspruch_text: "Der Nutzung der im Rahmen der Impressumspflicht veröffentlichten Kontaktdaten zur Übersendung von nicht ausdrücklich angeforderter Werbung und Informationsmaterialien wird hiermit widersprochen.",
    datenschutz_kontaktformular_widerspruch_text2: "Die Betreiberin der Website behält sich rechtliche Schritte im Falle der unverlangten Zusendung von Werbeinformationen, etwa durch Spam-E-Mails, vor.",
    datenschutz_kontaktformular_aktualitaet: "10. Aktualität dieser Datenschutzerklärung",
    datenschutz_kontaktformular_aktualitaet_text: "Wir behalten uns vor, diese Datenschutzerklärung anzupassen, wenn dies aufgrund rechtlicher oder technischer Änderungen erforderlich wird. Es gilt jeweils die zum Zeitpunkt des Besuchs dieser Website aktuelle Fassung.",
    datenschutz_kontaktformular_aktualitaet_stand: "Stand: 28.11.2026",
    thank_you_message: "Vielen Dank für deine Nachricht!",
    thank_you_submessage: "Wir haben deine Anfrage erhalten und melden uns in der Regel innerhalb von 24 Stunden (werktags) bei dir.",
    thank_you_text: "In der Zwischenzeit kannst du hier weiterschauen:",
    thank_you_link_1: "Zur Startseite",
    thank_you_link_2: "Leistungen",
},
    en: {
    hero_description: 'Personalized one-on-one training for lasting strength, flexibility, and physical balance.',
    telefon: 'Phone: +49 174 8238738',
    email: 'EMail: rebellpilates@pm.me',
    pilates: 'Pilates',
    instruktor: 'Instructor',
    leistungsangebote: 'Lessons',
    apparate: 'Apparatuses',
    training: 'Training',
    erfahrungen: 'Experiences',
    studio: 'Studio',
    welcome: 'Welcome to Rebell Pilates, where you can experience Joseph Pilates’ original method in a calm and private atmosphere.',
    welcome2: '<span>Who</span> – You are good for Contrology if you are seeking long-term fitness and lifelong mobility through disciplined training.',
    welcome3: '<span>What</span> You will practice Contrology with over a dozen authentic pieces of apparatus based on Joseph Pilates’ original patents available to you. Begin with an introduction consisting of two private lessons in the first week. Then develop your practice through consistent, guided independent training under careful supervision.',
    welcome4: '<span>When</span>– You choose your own training times from 6:00 AM to 8:00 PM during the week, with weekend availability by appointment.',
    welcome5: '<span>Where</span>– You can find Rebell Pilates at Am Georgenstein 14 in Baierbrunn. It is easily accessible from Solln, Pullach, Harlaching, Grünwald, Schäftlarn, Straßlach-Dingharting, and Icking-Wolfratshausen, or on the S-Bahn from the S7 Buchenhain station.',
    welcome6: '<span>Why</span> – People begin practicing Contrology for better posture, relief from chronic back pain, increased mobility, greater core stability, and long-term strength. They stay because the improvements are measurable, functional, and sustainable.',
    josephpilates: "Hubertus Joseph Pilates named and developed his method Contrology to restore structural balance, strengthen the body intelligently, and develop true muscular control. Contrology differs from other forms of exercise through its unique sequences, flowing transitions, and apparatus specially designed for these exercises.",
    josephpilates2: "<span>1883</span> Pilates was born in Mönchengladbach.",
    josephpilates3: "<span>1915</span> During the First World War, Pilates was interned at Knockaloe Camp and began developing his Contrology method there.",
    josephpilates4: "<span>1926</span> Pilates traveled to New York City for the second time, where he and his partner Clara Zeuner founded a Contrology Gym near Madison Square Gardens.",
    josephpilates5: "<span>1934</span> Pilates published his book Your Health in which he laid out his philosophy on physical education.",
    josephpilates6: "<span>1945</span> Written with William John Miller, Pilates published the book Return to Life Through Contrology, in which the original exercises were presented.",
    josephpilates7: "<span>1967</span> Pilates died, but Clara continued to run the studio at 939 8th Ave.",
    josephpilates8: "<span>1989</span> The Pilates Studio moved to 50 West 57th Street at Drago's Gym, where it continued to be run by Romana Kryzanowska. Your instructor at Rebell Pilates was trained here.",    instruktorin: 'Instructor',
    instruktorin_text: 'Former dancer Alice R. Talkington learned from former students of Joe and Clara Pilates such as Jay Grimes (1940-2024) and Edwina Fontaine (1928-2014). After doing her teacher training at Romana’s Pilates, Alice worked as an instructor in London, Geneva, Vienna and Munich. In 2015 she organized Germany`s first Contrology convention in Berlin with Gratz Pilates as equipment sponsor. While living in Berlin for four years, Alice`s coach was Moses Urbano, protégé of Romana Kryzanowska, a former student of Joe Pilates who took over the management and teaching of the relocated gym after Joe`s death. Alice`s former clients include Christine Kaufmann (1945-2017), opera singer Albina Shagimuratova, musician David Alan Cooper,  actress Astrid Posner, and writer Benjamin von Stuckrad-Barre. Alice had the opportunity to teach Lady Gaga during her Chromatica Ball tour in Boston. Before she founded Rebell Pilates in Regensburg in 2024, Alice worked in France, Hong Kong and the USA. In 2026 she moved the gym to Baierbrunn. She continuously furthers her training from world-renowned teachers, including Inelia Garcia, Dorothee Vandewalle and MeJo Wiggin.',
    leistungsangebote: 'Lessons',
    leistungsangebotedescription: "Rebell Pilates offers something very rare in today's crowded fitness landscape: true, original Contrology with depth, integrity and purpose. In a time when many “Pilates” studios have 3 to 14 participants doing movements on reformer-like machines, we teach Contrology and not choreography. We do not perform exercises on Pilates-like equipment. We offer the entire Pilates method – the way it was originally intended to be learned in the form of individual lessons and guided independent training under close supervision on authentic equipment.",
    leistungsangebotedescription2: "<span>Soli</span> 50-minute private session for one person. New clients can book a second Soli free of charge in the same week.",
    leistungsangebotedescription3: "<span>Camaraderie</span> 50-minute semi-private session for two people.",
    leistungsangebotedescription4: "<span>Class</span> Practice Contrology under supervision and develop your independence, minimum twice a week.",
    apparate: 'Apparatuses',
    apparatedescription: "Just as you cannot ride English on a Western saddle, it is important to use equipment with the correct dimensions and spring tension to ensure safe and proper technique. Joseph Pilates built his own equipment with his brother Friedrich. In total, he had 26 patents, starting in 1922 with the Foot Corrector.",
    apparatedescription2: "<span>Reformer</span> The Universal Reformer is the best-known piece of core apparatus that was patented in 1924 before Pilates emigrated to New York City in 1926. The Universal Reformer designed by Pilates differs from other similar-looking “reformers” in that the frame is only 80 inches long and it has only four springs of equal resistance. The straps are made of leather, not rope, to provide long-lasting use. The wheels for the leather straps are attached directly to the frame and not on so-called risers, which significantly change the spring resistance and angle of the movements. The foot bar is not locked in place and can be lowered with the feet, allowing for smooth transitions between exercises. These features make it possible to perform a workout in rapid sequence and thus complete an intense cardio workout, which would not be possible if you had to sit up or adjust the Reformer after each exercise.",
    apparatedescription3: "<span>Ped-o-Pull</span> Pilates not only tailored the training but also the equipment to his clients. For example, he developed the Ped-o-Pull for the American soprano Rise Stevens.",
    apparatedescription4: "<span>Wunda Chair</span> Pilates used to always close his New York studio in August for the summer. He would build and give advanced students a Wunda Chair, a piece of seating furniture that can be transformed into a compact Reformer. It is also known as the “Universal Home Gym”.",
    apparatedescription5: "<span>Chairs</span> In addition to the Wunda Chair, Pilates invented the High Chair with the strongest springs and the Arm Spring Chair with the lightest springs.",
    apparatedescription6: "<span>Small Equipment</span> Even smaller and lighter spring resistance can be experienced on small devices like the toe tensometer. The push-up device, for example, is a nifty piece without springs.",
    apparatedescription7: "<span>Barrels and Mats</span> Non-spring loaded machines include various mats and barrels (Spine Corrector, Small, Arc, Micro and Ladder Barrel) that are typically only seen in real Pilates studios.",
    apparatedescription8: "<span>Tower</span> Originally planned as a “Universal Doorway Gym,” clients of Pilates nicknamed the apparatus “guillotine” because of the door frame to which a vertically sliding bar is attached.",
    apparatedescription9: "<span>Trapeze Table</span> A Pilates client liked this apparatus so much that he nicknamed it “Cadillac” because it was the best car at the time. Pilates developed the Cadillac late in his life and constructed it as a conglomerate of the Tower, Mat and Wunda Chair.",
    training: 'Training',
    trainingdescription: 'Healthy individuals without injuries usually start on the Universal Reformer. The four even springs act like a grid and allow the instructor to quickly correct your alignment. Comfortable athletic attire that exposes the ankles are helpful for this reason. Please avoid clothing with zippers, as they can damage the upholstery. Socks are required during the workout. You are welcome to bring a towel and a bottle of water. After the Reformer, you will learn several mat exercises for home practice, and you are strongly urged to do them regularly. This is to encourage consistency and to maintain progress. We will then utilize all of the studio equipment to further develop your training on the Reformer – the centerpiece and foundation of the matwork. For each of your private sessions, the instructor will create a workout individually tailored to your body on that particular day with a clear focus and a well thought-out ending that lifts your spirit. A session usually lasts 50 minutes. When Contrology is performed correctly with expert guidance and authentic equipment, it becomes an investment that greatly enhances your quality of life. Each session will give you a better understanding of how you can integrate Contrology into your daily life. If you have a short-term goal (postnatal recovery, preparing for a ski trip or taking up a new sport) or a mid-term goal (reducing back pain, strengthening your pelvic floor, preparing for a marathon) or are pursuing a long-term goal (playing with your grandkids painfree, preventing osteoporosis, slowing down sarcopenia), please let your instructor know when scheduling your appointments so that she can take this into account when planning your training program.',
    testimonials: 'Experiences',
    testimonial1: '"I’ve always struggled with lower back and shoulder problems, but working with Alice has been a game-changer. Since I started her Pilates sessions, my posture has noticeably improved, and I can feel a real difference in my strength. Alice’s deep knowledge of the human body shines through in every session, and her expertise ensures each exercise is both effective and safe. She also has a fantastic way of making the sessions fun and engaging, so I always look forward to them. I highly recommend Alice to anyone looking for a skilled and supportive Pilates instructor!"',
    testimonial1_author: 'Dr. Amy Kim, DDS',
    testimonial2: '"Pilates has helped me get focused and to stay centered and calm. I believe that doing Pilates gave me the competitive edge when I was gearing up for a big audition and to excel at work! It is a design for healthy living, which I can do consistently. It’s designed to strengthen your body and your mind, and it’s something you can do daily without being overly tired afterwards while still getting a great workout in. That’s the basic idea for Pilates in my life. I always come back to it and I’m so glad I do!“',
    testimonial2_author: 'David Alan Cooper, Principal Horn by New York Philharmonic',
    testimonial3: '"I‘ve always wanted to try or do Pilates but never had the opportunity. Last April, out of the blue, I thought of finally trying it out. That\'s why I did my research to see if it is available here. Luckily, I stumbled upon Rebell Pilates and read about it. And I thought this is perfect for me especially since it is a one-on-one type of learning/activity and immediately sent an email to Alice- who is a very nice and patient person and instructor. Doing this really helped a lot especially with the goals I had in mind, like to reduce the back pain that I get from work, to be a little more flexible, and so on and so forth. I highly recommend Rebell Pilates: the equipment is perfect, Alice is so great in guiding and teaching Pilates, very  time-convenient. Thank you so much!“',
    testimonial3_author: 'Venette Segundo, nurse',
    contact_hero_h1: 'Studio',
    contact_hero_lead: 'Rebell Pilates is located at souterrain level and offers privacy, discretion and anonymity—away from crowded gyms and group classes. Large windows above the premises provide plenty of natural daylight. A separate changing room with a shower is located next to the training room. The studio is located at Georgenstein 14, opposite the Isartal Tennis Park (tennispark-isartal.de) and the Waldgasthof (www.hotelbuchenhain.de) in Buchenhain, and has a designated parking space behind the building. There is plenty of parking in front of the building and on the adjacent streets.',
    contact_hero_lead2: 'By car, the studio can be reached via Wolfratshauser Str. and turning onto Schulweg. On public transport, the studio can be reached on the S7. The studio is 350 meters from the Buchenhain stop. Once you arrive in Buchenhain, head south along Forststraße. After 50 meters, turn left onto Am Einfang, and after 270 meters you will have reached your destination. There are several bicycle parking spaces in front of the entrance.',
    contact_info_h2: 'Contact Us',
    contact_info_email: 'E-Mail:',
    contact_info_email_link: 'rebellpilates@pm.me',
    contact_info_phone: 'Phone:',
    contact_info_phone_link: '+49 174 8238738',
    contact_info_address: 'Address:',
    contact_info_address_value: 'Am Georgenstein 14, 82065 Baierbrunn',
    location_h2: 'Visit Us',
    location_address: 'Am Georgenstein 14, 82065 Baierbrunn',
    booking_h2: 'Book',
    booking: 'book your appointment with us',
    location_hours: 'Opening Hours: by appointment',
    location_map: 'Show Map',
    contact_form_name: 'Name',
    contact_form_email: 'E-Mail',
    contact_form_message: 'Message',
    contact_form_telefon: 'Phone(optional)',
    contact_form_submit: 'Submit',
    contact_form_success: 'Thank you for your message! I will get back to you as soon as possible.',
    contact_form_error: 'There was a problem sending your message. Please try again later.',
    cookie_settings: 'Cookie settings',
    cookie_consent_youtube: 'Please consent to YouTube to load the video.',
    cookie_consent_maps: 'Please consent to Google Maps to load the map.',
    cookie_consent_button: 'Give consent',
    footer_contact: 'Contact',
    footer_information: 'Information',
    footer_impressum: 'Imprint',
    footer_datenschutz: 'Privacy Policy',
    footer_agb: 'General Terms and Conditions',
    footer_phone: 'Phone: +49 174 8238738',
    impressum: 'Imprint',
    impressum_angaben: 'Information according to § 5 DDG',
    impressum_umsatzsteuer: 'VAT identification number according to § 27a UStG:',
    impressum_kontakt: 'Contact',
    datenschutz: 'Privacy Policy',
    datenschutz_h2: '1. Privacy Protection at a Glance',
    datenschutz_allgemeine_hinweise: 'General Information',
    datenschutz_allgemeine_hinweise_text: 'The protection of your personal data is important to us. We treat your data confidentially and in accordance with the applicable data protection regulations, in particular the General Data Protection Regulation (GDPR), as well as this privacy policy.',
    datenschutz_allgemeine_hinweise_text2: 'On this website, personal data is only processed to the extent necessary for the operation of the website, the processing of your inquiries, or based on your consent.',
    datenschutz_verantwortliche_stelle: 'Responsible Body',
    datenschutz_verantwortliche_stelle2: 'The responsible body for the processing of personal data on this website is:',
    telefon2: 'Phone:',
    email2: 'EMail:',
    datenschutz_hosting: "2. Hosting and Technical Provision",
    datenschutz_hosting_text: "This website is provided via Cloudflare Pages, a service provided by Cloudflare, Inc. The provider is:",
    datenschutz_hosting_text2: "When you access our website, the hosting provider processes technically necessary data. This may include, in particular, your IP address, the date and time of access, pages accessed, browser type, and operating system.",
    datenschutz_hosting_text3: "The processing is carried out to ensure the secure, stable, and technically reliable provision of the website.",
    datenschutz_hosting_text4: "<strong>Legal basis:</strong> Art. 6 para. 1 lit. f GDPR. Our legitimate interest is the secure and reliable provision of our online services.",
    datenschutz_server_logfiles: "3. Server Log Files",
    datenschutz_server_logfiles_text: "Each time our website is accessed, the server or hosting provider may automatically collect technical information and store it in so-called server log files.",
    datenschutz_server_logfiles_text2: "This may include, in particular:",
    datenschutz_server_logfiles_ip: "IP address",
    datenschutz_server_logfiles_date: "Date and time of access",
    datenschutz_server_logfiles_page: "Page or file accessed",
    datenschutz_server_logfiles_referrer: "Referrer URL",
    datenschutz_server_logfiles_browser: "Browser type and browser version",
    datenschutz_server_logfiles_os: "Operating system",
    datenschutz_server_logfiles_hostname: "Hostname of the accessing computer",
    datenschutz_server_logfiles_text3: "The processing serves in particular to ensure technical security, analyze errors, and maintain the smooth operation of the website.",
    datenschutz_server_logfiles_text4: "Legal basis: Art. 6 para. 1 lit. f GDPR. Our legitimate interest is the secure and reliable operation of our website.",
    datenschutz_kontaktformular: "4. Contact Form and Contact by Email",
    datenschutz_kontaktformular_h3: "Contact Form",
    datenschutz_kontaktformular_text: "If you contact us using the contact form, the data you enter will be processed to handle your request and for any necessary follow-up questions.",
    datenschutz_kontaktformular_text2: "The following information is processed via the contact form:",
    datenschutz_kontaktformular_name: "Name",
    datenschutz_kontaktformular_email: "Email address",
    datenschutz_kontaktformular_telefon: "Telephone number, if provided",
    datenschutz_kontaktformular_nachricht: "Content of your message",
    datenschutz_kontaktformular_text3: "Providing your name and email address is necessary for us to process and respond to your request. Providing a telephone number is voluntary. The message itself is also processed for the purpose of handling your request.",
    datenschutz_kontaktformular_formspree: "Formspree",
    datenschutz_kontaktformular_formspree_text: "We use the Formspree service for the technical processing and transmission of messages submitted via the contact form.",
    datenschutz_kontaktformular_formspree_text2: "The provider is:",
    datenschutz_kontaktformular_formspree_text3: "When you submit the contact form, the data you enter (name, email address, telephone number if provided, and message) is processed via Formspree. The data is transmitted to Formspree's servers and processed there in accordance with the configuration of the Formspree service we use.",
    datenschutz_kontaktformular_formspree_text4: "Formspree may also process personal data outside the European Union or the European Economic Area. According to Formspree, appropriate data protection safeguards are used for international data transfers.",
    datenschutz_kontaktformular_formspree_text5: "For more information about the processing of personal data by Formspree, please see the <a href=\"https://formspree.io/legal/privacy-policy/\" target=\"_blank\" rel=\"noopener noreferrer\">Formspree Privacy Policy</a>.",
    datenschutz_kontaktformular_formspree_link: "Formspree Privacy Policy",
    datenschutz_kontaktformular_formspree_text6: "Legal basis: Art. 6 para. 1 lit. b GDPR, insofar as your inquiry is related to the initiation or performance of a contract, and Art. 6 para. 1 lit. f GDPR for other inquiries. Our legitimate interest is the efficient processing and response to contact inquiries.",
    datenschutz_kontaktformular_email: "Contact by Email",
    datenschutz_kontaktformular_email_text: "If you contact us by email, we process the personal data you provide exclusively for the purpose of handling your request and any necessary follow-up questions.",
    datenschutz_kontaktformular_email_text2: "The data will be deleted as soon as the purpose of processing no longer applies, unless statutory retention obligations prevent this.",
    datenschutz_kontaktformular_email_text3: "Where statutory retention obligations apply, the relevant data will be stored for the duration of the applicable statutory retention period.",
    datenschutz_kontaktformular_google_maps: "5. Google Maps",
    datenschutz_kontaktformular_google_maps_text: "We use Google Maps on our website to show you our location and directions to our studio.",
    datenschutz_kontaktformular_google_maps_text2: "The provider is Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland.",
    datenschutz_kontaktformular_google_maps_text3: "The map is only loaded after you have given your consent via our consent banner or two-click solution. When the map is accessed, a connection is established to Google servers. In particular, your IP address, location data (if you enable it), and other technical data may be transmitted to Google, and cookies or similar storage technologies may be used. Personal data may also be transferred to countries outside the European Union or the European Economic Area, in particular to Google LLC in the USA. For data transfers to the USA, Google relies on the EU-US Data Privacy Framework as well as Standard Contractual Clauses of the European Commission.",
    datenschutz_kontaktformular_google_maps_text4: "Legal basis: Your consent pursuant to Art. 6 (1) (a) GDPR and Section 25 (1) TDDDG. You can withdraw your consent at any time with effect for the future via the cookie settings on our website.",
    datenschutz_kontaktformular_google_maps_text5: 'Further information on data protection at Google can be found at: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">https://policies.google.com/privacy</a>',
    datenschutz_kontaktformular_youtube: "6. YouTube",
    datenschutz_kontaktformular_youtube_text: "Videos from the YouTube platform are embedded on our website. The provider is Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland.",
    datenschutz_kontaktformular_youtube_text2: "The videos are only loaded after you have given your consent via our consent banner or two-click solution. When loading and playing a video, a connection is established to YouTube or Google servers. In particular, your IP address, information about the video accessed, and other technical data may be transmitted, and cookies or similar storage technologies (e.g., for playback and usage analysis) may be used. Personal data may also be transferred to countries outside the European Union or the European Economic Area, in particular to Google LLC in the USA. For data transfers to the USA, Google relies on the EU-US Data Privacy Framework as well as Standard Contractual Clauses of the European Commission.",
    datenschutz_kontaktformular_youtube_text3: "Legal basis: Your consent pursuant to Art. 6 (1) (a) GDPR and Section 25 (1) TDDDG. You can withdraw your consent at any time with effect for the future via the cookie settings on our website.",
    datenschutz_kontaktformular_youtube_text4: 'Further information on YouTube and data protection can be found at: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">https://policies.google.com/privacy</a>',
    datenschutz_cookes_title: "7. Cookies, Consent Management, and Web Analytics",
    datenschutz_cookes_text1: "Cookie Settings and CookieHub",
    datenschutz_cookes_text2: "Our website uses cookies and similar technologies. Cookies are small text files stored on your device by your browser. Some cookies are technically necessary for our website to function securely and properly (e.g., the cookie “cookiehub” to store your consent preferences for up to 365 days).",
    datenschutz_cookes_text3: "To manage your consents, we use the CookieHub service (provider: CookieHub ehf., Garðastræti 2, 101 Reykjavík, Iceland). You can view, change, or withdraw your selection at any time with effect for the future via the consent banner as well as via the cookie settings link or button. Without your explicit consent, non-essential cookies are not set (Google Consent Mode v2).",
    datenschutz_cookes_text4: "Legal basis: Insofar as cookies are technically strictly necessary, processing is based on Art. 6 (1) (f) GDPR and Section 25 (2) No. 2 TDDDG. For analytics and other cookies requiring consent, your consent pursuant to Art. 6 (1) (a) GDPR and Section 25 (1) TDDDG serves as the legal basis.",
    datenschutz_cookes_text5: "Google Tag Manager",
    datenschutz_cookes_text6: "We use Google Tag Manager (provider: Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland). Google Tag Manager itself generally does not create user profiles or store persistent tracking cookies, but is used to deploy tags and scripts (such as Google Analytics) in a controlled manner in accordance with your consent status.",
    datenschutz_cookes_text7: "Google Analytics 4",
    datenschutz_cookes_text8: "Provided you have given your consent, we use Google Analytics 4 (provider: Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland) to evaluate website visits and user interactions. Among other things, the cookies “_ga” and “_ga_*” (typically stored for up to 400 days) are set and pseudonymized usage data is processed.",
    datenschutz_cookes_text9: "When using Google Analytics, data may also be transmitted to servers of Google LLC in the USA. According to Google, appropriate safeguards such as the EU-US Data Privacy Framework or Standard Contractual Clauses are used for international data transfers.",
    datenschutz_cookes_text10: "Google Fonts",
    datenschutz_cookes_text11: "Google Fonts (provider: Google Ireland Limited) may be used for the uniform display of fonts. When fonts are loaded, technical connection data (such as IP address and browser information) may be transmitted to Google servers.",
    datenschutz_cookes_text12: 'Legal basis: Art. 6 (1) (a) GDPR (consent) or Art. 6 (1) (f) GDPR (legitimate interest in a uniform presentation). Further information on data protection at Google can be found at: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">https://policies.google.com/privacy</a>',    datenschutz_kontaktformular_rechte: "8. Your Rights",
    datenschutz_kontaktformular_rechte_text: "Within the scope of the applicable legal provisions, you have the right to obtain information about the personal data we store about you, as well as the right to rectification, erasure, and restriction of processing.",
    datenschutz_kontaktformular_rechte_text2: "Furthermore, where the legal requirements are met, you have the right to data portability and the right to object to the processing of your personal data.",
    datenschutz_kontaktformular_rechte_text3: "Where processing is based on your consent, you may withdraw your consent at any time with effect for the future. The lawfulness of processing carried out before the withdrawal remains unaffected.",
    datenschutz_kontaktformular_rechte_text4: "To exercise your rights, you may contact the responsible party named above at any time.",
    datenschutz_kontaktformular_beschwerderecht_h3: "Right to Lodge a Complaint with a Supervisory Authority",
    datenschutz_kontaktformular_beschwerderecht: "You have the right to lodge a complaint with a data protection supervisory authority regarding the processing of your personal data.",
    datenschutz_kontaktformular_widerspruch: "9. Objection to the Use of Contact Details for Advertising",
    datenschutz_kontaktformular_widerspruch_text: "The use of the contact details published as part of the legal notice requirements for sending unsolicited advertising and informational materials is hereby prohibited.",
    datenschutz_kontaktformular_widerspruch_text2: "The website operator reserves the right to take legal action in the event of unsolicited advertising, such as spam emails.",
    datenschutz_kontaktformular_aktualitaet: "10. Updates to this Privacy Policy",
    datenschutz_kontaktformular_aktualitaet_text: "We reserve the right to amend this Privacy Policy if this becomes necessary due to legal or technical changes. The version applicable at the time of your visit to the website shall apply.",
    datenschutz_kontaktformular_aktualitaet_stand: "Last updated: 28 November 2026",
    thank_you_message: "Thank you for your message!",
    thank_you_submessage: "We have received your request and will get back to you within 24 hours (weekdays).",
    thank_you_text: "In the meantime, you can check out our offerings:",
    thank_you_link_1: "Home",
    thank_you_link_2: "Services",
    }   
};

const langSwitch = document.getElementById('lang-switch');
const marketingConsentStorageKey = 'rebellpilates-marketing-consent';

function hasMarketingConsent() {
    return Boolean(window.cookiehub && window.cookiehub.hasConsented && window.cookiehub.hasConsented('marketing'));
}

function hasPreferencesConsent() {
    return Boolean(window.cookiehub && window.cookiehub.hasConsented && window.cookiehub.hasConsented('preferences'));
}

function loadMarketingContent() {
    document.querySelectorAll('iframe[data-cookieblock-src]').forEach(iframe => {
        if (!iframe.getAttribute('src')) {
            iframe.setAttribute('src', iframe.getAttribute('data-cookieblock-src'));
        }
    });

    document.querySelectorAll('.cookie-consent-placeholder').forEach(placeholder => {
        placeholder.hidden = true;
    });
}

function hideCookieBanner() {
    const banner = document.getElementById('custom-cookie-banner');
    if (banner) banner.remove();
}

function acceptMarketingCookies() {
    localStorage.setItem(marketingConsentStorageKey, 'granted');
    loadMarketingContent();
    hideCookieBanner();
}

function rejectMarketingCookies() {
    localStorage.setItem(marketingConsentStorageKey, 'denied');
    hideCookieBanner();
}

function showCookieBanner() {
    let banner = document.getElementById('custom-cookie-banner');
    if (banner) return;

    const language = document.documentElement.lang === 'en' ? 'en' : 'de';
    const content = language === 'en'
        ? {
            title: 'Privacy settings',
            text: 'YouTube and Google Maps are loaded only after your consent.',
            accept: 'Accept',
            reject: 'Decline'
        }
        : {
            title: 'Cookie-Einstellungen',
            text: 'YouTube und Google Maps werden erst nach deiner Zustimmung geladen.',
            accept: 'Zustimmen',
            reject: 'Ablehnen'
        };

    banner = document.createElement('div');
    banner.id = 'custom-cookie-banner';
    banner.className = 'custom-cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-live', 'polite');
    banner.innerHTML = `<div><strong>${content.title}</strong><p>${content.text}</p></div>
        <div class="custom-cookie-actions">
            <button type="button" class="cookie-consent-button" data-cookie-accept>${content.accept}</button>
            <button type="button" class="cookie-consent-button cookie-consent-button-secondary" data-cookie-reject>${content.reject}</button>
        </div>`;

    banner.querySelector('[data-cookie-accept]').addEventListener('click', acceptMarketingCookies);
    banner.querySelector('[data-cookie-reject]').addEventListener('click', rejectMarketingCookies);
    document.body.appendChild(banner);
}

function updateCookiePlaceholders() {
    updateLanguagePreference();

    const consentGiven = hasMarketingConsent();

    document.querySelectorAll('.cookie-consent-placeholder').forEach(placeholder => {
        placeholder.hidden = consentGiven;
    });

    if (consentGiven) {
        loadMarketingContent();
    }
}

function openCookieSettings() {
    if (window.cookiehub && window.cookiehub.openSettings) {
        window.cookiehub.openSettings();
    }
}

document.addEventListener('cookiehub_onStatusChange', updateCookiePlaceholders);
document.addEventListener('cookiehub_onAllow', updateCookiePlaceholders);
document.addEventListener('cookiehub_onInitialise', updateCookiePlaceholders);
document.addEventListener('DOMContentLoaded', () => {
    updateCookiePlaceholders();
});

function updateLanguagePreference() {
    if (!window.cookiehub || !window.cookiehub.hasConsented) return;

    if (!hasPreferencesConsent()) {
        localStorage.removeItem('lang');
        return;
    }

    if (hasPendingLanguageSelection) {
        localStorage.setItem('lang', currentLang);
        hasPendingLanguageSelection = false;
        return;
    }

    const savedLang = localStorage.getItem('lang');
    if (translations[savedLang]) {
        currentLang = savedLang;
        applyLanguage(savedLang, false);
    }
}

function applyLanguage(language, persist = true) {
    const newLang = translations[language] ? language : 'de';
    currentLang = newLang;
    document.documentElement.lang = newLang;

    if (persist) {
        if (hasPreferencesConsent()) {
            localStorage.setItem('lang', newLang);
            hasPendingLanguageSelection = false;
        } else {
            localStorage.removeItem('lang');
            hasPendingLanguageSelection = true;
        }
    }

    if (langSwitch) langSwitch.textContent = newLang === 'de' ? 'EN' : 'DE';

    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[newLang][key]) {
            element.innerHTML = translations[newLang][key];
        }
    });
}

updateLanguagePreference();
applyLanguage(currentLang, false);

if (langSwitch) langSwitch.addEventListener('click', () => {
    const newLang = document.documentElement.lang === 'de' ? 'en' : 'de';
    applyLanguage(newLang);
});

/*Erfahrungen*/
let currentIdx = 1; // Startet beim zweiten (Klasse 'active' im HTML)

function showTestimonial(index) {
    const testimonials = document.querySelectorAll('.testimonial');
    const dots = document.querySelectorAll('.dot');
    
    if (index >= testimonials.length) currentIdx = 0;
    if (index < 0) currentIdx = testimonials.length - 1;
    
    // Alle ausblenden und Punkte deaktivieren
    testimonials.forEach(t => t.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    
    // Aktuelles anzeigen und Punkt aktivieren
    testimonials[currentIdx].classList.add('active');
    if (dots[currentIdx]) {
        dots[currentIdx].classList.add('active');
    }
}

function nextTestimonial() {
    currentIdx++;
    showTestimonial(currentIdx);
}

function prevTestimonial() {
    currentIdx--;
    showTestimonial(currentIdx);
}

function currentTestimonial(index) {
    currentIdx = index;
    showTestimonial(currentIdx);
}

/*Menu*/
document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.querySelector(".menu-toggle");
    const mainNav = document.querySelector(".main-nav");
    const siteHeader = document.querySelector(".site-header");
    const navLinks = document.querySelectorAll(".main-nav a");

    // Menü öffnen/schließen
    menuToggle.addEventListener("click", () => {
        mainNav.classList.toggle("active");
        siteHeader.classList.toggle("nav-open");
    });

    // Menü schließen beim Klick auf einen Link
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("active");
            siteHeader.classList.remove("nav-open");
        });
    });
});

let currentApparateIndex = 0;

// Pfeil-Buttons Klick-Funktion
function moveApparate(direction) {
    const gallery = document.querySelector('.apparate-gallery');
    const slides = document.querySelectorAll('.apparate-gallery .image-block');
    
    if (!gallery || slides.length === 0) return;

    const totalSlides = slides.length;

    currentApparateIndex += direction;

    if (currentApparateIndex < 0) {
        currentApparateIndex = totalSlides - 1;
    } else if (currentApparateIndex >= totalSlides) {
        currentApparateIndex = 0;
    }

    const slideWidth = slides[0].clientWidth;

    gallery.scrollTo({
        left: slideWidth * currentApparateIndex,
        behavior: 'smooth'
    });
}

// Index automatisch aktualisieren, wenn der Nutzer per Touch/Finger wischt
document.addEventListener('DOMContentLoaded', () => {
    const gallery = document.querySelector('.apparate-gallery');
    
    if (gallery) {
        let isScrolling;
        
        gallery.addEventListener('scroll', () => {
            // Verhindert zu häufiges Ausführen während der Wischbewegung (Debounce)
            clearTimeout(isScrolling);
            
            isScrolling = setTimeout(() => {
                const slides = document.querySelectorAll('.apparate-gallery .image-block');
                if (slides.length === 0) return;
                
                const slideWidth = slides[0].clientWidth;
                // Berechnet den aktuellen Bild-Index basierend auf der Scroll-Position
                currentApparateIndex = Math.round(gallery.scrollLeft / slideWidth);
            }, 100);
        });
    }
});

/*Hero-Bils*/
document.addEventListener("DOMContentLoaded", () => {

    const slides = document.querySelectorAll(".hero-slide");
    const prevButton = document.querySelector(".hero-prev");
    const nextButton = document.querySelector(".hero-next");

    if (!slides.length) return;

    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        slides.forEach(slide => {
            slide.classList.remove("active");
        });

        currentSlide = (index + slides.length) % slides.length;
        slides[currentSlide].classList.add("active");
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    function startSlider() {
        slideInterval = setInterval(nextSlide, 4000);
    }

    function resetSlider() {
        clearInterval(slideInterval);
        startSlider();
    }

    nextButton.addEventListener("click", () => {
        nextSlide();
        resetSlider();
    });

    prevButton.addEventListener("click", () => {
        prevSlide();
        resetSlider();
    });

    startSlider();

});

/*Apparate-Gallery*/
document.addEventListener("DOMContentLoaded", () => {
    const gallery = document.querySelector(".apparate-gallery");
    const prevButton = document.querySelector(".app-prev");
    const nextButton = document.querySelector(".app-next");

    if (!gallery || !prevButton || !nextButton) return;

    const images = gallery.querySelectorAll(".image-block");
    let currentIndex = 0;

    function showImage(index) {
        currentIndex = (index + images.length) % images.length;

        gallery.scrollTo({
            left: images[currentIndex].offsetLeft,
            behavior: "smooth"
        });
    }

    nextButton.addEventListener("click", () => {
        showImage(currentIndex + 1);
    });

    prevButton.addEventListener("click", () => {
        showImage(currentIndex - 1);
    });
});

/*Kontaktformular*/
document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.querySelector(".contact-form:not([data-native-submit])");

    if (contactForm) {
        contactForm.addEventListener("submit", async function (e) {
            e.preventDefault(); // Verhindert das Neuladen der Seite

            const form = e.target;
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;

            // Sprache auslesen (prüft den Text des Sprach-Buttons)
            const langBtn = document.getElementById("lang-switch");
            // Wenn der Button "DE" anzeigt, ist aktuell EN aktiv (und umgekehrt)
            const currentLang = langBtn && langBtn.textContent.trim().toUpperCase() === "DE" ? "en" : "de";

            // Übersetzungen für Rückmeldungen & Status
            const translations = {
                de: {
                    sending: "Wird gesendet...",
                    success: "Vielen Dank! Deine Nachricht wurde erfolgreich gesendet. Wir melden uns in Kürze.",
                    errorGeneric: "Beim Senden ist ein Fehler aufgetreten.",
                    errorNetwork: "Netzwerkfehler: Bitte überprüfe deine Internetverbindung und versuche es erneut."
                },
                en: {
                    sending: "Sending...",
                    success: "Thank you! Your message has been sent successfully. We will get back to you shortly.",
                    errorGeneric: "An error occurred while sending your message.",
                    errorNetwork: "Network error: Please check your internet connection and try again."
                }
            };

            const t = translations[currentLang] || translations.de;

            // Honeypot (Spam-Schutz) prüfen
            const gotchaInput = form.querySelector('input[name="_gotcha"]');
            if (gotchaInput && gotchaInput.value !== "") {
                return; // Bots stumm abfangen
            }

            // Bestehende Rückmeldungen entfernen
            const existingAlert = form.querySelector(".form-alert");
            if (existingAlert) {
                existingAlert.remove();
            }

            // Formulardaten sammeln
            const formData = new FormData(form);

            // Button-Status ändern
            submitBtn.disabled = true;
            submitBtn.style.opacity = "0.7";
            submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${t.sending}`;

            try {
                const response = await fetch(form.action, {
                    method: form.method,
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    form.reset();
                    window.location.href = "danke.html";
                } else {
                    const data = await response.json();
                    let errorMsg = t.errorGeneric;
                    if (data && data.errors) {
                        errorMsg = data.errors.map(err => err.message).join(", ");
                    }
                    showFormMessage(form, errorMsg, "error");
                }
            } catch (error) {
                showFormMessage(form, t.errorNetwork, "error");
            } finally {
                // Button zurücksetzen
                submitBtn.disabled = false;
                submitBtn.style.opacity = "1";
                submitBtn.innerHTML = originalBtnText;
            }
        });
    }

    // Hilfsfunktion zur Anzeige von Meldungen
    function showFormMessage(formElement, message, type) {
        const alertBox = document.createElement("div");
        alertBox.className = `form-alert alert-${type}`;
        alertBox.textContent = message;

        alertBox.style.padding = "12px 16px";
        alertBox.style.marginTop = "15px";
        alertBox.style.borderRadius = "6px";
        alertBox.style.fontSize = "0.95rem";
        alertBox.style.textAlign = "center";

        if (type === "success") {
            alertBox.style.backgroundColor = "#d4edda";
            alertBox.style.color = "#155724";
            alertBox.style.border = "1px solid #c3e6cb";
        } else {
            alertBox.style.backgroundColor = "#f8d7da";
            alertBox.style.color = "#721c24";
            alertBox.style.border = "1px solid #f5c6cb";
        }

        formElement.appendChild(alertBox);

        setTimeout(() => {
            if (alertBox) {
                alertBox.remove();
            }
        }, 8000);
    }
});