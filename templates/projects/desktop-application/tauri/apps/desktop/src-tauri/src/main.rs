// Point d'entrée Tauri — squelette.
// Les commandes exposées au front sont déclarées explicitement ici.
fn main() {
    tauri::Builder::default()
        // TODO: enregistrer les commandes du domaine.
        .run(tauri::generate_context!())
        .expect("erreur au lancement de l'application");
}
