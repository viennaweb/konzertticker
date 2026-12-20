// Konzertticker Wien – DATEN
// Nur diese Datei muss beim Aktualisieren der Termine ersetzt werden.
// Danach in sw.js die VERSION hochzählen (nicht zwingend: daten.js wird immer zuerst aus dem Netz geholt).
//
// STAND  Datum der letzten Prüfung (Text für die Kopfzeile)
// G      Termine (bekannte Acts): a Act, c Stilgruppe (pop|rock|wien), t Titel, d Datum JJJJ-MM-TT, h Uhrzeit, v Lokal,
//        z Zone (guertel|arena|club|other|fest), s Größe (k|m|g|?), st Status (ok|chk|hot|out|q),
//        p Preis, u Quelle, g Gruppen-Kennung für mehrere Abende (optional)
// N      Acts ohne Wien-Termin (erscheinen nur bei passender Suche): a Act, n Notiz
// E      Weitere Acts: wie G, dazu l „Für Fans von …“ (optional)
// G und E werden in der App zu einer gemeinsamen Liste zusammengeführt.

const STAND="20. Dezember 2026";

const G=[
 {a:"Voodoo Jürgens",c:"wien",t:"„40 Jahre Gruft“ mit Hader, Strauss & Molden, Loos, Mabo",d:"2027-01-13",h:"19:30",v:"Globe Wien, Marx Halle",z:"other",s:"m",st:"hot",p:"ab € 24,90",u:"https://www.oeticket.com/artist/voodoo-juergens/"},
 {a:"Der Nino aus Wien & Milan Begovic",c:"wien",t:"„Lieder im Spiegel(bild)“",d:"2027-04-09",h:"19:30",v:"Stadtsaal, Mariahilfer Straße 81",z:"other",s:"k",st:"ok",p:"ab € 35,10",u:"https://www.derninoauswien.at/termine/"},
 {a:"Die Ärzte",c:"rock",t:"„Eine Gänsehaut nach dem andern!“ Tour 2027",d:"2027-05-12",h:"19:30",v:"Wiener Stadthalle, Halle D",z:"other",s:"g",st:"out",p:"personalisierte Tickets",u:"https://orf.at/stories/3426733/",g:"aerzte"},
 {a:"Die Ärzte",c:"rock",t:"„Eine Gänsehaut nach dem andern!“ Tour 2027",d:"2027-05-13",h:"19:00",v:"Wiener Stadthalle, Halle D",z:"other",s:"g",st:"out",p:"personalisierte Tickets",u:"https://orf.at/stories/3426733/",g:"aerzte"},
 {a:"Der Nino aus Wien",c:"wien",t:"„Ein Sommerabend mit Nino aus Wien & Gästen“",d:"2027-07-28",h:"19:30",v:"Theater im Park am Belvedere",z:"other",s:"m",st:"ok",p:"",u:"https://www.eventpicker.at/event/show/der-nino-aus-wien-ein-sommerabend-mit-nino-aus-wien-gaesten-28-07-2027-wien/473441"},
 {a:"Voodoo Jürgens",c:"wien",t:"„Gschnas“, neues Album. Nicht in Wien, sondern in Baden (ca. 1 Std. mit der Badner Bahn)",d:"2027-09-08",h:"19:30",v:"Sommerarena Baden",z:"other",s:"m",st:"ok",p:"Eventim",u:"https://www.stadt-kultur.at/show-item/voodoo-jurgens-2027/"},
 {a:"Bilderbuch",c:"wien",t:"Open Air, neues Album",d:"2027-09-14",h:"",v:"Arena Wien Open Air",z:"arena",s:"m",st:"ok",p:"Ö-Ticket",u:"https://www.news.at/news/bilderbuch-mit-vier-open-air-terminen-im-sommer",g:"bb"},
 {a:"Bilderbuch",c:"wien",t:"Open Air, neues Album",d:"2027-09-15",h:"",v:"Arena Wien Open Air",z:"arena",s:"m",st:"ok",p:"Ö-Ticket",u:"https://www.news.at/news/bilderbuch-mit-vier-open-air-terminen-im-sommer",g:"bb"},
 {a:"Bilderbuch",c:"wien",t:"Open Air, neues Album",d:"2027-09-16",h:"",v:"Arena Wien Open Air",z:"arena",s:"m",st:"ok",p:"Ö-Ticket",u:"https://www.news.at/news/bilderbuch-mit-vier-open-air-terminen-im-sommer",g:"bb"},
 {a:"Bilderbuch",c:"wien",t:"Zusatzshow Open Air",d:"2027-09-22",h:"",v:"Arena Wien Open Air",z:"arena",s:"m",st:"ok",p:"Vorverkauf seit 26.11.",u:"https://www.1000thingsmagazine.com/de/a/2227269/konzerte-arena-wien/",g:"bb2"}
];
const N=[
 {a:"Paula Carolina",n:"Zuletzt am 29.4.2026 in der Arena Wien. 2027 bisher nur Festivals, in Österreich das Szene Openair in Lustenau (5.–7.8.2027)."},
 {a:"Grossstadtgeflüster",n:"Wien war am 16.7.2026 in der Arena. Die restliche Tour wurde aus gesundheitlichen Gründen auf Herbst 2027 verschoben, ohne Wien-Termin."},
 {a:"Beatsteaks",n:"Derzeit keine neuen Termine angekündigt. Letzter Österreich-Auftritt: Kasematten Graz, 17.6.2026."},
 {a:"Cordoba78",n:"Zuletzt im WUK am 25.11.2026. Nächster Termin: Muffat Winterfest München, 5.1.2027."},
 {a:"Uche Yara",n:"Zuletzt in der Arena Wien (Kleine Halle) am 5.11.2026. 2027 bisher nur Elevate Festival Graz (4.3.2027)."},
 {a:"Hidden Gemz",n:"Wiener Hip-Hop-Band (Hip-Hop, Soul, R&B, Alternative Rock), in den FM4-Charts mit „STARDOM“. Zuletzt im WUK am 18.12.2026. 2027 noch kein Wien-Termin."},
 {a:"Bibiza",n:"Wiener Pop-Rapper, in den FM4-Charts mit „So kühl“. Tour 2027 ohne Wien, in Österreich nur Innsbruck (9.4.) und Graz (28.5.2027)."}
];
const E=[
 {a:"PIPPA & Friends",t:"Album-Release mit Gästen RAHEL, Resi Reiner, Magdalena Wawra; Support Sanna Frankie",l:"Der Nino aus Wien",c:"wien",d:"2027-02-11",h:"20:30",v:"Porgy & Bess",z:"club",s:"k",st:"chk",p:"",u:"https://de.ra.co/events/2596720"},
 {a:"PaulWetz",t:"Tour 2027, tanzbarer deutscher Pop",l:"Grossstadtgeflüster",c:"pop",d:"2027-02-23",h:"20:00",v:"Flex",z:"club",s:"k",st:"ok",p:"ab € 41,90",u:"https://www.mvp.de/oesterreich/veranstaltungen/paulwetz-tour-2027-flex-wien/"},
 {a:"Das Lumpenpack",t:"Liedermacher-Pop mit viel Humor",l:"Die Ärzte",c:"rock",d:"2027-02-23",h:"",v:"Arena Wien",z:"arena",s:"m",st:"chk",p:"",u:"https://festivaly.eu/de/orte/arena-wien"},
 {a:"vorstadtkollektiv & Martin Spengler",t:"„Echtes und Foisches aus der Vorstadt“, neues Wienerlied",l:"Voodoo Jürgens",c:"wien",d:"2027-02-23",h:"19:30",v:"Konzerthaus, Mozart-Saal",z:"other",s:"k",st:"chk",p:"",u:"https://www.wien.info/en/now-on/events/vorstadtkollektiv-martin-spengler-die-foischn-wienerinnen-1129260"},
 {a:"Blackout Problems",t:"„HEAL“, neues Album & Tour 2027",l:"Beatsteaks",c:"rock",d:"2027-03-11",h:"20:00",v:"Szene Wien",z:"club",s:"k",st:"chk",p:"",u:"https://www.regioactive.de/konzert/blackout-problems-wien-szene-2027-03-11-tickets-RZYYJBwP1K"},
 {a:"Leoniden",t:"„I Still Feel Tour 2027“, Indie-Rock aus Kiel",l:"Beatsteaks",c:"rock",d:"2027-03-30",h:"20:00",v:"Arena Wien",z:"arena",s:"m",st:"chk",p:"",u:"https://www.regioactive.de/konzert/leoniden-i-still-feel-tour-2027-wien-arena-2027-03-30-7fRvrcVwKB"},
 {a:"Tulpe",t:"„Tulpe sprengt die Tour!“, deutscher Indie-Pop",l:"Grossstadtgeflüster",c:"pop",d:"2027-03-31",h:"20:00",v:"B72",z:"guertel",s:"k",st:"ok",p:"VVK € 29,99",u:"https://www.volume.at/events/tulpe-2027-03-31/"},
 {a:"EASY EASY",t:"„Barrakuda Tour 2027“, Indie, Surf und Post-Punk aus Köln",l:"Beatsteaks",c:"rock",d:"2027-04-02",h:"20:30",v:"Chelsea",z:"guertel",s:"k",st:"chk",p:"",u:"https://festivaly.eu/de/easy-easy-chelsea-vienna-2027"},
 {a:"Carla Ahad",t:"„Einfach Tanzen“ Tour 2027; war 2024 Support von Paula Carolina in Wien",l:"Paula Carolina",c:"pop",d:"2027-04-03",h:"20:00",v:"B72",z:"guertel",s:"k",st:"chk",p:"",u:"https://en.perto.com/at/wien-37/b72-416243/"},
 {a:"Juse Ju",t:"„In jenen Tagen Tour“, politischer Rap",l:"Grossstadtgeflüster",c:"pop",d:"2027-04-08",h:"20:00",v:"B72",z:"guertel",s:"k",st:"ok",p:"ab € 36,90",u:"https://www.mvp.de/oesterreich/veranstaltungen/juse-ju-in-jenen-tagen-tour-b72-wien/"},
 {a:"RAUM27",t:"Live in Wien, deutscher Indie-Pop",l:"Paula Carolina",c:"pop",d:"2027-04-08",h:"20:00",v:"WUK",z:"club",s:"m",st:"ok",p:"ab € 39,95",u:"https://www.mvp.de/oesterreich/veranstaltungen/raum27-live-in-wien-wuk/"},
 {a:"Ansa Sauermann",t:"Austro-Pop, Gitarren und Dialekt",l:"Voodoo Jürgens",c:"wien",d:"2027-04-21",h:"",v:"Arena Wien",z:"arena",s:"m",st:"ok",p:"ab € 32,00",u:"https://www.songkick.com/concerts/43303947-ansa-sauermann-at-arena-wien"},
 {a:"Lune",t:"„Überlebt Tour 2027“",l:"Paula Carolina",c:"pop",d:"2027-04-22",h:"20:00",v:"Simm City",z:"club",s:"m",st:"chk",p:"",u:"https://www.regioactive.de/konzert/lune-ueberlebt-tour-2027-wien-simm-city-2027-04-22-tickets-2QwSDSYW7b"},
 {a:"Lusterboden & Wiener Blond",t:"„Mit dem letzten Kaiser Vespa fahren“",l:"Der Nino aus Wien",c:"wien",d:"2027-05-31",h:"19:30",v:"Konzerthaus, Mozart-Saal",z:"other",s:"k",st:"chk",p:"",u:"https://www.wien.info/en/now-on/events/lusterboden-wiener-blond-1130876"},
 {a:"KAUTA",t:"„KAUTour 2027“, erstmals in Österreich; vom 17.1. auf 1.6. verschoben, Tickets bleiben gültig",l:"Paula Carolina",c:"pop",d:"2027-06-01",h:"20:00",v:"B72",z:"guertel",s:"k",st:"ok",p:"",u:"https://allartists.agency/news/kauta-verlegt-ihre-kommende-tour-in-den-fruehsommer-2027/"},
 {a:"My Ugly Clementine",t:"Open Air, Wiener Gitarren-Indie",l:"Bilderbuch",c:"wien",d:"2027-06-04",h:"",v:"Arena Wien Open Air",z:"arena",s:"m",st:"ok",p:"€ 53",u:"https://www.1000thingsmagazine.com/de/a/2227269/konzerte-arena-wien/"},
 {a:"SALÒ",t:"Open Air; am selben Abend ist auch Anda Morts in der Arena gelistet",l:"Cordoba78",c:"wien",d:"2027-09-11",h:"",v:"Arena Wien Open Air",z:"arena",s:"m",st:"ok",p:"ab € 44,90",u:"https://www.songkick.com/concerts/43300142-salo-at-arena-wien"},
 {a:"Lara Hulo",t:"„Meine Liebe ist heilig“ Tour 27",l:"Paula Carolina",c:"pop",d:"2027-10-29",h:"20:00",v:"Flex",z:"club",s:"k",st:"chk",p:"",u:"https://www.regioactive.de/konzert/lara-hulo-meine-liebe-ist-heilig-tour-27-wien-flex-2027-10-29-T1qrYRbCzm"}
];
 
