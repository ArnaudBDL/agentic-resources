package bibliotheque

import "testing"

func TestVersion(t *testing.T) {
	if Version() == "" {
		t.Fatal("version vide")
	}
}
