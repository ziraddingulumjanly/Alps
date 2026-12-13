/* Azerbaijani UI and geographic display labels; internal country keys stay in English. */
(() => {
  'use strict';
  const translations = {
  "Identify": "Müəyyən et",
  "Find": "Tap",
  "Explore": "Kəşf et",
  "Challenges": "Sınaqlar",
  "Badges": "Nişanlar",
  "Statistics": "Statistika",
  "Main navigation": "Əsas menyu",
  "Alps World home": "Alps World ana səhifəsi",
  "View source code on GitHub": "Mənbə koduna GitHub-da bax",
  "Switch to light mode": "İşıqlı rejimə keç",
  "Switch to dark mode": "Qaranlıq rejimə keç",
  "Challenges and achievements": "Sınaqlar və nailiyyətlər",
  "Interactive world map": "İnteraktiv dünya xəritəsi",
  "World map": "Dünya xəritəsi",
  "Learn the planet by playing": "Oynayaraq dünyanı öyrən",
  "countries, including visible markers for tiny states and islands.": "ölkə, o cümlədən kiçik dövlətlər və adalar üçün görünən işarələr.",
  "Continent colors": "Qitə rəngləri",
  "Classic map": "Klassik xəritə",
  "Reset score": "Xalı sıfırla",
  "Filter map by continent": "Xəritəni qitəyə görə süzgəcdən keçir",
  "All": "Hamısı",
  "Africa": "Afrika",
  "Asia": "Asiya",
  "Europe": "Avropa",
  "North America": "Şimali Amerika",
  "South America": "Cənubi Amerika",
  "Oceania": "Okeaniya",
  "Antarctica": "Antarktida",
  "Interactive political map of the world": "Dünyanın interaktiv siyasi xəritəsi",
  "Map controls": "Xəritə idarəetməsi",
  "Zoom in": "Yaxınlaşdır",
  "Zoom out": "Uzaqlaşdır",
  "Reset map view": "Xəritəni ilkin vəziyyətə qaytar",
  "Drag to move · Scroll to zoom · Double-click to zoom": "Sürüşdürərək hərəkət et · Siçan çarxı və ya iki kliklə yaxınlaşdır",
  "Identify mode": "Müəyyən etmə rejimi",
  "Choose a country": "Ölkə seç",
  "Click a country or tiny-country marker, then type its name.": "Xəritədə ölkəni və ya kiçik ölkə işarəsini seç, sonra adını yaz.",
  "Practice score": "Məşq xalları",
  "Correct": "Düzgün",
  "Attempts": "Cəhdlər",
  "Streak": "Ardıcıl düzgün",
  "Ready when you are": "Başlamağa hazırsan?",
  "Pick a country on the map. The answer field will appear here.": "Xəritədən bir ölkə seç. Cavab sahəsi burada görünəcək.",
  "Which country did you select?": "Hansı ölkəni seçdin?",
  "Type the country name": "Ölkənin adını yaz",
  "Press Enter": "Enter düyməsini bas",
  "Check answer": "Cavabı yoxla",
  "Choose another country": "Başqa ölkə seç",
  "Find this country": "Bu ölkəni tap",
  "Click its shape or tiny-country marker on the map.": "Xəritədə ölkənin ərazisini və ya kiçik ölkə işarəsini seç.",
  "Show continent hint": "Qitə üzrə ipucu",
  "Reveal answer": "Cavabı göstər",
  "Next country": "Növbəti ölkə",
  "Search a country": "Ölkə axtar",
  "Example: Azerbaijan": "Məsələn: Azərbaycan",
  "Show": "Göstər",
  "You can also click any country directly. Explore mode never changes your score.": "İstənilən ölkəni birbaşa seçə bilərsən. Kəşf rejimi xallarını dəyişmir.",
  "Sound on": "Səs açıq",
  "Sound off": "Səs bağlı",
  "Questions answered": "Cavablandırılmış suallar",
  "Lives": "Can",
  "Select its location on the map.": "Xəritədə yerini seç.",
  "Exit challenge": "Sınaqdan çıx",
  "Country information": "Ölkə haqqında məlumat",
  "Country": "Ölkə",
  "Continent · Region": "Qitə · Region",
  "Capital city": "Paytaxt",
  "Special arrangements and government seats are noted where useful.": "Zəruri hallarda xüsusi status və hökumətin yerləşdiyi şəhərlər qeyd olunur.",
  "Area": "Sahə",
  "Approximate total area in square kilometres.": "Kvadrat kilometrlə təxmini ümumi sahə.",
  "Best streak": "Ən uzun seriya",
  "Accuracy": "Dəqiqlik",
  "©2026 Uncle Z, A small, framework-free geography project built with HTML, CSS, JavaScript, and an embedded SVG map.": "©2026 Uncle Z, HTML, CSS, JavaScript və daxili SVG xəritəsi ilə hazırlanmış kiçik, freymvörksüz coğrafiya layihəsi.",
  "Capital and area values are static learning references; area definitions can vary slightly by source.": "Paytaxt və sahə məlumatları öyrənmək üçün sabit istinad məlumatlarıdır; sahə göstəriciləri mənbəyə görə bir qədər fərqlənə bilər.",
  "A polished interactive world-map game for learning countries, capitals, and area.": "Ölkələri, paytaxtları və sahələri öyrənmək üçün interaktiv dünya xəritəsi oyunu.",
  "Identify countries, find them on the map, and learn their capitals and area.": "Ölkələri müəyyən et, xəritədə tap, paytaxtlarını və sahələrini öyrən.",
  "Map context only": "Yalnız coğrafi məlumat üçün",
  "{0} is visible for geographic context but is not part of the 197-country quiz.": "{0} xəritədə coğrafi məlumat üçün göstərilir, lakin 197 ölkəlik oyuna daxil deyil.",
  "Correct answer": "Düzgün cavab",
  "Exactly right. Review the country facts below before moving on.": "Tamamilə doğrudur. Davam etməzdən əvvəl aşağıdakı ölkə məlumatlarına bax.",
  "You entered “{0}”. Use the highlighted location and facts below to remember it.": "“{0}” yazdın. Yadda saxlamaq üçün xəritədə işarələnmiş yerə və aşağıdakı məlumatlara bax.",
  "Correct. This is {0}. Review its facts, then continue.": "Doğrudur! Bu ölkə {0}. Məlumatlarına bax və davam et.",
  "That was {0}. Keep looking for {1}.": "Bu, {0} idi. {1} ölkəsini axtarmağa davam et.",
  "{0} is in {1}. Its location will pulse briefly.": "{0} — {1} qitəsindədir. Xəritədə yeri qısa müddət yanıb-sönəcək.",
  "this region of the world": "bu region",
  "{0} is highlighted. Review the facts, then continue.": "{0} xəritədə işarələndi. Məlumatlara bax və davam et.",
  "No matching country was found.": "Uyğun ölkə tapılmadı.",
  "Location information unavailable": "Yer haqqında məlumat yoxdur",
  "Not available": "Məlumat yoxdur",
  "Country challenge": "Ölkə sınağı",
  "Find the country": "Ölkəni tap",
  "Choose the correct location. No hints during a challenge.": "Düzgün yeri seç. Sınaq zamanı ipucu verilmir.",
  "Find mode": "Tapma rejimi",
  "Locate the target": "Hədəf ölkəni tap",
  "Read the country name, then select its location on the map.": "Ölkənin adını oxu, sonra xəritədə yerini seç.",
  "Targets are currently limited to {0}.": "Hazırda yalnız {0} üzrə ölkələr seçilir.",
  "Explore mode": "Kəşf rejimi",
  "Learn freely": "Sərbəst öyrən",
  "Click or search to reveal the capital, area, and region.": "Paytaxtı, sahəni və regionu görmək üçün ölkəni seç və ya axtar.",
  "Explorer": "Kəşfiyyatçı",
  "Adventurer": "Macəraçı",
  "Geographer": "Coğrafiyaçı",
  "World Master": "Dünya ustası",
  "Beginner": "Başlanğıc",
  "Intermediate": "Orta",
  "Advanced": "İrəli səviyyə",
  "Expert": "Ekspert",
  "Complete the {0}-country challenge.": "{0} ölkəlik sınağı tamamla.",
  "On Fire": "Alov kimi",
  "Get 10 correct in a row in one challenge.": "Bir sınaqda ardıcıl 10 düzgün cavab ver.",
  "Perfectionist": "Mükəmməllik ustası",
  "Finish a challenge without mistakes.": "Sınağı səhvsiz tamamla.",
  "Continental Master": "Qitə ustası",
  "Answer every country in any continent correctly at least once.": "İstənilən bir qitənin bütün ölkələrinə ən azı bir dəfə düzgün cavab ver.",
  "Speed Geographer": "Sürətli coğrafiyaçı",
  "Complete 20 countries within 60 seconds.": "60 saniyə ərzində 20 ölkəlik sınağı tamamla.",
  "Country challenges": "Ölkə sınaqları",
  "Find randomly selected countries. Three mistakes end a challenge. Complete each level to earn its badge.": "Təsadüfi seçilən ölkələri tap. Üç səhv sınağı bitirir. Hər səviyyəni tamamlayaraq nişan qazan.",
  "{0} countries": "{0} ölkə",
  "Badge earned · Play again anytime": "Nişan qazanılıb · Yenidən oynaya bilərsən",
  "Complete the challenge to unlock this badge.": "Bu nişanı qazanmaq üçün sınağı tamamla.",
  "Play again": "Yenidən oyna",
  "Start challenge": "Sınağa başla",
  "Review mistakes": "Səhvləri təkrarla",
  "{0} countries to review. No lives limit.": "Təkrar üçün {0} ölkə. Can məhdudiyyəti yoxdur.",
  "Review now": "İndi təkrarla",
  "Your badges": "Nişanların",
  "{0} / {1} achievements earned.": "{0} / {1} nailiyyət qazanılıb.",
  "Unlocked": "Qazanılıb",
  "Locked": "Bağlıdır",
  "Countries answered correctly": "Düzgün tapılan ölkələr",
  "Accuracy (new sessions)": "Dəqiqlik (yeni sessiyalar)",
  "Longest streak": "Ən uzun seriya",
  "Badges earned": "Qazanılmış nişanlar",
  "Challenges completed": "Tamamlanmış sınaqlar",
  "Countries to review": "Təkrar ediləcək ölkələr",
  "Your statistics": "Statistikan",
  "Progress is saved on this browser. Country-level tracking starts with this version.": "İrəliləyiş bu brauzerdə saxlanılır. Ölkələr üzrə statistika bu versiyadan başlayır.",
  "Continent progress": "Qitələr üzrə irəliləyiş",
  "{0} progress": "{0} üzrə irəliləyiş",
  "Personal bests": "Şəxsi rekordlar",
  "{0} / {1} correct": "{0} / {1} düzgün",
  "{0} best completion": "ən yaxşı vaxt: {0}",
  "Not played yet": "Hələ oynanılmayıb",
  "Review countries you missed. No lives limit.": "Səhv tapdığın ölkələri təkrarla. Can məhdudiyyəti yoxdur.",
  "Find each country on the map. Three mistakes end the challenge.": "Hər ölkəni xəritədə tap. Üç səhv sınağı bitirir.",
  "Unlimited lives": "Limitsiz can",
  "{0} lives left": "{0} can qalıb",
  "{0} life left": "{0} can qalıb",
  "Correct! This is {0}.": "Doğrudur! Bu, {0} ölkəsidir.",
  "That was {0}. {1} is highlighted. {2}": "Bu, {0} idi. {1} xəritədə işarələndi. {2}",
  "Keep practicing.": "Məşqə davam et.",
  "See results": "Nəticələrə bax",
  "Review complete": "Təkrar tamamlandı",
  "Challenge completed!": "Sınaq tamamlandı!",
  "Challenge ended": "Sınaq bitdi",
  "{0} · {1} / {2} countries answered": "{0} · {1} / {2} ölkə cavablandırılıb",
  "Time": "Vaxt",
  "New badges unlocked": "Yeni nişanlar qazanıldı",
  "Countries to remember": "Yadda saxlanılacaq ölkələr",
  "Try again": "Yenidən cəhd et",
  "All challenges": "Bütün sınaqlar",
  "Leave this challenge? The attempt will end, but answers and earned badges are saved.": "Sınaqdan çıxmaq istəyirsən? Cəhd bitəcək, lakin cavablar və qazanılmış nişanlar saxlanılacaq.",
  "Change language to Azerbaijani": "Azərbaycan dilinə keç",
  "Change language to English": "İngilis dilinə keç",
  "Language can be changed after the challenge.": "Dili sınaq bitdikdən sonra dəyişə bilərsən.",
  "Australia and New Zealand": "Avstraliya və Yeni Zelandiya",
  "Caribbean": "Karib hövzəsi",
  "Central America": "Mərkəzi Amerika",
  "Central Asia": "Mərkəzi Asiya",
  "Eastern Africa": "Şərqi Afrika",
  "Eastern Asia": "Şərqi Asiya",
  "Eastern Europe": "Şərqi Avropa",
  "Melanesia": "Melaneziya",
  "Micronesia": "Mikroneziya",
  "Middle Africa": "Mərkəzi Afrika",
  "Northern Africa": "Şimali Afrika",
  "Northern America": "Şimali Amerika",
  "Northern Europe": "Şimali Avropa",
  "Polynesia": "Polineziya",
  "South-Eastern Asia": "Cənub-Şərqi Asiya",
  "Southern Africa": "Cənubi Afrika",
  "Southern Asia": "Cənubi Asiya",
  "Southern Europe": "Cənubi Avropa",
  "Western Africa": "Qərbi Afrika",
  "Western Asia": "Qərbi Asiya",
  "Western Europe": "Qərbi Avropa"
};
  const countries = {
  "Fiji": {
    "name": "Fici",
    "capital": "Suva",
    "aliases": []
  },
  "Tanzania": {
    "name": "Tanzaniya",
    "capital": "Dodoma",
    "aliases": []
  },
  "Western Sahara": {
    "name": "Qərbi Saxara",
    "capital": null,
    "aliases": []
  },
  "Canada": {
    "name": "Kanada",
    "capital": "Ottava",
    "aliases": []
  },
  "United States": {
    "name": "Amerika Birləşmiş Ştatları",
    "capital": "Vaşinqton (Kolumbiya dairəsi)",
    "aliases": [
      "ABŞ",
      "Amerika"
    ]
  },
  "Kazakhstan": {
    "name": "Qazaxıstan",
    "capital": "Astana",
    "aliases": []
  },
  "Uzbekistan": {
    "name": "Özbəkistan",
    "capital": "Daşkənd",
    "aliases": []
  },
  "Papua New Guinea": {
    "name": "Papua-Yeni Qvineya",
    "capital": "Port-Morsbi",
    "aliases": []
  },
  "Indonesia": {
    "name": "İndoneziya",
    "capital": "Cakarta (hazırkı); Nusantara gələcək paytaxt kimi planlaşdırılıb",
    "aliases": []
  },
  "Argentina": {
    "name": "Argentina",
    "capital": "Buenos-Ayres",
    "aliases": []
  },
  "Chile": {
    "name": "Çili",
    "capital": "Santyaqo",
    "aliases": []
  },
  "Democratic Republic of the Congo": {
    "name": "Konqo Demokratik Respublikası",
    "capital": "Kinşasa",
    "aliases": [
      "Konqo Kinşasa",
      "KDR"
    ]
  },
  "Somalia": {
    "name": "Somali",
    "capital": "Moqadişo",
    "aliases": []
  },
  "Kenya": {
    "name": "Keniya",
    "capital": "Nayrobi",
    "aliases": []
  },
  "Sudan": {
    "name": "Sudan",
    "capital": "Xartum",
    "aliases": []
  },
  "Chad": {
    "name": "Çad",
    "capital": "Ncamena",
    "aliases": []
  },
  "Haiti": {
    "name": "Haiti",
    "capital": "Port-o-Prens",
    "aliases": []
  },
  "Dominican Republic": {
    "name": "Dominikan Respublikası",
    "capital": "Santo-Dominqo",
    "aliases": []
  },
  "Russia": {
    "name": "Rusiya",
    "capital": "Moskva",
    "aliases": []
  },
  "Bahamas": {
    "name": "Baham adaları",
    "capital": "Nassau",
    "aliases": []
  },
  "Falkland Islands": {
    "name": "Folklend adaları",
    "capital": null,
    "aliases": []
  },
  "Norway": {
    "name": "Norveç",
    "capital": "Oslo",
    "aliases": []
  },
  "Greenland": {
    "name": "Qrenlandiya",
    "capital": null,
    "aliases": []
  },
  "French Southern Territories": {
    "name": "Fransanın Cənub Əraziləri",
    "capital": null,
    "aliases": []
  },
  "Timor-Leste": {
    "name": "Şərqi Timor",
    "capital": "Dili",
    "aliases": [
      "Timor-Leste",
      "Şərqi Timor"
    ]
  },
  "South Africa": {
    "name": "Cənubi Afrika Respublikası",
    "capital": "Pretoriya (icra), Keyptaun (qanunvericilik) və Blumfonteyn (məhkəmə)",
    "aliases": [
      "Cənubi Afrika"
    ]
  },
  "Lesotho": {
    "name": "Lesoto",
    "capital": "Maseru",
    "aliases": []
  },
  "Mexico": {
    "name": "Meksika",
    "capital": "Mexiko",
    "aliases": []
  },
  "Uruguay": {
    "name": "Uruqvay",
    "capital": "Montevideo",
    "aliases": []
  },
  "Brazil": {
    "name": "Braziliya",
    "capital": "Brazilia",
    "aliases": []
  },
  "Bolivia": {
    "name": "Boliviya",
    "capital": "Sukre (konstitusiya üzrə); La-Pas hökumətin yerləşdiyi şəhərdir",
    "aliases": []
  },
  "Peru": {
    "name": "Peru",
    "capital": "Lima",
    "aliases": []
  },
  "Colombia": {
    "name": "Kolumbiya",
    "capital": "Boqota",
    "aliases": []
  },
  "Panama": {
    "name": "Panama",
    "capital": "Panama",
    "aliases": []
  },
  "Costa Rica": {
    "name": "Kosta Rika",
    "capital": "San-Xose",
    "aliases": []
  },
  "Nicaragua": {
    "name": "Nikaraqua",
    "capital": "Manaqua",
    "aliases": []
  },
  "Honduras": {
    "name": "Honduras",
    "capital": "Tequsiqalpa",
    "aliases": []
  },
  "El Salvador": {
    "name": "Salvador",
    "capital": "San-Salvador",
    "aliases": []
  },
  "Guatemala": {
    "name": "Qvatemala",
    "capital": "Qvatemala",
    "aliases": []
  },
  "Belize": {
    "name": "Beliz",
    "capital": "Belmopan",
    "aliases": []
  },
  "Venezuela": {
    "name": "Venesuela",
    "capital": "Karakas",
    "aliases": []
  },
  "Guyana": {
    "name": "Qayana",
    "capital": "Corctaun",
    "aliases": []
  },
  "Suriname": {
    "name": "Surinam",
    "capital": "Paramaribo",
    "aliases": []
  },
  "France": {
    "name": "Fransa",
    "capital": "Paris",
    "aliases": []
  },
  "Ecuador": {
    "name": "Ekvador",
    "capital": "Kito",
    "aliases": []
  },
  "Puerto Rico": {
    "name": "Puerto Riko",
    "capital": null,
    "aliases": []
  },
  "Jamaica": {
    "name": "Yamayka",
    "capital": "Kinqston",
    "aliases": []
  },
  "Cuba": {
    "name": "Kuba",
    "capital": "Havana",
    "aliases": []
  },
  "Zimbabwe": {
    "name": "Zimbabve",
    "capital": "Harare",
    "aliases": []
  },
  "Botswana": {
    "name": "Botsvana",
    "capital": "Qaborone",
    "aliases": []
  },
  "Namibia": {
    "name": "Namibiya",
    "capital": "Vindhuk",
    "aliases": []
  },
  "Senegal": {
    "name": "Seneqal",
    "capital": "Dakar",
    "aliases": []
  },
  "Mali": {
    "name": "Mali",
    "capital": "Bamako",
    "aliases": []
  },
  "Mauritania": {
    "name": "Mavritaniya",
    "capital": "Nuakşot",
    "aliases": []
  },
  "Benin": {
    "name": "Benin",
    "capital": "Porto-Novo (rəsmi); Kotonu hökumətin yerləşdiyi şəhərdir",
    "aliases": []
  },
  "Niger": {
    "name": "Niger",
    "capital": "Niamey",
    "aliases": []
  },
  "Nigeria": {
    "name": "Nigeriya",
    "capital": "Abuca",
    "aliases": []
  },
  "Cameroon": {
    "name": "Kamerun",
    "capital": "Yaunde",
    "aliases": []
  },
  "Togo": {
    "name": "Toqo",
    "capital": "Lome",
    "aliases": []
  },
  "Ghana": {
    "name": "Qana",
    "capital": "Akkra",
    "aliases": []
  },
  "Côte d'Ivoire": {
    "name": "Kot-d’İvuar",
    "capital": "Yamusukro (rəsmi); Abican əsas hökumət və iqtisadi mərkəzdir",
    "aliases": [
      "Fil Dişi Sahili",
      "Kotdivuar",
      "Kot d İvuar"
    ]
  },
  "Guinea": {
    "name": "Qvineya",
    "capital": "Konakri",
    "aliases": []
  },
  "Guinea-Bissau": {
    "name": "Qvineya-Bisau",
    "capital": "Bisau",
    "aliases": []
  },
  "Liberia": {
    "name": "Liberiya",
    "capital": "Monroviya",
    "aliases": []
  },
  "Sierra Leone": {
    "name": "Syerra-Leone",
    "capital": "Fritaun",
    "aliases": []
  },
  "Burkina Faso": {
    "name": "Burkina Faso",
    "capital": "Uaqaduqu",
    "aliases": []
  },
  "Central African Republic": {
    "name": "Mərkəzi Afrika Respublikası",
    "capital": "Banqi",
    "aliases": []
  },
  "Republic of the Congo": {
    "name": "Konqo Respublikası",
    "capital": "Brazzavil",
    "aliases": [
      "Konqo Brazzavil"
    ]
  },
  "Gabon": {
    "name": "Qabon",
    "capital": "Librevil",
    "aliases": []
  },
  "Equatorial Guinea": {
    "name": "Ekvatorial Qvineya",
    "capital": "Malabo",
    "aliases": []
  },
  "Zambia": {
    "name": "Zambiya",
    "capital": "Lusaka",
    "aliases": []
  },
  "Malawi": {
    "name": "Malavi",
    "capital": "Lilonqve",
    "aliases": []
  },
  "Mozambique": {
    "name": "Mozambik",
    "capital": "Maputu",
    "aliases": []
  },
  "Eswatini": {
    "name": "Esvatini",
    "capital": "Mbabane (inzibati); Lobamba (kral iqamətgahı və qanunvericilik)",
    "aliases": [
      "Svazilend"
    ]
  },
  "Angola": {
    "name": "Anqola",
    "capital": "Luanda",
    "aliases": []
  },
  "Burundi": {
    "name": "Burundi",
    "capital": "Giteqa",
    "aliases": []
  },
  "Israel": {
    "name": "İsrail",
    "capital": "Qüds",
    "aliases": []
  },
  "Lebanon": {
    "name": "Livan",
    "capital": "Beyrut",
    "aliases": []
  },
  "Madagascar": {
    "name": "Madaqaskar",
    "capital": "Antananarivu",
    "aliases": []
  },
  "Palestine": {
    "name": "Fələstin",
    "capital": "Şərqi Qüds (iddia edilən); Ramallah inzibati mərkəzdir",
    "aliases": []
  },
  "Gambia": {
    "name": "Qambiya",
    "capital": "Bancul",
    "aliases": []
  },
  "Tunisia": {
    "name": "Tunis",
    "capital": "Tunis",
    "aliases": []
  },
  "Algeria": {
    "name": "Əlcəzair",
    "capital": "Əlcəzair",
    "aliases": []
  },
  "Jordan": {
    "name": "İordaniya",
    "capital": "Əmman",
    "aliases": []
  },
  "United Arab Emirates": {
    "name": "Birləşmiş Ərəb Əmirlikləri",
    "capital": "Əbu-Dabi",
    "aliases": []
  },
  "Qatar": {
    "name": "Qətər",
    "capital": "Doha",
    "aliases": []
  },
  "Kuwait": {
    "name": "Küveyt",
    "capital": "Küveyt",
    "aliases": []
  },
  "Iraq": {
    "name": "İraq",
    "capital": "Bağdad",
    "aliases": []
  },
  "Oman": {
    "name": "Oman",
    "capital": "Maskat",
    "aliases": []
  },
  "Vanuatu": {
    "name": "Vanuatu",
    "capital": "Port-Vila",
    "aliases": []
  },
  "Cambodia": {
    "name": "Kamboca",
    "capital": "Pnompen",
    "aliases": []
  },
  "Thailand": {
    "name": "Tailand",
    "capital": "Banqkok",
    "aliases": []
  },
  "Laos": {
    "name": "Laos",
    "capital": "Vyentyan",
    "aliases": []
  },
  "Myanmar": {
    "name": "Myanma",
    "capital": "Neypyido",
    "aliases": [
      "Birma"
    ]
  },
  "Vietnam": {
    "name": "Vyetnam",
    "capital": "Hanoy",
    "aliases": []
  },
  "North Korea": {
    "name": "Şimali Koreya",
    "capital": "Pxenyan",
    "aliases": []
  },
  "South Korea": {
    "name": "Cənubi Koreya",
    "capital": "Seul",
    "aliases": []
  },
  "Mongolia": {
    "name": "Monqolustan",
    "capital": "Ulan-Bator",
    "aliases": []
  },
  "India": {
    "name": "Hindistan",
    "capital": "Yeni Dehli",
    "aliases": []
  },
  "Bangladesh": {
    "name": "Banqladeş",
    "capital": "Dəkkə",
    "aliases": []
  },
  "Bhutan": {
    "name": "Butan",
    "capital": "Timpu",
    "aliases": []
  },
  "Nepal": {
    "name": "Nepal",
    "capital": "Katmandu",
    "aliases": []
  },
  "Pakistan": {
    "name": "Pakistan",
    "capital": "İslamabad",
    "aliases": []
  },
  "Afghanistan": {
    "name": "Əfqanıstan",
    "capital": "Kabil",
    "aliases": []
  },
  "Tajikistan": {
    "name": "Tacikistan",
    "capital": "Düşənbə",
    "aliases": []
  },
  "Kyrgyzstan": {
    "name": "Qırğızıstan",
    "capital": "Bişkek",
    "aliases": []
  },
  "Turkmenistan": {
    "name": "Türkmənistan",
    "capital": "Aşqabad",
    "aliases": []
  },
  "Iran": {
    "name": "İran",
    "capital": "Tehran",
    "aliases": []
  },
  "Syria": {
    "name": "Suriya",
    "capital": "Dəməşq",
    "aliases": []
  },
  "Armenia": {
    "name": "Ermənistan",
    "capital": "İrəvan",
    "aliases": []
  },
  "Sweden": {
    "name": "İsveç",
    "capital": "Stokholm",
    "aliases": []
  },
  "Belarus": {
    "name": "Belarus",
    "capital": "Minsk",
    "aliases": []
  },
  "Ukraine": {
    "name": "Ukrayna",
    "capital": "Kiyev",
    "aliases": []
  },
  "Poland": {
    "name": "Polşa",
    "capital": "Varşava",
    "aliases": []
  },
  "Austria": {
    "name": "Avstriya",
    "capital": "Vyana",
    "aliases": []
  },
  "Hungary": {
    "name": "Macarıstan",
    "capital": "Budapeşt",
    "aliases": []
  },
  "Moldova": {
    "name": "Moldova",
    "capital": "Kişinyov",
    "aliases": []
  },
  "Romania": {
    "name": "Rumıniya",
    "capital": "Buxarest",
    "aliases": []
  },
  "Lithuania": {
    "name": "Litva",
    "capital": "Vilnüs",
    "aliases": []
  },
  "Latvia": {
    "name": "Latviya",
    "capital": "Riqa",
    "aliases": []
  },
  "Estonia": {
    "name": "Estoniya",
    "capital": "Tallin",
    "aliases": []
  },
  "Germany": {
    "name": "Almaniya",
    "capital": "Berlin",
    "aliases": []
  },
  "Bulgaria": {
    "name": "Bolqarıstan",
    "capital": "Sofiya",
    "aliases": []
  },
  "Greece": {
    "name": "Yunanıstan",
    "capital": "Afina",
    "aliases": []
  },
  "Türkiye": {
    "name": "Türkiyə",
    "capital": "Ankara",
    "aliases": [
      "Türkiyə"
    ]
  },
  "Albania": {
    "name": "Albaniya",
    "capital": "Tirana",
    "aliases": []
  },
  "Croatia": {
    "name": "Xorvatiya",
    "capital": "Zaqreb",
    "aliases": []
  },
  "Switzerland": {
    "name": "İsveçrə",
    "capital": "Bern",
    "aliases": []
  },
  "Luxembourg": {
    "name": "Lüksemburq",
    "capital": "Lüksemburq",
    "aliases": []
  },
  "Belgium": {
    "name": "Belçika",
    "capital": "Brüssel",
    "aliases": []
  },
  "Netherlands": {
    "name": "Niderland",
    "capital": "Amsterdam (konstitusiya üzrə); Haaqa hökumətin yerləşdiyi şəhərdir",
    "aliases": [
      "Hollandiya"
    ]
  },
  "Portugal": {
    "name": "Portuqaliya",
    "capital": "Lissabon",
    "aliases": []
  },
  "Spain": {
    "name": "İspaniya",
    "capital": "Madrid",
    "aliases": []
  },
  "Ireland": {
    "name": "İrlandiya",
    "capital": "Dublin",
    "aliases": []
  },
  "New Caledonia": {
    "name": "Yeni Kaledoniya",
    "capital": null,
    "aliases": []
  },
  "Solomon Islands": {
    "name": "Solomon adaları",
    "capital": "Honiara",
    "aliases": []
  },
  "New Zealand": {
    "name": "Yeni Zelandiya",
    "capital": "Vellinqton",
    "aliases": []
  },
  "Australia": {
    "name": "Avstraliya",
    "capital": "Kanberra",
    "aliases": []
  },
  "Sri Lanka": {
    "name": "Şri-Lanka",
    "capital": "Şri Cayavardenepura Kotte",
    "aliases": []
  },
  "China": {
    "name": "Çin",
    "capital": "Pekin",
    "aliases": []
  },
  "Taiwan": {
    "name": "Tayvan",
    "capital": "Taybey",
    "aliases": []
  },
  "Italy": {
    "name": "İtaliya",
    "capital": "Roma",
    "aliases": []
  },
  "Denmark": {
    "name": "Danimarka",
    "capital": "Kopenhagen",
    "aliases": []
  },
  "United Kingdom": {
    "name": "Birləşmiş Krallıq",
    "capital": "London",
    "aliases": [
      "Böyük Britaniya",
      "Britaniya"
    ]
  },
  "Iceland": {
    "name": "İslandiya",
    "capital": "Reykyavik",
    "aliases": []
  },
  "Azerbaijan": {
    "name": "Azərbaycan",
    "capital": "Bakı",
    "aliases": []
  },
  "Georgia": {
    "name": "Gürcüstan",
    "capital": "Tbilisi",
    "aliases": []
  },
  "Philippines": {
    "name": "Filippin",
    "capital": "Manila",
    "aliases": []
  },
  "Malaysia": {
    "name": "Malayziya",
    "capital": "Kuala-Lumpur; Putracaya federal inzibati mərkəzdir",
    "aliases": []
  },
  "Brunei": {
    "name": "Bruney",
    "capital": "Bandar-Seri-Beqavan",
    "aliases": []
  },
  "Slovenia": {
    "name": "Sloveniya",
    "capital": "Lyublyana",
    "aliases": []
  },
  "Finland": {
    "name": "Finlandiya",
    "capital": "Helsinki",
    "aliases": []
  },
  "Slovakia": {
    "name": "Slovakiya",
    "capital": "Bratislava",
    "aliases": []
  },
  "Czechia": {
    "name": "Çexiya",
    "capital": "Praqa",
    "aliases": [
      "Çex Respublikası"
    ]
  },
  "Eritrea": {
    "name": "Eritreya",
    "capital": "Əsməra",
    "aliases": []
  },
  "Japan": {
    "name": "Yaponiya",
    "capital": "Tokio",
    "aliases": []
  },
  "Paraguay": {
    "name": "Paraqvay",
    "capital": "Asunsion",
    "aliases": []
  },
  "Yemen": {
    "name": "Yəmən",
    "capital": "Səna (konstitusiya üzrə); Ədən hökumətin müvəqqəti yerləşdiyi şəhərdir",
    "aliases": []
  },
  "Saudi Arabia": {
    "name": "Səudiyyə Ərəbistanı",
    "capital": "Ər-Riyad",
    "aliases": []
  },
  "Antarctica": {
    "name": "Antarktika",
    "capital": null,
    "aliases": []
  },
  "Northern Cyprus": {
    "name": "Şimali Kipr",
    "capital": null,
    "aliases": []
  },
  "Cyprus": {
    "name": "Kipr",
    "capital": "Nikosiya",
    "aliases": []
  },
  "Morocco": {
    "name": "Mərakeş",
    "capital": "Rabat",
    "aliases": []
  },
  "Egypt": {
    "name": "Misir",
    "capital": "Qahirə",
    "aliases": []
  },
  "Libya": {
    "name": "Liviya",
    "capital": "Tripoli",
    "aliases": []
  },
  "Ethiopia": {
    "name": "Efiopiya",
    "capital": "Əddis-Əbəbə",
    "aliases": []
  },
  "Djibouti": {
    "name": "Cibuti",
    "capital": "Cibuti",
    "aliases": []
  },
  "Somaliland": {
    "name": "Somalilend",
    "capital": null,
    "aliases": []
  },
  "Uganda": {
    "name": "Uqanda",
    "capital": "Kampala",
    "aliases": []
  },
  "Rwanda": {
    "name": "Ruanda",
    "capital": "Kiqali",
    "aliases": []
  },
  "Bosnia and Herzegovina": {
    "name": "Bosniya və Herseqovina",
    "capital": "Sarayevo",
    "aliases": []
  },
  "North Macedonia": {
    "name": "Şimali Makedoniya",
    "capital": "Skopye",
    "aliases": []
  },
  "Serbia": {
    "name": "Serbiya",
    "capital": "Belqrad",
    "aliases": []
  },
  "Montenegro": {
    "name": "Monteneqro",
    "capital": "Podqoritsa",
    "aliases": []
  },
  "Kosovo": {
    "name": "Kosovo",
    "capital": "Priştina",
    "aliases": []
  },
  "Trinidad and Tobago": {
    "name": "Trinidad və Tobaqo",
    "capital": "Port-of-Speyn",
    "aliases": []
  },
  "South Sudan": {
    "name": "Cənubi Sudan",
    "capital": "Cuba",
    "aliases": []
  },
  "Andorra": {
    "name": "Andorra",
    "capital": "Andorra-la-Velya",
    "aliases": []
  },
  "Antigua and Barbuda": {
    "name": "Antiqua və Barbuda",
    "capital": "Sent-Cons",
    "aliases": []
  },
  "Bahrain": {
    "name": "Bəhreyn",
    "capital": "Manama",
    "aliases": []
  },
  "Barbados": {
    "name": "Barbados",
    "capital": "Brictaun",
    "aliases": []
  },
  "Cabo Verde": {
    "name": "Kabo-Verde",
    "capital": "Praya",
    "aliases": [
      "Kabo Verde",
      "Yaşıl Burun adaları"
    ]
  },
  "Comoros": {
    "name": "Komor adaları",
    "capital": "Moroni",
    "aliases": []
  },
  "Dominica": {
    "name": "Dominika",
    "capital": "Rozo",
    "aliases": []
  },
  "Grenada": {
    "name": "Qrenada",
    "capital": "Sent-Corces",
    "aliases": []
  },
  "Kiribati": {
    "name": "Kiribati",
    "capital": "Cənubi Tarava",
    "aliases": []
  },
  "Liechtenstein": {
    "name": "Lixtenşteyn",
    "capital": "Vaduts",
    "aliases": []
  },
  "Maldives": {
    "name": "Maldiv adaları",
    "capital": "Male",
    "aliases": []
  },
  "Malta": {
    "name": "Malta",
    "capital": "Valletta",
    "aliases": []
  },
  "Marshall Islands": {
    "name": "Marşal adaları",
    "capital": "Macuro",
    "aliases": []
  },
  "Mauritius": {
    "name": "Mavriki",
    "capital": "Port-Lui",
    "aliases": []
  },
  "Micronesia": {
    "name": "Mikroneziya",
    "capital": "Palikir",
    "aliases": []
  },
  "Monaco": {
    "name": "Monako",
    "capital": "Monako",
    "aliases": []
  },
  "Nauru": {
    "name": "Nauru",
    "capital": "Rəsmi paytaxtı yoxdur; hökumət idarələri Yaren rayonundadır",
    "aliases": []
  },
  "Palau": {
    "name": "Palau",
    "capital": "Ngerulmud",
    "aliases": []
  },
  "Saint Kitts and Nevis": {
    "name": "Sent-Kits və Nevis",
    "capital": "Baster",
    "aliases": []
  },
  "Saint Lucia": {
    "name": "Sent-Lusiya",
    "capital": "Kastri",
    "aliases": []
  },
  "Saint Vincent and the Grenadines": {
    "name": "Sent-Vinsent və Qrenadinlər",
    "capital": "Kinqstaun",
    "aliases": []
  },
  "Samoa": {
    "name": "Samoa",
    "capital": "Apia",
    "aliases": []
  },
  "San Marino": {
    "name": "San-Marino",
    "capital": "San-Marino şəhəri",
    "aliases": []
  },
  "São Tomé and Príncipe": {
    "name": "San-Tome və Prinsipi",
    "capital": "San-Tome",
    "aliases": []
  },
  "Seychelles": {
    "name": "Seyşel adaları",
    "capital": "Viktoriya",
    "aliases": []
  },
  "Singapore": {
    "name": "Sinqapur",
    "capital": "Sinqapur",
    "aliases": []
  },
  "Tonga": {
    "name": "Tonqa",
    "capital": "Nukualofa",
    "aliases": []
  },
  "Tuvalu": {
    "name": "Tuvalu",
    "capital": "Funafuti",
    "aliases": []
  },
  "Vatican City": {
    "name": "Vatikan",
    "capital": "Vatikan",
    "aliases": [
      "Vatikan şəhəri"
    ]
  }
};
  const key = 'alps-world-language';
  let language = 'en';
  try { if (localStorage.getItem(key) === 'az') language = 'az'; } catch { /* optional storage */ }
  const requestedLanguage = new URLSearchParams(location.search).get('lang');
  if (requestedLanguage === 'az' || requestedLanguage === 'en') language = requestedLanguage;
  document.documentElement.lang = language;
  function t(text, ...values) {
    const pattern = language === 'az' ? (translations[text] ?? text) : text;
    return pattern.replace(/\{(\d+)\}/g, (match, i) => String(values[Number(i)] ?? match));
  }
  const name = value => language === 'az' ? countries[value]?.name ?? value : value;
  const capital = (value, fallback) => language === 'az' ? countries[value]?.capital ?? fallback : fallback;
  const aliases = value => countries[value] ? [countries[value].name, ...countries[value].aliases] : [];
  function translateTree(root) {
    if (language !== 'az') return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement?.closest('script, style, svg')) continue;
      const text = node.nodeValue.trim();
      if (text) node.nodeValue = node.nodeValue.replace(text, t(text));
    }
    root.querySelectorAll('[aria-label], [title], [placeholder], meta[name="description"], meta[property="og:description"]').forEach(el => {
      for (const attr of ['aria-label', 'title', 'placeholder', 'content']) {
        if (el.hasAttribute(attr)) el.setAttribute(attr, t(el.getAttribute(attr)));
      }
    });
  }
  function switchLanguage(mode) {
    const next = language === 'az' ? 'en' : 'az';
    try { sessionStorage.setItem('alps-language-return-mode', mode); } catch { /* optional storage */ }
    try {
      localStorage.setItem(key, next);
    } catch {
      const url = new URL(location.href);
      url.searchParams.set('lang', next);
      location.href = url.href;
      return;
    }
    if (requestedLanguage === 'az' || requestedLanguage === 'en') {
      const url = new URL(location.href);
      url.searchParams.set('lang', next);
      location.href = url.href;
    } else location.reload();
  }
  function returnMode() {
    try {
      const mode = sessionStorage.getItem('alps-language-return-mode');
      sessionStorage.removeItem('alps-language-return-mode');
      return ['identify','find','explore','challenges','badges','statistics'].includes(mode) ? mode : 'identify';
    } catch { return 'identify'; }
  }
  window.AlpsLanguage = { language, t, name, capital, aliases, translateTree, switchLanguage, returnMode };
})();
