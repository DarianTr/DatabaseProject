INSERT INTO module (id, description) VALUES
                                         (1, 'Einfache SQL-Abfragen'),
                                         (2, 'Einfache SQL-Join-Abfragen'),
                                         (3, 'Multijoin Abfragen');
INSERT INTO level (id, solutionquery, description, module, name) VALUES
                                                               (1, 'SELECT name FROM Stationen',
                                                                'Finde heraus, welche Stationen es gibt und gib deren Namen aus.',
                                                                1, '1.1'),
                                                                 (10, 'Select zimmernr FROM Zimmer WHERE anzahlbetten = 3', 'Was ist die Zimmernummer des Zimmes mit 3 Betten?', 1, '1.2'),
                                                                 (100, 'SELECT s.name FROM stationen as s, zimmer as z WHERE z.anzahlbetten = 3 AND z.station = s.stationennr', 'Was ist der Stationsname, wo das Zimmer mit 3 Betten liegt?', 2, '2.1'),
                                                                 (1000, 'select stationspersonal.telNummer from stationspersonal inner join behandeln on behandeln.arzt = stationspersonal.persNr inner join patienten on patienten.patientenNr = behandeln.patient where patienten.name = ''Maria Musterfrau'';', 'Was ist die Telefonnummer des Arztes der Maria Musterfrau behandelt? (Hinweis: Verwende '' anstelle von ")', 3, '3.1'),
                                                                 (2000, 'select stationen.name, patienten.name from stationen inner join zimmer on stationen.stationennr = zimmer.station inner join patienten on patienten.liegtauf = zimmer.zimmernr left join  behandeln on behandeln.patient = patienten.patientennr where behandeln.arzt IS NULL;', 'Gebe die Stationsnamen, der Stationen auf denen Patienten liegen, die aktuell nicht behandelt werden und deren Namen aus', 3, '3.2');