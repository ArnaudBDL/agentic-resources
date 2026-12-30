// Arrière-plan de l'extension — squelette.
// Écouter les messages typés du popup et des scripts de contenu.
type Message = { type: 'ping' };

function handle(message: Message): string {
  return message.type === 'ping' ? 'pong' : 'inconnu';
}

export { handle };
