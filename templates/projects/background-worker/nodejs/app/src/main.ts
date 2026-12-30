// Point d'entrée du worker — squelette.
// Arrêt propre : terminer la tâche en cours avant de sortir.
let stopping = false;

process.on('SIGTERM', () => {
  stopping = true;
});

async function main(): Promise<void> {
  console.log('worker démarré');
  // TODO: consommer la file tant que stopping est faux.
  void stopping;
}

void main();
