#!/usr/bin/env node
// Point d'entrée CLI — squelette.
// TODO: enregistrer les commandes et analyser les arguments.
function main(argv: string[]): number {
  if (argv.includes('--help') || argv.length === 0) {
    console.log('Usage : <nom-cli> <commande> [options]');
    return 0;
  }
  console.error(`Commande inconnue : ${argv[0]}`);
  return 2;
}

process.exit(main(process.argv.slice(2)));
