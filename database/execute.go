package database

import (
	"database_project/refresh"
	"encoding/json"
	"fmt"
)

type QueryResult struct {
	Columns []string   `json:"columns"`
	Rows    [][]string `json:"rows"`
}

func Execute(sqlCode string) (string, error) {
	db := ConnectDB()
	defer db.Close()
	rows, err := db.Query(sqlCode)

	if err != nil {
		fmt.Printf("%s", sqlCode)
		return "", err
	}

	defer rows.Close()

	columnNames, _ := rows.Columns()

	values := make([]string, len(columnNames))
	valuePtrs := make([]interface{}, len(columnNames))

	for i := range values {
		valuePtrs[i] = &values[i]
	}
	var rowsData [][]string
	for rows.Next() {
		rows.Scan(valuePtrs...)
		copyValues := make([]string, len(values))
		_ = copy(copyValues, values)

		rowsData = append(rowsData, copyValues)
	}

	result := QueryResult{
		Columns: columnNames,
		Rows:    rowsData,
	}

	resultJSON, err := json.Marshal(result)
	if err != nil {
		return "", err
	}

	refresh.RefreshLogin()

	return string(resultJSON), nil
}
