/* 
  The "Big Dictionary" Database 
  Simulating a massive knowledge base with 3 Depth Levels.
  
  Structure:
  KEY: {
      tags: [categories],
      levels: {
          0: [Surface Ideas - Actionable, Simple],
          1: [Deep Ideas - Strategic, Analyze],
          2: [Core Ideas - Philosophical, Transformative]
      }
  }
*/

const BIG_DICTIONARY = {
    // --- EMOTIONS ---------------------------
    "milosc": {
        tags: ["emotion", "relationship", "life"],
        levels: {
            0: ["Randka", "Kupno kwiatów", "Komplement", "Wspólny czas", "Prezent", "Kino", "Spacer", "Uśmiech"],
            1: ["Aktywne słuchanie", "Zrozumienie potrzeb", "Języki miłości", "Wspólne cele", "Szczerość", "Kompromis", "Intymność"],
            2: ["Wspólnota dusz", "Definicja oddania", "Bezwarunkowa akceptacja", "Rozwój duchowy", "Jedność", "Sens życia", "Poświęcenie"]
        },
        thoughts: [
            "Kochać to nie patrzeć na siebie nawzajem, lecz patrzeć razem w tym samym kierunku.",
            "Miłość nie polega na posiadaniu, lecz na dawaniu wolności.",
            "Gdzie jest wielka miłość, tam są zawsze cuda.",
            "Jesteśmy kształtowani przez tych, których kochamy.",
            "Prawdziwa miłość zaczyna się tam, gdzie niczego się nie oczekuje w zamian."
        ]
    },
    "smutek": {
        tags: ["emotion", "negative", "health"],
        levels: {
            0: ["Czekolada", "Spacer", "Sen", "Muzyka", "Film", "Kąpiel", "Rozmowa z przyjacielem", "Płacz"],
            1: ["Analiza źródła", "Dziennik wdzięczności", "Medytacja", "Terapia", "Akceptacja emocji", "Zmiana nawyków", "Ruch fizyczny"],
            2: ["Transformacja bólu", "Lekcja życia", "Wewnętrzny spokój", "Nietrwałość chwil", "Głębia doświadczenia", "Siła charakteru"]
        },
        thoughts: [
            "Smutek to tylko mur między dwoma ogrodami.",
            "Łzy są słowami, których serce nie umie wypowiedzieć.",
            "Każda łza przybliża Cię do uzdrowienia.",
            "Nawet najciemniejsza noc kończy się wschodem słońca.",
            "Pozwól sobie czuć, aby móc się uwolnić."
        ]
    },
    "strach": {
        tags: ["emotion", "negative", "warning"],
        levels: {
            0: ["Głęboki oddech", "Szklanka wody", "Odejście", "Zalapalnie światła", "Telefon do bliskich"],
            1: ["Analiza ryzyka", "Plan awaryjny", "Racjonalizacja", "Ekspozycja", "Techniki uziemiające"],
            2: ["Iluzja ego", "Odwaga istnienia", "Konfrontacja z cieniem", "Wolność od lęku", "Istota przetrwania"]
        },
        thoughts: [
            "Strach puka do drzwi, odwaga otwiera i nikogo tam nie ma.",
            "Wszystko, czego pragniesz, jest po drugiej stronie strachu.",
            "Nie bój się cieni, one oznaczają, że gdzieś jest światło.",
            "Strach jest tylko reakcją, odwaga jest decyzją.",
            "Co byś zrobił, gdybyś się nie bał?"
        ]
    },

    // --- LIFE & CAREER ----------------------
    "kariera": {
        tags: ["life", "resource", "growth"],
        levels: {
            0: ["Aktualizacja CV", "Wysłanie maila", "Kurs online", "Networking", "LinkedIn", "Nadgodziny", "Podwyżka"],
            1: ["Budowanie marki", "Strategia rozwoju", "Mentoring", "Specjalizacja", "Analiza rynku", "Inwestycja w siebie", "Delegowanie"],
            2: ["Powołanie", "Dziedzictwo", "Wpływ na świat", "Sens pracy", "Wolność finansowa", "Mistrzostwo", "Kreacja rzeczywistości"]
        },
        thoughts: [
            "Wybierz pracę, którą kochasz, a nie przepracujesz ani jednego dnia.",
            "Sukces to drabina, po której nie wejdziesz z rękami w kieszeniach.",
            "Twoja kariera to maraton, nie sprint.",
            "Nie pracuj ciężko, pracuj mądrze.",
            "Najlepszą inwestycją jesteś Ty sam."
        ]
    },
    "pieniadze": {
        tags: ["resource", "stress", "life"],
        levels: {
            0: ["Oszczędzanie", "Budżet domowy", "Promocje", "Opłacenie rachunków", "Sprzedaż zbędnych rzeczy", "Lokata"],
            1: ["Dywersyfikacja", "Inwestowanie", "Pasywny dochód", "Negocjacje", "Edukacja finansowa", "Zarządzanie ryzykiem"],
            2: ["Energia wymiany", "Wolność wyboru", "Filantropia", "Psychologia bogactwa", "Niezależność od materii"]
        },
        thoughts: [
            "Pieniądze są dobrym sługą, ale złym panem.",
            "Bogactwo to stan umysłu, nie stan konta.",
            "Nie wydawaj pieniędzy, których nie masz, by zaimponować ludziom, których nie lubisz.",
            "Inwestowanie w wiedzę wypłaca najlepsze odsetki.",
            "Prawdziwe bogactwo to to, co zostaje, gdy stracisz wszystkie pieniądze."
        ]
    },
    "sport": {
        tags: ["health", "activity", "growth"],
        levels: {
            0: ["Bieganie", "Siłownia", "Woda", "Rozgrzewka", "Nowe buty", "Basen", "Rower", "Spacer"],
            1: ["Plan treningowy", "Dieta makro", "Regeneracja", "Technika", "Monitorowanie tętna", "Suplementacja", "Dyscyplina"],
            2: ["Jedność z ciałem", "Przekraczanie granic", "Medytacja w ruchu", "Szacunek do organizmu", "Długowieczność", "Stan flow"]
        }
    },

    // --- TECHNOLOGY -------------------------
    "telefon": {
        tags: ["tech", "tool", "problem"],
        levels: {
            0: ["Reset", "Ładowarka", "Etui", "Szybka", "Aplikacja", "Wyciszenie", "Zdjęcie"],
            1: ["Optymalizacja baterii", "Backup chmury", "Cyfrowa higiena", "Zarządzanie powiadomieniami", "Naprawa serwisu", "Aktualizacja OS"],
            2: ["Narzędzie vs Pan", "Wpływ na skupienie", "Połączenie ze światem", "Iluzja obecności", "Technologia a człowieczeństwo"]
        }
    },
    "internet": {
        tags: ["tech", "resource"],
        levels: {
            0: ["Wi-Fi", "Google", "Facebook", "Mem", "Filmik", "Reset routera", "Hasło"],
            1: ["Cyberbezpieczeństwo", "Weryfikacja źródeł", "Budowanie wizerunku", "Marketing", "E-commerce", "VPN"],
            2: ["Globalna świadomość", "Zbiór wiedzy ludzkości", "Wirtualna tożsamość", "Decentralizacja", "Nowy wymiar komunikacji"]
        }
    },

    // --- RANDOM / FALLBACKS -----------------
    "szkola": {
        tags: ["life", "growth"],
        levels: {
            0: ["Praca domowa", "Dzwonek", "Pauza", "Ściąga", "Podręcznik", "Zeszyt", "Ocena"],
            1: ["Metody nauki", "Relacje rówieśnicze", "Zajęcia dodatkowe", "Egzaminy", "Wybór profilu", "Organizacja czasu"],
            2: ["Kształtowanie umysłu", "Socjalizacja", "System vs Jednostka", "Pasja poznawania", "Fundament przyszłości"]
        }
    },
    "dom": {
        tags: ["life", "comfort"],
        levels: {
            0: ["Sprzątanie", "Gotowanie", "Pranie", "Sen", "Kanapa", "Klucze", "Remont"],
            1: ["Aranżacja wnętrz", "Ergonomia", "Bezpieczeństwo", "Budżet domowy", "Atmosfera", "Gościnność"],
            2: ["Oaza spokoju", "Korzenie", "Przestrzeń życiowa", "Schronienie", "Miejsce powrotu"]
        }
    }
};

