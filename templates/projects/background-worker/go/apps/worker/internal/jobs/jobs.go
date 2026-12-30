// Package jobs : un gestionnaire par type de tâche.
// Chaque gestionnaire est idempotent : rejouer la même tâche
// ne doit pas produire d'effet en double.
package jobs
