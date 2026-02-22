package controllers

import (
	"database_project/auth"
	"database_project/database"
	"database_project/models"
	"database_project/refresh"
	"encoding/json"
	"fmt"
	"github.com/gofiber/fiber/v2"
	"sort"
	"strconv"
)

type data struct {
	Sql     string `json:"v"`
	Correct bool   `json:"correct"`
	Id      int    `json:"id"`
}

func UpdateUser(c *fiber.Ctx) error {
	username, err := auth.GetUsernameFromCookie(c)
	if err != nil {
		return err
	}

	db := database.ConnectDBAdmin()
	defer db.Close()

	row := db.QueryRow("SELECT id FROM USERS WHERE username = $1", username)
	var UID int
	err = row.Scan(&UID)

	if err != nil {
		return err
	}

	var p data
	err = c.BodyParser(&p)
	if err != nil {
		return err
	}

	row = db.QueryRow("SELECT done FROM UserToLevel WHERE userID = $1 AND level = $2", UID, p.Id)
	var done bool
	err = row.Scan(&done)
	if err != nil { //no entry
		_, err = db.Exec("INSERT INTO UserToLevel (userID, level, triesNeeded, done, lastInput) VALUES ($1, $2, $3, $4, $5);", UID, p.Id, 1, p.Correct, p.Sql)
		if err != nil {
			return err
		}
	} else if !done { //only if not done
		db.Exec("UPDATE UserToLevel SET triesNeeded = triesNeeded + 1, lastInput = $1, done = $2 WHERE userID = $3 and level = $4", p.Sql, p.Correct, UID, p.Id)
	}
	return nil
}

func GetModules(c *fiber.Ctx) error {
	username, err := auth.GetUsernameFromCookie(c)
	if err != nil {
		return err
	}

	var res []models.Module

	db := database.ConnectDBAdmin()
	defer db.Close()

	row := db.QueryRow("SELECT id FROM USERS WHERE username = $1", username)
	var UID int
	err = row.Scan(&UID)

	if err != nil {
		return err
	}

	row = db.QueryRow("SELECT l.module FROM UserToLevel as u, Level as l WHERE u.userID = $1 AND u.done = true AND u.level = l.id ORDER BY l.module DESC LIMIT 1;", UID)

	var maxModule int
	err = row.Scan(&maxModule)
	if err != nil {
		maxModule = 1 //first standard module
	}

	row = db.QueryRow("SELECT COUNT(*) FROM level as l LEFT JOIN usertolevel as utl ON l.id = utl.level WHERE (utl.userid = $1 AND utl.done = false) OR (utl.userid IS NULL) AND l.module = $2", UID, maxModule)
	var count int
	err = row.Scan(&count)
	if err != nil {
		maxModule = 1
	}
	if count == 0 {
		maxModule++
	}

	//row = db.QueryRow("SELECT ")

	rows, err := db.Query("SELECT * FROM MODULE")

	if err != nil {
		return err
	}

	for rows.Next() {
		mod := models.Module{}
		err = rows.Scan(&mod.ID, &mod.Description)
		if err != nil {
			return err
		}

		if mod.ID <= maxModule {
			rows2, err := db.Query("SELECT id, name FROM Level WHERE module = $1", mod.ID)
			if err != nil {
				return err
			}

			var LInM []models.LevelObj
			for rows2.Next() {
				l := models.LevelObj{}
				err = rows2.Scan(&l.ID, &l.Name)
				if err != nil {
					return err
				}

				rows3, err := db.Query("SELECT done, triesNeeded FROM UserToLevel WHERE userID = $1 AND level = $2", UID, l.ID)
				if err != nil {
					return err
				}
				var done bool
				rows3.Next()
				err = rows3.Scan(&done, &l.Tries)
				if err != nil {
					done = false
					l.Tries = 0
				}

				fmt.Println(l.Tries)
				if done {
					l.Status = models.Solved
				} else {
					l.Status = models.Open
				}
				LInM = append(LInM, l)
			}

			mod.Levels = LInM
		}

		if mod.ID < maxModule {
			mod.Status = models.Solved
		} else if mod.ID == maxModule {
			mod.Status = models.Open
		} else {
			mod.Status = models.Closed
		}
		res = append(res, mod)

	}

	j, err := json.Marshal(res)

	if err != nil {
		return err
	}
	refresh.RefreshLogin()
	fmt.Println(string(j))
	return c.Send(j)
}

func GetLevel(c *fiber.Ctx) error {
	username, err := auth.GetUsernameFromCookie(c)
	if err != nil {
		return err
	}
	payload := struct {
		LevelID string `json:"levelID"`
	}{}

	err = c.BodyParser(&payload)

	id, _ := strconv.Atoi(payload.LevelID)

	fmt.Println(id)

	if err != nil {
		return err
	}

	db := database.ConnectDBAdmin()
	defer db.Close()

	row := db.QueryRow("SELECT * FROM LEVEL WHERE ID = $1", id)

	var level models.Level
	err = row.Scan(&level.Id, &level.SolutionQuery, &level.Description, &level.Module, &level.Name)

	row = db.QueryRow("SELECT id FROM USERS WHERE username = $1", username)

	var UID int
	err = row.Scan(&UID)

	if err == nil {
		rows, err := db.Query("SELECT done, lastInput FROM UserToLevel WHERE userID = $1 AND level = $2", UID, level.Id)
		if err != nil {
			level.Solved = false
			level.LastInput = ""
		}
		rows.Next()
		err = rows.Scan(&level.Solved, &level.LastInput)

		if err != nil {
			level.Solved = false
			level.LastInput = ""
		}
	} else {
		level.Solved = false
		level.LastInput = ""
	}

	j, err := json.Marshal(level)

	if err != nil {
		return err
	}
	refresh.RefreshLogin()
	fmt.Println(string(j))
	return c.Send(j)
}

