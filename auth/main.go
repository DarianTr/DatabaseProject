package auth

import (
	"database_project/database"
	"fmt"
	"github.com/gofiber/fiber/v2"
	"github.com/golang-jwt/jwt/v5"
	"net/http"
	"time"
)

func GetUsernameFromCookie(c *fiber.Ctx) (string, error) {
	cookie := c.Cookies("token")
	tknStr := cookie
	claims := &Claims{}
	_, err := jwt.ParseWithClaims(tknStr, claims, func(token *jwt.Token) (any, error) {
		return GetJWTKey(), nil
	})
	if err != nil {
		return "", err
	}
	return claims.Username, nil
}

//var users = map[string]string{
//	"user1": "password1",
//	"user2": "password2",
//}

var jwtKey = []byte("SECRET_KEY")

type Credentials struct {
	Password string `json:"password"`
	Username string `json:"username"`
}

type Claims struct {
	Username string `json:"username"`
	jwt.RegisteredClaims
}

func GetJWTKey() []byte {
	return jwtKey
}

func Signin(c *fiber.Ctx) error {
	var creds Credentials
	err := c.BodyParser(&creds)

	fmt.Println(creds)

	if err != nil {
		return c.Status(http.StatusBadRequest).SendString("Bad Request")
	}

	db := database.ConnectDBAdmin()
	defer db.Close()

	rows, ok := db.Query("SELECT password FROM Users WHERE username=$1 LIMIT 1;", creds.Username)

	expectedPassword := ""

	if rows.Next() {
		err := rows.Scan(&expectedPassword)
		if err != nil {
			return err
		}
	}

	if ok != nil || expectedPassword != creds.Password {
		return c.Status(http.StatusUnauthorized).SendString("Unauthorized")
	}

	expirationTime := time.Now().Add(200 * time.Minute)
	claims := &Claims{
		Username: creds.Username,
		RegisteredClaims: jwt.RegisteredClaims{
			ExpiresAt: jwt.NewNumericDate(expirationTime),
		},
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	tokenString, err := token.SignedString(jwtKey)
	if err != nil {
		return c.Status(http.StatusInternalServerError).SendString("Internal Server Error")
	}

	cookie := fiber.Cookie{
		Name:    "token",
		Value:   tokenString,
		Expires: expirationTime,
	}

	c.Cookie(&cookie)
	return nil

	//return c.SendString("Login Successful")
}

func Refresh(c *fiber.Ctx) error {
	cookie := c.Cookies("token")

	if cookie == "" {
		return c.Status(http.StatusUnauthorized).SendString("Unauthorized")
	}

	tknStr := cookie
	claims := &Claims{}
	tkn, err := jwt.ParseWithClaims(tknStr, claims, func(token *jwt.Token) (any, error) {
		return jwtKey, nil
	})
	if err != nil {
		if err == jwt.ErrSignatureInvalid {
			return c.Status(http.StatusUnauthorized).SendString("Unauthorized")
		}
		return c.Status(http.StatusBadRequest).SendString("Bad Request")
	}
	if !tkn.Valid {
		return c.Status(http.StatusUnauthorized).SendString("Unauthorized")
	}

	//if time.Until(claims.ExpiresAt.Time) > 30*time.Second {
	//	println(time.Until(claims.ExpiresAt.Time))
	//	return c.Status(http.StatusBadRequest).SendString("Bad Request a")
	//}

	expirationTime := time.Now().Add(200 * time.Minute)
	claims.ExpiresAt = jwt.NewNumericDate(expirationTime)
	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	tokenString, err := token.SignedString(jwtKey)
	if err != nil {
		return c.Status(http.StatusInternalServerError).SendString("Internal Server Error")
	}

	cookieS := fiber.Cookie{
		Name:    "token",
		Value:   tokenString,
		Expires: expirationTime,
	}

	c.Cookie(&cookieS)

	return nil
	//return c.SendString("Token Refreshed")
}

func Logout(c *fiber.Ctx) error {
	c.Cookie(&fiber.Cookie{
		Name:    "token",
		Expires: time.Now().Add(-time.Hour * 24),
		Value:   "",
	})
	return nil
}

func ValidateToken(c *fiber.Ctx) error {
	jwtToken := c.Cookies("token")
	parsedToken, err := jwt.Parse(jwtToken, func(token *jwt.Token) (interface{}, error) {
		return jwtKey, nil
	})
	if err != nil {
		c.SendStatus(401)
		return nil
	}
	if parsedToken.Valid {
		err = c.SendStatus(200)
		username, err := GetUsernameFromCookie(c)
		if err != nil {
			c.SendStatus(401)
			return nil
		}
		db := database.ConnectDBAdmin()
		defer db.Close()

		row := db.QueryRow("SELECT id FROM USERS WHERE username = $1", username)
		var UID int
		err = row.Scan(&UID)
		if err != nil {
			c.SendStatus(401)
			return nil
		}
	} else {
		c.SendStatus(401)
	}
	return nil
}

func Register(c *fiber.Ctx) error {
	var creds Credentials
	err := c.BodyParser(&creds)
	if err != nil {
		return err
	}

	db := database.ConnectDBAdmin()
	defer db.Close()

	_, err = db.Exec("INSERT INTO Users (username, password) VALUES ($1, $2)", creds.Username, creds.Password)

	if err != nil {
		return err
	}
	return nil
}
