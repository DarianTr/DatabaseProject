package database

import (
	"database/sql"
	"fmt"
	"github.com/joho/godotenv"
	//_ "github.com/tursodatabase/libsql-client-go/libsql"
	_ "github.com/lib/pq"
	"os"
)

func ConnectDB() *sql.DB {
	err := godotenv.Load(".env")

	if err != nil {
		fmt.Fprintf(os.Stderr, "Error loading .env")
		os.Exit(1)

	}

	//baseurl := os.Getenv("TURSO_DATABASE_URL")
	//token := os.Getenv("TURSO_AUTH_TOKEN")
	//
	//url := baseurl + "?authToken=" + token
	//
	//db, err := sql.Open("libsql", url)

	db, err := sql.Open("postgres", fmt.Sprintf("host=%s user=%s password=%s dbname=%s sslmode=disable", os.Getenv("POSTGRES_HOST"), os.Getenv("POSTGRES_USER"), os.Getenv("POSTGRES_PASSWORD"), os.Getenv("POSTGRES_DB")))

	if err != nil {
		fmt.Fprintf(os.Stderr, "failed to open db: %s", err)
		os.Exit(1)
	}

	return db
}

func ConnectDBAdmin() *sql.DB {
	err := godotenv.Load(".env")

	if err != nil {
		fmt.Fprintf(os.Stderr, "Error loading .env")
		os.Exit(1)

	}

	db, err := sql.Open("postgres", fmt.Sprintf("host=%s user=%s password=%s dbname=%s sslmode=disable", os.Getenv("POSTGRES_HOST"), os.Getenv("POSTGRES_ADMIN"), os.Getenv("POSTGRES_ADMIN_PASSWORD"), os.Getenv("POSTGRES_DB")))

	if err != nil {
		fmt.Fprintf(os.Stderr, "failed to open db: %s", err)
		os.Exit(1)
	}

	return db
}