E.push(
 {a:"Killerpilze",t:"„25 Jahre Killerpilze Live“, Pop-Punk aus Bayern",l:"Die Ärzte",c:"rock",d:"2027-01-30",h:"20:00",v:"Szene Wien",z:"club",s:"k",st:"chk",p:"",u:"https://www.regioactive.de/konzert/killerpilze-25-jahre-live-wien-szene-2027-01-30-Zx0Q5b7zlr"},
 {a:"Haus F",t:"„Spinner Tour 27“, erste Headline-Tour der Berliner Pop-Rock-Band",l:"Grossstadtgeflüster",c:"pop",d:"2027-03-13",h:"19:45",v:"B72",z:"guertel",s:"k",st:"ok",p:"€ 33,50",u:"https://www.regioactive.de/konzert/haus-f-spinner-tour-27-wien-b-72-2027-03-13-M09fWf5ZJ6"},
 {a:"Die Liga der gewöhnlichen Gentlemen",t:"Ex-Superpunk, Mod-Soul & Punk mit Witz; neues Album „Memoiren einer menschlichen Kanonenkugel“",l:"Die Ärzte",c:"rock",d:"2027-05-21",h:"20:00",v:"B72",z:"guertel",s:"k",st:"ok",p:"ab € 29",u:"https://www.mvp.de/oesterreich/veranstaltungen/die-liga-der-gewoehnlichen-gentlemen-b72-wien/"},
 {a:"Bruchbude",t:"„Bis keiner mehr kann“ Tour 2027, deutscher Indie-Punk; FM4 Indiekiste",l:"Beatsteaks",c:"rock",d:"2027-10-28",h:"20:00",v:"B72",z:"guertel",s:"k",st:"ok",p:"",u:"https://www.barracudamusic.at/fm4-indiekiste/"},
 {a:"FM4 Geburtstagsfest",t:"Mit Anda Morts, Oskar Haag, Resi Reiner, Laurenz Nikolaus, Efeu, Luisa Schweig, Fuffifufzich & Secret Headliner",l:"Cordoba78",c:"wien",d:"2027-01-23",h:"20:00",v:"Ottakringer Brauerei",z:"other",s:"m",st:"ok",p:"€ 49–55",u:"https://www.volume.at/events/fm4-geburtstagsfest-2027-2027-01-23/"},
 {a:"Tränen",t:"„Die Erde ist mein Traum“ Tour 2027, Indie-Pop mit Punk-Kante; FM4 Indiekiste",l:"Paula Carolina",c:"pop",d:"2027-03-20",h:"20:00",v:"Szene Wien",z:"club",s:"k",st:"chk",p:"",u:"https://www.barracudamusic.at/fm4-indiekiste/"},
 {a:"Gisbert zu Knyphausen",t:"Deutscher Liedermacher-Indie; FM4 Indiekiste",l:"Der Nino aus Wien",c:"pop",d:"2027-05-09",h:"",v:"WUK",z:"club",s:"m",st:"ok",p:"",u:"https://www.barracudamusic.at/fm4-indiekiste/"},
 {a:"Anda Morts",t:"Austro-Punk-Pop, in den FM4-Charts mit „Die selben Wege“; am selben Abend wie SALÒ",l:"Cordoba78",c:"wien",d:"2027-09-11",h:"",v:"Arena Wien",z:"arena",s:"m",st:"ok",p:"",u:"https://www.songkick.com/de/concerts/43300299-anda-morts-at-arena-wien"},
 {a:"Waves Vienna 2027",t:"Clubfestival rund um den Gürtel mit vielen FM4-Soundpark-Acts; Line-up noch nicht bekannt",l:"Uche Yara",c:"pop",d:"2027-10-07",h:"",v:"Clubs am Gürtel, 1090 Wien",z:"fest",s:"k",st:"chk",p:"ab € 26",u:"https://www.festivalsunited.com/festivals/waves-vienna-festival"},
 {a:"Elevate Festival Graz",t:"Musik- und Diskursfestival; Uche Yara spielt am 4.3.",l:"Uche Yara",c:"pop",d:"2027-03-04",h:"",v:"Graz, diverse Locations",z:"fest",s:"m",st:"chk",p:"",u:"https://elevate.at/en/music/artists/uche_yara/"},
 {a:"Nova Rock 2027",t:"9.–12.6.; Die Ärzte, Die Toten Hosen, Billy Talent, Dropkick Murphys, Smashing Pumpkins, Seiler und Speer u. v. m.",l:"Die Ärzte",c:"rock",d:"2027-06-09",h:"",v:"Pannonia Fields, Nickelsdorf (Bgld.)",z:"fest",s:"g",st:"ok",p:"",u:"https://www.festivalhopper.de/festival/nova-rock-2027"},
 {a:"Donauinselfest 2027",t:"25.–27.6., Gratis-Festival; Line-up noch offen",l:"Bilderbuch",c:"pop",d:"2027-06-25",h:"",v:"Donauinsel, Wien",z:"fest",s:"g",st:"chk",p:"gratis",u:"https://www.news.at/news/donauinselfest-2027-trotz-hitzedebatte-wieder-ende-juni"},
 {a:"Poolbar Festival 2027",t:"7.7.–15.8., Indie & Pop im Alten Hallenbad; u. a. Das Lumpenpack, Jet, Kamrad, Helge Schneider",l:"Paula Carolina",c:"pop",d:"2027-07-07",h:"",v:"Feldkirch (Vbg.)",z:"fest",s:"m",st:"ok",p:"",u:"https://www.festivalsunited.com/festivals/countries/austria"},
 {a:"Forestglade 2027",t:"Sportfreunde Stiller, The Pogues, Samy Deluxe, Clawfinger, Everlast",l:"Beatsteaks",c:"rock",d:"2027-07-09",h:"",v:"Schlosspark Esterházy, Eisenstadt",z:"fest",s:"g",st:"ok",p:"",u:"https://www.barracudamusic.at/festivals/"},
 {a:"Szene Openair 2027",t:"5.–7.8.; Paula Carolina, FiNCH, Hecht, Mark Forster u. v. m.",l:"Paula Carolina",c:"pop",d:"2027-08-05",h:"",v:"Alter Rhein, Lustenau (Vbg.)",z:"fest",s:"g",st:"chk",p:"",u:"https://www.festivalhopper.de/festival/szene-open-air-2027"},
 {a:"FM4 Frequency 2027",t:"19.–21.8.; AnnenMayKantereit, CRO, Tokio Hotel, Black Eyed Peas, Pitbull u. v. m.",l:"Bilderbuch",c:"pop",d:"2027-08-19",h:"",v:"Green Park, St. Pölten",z:"fest",s:"g",st:"ok",p:"",u:"https://www.austria.com/artikel/black-eyed-peas-spielen-2027-beim-frequency-in-st-poelten/10044749"},
 {a:"Noppen Air 2027",t:"23.–25.4., kleines Festival im Mühlviertel; u. a. OK KID",l:"Grossstadtgeflüster",c:"pop",d:"2027-04-23",h:"",v:"Herzogsdorf (OÖ)",z:"fest",s:"k",st:"chk",p:"",u:"https://www.festivalsunited.com/festivals/countries/austria"},
 {a:"Gmunden Rockt 2027",t:"27.–30.5. am Traunsee; u. a. Wanda, Amy Macdonald",l:"Bilderbuch",c:"wien",d:"2027-05-27",h:"",v:"Gmunden (OÖ)",z:"fest",s:"g",st:"chk",p:"",u:"https://www.festivalsunited.com/festivals/countries/austria"},
 {a:"Acoustic Lakeside 2027",t:"15.–17.7., kleines Indie-, Rock- und Pop-Festival am Sonnegger See; Line-up noch offen",l:"Der Nino aus Wien",c:"pop",d:"2027-07-15",h:"",v:"Sittersdorf (Ktn.)",z:"fest",s:"k",st:"ok",p:"ab € 96",u:"https://www.festivalsunited.com/festivals/acoustic-lakeside-festival"},
 {a:"Rock im Dorf 2027",t:"30.7.–1.8., Schwerpunkt österreichische Acts, Rock/Pop/Rap/Indie abseits des Mainstreams; Line-up noch offen, Camping gratis",l:"Cordoba78",c:"rock",d:"2027-07-30",h:"16:00",v:"Kirchdorf an der Krems (OÖ)",z:"fest",s:"k",st:"ok",p:"€ 12,90–99,90",u:"https://oazis.app/en/event/rock-im-dorf-festival-2027"},
 {a:"Picture On 2027",t:"6.–7.8., kleines Festival im Südburgenland; Madsen, Wallis Bird, Life of Agony, Hubert von Goisern, Tamara Flores, Aut of Orda",l:"Beatsteaks",c:"rock",d:"2027-08-06",h:"",v:"Bildein (Bgld.)",z:"fest",s:"k",st:"ok",p:"ab € 80",u:"https://www.festivalsunited.com/festivals/picture-on-festival"},
 {a:"Gürtel Connection #20",t:"Clubnacht in den Gürtel-Lokalen zugunsten des Vereins Ute Bock; Line-up noch offen",l:"Der Nino aus Wien",c:"wien",d:"2027-05-16",h:"21:00",v:"Gürtelbögen, u. a. The Loft",z:"fest",s:"k",st:"ok",p:"freie Spende",u:"https://www.theloft.at/event/guertel-connection-20/"},
 {a:"Stream Festival Linz",t:"28.–29.5., Stadtfestival mit Open-Air-Konzerten und Clubnächten in der Linzer Innenstadt; Eintritt frei",l:"Uche Yara",c:"pop",d:"2027-05-28",h:"",v:"Innenstadt, Linz (OÖ)",z:"fest",s:"m",st:"ok",p:"gratis",u:"https://www.upperaustria.com/en/oesterreich-veranstaltung/detail/430293641/stream-festival-2027.html"},
 {a:"Popfest Wien 2027",t:"Gratis-Festival am Karlsplatz mit ca. 50 österreichischen Acts; Termin noch nicht bestätigt (meist Ende Juli)",l:"Bilderbuch",c:"wien",d:"2027-07-22",h:"",v:"Karlsplatz, Wien",z:"fest",s:"g",st:"q",p:"gratis",u:"https://www.visitingvienna.com/entertainment/events/popfest/"},
 {a:"Gürtel Nightwalk 2027",t:"Gratis-Konzertnacht in den Lokalen entlang des Gürtels; Termin noch nicht bestätigt (meist letzter Samstag im August)",l:"Voodoo Jürgens",c:"wien",d:"2027-08-28",h:"",v:"Gürtelbögen, Wien",z:"fest",s:"k",st:"q",p:"gratis",u:"https://www.visitingvienna.com/entertainment/events/gurtel-nightwalk/"},
 {a:"Blue Bird Festival 2027",t:"Songwriter-Festival im Porgy & Bess; Termin noch nicht bestätigt (meist Mitte November)",l:"Der Nino aus Wien",c:"wien",d:"2027-11-18",h:"",v:"Porgy & Bess",z:"fest",s:"k",st:"q",p:"",u:"https://www.songwriting.at/"},
 {a:"ENDE",t:"„Utopia Tour“, Wien/Linzer Duo zwischen Post-Punk und Neuer Neuer Deutscher Welle; neu in den FM4 Charts",l:"Cordoba78",c:"rock",d:"2027-05-14",h:"20:00",v:"B72",z:"guertel",s:"k",st:"chk",p:"",u:"https://oazis.app/en/venue/b72-wien-bz5"}
);
