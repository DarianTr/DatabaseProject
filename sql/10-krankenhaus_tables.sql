CREATE TABLE IF NOT EXISTS Pflegepersonal (
  persNr INTEGER PRIMARY KEY,
  qualifikationen TEXT
);



CREATE TABLE IF NOT EXISTS Stationen (
     stationenNr INTEGER PRIMARY KEY,
     name TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS Zimmer (
      zimmerNr INTEGER PRIMARY KEY,
      anzahlBetten INTEGER,
      station INTEGER,
      FOREIGN KEY (station)
          REFERENCES Stationen (stationenNr)
);


CREATE TABLE IF NOT EXISTS Patienten (
     patientenNr INTEGER PRIMARY KEY,
     name TEXT NOT NULL,
     krankenblatt TEXT,
     liegtAuf INTEGER,
     FOREIGN KEY (liegtAuf)
         REFERENCES Zimmer (zimmerNr)
);


CREATE TABLE IF NOT EXISTS Stationspersonal (
  persNr INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  telNummer TEXT,
  zimmerNummer INTEGER,
  stationNummer INTEGER,
  FOREIGN KEY (stationNummer)
    REFERENCES Stationen (stationenNr),
  FOREIGN KEY (zimmerNummer)
    REFERENCES Zimmer (zimmerNr)
);

CREATE TABLE IF NOT EXISTS Arzt (
                                    persNr INTEGER PRIMARY KEY ,
                                    rang TEXT NOT NULL,
                                    fachgebiet TEXT,
    FOREIGN KEY (persNr)
                                REFERENCES Stationspersonal (persNr)
);


CREATE TABLE IF NOT EXISTS Behandeln (
  arzt INTEGER NOT NULL,
  patient INTEGER NOT NULL,
  FOREIGN KEY (arzt)
    REFERENCES Arzt (persNr),
  FOREIGN KEY (patient)
    REFERENCES Patienten (patientenNr)
);

