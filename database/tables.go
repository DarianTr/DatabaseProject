package database

type Pflegepersonal struct {
	persNr          int
	qualifikationen string
}

type Arzt struct {
	persNr     int
	rang       string
	fachgebiet string
}

type Stationspersonal struct {
	persNr        int
	name          string
	telNummer     string
	zimmerNummer  int
	stationNummer int
}

type Zimmer struct {
	zimmerNr     int
	anzahlBetten int
}

type Stationen struct {
	stationenNr int
	name        string
}

type Patienten struct {
	patientenNr  int
	name         string
	krankenblatt string
	liegtAuf     int
}

type Behandeln struct {
	arzt    int
	patient int
}
