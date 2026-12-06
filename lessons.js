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
    "ready": true,
    "sections": [
      {
        "heading": "1. Dlaczego zwykły SHA-256 lub MD5 to za mało dla haseł?",
        "paragraphs": [
          "Zwykłe funkcje skrótu (takie jak MD5, SHA-1 czy nawet SHA-256) zostały zaprojektowane po to, aby działać <strong>maksymalnie szybko</strong>. Z perspektywy haszowania haseł to wada: na współczesnej karcie graficznej (GPU) lub klastrze można przetestować miliardy kombinacji na sekundę.",
          "Ponadto bez losowej <strong>soli (salt)</strong> dwóch użytkowników z tym samym hasłem (np. `Lato2026!`) ma identyczny hasz, co ułatwia masowe łamanie haseł i używanie wstępnie wyliczonych tablic (rainbow tables)."
        ],
        "bullets": [
          "<strong>Sól kryptograficzna (Salt):</strong> unikalna, losowa wartość generowana osobno dla każdego hasła i zapisywana obok hasza — sprawia, że nawet identyczne hasła mają zupełnie inne skróty.",
          "<strong>Koszt obliczeniowy (Work factor / Koszt pamięci):</strong> algorytmy haszowania haseł celowo spowalniają wyliczanie hasza i wymagają pamięci RAM, aby ataki siłowe były kosztowne."
        ]
      },
      {
        "heading": "2. Argon2id, bcrypt oraz zarządzanie sekretami",
        "paragraphs": [
          "Do haszowania haseł użytkowników stosujemy wyłącznie dedykowane funkcje: <strong>Argon2id</strong> (obecny rekomendowany standard, odporny na ataki GPU/ASIC dzięki wymogom pamięciowym) lub sprawdzone <strong>bcrypt</strong> (z odpowiednio dobranym kosztem).",
          "Równie ważne jest zarządzanie sekretami (klucze API, hasła do baz danych, klucze prywatne): nigdy nie wpisuj ich na sztywno w kodzie źródłowym ani w repozytorium Git. Korzystaj ze zmiennych środowiskowych na serwerze lub dedykowanych menedżerów sekretów (np. HashiCorp Vault, AWS Secrets Manager) i rotuj klucze."
        ]
      }
    ],
    "warning": "Wrzucenie klucza API, hasła do bazy lub klucza prywatnego do publicznego (a czasem nawet prywatnego) repozytorium Git to klasyczny błąd — boty skanują publiczne commity w czasie rzeczywistym, a samo usunięcie pliku w kolejnym commicie nie kasuje sekretu z historii repozytorium.",
    "tip": "Dodaj pliki lokalne z sekretami (np. `.env`) do `.gitignore`, a w repozytorium trzymaj wyłącznie przykładowy szablon `.env.example` z pustymi wartościami."
  },
  {
    "id": 22,
    "module": "Moduł 5: Etyczny hacking, Kali Linux i OSINT",
    "title": "Prawo, etyka i zasady engagementu (RoE) — granica między testem a przestępstwem",
    "summary": "Zakres upoważnienia, pisemna zgoda, okno testowe, wyłączenia oraz odpowiedzialność karna i cywilna.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Zgoda, zakres i Rules of Engagement (RoE)",
        "paragraphs": [
          "Testy penetracyjne, skanowanie portów czy próby włamania bez wyraźnego, udokumentowanego upoważnienia właściciela systemu są nielegalne i mogą skutkować odpowiedzialnością karną oraz cywilną — nawet jeśli „chciałeś tylko sprawdzić, czy strona jest bezpieczna” lub zgłaszasz błąd w dobrej wierze.",
          "Przed rozpoczęciem każdego profesjonalnego testu ustala się <strong>Rules of Engagement (RoE)</strong>: dokładny zakres adresów IP/domen (in-scope), systemy wyłączone z testów (out-of-scope), dozwolone okna czasowe, procedurę na wypadek awarii oraz kontakty alarmowe."
        ],
        "bullets": [
          "<strong>In-scope vs Out-of-scope:</strong> testujesz tylko to, na co masz pisemną zgodę — przypadkowe skanowanie sąsiedniego adresu IP dostawcy chmury może wyjść poza zakres.",
          "<strong>Ataki DoS i socjotechnika:</strong> testy obciążeniowe, wysyłanie phishingowych e-maili czy wejście fizyczne wymagają osobnych, wyraźnych zapisów w zgodzie."
        ]
      },
      {
        "heading": "2. Gdzie można legalnie ćwiczyć umiejętności ofensywne?",
        "paragraphs": [
          "Aby bezpiecznie i zgodnie z prawem rozwijać warsztat ofensywny, korzystaj z dedykowanych platform treningowych oraz własnych maszyn wirtualnych: TryHackMe, Hack The Box, PortSwigger Web Security Academy, OverTheWire czy lokalnie stawianych środowisk typu OWASP Juice Shop lub DVWA."
        ]
      }
    ],
    "warning": "Nigdy nie skanuj ani nie testuj cudzych serwerów, firm, uczelni czy losowych adresów IP z internetu bez wyraźnego upoważnienia i odpowiednich programów (np. oficjalnie zdefiniowanych programów bug bounty z jasno opisanym zakresem).",
    "tip": "Zawsze przechowuj w bezpiecznym miejscu kopię pisemnego zakresu testów (Scope / RoE) oraz weryfikuj, czy cel należy do środowiska treningowego lub objętego upoważnieniem."
  },
  {
    "id": 23,
    "module": "Moduł 5: Etyczny hacking, Kali Linux i OSINT",
    "title": "Metodyka testów penetracyjnych — fazy od rekonesansu po raportowanie",
    "summary": "Przebieg rzetelnego pentestu, dokumentowanie dowodów (PoC) i pisanie raportu użytecznego dla programistów.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Od rekonesansu po eksploatację i post-eksploatację",
        "paragraphs": [
          "Rzetelny test penetracyjny nie polega na bezmyślnym odpaleniu skanera i zrzucie surowego raportu. To uporządkowany proces, w którym każda kolejna faza opiera się na wnioskach z poprzedniej:",
          "1. <strong>Rekonesans (pasywny i aktywny)</strong> — poznanie celu, domen, usług i technologii. 2. <strong>Enumeracja i analiza podatności</strong> — znalezienie słabych punktów i ich ręczna weryfikacja. 3. <strong>Eksploatacja</strong> — bezpieczne potwierdzenie możliwości wykorzystania luki (Proof of Concept). 4. <strong>Post-eksploatacja i eskalacja</strong> — ocena realnego wpływu biznesowego (np. co atakujący może osiągnąć po wejściu do systemu). 5. <strong>Raportowanie i retest</strong> — opis błędu, dowody i konkretne rekomendacje naprawy."
        ],
        "bullets": [
          "<strong>Proof of Concept (PoC):</strong> minimalny, bezpieczny dowód, że luka rzeczywiście występuje i daje określony skutek — bez niszczenia danych produkcyjnych.",
          "<strong>Ocena wpływu (Impact) zamiast samego skanera:</strong> podatność o wysokim wyniku technicznym w izolowanym teście może mieć niższy priorytet niż błąd autoryzacji dający dostęp do danych wszystkich klientów."
        ]
      },
      {
        "heading": "2. Dobry raport techniczny i biznesowy",
        "paragraphs": [
          "Raport z testów czyta zarówno zarząd (który potrzebuje podsumowania ryzyk i priorytetów), jak i zespół techniczny (który potrzebuje dokładnych kroków odtworzenia, dotkniętych endpointów/hostów oraz jasnej instrukcji, jak naprawić przyczynę źródłową, a nie tylko objaw)."
        ]
      }
    ],
    "warning": "Wklejenie surowego wydruku ze skanera automatycznego bez sprawdzenia, czy podatność da się potwierdzić i jak wygląda w kontekście aplikacji, obniża wartość testu i marnuje czas zespołu naprawczego.",
    "tip": "Już od pierwszych ćwiczeń w labie rób notatki i zrzuty ekranu/żądań z każdego kroku — nawyk rzetelnego dokumentowania buduje świetne portfolio i ułatwia naukę."
  },
  {
    "id": 24,
    "module": "Moduł 5: Etyczny hacking, Kali Linux i OSINT",
    "title": "Środowisko narzędziowe (Kali Linux) — jak świadomie korzystać z narzędzi zamiast klikać na ślepo",
    "summary": "Zrozumienie co narzędzie robi w sieci i systemie, zamiast ślepego uruchamiania gotowych skryptów.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Narzędzie to wzmacniacz wiedzy, a nie zamiennik myślenia",
        "paragraphs": [
          "<strong>Kali Linux</strong> to dystrybucja oparta na Debianie, w której zgromadzono setki narzędzi do rekonesansu, skanowania sieci, testów aplikacji webowych, analizy pakietów czy informatyki śledczej.",
          "Pułapka początkujących polega na uruchamianiu gotowych skryptów lub narzędzi z internetu bez rozumienia, jakie pakiety wysyłają, jakie pliki modyfikują i dlaczego w ogóle działają. Gdy narzędzie zawiedzie lub pojawi się niestandardowy przypadek, osoba rozumiejąca protokoły i system poradzi sobie nadal — osoba „klikająca na ślepo” utknie."
        ],
        "bullets": [
          "<strong>Czytaj dokumentację i flagi (`--help`, `man`):</strong> zawsze sprawdzaj, co robi dana opcja (np. czy skan jest agresywny, czy wysyła dużo zapytań i może przeciążyć cel).",
          "<strong>Uważaj na cudze skrypty z internetu:</strong> nigdy nie uruchamiaj na swoim systemie nieznanych skryptów `curl ... | sudo bash` bez przejrzenia ich zawartości."
        ]
      },
      {
        "heading": "2. Higiena pracy w środowisku testowym",
        "paragraphs": [
          "Utrzymuj system i narzędzia w porządku, trzymaj notatki i wyniki z każdego ćwiczenia w osobnym katalogu projektu, a po zakończeniu pracy w laboratorium wyłączaj maszyny wirtualne i zamykaj otwarte tunele sieciowe."
        ]
      }
    ],
    "warning": "Ślepe uruchamianie głośnych lub agresywnych skanów (np. bez kontroli tempa lub z nieodpowiednimi skryptami) potrafi zawiesić wrażliwą usługę albo wygenerować potężny szum w logach i systemach wykrywania.",
    "tip": "Zanim użyjesz nowego narzędzia, przetestuj je najpierw na własnym lokalnym celu w laboratorium i obejrzyj jego ruch w Wiresharku lub `tcpdump`, żeby zobaczyć, jak działa pod spodem."
  },
  {
    "id": 25,
    "module": "Moduł 5: Etyczny hacking, Kali Linux i OSINT",
    "title": "Pasywny i aktywny OSINT — zbieranie informacji o domenach, infrastrukturze i wyciekach",
    "summary": "Biały wywiad z otwartych źródeł, certyfikaty CT, DNS, metadane i higiena informacji o organizacji.",
    "ready": true,
    "sections": [
      {
        "heading": "1. OSINT pasywny kontra aktywny",
        "paragraphs": [
          "<strong>OSINT (Open Source Intelligence)</strong> to pozyskiwanie i analiza informacji z publicznie dostępnych źródeł — bez włamywania się do systemów zamkniętych.",
          "<strong>Rekonesans pasywny</strong> nie wysyła pakietów bezpośrednio do testowanej infrastruktury celu (korzysta np. z publicznych baz DNS, dzienników Certificate Transparency, wyszukiwarek czy ogólnodostępnych profili). <strong>Rekonesans aktywny</strong> wchodzi już w bezpośrednią interakcję z zasobami celu (np. zapytania do serwerów DNS celu, skanowanie portów, sprawdzanie publicznych katalogów) — co w środowiskach produkcyjnych jest łatwo widoczne w logach i systemach IDS/WAF."
        ],
        "bullets": [
          "<strong>Certificate Transparency (CT logs):</strong> publiczne dzienniki wydanych certyfikatów TLS — często ujawniają nazwy subdomen (np. `vpn.`, `staging.`, `dev.`), zanim jeszcze pojawią się w wynikach wyszukiwarek.",
          "<strong>Rekordy DNS i WHOIS:</strong> pozwalają zmapować infrastrukturę pocztową, dostawców chmury i powiązane domeny.",
          "<strong>Metadane w plikach publicznych:</strong> dokumenty PDF, DOCX czy obrazy udostępniane w sieci mogą zawierać autorów, wersje oprogramowania lub ścieżki wewnętrzne."
        ]
      },
      {
        "heading": "2. Perspektywa obrońcy (Attack Surface Management)",
        "paragraphs": [
          "Te same techniki OSINT wykorzystuje zespół obrony, aby spojrzeć na własną organizację oczami napastnika: czy nie zapomniano wyłączyć starej subdomeny z aplikacją testową, czy w publicznych repozytoriach nie wiszą klucze lub konfiguracje, a czy pracownicy nie ujawniają w sieci zbyt wielu szczegółów o architekturze firmy."
        ]
      }
    ],
    "warning": "Pasywność kończy się w momencie, gdy zaczniesz wysyłać zapytania lub pakiety bezpośrednio w stronę infrastruktury celu. W prawdziwych testach zawsze pilnuj, czy dana aktywność mieści się w dozwolonym zakresie i czasie.",
    "tip": "Zadbaj o własną higienę cyfrową: włącz MFA wszędzie, używaj menedżera haseł, nie publikuj prywatnych danych ani kluczy w sieci i regularnie sprawdzaj ustawienia prywatności kont."
  },
  {
    "id": 26,
    "module": "Moduł 5: Etyczny hacking, Kali Linux i OSINT",
    "title": "Skanowanie sieci i enumeracja usług — Nmap, banery, wersje i identyfikacja celów",
    "summary": "Odkrywanie aktywnych hostów, otwartych portów, wersji usług oraz mapowanie punktów wejścia.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Odkrywanie hostów i skanowanie portów w Nmap",
        "paragraphs": [
          "Po ustaleniu zakresu adresów IP kolejnym krokiem w laboratorium lub autoryzowanym audycie sieciowym jest rozpoznanie, które hosty odpowiadają, jakie mają otwarte porty i jakie usługi na nich działają.",
          "<strong>Nmap</strong> pozwala łączyć różne techniki sondowania: wykrywanie żywych hostów, skanowanie portów TCP/UDP, odpytywanie banerów oraz wykrywanie wersji usług i systemu operacyjnego."
        ],
        "bullets": [
          "<strong>Odkrywanie hostów (np. `-sn`):</strong> sprawdza, które adresy IP w podsieci odpowiadają na sondy bez pełnego skanowania portów.",
          "<strong>Skanowanie portów (`-sS` SYN scan, `-sT` TCP connect, `-p-` wszystkie 65535 portów TCP):</strong> pozwala nie przeoczyć usług działających na portach niestandardowych (np. `8443` zamiast `443`).",
          "<strong>Wykrywanie wersji (`-sV`) i skryptów domyślnych (`-sC`):</strong> pomaga zidentyfikować konkretne oprogramowanie i jego wersję — ale zawsze trzeba pamiętać, że baner można zmodyfikować lub ukryć."
        ]
      },
      {
        "heading": "2. Interpretacja wyników: open, closed i filtered",
        "paragraphs": [
          "Nmap nie zgaduje — wnioskuje na podstawie odpowiedzi sieciowych. Stan <strong>open</strong> oznacza, że usługa na danym porcie przyjmuje połączenia; <strong>closed</strong> oznacza, że host odpowiedział odmową (port zamknięty, ale stos sieciowy hosta żyje); <strong>filtered</strong> oznacza brak jednoznacznej odpowiedzi lub komunikat błędu sieciowego — najczęściej przez firewall albo filtrowanie pakietów po drodze."
        ]
      }
    ],
    "warning": "Skanowanie portów na pełnej prędkości w nieprzygotowanej sieci potrafi wywołać alarmy w IDS/IPS, zablokować Twój adres IP na firewallu, a w skrajnych przypadkach zakłócić działanie niestabilnych usług. W labie zawsze kontroluj zakres i tempo skanowania.",
    "tip": "Zapisuj wyniki skanowania w wielu formatach naraz (`-oA nazwa_pliku` w Nmapie wygeneruje format normalny, XML i greppowalny), żeby łatwo wrócić do danych później."
  },
  {
    "id": 27,
    "module": "Moduł 5: Etyczny hacking, Kali Linux i OSINT",
    "title": "Enumeracja SMB, SNMP, LDAP i katalogów sieciowych — gdzie najczęściej wyciekają informacje",
    "summary": "Praktyczne wyliczanie udziałów sieciowych, użytkowników i konfiguracji w sieci lokalnej.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Gdzie kryją się cenne informacje w sieci wewnętrznej?",
        "paragraphs": [
          "Sam otwarty port (np. 445 dla SMB, 161 dla SNMP, 389/636 dla LDAP) mówi tylko tyle, że usługa nasłuchuje. Prawdziwa enumeracja polega na sprawdzeniu, jakie zasoby, nazwy użytkowników, udziały sieciowe lub dane konfiguracyjne usługa udostępnia.",
          "W sieciach firmowych i laboratoryjnych częstym problemem są udziały sieciowe <strong>SMB</strong> z dostępem anonimowym lub dla zbyt szerokiej grupy, domyślne/słabe wspólnoty (community strings) w <strong>SNMP</strong> czy nadmiernie otwarte zapytania do katalogów <strong>LDAP</strong>."
        ],
        "bullets": [
          "<strong>SMB (porty 139/445):</strong> udostępnianie plików i drukarek w Windows/Samba — czasem zawierają skrypty logowania, kopie zapasowe lub konfiguracje z hasłami.",
          "<strong>SNMP (port 161/UDP):</strong> służy do monitorowania urządzeń sieciowych — jeśli nie jest zabezpieczony (np. SNMPv3 z uwierzytelnianiem i szyfrowaniem), potrafi ujawnić informacje o interfejsach, ruchu i konfiguracji."
        ]
      },
      {
        "heading": "2. Obrona przed nadmierną enumeracją",
        "paragraphs": [
          "Wyłączaj nieużywane protokoły i udziały, blokuj anonimowy dostęp do zasobów, stosuj silne uwierzytelnianie (np. SMB signing, SNMPv3, LDAPS) oraz ograniczaj dostęp sieciowy do usług administracyjnych wyłącznie do uprawnionych stacji zarządzających."
        ]
      }
    ],
    "warning": "Katalogi sieciowe i współdzielone dyski często stają się „skrzynką skarbów” z zapomnianymi plikami `hasla.txt`, konfiguracjami VPN czy starymi skryptami — regularny przegląd uprawnień do udziałów to podstawa higieny sieciowej.",
    "tip": "Podczas porządkowania udziałów sieciowych szukaj nie tylko plików wrażliwych, ale przede wszystkim sprawdź, kto ma prawo zapisu w każdym katalogu udostępnionym."
  },
  {
    "id": 28,
    "module": "Moduł 5: Etyczny hacking, Kali Linux i OSINT",
    "title": "Skanery podatności vs ręczna weryfikacja — jak odróżniać realną lukę od false positive",
    "summary": "Jak działają skanery (OpenVAS, Nessus, Nuclei) i dlaczego wynik skanera to dopiero punkt wyjścia.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Co potrafi skaner podatności, a czego nie widzi?",
        "paragraphs": [
          "Automatyczne skanery podatności (np. OpenVAS, Nessus, Nuclei) potrafią szybko przeszukać dziesiątki lub setki hostów pod kątem znanych sygnatur, wersji oprogramowania czy typowych błędnych konfiguracji.",
          "Jednak skaner ma dwa duże ograniczenia: potrafi zgłaszać <strong>False Positives</strong> (fałszywe alarmy — np. na podstawie samego numeru wersji z banera, gdy dystrybucja już wgrała poprawkę bezpieczeństwa) oraz <strong>False Negatives</strong> (przepuszcza luki — szczególnie błędy logiki biznesowej, złożone łańcuchy autoryzacji czy podatności ukryte za uwierzytelnianiem)."
        ],
        "bullets": [
          "<strong>False Positive:</strong> narzędzie twierdzi, że luka istnieje, ale w rzeczywistości nie da się jej wykorzystać.",
          "<strong>False Negative:</strong> narzędzie nie zgłasza luki, mimo że podatność w systemie lub aplikacji istnieje."
        ]
      },
      {
        "heading": "2. Ręczna weryfikacja i priorytetyzacja napraw",
        "paragraphs": [
          "Każdy ważny wynik skanera należy zweryfikować: sprawdzić, czy poprawka jest już zainstalowana, czy podatny komponent jest faktycznie osiągalny i używany, a następnie ocenić realne ryzyko dla organizacji — zamiast łatać „na ślepo” wszystko według samej liczby CVSS."
        ]
      }
    ],
    "warning": "Poleganie wyłącznie na automatycznym skanerze podatności daje złudne poczucie bezpieczeństwa: „zielony raport” nie oznacza braku luk w logice aplikacji ani braku podatności zero-day lub błędów konfiguracji uprawnień.",
    "tip": "Po każdym skanowaniu wybierz 3–5 najważniejszych pozycji i prześledź je ręcznie od początku do końca — nauczysz się w ten sposób czytać mechanikę podatności zamiast polegać na automacie."
  },
  {
    "id": 29,
    "module": "Moduł 6: Bezpieczeństwo aplikacji webowych (OWASP)",
    "title": "Architektura nowoczesnej aplikacji webowej i praca z proxy przechwytującym (Burp Suite / OWASP ZAP)",
    "summary": "Przechwytywanie, modyfikacja i powtarzanie żądań HTTP/HTTPS podczas testów bezpieczeństwa.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Jak działa aplikacja webowa i proxy HTTP/HTTPS?",
        "paragraphs": [
          "Współczesna aplikacja webowa to zazwyczaj frontend w przeglądarce (HTML, CSS, JavaScript, SPA/React), backend (API REST/GraphQL, logika biznesowa, uwierzytelnianie) oraz warstwa danych (bazy relacyjne/NoSQL, cache, pamięci obiektowe).",
          "<strong>Proxy przechwytujące</strong> (np. Burp Suite lub OWASP ZAP) ustawia się pomiędzy przeglądarką a serwerem: przechwytuje każde żądanie HTTP/HTTPS, pozwala podejrzeć jego pełną treść, zmienić parametr, nagłówek lub metodę i wysłać zmodyfikowane żądanie do serwera."
        ],
        "bullets": [
          "<strong>Przechwytywanie i modyfikacja w locie:</strong> pozwala sprawdzić, co dzieje się, gdy zmienisz wartość w formularzu, nagłówek lub ciasteczko już po kliknięciu przycisku w przeglądarce.",
          "<strong>Powtarzanie żądań (Repeater):</strong> idealne do testowania pojedynczego żądania z różnymi danymi wejściowymi i obserwowania odpowiedzi serwera."
        ]
      },
      {
        "heading": "2. Konfiguracja certyfikatu proxy w środowisku testowym",
        "paragraphs": [
          "Aby proxy mogło podejrzeć ruch HTTPS z Twojego środowiska testowego, przeglądarka lub system w maszynie laboratoryjnej musi ufać certyfikatowi CA wygenerowanemu przez to proxy. Nigdy nie instaluj certyfikatów testowych narzędzi w zaufanym magazynie prywatnego systemu pracy na co dzień."
        ]
      }
    ],
    "warning": "Zawsze sprawdzaj, czy w proxy nie masz włączonego „Intercept” na stałe, gdy przeglądasz inne karty — wstrzymane żądania mogą sprawiać wrażenie, że strony „zawiesiły się” i przestały ładować.",
    "tip": "Przeanalizuj w proxy zwykłe logowanie do aplikacji treningowej: zobaczysz krok po kroku, jakie parametry lecą w żądaniu, jak wraca ciasteczko lub token i jak zachowuje się serwer przy błędnym haśle."
  },
  {
    "id": 30,
    "module": "Moduł 6: Bezpieczeństwo aplikacji webowych (OWASP)",
    "title": "SQL Injection (SQLi) — jak działają zapytania bazodanowe i jak skutecznie je parametryzować",
    "summary": "Mechanizm wstrzykiwania zapytań SQL, rodzaje SQLi oraz obrona przez Prepared Statements.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Jak powstaje SQL Injection?",
        "paragraphs": [
          "<strong>SQL Injection (SQLi)</strong> pojawia się wtedy, gdy aplikacja buduje zapytanie do bazy danych przez zwykłe sklejanie ciągów znaków (konkatenację) z danymi pochodzącymi od użytkownika.",
          "Jeśli wejście użytkownika zawiera znaki sterujące języka SQL (np. cudzysłów `'` lub komentarz), interpreter bazy danych może potraktować fragment danych jako część polecenia SQL — co pozwala zmienić logikę zapytania, odczytać dane z innych tabel, a w skrajnych przypadkach (w zależności od konfiguracji i uprawnień bazy) zmodyfikować dane lub przejąć kontrolę nad serwerem."
        ],
        "bullets": [
          "<strong>In-band SQLi:</strong> wynik zapytania lub komunikat błędu bazy wraca bezpośrednio w odpowiedzi aplikacji.",
          "<strong>Blind SQLi (ślepe):</strong> aplikacja nie wypisuje danych ani błędów wprost, ale można wywnioskować prawdę lub fałsz po zachowaniu strony (boolean-based) albo opóźnieniu odpowiedzi (time-based)."
        ]
      },
      {
        "heading": "2. Skuteczna obrona: parametryzacja zapytań (Prepared Statements)",
        "paragraphs": [
          "Jedynym w pełni niezawodnym fundamentem ochrony przed SQLi jest <strong>parametryzacja zapytań (Prepared Statements / bindowanie parametrów)</strong> — niezależnie od tego, czy piszesz czysty SQL, czy korzystasz z bezpiecznego ORM. Wtedy struktura zapytania kompilowana jest osobno, a wartość parametru traktowana jest wyłącznie jako literalna dana, nigdy jako kod SQL."
        ]
      }
    ],
    "warning": "Ukrywanie komunikatów błędów bazy danych na ekranie użytkownika jest dobrą praktyką produkcyjną (nie ujawnia szczegółów struktury), ale samo w sobie nie naprawia SQL Injection — dziura nadal istnieje, jeśli zapytanie jest sklejane z danych wejściowych.",
    "tip": "Tam, gdzie składnia SQL nie pozwala na zwykłe parametryzowanie (np. dynamiczna nazwa kolumny `ORDER BY`), używaj sztywnej białej listy (allowlist) dozwolonych nazw zamiast wklejać surowe wejście użytkownika."
  },
  {
    "id": 31,
    "module": "Moduł 6: Bezpieczeństwo aplikacji webowych (OWASP)",
    "title": "Cross-Site Scripting (XSS) — Reflected, Stored i DOM-based oraz Content Security Policy (CSP)",
    "summary": "Wykonywanie złośliwego kodu w przeglądarce ofiary i wielowarstwowa ochrona przed XSS.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Trzy główne odmiany XSS",
        "paragraphs": [
          "<strong>Cross-Site Scripting (XSS)</strong> występuje wtedy, gdy aplikacja pozwala wstrzyknąć złośliwy kod (najczęściej JavaScript), który następnie wykonuje się w przeglądarce innego użytkownika w kontekście danej domeny.",
          "Ponieważ skrypt działa w kontekście zalogowanej sesji ofiary na tej stronie, może próbować wyczytać wrażliwe dane z interfejsu, wykonać akcje w imieniu użytkownika, podmienić formularz lub (jeśli brakuje flagi `HttpOnly`) sięgnąć po ciasteczka."
        ],
        "bullets": [
          "<strong>Reflected XSS (odzwierciedlony):</strong> dane wejściowe z żądania (np. parametr w URL) są natychmiast odbijane w odpowiedzi serwera bez odpowiedniego zakodowania.",
          "<strong>Stored XSS (trwały):</strong> złośliwy ładunek zapisuje się na serwerze (np. w komentarzu, profilu lub wiadomości) i wykonuje u każdego, kto wyświetli ten wpis.",
          "<strong>DOM-based XSS:</strong> podatność powstaje po stronie klienta w JavaScriptcie, gdy niebezpieczne źródło danych (np. `location.hash`) trafia do niebezpiecznego ujścia (sink, np. `innerHTML`)."
        ]
      },
      {
        "heading": "2. Obrona przed XSS: kodowanie kontekstowe i CSP",
        "paragraphs": [
          "Podstawą obrony jest <strong>kodowanie kontekstowe (output encoding)</strong> dopasowane do miejsca, w którym ląduje dana (treść HTML, atrybut, kontekst JS) oraz bezpieczne API po stronie frontendu (np. unikanie `innerHTML` na rzecz `textContent` lub bezpiecznych mechanizmów frameworków).",
          "Dodatkową warstwą obronną jest nagłówek <strong>Content-Security-Policy (CSP)</strong>, który ogranicza, skąd przeglądarka może ładować i wykonywać skrypty oraz blokuje niezaufany kod inline."
        ]
      }
    ],
    "warning": "Próba filtrowania samego słowa `<script>` czarną listą niemal zawsze zawodzi — w HTML i JavaScript istnieje mnóstwo innych sposobów wywołania kodu (np. atrybuty zdarzeń, inne tagi lub różne kodowania znaków).",
    "tip": "Testując XSS w laboratorium, traktuj samo wyświetlenie prostego `alert()` jako sygnał, że kod wykonał się w kontekście strony, a następnie zastanów się nad realnym skutkiem w danej aplikacji."
  },
  {
    "id": 32,
    "module": "Moduł 6: Bezpieczeństwo aplikacji webowych (OWASP)",
    "title": "CSRF, CORS i błędy w obsłudze ciasteczek — dlaczego przeglądarka wysyła żądania w imieniu ofiary",
    "summary": "Zrozumienie Same-Origin Policy, błędnej konfiguracji CORS oraz ochrony przed CSRF.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Same-Origin Policy (SOP) kontra CSRF",
        "paragraphs": [
          "Przeglądarka automatycznie dołącza ciasteczka przypisane do danej domeny przy wysyłaniu żądań do tej domeny — nawet jeśli żądanie zostało zainicjowane ze strony otwartej w innej karcie.",
          "<strong>CSRF (Cross-Site Request Forgery)</strong> polega na tym, że złośliwa strona nakłania przeglądarkę zalogowanego użytkownika do wysłania niepożądanego żądania (np. zmiany adresu e-mail lub ustawień) do docelowej aplikacji, która ufa wyłącznie temu, że przyszło ciasteczko sesyjne."
        ],
        "bullets": [
          "<strong>Ochrona przed CSRF:</strong> tokeny anty-CSRF powiązane z sesją użytkownika w żądaniach zmieniających stan oraz odpowiedni atrybut ciasteczka `SameSite` (`Lax` lub `Strict`).",
          "<strong>Zasada:</strong> żądania `GET` nie powinny wywoływać trwałych zmian stanu (np. usuwania zasobów czy przelewów)."
        ]
      },
      {
        "heading": "2. CORS — kiedy przeglądarka pozwala czytać odpowiedź innej domenie?",
        "paragraphs": [
          "<strong>Same-Origin Policy (SOP)</strong> chroni przed tym, aby skrypt na `evil.com` odczytał odpowiedź z `bank.pl`. Mechanizm <strong>CORS (Cross-Origin Resource Sharing)</strong> pozwala serwerowi za pomocą nagłówków (np. `Access-Control-Allow-Origin`) świadomie otworzyć dostęp dla wybranych zaufanych źródeł.",
          "Błąd pojawia się wtedy, gdy serwer bezmyślnie odbija dowolny nagłówek `Origin` jako zaufany i jednocześnie ustawia `Access-Control-Allow-Credentials: true` — wtedy złośliwa strona może odczytać wrażliwe dane z API w imieniu zalogowanego użytkownika."
        ]
      }
    ],
    "warning": "Nie łącz dynamicznego odbijania nagłówka `Origin` z `Access-Control-Allow-Credentials: true` — sprawdzaj pochodzenie żądania względem ścisłej białej listy zaufanych domen.",
    "tip": "Pamiętaj o różnicy: CORS decyduje o tym, czy skrypt w przeglądarce może **odczytać** odpowiedź z innego originu, a CSRF dotyczy **wysłania** żądania z dołączonymi poświadczeniami."
  },
  {
    "id": 33,
    "module": "Moduł 6: Bezpieczeństwo aplikacji webowych (OWASP)",
    "title": "Broken Access Control i IDOR — przejmowanie cudzych zasobów przez manipulację identyfikatorami",
    "summary": "Najczęstsza kategoria luk w OWASP Top 10: błędy autoryzacji obiektów i funkcji.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Czym jest Broken Access Control i IDOR?",
        "paragraphs": [
          "<strong>Broken Access Control</strong> (błędy kontroli dostępu) to sytuacja, w której użytkownik może uzyskać dostęp do zasobów lub wykonać funkcje, do których nie ma uprawnień. Jedną z najbardziej znanych odmian tego problemu jest <strong>IDOR (Insecure Direct Object Reference)</strong>.",
          "Klasyczny przykład IDOR: aplikacja pobiera profil lub fakturę na podstawie identyfikatora w URL/parametrze (`/api/users/42/orders`), ale sprawdza jedynie, czy użytkownik jest zalogowany — nie sprawdza zaś, czy rekord `42` naprawdę należy do tego zalogowanego użytkownika."
        ],
        "bullets": [
          "<strong>Poziom obiektu (BOLA / IDOR):</strong> dostęp do cudzego rekordu po zmianie ID, UUID lub parametru w żądaniu.",
          "<strong>Poziom funkcji (BFLA):</strong> zwykły użytkownik wywołuje endpoint administracyjny (np. `DELETE /api/users/10` lub `POST /api/admin/export`), bo aplikacja ukryła przycisk w UI, ale nie sprawdziła roli po stronie serwera."
        ]
      },
      {
        "heading": "2. Jak skutecznie naprawiać błędy kontroli dostępu?",
        "paragraphs": [
          "Kontrola dostępu musi być wymuszana <strong>po stronie serwera przy każdym żądaniu</strong> i opierać się na tożsamości ustalonej w sesji/tokenie, a nie na danych przesyłanych przez klienta. Domyślną polityką powinno być <strong>deny by default</strong> (odmowa, jeśli nie ma jawnego zezwolenia)."
        ]
      }
    ],
    "warning": "Ukrycie przycisku lub linku w interfejsie użytkownika (np. w Reactcie czy HTML) to nie jest kontrola dostępu — każdy może wysłać żądanie do API bezpośrednio, np. w konsoli lub narzędziu testowym.",
    "tip": "Podczas testów własnej aplikacji zawsze załóż dwa konta o tym samym poziomie uprawnień (np. Użytkownik A i Użytkownik B) i spróbuj odczytać lub zmodyfikować zasób Użytkownika B jako Użytkownik A."
  },
  {
    "id": 34,
    "module": "Moduł 6: Bezpieczeństwo aplikacji webowych (OWASP)",
    "title": "SSRF, Path Traversal i nieufne przesyłanie plików (File Upload)",
    "summary": "Wymuszanie żądań z serwera, wychodzenie poza katalog główny oraz ryzyko wgrywania plików.",
    "ready": true,
    "sections": [
      {
        "heading": "1. SSRF (Server-Side Request Forgery) i Path Traversal",
        "paragraphs": [
          "W ataku <strong>SSRF</strong> to <strong>serwer aplikacji</strong> (a nie przeglądarka użytkownika) wykonuje żądanie sieciowe pod adres URL lub host podany albo zmodyfikowany przez użytkownika (np. przy pobieraniu awatara z linku, podglądzie linku czy webhooku). Ponieważ serwer często znajduje się wewnątrz sieci prywatnej lub ma dostęp do metadanych chmury, atakujący może spróbować odpytać usługi wewnętrzne, do których z zewnątrz nie ma dostępu.",
          "<strong>Path Traversal (Directory Traversal)</strong> występuje, gdy aplikacja składa ścieżkę do pliku z wejścia użytkownika bez właściwej normalizacji i weryfikacji katalogu bazowego — użycie sekwencji takich jak `../` pozwala wtedy odczytać (lub nadpisać) pliki poza przeznaczonym katalogiem."
        ],
        "bullets": [
          "<strong>Obrona przed SSRF:</strong> ścisła biała lista dozwolonych domen/hostów, blokada połączeń do adresów wewnętrznych/loopback/metadanych po rozwiązaniu DNS oraz wyłączenie niepotrzebnych schematów URL.",
          "<strong>Obrona przed Path Traversal:</strong> rozwiązuj pełną ścieżkę kanoniczną (`realpath`) i sprawdź, czy zaczyna się od katalogu bazowego, albo odwołuj się do plików przez bezpieczne identyfikatory."
        ]
      },
      {
        "heading": "2. Bezpieczne przesyłanie plików (File Upload)",
        "paragraphs": [
          "Formularze wgrywania plików są groźne, gdy aplikacja ufa nazwie pliku lub rozszerzeniu przesłanemu przez użytkownika, przechowuje pliki w katalogu publicznie wykonywalnym na serwerze albo bez limitów rozmiaru i skanowania trafiają one do dalszego przetwarzania."
        ]
      }
    ],
    "warning": "Weryfikacja samego rozszerzenia w nazwie pliku (np. `.jpg`) nie wystarcza: pliki wgrywane przez użytkowników przechowuj poza katalogiem wykonywalnym, nadawaj im losowe nazwy po stronie serwera, serwuj z odpowiednimi nagłówkami i ograniczaj rozmiary.",
    "tip": "Zwróć uwagę na tzw. DNS rebinding przy ochronie przed SSRF — adres domenowy musi być sprawdzany w taki sposób, aby nie wskazywał na zasoby wewnętrzne w chwili faktycznego połączenia."
  },
  {
    "id": 35,
    "module": "Moduł 6: Bezpieczeństwo aplikacji webowych (OWASP)",
    "title": "Bezpieczeństwo REST API, GraphQL i JWT — nadmierne udostępnianie danych i brak limitów zapytań",
    "summary": "Specyfika podatności nowoczesnych API oraz bezpieczna weryfikacja tokenów JWT.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Typowe słabości w REST API i GraphQL",
        "paragraphs": [
          "Współczesne aplikacje komunikują się głównie przez API (REST, GraphQL). Częstym problemem jest <strong>nadmierne udostępnianie danych (excessive data exposure)</strong>: endpoint zwraca cały obiekt z bazy danych (w tym np. pola wewnętrzne, hasze, adresy czy flagi), a frontend tylko ukrywa część pól na ekranie.",
          "W <strong>GraphQL</strong> dodatkowym wyzwaniem są głęboko zagnieżdżone zapytania mogące obciążyć serwer oraz nadmiernie otwarta introspekcja (introspection) na produkcji, która ułatwia poznanie całego schematu API."
        ],
        "bullets": [
          "<strong>Rate limiting (ograniczanie liczby zapytań):</strong> chroni logowanie, reset hasła, wysyłanie kodów czy kosztowne endpointy przed brute-force i nadużyciami.",
          "<strong>Mass assignment (masowe przypisywanie):</strong> gdy aplikacja automatycznie wiąże pola z JSON-a wprost z modelem bazy danych, atakujący może dopisać pole takie jak `\"isAdmin\": true`."
        ]
      },
      {
        "heading": "2. Bezpieczna weryfikacja JWT (JSON Web Token)",
        "paragraphs": [
          "Przy weryfikacji JWT serwer musi zawsze zweryfikować podpis kryptograficzny przy użyciu właściwego klucza i jawnie wymaganego algorytmu (nigdy nie ufać nagłówkowi `alg` przesłanemu przez klienta), a także sprawdzić czas ważności (`exp`), wystawcę (`iss`) i odbiorcę (`aud`)."
        ]
      }
    ],
    "warning": "Brak limitu zapytań (rate limit) na endpointach logowania, rejestracji, odzyskiwania konta czy kodów weryfikacyjnych otwiera drogę do automatycznego zgadywania i wyczerpywania zasobów.",
    "tip": "Zawsze projektuj osobne modele odpowiedzi (DTO / serializery) dla każdego endpointu API, zamiast zwracać bezpośrednio surowy rekord z bazy danych."
  },
  {
    "id": 36,
    "module": "Moduł 7: Bezpieczeństwo sieci, Active Directory i Chmury",
    "title": "Firewalle, IDS/IPS, WAF i segmentacja sieci — projektowanie obrony warstwowej (Defense in Depth)",
    "summary": "Filtrowanie ruchu stanowego, wykrywanie sygnatur i anomalii oraz izolowanie krytycznych zasobów.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Defense in Depth i segmentacja sieci",
        "paragraphs": [
          "<strong>Defense in Depth (obrona warstwowa)</strong> polega na tym, że bezpieczeństwo nie opiera się na jednym murze — jeśli atakujący ominie lub złamie jedną warstwę, napotyka kolejne kontrole: segmentację sieci, firewalle, systemy wykrywania/zapobiegania, twardą konfigurację hostów, MFA i monitoring.",
          "<strong>Segmentacja sieci</strong> dzieli infrastrukturę na mniejsze strefy (np. strefa z publicznymi serwerami WWW / DMZ, sieć pracowników, sieć serwerów bazodanowych, sieć zarządzania) i ogranicza ruch między nimi. Dzięki temu przejęcie pojedynczego komputera biurowego nie daje automatycznie swobodnego dostępu do baz danych czy kontrolerów domeny."
        ],
        "bullets": [
          "<strong>DMZ (Strefa zdemilitaryzowana):</strong> wydzielona podsieć na usługi wystawione na internet — jeśli serwer WWW w DMZ zostanie przejęty, nie ma bezpośredniej drogi do sieci wewnętrznej.",
          "<strong>Domyślna odmowa (Default Deny):</strong> reguły firewalla powinny zezwalać wyłącznie na konkretny, uzasadniony ruch (źródło, cel, port, protokół) i blokować resztę."
        ]
      },
      {
        "heading": "2. Firewall stanowy, IDS/IPS oraz WAF",
        "paragraphs": [
          "<strong>Firewall stanowy (Stateful Firewall)</strong> śledzi stan połączeń (np. czy pakiet należy do już nawiązanego połączenia TCP), a nowoczesne firewalle nowej generacji (NGFW) analizują też aplikacje i tożsamość. <strong>IDS (Intrusion Detection System)</strong> wykrywa i alarmuje o podejrzanej aktywności (na podstawie sygnatur lub anomalii), a <strong>IPS (Intrusion Prevention System)</strong> może aktywnie blokować lub zrywać podejrzany ruch w locie.",
          "<strong>WAF (Web Application Firewall)</strong> chroni ruch HTTP/HTTPS przed typowymi atakami na aplikacje webowe (np. SQLi, XSS, path traversal). WAF to jednak uzupełnienie bezpiecznego kodu, a nie jego zamiennik — ataki można nieraz próbować maskować kodowaniem, a obejście reguł WAF bywa możliwe."
        ]
      }
    ],
    "warning": "Reguła typu „Allow Any → Any” (często spotykana po nieudanych próbach uruchomienia aplikacji) niweczy sens firewalla i otwiera drogę ruchu bocznego (lateral movement) po przejęciu jednego hosta.",
    "tip": "Projektując reguły dostępu między strefami, zawsze zapisuj je w formie: [Strefa źródłowa] → [Strefa docelowa] : [Port/Protokół] + [Cel biznesowy]."
  },
  {
    "id": 37,
    "module": "Moduł 7: Bezpieczeństwo sieci, Active Directory i Chmury",
    "title": "Bezpieczeństwo Wi-Fi (WPA2/WPA3), VPN (WireGuard/OpenVPN) i bezpieczny dostęp zdalny",
    "summary": "Ochrona sieci bezprzewodowych, szyfrowane tunele oraz ryzyko publicznych hotspotów.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Bezpieczeństwo sieci bezprzewodowych: WPA2, WPA3 i pułapki Wi-Fi",
        "paragraphs": [
          "W sieciach bezprzewodowych kluczowe jest szyfrowanie i uwierzytelnianie. Starsze protokoły <strong>WEP</strong> i <strong>TKIP</strong> są dawno złamane i nie wolno ich używać. Standardem jest <strong>WPA2</strong> (najlepiej z AES / CCMP), a nowszym i bardziej odpornym rozwiązaniem jest <strong>WPA3</strong> (m.in. ochrona przed offline dictionary attack na uzgadnianie klucza dzięki SAE).",
          "W firmach stosuje się często <strong>WPA2/WPA3-Enterprise (802.1X)</strong>, gdzie każdy użytkownik ma własne poświadczenia lub certyfikat (np. RADIUS), zamiast jednego wspólnego hasła Wi-Fi dla wszystkich. W publicznych sieciach Wi-Fi (kawiarnie, lotniska, hotele) ruch jest w zasięgu innych osób, a napastnik może postawić fałszywy punkt dostępowy (<strong>Evil Twin</strong>)."
        ],
        "bullets": [
          "<strong>WPA2-Personal (PSK):</strong> wspólne hasło — słabe hasło pozwala spróbować odgadnąć je offline po przechwyceniu wymiany kluczy.",
          "<strong>Publiczne Wi-Fi:</strong> zawsze traktuj jak sieć niezaufaną; pilnuj HTTPS i korzystaj ze sprawdzonego VPN-a."
        ]
      },
      {
        "heading": "2. VPN (WireGuard, OpenVPN) i bezpieczny dostęp zdalny",
        "paragraphs": [
          "<strong>VPN (Virtual Private Network)</strong> tworzy szyfrowany tunel między urządzeniem zdalnym a siecią prywatną lub internetem. Współczesny <strong>WireGuard</strong> wyróżnia się prostą, audytowalną bazą kodu i wysoką wydajnością, a <strong>OpenVPN</strong> to sprawdzony, elastyczny standard działający w wielu środowiskach (często na UDP).",
          "W dostępie zdalnym do infrastruktury firmowej kluczowe jest silne uwierzytelnianie (MFA, certyfikaty, klucze) oraz unikanie bezpośredniego wystawiania paneli administracyjnych (takich jak RDP na porcie 3389 czy SSH bez kluczy/MFA) na otwarty internet bez dodatkowych warstw ochrony (np. VPN, Zero Trust / bastion)."
        ]
      }
    ],
    "warning": "Wystawienie niezabezpieczonego lub słabo chronionego portu RDP (3389) bezpośrednio do publicznego internetu to jeden z najczęstszych punktów wejścia dla ataków siłowych i grup ransomware.",
    "tip": "W pracy zdalnej łącz się z zasobami wewnętrznymi wyłącznie przez oficjalny VPN lub dedykowaną bramę dostępu z włączonym MFA — nigdy przez przypadkowe darmowe proxy lub nieznane tunelery."
  },
  {
    "id": 38,
    "module": "Moduł 7: Bezpieczeństwo sieci, Active Directory i Chmury",
    "title": "Active Directory od podstaw — domeny, kontrolery, GPO, Kerberos i NTLM",
    "summary": "Jak działa firmowe środowisko Windows i dlaczego AD jest głównym celem ataków wewnątrz sieci.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Czym jest Active Directory i dlaczego jest tak ważne?",
        "paragraphs": [
          "<strong>Active Directory (AD)</strong> to usługa katalogowa firmy Microsoft, która centralnie zarządza tożsamościami (użytkownikami, komputerami, grupami) oraz politykami w sieci opartej na systemach Windows. Serwerem zarządzającym bazą AD jest <strong>Domain Controller (DC)</strong>.",
          "Jeśli atakujący przejmie konto <strong>Domain Admin</strong> (administratora domeny), zyskuje kontrolę nad komputerami i zasobami w całej domenie AD — dlatego w atakach wewnątrz sieci niemal każdy cel prowadzi właśnie do przejęcia AD."
        ],
        "bullets": [
          "<strong>Jednostki organizacyjne (OU) i GPO (Group Policy Objects):</strong> pozwalają centralnie wdrażać ustawienia bezpieczeństwa, oprogramowanie, reguły zapory czy skrypty na setkach lub tysiącach komputerów.",
          "<strong>Grupy uprawnień:</strong> przypisuj uprawnienia do ról/grup, a nie bezpośrednio do pojedynczych kont, i regularnie sprawdzaj członków grup uprzywilejowanych."
        ]
      },
      {
        "heading": "2. Kerberos i NTLM w pigułce",
        "paragraphs": [
          "W domenie Windows uwierzytelnianie opiera się przede wszystkim na protokole <strong>Kerberos</strong> (używa biletów: TGT — Ticket Granting Ticket oraz TGS — Ticket Granting Service wydawanych przez KDC na kontrolerze domeny) oraz starszym <strong>NTLM</strong> (wyzwanie–odpowiedź oparte na haszach NTLM).",
          "<strong>NTLM</strong> ma poważne ograniczenia bezpieczeństwa (m.in. podatność na ataki relay, gdy nie wymusza się podpisywania/ochrony sesji, np. SMB signing) — dlatego organizacje dążą do ograniczania NTLM i opierania się na Kerberosie oraz nowoczesnym uwierzytelnianiu."
        ]
      }
    ],
    "warning": "Włączenie SMB signing na serwerach i stacjach roboczych oraz ograniczanie przestarzałego NTLM to jedne z najważniejszych kroków chroniących domenę przed atakami relay i przechwytywaniem uwierzytelniania w sieci lokalnej.",
    "tip": "Zrozumienie różnicy między kontem lokalnym (na konkretnym komputerze) a kontem domenowym (w Active Directory) to podstawa — lokalny admin na laptopie X nie jest automatycznie adminem na laptopie Y ani w całej domenie."
  },
  {
    "id": 39,
    "module": "Moduł 7: Bezpieczeństwo sieci, Active Directory i Chmury",
    "title": "Najczęstsze wektory ataków i obrony w Active Directory — Kerberoasting, delegacje i Tiering",
    "summary": "Zrozumienie nadużyć protokołów AD oraz segregacji uprawnień administracyjnych.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Kerberoasting, AS-REP Roasting i nadużycia delegacji",
        "paragraphs": [
          "W Active Directory usługi działające pod kontami użytkowników (z ustawionym SPN — Service Principal Name) mogą być celem ataku <strong>Kerberoasting</strong>: każdy zwykły uwierzytelniony użytkownik domeny może poprosić kontroler domeny o bilet TGS dla danej usługi, a bilet ten jest zaszyfrowany haszem konta usługowego — jeśli konto usługowe ma słabe hasło, można próbować je złamać offline.",
          "Podobnie <strong>AS-REP Roasting</strong> dotyczy kont, dla których wyłączono wymóg preautentykacji Kerberos. Z kolei błędnie skonfigurowane <strong>delegacje</strong> (zwłaszcza unconstrained delegation — nieograniczona delegacja) pozwalają przejąć lub nadużyć bilety innych użytkowników łączących się z podatnym serwerem."
        ],
        "bullets": [
          "<strong>Silne hasła lub gMSA:</strong> dla kont usługowych stosuj długie, losowe hasła albo <strong>Group Managed Service Accounts (gMSA)</strong>, które automatycznie rotują hasła.",
          "<strong>Ograniczaj delegacje:</strong> unikaj unconstrained delegation; stosuj constrained delegation tylko tam, gdzie jest niezbędna, i pilnuj flagi „Sensitive account / Cannot be delegated” na kontach uprzywilejowanych."
        ]
      },
      {
        "heading": "2. Model Tiering (warstwowanie uprawnień) i ochrona poświadczeń",
        "paragraphs": [
          "Klasyczny błąd w AD to logowanie się kontem Domain Admin na zwykłym komputerze użytkownika lub stacji, z której przegląda się internet i pocztę — jeśli taki komputer zostanie przejęty, poświadczenia lub sesje admina mogą zostać przechwycone w pamięci albo z lokalnych sesji.",
          "<strong>Model Tiering</strong> dzieli infrastrukturę na warstwy (np. Tier 0: kontrolery domeny i tożsamość; Tier 1: serwery aplikacji/danych; Tier 2: stacje robocze użytkowników) i zabrania „przechodzenia” poświadczeń z wyższej warstwy na niższą."
        ]
      }
    ],
    "warning": "Nigdy nie używaj konta Domain Admin do codziennej pracy, przeglądania internetu ani logowania się na zwykłe stacje robocze — każde takie logowanie zwiększa szansę przejęcia całej domeny.",
    "tip": "Pamiętaj o zasadzie: „Atakujący włamują się przez systemy, a obrońcy wygrywają dzięki tożsamości i porządkowi w uprawnieniach” — regularny audyt grup uprzywilejowanych i kont usługowych daje ogromny efekt."
  },
  {
    "id": 40,
    "module": "Moduł 7: Bezpieczeństwo sieci, Active Directory i Chmury",
    "title": "Bezpieczeństwo chmury (AWS/Azure/GCP) — model współdzielonej odpowiedzialności i IAM",
    "summary": "Gdzie kończy się odpowiedzialność dostawcy chmury, a zaczyna odpowiedzialność klienta.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Model współdzielonej odpowiedzialności (Shared Responsibility Model)",
        "paragraphs": [
          "W chmurze obliczeniowej (AWS, Microsoft Azure, Google Cloud) bezpieczeństwo to wspólna odpowiedzialność dostawcy i klienta — ale granica przesuwa się w zależności od modelu usługi (IaaS, PaaS, SaaS).",
          "Dostawca chmury odpowiada za <strong>bezpieczeństwo samej chmury</strong> (fizyczne centra danych, sprzęt, hipernadzorcy, warstwa sieciowa dostawcy). Klient odpowiada za <strong>bezpieczeństwo w chmurze</strong>: konfigurację tożsamości i dostępu, polityki sieciowe, szyfrowanie, aktualizacje systemów na maszynach wirtualnych oraz zabezpieczenie własnych aplikacji i danych."
        ],
        "bullets": [
          "<strong>IaaS (np. maszyny wirtualne EC2/VM):</strong> klient zarządza m.in. systemem operacyjnym, aplikacją, regułami sieciowymi i danymi.",
          "<strong>PaaS / SaaS:</strong> dostawca przejmuje więcej warstw infrastruktury i platformy, ale klient nadal odpowiada m.in. za uprawnienia użytkowników, konfigurację dostępu i dane."
        ]
      },
      {
        "heading": "2. IAM, publiczne zasoby i logi audytowe w chmurze",
        "paragraphs": [
          "W chmurze najczęstsze incydenty wynikają z błędnej konfiguracji, a nie z „włamania w dostawcę”: nadmiernie szerokich uprawnień w <strong>IAM (Identity and Access Management)</strong> (np. `*` na zasobach lub akcjach), wycieku kluczy dostępowych, publicznie wystawionych magazynów obiektów/baz danych (np. publiczny bucket S3) lub braku MFA na kontach uprzywilejowanych.",
          "Każda akcja w API chmury powinna być logowana (np. CloudTrail / Activity Log / Cloud Audit Logs) i monitorowana pod kątem nietypowych logowań, tworzenia nowych kluczy czy zmian w politykach IAM."
        ]
      }
    ],
    "warning": "W chmurze „domyślnie bezpieczne” nie zawsze oznacza „zamknięte na wszystko”. Zawsze sprawdzaj widoczność zasobów (publiczna vs prywatna), uprawnienia IAM oraz czy konto root/główne ma włączone MFA i nie jest używane do codziennej pracy.",
    "tip": "Włącz MFA na koncie głównym (root) od razu po założeniu konta chmurowego i dla codziennych zadań używaj osobnych kont/ról z najmniejszymi potrzebnymi uprawnieniami."
  },
  {
    "id": 41,
    "module": "Moduł 8: Blue Team, SOC, SIEM i reagowanie na incydenty",
    "title": "Jak działa centrum operacji bezpieczeństwa (SOC) — poziomy L1/L2/L3, triage i eskalacja",
    "summary": "Codzienna praca analityka obrony, odsiewanie fałszywych alarmów i obsługa zgłoszeń.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Czym jest SOC i jak działa podział na poziomy L1, L2 i L3?",
        "paragraphs": [
          "<strong>SOC (Security Operations Center)</strong> to zespół ludzi, procesów i technologii odpowiedzialny za ciągłe monitorowanie, wykrywanie, analizę i reagowanie na zagrożenia bezpieczeństwa w organizacji.",
          "W wielu zespołach SOC stosuje się podział na poziomy analityków (choć w mniejszych organizacjach role się przenikają): <strong>SOC L1</strong> prowadzi wstępny przegląd alertów (triage) i obsługuje typowe zdarzenia według procedur (playbooków); <strong>SOC L2</strong> pogłębia śledztwo, koreluje ślady z wielu systemów i potwierdza skalę incydentu; <strong>SOC L3</strong> zajmuje się złożonymi incydentami, threat huntingiem, analizą zaawansowanych technik lub złośliwego oprogramowania oraz udoskonalaniem reguł detekcji."
        ],
        "bullets": [
          "<strong>Triage (priorytetyzacja i wstępna ocena):</strong> szybkie ustalenie, czy alert to fałszywy alarm (False Positive), zwykła aktywność administracyjna (Benign True Positive) czy realny atak (True Positive).",
          "<strong>Playbook / Runbook:</strong> krok po kroku opisuje, co sprawdzić i jak zareagować na dany typ alertu (np. podejrzany phishing, alert antywirusa, nietypowe logowanie)."
        ]
      },
      {
        "heading": "2. Eskalacja, komunikacja i higiena pracy w SOC",
        "paragraphs": [
          "Dobry alert dla L2/L3 to nie hasło „coś się dzieje”, tylko konkretny kontekst: co dokładnie wywołało regułę, jakie hosty i konta biorą udział, jakie znaleziono wskaźniki (IOC / zachowania) oraz co już zostało sprawdzone.",
          "Największym wrogiem pracy w SOC jest <strong>zmęczenie alertami (alert fatigue)</strong> — zbyt wiele głośnych, niskiej jakości reguł zagłusza realne zagrożenia, dlatego strojenie reguł i utrzymywanie aktualnej wiedzy o środowisku są tak samo ważne jak samo reagowanie."
        ]
      }
    ],
    "warning": "Zamykanie alertu jako „false positive” bez sprawdzenia kontekstu hosta, konta i powiązanych zdarzeń to prosta droga do przeoczenia prawdziwego ataku, który wygląda na pierwszy rzut oka jak zwykły błąd.",
    "tip": "Ćwicząc rolę analityka SOC, zawsze odpowiadaj na 4 pytania: Kto? (konto/użytkownik), Skąd/Gdzie? (host/IP), Co dokładnie? (proces/zdarzenie/ruch) i Czy to jest typowe dla tego środowiska?"
  },
  {
    "id": 42,
    "module": "Moduł 8: Blue Team, SOC, SIEM i reagowanie na incydenty",
    "title": "Logowanie zdarzeń i systemy SIEM — korelacja logów z Windows, Linux, firewalli i chmury",
    "summary": "Zbieranie i łączenie śladów z wielu źródeł w spójną oś czasu incydentu.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Dlaczego jeden log to za mało i po co jest SIEM?",
        "paragraphs": [
          "Pojedynczy log rzadko opowiada całą historię. Firewall widzi połączenie sieciowe, serwer WWW widzi żądanie HTTP, stacja robocza widzi uruchomiony proces, a kontroler domeny widzi logowanie konta — dopiero zestawienie tych źródeł pozwala odtworzyć pełny przebieg ataku.",
          "<strong>SIEM (Security Information and Event Management)</strong> centralnie zbiera, normalizuje, przechowuje, przeszukuje i koreluje logi z wielu źródeł (systemy Windows/Linux, firewalle, proxy, serwery aplikacji, chmura) oraz generuje alerty na podstawie reguł korelacji."
        ],
        "bullets": [
          "<strong>Synchronizacja czasu (NTP):</strong> bez jednakowego, dokładnego czasu na wszystkich systemach odtworzenie kolejności zdarzeń w incydencie staje się koszmarem.",
          "<strong>Centralne logowanie:</strong> chroni dowody przed ich skasowaniem lub modyfikacją na przejętym hoście."
        ]
      },
      {
        "heading": "2. Jakie logi są najbardziej wartościowe w praktyce?",
        "paragraphs": [
          "Nie wszystkie logi mają równą wartość — nadmiar „szumu” bez kluczowych zdarzeń podnosi koszty i utrudnia szukanie. W praktyce bezcenne są m.in. logi uwierzytelniania (udane i nieudane logowania, nietypowe źródła/godziny), tworzenia procesów i linii poleceń, zmian w kontach/grupach/uprawnieniach, ruchu sieciowego oraz zdarzeń bezpieczeństwa w chmurze."
        ]
      }
    ],
    "warning": "Jeśli nie logujesz kluczowych zdarzeń (np. uruchamiania procesów z pełną linią poleceń czy logowań administracyjnych), najlepszy system SIEM nie wyczaruje danych, których nigdy nie zapisano.",
    "tip": "Przy analizie dowolnego incydentu zacznij od ułożenia prostej osi czasu (Timeline) w UTC z podaniem źródła każdego wpisu."
  },
  {
    "id": 43,
    "module": "Moduł 8: Blue Team, SOC, SIEM i reagowanie na incydenty",
    "title": "EDR, XDR i analiza zachowań procesów — jak wykrywa się nowoczesne ataki bezplikowe",
    "summary": "Monitorowanie punktów końcowych, telemetria procesów i reagowanie na żywo.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Od klasycznego antywirusa do EDR i XDR",
        "paragraphs": [
          "Tradycyjny antywirus opierał się głównie na sygnaturach znanych plików. Współczesne ataki często używają znanych, legalnych narzędzi systemowych (tzw. <strong>Living off the Land / LotL</strong>, np. PowerShell, WMI, narzędzia administracyjne), wykonują kod w pamięci lub modyfikują zachowanie procesów bez zostawiania klasycznego „wirusa” na dysku.",
          "<strong>EDR (Endpoint Detection and Response)</strong> działa jako agent na punkcie końcowym (stacji roboczej, serwerze) i zbiera bogatą telemetrię behawioralną: tworzenie procesów, zależności rodzic–dziecko, połączenia sieciowe, dostęp do pamięci innych procesów, modyfikacje rejestru czy plików — a także pozwala szybko izolować hosta z sieci lub ubić proces. <strong>XDR (Extended Detection and Response)</strong> rozszerza tę widoczność i korelację na kolejne warstwy (np. sieć, tożsamość, pocztę, chmurę)."
        ],
        "bullets": [
          "<strong>Drzewo procesów (Process Tree):</strong> nietypowe powiązania procesów (np. przeglądarka lub klient poczty uruchamiający powłokę lub skrypt) to klasyczny sygnał do sprawdzenia.",
          "<strong>Izolacja hosta:</strong> szybkie odcięcie zagrożonej maszyny od sieci (z zachowaniem połączenia do konsoli zarządzającej) hamuje rozprzestrzenianie się ataku."
        ]
      },
      {
        "heading": "2. Analiza zachowań bez paniki i pochopnego zabijania procesów",
        "paragraphs": [
          "Podczas analizy zdarzeń na punkcie końcowym patrz na całą sekwencję: co uruchomiło dany proces, z jakimi argumentami, jakim kontem, z jakimi plikami lub adresami IP się kontaktował i czy przed tym lub po tym pojawiły się inne anomalie."
        ]
      }
    ],
    "warning": "Wrażliwy agent EDR/XDR sam w sobie nie chroni przed błędami w konfiguracji uprawnień, brakiem aktualizacji ani nadmiernymi prawami użytkowników — to potężny czujnik i narzędzie reakcji, a nie magiczna tarcza.",
    "tip": "Zawsze zwracaj uwagę na pełną linię poleceń (command line) i katalog roboczy procesu — sama nazwa `powershell.exe` czy `python3` może oznaczać zarówno codzienną pracę administratora, jak i atak."
  },
  {
    "id": 44,
    "module": "Moduł 8: Blue Team, SOC, SIEM i reagowanie na incydenty",
    "title": "MITRE ATT&CK i Cyber Kill Chain — mapowanie taktyk, technik i procedur atakujących (TTP)",
    "summary": "Wspólny język obrony do analizy zachowań przeciwnika i wykrywania luk w detekcji.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Czym jest MITRE ATT&CK i czym są TTP?",
        "paragraphs": [
          "<strong>MITRE ATT&CK</strong> to baza wiedzy opisująca rzeczywiste zachowania przeciwników na podstawie zaobserwowanych ataków. Dzieli działania na <strong>Taktyki</strong> (cel, jaki atakujący chce osiągnąć w danym momencie, np. Initial Access, Execution, Persistence, Privilege Escalation, Credential Access, Lateral Movement, Exfiltration, Impact) oraz <strong>Techniki</strong> (jak ten cel osiąga, np. konkretne techniki użycia skryptów, zadań harmonogramu czy dostępu do poświadczeń).",
          "<strong>TTP (Tactics, Techniques, and Procedures)</strong> to najbardziej trwały poziom opisu przeciwnika — w przeciwieństwie do pojedynczego adresu IP czy hasza pliku, które napastnik może zmienić w minutę, zmiana sposobu działania i procedur wymaga od niego znacznie więcej wysiłku."
        ],
        "bullets": [
          "<strong>Cyber Kill Chain:</strong> klasyczny model faz ataku (m.in. rozpoznanie, uzbrojenie, dostarczenie, eksploatacja, instalacja, dowodzenie i kontrola/C2, realizacja celu) — pomocny do myślenia o przerywaniu łańcucha ataku na różnych etapach.",
          "<strong>Mapowanie detekcji:</strong> przypisując reguły SIEM/EDR do technik ATT&CK, zobaczysz, które etapy ataku masz dobrze pokryte, a gdzie są „martwe pola”."
        ]
      },
      {
        "heading": "2. Jak korzystać z ATT&CK w nauce i w pracy?",
        "paragraphs": [
          "Gdy czytasz opis incydentu lub raport z testów, spróbuj nazwać poszczególne kroki językiem taktyk i technik ATT&CK — to od razu porządkuje myślenie: jak atakujący wszedł, jak utrzymał dostęp, jak zdobył uprawnienia i do czego dążył."
        ]
      }
    ],
    "warning": "ATT&CK to macierz zachowań, a nie lista kontrolna, którą „odhacza się raz na zawsze” — nowe techniki i warianty pojawiają się stale, a priorytety należy dobierać do zagrożeń istotnych dla konkretnego środowiska.",
    "tip": "Wykorzystuj matrycę ATT&CK jako mapę do nauki: dla jednej techniki sprawdź jej opis, przykłady użycia oraz rekomendowane źródła logów i metody łagodzenia ryzyka."
  },
  {
    "id": 45,
    "module": "Moduł 8: Blue Team, SOC, SIEM i reagowanie na incydenty",
    "title": "Reagowanie na incydenty (Incident Response) — przygotowanie, izolacja, eradykacja i odtworzenie",
    "summary": "Spokojne działanie krok po kroku podczas ataku ransomware lub wycieku danych.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Fazy reagowania na incydenty (IR)",
        "paragraphs": [
          "Podczas realnego incydentu (np. infekcji ransomware, kompromitacji konta lub wycieku danych) najgorszym doradcą jest chaos i działanie „na oślep”. Standardowe metodyki (np. NIST) dzielą reagowanie na incydenty na fazy: <strong>Przygotowanie (Preparation)</strong>, <strong>Wykrywanie i analiza (Detection & Analysis)</strong>, <strong>Powstrzymanie, eradykacja i odtworzenie (Containment, Eradication & Recovery)</strong> oraz <strong>Działania poincydntowe (Post-Incident / Lessons Learned)</strong>.",
          "Najpierw zależy nam na <strong>powstrzymaniu (containment)</strong> rozprzestrzeniania się zagrożenia i zabezpieczeniu kluczowych dowodów, następnie na <strong>eradykacji</strong> (usunięciu przyczyny, złośliwych mechanizmów trwałości i załataniu luki), a potem na bezpiecznym <strong>odtworzeniu</strong> systemów z czystych źródeł."
        ],
        "bullets": [
          "<strong>Krótkoterminowe vs długoterminowe powstrzymanie:</strong> najpierw szybkie odcięcie zagrożonego hosta/konta, a potem trwałe zamknięcie drogi, którą atakujący wszedł i poruszał się po sieci.",
          "<strong>Komunikacja i kanał zapasowy:</strong> gdy padnie firmowa poczta lub komunikator, zespół IR musi mieć ustalony niezależny sposób kontaktu oraz aktualne kontakty alarmowe."
        ]
      },
      {
        "heading": "2. Po incydencie — wnioski bez szukania kozła ofiarnego",
        "paragraphs": [
          "Po opanowaniu sytuacji spisuje się dokładną oś czasu, ocenia skutki i wdraża usprawnienia: co zadziałało dobrze, co zawiodło, jakich logów brakowało i jakie zabezpieczenia trzeba poprawić, żeby ten sam wektor nie zadziałał ponownie."
        ]
      }
    ],
    "warning": "W pośpiechu podczas incydentu łatwo przez przypadek zniszczyć ślady w pamięci lub wysłać informację o wykryciu ataku kanałem, który atakujący już obserwuje — trzymaj się procedur, dokumentuj działania i konsultuj decyzje z zespołem IR.",
    "tip": "Przećwicz scenariusze na sucho (tzw. tabletop exercise) — omówienie na spokojnie „co robimy, gdy zaszyfruje się kluczowy serwer” oszczędza cenne godziny w prawdziwym kryzysie."
  },
  {
    "id": 46,
    "module": "Moduł 8: Blue Team, SOC, SIEM i reagowanie na incydenty",
    "title": "Podstawy informatyki śledczej (DFIR) i analizy złośliwego oprogramowania — pamięć RAM, dysk i IOC",
    "summary": "Zabezpieczanie dowodów, kolejność ulotności danych oraz bezpieczna statyczna analiza próbek.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Kolejność ulotności danych i zabezpieczanie dowodów (DFIR)",
        "paragraphs": [
          "<strong>DFIR (Digital Forensics and Incident Response)</strong> łączy informatykę śledczą z reagowaniem na incydenty. Kluczową zasadą jest zachowanie integralności dowodów (m.in. praca na kopiach/obrazach, liczenie haszy kryptograficznych, dokumentowanie każdego kroku) oraz uwzględnienie <strong>kolejności ulotności danych (order of volatility)</strong>.",
          "Najbardziej ulotne są dane w rejestrach CPU, pamięci podręcznej i <strong>pamięci RAM</strong> (aktywne procesy, połączenia sieciowe, klucze lub złośliwy kod działający wyłącznie w pamięci) — po wyłączeniu zasilania zawartość RAM znika, dlatego w wielu scenariuszach zrzut pamięci jest cenniejszy niż pochopne wyłączenie komputera."
        ],
        "bullets": [
          "<strong>Łańcuch powiernictwa (Chain of Custody):</strong> jasny zapis, skąd pochodzi dowód, kto go zabezpieczył, kiedy i jak weryfikowano jego integralność.",
          "<strong>IOC (Indicators of Compromise):</strong> wskaźniki kompromitacji (np. hasze plików, domeny/IP C2, klucze rejestru, ścieżki) — przydatne do szybkiego przeszukania środowiska, ale często krótkotrwałe, dlatego łączymy je z TTP."
        ]
      },
      {
        "heading": "2. Podstawy analizy malware: statyczna kontra dynamiczna",
        "paragraphs": [
          "<strong>Analiza statyczna</strong> bada plik bez jego uruchamiania (hasz, metadane, nagłówki, napisy/strings, ewentualna dekompilacja/disassemblacja). <strong>Analiza dynamiczna</strong> obserwuje zachowanie próbki podczas kontrolowanego uruchomienia w całkowicie odizolowanym środowisku laboratoryjnym (maszyna wirtualna bez dostępu do sieci produkcyjnej, z wyłączonymi folderami współdzielonymi i schowkiem)."
        ]
      }
    ],
    "warning": "Nigdy nie analizuj podejrzanych plików czy złośliwego oprogramowania na swoim głównym komputerze ani w sieci domowej/firmowej — zawsze używaj odizolowanego laboratorium i migawek (snapshotów).",
    "tip": "Już na poziomie podstawowej analizy statycznej sprawdzenie hasza pliku, jego rozmiaru, podpisu cyfrowego i widocznych ciągów znaków potrafi szybko odróżnić oczywisty śmieć od próbki wymagającej głębszego zbadania."
  },
  {
    "id": 47,
    "module": "Moduł 9: Socjotechnika, GRC, kariera i plan działania",
    "title": "Socjotechnika i phishing — psychologia manipulacji oraz techniczna ochrona poczty (SPF, DKIM, DMARC)",
    "summary": "Jak działają kampanie phishingowe, jak je rozpoznawać i jak zabezpieczać domenę pocztową.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Dlaczego socjotechnika działa i jak rozpoznawać phishing?",
        "paragraphs": [
          "<strong>Socjotechnika</strong> wykorzystuje ludzkie emocje i nawyki — pośpiech, strach, zaufanie do autorytetu, chęć pomocy czy ciekawość — aby skłonić ofiarę do kliknięcia złośliwego linku, podania hasła, zatwierdzenia fałszywego MFA albo wykonania przelewu/udostępnienia danych.",
          "Współczesny phishing coraz rzadziej wygląda jak koślawy spam z błędami językowymi — bywa spersonalizowany (spear phishing), podszywa się pod znane narzędzia, logowania lub procesy biznesowe i używa stron wyglądających identycznie jak prawdziwe serwisy. Dlatego kluczowe jest <strong>sprawdzanie faktycznego adresu docelowego (domeny)</strong>, weryfikacja nietypowych próśb niezależnym kanałem oraz odporne MFA (np. FIDO2/passkeys)."
        ],
        "bullets": [
          "<strong>Presja czasu i tajemnica:</strong> „pilne zablokowanie konta w 24h”, „nie dzwoń, tylko szybko potwierdź” — czerwona lampka, żeby zwolnić i sprawdzić.",
          "<strong>Fałszywe monity MFA (MFA fatigue / push bombing):</strong> wielokrotne żądania akceptacji logowania na telefonie, gdy Ty wcale się nie logujesz — nigdy nie klikaj „Zatwierdź”, żeby „święty spokój” mieć."
        ]
      },
      {
        "heading": "2. Techniczna ochrona poczty: SPF, DKIM i DMARC",
        "paragraphs": [
          "Aby utrudnić podszywanie się pod domenę w poczcie e-mail, konfiguruje się trzy mechanizmy oparte na rekordach DNS:"
        ],
        "bullets": [
          "<strong>SPF (Sender Policy Framework):</strong> określa w rekordzie TXT domeny, które serwery IP/hosty są uprawnione do wysyłania poczty w imieniu tej domeny.",
          "<strong>DKIM (DomainKeys Identified Mail):</strong> dodaje kryptograficzny podpis cyfrowy do wybranych nagłówków i treści wiadomości, pozwalając odbiorcy sprawdzić, czy wiadomość pochodzi z deklarowanej domeny i nie została zmieniona po drodze.",
          "<strong>DMARC (Domain-based Message Authentication, Reporting, and Conformance):</strong> łączy wyniki SPF i DKIM ze zgodnością domeny nadawcy, określa politykę co zrobić z wiadomościami niespełniającymi wymogów (np. `none`, `quarantine`, `reject`) oraz wysyła raporty o nadużyciach."
        ]
      }
    ],
    "warning": "Samo ustawienie polityki DMARC na `p=none` tylko raportuje problem — nie blokuje jeszcze fałszywych wiadomości; po zweryfikowaniu legalnych źródeł wysyłki należy dążyć do `p=quarantine` lub `p=reject`.",
    "tip": "Jeśli dostajesz nietypową wiadomość z prośbą o pilny przelew, zmianę numeru konta lub podanie danych, zweryfikuj to znanym, niezależnym numerem telefonu lub komunikatorem — nie używając danych kontaktowych z tej samej podejrzanej wiadomości."
  },
  {
    "id": 48,
    "module": "Moduł 9: Socjotechnika, GRC, kariera i plan działania",
    "title": "Hardening systemów i zarządzanie podatnościami (Vulnerability Management) — od skanu do łatania",
    "summary": "Utwardzanie konfiguracji serwerów, priorytetyzacja CVSS i cykl życia poprawek.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Hardening (utwardzanie) systemów i usług",
        "paragraphs": [
          "<strong>Hardening</strong> to systematyczne ograniczanie zbędnych funkcji, usług, kont i uprawnień w systemie operacyjnym, aplikacji lub urządzeniu sieciowym, aby zmniejszyć powierzchnię ataku i utrudnić atakującemu działanie po ewentualnym wejściu.",
          "W praktyce oznacza to m.in. usuwanie lub wyłączanie nieużywanych usług i portów, wyłączanie domyślnych/nieużywanych kont, egzekwowanie silnych haseł i MFA, bezpieczną konfigurację protokołów (wyłączenie starych wersji TLS/SMB/NTLM), włączenie zapory sieciowej i odpowiedniego logowania."
        ],
        "bullets": [
          "<strong>Benchmarki (np. CIS Benchmarks):</strong> gotowe, sprawdzone listy rekomendacji konfiguracyjnych dla konkretnych systemów i platform — warto dopasować je do realnych potrzeb środowiska, żeby nie zepsuć działania aplikacji."
        ]
      },
      {
        "heading": "2. Zarządzanie podatnościami (Vulnerability Management) — od wykrycia do łaty",
        "paragraphs": [
          "Zarządzanie podatnościami to ciągły proces: inwentaryzacja zasobów (nie można chronić tego, czego nie zna się w inwentarzu) → wykrywanie podatności (skanery, powiadomienia dostawców, audyty) → <strong>priorytetyzacja</strong> → wdrażanie poprawek (patching) lub obejść (workarounds) → weryfikacja po naprawie.",
          "Ocena <strong>CVSS</strong> opisuje techniczną wagę podatności, ale w praktyce priorytet zależy też od kontekstu: czy podatny system jest wystawiony na internet, czy ma już znane aktywne wykorzystanie w atakach (np. katalogi znanych wykorzystywanych luk, jak CISA KEV), jak krytyczne dane przetwarza i czy istnieje skuteczne obejście."
        ]
      }
    ],
    "warning": "Aktualizacje bezpieczeństwa należy wdrażać regularnie i sprawnie, ale na produkcji zawsze przydaje się środowisko testowe lub okno wdrożeniowe i kopia zapasowa — wadliwa łatka albo nieprzemyślana zmiana konfiguracji potrafi unieruchomić krytyczną usługę.",
    "tip": "Najlepszy skaner podatności nie pomoże, jeśli w firmie stoją „zapomniane” serwery lub aplikacje poza inwentarzem — zacznij od rzetelnej listy zasobów i ich właścicieli."
  },
  {
    "id": 49,
    "module": "Moduł 9: Socjotechnika, GRC, kariera i plan działania",
    "title": "GRC w praktyce — ISO 27001, NIS2, RODO, ciągłość działania (BCP/DRP) i kopie zapasowe 3-2-1",
    "summary": "Dlaczego procedury, zgodność prawna i przetestowane backupy ratują firmę w kryzysie.",
    "ready": true,
    "sections": [
      {
        "heading": "1. GRC (Governance, Risk, Compliance) oraz ISO 27001, NIS2 i RODO",
        "paragraphs": [
          "<strong>GRC (Ład, Zarządzanie Ryzykiem i Zgodność)</strong> spina bezpieczeństwo techniczne z celami biznesowymi, odpowiedzialnością zarządu, politykami i wymogami prawnymi. Bez procesów i odpowiedzialności nawet świetne narzędzia szybko przestają być aktualizowane i nadzorowane.",
          "W europejskim kontekście często spotkasz normę <strong>ISO/IEC 27001</strong> (system zarządzania bezpieczeństwem informacji — oparty na ciągłym doskonaleniu i zarządzaniu ryzykiem), dyrektywę <strong>NIS2</strong> (podnoszącą wymagania w zakresie zarządzania ryzykiem, zgłaszania incydentów i ciągłości działania dla kluczowych i ważnych sektorów) oraz <strong>RODO / GDPR</strong> (ochrona danych osobowych — m.in. minimalizacja danych, podstawa prawna, bezpieczeństwo przetwarzania, zgłaszanie naruszeń i prawa osób, których dane dotyczą)."
        ],
        "bullets": [
          "<strong>Dokumentacja ma służyć ludziom:</strong> krótkie, zrozumiałe i aktualne procedury (np. nadawania dostępu, obsługi incydentu, backupu) działają znacznie lepiej niż martwe dokumenty pisane wyłącznie „pod audyt”."
        ]
      },
      {
        "heading": "2. Ciągłość działania (BCP/DRP) i zasada kopii zapasowych 3-2-1",
        "paragraphs": [
          "<strong>BCP (Business Continuity Plan)</strong> i <strong>DRP (Disaster Recovery Plan)</strong> określają, jak organizacja utrzyma kluczowe procesy w trakcie awarii lub ataku oraz jak odtworzy systemy i dane w założonym czasie (kluczowe są tu wskaźniki <strong>RPO</strong> — jak dużo danych można stracić w czasie, oraz <strong>RTO</strong> — jak szybko usługa musi wrócić do działania).",
          "Podstawą odporności na awarie i ransomware jest zasada kopii zapasowych <strong>3-2-1</strong>: przechowuj co najmniej <strong>3</strong> kopie danych, na <strong>2</strong> różnych nośnikach/typach pamięci, z czego <strong>1</strong> kopia jest trzymana poza główną lokalizacją (off-site) — a dodatkowo w erze ransomware kluczowa jest <strong>odporność na modyfikację/usunięcie przez przejęte konto</strong> (np. kopie offline, air-gapped lub immutable / z blokadą niezmienności)."
        ]
      }
    ],
    "warning": "Kopia zapasowa podłączona stale na tym samym koncie administracyjnym lub bez testów odtwarzania może okazać się bezużyteczna w chwili kryzysu — backup, którego nigdy nie przetestowano pod kątem przywracania, to tylko założenie, a nie gwarancja.",
    "tip": "Przy projektowaniu backupu zawsze sprawdź dwa pytania: Ile godzin/minut danych stracimy przy odtworzeniu (RPO) i jak długo potrwa samo przywrócenie systemu (RTO)?"
  },
  {
    "id": 50,
    "module": "Moduł 9: Socjotechnika, GRC, kariera i plan działania",
    "title": "Ścieżki kariery, portfolio i 90-dniowy plan rozwoju w cyberbezpieczeństwie",
    "summary": "Red Team vs Blue Team vs AppSec vs GRC — jak budować praktyczne umiejętności i wejść do branży.",
    "ready": true,
    "sections": [
      {
        "heading": "1. Główne ścieżki w cyberbezpieczeństwie — co dla kogo?",
        "paragraphs": [
          "Cyberbezpieczeństwo to szeroka dziedzina i nie trzeba od razu znać wszystkiego naraz. Najpopularniejsze kierunki to <strong>Blue Team / SOC / DFIR</strong> (obrona, monitoring, analiza logów, reagowanie na incydenty), <strong>Red Team / Pentesting / Offensive Security</strong> (symulowanie ataków, szukanie podatności, testy bezpieczeństwa), <strong>AppSec / Product Security</strong> (bezpieczeństwo aplikacji, przegląd kodu, modelowanie zagrożeń, CI/CD), <strong>Cloud / Infrastructure Security</strong> oraz <strong>GRC</strong>.",
          "Warto pamiętać, że w cyberbezpieczeństwie rzadko startuje się zupełnie bez podstaw IT — solidna znajomość sieci, systemów Windows/Linux i sposobu działania aplikacji daje ogromną przewagę na starcie."
        ],
        "bullets": [
          "<strong>Blue Team / SOC:</strong> dobra ścieżka na wejście, jeśli lubisz śledztwa, logi, systemy i reagowanie na zdarzenia.",
          "<strong>Red Team / Pentesting:</strong> wymaga cierpliwości, dociekliwości, szacunku dla prawa i zasad RoE oraz dużej praktyki w laboratoriach.",
          "<strong>AppSec / Chmura:</strong> świetne połączenie, jeśli lubisz programowanie, architekturę lub automatyzację."
        ]
      },
      {
        "heading": "2. Portfolio zamiast pustych deklaracji oraz 90-dniowy plan działania",
        "paragraphs": [
          "Zamiast wymieniać dziesiątki narzędzi w CV, buduj konkretne <strong>portfolio</strong>: opisane własne projekty w laboratorium (np. konfiguracja sieci, analiza logów/PCAP, własne skrypty w Pythonie/Bashu, notatki z rozwiązań wyzwań edukacyjnych z naciskiem na wnioski i naprawę, a nie na gotowe rozwiązania z internetu).",
          "<strong>Prosty plan 90 dni:</strong> <strong>Dni 1–30</strong> — fundamenty systemów (Linux/Windows), sieci (TCP/IP, DNS, HTTP) i bezpiecznych nawyków w laboratorium; <strong>Dni 31–60</strong> — praktyka w wybranym obszarze (np. analiza ruchu/logów albo podstawy bezpieczeństwa web/sieci) i małe skrypty automatyzujące; <strong>Dni 61–90</strong> — większy projekt końcowy z dokumentacją, udokumentowanie wniosków na GitHubie/notatkach i przegląd wymagań na konkretne role juniorskie."
        ]
      }
    ],
    "warning": "Nie kupuj drogich „cudownych kursów obiecujących pracę po weekendzie” i nie kopiuj cudzych rozwiązań bez zrozumienia — w rekrutacji liczy się realne zrozumienie podstaw, umiejętność logicznego rozumowania i uczciwość w tym, co faktycznie potrafisz.",
    "tip": "Wybierz jedną główną ścieżkę na najbliższe miesiące, rób krótkie, ale regularne sesje praktyczne i zapisuj z każdej lekcji lub ćwiczenia 3 najważniejsze wnioski."
  }
];
