

-- Example data for Stationen table
INSERT INTO Stationen (stationenNr, name) VALUES
                                              (1, 'Chirurgie'),
                                              (2, 'Innere Medizin'),
                                              (3, 'Orthopädie');

-- Example data for Zimmer table
INSERT INTO Zimmer (zimmerNr, anzahlBetten, station) VALUES
                                                         (101, 3, 1),
                                                         (102, 4, 2),
                                                         (103, 2, 3);

-- Example data for Patienten table
INSERT INTO Patienten (patientenNr, name, krankenblatt, liegtAuf) VALUES
                                                                      (1001, 'Max Mustermann', 'Hüft-OP', 101),
                                                                      (1002, 'Maria Musterfrau', 'Diabetes', 102),
                                                                      (1003, 'Hans Meier', 'Herzinfarkt', 102),
                                                                      (1004, 'Lisa Schmidt', 'Grippe', 103),
                                                                      (1005, 'Peter Müller', 'Lungenentzündung', 101),
                                                                      (1006, 'Sabrina Meyer', 'Magen-Darm-Beschwerden', 102),
                                                                      (1007, 'Thomas Wagner', 'Bruch des Unterarmes', 103),
                                                                      (1008, 'Laura Hoffmann', 'Rückenschmerzen', 101),
                                                                      (1009, 'Stefan Becker', 'Depression', 102);

-- Example data for Stationspersonal table
INSERT INTO Stationspersonal (persNr, name, telNummer, zimmerNummer, stationNummer) VALUES
                                                                                        (1, 'Michael Mustermann', '123456789', 101, 1),
                                                                                        (2, 'Erika Musterfrau', '987654321', 102, 2),
                                                                                        (3, 'Hans Schmidt', '456789123', 103, 3),
                                                                                        (201, 'Sabine Schmidt', '123456', 101, 1),
                                                                                        (202, 'Michael Müller', '654321', 102, 2),
                                                                                        (203, 'Anna Becker', '987654', 103, 3);


-- Example data for Pflegepersonal table
INSERT INTO Pflegepersonal (persNr, qualifikationen) VALUES
                                                         (1, 'Pfleger'),
                                                         (2, 'Pfleger'),
                                                         (3, 'Krankenschwester');

-- Example data for Arzt table
INSERT INTO Arzt (persNr, rang, fachgebiet) VALUES
                                                (201, 'Oberarzt', 'Chirurgie'),
                                                (202, 'Facharzt', 'Innere Medizin'),
                                                (203, 'Assistenzarzt', 'Orthopädie');
-- Example data for Behandeln table
INSERT INTO Behandeln (arzt, patient) VALUES
                                          (201, 1001),
                                          (202, 1002),
                                          (203, 1003);
