// Point d'entrée du worker — squelette.
package main

import (
	"context"
	"log"
	"os/signal"
	"syscall"
)

func main() {
	ctx, stop := signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)
	defer stop()
	log.Println("worker démarré")
	// TODO: consommer la file jusqu'à annulation du contexte.
	<-ctx.Done()
	log.Println("arrêt propre")
}