// Aliases for better hit rate and "Smart" feeling
const ALIASES = {
    "kocham": "milosc",
    "love": "milosc",
    "partner": "milosc",
    "żona": "milosc",
    "mąż": "milosc",
    "związek": "milosc",

    "depresja": "smutek",
    "dołek": "smutek",
    "płaczę": "smutek",
    "sad": "smutek",

    "praca": "kariera",
    "szef": "kariera",
    "robot": "kariera",
    "job": "kariera",
    "bezrobocie": "kariera",

    "kasa": "pieniadze",
    "hajs": "pieniadze",
    "bieda": "pieniadze",
    "bogactwo": "pieniadze",

    "piłka": "sport",
    "mecz": "sport",
    "trening": "sport",
    "fit": "sport",

    "smartfon": "telefon",
    "iphone": "telefon",
    "android": "telefon",
    "komórka": "telefon",

    "budą": "szkola",
    "lekcje": "szkola",
    "uczelnia": "szkola",
    "studia": "szkola",

    "mieszkanie": "dom",
    "pokój": "dom"
};

const QUOTES = [
    { text: "Nie czekaj na okazję. Stwórz ją.", author: "Anna Dobosz" },
    { text: "Twoje życie to Twoje dzieło.", author: "Anonim" },
    { text: "W ciszy usłyszysz najwięcej.", author: "Konfucjusz" },
    { text: "Odwaga to nie brak strachu, to działanie mimo niego.", author: "Mark Twain" },
    { text: "Jutro zaczyna się dzisiaj.", author: "Jan Paweł II" },
    { text: "Każdy mistrz był kiedyś uczniem.", author: "T. Harv Eker" },
    { text: "Nie bój się wolno iść, bój się stać w miejscu.", author: "Przysłowie Chińskie" },
    { text: "Granice istnieją tylko w Twojej głowie.", author: "Anonim" },
    { text: "Najlepszą zemstą jest ogromny sukces.", author: "Frank Sinatra" },
    { text: "Kto ma swoje 'dlaczego', przetrwa każde 'jak'.", author: "Friedrich Nietzsche" },
    { text: "Szaleństwem jest robić wciąż to samo i oczekiwać innych rezultatów.", author: "Albert Einstein" },
    { text: "Prawdziwa podróż odkrywcza nie polega na szukaniu nowych lądów, lecz na nowym spojrzeniu.", author: "Marcel Proust" },
    { text: "Bądź zmianą, którą chcesz ujrzeć w świecie.", author: "Gandhi" },
    { text: "Gwiazdy nie mogą świecić bez ciemności.", author: "D.H. Sidebottom" },
    { text: "Wszystko, co możesz sobie wyobrazić, jest realne.", author: "Pablo Picasso" },
    { text: "Siła nie bierze się z wygrywania. Twoje zmagania rozwijają Twoją siłę.", author: "Arnold Schwarzenegger" },
    { text: "Logika zaprowadzi Cię z punktu A do punktu B. Wyobraźnia zaprowadzi Cię wszędzie.", author: "Albert Einstein" },
    { text: "Działanie jest podstawowym kluczem do każdego sukcesu.", author: "Pablo Picasso" },
    { text: "Umysł jest jak spadochron. Nie działa, jeśli nie jest otwarty.", author: "Frank Zappa" },
    { text: "Nigdy nie rezygnuj z marzenia tylko dlatego, że jego realizacja wymaga czasu. Czas i tak upłynie.", author: "Earl Nightingale" },
    { text: "Tajemnica sukcesu to wytrwałość w dążeniu do celu.", author: "Benjamin Disraeli" },
    { text: "Jedynym sposobem na robienie wielkich rzeczy jest robienie tego, co się kocha.", author: "Steve Jobs" },
    { text: "Życie to to, co dzieje się, gdy jesteś zajęty robieniem innych planów.", author: "John Lennon" },
    { text: "Nie licz dni, spraw, by dni się liczyły.", author: "Muhammad Ali" },
    { text: "Ból jest nieunikniony. Cierpienie jest wyborem.", author: "Haruki Murakami" },
    { text: "Najtrudniejszą rzeczą jest decyzja o działaniu. Reszta to już tylko wytrwałość.", author: "Amelia Earhart" },
    { text: "Możesz mieć wszystko, czego zapragniesz, jeśli pozbędziesz się przekonania, że nie możesz tego mieć.", author: "Robert Anthony" },
    { text: "Jeśli przechodzisz przez piekło, nie zatrzymuj się.", author: "Winston Churchill" },
    { text: "Szczęście nie jest czymś gotowym. Pochodzi ono z twoich własnych działań.", author: "Dalajlama" },
    { text: "Nie bój się cieni. One oznaczają, że gdzieś w pobliżu pali się światło.", author: "Ruth Renkel" },
    { text: "Twoja przeszłość nie musi definiować Twojej przyszłości.", author: "Anonim" },
    { text: "Wątpliwość zabiła więcej marzeń niż porażka kiedykolwiek zdołała.", author: "Suzy Kassem" },
    { text: "Dyscyplina to wybór między tym, czego chcesz teraz, a tym, czego chcesz najbardziej.", author: "Abraham Lincoln" },
    { text: "Kreatywność to inteligencja, która dobrze się bawi.", author: "Albert Einstein" },
    { text: "Nie oceniaj każdego dnia po plonach, które zbierasz, ale po nasionach, które siejesz.", author: "Robert Louis Stevenson" },
    { text: "Przyszłość należy do tych, którzy wierzą w piękno swoich marzeń.", author: "Eleanor Roosevelt" },
    { text: "Sukces to suma niewielkich wysiłków powtarzanych dzień po dniu.", author: "Robert Collier" },
    { text: "Aby przebyć tysiąc mil, trzeba zrobić pierwszy krok.", author: "Laozi" },
    { text: "Jedyną stałą rzeczą w życiu jest zmiana.", author: "Heraklit z Efezu" },
    { text: "Żyj tak, jakbyś miał umrzeć jutro. Ucz się tak, jakbyś miał żyć wiecznie.", author: "Gandhi" },
    { text: "Cierpliwość jest gorzka, ale jej owoce są słodkie.", author: "Jean-Jacques Rousseau" },
    { text: "Nie mów ludziom o swoich planach. Pokaż im swoje wyniki.", author: "Anonim" },
    { text: "Czasem najmniejszy krok w dobrym kierunku kończy się największym krokiem w Twoim życiu.", author: "Anonim" },
    { text: "Jeśli nie potrafisz latać, biegnij. Jeśli nie potrafisz biegać, chodź. Jeśli nie potrafisz chodzić, czołgaj się. Ale bez względu na wszystko – posuwaj się naprzód.", author: "Martin Luther King Jr." },
    { text: "To, co robisz dzisiaj, może zmienić wszystkie Twoje jutra.", author: "Ralph Marston" },
    { text: "Porażka to po prostu okazja, by zacząć jeszcze raz, tym razem mądrzej.", author: "Henry Ford" },
    { text: "Wierz, że możesz, a już jesteś w połowie drogi.", author: "Theodore Roosevelt" },
    { text: "Nie porównuj swojego początku do czyjegoś środka.", author: "Jon Acuff" },
    { text: "Szczęście zależy od nas samych.", author: "Arystoteles" },
    { text: "Jeśli chcesz coś mieć, czego nigdy nie miałeś, musisz zrobić coś, czego nigdy nie robiłeś.", author: "Thomas Jefferson" },
    { text: "Im ciężej pracujesz, tym więcej masz szczęścia.", author: "Gary Player" },
    { text: "Nie bój się doskonałości. I tak jej nie osiągniesz.", author: "Salvador Dalí" }
];
