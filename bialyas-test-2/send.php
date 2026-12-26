<?php
/**
 * Studio Mebli BiałyAS – obsługa formularza kontaktowego.
 * Wysyła zapytanie ze strony na adres firmy i odpowiada w JSON.
 */
declare(strict_types=1);

// ===== USTAWIENIA =====
const ODBIORCA  = 'meble@bialyas.pl';      // gdzie mają przychodzić zapytania
const NADAWCA   = 'formularz@bialyas.pl';  // adres w Twojej domenie (lepiej trafia do skrzynki niż do spamu)
const FIRMA     = 'Studio Mebli BiałyAS';
const ODSTEP_S  = 30;                      // min. sekund między wysyłkami z jednego adresu IP
// =======================

date_default_timezone_set('Europe/Warsaw');
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function odpowiedz(bool $ok, string $blad = '', int $kod = 200): void {
    http_response_code($kod);
    echo json_encode($ok ? ['ok' => true] : ['ok' => false, 'error' => $blad], JSON_UNESCAPED_UNICODE);
    exit;
}
function czysc(string $s, int $max): string {
    $s = trim(str_replace(["\r", "\0"], '', $s));
    return mb_substr($s, 0, $max, 'UTF-8');
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    odpowiedz(false, 'Nieprawidłowe żądanie.', 405);
}

// Pułapki na boty: ukryte pole i zbyt szybkie wysłanie formularza.
if (!empty($_POST['www'])) { odpowiedz(true); }
$ts = (int)($_POST['ts'] ?? 0);
if ($ts > 0 && (microtime(true) * 1000 - $ts) < 3000) { odpowiedz(true); }

$imie      = czysc((string)($_POST['imie'] ?? ''), 80);
$kontakt   = czysc((string)($_POST['kontakt'] ?? ''), 120);
$wiadomosc = czysc((string)($_POST['wiadomosc'] ?? ''), 3000);
$zgoda     = !empty($_POST['zgoda']);

$imie    = str_replace("\n", ' ', $imie);
$kontakt = str_replace("\n", ' ', $kontakt);

if ($imie === '')            odpowiedz(false, 'Wpisz swoje imię.', 422);
if ($kontakt === '')         odpowiedz(false, 'Podaj telefon albo e-mail, żebyśmy mogli się odezwać.', 422);
if (mb_strlen($wiadomosc) < 5) odpowiedz(false, 'Napisz w kilku słowach, czego potrzebujesz.', 422);
if (!$zgoda)                 odpowiedz(false, 'Zaznacz zgodę na kontakt, żebyśmy mogli odpowiedzieć.', 422);

$email = '';
if (strpos($kontakt, '@') !== false) {
    $email = filter_var($kontakt, FILTER_VALIDATE_EMAIL) ?: '';
    if ($email === '') odpowiedz(false, 'Ten adres e-mail wygląda na niepełny. Sprawdź go, proszę.', 422);
} elseif (strlen(preg_replace('/\D/', '', $kontakt)) < 9) {
    odpowiedz(false, 'Numer telefonu powinien mieć co najmniej 9 cyfr.', 422);
}

// Prosty limit: jedna wiadomość na ODSTEP_S sekund z jednego IP.
$ip   = $_SERVER['REMOTE_ADDR'] ?? 'x';
$plik = sys_get_temp_dir() . '/bialyas_' . md5($ip);
if (is_file($plik) && (time() - (int)@filemtime($plik)) < ODSTEP_S) {
    odpowiedz(false, 'Wiadomość została już wysłana. Spróbuj ponownie za chwilę.', 429);
}

$temat = 'Zapytanie ze strony: ' . $imie;
$tresc = "Nowe zapytanie ze strony bialyas.pl\n"
       . "=====================================\n\n"
       . "Imię:     {$imie}\n"
       . "Kontakt:  {$kontakt}\n"
       . "Data:     " . date('d.m.Y H:i') . "\n\n"
       . "Wiadomość:\n{$wiadomosc}\n\n"
       . "-------------------------------------\n"
       . ($email !== '' ? "Możesz odpowiedzieć bezpośrednio na tego maila.\n" : "Klient podał telefon – oddzwoń, proszę.\n");

$naglowki = [
    'From: =?UTF-8?B?' . base64_encode(FIRMA . ' – formularz') . '?= <' . NADAWCA . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
];
if ($email !== '') { $naglowki[] = 'Reply-To: ' . $email; }

$wyslano = @mail(
    ODBIORCA,
    '=?UTF-8?B?' . base64_encode($temat) . '?=',
    $tresc,
    implode("\r\n", $naglowki),
    '-f' . NADAWCA
);

if (!$wyslano) {
    odpowiedz(false, 'Nie udało się wysłać wiadomości. Zadzwoń do nas: 664 158 218.', 500);
}
@touch($plik);
odpowiedz(true);
