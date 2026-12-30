package main

import (
	"os"

	"example.invalid/<nom-application>/internal/cli"
)

func main() {
	os.Exit(cli.Run(os.Args[1:], os.Stdout, os.Stderr))
}
