const LESSONS = [
  {
    "id": 1,
    "module": "Moduł 1: Fundamenty komputerów i systemów",
    "title": "Jak naprawdę działa komputer — CPU, RAM, pamięć masowa, stos i sterta",
    "summary": "Co dzieje się ze sprzętem i pamięcią podczas uruchamiania programu oraz dlaczego błędy w pamięci to klasyka luk bezpieczeństwa.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Sprzęt: CPU, RAM i dysk (pamięć masowa)",
        "paragraphs": [
          "Komputer wykonuje instrukcje zapisane w postaci binarnej. Dyski (SSD/NVMe) przechowują dane trwale — nawet po odcięciu zasilania — ale są znacznie wolniejsze od pamięci operacyjnej RAM.",
          "Procesor (CPU) pobiera instrukcje z RAM-u, dekoduje je i wykonuje w rejestrach (np. licznik programu RIP/PC wskazuje następną instrukcję). Żeby przyspieszyć dostęp, CPU używa wielopoziomowej pamięci podręcznej cache (L1, L2, L3)."
        ],
        "bullets": [
          "<strong>Dysk / SSD:</strong> trwały magazyn systemów, programów i plików.",
          "<strong>RAM:</strong> szybka pamięć robocza na aktywny kod i dane procesów.",
          "<strong>Rejestry i Cache CPU:</strong> błyskawiczne komórki bezpośrednio w procesorze."
        ]
      },
      {
        "heading": "2. Przestrzeń adresowa procesu: kod, dane, sterta i stos",
        "paragraphs": [
          "Każdy uruchomiony program dostaje od systemu operacyjnego własną wirtualną przestrzeń adresową. Dzięki temu jeden proces nie widzi bezpośrednio pamięci innego procesu, co stanowi podstawową izolację w systemie.",
          "W tej pamięci znajdują się m.in. sekcja kodu (.text), dane zainicjalizowane i niezainicjalizowane (.data, .bss), sterta (heap) oraz stos (stack)."
        ],
        "bullets": [
          "<strong>Stos (Stack):</strong> przechowuje ramki wywołań funkcji, argumenty, zmienne lokalne i adres powrotu (return address) — rośnie zazwyczaj w dół adresacji.",
          "<strong>Sterta (Heap):</strong> dynamicznie przydzielana pamięć (np. malloc, new) na obiekty i struktury o zmiennym rozmiarze — rośnie zwykle w górę.",
          "<strong>Adres powrotu:</strong> mówi procesorowi, gdzie wrócić po zakończeniu funkcji — jeśli atakujący nadpisze go w buforze na stosie, może przejąć sterowanie."
        ]
      },
      {
        "heading": "3. Dlaczego ma to znaczenie w cyberbezpieczeństwie?",
        "paragraphs": [
          "Większość niskopoziomowych podatności (takich jak przepełnienie bufora czy use-after-free) wynika z tego, że kod traktuje pamięć jak ciąg bajtów i nie weryfikuje granic zapisu lub cyklu życia wskaźników.",
          "Współczesne systemy bronią się m.in. przez ASLR (losowanie układów pamięci), DEP/NX (brak wykonywania kodu na stosie/stercie) oraz kanarki stosu (stack canaries)."
        ]
      }
    ],
    "warning": "Mit: „Więcej RAM-u chroni przed wirusami”. Nie chroni — RAM to tylko pamięć robocza. Zabezpieczenia wynikają z architektury systemu, izolacji uprawnień i aktualizacji.",
    "tip": "Praktyczny nawyk: gdy czytasz o jakiejkolwiek luce w C/C++ lub natywnym kodzie, od razu zadaj sobie pytanie: czy błąd dotyczy stosu, sterty, wskaźnika czy licznika całkowitego?"
  },
  {
    "id": 2,
    "module": "Moduł 1: Fundamenty komputerów i systemów",
    "title": "Procesy, wątki, usługi i komunikacja międzyprocesowa (IPC)",
    "summary": "Jak system wielozadaniowy dzieli czas CPU, czym różni się proces od wątku i jak programy wymieniają się danymi.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Proces a wątek",
        "paragraphs": [
          "<strong>Proces</strong> to uruchomiona instancja programu z własną przestrzenią adresową, deskryptorami plików i kontekstem bezpieczeństwa (użytkownik, uprawnienia, token).",
          "<strong>Wątek</strong> to jednostka wykonania wewnątrz procesu. Wątki tego samego procesu współdzielą przestrzeń adresową i zasoby — jeden błędny zapis pamięci w wątku potrafi wysypać cały proces."
        ],
        "bullets": [
          "<strong>Izolacja procesów:</strong> awaria jednego procesu zwykle nie zabija sąsiedniego.",
          "<strong>Współdzielenie w wątkach:</strong> szybsza wymiana danych, ale ryzyko wyścigów (race conditions).",
          "<strong>Planista (scheduler):</strong> przełącza wątki na rdzeniach CPU co kilka milisekund (context switch)."
        ]
      },
      {
        "heading": "2. Usługi (Services / Daemony) i IPC",
        "paragraphs": [
          "Programy działające w tle bez interakcji z ekranem użytkownika nazywamy w Windowsie usługami (Services), a w Linuxie demonami (daemony). Często startują z wysokimi uprawnieniami (np. SYSTEM lub root).",
          "Ponieważ procesy są odizolowane, do wymiany danych używają mechanizmów IPC (Inter-Process Communication): potoków (pipes / named pipes), pamięci dzielonej, gniazd lokalnych (Unix sockets), sygnałów czy RPC."
        ],
        "bullets": [
          "<strong>Named pipes i gniazda lokalne:</strong> częsty punkt wejścia do lokalnej eskalacji uprawnień, jeśli mają zbyt luźne uprawnienia dostępu (ACL).",
          "<strong>Race condition (wyścig):</strong> sytuacja, gdy wynik zależy od kolejności wykonania wątków lub operacji na plikach (np. TOCTOU — Time-of-Check to Time-of-Use)."
        ]
      }
    ],
    "warning": "Każda usługa uruchomiona jako root lub NT AUTHORITY\\SYSTEM, która nasłuchuje na IPC lub sieci bez twardej kontroli dostępu, to potencjalnie wysoki cel przy eskalacji uprawnień.",
    "tip": "Podczas analizy incydentu zawsze sprawdzaj nie tylko nazwę procesu, ale też jego PID, PPID (proces nadrzędny), właściciela oraz ścieżkę binarną na dysku."
  },
  {
    "id": 3,
    "module": "Moduł 1: Fundamenty komputerów i systemów",
    "title": "Systemy plików, uprawnienia, właściciele i izolacja użytkowników",
    "summary": "Jak działa dostęp do plików i katalogów, dlaczego konta użytkowników są rozdzielone i gdzie powstają luki w uprawnieniach.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Metadane plików i kontrola dostępu",
        "paragraphs": [
          "System plików (np. NTFS w Windowsie, ext4/XFS w Linuxie) nie przechowuje tylko zawartości bajtów. Przechowuje też metadane: właściciela, grupę, znaczniki czasu oraz reguły dostępu.",
          "W Linuxie mamy model rwx dla właściciela, grupy i reszty świata oraz bity specjalne (SUID, SGID, sticky bit). W Windowsie kluczową rolę odgrywają listy ACL (Access Control Lists) z wpisami ACE (Allow/Deny) i SID-ami."
        ],
        "bullets": [
          "<strong>Zasada najmniejszych uprawnień (Least Privilege):</strong> konto ma mieć tylko te uprawnienia, których realnie potrzebuje do zadania.",
          "<strong>Dziedziczenie uprawnień:</strong> nowy plik często dziedziczy ustawienia katalogu nadrzędnego — błąd na górze drzewa potrafi otworzyć dostęp niżej.",
          "<strong>Ukryte pliki i strumienie:</strong> np. kropki na początku nazw w Linuxie czy ADS (Alternate Data Streams) w NTFS."
        ]
      },
      {
        "heading": "2. Typowe błędy konfiguracyjne",
        "paragraphs": [
          "W praktyce najwięcej problemów wynika z „pójścia na skróty” podczas instalacji aplikacji: nadania uprawnień „Wszyscy / Everyone” lub `777` na katalog, z którego uruchamiany jest skrypt albo usługa.",
          "Jeśli zwykły użytkownik może nadpisać plik konfiguracyjny lub binarkę uruchamianą przez konto uprzywilejowane, ma gotową drogę do przejęcia wyższych uprawnień."
        ]
      }
    ],
    "warning": "Nadanie uprawnień 777 w Linuxie lub pełnego dostępu dla grupy „Wszyscy” w Windowsie niemal zawsze oznacza błąd projektowy lub lenistwo administracyjne.",
    "tip": "Zawsze sprawdzaj, kto jest właścicielem pliku, kto może go zmodyfikować oraz z jakim kontekstem uprawnień jest on później wykonywany."
  },
  {
    "id": 4,
    "module": "Moduł 1: Fundamenty komputerów i systemów",
    "title": "Windows pod maską — rejestr, usługi, UAC, tokeny dostępu i PowerShell",
    "summary": "Kluczowe mechanizmy systemu Windows, które każdy analityk i administrator musi znać, aby rozumieć ataki i logi.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Rejestr Windows, usługi i autostart",
        "paragraphs": [
          "Rejestr Windows to scentralizowana baza konfiguracji podzielona na gałęzie (m.in. HKLM dla ustawień maszyny i HKCU dla bieżącego użytkownika). Złośliwe oprogramowanie bardzo często wykorzystuje klucze Run/RunOnce, harmonogram zadań (Task Scheduler) czy usługi do utrzymania trwałości (persistence).",
          "Unquoted service path (nieujęta w cudzysłów ścieżka usługi ze spacjami) to klasyczny przykład błędu, który w sprzyjających warunkach pozwala podstawić własny plik wykonywalny."
        ],
        "bullets": [
          "<strong>HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run:</strong> klasyczne miejsce autostartu dla programów.",
          "<strong>Event Log:</strong> źródło kluczowych zdarzeń (np. logowania, procesy, usługi, Defender/Sysmon)."
        ]
      },
      {
        "heading": "2. Tokeny dostępu, UAC i PowerShell",
        "paragraphs": [
          "Po zalogowaniu Windows tworzy dla użytkownika token dostępu zawierający SID, grupy i przywileje (np. SeDebugPrivilege). <strong>UAC (User Account Control)</strong> to mechanizm wygody i ochrony przed cichym uruchamianiem czynności administracyjnych — nie jest twardą granicą bezpieczeństwa między zwykłym użytkownikiem a administratorem.",
          "<strong>PowerShell</strong> ma głęboki dostęp do .NET, WMI/CIM i API Windows. Z tego powodu jest potężnym narzędziem administracyjnym, ale też częstym narzędziem atakujących (living off the land) — dlatego warto włączać Script Block Logging i Module Logging."
        ]
      }
    ],
    "warning": "UAC nie jest granicą bezpieczeństwa (security boundary). Jeśli atakujący ma już kod wykonujący się jako lokalny administrator, obejście UAC jest kwestią techniki, a nie złamania bariery uprawnień.",
    "tip": "W analizie Windowsa patrz na genealogię procesów (np. czy winword.exe lub excel.exe odpala nagle powershell.exe lub cmd.exe)."
  },
  {
    "id": 5,
    "module": "Moduł 1: Fundamenty komputerów i systemów",
    "title": "Linux pod maską — struktura katalogów, bash, systemd, uprawnienia i sudo",
    "summary": "Jak zbudowany jest Linux, jak działają usługi pod systemd i gdzie szukać punktów zaczepienia w bezpieczeństwie.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Struktura katalogów FHS i powłoka bash",
        "paragraphs": [
          "W Linuxie wszystko (w dużym uproszczeniu) traktowane jest jak plik — w tym urządzenia w `/dev` oraz informacje o jądrze i procesach w `/proc` i `/sys`.",
          "Kluczowe katalogi to `/etc` (konfiguracja), `/var/log` (logi), `/tmp` (pliki tymczasowe), `/home` (katalogi użytkowników) oraz `/root` (katalog administratora)."
        ],
        "bullets": [
          "<strong>/etc/passwd i /etc/shadow:</strong> informacja o kontach oraz hasze haseł (dostęp do `/etc/shadow` ma tylko root).",
          "<strong>/proc/[PID]:</strong> żywy podgląd parametrów, środowiska i otwartych deskryptorów konkretnego procesu."
        ]
      },
      {
        "heading": "2. systemd, SUID oraz sudo",
        "paragraphs": [
          "<strong>systemd</strong> zarządza uruchamianiem usług (unit files w `/etc/systemd/system/`). Bit <strong>SUID</strong> sprawia, że program uruchamia się z uprawnieniami właściciela pliku (często root) — jeśli program ma podatność lub pozwala wywołać powłokę/edytor, prowadzi to do eskalacji uprawnień.",
          "<strong>sudo</strong> pozwala wykonywać wybrane polecenia jako inny użytkownik (domyślnie root) zgodnie z `/etc/sudoers`. Błędna reguła (np. zezwolenie na uruchomienie edytora, interpreterów lub narzędzi z dostępem do powłoki bez hasła) to częsty wektor podniesienia uprawnień."
        ]
      }
    ],
    "warning": "Zbyt szerokie reguły w /etc/sudoers (np. NOPASSWD na programy pozwalające uciec do powłoki) to prosta droga z konta użytkownika do pełnego roota.",
    "tip": "Po zalogowaniu na serwer Linux zacznij orientację od `id`, `uname -a`, `sudo -l` oraz przeglądu aktywnych usług i połączeń sieciowych."
  },
  {
    "id": 6,
    "module": "Moduł 1: Fundamenty komputerów i systemów",
    "title": "Wirtualizacja i kontenery — jak stawiać bezpieczne laboratoria (VirtualBox, VMware, Docker)",
    "summary": "Izolacja maszyn wirtualnych a przestrzenie nazw i cgroups w kontenerach oraz bezpieczne budowanie labów.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Maszyna wirtualna (VM) kontra kontener (Docker)",
        "paragraphs": [
          "<strong>Maszyna wirtualna (VM)</strong> emuluje pełny sprzęt i uruchamia własne, niezależne jądro systemu operacyjnego pod kontrolą hipernadzorcy (hypervisora, np. VirtualBox, VMware, KVM). Zapewnia bardzo silną izolację, ale zużywa więcej RAM-u i miejsca na dysku.",
          "<strong>Kontener (np. Docker)</strong> współdzieli jądro systemu gospodarza (hosta), a izolację opiera na mechanizmach jądra Linux: <strong>namespaces</strong> (izolacja procesów, sieci, systemu plików) oraz <strong>cgroups</strong> (limity CPU i pamięci)."
        ],
        "bullets": [
          "<strong>VM do analizy malware i podatnych systemów:</strong> pełne odcięcie jądra minimalizuje ryzyko ucieczki na system główny.",
          "<strong>Docker do szybkich środowisk webowych i usług:</strong> lekki start w sekundy, idealny do stawiania celów ćwiczeniowych (np. OWASP Juice Shop).",
          "<strong>Snapshoty (migawki):</strong> zapisują stan maszyny przed testem — jednym kliknięciem cofasz system po awarii lub infekcji."
        ]
      },
      {
        "heading": "2. Bezpieczna konfiguracja sieci w laboratorium",
        "paragraphs": [
          "Podczas budowania własnego labu (np. Kali Linux + podatna maszyna) nigdy nie wystawiaj celowo dziurawych maszyn bezpośrednio do sieci domowej w trybie <strong>Bridged</strong>, jeśli nie masz pełnej kontroli nad ruchem.",
          "Najlepszą praktyką jest utworzenie wydzielonej sieci wewnętrznej (<strong>Host-Only</strong> lub <strong>Internal Network / NAT Network</strong>), w której maszyny widzą wyłącznie siebie nawzajem, a nie Twój prywatny laptop czy router."
        ],
        "bullets": [
          "<strong>Wyłącz współdzielone schowki (Shared Clipboard) i foldery (Shared Folders):</strong> w maszynach przeznaczonych do analizy podejrzanych plików to podstawowy wektor wycieku.",
          "<strong>Nie uruchamiaj Dockera z flagą --privileged ani montowaniem /var/run/docker.sock:</strong> w środowisku produkcyjnym daje to kontenerowi faktyczną kontrolę roota nad hostem."
        ]
      }
    ],
    "warning": "Kontener to nie jest twarda granica bezpieczeństwa na poziomie maszyny wirtualnej. Błąd w jądrze hosta lub błędna konfiguracja uprawnień kontenera może pozwolić na tzw. container escape.",
    "tip": "Zawsze rób czystą migawkę (snapshot) świeżo zainstalowanej maszyny laboratoryjnej przed rozpoczęciem eksperymentów — zaoszczędzi Ci to godziny reinstalacji."
  },
  {
    "id": 7,
    "module": "Moduł 2: Sieci komputerowe i ruch sieciowy",
    "title": "Model OSI i stos TCP/IP — co naprawdę dzieje się z pakietem w sieci",
    "summary": "Warstwy modelu OSI i TCP/IP, enkapsulacja danych oraz rola każdego protokołu w przesyłaniu ruchu.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Po co istnieją warstwy sieciowe (OSI vs TCP/IP)?",
        "paragraphs": [
          "Komunikacja sieciowa jest podzielona na niezależne warstwy, dzięki czemu przeglądarka nie musi wiedzieć, czy dane płyną światłowodem, kablem miedzianym czy przez Wi-Fi.",
          "<strong>Model OSI</strong> składa się z 7 warstw (teoretyczny model odniesienia), natomiast w realnym internecie działa 4-warstwowy <strong>stos TCP/IP</strong> (Dostęp do sieci, Internet, Transport, Aplikacja)."
        ],
        "bullets": [
          "<strong>Warstwa 1 (Fizyczna) i 2 (Łącza danych — Ethernet, Wi-Fi, MAC, ARP):</strong> odpowiada za przesył ramek w obrębie jednej sieci lokalnej (LAN).",
          "<strong>Warstwa 3 (Sieciowa — IP, ICMP, routing):</strong> odpowiada za adresację logiczną i wyznaczanie trasy pakietów między różnymi sieciami.",
          "<strong>Warstwa 4 (Transportowa — TCP, UDP):</strong> odpowiada za porty, podział na segmenty, niezawodność i kontrolę przepływu.",
          "<strong>Warstwy 5–7 (Sesji, Prezentacji, Aplikacji — HTTP, DNS, TLS, SSH):</strong> logika konkretnej usługi i szyfrowanie treści."
        ]
      },
      {
        "heading": "2. Enkapsulacja i dekapsulacja w praktyce",
        "paragraphs": [
          "Gdy wysyłasz żądanie HTTP, dane schodzą w dół stosu i każda warstwa dokłada własny nagłówek (<strong>enkapsulacja</strong>): Dane → Segment TCP (porty) → Pakiet IP (adresy IP) → Ramka Ethernet (adresy MAC) → Bity na kablu lub fali radiowej.",
          "Po stronie odbiorcy proces przebiega odwrotnie (<strong>dekapsulacja</strong>): karta sieciowa zdejmuje nagłówek Ethernet, system operacyjny zdejmuje nagłówki IP oraz TCP i przekazuje czyste dane do aplikacji nasłuchującej na danym porcie."
        ]
      }
    ],
    "warning": "W cyberbezpieczeństwie każdy poziom stosu ma własne ataki: w warstwie 2 mamy ARP spoofing, w warstwie 3 IP spoofing i skanowanie, w warstwie 4 SYN flood, a w warstwie 7 SQL Injection czy XSS. Zabezpieczenie tylko jednej warstwy nie chroni pozostałych.",
    "tip": "Zapamiętaj skrót jednostek danych PDU dla warstw 2–4: Warstwa 2 = Ramka (Frame), Warstwa 3 = Pakiet (Packet), Warstwa 4 = Segment (TCP) / Datagram (UDP)."
  },
  {
    "id": 8,
    "module": "Moduł 2: Sieci komputerowe i ruch sieciowy",
    "title": "Adresacja IP, podsieci, NAT, ARP i routing bez tajemnic",
    "summary": "IPv4/IPv6, maski podsieci, translacja adresów NAT, rozwiązywanie adresów MAC przez ARP i tablice routingu.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Adresy IPv4, maska podsieci i zakresy prywatne (RFC 1918)",
        "paragraphs": [
          "Adres <strong>IPv4</strong> ma 32 bity (zapisywane jako 4 oktety od 0 do 255, np. `192.168.1.50`). <strong>Maska podsieci</strong> (np. `255.255.255.0` lub zapis CIDR `/24`) dzieli ten adres na część sieciową oraz część hosta.",
          "Żeby oszczędzać pulę adresów publicznych, w sieciach lokalnych używamy adresów prywatnych, które nie są bezpośrednio rutowane w publicznym internecie."
        ],
        "bullets": [
          "<strong>10.0.0.0/8:</strong> duże sieci korporacyjne i chmurowe (ponad 16 mln adresów).",
          "<strong>172.16.0.0/12:</strong> sieci firmowe i domyślne sieci kontenerów Docker.",
          "<strong>192.168.0.0/16:</strong> sieci domowe i małe biura (np. 192.168.1.0/24 daje 254 użyteczne adresy hostów)."
        ]
      },
      {
        "heading": "2. ARP, Brama domyślna (Default Gateway) i NAT",
        "paragraphs": [
          "Komputer wysyła pakiet bezpośrednio tylko do urządzeń w swojej własnej podsieci. Przed wysłaniem ramki musi poznać fizyczny adres karty sieciowej odbiorcy (<strong>MAC</strong>) — pyta o niego rozgłoszeniowo za pomocą protokołu <strong>ARP</strong> („Kto ma IP 192.168.1.1?”).",
          "Jeśli docelowe IP leży poza naszą podsiecią, pakiet trafia do <strong>bramy domyślnej (routera)</strong>. Router domowy wykonuje <strong>NAT (Network Address Translation)</strong>: podmienia prywatny adres źródłowy na swój publiczny adres IP i zapisuje połączenie w tablicy stanów."
        ],
        "bullets": [
          "<strong>ARP Spoofing / Poisoning:</strong> ARP nie ma uwierzytelniania — atakujący w tej samej sieci Wi-Fi/LAN może rozsyłać fałszywe odpowiedzi ARP i przechwytywać ruch (Man-in-the-Middle).",
          "<strong>NAT to nie firewall:</strong> NAT ukrywa strukturę sieci wewnętrznej przed przypadkowym ruchem z zewnątrz, ale nie blokuje złośliwego ruchu wychodzącego ani ataków przez otwarte porty."
        ]
      }
    ],
    "warning": "Adres MAC można zmienić programowo jednym poleceniem w ciągu sekundy — filtrowanie adresów MAC w Wi-Fi nie stanowi żadnego realnego zabezpieczenia przed kimś, kto potrafi podsłuchać ruch w powietrzu.",
    "tip": "Sprawdź na swoim komputerze tablicę ARP (`arp -a`) oraz tablicę routingu (`ip route` w Linuxie lub `route print` w Windowsie), aby zobaczyć, którędy naprawdę wychodzą Twoje pakiety."
  },
  {
    "id": 9,
    "module": "Moduł 2: Sieci komputerowe i ruch sieciowy",
    "title": "TCP vs UDP, porty, gniazda (sockets) i nawiązywanie połączenia (3-way handshake)",
    "summary": "Niezawodność TCP kontra szybkość UDP, porty znane i efemeryczne, flagi SYN/ACK/FIN oraz stan gniazd.",
    "ready": true,
    "sections": [
      {
        "heading": "1. TCP kontra UDP — dwa fundamenty transportu",
        "paragraphs": [
          "Adres IP wskazuje konkretny komputer w sieci, ale <strong>port (liczba od 1 do 65535)</strong> wskazuje konkretną aplikację lub usługę na tym komputerze. Połączenie adresu IP i portu tworzy <strong>gniazdo (socket)</strong>, np. `192.168.1.10:443`.",
          "<strong>TCP</strong> to protokół połączeniowy i niezawodny: pilnuje kolejności pakietów, potwierdza odbiór i retransmituje zgubione dane (idealny dla HTTPS, SSH, poczty). <strong>UDP</strong> jest bezpołączeniowy i lekki: wysyła datagramy bez potwierdzeń, stawiając na minimalne opóźnienia (idealny dla DNS, VoIP, gier, wideo)."
        ],
        "bullets": [
          "<strong>Porty dobrze znane (0–1023):</strong> np. 22 (SSH), 25 (SMTP), 53 (DNS), 80 (HTTP), 443 (HTTPS), 445 (SMB).",
          "<strong>Porty zarejestrowane (1024–49151):</strong> np. 3306 (MySQL), 3389 (RDP), 5432 (PostgreSQL), 8080 (alternatywne HTTP).",
          "<strong>Porty efemeryczne (49152–65535):</strong> tymczasowe porty losowane przez system klienta dla połączeń wychodzących."
        ]
      },
      {
        "heading": "2. Trójstopniowe uzgadnianie połączenia TCP (3-Way Handshake)",
        "paragraphs": [
          "Zanim przez TCP popłyną jakiekolwiek dane aplikacji, klient i serwer muszą uzgodnić numery sekwencyjne za pomocą trzech kroków:",
          "1. Klient wysyła pakiet z flagą <strong>SYN</strong> (Synchronize). 2. Serwer odpowiada pakietem z flagami <strong>SYN-ACK</strong> (Synchronize-Acknowledge). 3. Klient odsyła pakiet z flagą <strong>ACK</strong> — od tego momentu połączenie ma stan <strong>ESTABLISHED</strong>."
        ],
        "bullets": [
          "<strong>Zakończenie połączenia:</strong> odbywa się przez flagi <strong>FIN</strong> (grzeczne zamknięcie) lub <strong>RST</strong> (natychmiastowe zerwanie połączenia).",
          "<strong>Skanowanie portów (np. Nmap -sS):</strong> wysyła pakiet SYN — odpowiedź SYN-ACK oznacza otwarty port, a RST oznacza port zamknięty."
        ]
      }
    ],
    "warning": "Każdy otwarty port nasłuchujący na adresie 0.0.0.0 oznacza usługę wystawioną na cały ruch sieciowy. Jeśli usługa jest potrzebna tylko lokalnie (np. baza danych dla aplikacji na tym samym serwerze), powinna nasłuchiwać wyłącznie na 127.0.0.1.",
    "tip": "Użyj polecenia `ss -tulnp` w Linuxie lub `netstat -ano` w Windowsie, żeby natychmiast zobaczyć, jakie programy otworzyły porty na Twoim systemie."
  },
  {
    "id": 10,
    "module": "Moduł 2: Sieci komputerowe i ruch sieciowy",
    "title": "DNS od podszewki — jak działa rozwiązywanie nazw i dlaczego to krytyczny punkt sieci",
    "summary": "Rekordy A, AAAA, CNAME, MX, TXT, NS, strefy, cache oraz podatności i nadużycia związane z DNS.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Jak komputer zamienia nazwę domeny na adres IP?",
        "paragraphs": [
          "Ludzie pamiętają nazwy domenowe (np. `example.com`), ale routery rozumieją wyłącznie adresy IP. Za tłumaczenie nazw odpowiada rozproszona hierarchiczna baza danych — <strong>DNS (Domain Name System)</strong>, działająca domyślnie na porcie <strong>53 (UDP, a dla większych odpowiedzi TCP)</strong>.",
          "System najpierw sprawdza lokalny plik `hosts` oraz pamięć podręczną (cache). Jeśli nie zna odpowiedzi, pyta rekurencyjny serwer DNS (np. operatora lub `1.1.1.1`), który przechodzi ścieżkę: serwery główne (Root `.`) → serwery domeny najwyższego poziomu (TLD, np. `.pl`, `.com`) → autorytatywny serwer DNS danej domeny."
        ],
        "bullets": [
          "<strong>Rekord A / AAAA:</strong> mapuje nazwę domeny na adres IPv4 (A) lub IPv6 (AAAA).",
          "<strong>Rekord CNAME:</strong> tworzy alias wskazujący na inną nazwę domenową.",
          "<strong>Rekord MX:</strong> wskazuje serwery pocztowe obsługujące e-maile dla domeny.",
          "<strong>Rekord TXT:</strong> przechowuje dowolny tekst — kluczowy w bezpieczeństwie do publikacji polityk SPF, DKIM, DMARC oraz weryfikacji własności domeny.",
          "<strong>Rekord NS:</strong> wskazuje autorytatywne serwery nazw zarządzające strefą domeny."
        ]
      },
      {
        "heading": "2. Dlaczego DNS jest tak ważny w cyberbezpieczeństwie?",
        "paragraphs": [
          "Klasyczny DNS przesyła zapytania otwartym tekstem — każdy po drodze (operator, router Wi-Fi) widzi, jakie domeny odwiedzasz. Dlatego nowoczesne systemy wdrażają <strong>DoH (DNS over HTTPS)</strong> lub <strong>DoT (DNS over TLS)</strong> oraz podpisują strefy za pomocą <strong>DNSSEC</strong>.",
          "W logach bezpieczeństwa (SOC) analiza zapytań DNS to kopalnia złota: malware często łączy się z serwerami C2 przez nowo zarejestrowane domeny, algorytmy DGA (Domain Generation Algorithms) albo przemyca dane w poddomenach (<strong>DNS Tunneling</strong>)."
        ]
      }
    ],
    "warning": "Brak poprawnie skonfigurowanych rekordów TXT (SPF, DKIM, DMARC) w domenie firmowej pozwala cyberprzestępcom wysyłać wiadomości e-mail wyglądające dokładnie tak, jakby pochodziły bezpośrednio z Twojej domeny.",
    "tip": "Przetestuj odpytywanie DNS z terminala za pomocą `dig example.com ANY +noall +answer` (Linux/macOS) lub `nslookup -type=txt example.com` (Windows)."
  },
  {
    "id": 11,
    "module": "Moduł 2: Sieci komputerowe i ruch sieciowy",
    "title": "HTTP/HTTPS, nagłówki, ciasteczka, sesje i kody odpowiedzi",
    "summary": "Metody żądań, kody statusu, nagłówki bezpieczeństwa, atrybuty ciasteczek (HttpOnly, Secure, SameSite) i zarządzanie sesją.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Budowa żądania HTTP, metody i kody statusu",
        "paragraphs": [
          "<strong>HTTP</strong> to bezstanowy protokół tekstowy działający w modelu żądanie–odpowiedź (<strong>HTTPS</strong> to dokładnie ten sam protokół HTTP przesyłany wewnątrz zaszyfrowanego tunelu TLS).",
          "Każde żądanie składa się z metody (np. `GET` do pobierania danych, `POST` do wysyłania formularzy/JSON, `PUT`/`DELETE` w API), ścieżki URL, nagłówków oraz opcjonalnego ciała (body)."
        ],
        "bullets": [
          "<strong>2xx (Sukces):</strong> np. `200 OK`, `201 Created`.",
          "<strong>3xx (Przekierowanie):</strong> np. `301 Moved Permanently`, `302 Found`.",
          "<strong>4xx (Błąd po stronie klienta):</strong> np. `400 Bad Request`, `401 Unauthorized` (brak logowania), `403 Forbidden` (zalogowany, ale brak uprawnień), `404 Not Found`.",
          "<strong>5xx (Błąd po stronie serwera):</strong> np. `500 Internal Server Error`, `502 Bad Gateway`."
        ]
      },
      {
        "heading": "2. Ciasteczka (Cookies), sesje i nagłówki bezpieczeństwa",
        "paragraphs": [
          "Ponieważ HTTP samo w sobie nie pamięta poprzednich żądań, po zalogowaniu serwer wydaje użytkownikowi identyfikator sesji (najczęściej w nagłówku `Set-Cookie` lub tokenie `Authorization: Bearer`). Przejęcie tego identyfikatora oznacza przejęcie konta (<strong>Session Hijacking</strong>).",
          "Bezpieczna aplikacja webowa musi chronić ciasteczka sesyjne odpowiednimi flagami oraz wysyłać nagłówki utwardzające przeglądarkę."
        ],
        "bullets": [
          "<strong>HttpOnly:</strong> blokuje dostęp do ciasteczka z poziomu JavaScriptu (`document.cookie`) — kluczowa obrona przed kradzieżą sesji przez atak XSS.",
          "<strong>Secure:</strong> przeglądarka wyśle ciasteczko wyłącznie po szyfrowanym połączeniu HTTPS.",
          "<strong>SameSite (Strict / Lax):</strong> ogranicza wysyłanie ciasteczek przy żądaniach z obcych witryn, chroniąc przed atakami CSRF.",
          "<strong>Nagłówki obronne:</strong> `Strict-Transport-Security` (HSTS), `Content-Security-Policy` (CSP), `X-Content-Type-Options: nosniff`."
        ]
      }
    ],
    "warning": "Nigdy nie przesyłaj haseł, kluczy API ani tokenów sesyjnych w parametrach adresu URL (np. `?token=xyz`), ponieważ adresy URL zapisują się w historii przeglądarki, logach serwerów proxy oraz w nagłówku Referer.",
    "tip": "Otwórz Narzędzia Deweloperskie w przeglądarce (`F12` → zakładka Network / Sieć), kliknij dowolne żądanie i obejrzyj na żywo nagłówki żądania oraz odpowiedzi."
  },
  {
    "id": 12,
    "module": "Moduł 2: Sieci komputerowe i ruch sieciowy",
    "title": "Analiza ruchu sieciowego w praktyce — podstawy Wiresharka i tcpdump",
    "summary": "Filtry przechwytywania i wyświetlania, czytanie strumieni TCP oraz rozpoznawanie anomalii w ruchu.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Przechwytywanie pakietów: tcpdump i Wireshark",
        "paragraphs": [
          "Analiza ruchu sieciowego (PCAP) pozwala zobaczyć dokładnie to, co faktycznie przesłały programy — bez domyślania się i bez polegania wyłącznie na logach aplikacji.",
          "Na serwerach Linux bez interfejsu graficznego ruch zapisujemy lekkim narzędziem <strong>tcpdump</strong> (np. `sudo tcpdump -i eth0 -w ruch.pcap`), a następnie otwieramy plik `.pcap` w graficznym <strong>Wiresharku</strong> na własnym komputerze."
        ],
        "bullets": [
          "<strong>Filtry przechwytywania (Capture Filters — składnia BPF):</strong> ograniczają, co w ogóle trafia do pliku (np. `host 10.0.0.5 and port 443`).",
          "<strong>Filtry wyświetlania (Display Filters w Wiresharku):</strong> przeszukują już nagrany ruch (np. `ip.addr == 10.0.0.5`, `dns`, `http.request.method == \"POST\"`, `tcp.flags.syn == 1`)."
        ]
      },
      {
        "heading": "2. Funkcja Follow TCP Stream i szukanie śladów ataku",
        "paragraphs": [
          "Pojedyncze pakiety są trudne do czytania, ale w Wiresharku wystarczy kliknąć prawym przyciskiem dowolny pakiet połączenia i wybrać <strong>Follow → TCP Stream</strong> (lub HTTP Stream), aby złożyć całą rozmowę w jeden czytelny blok tekstu (czerwony tekst to klient, niebieski to serwer).",
          "W ten sposób błyskawicznie wykryjesz nieszyfrowane logowania (HTTP, FTP, Telnet), podejrzane zapytania DNS, pobieranie złośliwych skryptów czy regularne połączenia typu beaconing do serwera C2."
        ]
      }
    ],
    "warning": "W wiresharku początkujący często mylą filtr przechwytywania (`port 80`) z filtrem wyświetlania (`tcp.port == 80`). Wpisanie złej składni w niewłaściwym polu zablokuje start nagrywania lub ukryje wszystkie pakiety.",
    "tip": "W Wiresharku wejdź w menu `Statistics → Protocol Hierarchy` oraz `Statistics → Conversations`, aby w 5 sekund zobaczyć, jakie protokoły dominują w pliku PCAP i kto z kim wysłał najwięcej danych."
  },
  {
    "id": 13,
    "module": "Moduł 3: Programowanie i fundamenty cyberbezpieczeństwa",
    "title": "Python i Bash w cyberbezpieczeństwie — automatyzacja prostych zadań i analiza danych",
    "summary": "Praktyczne skrypty do parsowania logów, zapytań HTTP, automatyzacji powtarzalnych czynności i pracy z plikami.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Dlaczego analityk i pentester muszą znać Bash i Pythona?",
        "paragraphs": [
          "Gotowe narzędzia sprawdzają się w standardowych scenariuszach, ale w realnej pracy niemal codziennie trafisz na niestandardowy format logów, setki plików do przeszukania albo API, które trzeba przetestować na własnych warunkach.",
          "<strong>Bash</strong> służy do błyskawicznej obróbki tekstu w wierszu poleceń za pomocą potoków (`|`), natomiast <strong>Python</strong> daje czystą logikę, obsługę JSON/CSV, wielowątkowość i bogate biblioteki sieciowe."
        ],
        "bullets": [
          "<strong>Potok w Bashu (grep, awk, sort, uniq):</strong> np. `grep \"Failed password\" /var/log/auth.log | awk '{print $(NF-3)}' | sort | uniq -c | sort -nr` w sekundę wyciągnie najczęstsze adresy IP atakujące SSH.",
          "<strong>Python (moduły requests, re, json, subprocess, hashlib):</strong> idealny do pisania własnych parserów logów, skanerów nagłówków HTTP czy weryfikacji sum kontrolnych."
        ]
      },
      {
        "heading": "2. Bezpieczne nawyki przy pisaniu własnych skryptów",
        "paragraphs": [
          "Skrypty pisane w pośpiechu często same stają się źródłem problemów: trzymają klucze API na sztywno w kodzie, wyłączają weryfikację certyfikatów TLS (`verify=False`) i zapominają ją przywrócić albo sklejają polecenia systemowe z niezaufanych danych wejściowych.",
          "Klucze dostępowe pobieraj zawsze ze zmiennych środowiskowych (`os.environ.get()`), a polecenia zewnętrzne uruchamiaj przez `subprocess.run([\"narzedzie\", arg], shell=False)` zamiast niebezpiecznego `os.system()`."
        ]
      }
    ],
    "warning": "Nigdy nie używaj `shell=True` w Pythonie ani `eval()` na danych pochodzących z zewnątrz (np. z pliku logów czy odpowiedzi serwera) — to najprostsza droga do podatności Command Injection we własnym narzędziu.",
    "tip": "Zacznij od napisania krótkiego skryptu w Pythonie, który wczytuje plik tekstowy z listą adresów URL, wysyła żądanie `HEAD` i wypisuje status HTTP oraz obecność nagłówka `Strict-Transport-Security`."
  },
  {
    "id": 14,
    "module": "Moduł 3: Programowanie i fundamenty cyberbezpieczeństwa",
    "title": "Jak błędy w kodzie tworzą luki — przepełnienia bufora, błędy logiki i brak walidacji",
    "summary": "Dlaczego zaufanie do danych wejściowych i błędy w logice biznesowej są głównym źródłem luk w aplikacjach.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Złota zasada: Nigdy nie ufaj danym wejściowym (Never Trust User Input)",
        "paragraphs": [
          "Z perspektywy aplikacji danymi wejściowymi nie jest tylko formularz logowania. To także nagłówki HTTP (`User-Agent`, `X-Forwarded-For`), ciasteczka, nazwy wgrywanych plików, dane z innych mikroserwisów, a nawet rekordy z własnej bazy danych.",
          "Gdy program wkleja dane od użytkownika bezpośrednio do zapytania SQL, kodu HTML albo polecenia powłoki, dane zaczynają być interpretowane jako <strong>instrukcje kodu</strong> — tak powstaje cała rodzina ataków typu Injection."
        ],
        "bullets": [
          "<strong>Walidacja (Allowlist vs Denylist):</strong> zamiast blokować „złe znaki” (czarną listę zawsze da się obejść kodowaniem), akceptuj wyłącznie ściśle określony format danych (białą listę).",
          "<strong>Parametryzacja i kodowanie kontekstowe:</strong> zapytania SQL zabezpieczamy przez Prepared Statements, a dane w HTML przez bezpieczne escapowanie znaków."
        ]
      },
      {
        "heading": "2. Błędy pamięci i błędy logiki biznesowej",
        "paragraphs": [
          "W językach niskopoziomowych (C/C++) brak kontroli długości kopiowanych danych prowadzi do <strong>przepełnienia bufora (Buffer Overflow)</strong>, a korzystanie ze zwolnionej pamięci do <strong>Use-After-Free</strong>.",
          "W nowoczesnych aplikacjach webowych równie groźne są <strong>błędy logiki biznesowej</strong>: aplikacja jest poprawna składniowo, ale pozwala np. wpisać ujemną liczbę produktów w koszyku, ominąć krok płatności w wieloetapowym formularzu albo użyć jednego kodu rabatowego sto razy równolegle (Race Condition)."
        ]
      }
    ],
    "warning": "Walidacja po stronie przeglądarki (HTML/JavaScript) służy wyłącznie wygodzie użytkownika. Atakujący może wysłać dowolne żądanie bezpośrednio przez curl lub Burp Suite, całkowicie omijając interfejs strony.",
    "tip": "Audytując dowolną funkcję w kodzie, zadaj trzy pytania: Skąd pochodzą dane? Co się stanie, jeśli będą puste, gigantyczne albo ujemne? Czy sprawdzono uprawnienia przed wykonaniem operacji?"
  },
  {
    "id": 15,
    "module": "Moduł 3: Programowanie i fundamenty cyberbezpieczeństwa",
    "title": "Triada CIA, ryzyko, podatność, zagrożenie i exploit — precyzyjna terminologia bez mitów",
    "summary": "Poufność, integralność, dostępność oraz rozróżnienie pojęć, które w branży bywają mylone.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Triada CIA — trzy filary bezpieczeństwa informacji",
        "paragraphs": [
          "Każdy incydent, mechanizm obronny i wymaganie bezpieczeństwa można opisać przez pryzmat trzech podstawowych atrybutów informacji (<strong>Triada CIA</strong>):",
          "W zależności od branży priorytety się zmieniają: w bankowości i wojsku krytyczne są poufność i integralność, natomiast w szpitalach czy energetyce priorytetem numer jeden jest często dostępność systemów podtrzymujących życie lub produkcję."
        ],
        "bullets": [
          "<strong>Poufność (Confidentiality):</strong> dostęp do danych mają wyłącznie osoby i systemy uprawnione (chroniona przez szyfrowanie, kontrolę dostępu, MFA).",
          "<strong>Integralność (Integrity):</strong> gwarancja, że dane nie zostały nieautoryzowanie zmienione ani uszkodzone w spoczynku lub tranzycie (chroniona przez sumy kontrolne, podpisy cyfrowe, logi tylko do dopisywania).",
          "<strong>Dostępność (Availability):</strong> systemy i dane są gotowe do działania wtedy, gdy uprawniony użytkownik ich potrzebuje (chroniona przez backupy, redundancję, ochronę przed DDoS)."
        ]
      },
      {
        "heading": "2. Zasób, Podatność, Zagrożenie, Exploit i Ryzyko",
        "paragraphs": [
          "Precyzyjny język odróżnia profesjonalistę od amatora — szczególnie w raportach i rozmowach z zarządem:",
          "<strong>Zasób (Asset)</strong> to wszystko, co ma wartość dla organizacji (baza klientów, kod źródłowy, reputacja). <strong>Podatność (Vulnerability)</strong> to słabość w systemie lub procesie (np. niezałatany serwer). <strong>Zagrożenie (Threat)</strong> to potencjalny czynnik mogący wykorzystać słabość (np. grupa ransomware, awaria zasilania). <strong>Exploit</strong> to konkretny kod lub technika wykorzystująca podatność, a <strong>Ryzyko (Risk)</strong> to prawdopodobieństwo wystąpienia incydentu pomnożone przez jego skutki biznesowe."
        ]
      }
    ],
    "warning": "Sama podatność bez zagrożenia lub bez narażenia na atak nie oznacza natychmiastowej katastrofy, ale ignorowanie krytycznych podatności w systemach wystawionych na internet to akceptowanie ogromnego ryzyka.",
    "tip": "Zwróć uwagę na atak Ransomware: uderza on jednocześnie w wszystkie trzy filary CIA — wykrada dane przed zaszyfrowaniem (utrata poufności), szyfruje pliki (utrata integralności) i paraliżuje pracę firmy (utrata dostępności)."
  },
  {
    "id": 16,
    "module": "Moduł 3: Programowanie i fundamenty cyberbezpieczeństwa",
    "title": "Modelowanie zagrożeń (Threat Modeling) i powierzchnia ataku (Attack Surface)",
    "summary": "Jak mapować zasoby, punkty wejścia, zaufane granice i priorytetyzować potencjalne zagrożenia przed atakiem.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Powierzchnia ataku (Attack Surface) i granice zaufania (Trust Boundaries)",
        "paragraphs": [
          "<strong>Powierzchnia ataku</strong> to suma wszystkich punktów, przez które nieuprawniony podmiot może próbować wprowadzić dane do systemu lub wydobyć z niego informacje: otwarte porty, formularze WWW, endpointy API, załączniki e-mail, porty USB czy nawet podatni na phishing pracownicy.",
          "<strong>Granica zaufania (Trust Boundary)</strong> to miejsce w architekturze, w którym dane przechodzą ze strefy o niższym poziomie zaufania do strefy o wyższym zaufaniu (np. z internetu do serwera WWW, albo ze zwykłego użytkownika do panelu administratora). Właśnie na granicach zaufania musi stać najsilniejsza walidacja i autoryzacja."
        ],
        "bullets": [
          "<strong>Redukcja powierzchni ataku:</strong> wyłącz nieużywane usługi, zamknij zbędne porty, usuń stare subdomeny i nieużywane wtyczki.",
          "<strong>Diagram przepływu danych (DFD):</strong> narysowanie, skąd dokąd płyną dane, pozwala od razu wskazać brakujące punkty kontroli."
        ]
      },
      {
        "heading": "2. Metodyka STRIDE w praktyce",
        "paragraphs": [
          "Modelowanie zagrożeń polega na zadaniu czterech prostych pytań: <em>Co budujemy? Co może pójść nie tak? Co z tym zrobimy? Czy zrobiliśmy dobrą robotę?</em> Najpopularniejszą listą kontrolną do drugiego pytania jest model <strong>STRIDE</strong>:"
        ],
        "bullets": [
          "<strong>S — Spoofing (Podszywanie się):</strong> czy atakujący może udawać innego użytkownika lub serwer?",
          "<strong>T — Tampering (Manipulacja danymi):</strong> czy można zmodyfikować dane w bazie, pliku lub pakiecie?",
          "<strong>R — Repudiation (Wyparcie się):</strong> czy użytkownik może zaprzeczyć wykonaniu operacji z powodu braku rzetelnych logów?",
          "<strong>I — Information Disclosure (Ujawnienie informacji):</strong> czy dane mogą wyciec przez komunikaty błędów, API lub brak szyfrowania?",
          "<strong>D — Denial of Service (Odmowa usługi):</strong> czy da się zablokować lub przeciążyć system?",
          "<strong>E — Elevation of Privilege (Eskalacja uprawnień):</strong> czy zwykły użytkownik może zdobyć prawa administratora?"
        ]
      }
    ],
    "warning": "Modelowanie zagrożeń zrobione dopiero po wdrożeniu systemu na produkcję kosztuje wielokrotnie więcej niż poprawienie architektury na etapie projektu na kartce.",
    "tip": "Weź dowolną znaną Ci aplikację (np. sklep internetowy) i przejdź po kolei przez 6 liter STRIDE dla samego procesu resetowania hasła — od razu zobaczysz potencjalne luki."
  },
  {
    "id": 17,
    "module": "Moduł 3: Programowanie i fundamenty cyberbezpieczeństwa",
    "title": "Uwierzytelnianie, autoryzacja i kontrola dostępu — MFA, OAuth, JWT i zasada najmniejszych uprawnień",
    "summary": "Różnica między tożsamością a uprawnieniami, pułapki tokenów i autoryzacji oraz RBAC/ABAC.",
    "ready": true,
    "sections": [
      {
        "heading": "1. AuthN vs AuthZ oraz składniki uwierzytelniania (MFA)",
        "paragraphs": [
          "<strong>Uwierzytelnianie (Authentication — AuthN)</strong> odpowiada na pytanie: <em>„Kim jesteś?”</em> (weryfikacja tożsamości). <strong>Autoryzacja (Authorization — AuthZ)</strong> odpowiada na pytanie: <em>„Co wolno Ci zrobić?”</em> (sprawdzenie uprawnień do konkretnego zasobu).",
          "Prawdziwe <strong>uwierzytelnianie wieloskładnikowe (MFA)</strong> wymaga co najmniej dwóch składników z różnych kategorii: coś, co wiesz (hasło/PIN), coś, co masz (klucz sprzętowy FIDO2/YubiKey, aplikacja TOTP) oraz coś, czym jesteś (biometria). Dwa hasła to nie jest MFA!"
        ],
        "bullets": [
          "<strong>Klucze sprzętowe FIDO2/WebAuthn:</strong> odporne na phishing, ponieważ kryptograficznie wiążą logowanie z konkretną domeną.",
          "<strong>Kody SMS:</strong> najsłabsza forma drugiego składnika (podatna na SIM swapping i przechwytywanie), choć wciąż lepsza niż samo hasło."
        ]
      },
      {
        "heading": "2. Kontrola dostępu (RBAC, ABAC) oraz pułapki OAuth i JWT",
        "paragraphs": [
          "W systemach stosujemy najczęściej <strong>RBAC (Role-Based Access Control)</strong> — uprawnienia przypisane do ról (np. Użytkownik, Moderator, Admin) — lub dokładniejszy <strong>ABAC (Attribute-Based Access Control)</strong>, uwzględniający dodatkowe atrybuty (np. dział, lokalizację, godzinę).",
          "Nowoczesne aplikacje korzystają z <strong>OAuth 2.0</strong> (delegowanie dostępu bez podawania hasła) oraz tokenów <strong>JWT (JSON Web Token)</strong>. Klasyczny błąd programistów to traktowanie JWT jako szyfrowanego sejfu — tymczasem standardowy JWT jest tylko zakodowany w Base64Url i podpisany cyfrowo, więc każdy może odczytać jego zawartość!"
        ]
      }
    ],
    "warning": "Brak kontroli autoryzacji na poziomie obiektu (IDOR / BOLA — np. zmiana `/api/faktura/101` na `/api/faktura/102` pozwala pobrać cudzy dokument) to od lat jedna z najczęstszych i najgroźniejszych luk w aplikacjach webowych i API.",
    "tip": "Nigdy nie wkładaj haseł ani sekretów do ładunku (payload) tokenu JWT — pamiętaj, że Base64 to kodowanie, a nie szyfrowanie."
  },
  {
    "id": 18,
    "module": "Moduł 4: Kryptografia i PKI",
    "title": "Kodowanie, haszowanie i szyfrowanie — różnice, które każdy myli (Base64 vs SHA-256 vs AES)",
    "summary": "Kiedy mamy do czynienia z odwracalnym kodowaniem, jednokierunkowym skrótem, a kiedy z szyfrowaniem z kluczem.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Trzy zupełnie różne operacje na danych",
        "paragraphs": [
          "Mylenie kodowania, haszowania i szyfrowania to jeden z najczęstszych błędów w IT — prowadzący wprost do groźnych wycieków danych. Każde z tych pojęć służy do zupełnie innego celu:",
          "<strong>Kodowanie (Encoding — np. Base64, URL-encoding, Hex)</strong> służy wyłącznie do bezpiecznego przesyłania lub zapisu danych w innym formacie znakowym. Nie używa żadnego klucza i każdy może je odwrócić w ułamku sekundy — <strong>kodowanie nie zapewnia żadnej poufności</strong>."
        ],
        "bullets": [
          "<strong>Haszowanie (Hashing — np. SHA-256, SHA-3, BLAKE3):</strong> funkcja jednokierunkowa zamieniająca dowolne dane w ciąg o stałej długości (skrót / cyfrowy odcisk palca). Nie da się jej matematycznie odwrócić; służy do weryfikacji integralności plików i (z użyciem soli) haseł.",
          "<strong>Szyfrowanie (Encryption — np. AES, ChaCha20, RSA):</strong> proces dwukierunkowy zapewniający poufność. Zamienia tekst jawny w szyfrogram przy użyciu klucza — odczytanie danych jest możliwe wyłącznie dla posiadacza właściwego klucza deszyfrującego."
        ]
      },
      {
        "heading": "2. Efekt lawinowy i przestarzałe algorytmy skrótu",
        "paragraphs": [
          "Dobra kryptograficzna funkcja skrótu wykazuje <strong>efekt lawinowy</strong>: zmiana choćby jednego bitu w pliku o wielkości 10 GB całkowicie zmienia wynikowy skrót SHA-256.",
          "Algorytmy <strong>MD5</strong> oraz <strong>SHA-1</strong> są kryptograficznie złamane (udowodniono praktyczne kolizje, czyli dwa różne pliki dające identyczny skrót) — nie wolno ich używać do podpisów cyfrowych ani weryfikacji bezpieczeństwa."
        ]
      }
    ],
    "warning": "Jeśli ktoś mówi, że „zaszyfrował dane w Base64” albo „odszyfrował hasz MD5” — myli pojęcia. Base64 to jawne kodowanie, a hasza się nie odszyfrowuje (można jedynie zgadnąć wejście metodą słownikową lub brute-force i porównać wynikowy skrót).",
    "tip": "Po pobraniu obrazu ISO systemu (np. Kali Linux lub Ubuntu) zawsze sprawdź jego sumę kontrolną `sha256sum`, aby upewnić się, że plik nie został uszkodzony ani podmieniony."
  },
  {
    "id": 19,
    "module": "Moduł 4: Kryptografia i PKI",
    "title": "Kryptografia symetryczna i asymetryczna — jak działa AES, RSA i krzywe eliptyczne (ECC)",
    "summary": "Wspólny klucz kontra para klucz publiczny/prywatny, tryby szyfrowania i wymiana kluczy.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Kryptografia symetryczna (AES, ChaCha20)",
        "paragraphs": [
          "W <strong>kryptografii symetrycznej</strong> ten sam tajny klucz służy zarówno do szyfrowania, jak i do deszyfrowania danych. Jest niezwykle szybka i wydajna — świetnie nadaje się do szyfrowania całych dysków (BitLocker, LUKS) oraz przesyłanego strumienia danych w sieci.",
          "Najważniejszym standardem jest dziś <strong>AES</strong> (z kluczami 128 lub 256 bitów), najlepiej w trybie uwierzytelnionym <strong>AES-GCM</strong> (który zapewnia jednocześnie poufność oraz integralność danych). Głównym wyzwaniem algorytmów symetrycznych jest bezpieczne przekazanie wspólnego klucza drugiej stronie."
        ],
        "bullets": [
          "<strong>Unikaj trybu AES-ECB:</strong> szyfruje identyczne bloki danych w identyczny sposób, przez co w szyfrogramie widać wzorce oryginału.",
          "<strong>Nonce / IV (Wektor inicjujący):</strong> losowa lub unikalna wartość dodawana do szyfrowania, dzięki której ten sam tekst zaszyfrowany dwa razy tym samym kluczem daje dwa zupełnie różne szyfrogramy."
        ]
      },
      {
        "heading": "2. Kryptografia asymetryczna (RSA, ECC) i szyfrowanie hybrydowe",
        "paragraphs": [
          "W <strong>kryptografii asymetrycznej</strong> każdy uczestnik ma matematycznie powiązaną parę kluczy: <strong>klucz publiczny</strong> (możesz go rozdać całemu światu) oraz <strong>klucz prywatny</strong> (pilnie strzeżony sekret). Co zaszyfrujesz kluczem publicznym odbiorcy, odszyfruje tylko jego klucz prywatny. Odwrotnie: to, co podpiszesz swoim kluczem prywatnym, każdy może zweryfikować Twoim kluczem publicznym.",
          "Ponieważ algorytmy asymetryczne (<strong>RSA</strong>, nowoczesne krzywe eliptyczne <strong>ECC / Ed25519 / X25519</strong>) są znacznie wolniejsze od symetrycznych, w praktyce (np. w HTTPS/TLS i SSH) stosuje się <strong>szyfrowanie hybrydowe</strong>: kryptografia asymetryczna (np. wymiana kluczy Diffie-Hellman / ECDHE) służy tylko do bezpiecznego uzgodnienia jednorazowego klucza sesyjnego, a właściwe dane lecą już błyskawicznym szyfrem symetrycznym AES lub ChaCha20."
        ]
      }
    ],
    "warning": "Nigdy nie pisz własnych algorytmów szyfrujących („security through obscurity”) i nie udostępniaj klucza prywatnego w repozytorium Git — wyciek klucza prywatnego natychmiast unieważnia całą ochronę kryptograficzną.",
    "tip": "Generując nowe klucze SSH na komputerze, wybieraj nowoczesny, szybki i bezpieczny algorytm krzywych eliptycznych: `ssh-keygen -t ed25519`."
  },
  {
    "id": 20,
    "module": "Moduł 4: Kryptografia i PKI",
    "title": "Infrastruktura klucza publicznego (PKI), certyfikaty X.509 i jak naprawdę działa TLS",
    "summary": "Łańcuch zaufania, urzędy CA, uzgadnianie połączenia TLS oraz dlaczego ignorowanie błędów certyfikatów jest groźne.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Skąd przeglądarka wie, że klucz publiczny naprawdę należy do banku?",
        "paragraphs": [
          "Samo szyfrowanie nie wystarczy, jeśli po drodze stoi atakujący (Man-in-the-Middle) i podsuwa Ci własny klucz publiczny. Problem potwierdzania tożsamości rozwiązuje <strong>PKI (Public Key Infrastructure)</strong> oraz cyfrowe certyfikaty w standardzie <strong>X.509</strong>.",
          "Certyfikat wiąże nazwę domeny (np. `twojbank.pl`) z jej kluczem publicznym i jest cyfrowo podpisany przez zaufany <strong>Urząd Certyfikacji (CA — Certificate Authority)</strong>, np. Let's Encrypt czy DigiCert. Twój system operacyjny i przeglądarka mają wbudowaną listę kilkudziesięciu głównych certyfikatów (Root CA)."
        ],
        "bullets": [
          "<strong>Łańcuch zaufania (Chain of Trust):</strong> Certyfikat serwera → Certyfikat pośredni (Intermediate CA) → Główny certyfikat (Root CA) w magazynie systemu.",
          "<strong>Weryfikacja przez przeglądarkę:</strong> sprawdza podpis CA, datę ważności certyfikatu, zgodność nazwy domeny (pole SAN) oraz status unieważnienia (CRL / OCSP)."
        ]
      },
      {
        "heading": "2. Uzgadnianie połączenia TLS 1.3 (TLS Handshake)",
        "paragraphs": [
          "W nowoczesnym protokole <strong>TLS 1.3</strong> nawiązanie bezpiecznego połączenia trwa zaledwie jedno pełne zapytanie i odpowiedź (1-RTT): klient i serwer wymieniają obsługiwane zestawy szyfrów (Cipher Suites) oraz parametry wymiany kluczy ECDHE, serwer przesyła swój certyfikat i podpisuje uzgodnienie kluczem prywatnym, po czym obie strony wyliczają identyczny klucz sesyjny i przechodzą na szyfrowaną komunikację.",
          "Dzięki mechanizmowi <strong>Perfect Forward Secrecy (PFS)</strong> nawet jeśli ktoś nagra dziś cały Twój zaszyfrowany ruch, a za rok wykradnie klucz prywatny z serwera, nie zdoła odszyfrować archiwalnych sesji."
        ]
      }
    ],
    "warning": "Kliknięcie „Zaawansowane → Kontynuuj mimo zagrożenia” przy czerwonym ostrzeżeniu o nieważnym certyfikacie w niezaufanej sieci Wi-Fi to dobrowolne wyłączenie ochrony przed podsłuchem Man-in-the-Middle.",
    "tip": "Kliknij ikonę kłódki/ustawień połączenia obok adresu dowolnej strony HTTPS w przeglądarce i obejrzyj szczegóły certyfikatu — zobaczysz wystawcę (CA), algorytm klucza oraz okres ważności."
  },
  {
    "id": 21,
    "module": "Moduł 4: Kryptografia i PKI",
    "title": "Przechowywanie haseł i zarządzanie sekretami — salting, bcrypt/Argon2 i najczęstsze błędy wdrożeniowe",
    "summary": "Dlaczego zwykły MD5/SHA256 nie wystarcza do haseł, jak działa sól i koszt obliczeniowy oraz gdzie trzymać klucze API.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Przechowywanie haseł i zarządzanie sekretami — salting, bcrypt/Argon2 i najczęstsze błędy wdrożeniowe). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 22,
    "module": "Moduł 5: Etyczny hacking, Kali Linux i OSINT",
    "title": "Prawo, etyka i zasady engagementu (RoE) — granica między testem a przestępstwem",
    "summary": "Zakres upoważnienia, pisemna zgoda, okno testowe, wyłączenia oraz odpowiedzialność karna i cywilna.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Prawo, etyka i zasady engagementu (RoE) — granica między testem a przestępstwem). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 23,
    "module": "Moduł 5: Etyczny hacking, Kali Linux i OSINT",
    "title": "Metodyka testów penetracyjnych — fazy od rekonesansu po raportowanie",
    "summary": "Przebieg rzetelnego pentestu, dokumentowanie dowodów (PoC) i pisanie raportu użytecznego dla programistów.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Metodyka testów penetracyjnych — fazy od rekonesansu po raportowanie). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 24,
    "module": "Moduł 5: Etyczny hacking, Kali Linux i OSINT",
    "title": "Środowisko narzędziowe (Kali Linux) — jak świadomie korzystać z narzędzi zamiast klikać na ślepo",
    "summary": "Zrozumienie co narzędzie robi w sieci i systemie, zamiast ślepego uruchamiania gotowych skryptów.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Środowisko narzędziowe (Kali Linux) — jak świadomie korzystać z narzędzi zamiast klikać na ślepo). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 25,
    "module": "Moduł 5: Etyczny hacking, Kali Linux i OSINT",
    "title": "Pasywny i aktywny OSINT — zbieranie informacji o domenach, infrastrukturze i wyciekach",
    "summary": "Biały wywiad z otwartych źródeł, certyfikaty CT, DNS, metadane i higiena informacji o organizacji.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Pasywny i aktywny OSINT — zbieranie informacji o domenach, infrastrukturze i wyciekach). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 26,
    "module": "Moduł 5: Etyczny hacking, Kali Linux i OSINT",
    "title": "Skanowanie sieci i enumeracja usług — Nmap, banery, wersje i identyfikacja celów",
    "summary": "Odkrywanie aktywnych hostów, otwartych portów, wersji usług oraz mapowanie punktów wejścia.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Skanowanie sieci i enumeracja usług — Nmap, banery, wersje i identyfikacja celów). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 27,
    "module": "Moduł 5: Etyczny hacking, Kali Linux i OSINT",
    "title": "Enumeracja SMB, SNMP, LDAP i katalogów sieciowych — gdzie najczęściej wyciekają informacje",
    "summary": "Praktyczne wyliczanie udziałów sieciowych, użytkowników i konfiguracji w sieci lokalnej.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Enumeracja SMB, SNMP, LDAP i katalogów sieciowych — gdzie najczęściej wyciekają informacje). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 28,
    "module": "Moduł 5: Etyczny hacking, Kali Linux i OSINT",
    "title": "Skanery podatności vs ręczna weryfikacja — jak odróżniać realną lukę od false positive",
    "summary": "Jak działają skanery (OpenVAS, Nessus, Nuclei) i dlaczego wynik skanera to dopiero punkt wyjścia.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Skanery podatności vs ręczna weryfikacja — jak odróżniać realną lukę od false positive). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 29,
    "module": "Moduł 6: Bezpieczeństwo aplikacji webowych (OWASP)",
    "title": "Architektura nowoczesnej aplikacji webowej i praca z proxy przechwytującym (Burp Suite / OWASP ZAP)",
    "summary": "Przechwytywanie, modyfikacja i powtarzanie żądań HTTP/HTTPS podczas testów bezpieczeństwa.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Architektura nowoczesnej aplikacji webowej i praca z proxy przechwytującym (Burp Suite / OWASP ZAP)). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 30,
    "module": "Moduł 6: Bezpieczeństwo aplikacji webowych (OWASP)",
    "title": "SQL Injection (SQLi) — jak działają zapytania bazodanowe i jak skutecznie je parametryzować",
    "summary": "Mechanizm wstrzykiwania zapytań SQL, rodzaje SQLi oraz obrona przez Prepared Statements.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (SQL Injection (SQLi) — jak działają zapytania bazodanowe i jak skutecznie je parametryzować). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 31,
    "module": "Moduł 6: Bezpieczeństwo aplikacji webowych (OWASP)",
    "title": "Cross-Site Scripting (XSS) — Reflected, Stored i DOM-based oraz Content Security Policy (CSP)",
    "summary": "Wykonywanie złośliwego kodu w przeglądarce ofiary i wielowarstwowa ochrona przed XSS.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Cross-Site Scripting (XSS) — Reflected, Stored i DOM-based oraz Content Security Policy (CSP)). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 32,
    "module": "Moduł 6: Bezpieczeństwo aplikacji webowych (OWASP)",
    "title": "CSRF, CORS i błędy w obsłudze ciasteczek — dlaczego przeglądarka wysyła żądania w imieniu ofiary",
    "summary": "Zrozumienie Same-Origin Policy, błędnej konfiguracji CORS oraz ochrony przed CSRF.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (CSRF, CORS i błędy w obsłudze ciasteczek — dlaczego przeglądarka wysyła żądania w imieniu ofiary). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 33,
    "module": "Moduł 6: Bezpieczeństwo aplikacji webowych (OWASP)",
    "title": "Broken Access Control i IDOR — przejmowanie cudzych zasobów przez manipulację identyfikatorami",
    "summary": "Najczęstsza kategoria luk w OWASP Top 10: błędy autoryzacji obiektów i funkcji.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Broken Access Control i IDOR — przejmowanie cudzych zasobów przez manipulację identyfikatorami). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 34,
    "module": "Moduł 6: Bezpieczeństwo aplikacji webowych (OWASP)",
    "title": "SSRF, Path Traversal i nieufne przesyłanie plików (File Upload)",
    "summary": "Wymuszanie żądań z serwera, wychodzenie poza katalog główny oraz ryzyko wgrywania plików.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (SSRF, Path Traversal i nieufne przesyłanie plików (File Upload)). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 35,
    "module": "Moduł 6: Bezpieczeństwo aplikacji webowych (OWASP)",
    "title": "Bezpieczeństwo REST API, GraphQL i JWT — nadmierne udostępnianie danych i brak limitów zapytań",
    "summary": "Specyfika podatności nowoczesnych API oraz bezpieczna weryfikacja tokenów JWT.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Bezpieczeństwo REST API, GraphQL i JWT — nadmierne udostępnianie danych i brak limitów zapytań). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 36,
    "module": "Moduł 7: Bezpieczeństwo sieci, Active Directory i Chmury",
    "title": "Firewalle, IDS/IPS, WAF i segmentacja sieci — projektowanie obrony warstwowej (Defense in Depth)",
    "summary": "Filtrowanie ruchu stanowego, wykrywanie sygnatur i anomalii oraz izolowanie krytycznych zasobów.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Firewalle, IDS/IPS, WAF i segmentacja sieci — projektowanie obrony warstwowej (Defense in Depth)). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 37,
    "module": "Moduł 7: Bezpieczeństwo sieci, Active Directory i Chmury",
    "title": "Bezpieczeństwo Wi-Fi (WPA2/WPA3), VPN (WireGuard/OpenVPN) i bezpieczny dostęp zdalny",
    "summary": "Ochrona sieci bezprzewodowych, szyfrowane tunele oraz ryzyko publicznych hotspotów.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Bezpieczeństwo Wi-Fi (WPA2/WPA3), VPN (WireGuard/OpenVPN) i bezpieczny dostęp zdalny). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 38,
    "module": "Moduł 7: Bezpieczeństwo sieci, Active Directory i Chmury",
    "title": "Active Directory od podstaw — domeny, kontrolery, GPO, Kerberos i NTLM",
    "summary": "Jak działa firmowe środowisko Windows i dlaczego AD jest głównym celem ataków wewnątrz sieci.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Active Directory od podstaw — domeny, kontrolery, GPO, Kerberos i NTLM). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 39,
    "module": "Moduł 7: Bezpieczeństwo sieci, Active Directory i Chmury",
    "title": "Najczęstsze wektory ataków i obrony w Active Directory — Kerberoasting, delegacje i Tiering",
    "summary": "Zrozumienie nadużyć protokołów AD oraz segregacji uprawnień administracyjnych.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Najczęstsze wektory ataków i obrony w Active Directory — Kerberoasting, delegacje i Tiering). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 40,
    "module": "Moduł 7: Bezpieczeństwo sieci, Active Directory i Chmury",
    "title": "Bezpieczeństwo chmury (AWS/Azure/GCP) — model współdzielonej odpowiedzialności i IAM",
    "summary": "Gdzie kończy się odpowiedzialność dostawcy chmury, a zaczyna odpowiedzialność klienta.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Bezpieczeństwo chmury (AWS/Azure/GCP) — model współdzielonej odpowiedzialności i IAM). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 41,
    "module": "Moduł 8: Blue Team, SOC, SIEM i reagowanie na incydenty",
    "title": "Jak działa centrum operacji bezpieczeństwa (SOC) — poziomy L1/L2/L3, triage i eskalacja",
    "summary": "Codzienna praca analityka obrony, odsiewanie fałszywych alarmów i obsługa zgłoszeń.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Jak działa centrum operacji bezpieczeństwa (SOC) — poziomy L1/L2/L3, triage i eskalacja). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 42,
    "module": "Moduł 8: Blue Team, SOC, SIEM i reagowanie na incydenty",
    "title": "Logowanie zdarzeń i systemy SIEM — korelacja logów z Windows, Linux, firewalli i chmury",
    "summary": "Zbieranie i łączenie śladów z wielu źródeł w spójną oś czasu incydentu.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Logowanie zdarzeń i systemy SIEM — korelacja logów z Windows, Linux, firewalli i chmury). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 43,
    "module": "Moduł 8: Blue Team, SOC, SIEM i reagowanie na incydenty",
    "title": "EDR, XDR i analiza zachowań procesów — jak wykrywa się nowoczesne ataki bezplikowe",
    "summary": "Monitorowanie punktów końcowych, telemetria procesów i reagowanie na żywo.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (EDR, XDR i analiza zachowań procesów — jak wykrywa się nowoczesne ataki bezplikowe). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 44,
    "module": "Moduł 8: Blue Team, SOC, SIEM i reagowanie na incydenty",
    "title": "MITRE ATT&CK i Cyber Kill Chain — mapowanie taktyk, technik i procedur atakujących (TTP)",
    "summary": "Wspólny język obrony do analizy zachowań przeciwnika i wykrywania luk w detekcji.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (MITRE ATT&CK i Cyber Kill Chain — mapowanie taktyk, technik i procedur atakujących (TTP)). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 45,
    "module": "Moduł 8: Blue Team, SOC, SIEM i reagowanie na incydenty",
    "title": "Reagowanie na incydenty (Incident Response) — przygotowanie, izolacja, eradykacja i odtworzenie",
    "summary": "Spokojne działanie krok po kroku podczas ataku ransomware lub wycieku danych.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Reagowanie na incydenty (Incident Response) — przygotowanie, izolacja, eradykacja i odtworzenie). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 46,
    "module": "Moduł 8: Blue Team, SOC, SIEM i reagowanie na incydenty",
    "title": "Podstawy informatyki śledczej (DFIR) i analizy złośliwego oprogramowania — pamięć RAM, dysk i IOC",
    "summary": "Zabezpieczanie dowodów, kolejność ulotności danych oraz bezpieczna statyczna analiza próbek.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Podstawy informatyki śledczej (DFIR) i analizy złośliwego oprogramowania — pamięć RAM, dysk i IOC). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 47,
    "module": "Moduł 9: Socjotechnika, GRC, kariera i plan działania",
    "title": "Socjotechnika i phishing — psychologia manipulacji oraz techniczna ochrona poczty (SPF, DKIM, DMARC)",
    "summary": "Jak działają kampanie phishingowe, jak je rozpoznawać i jak zabezpieczać domenę pocztową.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Socjotechnika i phishing — psychologia manipulacji oraz techniczna ochrona poczty (SPF, DKIM, DMARC)). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 48,
    "module": "Moduł 9: Socjotechnika, GRC, kariera i plan działania",
    "title": "Hardening systemów i zarządzanie podatnościami (Vulnerability Management) — od skanu do łatania",
    "summary": "Utwardzanie konfiguracji serwerów, priorytetyzacja CVSS i cykl życia poprawek.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Hardening systemów i zarządzanie podatnościami (Vulnerability Management) — od skanu do łatania). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 49,
    "module": "Moduł 9: Socjotechnika, GRC, kariera i plan działania",
    "title": "GRC w praktyce — ISO 27001, NIS2, RODO, ciągłość działania (BCP/DRP) i kopie zapasowe 3-2-1",
    "summary": "Dlaczego procedury, zgodność prawna i przetestowane backupy ratują firmę w kryzysie.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (GRC w praktyce — ISO 27001, NIS2, RODO, ciągłość działania (BCP/DRP) i kopie zapasowe 3-2-1). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 50,
    "module": "Moduł 9: Socjotechnika, GRC, kariera i plan działania",
    "title": "Ścieżki kariery, portfolio i 90-dniowy plan rozwoju w cyberbezpieczeństwie",
    "summary": "Red Team vs Blue Team vs AppSec vs GRC — jak budować praktyczne umiejętności i wejść do branży.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Ścieżki kariery, portfolio i 90-dniowy plan rozwoju w cyberbezpieczeństwie). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  }
];
