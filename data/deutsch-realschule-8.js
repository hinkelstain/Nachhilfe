// Inhalt: LehrplanPLUS Bayern, Realschule, Deutsch, Jahrgangsstufe 8
// Quelle: https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/8/deutsch
// Der Fachlehrplan Deutsch nennt keine Stundenangaben je Lernbereich; deshalb
// gibt es hier keine Zeitschätzung. Die Lernziele fassen die
// Kompetenzerwartungen und Inhalte des Lehrplans in einzelne, übbare Schritte zusammen.
const LEHRPLAN_DEUTSCH_RS_8 = {
  fach: "Deutsch",
  klasse: "8",
  bundesland: "Bayern",
  lehrplan: "LehrplanPLUS",
  quelle: "https://www.lehrplanplus.bayern.de/fachlehrplan/realschule/8/deutsch",
  lernbereiche: [
    {
      id: "lb1",
      titel: "Sprechen und Zuhören",
      teilbereiche: [
        {
          id: "lb1-1",
          titel: "Verstehend zuhören",
          ziele: [
            "Vorträgen und Diskussionen folgen und Mitschriften anfertigen (einfaches Protokollieren)",
            "Komplexere Hörtexte (z. B. Kurzgeschichten, Hörspiele, Rundfunkbeiträge) erschließen und die Wirkung von Musik und Geräuschen beschreiben",
            "Ursachen gestörter Kommunikation erkennen, Lösungsstrategien (z. B. Paraphrasieren) anwenden und konstruktives Feedback geben"
          ]
        },
        {
          id: "lb1-2",
          titel: "Zu und vor anderen sprechen",
          ziele: [
            "Vorträge strukturiert und spannend aufbauen und Präsentationstechniken einsetzen",
            "Zielgruppengerecht argumentieren und appellieren und Texte wirkungsvoll vortragen (z. B. Poetry Slam)"
          ]
        },
        {
          id: "lb1-3",
          titel: "Mit anderen sprechen",
          ziele: [
            "In Diskussionen und Debatten zu altersgemäßen Themen (z. B. Umwelt, Gesundheit) Positionen mit Argumenten vertreten und Gesprächsregeln einhalten, auch in Beschwerdegesprächen",
            "Einen Interviewleitfaden erstellen und eine Befragung durchführen"
          ]
        },
        {
          id: "lb1-4",
          titel: "Szenisch spielen",
          ziele: [
            "Eine literarische Vorlage (z. B. Ballade, Jugendbuchauszug) mit Rollenbiografien szenisch umsetzen und das Spiel reflektieren"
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
            "Lesetechniken (z. B. selektives und orientierendes Lesen) anwenden und Textsorte, Aufbau, Inhalt und Absicht eines Textes erfassen"
          ]
        },
        {
          id: "lb2-2",
          titel: "Literarische Texte verstehen und nutzen",
          ziele: [
            "Epische, lyrische und dramatische Texte nach Raum, Zeit, Handlungsverlauf und Figurenkonstellation erschließen und Figuren charakterisieren",
            "Erzähltechnische Mittel erkennen und benennen (Erzähler, Monolog, Dialog, Erzählzeit und erzählte Zeit)",
            "Texte der Aufklärung, des Sturm und Drang und der Klassik (z. B. von Goethe) verstehen: Toleranz, verantwortliches Handeln, Vernunft und Gefühl",
            "Produktiv mit literarischen Texten umgehen (z. B. Brief in der Rolle einer Figur, Paralleltext) und Leseerfahrungen dokumentieren"
          ]
        },
        {
          id: "lb2-3",
          titel: "Pragmatische Texte verstehen und nutzen",
          ziele: [
            "Diskontinuierliche Texte (Schaubilder, einfache Statistiken und Diagramme) auswerten",
            "Bericht und Reportage unterscheiden und subjektive und objektive Darstellung erkennen",
            "Zeitungen und Zeitschriften (auch online) vergleichen und Mittel der Leserlenkung (Layout, Sprache, Ressorts) erkennen"
          ]
        },
        {
          id: "lb2-4",
          titel: "Weitere Medien verstehen und nutzen",
          ziele: [
            "Informationen aus Print- und Online-Medien vergleichen und Manipulation in Medien (z. B. Internetvideos, Computerspiele) erkennen",
            "Meinungsbildung in Foren, Blogs und sozialen Netzwerken untersuchen, ihren Informationswert einschätzen und Urheberrechte beachten",
            "Dramenauszüge mit ihrer filmischen Umsetzung vergleichen und die eigene Mediennutzung reflektieren"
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
            "Protokolle auf der Grundlage eigener Notizen verfassen und formale Vorgaben beachten",
            "Fremde Aussagen mit indirekter Rede, Paraphrase und Zitaten korrekt wiedergeben"
          ]
        },
        {
          id: "lb3-2",
          titel: "Texte planen und schreiben",
          ziele: [
            "Anschaulich zu Bildimpulsen erzählen und kreativ schreiben (z. B. aus verschiedenen Perspektiven)",
            "Über literarische und pragmatische Texte informieren (Kernaussagen, Sachverhalte, Zusammenhänge)",
            "Appellierende Texte schreiben (z. B. Aufruf, Beschwerde, Kurzbewerbung für ein Betriebspraktikum)",
            "Zu einfacheren Sachverhalten argumentieren (z. B. im Leserbrief)"
          ]
        },
        {
          id: "lb3-3",
          titel: "Texte überarbeiten",
          ziele: [
            "Eigene und fremde Texte mit Kriterien beurteilen und mit Überarbeitungsplänen und Nachschlagewerken überarbeiten"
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
            "Fremdwörter aus dem Französischen und Anglizismen (z. B. in Werbung und Zeitung) in Wirkung und Verständlichkeit beurteilen",
            "Sprachvarietäten (Umgangssprache, Fachsprache, Soziolekt) beschreiben und unterscheiden"
          ]
        },
        {
          id: "lb4-2",
          titel: "Sprachliche Strukturen untersuchen und reflektieren",
          ziele: [
            "Den Konjunktiv I bilden und zur Wiedergabe fremder Aussagen nutzen",
            "Den Konjunktiv II bilden und für Wünsche, Hoffnungen und Unwirkliches nutzen",
            "Satzglieder und Satzarten sicher bestimmen und textkohärent verwenden",
            "Infinitiv- und Partizipialsätze stilistisch sinnvoll einsetzen und Wortartenhäufungen in ihrer Wirkung beurteilen"
          ]
        },
        {
          id: "lb4-3",
          titel: "Richtig schreiben",
          ziele: [
            "Rechtschreibstrategien anwenden und Ausnahmeregeln beachten (z. B. Superlative mit „am“, Adjektive in Eigennamen, Straßen- und Ortsnamen)",
            "Gängige Fremdwörter, insbesondere aus dem Französischen, richtig schreiben",
            "Zeichensetzung bei langen Satzgefügen, Infinitiv- und Partizipgruppen sowie Appositionen richtig anwenden"
          ]
        }
      ]
    }
  ]
};
