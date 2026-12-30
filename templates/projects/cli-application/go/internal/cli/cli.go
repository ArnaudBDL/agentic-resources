package cli

import (
	"fmt"
	"io"
)

// Codes de sortie : 0 succès, 1 erreur d'exécution, 2 erreur d'usage.
const usage = `Usage : app <commande> [options]

Commandes :
  version   Affiche la version
  help      Affiche cette aide
`

func Run(args []string, stdout, stderr io.Writer) int {
	if len(args) == 0 {
		fmt.Fprint(stderr, usage)
		return 2
	}
	switch args[0] {
	case "version", "--version":
		fmt.Fprintln(stdout, Version)
		return 0
	case "help", "--help", "-h":
		fmt.Fprint(stdout, usage)
		return 0
	default:
		fmt.Fprintf(stderr, "commande inconnue : %s\n%s", args[0], usage)
		return 2
	}
}
