# Turf Racer — projektets källa och arbetsinstruktioner

> **Läs detta först i varje ny ChatGPT-chatt innan du ändrar spelet.** Kontrollera alltid aktuell versionssträng och senaste commit i GitHub, i stället för att utgå från tidigare chattars versionsnummer.

## Var finns spelet?

- **Repository:** `martenwallgren/Turf-Racer`
- **Aktiv utvecklingsbranch:** `feel-faster` (**inte** `main`; main innehåller ett äldre Tornstäderna-demo).
- **Primär utvecklingsfil:** `nc-2.html` (innehåller spelkod, Co-op och versionssträngen `VERSION`).
- **Publicerad spel-URL:** https://martenwallgren.github.io/Turf-Racer/neon-city-classic.html
- **Publiceringsfil:** `neon-city-classic.html`. **OBS:** Den kan vara äldre än `nc-2.html`! Kontrollera innehållet och synkronisera uttryckligen vid release; en `?v=NNN`-parameter uppdaterar inte HTML-koden.
- **Direktlänk till utvecklingsfilen:** https://martenwallgren.github.io/Turf-Racer/nc-2.html (kontrollera GitHub Pages-konfiguration och faktisk version före användning).

## Arbetsflöde för ändringar

1. Läs `feel-faster/nc-2.html` och identifiera faktisk `VERSION`, relevanta funktioner och befintlig meny.
2. Gör en avgränsad ändring utan att förstöra befintliga funktioner; säkerställ att koden är syntaktiskt giltig och fungerar på iPhone i liggande läge.
3. Öka versionsnumret **först när ändringen faktiskt är implementerad** och spara till `feel-faster`.
4. Kontrollera om `neon-city-classic.html` är en separat releasefil. Synkronisera och publicera den endast efter kontroll, annars använd en verifierad direktlänk till den ändrade filen.
5. Ange i svaret exakt vilka filer som uppdaterades, commit och vilken version som faktiskt publicerades. Påstå inte att något är testat eller publicerat utan verifiering.
6. Spellänkar ska alltid ha texten **Turf Racer – vNNN**, där NNN är verifierat. Inga gissade versionsnummer.

## Beslutad menynavigering (väntar på implementation)

**Huvudmeny:** `SINGLE PLAYER` och `MULTIPLAYER`.

- **Single Player** → `RACING` (vanligt race mot AI) eller `CO-OP` (spelare + AI Gunner, rollbyte möjligt).
- **Multiplayer** → `RACING` (mot vänner) eller `CO-OP` (två personer i samma bil: Driver + Gunner, inbjudningslänk).
- Behåll spelets befintliga visuella bakgrund och UI-stil. Koppla valen till verkliga spellägen, inte bara knappar. Saknad nätverksfunktion får inte beskrivas som färdig.
- Gemensamt flöde för lag, gubbe, bil och bana där möjligt.

## Senaste genomförda release

2026-12-18: **v670**, commit `7bb2dceed084279f413d67c57e7ee4384ea3637e`. `nc-2.html` och `neon-city-classic.html` är synkroniserade till identiskt innehåll på `feel-faster`. Menyn har Single Player / Multiplayer → Racing / Co-op. Multiplayer Co-op med mänsklig Gunner saknar ännu nätverksimplementation och är markerat som ej tillgängligt. Verifiera alltid på nytt vid nästa chatt.

## Versionsläge vid dokumentation

2026-12-18: `feel-faster/nc-2.html` innehöll **v669**. `neon-city-classic.html` visade senast en äldre synkronisering (**v663** enligt GitHub-commit). Detta är **inte** ett påstående om vilken version som är senaste vid framtida läsning — kontrollera alltid GitHub på nytt.

## Säkerhet och backup

Behåll existerande backup-branches och lokala sparade modeller/inställningar. Undvik att ersätta `main/index.html` eller flytta stora filer utan plan och backup.