func Execute(c *fiber.Ctx) error {

	sql := c.Query("sql")

	if sql == "" {
		print("no string detected\n")
	}

	res, err := database.Execute(sql)

	if err != nil {
		j, err2 := json.Marshal(err.Error())
		if err2 != nil {
			return err
		}
		c.Send(j)
		return nil
	}
	j, err2 := json.Marshal(res)

	if err2 != nil {
		return err
	}
	fmt.Println(j)
	c.Send(j)
	refresh.RefreshLogin()
	return nil
}

func GetGLeaderboard(c *fiber.Ctx) error {

	type Leader struct {
		Name  string `json:"username"`
		Count int    `json:"count_level"`
		Tries int    `json:"needed_tries"`
	}

	db := database.ConnectDBAdmin()
	rows, err := db.Query("SELECT u.username, COUNT(utl.level), SUM(utl.triesNeeded) FROM users as u INNER JOIN UserToLevel as utl ON u.id = utl.userID WHERE utl.done = true GROUP BY u.username")
	if err != nil {
		return err
	}
	var res []Leader
	for rows.Next() {
		l := Leader{}
		rows.Scan(&l.Name, &l.Count, &l.Tries)
		res = append(res, l)
	}

	sort.Slice(res, func(i, j int) bool {
		if res[i].Count == res[j].Count {
			return res[i].Tries < res[j].Tries
		}
		return res[i].Count > res[j].Count
	})

	fmt.Println(res)

	if len(res) > 10 {
		res = res[:10]
	}

	fmt.Println(res)
	j, err := json.Marshal(res)

	if err != nil {
		return err
	}
	refresh.RefreshLogin()
	fmt.Println(string(j))

	return c.Send(j)
}

func GetLevelInfo(c *fiber.Ctx) error {
	username, err := auth.GetUsernameFromCookie(c)
	if err != nil {
		return err
	}

	payload := struct {
		LevelID string `json:"levelID"`
	}{}

	err = c.BodyParser(&payload)

	id, _ := strconv.Atoi(payload.LevelID)

	db := database.ConnectDBAdmin()
	defer db.Close()

	//row := db.QueryRow("SELECT * FROM LEVEL WHERE ID = $1", id)

	//var level models.Level
	//err = row.Scan(&level.Id, &level.SolutionQuery, &level.Description, &level.Module, &level.Name)

	row := db.QueryRow("SELECT id FROM USERS WHERE username = $1", username)

	var UID int
	err = row.Scan(&UID)

	if err != nil {
		return err
	}

	row = db.QueryRow("SELECT done FROM UserToLevel WHERE userID = $1 AND level = $2", UID, id)
	var done bool
	err = row.Scan(&done)
	if err != nil {
		done = false
	}

	row = db.QueryRow("SELECT id FROM level WHERE id > $1 ORDER BY id ASC LIMIT 1;", id)
	var nextLevel int
	err = row.Scan(&nextLevel)
	if err != nil {
		fmt.Println(err)
		nextLevel = -1
	}

	send := struct {
		Done      bool `json:"done"`
		NextLevel int  `json:"next_level"`
	}{
		done,
		nextLevel,
	}

	j, err := json.Marshal(send)

	if err != nil {
		return err
	}
	refresh.RefreshLogin()
	fmt.Println(string(j))

	return c.Send(j)
}

func GetLLeaderboard(c *fiber.Ctx) error {

	type Leader struct {
		Name  string `json:"username"`
		Tries int    `json:"needed_tries"`
	}

	payload := struct {
		LevelID string `json:"l"`
	}{}

	err := c.BodyParser(&payload)
	if err != nil {
		return err
	}
	id, _ := strconv.Atoi(payload.LevelID)
	//id := payload.LevelID
	db := database.ConnectDBAdmin()
	rows, err := db.Query("SELECT u.username, ul.triesneeded FROM UserToLevel AS ul, Users AS u  WHERE ul.done = true AND u.id = ul.userid AND ul.level = $1 GROUP BY ul.triesneeded, u.username;", id)
	if err != nil {
		return err
	}
	var res []Leader
	for rows.Next() {
		l := Leader{}
		rows.Scan(&l.Name, &l.Tries)
		res = append(res, l)
	}

	sort.Slice(res, func(i, j int) bool {
		return res[i].Tries < res[j].Tries
	})

	if len(res) > 10 {
		res = res[:10]
	}

	fmt.Println(res)
	j, err := json.Marshal(res)

	if err != nil {
		return err
	}
	refresh.RefreshLogin()
	fmt.Println(string(j))

	return c.Send(j)
}
