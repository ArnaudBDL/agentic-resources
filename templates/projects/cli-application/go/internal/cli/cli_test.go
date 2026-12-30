package cli

import (
	"bytes"
	"testing"
)

func TestRunVersion(t *testing.T) {
	var out, errOut bytes.Buffer
	if code := Run([]string{"version"}, &out, &errOut); code != 0 {
		t.Fatalf("code = %d, attendu 0", code)
	}
}

func TestRunUnknown(t *testing.T) {
	var out, errOut bytes.Buffer
	if code := Run([]string{"inconnue"}, &out, &errOut); code != 2 {
		t.Fatalf("code = %d, attendu 2", code)
	}
}
