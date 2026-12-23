// Itinerari a piedi completi per Genova (3 giorni) e gite giornaliere (Nizza, Monte Carlo, Cannes)
// Ogni tappa ha coordinate GPS reali per disegnare il percorso su mappa e aprirlo su Google Maps

window.GENOVA_TOURS = {
  BOOKINGS: [
    {
      id: "book-checkin",
      day: "2026-12-24",
      time: "14:30",
      type: "stay",
      badge: "Self Check-in",
      title: "Check-in · Anna's Home Boutique Apartment",
      subtitle: "Salita del Fondaco, 4, 16123 Genova",
      party: "3 ospiti · Soggiorno 24 – 27 Dic",
      notes: "Accesso autonomo dalle 14:30 con chiavi in cassaforte sul posto (codice e foto inviati tramite messaggistica Booking.com). Se arrivate prima, deposito bagagli DEMA a 152 m in Piazza San Matteo 16B.",
      walkInfo: "Base di partenza (0 m)",
      officialUrl: "https://www.google.com/maps/search/?api=1&query=44.4075833,8.9335278",
      officialLabel: "Posizione Casa",
      menuUrl: null,
      directionsUrl: "https://www.google.com/maps/search/?api=1&query=44.4075833,8.9335278"
    },
    {
      id: "book-sangiorgio",
      day: "2026-12-24",
      time: "19:30",
      type: "food",
      badge: "Confermato · -30% TheFork",
      title: "Cena Vigilia · Trattoria Pizzeria San Giorgio",
      subtitle: "Piazza della Raibetta, 10, 16123 Genova",
      party: "3 persone · Tavolo all'interno del locale",
      notes: "Sconto -30% applicato su cibo e coperto (esclusi menù fissi e bevande). Importante: promozione soggetta all'arrivo puntuale alle 19:30.",
      walkInfo: "474 m da casa · 6 min a piedi",
      officialUrl: "https://www.thefork.it/ristorante/trattoria-pizzeria-san-giorgio-r682473",
      officialLabel: "Scheda TheFork",
      menuUrl: "https://www.thefork.it/ristorante/trattoria-pizzeria-san-giorgio-r682473/menu",
      menuLabel: "Menù Ufficiale",
      directionsUrl: "https://www.google.com/maps/dir/?api=1&origin=44.4075833,8.9335278&destination=44.4086008,8.9289065&travelmode=walking"
    },
    {
      id: "book-acquario",
      day: "2026-12-25",
      time: "09:30",
      type: "visit",
      badge: "Prenotato · Natale Mattina",
      title: "Mattina · Acquario di Genova",
      subtitle: "Ponte Spinola (Porto Antico), 16128 Genova",
      party: "3 persone · Ingresso già prenotato",
      notes: "Aperto anche a Natale (09:00–20:00, ultimo ingresso 18:00). Durata visita completa: circa 2,5 – 3 ore tra Padiglione Cetacei di Renzo Piano, baia degli squali, lamantini e pinguini.",
      walkInfo: "761 m da casa · 10 min a piedi",
      officialUrl: "https://www.acquariodigenova.it/",
      officialLabel: "Sito Ufficiale Acquario",
      menuUrl: null,
      directionsUrl: "https://www.google.com/maps/dir/?api=1&origin=44.4075833,8.9335278&destination=44.4101445,8.9262906&travelmode=walking"
    },
    {
      id: "book-oww",
      day: "2026-12-25",
      time: "19:45",
      type: "food",
      badge: "Confermato · Natale",
      title: "Cena di Natale · Old Wild West Genova Porto",
      subtitle: "Magazzini del Cotone (Mod. 29), Porto Antico, 16128 Genova",
      party: "3 persone · Tavolo riservato",
      notes: "Attenzione: il tavolo viene mantenuto per massimo 15 minuti dall'orario indicato (arrivo entro le 20:00). Partite da casa verso le 19:25 per fare la passeggiata sul molo con calma.",
      walkInfo: "1,1 km da casa · 15 min a piedi",
      officialUrl: "https://www.oldwildwest.it/it/ristoranti/genova-porto-antico",
      officialLabel: "Sito Ufficiale",
      menuUrl: "https://www.oldwildwest.it/it/menu",
      menuLabel: "Menù Ufficiale",
      directionsUrl: "https://www.google.com/maps/dir/?api=1&origin=44.4075833,8.9335278&destination=44.4087251,8.9224203&travelmode=walking"
    },
    {
      id: "book-checkout",
      day: "2026-12-27",
      time: "11:00",
      type: "stay",
      badge: "Check-out",
      title: "Check-out · Anna's Home",
      subtitle: "Salita del Fondaco, 4, 16123 Genova",
      party: "Entro le ore 11:00",
      notes: "Rilascio appartamento entro le 11:00. Per lasciare i bagagli e godersi ancora la domenica a Genova: DEMA Luggage Storage in Piazza San Matteo 16B (2 min a piedi).",
      walkInfo: "Salita del Fondaco, 4",
      officialUrl: "https://www.dematurismoservizi.it/",
      officialLabel: "Deposito Bagagli (2 min)",
      menuUrl: null,
      directionsUrl: "https://www.google.com/maps/dir/?api=1&origin=44.4075833,8.9335278&destination=44.408421,8.932974&travelmode=walking"
    }
  ],

  DAYS_META: [
    { key: "2026-12-24", short: "Gio 24 Dic", label: "Giovedì 24 Dicembre · Vigilia & Arrivo" },
    { key: "2026-12-25", short: "Ven 25 Dic", label: "Venerdì 25 Dicembre · Natale a Genova" },
    { key: "2026-12-26", short: "Sab 26 Dic", label: "Sabato 26 Dicembre · Genova Mare o Gita Costa Azzurra" },
    { key: "2026-12-27", short: "Dom 27 Dic", label: "Domenica 27 Dicembre · Ultimo Giro & Rientro" }
  ],

  TOURS: [
    {
      id: "genova-g1",
      scope: "genova",
      pill: "Genova · Giorno 1",
      suggestedDay: "2026-12-24",
      title: "Caruggi Medievali, Feudo Doria, Duomo & Porto Antico",
      subtitle: "Perfetto per Giovedì 24 Dic pomeriggio: parte da casa e finisce davanti alla cena delle 19:30",
      duration: "3,5 – 4 ore con soste",
      distance: "3,2 km a piedi (pianeggiante)",
      center: [44.4082, 8.9305],
      zoom: 16,
      logistics: "Partenza direttamente dal portone di Salita del Fondaco 4 dopo il check-in delle 14:30. L'ultima tappa coincide con Piazza della Raibetta per la cena prenotata alle 19:30 da San Giorgio.",
      stops: [
        {
          type: "poi",
          time: "15:00",
          name: "Piazza De Ferrari & Palazzo della Nuova Borsa",
          lat: 44.40718,
          lng: 8.93398,
          why: "È il cuore scenografico di Genova attorno alla grande fontana in bronzo, cerniera tra città medievale e moderna. Osserva la facciata curva del Palazzo della Nuova Borsa (1912) e il pronao neoclassico del Teatro Carlo Felice.",
          tip: "A soli 90 metri dal vostro appartamento."
        },
        {
          type: "poi",
          time: "15:20",
          name: "Palazzo Ducale & Torre Grimaldina",
          lat: 44.40751,
          lng: 8.93302,
          why: "Per oltre cinque secoli è stato la sede dei Dogi e del potere della Repubblica Marinara di Genova. Puoi attraversare liberamente i due grandi cortili porticati interni e ammirare dall'esterno la Torre Grimaldina, antica prigione politica.",
          tip: "Ingresso libero nei cortili storici che collegano De Ferrari a Piazza Matteotti."
        },
        {
          type: "colazione",
          time: "15:40",
          name: "Dolce & Cioccolato: Pâtisserie 918 o Romeo Viganotti",
          lat: 44.40863,
          lng: 8.93223,
          why: "Due eccellenze a pochi passi: Pâtisserie 918 sforna sfogliati francesi d'autore in Vico San Matteo (ottima anche per la colazione dei giorni seguenti dalle 7:30), mentre Viganotti in Vico dei Castagna produce praline e cioccolata calda in calderoni d'epoca dal 1866.",
          tip: "Ideale per una cioccolata calda pomeridiana o per la colazione di domani."
        },
        {
          type: "poi",
          time: "16:05",
          name: "Piazza San Matteo (Il Feudo dei Doria)",
          lat: 44.40848,
          lng: 8.93275,
          why: "Uno dei complessi medievali meglio conservati d'Europa: qui l'ammiraglio Andrea Doria e la sua casata avevano i propri palazzi privati e la chiesa gentilizia. Le fasce bicrome bianche e nere sulle facciate erano a Genova un privilegio riservato solo alle grandi famiglie nobiliari.",
          tip: "Affacciatevi nel silenzioso chiostro trecentesco a colonne binate accanto alla chiesa."
        },
        {
          type: "poi",
          time: "16:30",
          name: "Cattedrale di San Lorenzo",
          lat: 44.40773,
          lng: 8.93145,
          why: "Il Duomo cittadino fonde romanico e gotico francese e custodisce nella navata destra una granata navale britannica inesplosa sparata nel 1941 che sfondò il tetto senza esplodere. Sul fianco destro del portale cerca il celebre cagnolino scolpito nel marmo dai maestri medievali.",
          tip: "Ingresso gratuito alla Cattedrale."
        },
        {
          type: "stuzzicare",
          time: "17:05",
          name: "Stuzzicare Ligure: Focaccia e Dintorni & Sà Pesta",
          lat: 44.40837,
          lng: 8.92966,
          why: "Nel cuore di Via di Canneto il Curto, Focaccia e Dintorni sforna continuamente focaccia genovese classica, alle cipolle e al formaggio. A due vicoli di distanza (Via dei Giustiniani), l'antica Sà Pesta cuoce nel forno a legna farinata di ceci e torte di verdura.",
          tip: "Prendete un trancio di focaccia calda da dividere camminando verso il mare."
        },
        {
          type: "poi",
          time: "17:35",
          name: "Portici di Sottoripa & Palazzo San Giorgio",
          lat: 44.40895,
          lng: 8.92875,
          why: "Sottoripa (1135) è il più antico portico commerciale pubblico d'Italia, dove un tempo arrivavano le barche. Di fronte sorge Palazzo San Giorgio (1260): nelle sue prigioni Marco Polo dettò Il Milione e nel 1407 ospitò il Banco di San Giorgio, prima banca pubblica moderna d'Europa.",
          tip: "Sotto i portici profumano ancora le storiche friggitorie di panissa e frisceu."
        },
        {
          type: "poi",
          time: "18:00",
          name: "Porto Antico, Bigo & Biosfera di Renzo Piano",
          lat: 44.40965,
          lng: 8.92610,
          why: "Ridisegnato da Renzo Piano per le Colombiane del 1992, ha restituito il mare alla città. Il Bigo riprende la forma dei bracci di carico delle navi mercantili e regge sia il tendone di Piazza delle Feste sia l'ascensore panoramico rotante, accanto alla bolla tropicale in vetro della Biosfera.",
          tip: "Bellissima la luce del tramonto e delle luminarie riflesse sull'acqua del porto."
        },
        {
          type: "stuzzicare",
          time: "18:40",
          name: "Aperitivo nei Vicoli: Ai Troeggi o Kamun Lab",
          lat: 44.40735,
          lng: 8.93062,
          why: "Prima di cena rientrate di pochi passi nei caruggi: Ai Troeggi in Via Chiabrera è amato per vini naturali e birre artigianali, mentre Kamun Lab in Via San Bernardo serve le birre del proprio birrificio ligure in un palazzo storico.",
          tip: "Un brindisi leggero per non rovinare l'appetito della cena a -30%!"
        },
        {
          type: "pasto",
          time: "19:30",
          name: "Cena Prenotata: Trattoria Pizzeria San Giorgio",
          lat: 44.40860,
          lng: 8.92891,
          why: "Arrivo puntuale in Piazza della Raibetta 10 per il vostro tavolo interno confermato per 3 persone con sconto -30% TheFork. Cucina tradizionale ligure (pansoti alle noci, trofie, pesce) e pizze.",
          tip: "Dopo cena siete a soli 6 minuti a piedi da Salita del Fondaco 4."
        }
      ]
    },

    {
      id: "genova-g2",
      scope: "genova",
      pill: "Genova · Giorno 2",
      suggestedDay: "2026-12-25",
      title: "Acquario di Genova, Basilica dell'Annunziata, Rolli UNESCO & Castelletto",
      subtitle: "Venerdì 25 Dic: mattina prenotata all'Acquario, pomeriggio tra oro barocco, Strada Nuova e belvedere, cena al Porto",
      duration: "Giornata intera (Acquario 2,5–3h + giro a piedi 3,5h)",
      distance: "4,6 km a piedi (+ ascensore storico)",
      center: [44.4118, 8.9288],
      zoom: 15,
      logistics: "Mattina dedicata all'Acquario di Genova già prenotato (a 10 min a piedi da casa). Usciti dall'Acquario l'anello risale senza mai tornare sui propri passi: Via del Campo → Via Balbi → Basilica SS. Annunziata del Vastato → Carmine → Via Garibaldi → Spianata Castelletto, per poi ridiscendere ai Magazzini del Cotone alle 19:45.",
      stops: [
        {
          type: "colazione",
          time: "08:45",
          name: "Colazione Natalizia: Vicoli / Piazza Soziglia (o Pandolce a casa)",
          lat: 44.40863,
          lng: 8.93223,
          why: "Prima di scendere al Porto Antico, colazione veloce tra i caruggi o in appartamento con un trancio di Pandolce Genovese basso acquistato in pasticceria il giorno della Vigilia.",
          tip: "Da Salita del Fondaco 4 bastano 10 minuti a piedi attraverso San Lorenzo e Sottoripa per arrivare all'Acquario."
        },
        {
          type: "pasto",
          time: "09:30",
          name: "Visita Prenotata: Acquario di Genova (Ponte Spinola)",
          lat: 44.41014,
          lng: 8.92629,
          why: "Il più grande acquario d'Italia e tra i più ricchi di biodiversità in Europa, disegnato da Renzo Piano nel 1992 come lo scafo di una nave ormeggiata nel Porto Antico. Imperdibili il Padiglione Cetacei a cielo aperto, la grande vasca degli squali e pesci sega, i rari lamantini ('sirene dei mari'), i pinguini e la sala immersiva delle meduse.",
          tip: "Già prenotato per la mattina del 25 dicembre · Calcolate circa 2,5 – 3 ore per goderselo con calma."
        },
        {
          type: "stuzzicare",
          time: "12:45",
          name: "Pausa Pranzo / Street Food: Piazza Caricamento & Ponte Calvi",
          lat: 44.41062,
          lng: 8.92889,
          why: "Appena usciti da Ponte Spinola siete davanti a Piazza Caricamento: sosta veloce per un panino gourmet di mare da Panino Marino, una pizza da Savô in Via al Ponte Calvi o i chioschi/locali aperti nell'area del Porto Antico.",
          tip: "Verificate all'uscita quali insegne del Porto Antico osservano orario continuato per il pranzo di Natale."
        },
        {
          type: "poi",
          time: "14:00",
          name: "Via del Campo (La via di Fabrizio De André)",
          lat: 44.41185,
          lng: 8.92775,
          why: "Da Caricamento si imbocca la celebre strada lastricata cantata da Fabrizio De André: al civico 29r si trova la storica vetrina musicale di Via del Campo 29rosso (con la chitarra Esteve appartenuta a Faber), prima di varcare le torri medievali di Porta dei Vacca (1155).",
          tip: "Oltrepassata Porta dei Vacca basta salire pochi metri per trovarsi all'inizio di Via Balbi."
        },
        {
          type: "poi",
          time: "14:30",
          name: "Via Balbi, Università & Palazzo Reale",
          lat: 44.41485,
          lng: 8.92615,
          why: "Monumentale via dei Rolli UNESCO tracciata nel '600 dalla famiglia Balbi: ospita il Palazzo dell'Università (con uno dei più scenografici atri a scalinata con leoni marmorei d'Italia) e Palazzo Reale, residenza sabauda famosa per la Galleria degli Specchi.",
          tip: "Percorrendola verso Piazza della Nunziata ammirate i portali monumentali dei palazzi nobiliari."
        },
        {
          type: "poi",
          time: "15:15",
          name: "Basilica della Santissima Annunziata del Vastato",
          lat: 44.41435,
          lng: 8.92831,
          why: "Dietro la sobria facciata neoclassica a colonne di Carlo Barabino si cela il più abbagliante capolavoro del Barocco genovese: fondata nel 1520 sull'area del 'Vastato' (la spianata difensiva fuori dalle mura) e ricoperta d'oro dalla famiglia Lomellini, stupisce con tre navate interamente rivestite di oro zecchino, marmi policromi e affreschi illusionistici dei Carlone, Andrea Ansaldo (la celebre cupola), Bernardo Strozzi e Procaccini, lodati da Montesquieu e Charles Dickens.",
          tip: "Ingresso gratuito tutti i giorni 07:30–20:00 · Perfetta in questo slot pomeridiano (oppure visitabile in slot libero sabato/domenica mattina a 14 min da casa)."
        },
        {
          type: "poi",
          time: "15:55",
          name: "Borgo Medievale del Carmine & Mercato Liberty",
          lat: 44.41435,
          lng: 8.92885,
          why: "A soli 80 metri dietro Piazza della Nunziata si apre un angolo segreto fuori dalle rotte turistiche: un dedalo silenzioso di creuze in mattoni rossi (come Vico dello Zucchero, dove si producevano canditi) attorno al piccolo padiglione in ferro e vetro del Mercato del Carmine (1921).",
          tip: "Sembra un piccolo borgo della Riviera nascosto nel cuore della città."
        },
        {
          type: "poi",
          time: "16:35",
          name: "Via Garibaldi ('Strada Nuova' UNESCO) & Fontane Marose",
          lat: 44.41125,
          lng: 8.93255,
          why: "Attraverso Via Cairoli entri direttamente nella 'via dei Re' tracciata nel 1550 per i banchieri della Corona di Spagna: 14 palazzi rinascimentali e barocchi (Palazzo Rosso, Palazzo Bianco, Palazzo Tursi col violino di Paganini, Palazzo Podestà) inseriti nei 'Rolli', le liste ufficiali per ospitare papi e sovrani in visita alla Repubblica, fino a Piazza delle Fontane Marose.",
          tip: "Rubens ne rimase così incantato da pubblicare un volume dedicato ai palazzi di questa strada nel 1622."
        },
        {
          type: "poi",
          time: "17:30",
          name: "Ascensore Portello & Belvedere Spianata Castelletto",
          lat: 44.41262,
          lng: 8.93268,
          why: "Con lo storico ascensore Liberty del 1909 da Piazza Portello (celebrato dal poeta Giorgio Caproni) sali in pochi secondi sul 'balcone' sospeso sopra la distesa di tetti d'ardesia illuminati del centro storico, con vista a 180° fino al mare e alla Lanterna.",
          tip: "Bellissimo all'ora blu/sera con tutte le luci del porto e dei vicoli accese sotto di voi."
        },
        {
          type: "stuzzicare",
          time: "18:30",
          name: "Aperitivo Serale nei Vicoli: Scurreria / Taggiou",
          lat: 44.40835,
          lng: 8.93156,
          why: "Riscendendo nel centro storico, sosta per una birra artigianale o un calice di vino prima di incamminarsi lungo le banchine illuminate del Porto Antico verso il Molo Vecchio.",
          tip: "Calcolate 12–15 minuti di camminata panoramica sul molo per raggiungere i Magazzini del Cotone."
        },
        {
          type: "pasto",
          time: "19:45",
          name: "Cena Prenotata: Old Wild West Genova Porto",
          lat: 44.40873,
          lng: 8.92242,
          why: "Situato in fondo agli storici Magazzini del Cotone (1901), ex depositi portuali in stile industriale inglese affacciati sull'imboccatura del porto e sulla Lanterna. Tavolo confermato per 3 persone alle 19:45.",
          tip: "Massima puntualità: tolleranza massima del tavolo di 15 minuti (arrivo entro le 20:00)."
        }
      ]
    },

    {
      id: "genova-g3",
      scope: "genova",
      pill: "Genova · Giorno 3",
      suggestedDay: "2026-12-26",
      title: "Porta Soprana, Via XX Settembre, Corso Italia & Boccadasse",
      subtitle: "La Genova ottocentesca e il suo borgo di pescatori sul mare (Sabato 26 o Domenica 27 mattina)",
      duration: "4 – 5 ore",
      distance: "5,2 km (rientro comodo in bus 31/42)",
      center: [44.3985, 8.9535],
      zoom: 14,
      logistics: "Puoi farlo interamente a piedi costeggiando il mare lungo Corso Italia fino a Boccadasse e tornare in centro in 15 minuti con il bus n. 42 o n. 31 fino a Piazza De Ferrari.",
      stops: [
        {
          type: "poi",
          time: "09:30",
          name: "Porta Soprana & Casa di Cristoforo Colombo",
          lat: 44.40547,
          lng: 8.93472,
          why: "A 4 minuti da casa svettano le torri gemelle delle Mura del Barbarossa (1155), erette a tempo di record da tutta la popolazione genovese per fermare l'imperatore Federico I. Subito fuori dalle mura sorge la casa-bottega del lanaiolo Domenico Colombo, dove crebbe il giovane Cristoforo.",
          tip: "Accanto alla casa ammira le colonnine romaniche del Chiostro di Sant'Andrea."
        },
        {
          type: "poi",
          time: "10:00",
          name: "Via XX Settembre & Ponte Monumentale",
          lat: 44.40585,
          lng: 8.93920,
          why: "L'arteria monumentale della Genova moderna, fiancheggiata da altissimi portici in stile Liberty ed eclettico (molti firmati da Gino Coppedè) con soffitti affrescati e marciapiedi a mosaico ligure. Al centro la scavalca il Ponte Monumentale in marmo bianco.",
          tip: "Guarda sempre in alto sotto i portici: i soffitti tra Piazza De Ferrari e il Ponte sono spettacolari."
        },
        {
          type: "colazione",
          time: "10:30",
          name: "Colazione Storica: Pasticceria Tagliafico",
          lat: 44.40557,
          lng: 8.94283,
          why: "Dal 1890 una delle pasticcerie più amate dai genovesi (nella lista di Anna!): ordina un caffè con l'olandesina alla crema o i mignon artigianali, e acquista un Pandolce Genovese basso da portare a casa.",
          tip: "A due passi trovate anche Il Trofiaio in Piazza Colombo per comprare trofie fresche e pesto."
        },
        {
          type: "stuzzicare",
          time: "11:15",
          name: "Mercato Orientale & MOG Food Court",
          lat: 44.40558,
          lng: 8.94201,
          why: "Costruito nel 1899 nel chiostro dell'ex convento agostiniano, è il mercato storico più profumato della città (banchi di basilico DOP, pinoli, formaggi e pesce). Al centro si apre la piazza coperta in vetro del MOG, ideale per un primo assaggio di focaccia col formaggio o fritti.",
          tip: "Se preferite la vera focaccia tipo Recco seduti, a 300 m c'è Strakkino in Via alla Porta degli Archi."
        },
        {
          type: "poi",
          time: "12:00",
          name: "Piazza della Vittoria & Scalinata delle Caravelle",
          lat: 44.40245,
          lng: 8.94520,
          why: "Grande piazza scenografica anni '30 dominata dall'Arco di Trionfo e chiusa sullo sfondo dalla Scalinata del Milite Ignoto, dove le aiuole fiorite disegnano le vele delle tre caravelle di Cristoforo Colombo.",
          tip: "Da qui potete scendere a piedi verso il mare (Foce) o prendere il bus 31 fino a Corso Italia."
        },
        {
          type: "poi",
          time: "13:00",
          name: "Passeggiata a Mare di Corso Italia",
          lat: 44.39185,
          lng: 8.96390,
          why: "Il lungomare panoramico di 2,5 km costruito a inizio '900: una passeggiata pianeggiante in mattoni rossi affacciata direttamente sulle scogliere, punteggiata da villini Art Nouveau, stabilimenti storici e dal forte marinaro di San Giuliano.",
          tip: "Nelle giornate limpide invernali la vista spazia da Capo Mele fino al Monte di Portofino."
        },
        {
          type: "poi",
          time: "14:00",
          name: "Borgo di Boccadasse & Capo Santa Chiara",
          lat: 44.38975,
          lng: 8.97395,
          why: "Alla fine di Corso Italia la città moderna scompare di colpo in un antico borgo di pescatori fondato, secondo la leggenda, da marinai spagnoli attorno all'anno Mille: case rosa, gialle e verdi strette attorno a una caletta di ciottoli. Sali la creuza sul lato sinistro fino a Capo Santa Chiara e al Castello Türcke per uno scorcio indimenticabile.",
          tip: "Uno dei luoghi più fotogenici in assoluto di tutta Genova."
        },
        {
          type: "stuzzicare",
          time: "14:45",
          name: "Vista Mare a Boccadasse: Cono di Fritto / Patanegra / Gelato",
          lat: 44.38958,
          lng: 8.97356,
          why: "Sulla piazzetta di Boccadasse puoi pranzare o fare aperitivo vista onde da Patanegra Boccadasse (tapas e brace, presente nella lista di Anna), prendere un cartoccio di acciughe e calamari fritti da gustare sugli scogli, e chiudere col gelato artigianale della storica Antica Gelateria Amedeo.",
          tip: "Per rientrare in centro storico: bus 42 da Piazza De Ferrari / Via Bruno (15 minuti)."
        }
      ]
    },

    {
      id: "nizza",
      scope: "riviera",
      pill: "🇫🇷 Nizza (1 Giorno)",
      suggestedDay: "2026-12-26",
      title: "Nizza (Nice): Vieux-Nice, Colline du Château & Promenade",
      subtitle: "Gita giornaliera tra mercati provenzali, socca calda, palazzi barocchi e la Baie des Anges",
      duration: "Giornata intera (5 – 6 ore sul posto)",
      distance: "4,8 km a piedi (anello completo)",
      center: [43.6968, 7.2755],
      zoom: 15,
      logistics: "Da Genova (~195 km): in auto 2h15 via A10 + A8 (uscita Nice Centre/Promenade, parcheggio consigliato: Parking Saleya o Parking Sulzer direttamente sotto il lungomare). In treno: Intercity/Regionale da Genova Piazza Principe a Ventimiglia + treno TER SNCF ogni 30 min fino a Nice-Ville (~2h50 totali).",
      stops: [
        {
          type: "colazione",
          time: "09:45",
          name: "Colazione Francese: Boulangerie Jeannot o Marinette",
          lat: 43.69685,
          lng: 7.27455,
          why: "Appena entrati nella Città Vecchia (Vieux-Nice), iniziate con un vero croissant pur beurre sfogliato, un pain au chocolat tiepido e caffè tra le facciate color ocra e persiane verdi.",
          tip: "Marinette in Rue Colonna d'Istria è deliziosa per colazione e brunch."
        },
        {
          type: "poi",
          time: "10:20",
          name: "Place Masséna & Fontaine du Soleil",
          lat: 43.69715,
          lng: 7.27035,
          why: "La piazza monumentale di Nizza: pavimentazione a scacchiera, portici rosso pompeiano progettati nell'800 su modello torinese (Nizza appartenne ai Savoia fino al 1860 e diede i natali a Giuseppe Garibaldi!) e le sette statue contemporanee sospese sui pali che di sera si illuminano.",
          tip: "Attraversa la Promenade du Paillon con lo specchio d'acqua che riflette i palazzi."
        },
        {
          type: "poi",
          time: "10:50",
          name: "Cours Saleya & Marché aux Fleurs",
          lat: 43.69565,
          lng: 7.27525,
          why: "L'antico corso barocco parallelo al mare ospita ogni mattina (tranne il lunedì, dedicato all'antiquariato) il celebre Mercato dei Fiori e dei sapori di Provenza, incorniciato dal Palazzo dei Re di Sardegna e dalla Cappella barocca della Misericordia.",
          tip: "Al fondo della piazza osserva la casa in cui visse e dipinse Henri Matisse per quasi vent'anni."
        },
        {
          type: "poi",
          time: "11:35",
          name: "Vieux-Nice & Cattedrale di Sainte-Réparate",
          lat: 43.69722,
          lng: 7.27592,
          why: "I vicoli della Vecchia Nizza ricordano da vicino i caruggi liguri: in Place Rossetti si apre la Cattedrale seicentesca di Sainte-Réparate, riconoscibile da tutta la città per la sua splendida cupola rivestita di tegole in ceramica smaltata verde e oro.",
          tip: "Sulla stessa piazzetta si trova Fenocchio, storica gelateria con oltre 90 gusti (tra cui lavanda e timo)."
        },
        {
          type: "stuzzicare",
          time: "12:15",
          name: "Street Food Nizzardo: Chez René Socca (o Chez Theresa)",
          lat: 43.69852,
          lng: 7.27758,
          why: "Istituzione popolare in Rue Miralheti: si fa una fila velocissima per mangiare sui sgabelli la Socca (sottile farinata nizzarda croccante), la Pissaladière (focaccia con cipolle stufate, olive nere di Nizza e acciughe) e i petits farcis con un bicchiere fresco di Rosé di Provenza.",
          tip: "Economico, autentico e buonissimo (~10–15 € a testa)."
        },
        {
          type: "poi",
          time: "13:30",
          name: "Place Garibaldi & Port Lympia",
          lat: 43.69795,
          lng: 7.28455,
          why: "Place Garibaldi (1773), tutta dipinta in giallo ocra con trompe-l'œil architettonici, conduce al bacino settecentesco di Port Lympia, dove i gozzi in legno colorati dei pescatori (*pointus*) dondolano davanti alla chiesa neoclassica di Notre-Dame du Port.",
          tip: "Dietro il porto si trova anche Chez Pipo, altro tempio storico della socca cotta a legna."
        },
        {
          type: "poi",
          time: "14:40",
          name: "Colline du Château (Belvedere Baie des Anges)",
          lat: 43.69480,
          lng: 7.28015,
          why: "L'acropoli storica di Nizza (la fortezza fu rasa al suolo dal Re Sole nel 1706): oggi è un parco botanico sospeso a 92 metri sul mare con una grande cascata ottocentesca e la terrazza panoramica più celebre della Costa Azzurra sull'intero arco turchese della Baie des Anges.",
          tip: "Puoi salire a piedi dal porto o prendere l'ascensore gratuito scavato nella roccia accanto alla Tour Bellanda."
        },
        {
          type: "poi",
          time: "16:00",
          name: "Promenade des Anglais & Hôtel Le Negresco",
          lat: 43.69455,
          lng: 7.25775,
          why: "Il lungomare più iconico di Francia, finanziato a inizio '800 dagli aristocratici inglesi che svernavano a Nizza. Camminando accanto alle celebri sedie blu fronte mare arrivi davanti alla cupola rosa Belle Époque dell'Hôtel Le Negresco (1913), la cui struttura metallica fu progettata dall'atelier di Gustave Eiffel.",
          tip: "Luce dorata spettacolare nel tardo pomeriggio invernale."
        },
        {
          type: "stuzzicare",
          time: "17:15",
          name: "Calice Finale: La Cave de la Tour",
          lat: 43.69820,
          lng: 7.27730,
          why: "Storica enoteca conviviale nella Vieux-Nice (attiva dal 1947) dove fermarsi prima del rientro per un tagliere di formaggi e salumi francesi accompagnato da un calice di vino di Bellet.",
          tip: "Ottima chiusura prima di riprendere l'auto o il treno da Nice-Ville."
        }
      ]
    },

    {
      id: "montecarlo",
      scope: "riviera",
      pill: "🇲🇨 Monte Carlo (1 Giorno)",
      suggestedDay: "2026-12-26",
      title: "Monte Carlo & Monaco: Casinò, Tracciato F1 & La Rocca Grimaldi",
      subtitle: "Gita giornaliera nel Principato tra Belle Époque, curve leggendarie e le origini genovesi dei Grimaldi",
      duration: "Giornata intera (5 ore sul posto)",
      distance: "4,5 km a piedi (+ ascensori pubblici gratuiti)",
      center: [43.7352, 7.4238],
      zoom: 15,
      logistics: "È la meta della Costa Azzurra più vicina a Genova (~175 km): 1h55 in auto via A10/A8 (parcheggi sotterranei pulitissimi ed economici: Parking du Casino o Parking des Pêcheurs, prima ora gratuita!). In treno: Genova → Ventimiglia → stazione sotterranea Monaco-Monte-Carlo (~2h15). Trucco locale: Monaco è piena di ascensori pubblici gratuiti che collegano porto, stazione e Casinò!",
      stops: [
        {
          type: "colazione",
          time: "09:45",
          name: "Colazione nel Carré d'Or: Cova Monte-Carlo (o Café de Paris)",
          lat: 43.73930,
          lng: 7.42710,
          why: "Inizia la giornata con cappuccino e pasticceria d'alta scuola nella storica insegna Cova a due passi dai Giardini di Boulingrins, oppure sulla terrazza del rinnovato Café de Paris con vista diretta sul Casinò.",
          tip: "Al mattino presto Place du Casino è tranquilla e perfetta per le foto."
        },
        {
          type: "poi",
          time: "10:20",
          name: "Place du Casino, Casinò di Monte-Carlo & Hôtel de Paris",
          lat: 43.73915,
          lng: 7.42795,
          why: "Capolavoro Belle Époque disegnato nel 1879 da Charles Garnier (architetto dell'Opéra di Parigi): fu l'intuizione della Principessa Carolina che trasformò uno sperone roccioso di ulivi e limoni nella capitale mondiale del lusso. Nota bene: ogni mattina tra le 10:00 e le 13:00 puoi visitare gratuitamente il sontuoso Atrio in marmo e oro!",
          tip: "Fai il giro anche sulle terrazze retrostanti del Casinò a picco sul Mediterraneo."
        },
        {
          type: "poi",
          time: "11:10",
          name: "Tornante Fairmont (Curva Loews F1) & Jardin Japonais",
          lat: 43.74055,
          lng: 7.42995,
          why: "Scendendo dal Casinò cammini letteralmente sopra i cordoli bianchi e rossi del tornante più famoso e lento del Mondiale di Formula 1 (45 km/h), seguito dall'ingresso del Tunnel sotto il Fairmont. Pochi metri più giù sul mare si apre il rilassante Giardino Giapponese zen con laghetti di carpe koi e cascate (ingresso gratuito).",
          tip: "Un contrasto incredibile tra grattacieli, yacht e architettura tradizionale nipponica."
        },
        {
          type: "poi",
          time: "12:00",
          name: "Port Hercule & Griglia di Partenza Formula 1",
          lat: 43.73510,
          lng: 7.42415,
          why: "Costeggiando la baia naturale di Port Hercule ammiri da vicino alcuni dei superyacht più grandi del pianeta e percorri a piedi la chicane del porto, la piscina Rainier III, la curva della Rascasse e le caselle della griglia di partenza verniciate sull'asfalto di Boulevard Albert Ier.",
          tip: "In periodo natalizio la banchina del porto ospita anche il Villaggio di Natale monegasco!"
        },
        {
          type: "stuzzicare",
          time: "12:45",
          name: "Pranzo Tipico Monegasco: Marché de la Condamine (Place d'Armes)",
          lat: 43.73445,
          lng: 7.42010,
          why: "Il segreto meglio custodito di Monaco per mangiare benissimo spendendo 10–18 €: dentro la Halle Gourmande siediti ai tavoli comuni e ordina i Barbajuan caldi (ravioli fritti ripieni di bietole, ricotta e parmigiano, piatto nazionale del Principato!), la Socca, la Pissaladière e un calice di vino.",
          tip: "Qui pranzano gli abitanti del posto lontani dai prezzi turistici del Carré d'Or."
        },
        {
          type: "poi",
          time: "14:00",
          name: "Monaco-Ville ('Le Rocher') & Palazzo dei Principi",
          lat: 43.73135,
          lng: 7.42030,
          why: "Salendo la panoramica Rampe Major entri nella cittadella fortificata legata a doppio filo a Genova: l'8 gennaio 1297 il guelfo genovese Francesco Grimaldi detto 'il Malizia' conquistò la fortezza bussando travestito da frate francescano con la spada sotto il saio — episodio ricordato ancora oggi dai due frati armati sullo stemma del Principato!",
          tip: "Dalla piazza dei cannoni hai una vista vertiginosa sia su Port Hercule sia sul porto di Fontvieille."
        },
        {
          type: "poi",
          time: "15:00",
          name: "Cattedrale di Monaco & Museo Oceanografico",
          lat: 43.73085,
          lng: 7.42545,
          why: "Nella luminosa Cattedrale romanico-bizantina in pietra bianca di La Turbie (ingresso gratuito) riposano la Principessa Grace Kelly e il Principe Ranieri III. Proseguendo lungo i Jardins Saint-Martin arrivi al monumentale Museo Oceanografico (1910), incastonato direttamente nella parete verticale della scogliera a 85 metri sul mare.",
          tip: "I Giardini Saint-Martin a picco sul blu lungo la falesia sono gratuiti e meravigliosi."
        },
        {
          type: "stuzzicare",
          time: "16:30",
          name: "Birra Artigianale sul Porto: La Brasserie de Monaco",
          lat: 43.73645,
          lng: 7.42220,
          why: "Scendendo al porto, fermati nello storico birrificio del Principato (riaperto sulla Route de la Piscine): produce sul posto birre biologiche non filtrate alla spina accompagnate da flammekueche e stuzzichini fronte barche.",
          tip: "Happy hour nel tardo pomeriggio con vista su tutta la Rocca illuminata."
        }
      ]
    },

    {
      id: "cannes",
      scope: "riviera",
      pill: "🇫🇷 Cannes (1 Giorno)",
      suggestedDay: "2026-12-26",
      title: "Cannes: Borgo Medievale Le Suquet, Forville & La Croisette",
      subtitle: "Gita giornaliera tra il vecchio borgo marinaro, il mercato provenzale, il Red Carpet e la Croisette",
      duration: "Giornata intera (5 ore sul posto)",
      distance: "4,3 km a piedi (molto raccolto)",
      center: [43.5512, 7.0175],
      zoom: 15,
      logistics: "Da Genova (~225 km): 2h40 in auto via A10 + A8 (uscita Cannes Centre, parcheggio comodissimo: Parking Forville o Parking Palais des Festivals). In treno: Genova → Ventimiglia → TER SNCF diretto fino a Gare de Cannes (~3h20), a soli 5 minuti a piedi dal mare.",
      stops: [
        {
          type: "colazione",
          time: "10:00",
          name: "Colazione d'Autore: Jean-Luc Pelé (Rue Meynadier)",
          lat: 43.55195,
          lng: 7.01565,
          why: "Percorrendo Rue Meynadier — l'antica via grande pedonale di Cannes piena di botteghe gastronomiche — fermati dal maestro pâtissier-chocolatier Jean-Luc Pelé per brioche sfogliate, pain suisse e macaron appena fatti.",
          tip: "Anche l'Atelier Jean-Luc Pelé in Rue d'Antibes ha una sala da tè accogliente."
        },
        {
          type: "poi",
          time: "10:40",
          name: "Marché Forville",
          lat: 43.55210,
          lng: 7.01250,
          why: "Il vero cuore pulsante e autentico di Cannes dal 1934: sotto il grande padiglione rosato convergono i contadini dell'entroterra di Grasse e i pescatori locali con banchi scenografici di formaggi di capra, tapenade d'olive, fiori e ostriche.",
          tip: "Aperto tutte le mattine fino alle 13:00 (il lunedì ospita il mercato brocante d'antiquariato)."
        },
        {
          type: "poi",
          time: "11:20",
          name: "Collina Medievale Le Suquet & Tour du Mont-Chevalier",
          lat: 43.55035,
          lng: 7.01035,
          why: "Molto prima dei tappeti rossi, Cannes era questo villaggio fortificato di pescatori controllato fin dall'XI secolo dai monaci dell'Abbazia di Lérins. Salendo le rampe fiorite di Rue Saint-Antoine arrivi alla torre quadrata medievale e alla terrazza di Notre-Dame d'Espérance, che domina dall'alto il porto, l'intera curva della Croisette e il massiccio rosso dell'Estérel.",
          tip: "Non perderti i murales dedicati alla storia del cinema dipinti sui muri lungo la salita."
        },
        {
          type: "stuzzicare",
          time: "12:30",
          name: "Ostriche, Socca & Vino Bianco tra Forville e Vieux-Port",
          lat: 43.55085,
          lng: 7.01350,
          why: "Ai margini del Marché Forville e lungo Quai Saint-Pierre puoi gustare un piatto di ostriche freschissime con un calice di vino bianco provenzale (es. Coquillages Brun / Astoux), oppure socca calda e Pan Bagnat (il panino nizzardo al tonno, uova, olive e olio EVO).",
          tip: "Esperienza tipica della Costa Azzurra rilassata e fuori stagione."
        },
        {
          type: "poi",
          time: "13:45",
          name: "Vieux-Port & Quai Saint-Pierre",
          lat: 43.55085,
          lng: 7.01440,
          why: "Lo storico approdo riparato dalla collina del Suquet, dove nel 1834 l'ex Lord Cancelliere inglese Henry Brougham si innamorò del villaggio lanciandolo nell'aristocrazia europea. Qui sono ormeggiati fianco a fianco vecchi gozzi provenzali e velieri classici in mogano.",
          tip: "Dal molo partono anche i battelli di 15 minuti per l'isola monastica di Saint-Honorat."
        },
        {
          type: "poi",
          time: "14:30",
          name: "Palais des Festivals & Chemin des Étoiles",
          lat: 43.55125,
          lng: 7.01775,
          why: "Sede del Festival Internazionale del Cinema dal 1946: sali sulla celebre scalinata dai 24 gradini ricoperta dal tappeto rosso (*La Montée des Marches*) e passeggia lungo l'Allée des Étoiles, dove nel pavimento sono incastonate oltre 300 formelle in acciaio con le impronte delle mani e le firme di registi e attori leggendari.",
          tip: "Cerca le impronte di Ennio Morricone, Sophia Loren, Martin Scorsese e Quentin Tarantino."
        },
        {
          type: "poi",
          time: "15:15",
          name: "Boulevard de la Croisette & Hôtel Carlton",
          lat: 43.54935,
          lng: 7.02735,
          why: "Due chilometri pianeggianti lungo la spiaggia di sabbia dorata tra palme, giardini e grandi alberghi storici: la facciata bianca con le due cupole gemelle dell'Hôtel Carlton (1911) è un'icona dell'architettura Belle Époque ed è stata immortalata da Alfred Hitchcock in Caccia al ladro.",
          tip: "Siediti qualche minuto sulle mitiche 'chaises bleues' rivolte verso le Isole di Lérins."
        },
        {
          type: "stuzzicare",
          time: "16:30",
          name: "Aperitivo in Rue Hoche o Rue d'Antibes",
          lat: 43.55225,
          lng: 7.02035,
          why: "Rientrando verso la stazione/centro attraverso l'elegante Rue d'Antibes, fermati nei bistrot pedonali di Rue Hoche (es. Bar à Vin Le Cercle o i caffè con dehors riscaldato) per un calice di vino francese o una pâtisserie prima di ripartire.",
          tip: "Da Rue Hoche sei a soli 3 minuti a piedi dalla Gare de Cannes."
        }
      ]
    }
  ]
};
