package refresh

import (
	"net/http"
	"time"
)

func RefreshLogin() {
	//refresh login
	client := &http.Client{
		Timeout: 10 * time.Second,
	}
	url := "/api/auth/refresh"
	req, _ := http.NewRequest("POST", url, nil)
	client.Do(req)
}
