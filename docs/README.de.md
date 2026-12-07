# INNLI — Schnellstart (Deutsch)

INNLI macht Ihr Gasthaus, Ihre Pension oder Ihr kleines Hotel für KI-Agenten auffindbar, verständlich und buchbar. Selbst gehostet, mit Ihren eigenen Preisen und ohne Provision. Gäste scrollen nicht mehr — ihre Agenten tun das. INNLI liefert dafür den Unterkunftspass (bestätigte Fakten), eine MCP-Anbindung für KI-Agenten, ein WordPress-Plugin und ein Dashboard für Sie als Gastgeber.

Das ist nur der Schnellstart. Die vollständige englische Dokumentation finden Sie in der [README](../README.md).

## Schnellstart

Voraussetzung: Node.js 22.18 oder neuer. TypeScript läuft direkt, ohne Build-Schritt.

```bash
npm install --omit=dev
INNLI_LANG=en npm start      # zeigt einen Installationscode; öffnen Sie http://localhost:3000/dashboard/
```

Für eine deutschsprachige Installation ersetzen Sie im Startbefehl `INNLI_LANG=en` durch `INNLI_LANG=de`.

Der Assistent im Browser fragt nach dem Installationscode, Ihrem Namen, der Sprache Ihrer Texte und Ihrem ersten Zimmer. Danach erhalten Sie Ihren Inhaber-Schlüssel. Als Nächstes: [docs/owner-guide.md](owner-guide.md) (englisch). Um INNLI rund um die Uhr für Agenten erreichbar zu machen, siehe [docs/hosting.md](hosting.md) (englisch).

**Mit Beispiel-Unterkünften ausprobieren.** Sieben Unterkünfte in ganz Europa:
- Toskana, Provence, Schwarzwald, Brügge, Tirol, Douro und Kerry;
- Live- und synchronisierte Kalender, bestätigte, unbestätigte und unbekannte Fakten, Bewertungen und eine FAQ.
- außerdem ein 48-Zimmer-Stadthotel in Haarlem mit Zimmertypen, Ratenplänen und dem Antwort-Assistenten (siehe [docs/hotels.md](hotels.md));
- und ein Wohnmobilvermieter auf der Veluwe mit drei Fahrzeugen (siehe [docs/campers.md](campers.md)).

```bash
npm install
npm run demo:intl            # http://localhost:3000 — Inhaberschlüssel in data/demo-credentials.json
```

Einen Agenten verbinden:

```bash
claude mcp add --transport http innli http://localhost:3000/mcp
npx @modelcontextprotocol/inspector     # oder: Streamable HTTP → http://localhost:3000/mcp
```

Dann fragen Sie zum Beispiel: *„Finde einen ruhigen Bauernhof in der Toskana für drei Nächte im Mai mit eingezäuntem Garten für meinen Hund und einem ebenerdigen Zimmer mit ebenerdiger Dusche.“*

## Konfiguration

Die wichtigsten Variablen (die vollständige Liste steht in der [englischen README](../README.md#configuration)):

| Variable | Standard | Bedeutung |
|---|---|---|
| `PORT` / `HOST` | `3000` / `0.0.0.0` | Port und Host der Anwendung |
| `INNLI_PUBLIC_URL` | `http://localhost:$PORT` | Basis-URL für Buchungslinks und Seiten |
| `INNLI_LANG` | `nl` | Installationssprache (`nl`, `en`, `de`, `fr`) |
| `INNLI_DATA` | `data/innli.json` | Datendatei. Sichern Sie den ganzen Ordner. |
| `INNLI_ADMIN_KEY` | – | Erforderlich für `/api/admin` |
| `INNLI_REQUIRE_AGENT_KEY` | – | `1` = nur Agenten mit Schlüssel dürfen die MCP-Verbindung nutzen |
| `INNLI_DEMO` | – | `1` = niederländische Beispieldaten; `intl` = europäische Beispieldaten |

Fragen? Lesen Sie die [vollständige englische README](../README.md) oder öffnen Sie ein [Issue](https://github.com/laaielichter/innli-stays/issues).
