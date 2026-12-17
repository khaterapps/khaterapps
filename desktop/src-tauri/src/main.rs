// Omar Calculator - desktop shell.
// The app itself is the same single HTML file the Android build uses:
// it is embedded into this binary at build time (see tauri.conf.json).
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("error while running Omar Calculator");
}
