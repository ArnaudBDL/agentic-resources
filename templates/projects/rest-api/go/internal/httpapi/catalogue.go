package httpapi

import (
	"net/http"
	"strconv"
)

// Exemple générique : pagination homogène, données à brancher sur le domaine.
func listCatalogue(w http.ResponseWriter, r *http.Request) {
	page := max(1, atoiOr(r.URL.Query().Get("page"), 1))
	perPage := min(100, max(1, atoiOr(r.URL.Query().Get("per_page"), 20)))
	writeJSON(w, http.StatusOK, map[string]any{
		"data": []any{},
		"pagination": map[string]int{
			"page": page, "per_page": perPage, "total": 0, "pages": 0,
		},
	})
}

func atoiOr(s string, fallback int) int {
	if n, err := strconv.Atoi(s); err == nil {
		return n
	}
	return fallback
}
