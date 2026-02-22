package models

type Level struct {
	Id            int    `json:"id"`
	SolutionQuery string `json:"solution_query"`
	Solved        bool   `json:"solved"`
	Description   string `json:"description"`
	Module        int    `json:"module"`
	Name          string `json:"name"`
	TriesNeeded   int    `json:"tries_needed"`
	LastInput     string `json:"last_input"`
}

type Status int

const (
	Solved Status = iota
	Open
	Closed
)

type LevelObj struct {
	ID     int    `json:"id"`
	Status Status `json:"status"`
	Tries  int    `json:"tries"`
	Name   string `json:"name"`
}

type Module struct {
	ID          int        `json:"id"`
	Description string     `json:"description"`
	Status      Status     `json:"status"`
	Levels      []LevelObj `json:"levels"`
}
