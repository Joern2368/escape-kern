# 3D-Welten

Spieldateien für begehbare 3D-Welten (Lern-Rätselspiele), die in einer kleinen HTML-Datei per `<script src>` geladen werden.

- `v1/engine.js`: Spiel-Engine (Figur, Kamera, Rätseltypen, Wissensmappe, Finale, Urkunde)
- `v1/spiel.css`: Design
- `v1/welt-<kennwort>.js`: je eine Welt (Landschaft, Tiere, Gebäude): aegypten, alpen, bauernhof, deutschland, energie, england, europa, forscher, freizeitpark, hafen, insel, lernland, maerchen, mittelalter, polar, regenwald, roemer, savanne, stadt, steinzeit, unterwasser, urzeit, verkehr, wald, weihnachtsdorf, weltraum, western, wikinger, zoo
- `lebensecht/v1/`: detailreiche Fassungen einzelner Welten (`welt-<kennwort>.js` lädt die gemeinsamen Dateien selbst nach). Menschen und Tiere: Microsoft Rocketbox Avatar Library, Copyright (c) 2020 Microsoft, MIT-Lizenz (voller Text am Anfang von `menschen.js`). Oberflächen: Poly Haven (CC0). Geräusche: BigSoundBank und freesound.org (CC0).
- Die 3D-Bibliothek three.js (MIT-Lizenz) lädt die HTML-Datei von cdnjs.

Die Dateien enthalten keine Schülerdaten und sprechen keine anderen Server an.
Schrift Andika (SIL OFL 1.1) liegt in `../fonts/`.
