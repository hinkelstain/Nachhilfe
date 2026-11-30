// Inhalt: LehrplanPLUS Bayern, Realschule, Englisch, Jahrgangsstufe 8
// Quelle: https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/8/englisch
// Der Fachlehrplan Englisch ist nach Kompetenzbereichen gegliedert (1–5). Nur
// für die Themengebiete nennt er Richtwerte in Stunden (Geschichte Nordamerikas
// ca. 22, USA ca. 35, New York und Metropolen ca. 20, Kanada ca. 20,
// Jugendliteratur ca. 10, weitere Interessen ca. 5). Die Lernziele fassen die
// Kompetenzerwartungen und Inhalte des Lehrplans in einzelne, übbare Schritte zusammen.
const LEHRPLAN_ENGLISCH_RS_8 = {
  fach: "Englisch",
  klasse: "8",
  bundesland: "Bayern",
  lehrplan: "LehrplanPLUS",
  quelle: "https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/8/englisch",
  lernbereiche: [
    {
      id: "lb1",
      titel: "Kommunikative Kompetenzen",
      teilbereiche: [
        {
          id: "lb1-1",
          titel: "Kommunikative Fertigkeiten",
          ziele: [
            "Hör- und Hörsehverstehen: längere Audio- und Videotexte (z. B. Radioausschnitte, Durchsagen, Werbespots) in britischem, amerikanischem und kanadischem Englisch global und im Detail verstehen und Gefühle und Meinungen der Sprechenden erschließen",
            "Leseverstehen: Gebrauchstexte (z. B. Werbetexte, Gebrauchsanweisungen) sowie erzählende und berichtende Texte (z. B. Reiseblogs, Zeitungsberichte, Interviews) mit Lesetechniken wie skimming, scanning und reading between the lines erschließen",
            "Sprechen: Alltagssituationen (z. B. Hotelreservierung, Arztbesuch) bewältigen, Meinungen und Gefühle begründen und gezielt auf Gesprächspartner eingehen",
            "Sprechen: weitgehend frei Präsentationen zu gesellschaftlichen Themen (z. B. Vorbilder, amerikanische Lebenswelt) halten und Nachfragen beantworten",
            "Schreiben: Formulare (z. B. ein Einreiseformular für die USA) ausfüllen sowie persönliche Briefe und E-Mails und sachliche Texte (z. B. Anfragen, Leserbriefe, Bewertungen, Schülerzeitungsartikel) mit Verbindungswörtern verfassen",
            "Sprachmittlung: längere englische Texte sinngemäß auf Deutsch wiedergeben und in Alltagsgesprächen zwischen den Sprachen vermitteln, auch mit Umschreibungen"
          ]
        },
        {
          id: "lb1-2",
          titel: "Wortschatz",
          ziele: [
            "Redemittel für Präsentationen und zum Ausdruck von Meinungen sowie komplexe Verbindungswörter (linking words) verwenden",
            "Modalverben und ihre Ersatzformen (z. B. must / have to, can / be able to, may / be allowed to) verwenden",
            "Reflexive Verben im Vergleich zum Deutschen (z. B. to meet – sich treffen), Partizipien als Adjektive (interesting / interested) und weitere phrasal verbs verwenden",
            "Verbindungen mit to-infinitive und -ing verwenden",
            "Wortschatz über Wortbildung (Präfixe, Suffixe, Zusammensetzungen, Konversion, Kürzungen) erschließen und amerikanisches und britisches Englisch unterscheiden"
          ]
        },
        {
          id: "lb1-3",
          titel: "Grammatik",
          ziele: [
            "Reflexivpronomen, emphatische Pronomen (myself, yourself …) und das reziproke Pronomen each other verwenden",
            "Verben mit zwei Objekten verwenden (z. B. give sb. sth. / give sth. to sb.)",
            "Fragen bilden: Subjekt- und Objektfragen sowie verneinte Fragen",
            "Das Passiv (einfache Formen) und das persönliche Passiv (z. B. I was given a book) verwenden",
            "Bedingungssätze Typ 0, 1 und 2 wiederholen und Typ 3 verwenden",
            "Partizipialkonstruktionen erkennen und verstehen"
          ]
        },
        {
          id: "lb1-4",
          titel: "Aussprache und Intonation",
          ziele: [
            "Wort- und Satzbetonung beachten und die Aussprache unbekannter Wörter mit Wörterbuch und Lautschrift klären"
          ]
        }
      ]
    },
    {
      id: "lb2",
      titel: "Interkulturelle Kompetenzen",
      teilbereiche: [
        {
          id: "lb2-1",
          titel: "Interkulturelle Kompetenzen",
          ziele: [
            "Sichtweisen und Lebensbedingungen in den USA und in Kanada verstehen und mit der eigenen Lebenswelt vergleichen",
            "Sich in interkulturellen Begegnungen (z. B. Schüleraustausch, Reise in die USA) sprachlich und kulturell angemessen verhalten"
          ]
        }
      ]
    },
    {
      id: "lb3",
      titel: "Text- und Medienkompetenzen",
      teilbereiche: [
        {
          id: "lb3-1",
          titel: "Text- und Medienkompetenzen",
          ziele: [
            "Texte und Bilder (z. B. Fotos, einfache Grafiken, Cartoons, Werbung) beschreiben und bewerten",
            "Geschichten fortsetzen oder verändern, auf persönliche Schreiben antworten und die Perspektive wechseln",
            "Informationen online recherchieren, Wesentliches von Unwesentlichem unterscheiden und kritisch mit Medien umgehen"
          ]
        }
      ]
    },
    {
      id: "lb4",
      titel: "Methodische Kompetenzen",
      teilbereiche: [
        {
          id: "lb4-1",
          titel: "Methodische Kompetenzen",
          ziele: [
            "Verstehensstrategien nutzen: Kontext, Vorwissen, Wortfamilien und Wortbildung, Markieren und Notizen",
            "Wortschatz mit Wortfeldern und Nachschlagewerken lernen und Präsentationen klar gliedern",
            "Eigene Stärken und Schwächen einschätzen, Feedback geben und mit einem Fehlerprotokoll arbeiten"
          ]
        }
      ]
    },
    {
      id: "lb5",
      titel: "Themengebiete",
      teilbereiche: [
        {
          id: "lb5-1",
          titel: "Themengebiete",
          ziele: [
            "Schlaglichter der Geschichte Nordamerikas: Ureinwohner und europäische Besiedlung, Sklaverei und Rassenproblematik, historische Persönlichkeiten",
            "USA: Staatenvielfalt, Klima, soziale Unterschiede, Bevölkerung und Zuwanderung, Konsum und Umwelt, Hochtechnologie",
            "New York und andere Metropolen und Wirtschaftszentren: Geschichte, Lebensbedingungen und Kultur",
            "Kanada: Kultur, Wirtschaft, Politik und Beziehungen zu den USA",
            "Amerikanische Jugendliteratur: Auszüge, graphic novels und Verfilmungen erschließen (z. B. Mark Twain)",
            "Weitere Interessensgebiete: aktuelle Themen und eigene Interessen"
          ]
        }
      ]
    }
  ]
};
