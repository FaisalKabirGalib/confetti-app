use tauri::{AppHandle, Emitter};
use tauri_plugin_global_shortcut::{Code, Modifiers, Shortcut, ShortcutState, GlobalShortcutExt};

// Tauri command to trigger confetti from frontend
#[tauri::command]
fn trigger_confetti(app: AppHandle) -> Result<(), String> {
    app.emit("confetti-trigger", ())
        .map_err(|e| e.to_string())?;
    Ok(())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_global_shortcut::Builder::new().build())
        .invoke_handler(tauri::generate_handler![trigger_confetti])
        .setup(|app| {
            // Register global shortcut: Alt+Ctrl+Shift+C
            let shortcut = Shortcut::new(
                Some(Modifiers::ALT | Modifiers::CONTROL | Modifiers::SHIFT),
                Code::KeyC,
            );

            let app_handle = app.handle().clone();
            app.global_shortcut().on_shortcut(shortcut, move |_app, _shortcut, event| {
                if event.state == ShortcutState::Pressed {
                    // Emit event to frontend when shortcut is pressed
                    let _ = app_handle.emit("confetti-trigger", ());
                }
            })?;

            // Try to register shortcut, but don't fail if already registered
            if let Err(e) = app.global_shortcut().register(shortcut) {
                eprintln!("Warning: Could not register global shortcut: {}", e);
                eprintln!("Confetti will still work, just use the button!");
            }

            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
