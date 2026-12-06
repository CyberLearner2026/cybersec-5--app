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
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Wirtualizacja i kontenery — jak stawiać bezpieczne laboratoria (VirtualBox, VMware, Docker)). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 7,
    "module": "Moduł 2: Sieci komputerowe i ruch sieciowy",
    "title": "Model OSI i stos TCP/IP — co naprawdę dzieje się z pakietem w sieci",
    "summary": "Warstwy modelu OSI i TCP/IP, enkapsulacja danych oraz rola każdego protokołu w przesyłaniu ruchu.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Model OSI i stos TCP/IP — co naprawdę dzieje się z pakietem w sieci). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 8,
    "module": "Moduł 2: Sieci komputerowe i ruch sieciowy",
    "title": "Adresacja IP, podsieci, NAT, ARP i routing bez tajemnic",
    "summary": "IPv4/IPv6, maski podsieci, translacja adresów NAT, rozwiązywanie adresów MAC przez ARP i tablice routingu.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Adresacja IP, podsieci, NAT, ARP i routing bez tajemnic). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 9,
    "module": "Moduł 2: Sieci komputerowe i ruch sieciowy",
    "title": "TCP vs UDP, porty, gniazda (sockets) i nawiązywanie połączenia (3-way handshake)",
    "summary": "Niezawodność TCP kontra szybkość UDP, porty znane i efemeryczne, flagi SYN/ACK/FIN oraz stan gniazd.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (TCP vs UDP, porty, gniazda (sockets) i nawiązywanie połączenia (3-way handshake)). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 10,
    "module": "Moduł 2: Sieci komputerowe i ruch sieciowy",
    "title": "DNS od podszewki — jak działa rozwiązywanie nazw i dlaczego to krytyczny punkt sieci",
    "summary": "Rekordy A, AAAA, CNAME, MX, TXT, NS, strefy, cache oraz podatności i nadużycia związane z DNS.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (DNS od podszewki — jak działa rozwiązywanie nazw i dlaczego to krytyczny punkt sieci). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 11,
    "module": "Moduł 2: Sieci komputerowe i ruch sieciowy",
    "title": "HTTP/HTTPS, nagłówki, ciasteczka, sesje i kody odpowiedzi",
    "summary": "Metody żądań, kody statusu, nagłówki bezpieczeństwa, atrybuty ciasteczek (HttpOnly, Secure, SameSite) i zarządzanie sesją.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (HTTP/HTTPS, nagłówki, ciasteczka, sesje i kody odpowiedzi). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 12,
    "module": "Moduł 2: Sieci komputerowe i ruch sieciowy",
    "title": "Analiza ruchu sieciowego w praktyce — podstawy Wiresharka i tcpdump",
    "summary": "Filtry przechwytywania i wyświetlania, czytanie strumieni TCP oraz rozpoznawanie anomalii w ruchu.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Analiza ruchu sieciowego w praktyce — podstawy Wiresharka i tcpdump). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 13,
    "module": "Moduł 3: Programowanie i fundamenty cyberbezpieczeństwa",
    "title": "Python i Bash w cyberbezpieczeństwie — automatyzacja prostych zadań i analiza danych",
    "summary": "Praktyczne skrypty do parsowania logów, zapytań HTTP, automatyzacji powtarzalnych czynności i pracy z plikami.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Python i Bash w cyberbezpieczeństwie — automatyzacja prostych zadań i analiza danych). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 14,
    "module": "Moduł 3: Programowanie i fundamenty cyberbezpieczeństwa",
    "title": "Jak błędy w kodzie tworzą luki — przepełnienia bufora, błędy logiki i brak walidacji",
    "summary": "Dlaczego zaufanie do danych wejściowych i błędy w logice biznesowej są głównym źródłem luk w aplikacjach.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Jak błędy w kodzie tworzą luki — przepełnienia bufora, błędy logiki i brak walidacji). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 15,
    "module": "Moduł 3: Programowanie i fundamenty cyberbezpieczeństwa",
    "title": "Triada CIA, ryzyko, podatność, zagrożenie i exploit — precyzyjna terminologia bez mitów",
    "summary": "Poufność, integralność, dostępność oraz rozróżnienie pojęć, które w branży bywają mylone.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Triada CIA, ryzyko, podatność, zagrożenie i exploit — precyzyjna terminologia bez mitów). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 16,
    "module": "Moduł 3: Programowanie i fundamenty cyberbezpieczeństwa",
    "title": "Modelowanie zagrożeń (Threat Modeling) i powierzchnia ataku (Attack Surface)",
    "summary": "Jak mapować zasoby, punkty wejścia, zaufane granice i priorytetyzować potencjalne zagrożenia przed atakiem.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Modelowanie zagrożeń (Threat Modeling) i powierzchnia ataku (Attack Surface)). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 17,
    "module": "Moduł 3: Programowanie i fundamenty cyberbezpieczeństwa",
    "title": "Uwierzytelnianie, autoryzacja i kontrola dostępu — MFA, OAuth, JWT i zasada najmniejszych uprawnień",
    "summary": "Różnica między tożsamością a uprawnieniami, pułapki tokenów i autoryzacji oraz RBAC/ABAC.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Uwierzytelnianie, autoryzacja i kontrola dostępu — MFA, OAuth, JWT i zasada najmniejszych uprawnień). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 18,
    "module": "Moduł 4: Kryptografia i PKI",
    "title": "Kodowanie, haszowanie i szyfrowanie — różnice, które każdy myli (Base64 vs SHA-256 vs AES)",
    "summary": "Kiedy mamy do czynienia z odwracalnym kodowaniem, jednokierunkowym skrótem, a kiedy z szyfrowaniem z kluczem.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Kodowanie, haszowanie i szyfrowanie — różnice, które każdy myli (Base64 vs SHA-256 vs AES)). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 19,
    "module": "Moduł 4: Kryptografia i PKI",
    "title": "Kryptografia symetryczna i asymetryczna — jak działa AES, RSA i krzywe eliptyczne (ECC)",
    "summary": "Wspólny klucz kontra para klucz publiczny/prywatny, tryby szyfrowania i wymiana kluczy.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Kryptografia symetryczna i asymetryczna — jak działa AES, RSA i krzywe eliptyczne (ECC)). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 20,
    "module": "Moduł 4: Kryptografia i PKI",
    "title": "Infrastruktura klucza publicznego (PKI), certyfikaty X.509 i jak naprawdę działa TLS",
    "summary": "Łańcuch zaufania, urzędy CA, uzgadnianie połączenia TLS oraz dlaczego ignorowanie błędów certyfikatów jest groźne.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Infrastruktura klucza publicznego (PKI), certyfikaty X.509 i jak naprawdę działa TLS). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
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
    "summary": "Techniki skanowania portów, wykrywanie usług i systemów oraz ocena szumu i wpływu na infrastrukturę.",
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
    "module": "Moduł 6: Bezpieczeństwo sieci i aplikacji webowych",
    "title": "Architektura bezpiecznej sieci — segmentacja, VLAN-y, firewalle, IDS/IPS i VPN",
    "summary": "Dzielenie sieci na strefy zaufania, filtrowanie ruchu, detekcja i blokowanie włamań oraz szyfrowane tunele.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Architektura bezpiecznej sieci — segmentacja, VLAN-y, firewalle, IDS/IPS i VPN). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 28,
    "module": "Moduł 6: Bezpieczeństwo sieci i aplikacji webowych",
    "title": "Ataki na warstwę sieciową — spoofing, sniffing, MITM i jak się przed nimi bronić",
    "summary": "Fałszowanie adresów i odpowiedzi, podsłuch ruchu, przechwytywanie w środku oraz mechanizmy obronne.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Ataki na warstwę sieciową — spoofing, sniffing, MITM i jak się przed nimi bronić). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 29,
    "module": "Moduł 6: Bezpieczeństwo sieci i aplikacji webowych",
    "title": "OWASP Top 10 w praktyce (część 1) — SQL Injection i inne błędy wstrzykiwania",
    "summary": "Jak niesparametryzowane zapytania pozwalają manipulować logiką bazy danych i jak skutecznie stosować zapytania parametryzowane.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (OWASP Top 10 w praktyce (część 1) — SQL Injection i inne błędy wstrzykiwania). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 30,
    "module": "Moduł 6: Bezpieczeństwo sieci i aplikacji webowych",
    "title": "OWASP Top 10 w praktyce (część 2) — XSS, CSRF, SSRF i błędy kontroli dostępu (IDOR)",
    "summary": "Wykonanie skryptu w przeglądarce ofiary, wymuszone żądania, żądania po stronie serwera oraz brak weryfikacji obiektu.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (OWASP Top 10 w praktyce (część 2) — XSS, CSRF, SSRF i błędy kontroli dostępu (IDOR)). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 31,
    "module": "Moduł 6: Bezpieczeństwo sieci i aplikacji webowych",
    "title": "Testowanie aplikacji webowych i API — proxy (Burp Suite / ZAP) i analiza żądań",
    "summary": "Przechwytywanie i modyfikacja żądań HTTP/REST/JSON, badanie parametrów, nagłówków i odpowiedzi serwera.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Testowanie aplikacji webowych i API — proxy (Burp Suite / ZAP) i analiza żądań). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 32,
    "module": "Moduł 7: Podatności i zaawansowane testy penetracyjne",
    "title": "Zarządzanie podatnościami — CVE, CVSS, skanery podatności i priorytetyzacja poprawek",
    "summary": "Identyfikatory CVE, punktacja CVSS a realny kontekst biznesowy oraz proces łatania i weryfikacji.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Zarządzanie podatnościami — CVE, CVSS, skanery podatności i priorytetyzacja poprawek). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 33,
    "module": "Moduł 7: Podatności i zaawansowane testy penetracyjne",
    "title": "Eskalacja uprawnień (Privilege Escalation) w Linuxie i Windowsie — mechanizmy i zabezpieczenia",
    "summary": "Jak atakujący przechodzą z niskich uprawnień do wyższych oraz jak utwardzać systemy, by zamknąć te ścieżki.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Eskalacja uprawnień (Privilege Escalation) w Linuxie i Windowsie — mechanizmy i zabezpieczenia). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 34,
    "module": "Moduł 7: Podatności i zaawansowane testy penetracyjne",
    "title": "Ruch boczny (Lateral Movement), utrwalanie dostępu (Persistence) i post-exploitation",
    "summary": "Poruszanie się po sieci wewnętrznej po przejęciu hosta, mechanizmy przetrwania restartu i ryzyka po kompromitacji.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Ruch boczny (Lateral Movement), utrwalanie dostępu (Persistence) i post-exploitation). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 35,
    "module": "Moduł 8: Obrona (Blue Team), SOC, SIEM, Forensics i Malware",
    "title": "Jak pracuje zespół SOC (Blue Team) — monitorowanie, triage alertów i obsługa incydentów",
    "summary": "Codzienna praca analityka SOC, ocena priorytetów, etapy reagowania na incydenty (IR) i eskalacja.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Jak pracuje zespół SOC (Blue Team) — monitorowanie, triage alertów i obsługa incydentów). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 36,
    "module": "Moduł 8: Obrona (Blue Team), SOC, SIEM, Forensics i Malware",
    "title": "Logi systemowe, sieciowe i aplikacyjne — co logować, gdzie szukać śladów i jak korelować zdarzenia",
    "summary": "Projektowanie użytecznych logów, synchronizacja czasu (NTP), ochrona integralności logów i szukanie śladów włamania.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Logi systemowe, sieciowe i aplikacyjne — co logować, gdzie szukać śladów i jak korelować zdarzenia). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 37,
    "module": "Moduł 8: Obrona (Blue Team), SOC, SIEM, Forensics i Malware",
    "title": "SIEM i SOAR od środka — reguły detekcji, fałszywe alarmy (False Positives) i automatyzacja reakcji",
    "summary": "Zbieranie i korelacja zdarzeń, strojenie reguł detekcji oraz półautomatyczne playbooki reagowania.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (SIEM i SOAR od środka — reguły detekcji, fałszywe alarmy (False Positives) i automatyzacja reakcji). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 38,
    "module": "Moduł 8: Obrona (Blue Team), SOC, SIEM, Forensics i Malware",
    "title": "Informatyka śledcza (Digital Forensics) — zabezpieczanie dowodów, analiza dysku i pamięci RAM",
    "summary": "Łańcuch powiernictwa (Chain of Custody), obrazy dysków, artefakty systemowe i analiza pamięci ulotnej.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Informatyka śledcza (Digital Forensics) — zabezpieczanie dowodów, analiza dysku i pamięci RAM). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 39,
    "module": "Moduł 8: Obrona (Blue Team), SOC, SIEM, Forensics i Malware",
    "title": "Rodzaje złośliwego oprogramowania i analiza statyczna malware — struktura plików, stringi, importy",
    "summary": "Ransomware, trojany, infostealery, rootkity oraz bezpieczne badanie pliku bez jego uruchamiania.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Rodzaje złośliwego oprogramowania i analiza statyczna malware — struktura plików, stringi, importy). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 40,
    "module": "Moduł 8: Obrona (Blue Team), SOC, SIEM, Forensics i Malware",
    "title": "Dynamiczna analiza malware w bezpiecznym sandboxie — obserwacja zachowania w systemie i sieci",
    "summary": "Śledzenie zmian w plikach, rejestrze, procesach i połączeniach sieciowych w odizolowanym środowisku.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Dynamiczna analiza malware w bezpiecznym sandboxie — obserwacja zachowania w systemie i sieci). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 41,
    "module": "Moduł 8: Obrona (Blue Team), SOC, SIEM, Forensics i Malware",
    "title": "Cyber Threat Intelligence (CTI) — wskaźniki kompromitacji (IoC), grupy APT i framework MITRE ATT&CK",
    "summary": "Wykorzystanie wiedzy o przeciwnikach, mapowanie technik na matrycę ATT&CK oraz przekładanie CTI na obronę.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Cyber Threat Intelligence (CTI) — wskaźniki kompromitacji (IoC), grupy APT i framework MITRE ATT&CK). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 42,
    "module": "Moduł 9: Chmura, Active Directory, Mobile i DevSecOps",
    "title": "Bezpieczeństwo chmury (AWS/Azure/GCP) — model współdzielonej odpowiedzialności, IAM i błędne konfiguracje",
    "summary": "Podział odpowiedzialności dostawcy i klienta, polityki tożsamości IAM, publiczne zasoby i ekspozycja usług.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Bezpieczeństwo chmury (AWS/Azure/GCP) — model współdzielonej odpowiedzialności, IAM i błędne konfiguracje). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 43,
    "module": "Moduł 9: Chmura, Active Directory, Mobile i DevSecOps",
    "title": "Active Directory — jak działa domena Windows, Kerberos, GPO i typowe wektory ataku na AD",
    "summary": "Kontrolery domeny, uwierzytelnianie Kerberos, zasady grupowe GPO oraz ryzyka związane z błędami w AD.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Active Directory — jak działa domena Windows, Kerberos, GPO i typowe wektory ataku na AD). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 44,
    "module": "Moduł 9: Chmura, Active Directory, Mobile i DevSecOps",
    "title": "Bezpieczeństwo aplikacji mobilnych (Android/iOS) — przechowywanie danych, komunikacja API i inżynieria wsteczna",
    "summary": "Bezpieczny magazyn danych na urządzeniu, ochrona ruchu API, podpis aplikacji i dekompilacja pakietów.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Bezpieczeństwo aplikacji mobilnych (Android/iOS) — przechowywanie danych, komunikacja API i inżynieria wsteczna). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 45,
    "module": "Moduł 9: Chmura, Active Directory, Mobile i DevSecOps",
    "title": "DevSecOps i bezpieczeństwo w CI/CD — SAST, DAST, SCA, skanowanie sekretów i łańcuch dostaw",
    "summary": "Bezpieczeństwo na etapie pisania kodu, zależności open-source, potoków budowania i wdrożeń.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (DevSecOps i bezpieczeństwo w CI/CD — SAST, DAST, SCA, skanowanie sekretów i łańcuch dostaw). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 46,
    "module": "Moduł 10: GRC, prawo i wejście do branży",
    "title": "GRC w praktyce — zarządzanie ryzykiem, polityki bezpieczeństwa, audyty i ciągłość działania (BCP/DRP)",
    "summary": "Łączenie technologii z decyzjami zarządczymi, rejestry ryzyk, plany odtwarzania po awarii i audyty.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (GRC w praktyce — zarządzanie ryzykiem, polityki bezpieczeństwa, audyty i ciągłość działania (BCP/DRP)). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 47,
    "module": "Moduł 10: GRC, prawo i wejście do branży",
    "title": "Normy i regulacje — ISO 27001, RODO, NIS2, DORA — co realnie oznaczają dla firm i zespołów IT",
    "summary": "Praktyczne wymagania regulacyjne, zarządzanie incydentami i obowiązki organizacji w praktyce.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Normy i regulacje — ISO 27001, RODO, NIS2, DORA — co realnie oznaczają dla firm i zespołów IT). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 48,
    "module": "Moduł 10: GRC, prawo i wejście do branży",
    "title": "Socjotechnika i czynnik ludzki — phishing, pretexting, vishing i budowanie odporności organizacji",
    "summary": "Mechanizmy manipulacji psychologicznej, weryfikacja tożsamości i realistyczne szkolenia bez straszenia.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Socjotechnika i czynnik ludzki — phishing, pretexting, vishing i budowanie odporności organizacji). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 49,
    "module": "Moduł 10: GRC, prawo i wejście do branży",
    "title": "Domowe laboratorium (Home Lab) i platformy treningowe — jak ćwiczyć legalnie i skutecznie",
    "summary": "Budowa własnego labu na PC/VPS oraz korzystanie z legalnych środowisk treningowych i wyzwań.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Domowe laboratorium (Home Lab) i platformy treningowe — jak ćwiczyć legalnie i skutecznie). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  },
  {
    "id": 50,
    "module": "Moduł 10: GRC, prawo i wejście do branży",
    "title": "Ścieżki kariery, certyfikaty bez przepłacania, portfolio i przygotowanie do rozmów rekrutacyjnych",
    "summary": "Jak wybrać specjalizację, budować realne projekty/notatki zamiast zbierać puste certyfikaty i przejść rekrutację.",
    "ready": false,
    "sections": [
      {
        "heading": "Lekcja w przygotowaniu (następna paczka treści)",
        "paragraphs": [
          "Ten temat jest częścią pełnego kursu 50 lekcji (Ścieżki kariery, certyfikaty bez przepłacania, portfolio i przygotowanie do rozmów rekrutacyjnych). W kolejnej paczce uzupełniamy tu szczegółowe wyjaśnienie mechanizmów, praktykę ataku i obrony, typowe błędy oraz checklistę."
        ]
      }
    ],
    "warning": "Ta lekcja jest na razie szkicem spisu treści — pełna treść zostanie dopisana w kolejnym kroku.",
    "tip": "Możesz już teraz odhaczyć lekcję po zapoznaniu się z jej zakresem lub poczekać na pełną wersję w następnej paczce."
  }
];
