// Inhalt: LehrplanPLUS Bayern, Gymnasium, Deutsch, Jahrgangsstufe 5
// Quelle: https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/5/deutsch
// Der Fachlehrplan Deutsch nennt keine Stundenangaben je Lernbereich; deshalb
// gibt es hier keine Zeitschätzung. Die Lernziele fassen die
// Kompetenzerwartungen und Inhalte des Lehrplans in einzelne, übbare Schritte zusammen.
const LEHRPLAN_DEUTSCH_GY_5 = {
  fach: "Deutsch",
  klasse: "5",
  bundesland: "Bayern",
  lehrplan: "LehrplanPLUS",
  quelle: "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/5/deutsch",
  lernbereiche: [
    {
      id: "lb1",
      titel: "Sprechen und Zuhören",
      teilbereiche: [
        {
          id: "lb1-1",
          titel: "Verstehend zuhören",
          ziele: [
            "Gesprächspartnern aufmerksam zuhören, wertschätzend Rückmeldung geben und zu gesprochenen Texten (z. B. kurzen literarischen Texten) Verständnisfragen beantworten und Meinungen begründen"
          ]
        },
        {
          id: "lb1-2",
          titel: "Zu und vor anderen sprechen",
          ziele: [
            "Vertraute Texte richtig und im passenden Tempo vorlesen und Gedichte frei vortragen",
            "Mündlich erzählen, informieren und argumentieren und Arbeitsergebnisse oder ein Sachthema (z. B. eine Ganzschrift) mit Anschauungsmaterial (z. B. Plakat) sowie passendem Sprechtempo, Lautstärke, Mimik und Gestik vorstellen"
          ]
        },
        {
          id: "lb1-3",
          titel: "Mit anderen sprechen",
          ziele: [
            "Gesprächsregeln und Umgangsformen einhalten (z. B. andere aussprechen lassen, Aussagen zusammenfassen), Gespräche zur Konfliktlösung nutzen und die eigene Meinung begründen"
          ]
        },
        {
          id: "lb1-4",
          titel: "Szenisch spielen",
          ziele: [
            "Literarische Texte szenisch darstellen, Rollen übernehmen und Sprechtempo, Lautstärke, Mimik und Gestik gezielt einsetzen"
          ]
        }
      ]
    },
    {
      id: "lb2",
      titel: "Lesen – mit Texten und weiteren Medien umgehen",
      teilbereiche: [
        {
          id: "lb2-1",
          titel: "Lesetechniken und -strategien anwenden",
          ziele: [
            "Lesetechniken anwenden (Markieren, Einschnitte erkennen, Kerngedanken formulieren, Cluster erstellen, Fragen an den Text stellen) und das Textverständnis in einem Lesetagebuch festhalten"
          ]
        },
        {
          id: "lb2-2",
          titel: "Literarische Texte verstehen und nutzen",
          ziele: [
            "Literarische und pragmatische Texte unterscheiden und Fabeln und Märchen an ihren Form- und Gattungsmerkmalen erkennen",
            "Gedichte nach Form, Thematik und Aufbau untersuchen",
            "Fiktionale Welten und literarische Figuren in Kinder- und Jugendbüchern und Spielszenen erschließen und Lesevorlieben begründen",
            "Handlungs- und produktionsorientiert mit Texten arbeiten (z. B. Fortsetzung schreiben, aus anderer Perspektive umschreiben, Leerstellen füllen)"
          ]
        },
        {
          id: "lb2-3",
          titel: "Pragmatische Texte verstehen und nutzen",
          ziele: [
            "Einfachen Sachtexten (z. B. Kinder- und Jugendzeitschriften, Lexikonartikel) und nichtlinearen Texten (Balkendiagramme, Tabellen) Informationen für eigene Texte entnehmen"
          ]
        },
        {
          id: "lb2-4",
          titel: "Weitere Medien verstehen und nutzen",
          ziele: [
            "Mit Bibliotheksordnung und altersgemäßen Suchmaschinen recherchieren, die eigene Mediennutzung reflektieren und an Hörtexten und Filmen Mittel zur Erzeugung von Gefühlen (Perspektive, Musik, Geräusche) untersuchen"
          ]
        }
      ]
    },
    {
      id: "lb3",
      titel: "Schreiben",
      teilbereiche: [
        {
          id: "lb3-1",
          titel: "Über Schreibfertigkeiten verfügen",
          ziele: [
            "Die Grundformen Erzählen, Informieren und Argumentieren unterscheiden und passende sprachliche Mittel einsetzen (treffende Verben, anschauliche Adjektive, präzise Nomen, Synonyme, wörtliche Rede)"
          ]
        },
        {
          id: "lb3-2",
          titel: "Texte planen und schreiben",
          ziele: [
            "Ideen sammeln und ordnen (z. B. Brainstorming, Cluster, Mindmap, Stichwortzettel) und einen Schreibplan erstellen",
            "Erlebtes und Erfundenes mit Erzählsituation, Ereignis und Ausgang aus einer klaren Erzählperspektive erzählen",
            "Literarische Vorlagen (Fabeln, fantastische Geschichten, Gedichte) variieren oder nachahmen",
            "Über einfache Vorgänge und Ereignisse sachlogisch aufgebaut informieren",
            "Zu Sachverhalten aus dem eigenen Erfahrungsbereich Zustimmung, Ablehnung und Wünsche schriftlich begründen"
          ]
        },
        {
          id: "lb3-3",
          titel: "Texte überarbeiten",
          ziele: [
            "Eigene und fremde Texte nach Inhalt, Aufbau, Sprachrichtigkeit und Stil beurteilen und mit Textlupe oder Schreibkonferenz überarbeiten"
          ]
        }
      ]
    },
    {
      id: "lb4",
      titel: "Sprachgebrauch und Sprache untersuchen und reflektieren",
      teilbereiche: [
        {
          id: "lb4-1",
          titel: "Sprachliche Verständigung untersuchen und reflektieren",
          ziele: [
            "Mündlichen und schriftlichen Sprachgebrauch unterscheiden und die Wirkung präziser Wortwahl und sprachlicher Bilder beschreiben"
          ]
        },
        {
          id: "lb4-2",
          titel: "Sprachliche Strukturen untersuchen und reflektieren",
          ziele: [
            "Wortbestandteile (Laut, Buchstabe, Silbe, Wortstamm, Präfix, Suffix) unterscheiden und Wörter durch Ableitung und Zusammensetzung bilden",
            "Den Wortschatz mit Wortfamilien und Wortfeldern erweitern und Synonyme, Antonyme und Homonyme erkennen",
            "Flektierbare Wortarten (Verb, Nomen, Adjektiv, Artikel, Pronomen, Numerale) mit lateinischen Fachbegriffen bestimmen",
            "Nicht flektierbare Wortarten (Adverb, Präposition, Konjunktion, Subjunktion) bestimmen und unterscheiden",
            "Nomen, Artikel und Adjektive deklinieren und Adjektive steigern (Komparation)",
            "Verben konjugieren und die Tempora unterscheiden, korrekt bilden und verwenden",
            "Prädikat, Subjekt, Dativobjekt und Akkusativobjekt bestimmen",
            "Lokal-, Temporal-, Modal- und Kausaladverbiale erkennen und bestimmen",
            "Einfache Sätze, Hauptsätze und Nebensätze unterscheiden"
          ]
        },
        {
          id: "lb4-3",
          titel: "Richtig schreiben",
          ziele: [
            "Rechtschreibstrategien anwenden (Ableiten, Verlängern, Artikelprobe) und eigene Fehler analysieren",
            "Wörter mit Dehnung und Schärfung richtig schreiben",
            "s-Laute richtig schreiben",
            "Groß- und Kleinschreibung sicher anwenden",
            "Gleich und ähnlich klingende Wörter unterscheiden und Wörter richtig trennen",
            "Satzschlusszeichen und Zeichen der wörtlichen Rede richtig setzen",
            "Kommas bei Aufzählungen und zwischen Haupt- und Nebensatz setzen"
          ]
        }
      ]
    }
  ]
};
