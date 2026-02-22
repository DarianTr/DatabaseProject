package main

import (
	"database_project/auth"
	"database_project/controllers"
	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	"github.com/gofiber/template/html/v2"
)

//func setupRoutes() {
//	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
//		fmt.Fprintf(w, "Simple Server")
//	})
//}

func main() {
	engine := html.New("./views", ".tmpl")

	app := fiber.New(fiber.Config{
		Views: engine,
	})

	app.Use(cors.New(cors.Config{
		AllowHeaders:     "Origin,Content-Type,Accept,Content-Length,Accept-Language,Accept-Encoding,Connection,Access-Control-Allow-Origin",
		AllowOrigins:     "*",
		AllowCredentials: false,
		AllowMethods:     "GET,POST,HEAD,PUT,DELETE,PATCH,OPTIONS",
	}))

	app.Static("/", "./public")

	app.Post("/api/level", controllers.GetLevel)
	app.Get("/api/exec", controllers.Execute)
	app.Get("/api/modules", controllers.GetModules)
	app.Post("/api/updateUser", controllers.UpdateUser)
	app.Get("/api/GLeaderboard", controllers.GetGLeaderboard)
	app.Post("/api/levelinfo", controllers.GetLevelInfo)
	app.Post("/api/LLeaderboard", controllers.GetLLeaderboard)

	app.Post("/api/auth/signin", auth.Signin)
	app.Post("/api/auth/refresh", auth.Refresh)
	app.Post("/api/auth/logout", auth.Logout)
	app.Post("/api/auth/validate", auth.ValidateToken)
	app.Post("/api/auth/register", auth.Register)

	frontendRoutes := []string{
		"/",
		"/about",
		"/hospital",
		"/level",
		"/login",
	}

	for _, route := range frontendRoutes {
		app.Get(route, controllers.Home)
	}

	//setupRoutes()
	//http.ListenAndServe("localhost:3000", nil)
	app.Listen(":8080")
}
