use std::sync::atomic::{AtomicBool, Ordering};
use tauri::{
    menu::{Menu, MenuItem, PredefinedMenuItem},
    tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent},
    AppHandle, Manager, PhysicalPosition, Position, Size, WebviewWindow, WindowEvent,
};
use tauri_plugin_global_shortcut::{GlobalShortcutExt, ShortcutState};

struct PinState(AtomicBool);

fn position_flyout(window: &WebviewWindow) -> Result<(), String> {
    let monitor = match window
        .current_monitor()
        .map_err(|error| error.to_string())?
    {
        Some(monitor) => monitor,
        None => window
            .primary_monitor()
            .map_err(|error| error.to_string())?
            .ok_or_else(|| "No display monitor is available for the VAULT flyout.".to_string())?,
    };
    let work_area = monitor.work_area();
    let scale = monitor.scale_factor();
    let logical_width = 410.0_f64.min((work_area.size.width as f64 / scale - 24.0).max(280.0));
    let logical_height = 620.0_f64.min((work_area.size.height as f64 / scale - 24.0).max(360.0));
    let width = (logical_width * scale) as i32;
    let height = (logical_height * scale) as i32;
    let margin = (12.0 * scale) as i32;
    let x = work_area.position.x + (work_area.size.width as i32 - width - margin).max(0);
    let y = work_area.position.y + (work_area.size.height as i32 - height - margin).max(0);

    window
        .set_size(Size::Logical(tauri::LogicalSize::new(
            logical_width,
            logical_height,
        )))
        .map_err(|error| error.to_string())?;
    window
        .set_position(Position::Physical(PhysicalPosition::new(x, y)))
        .map_err(|error| error.to_string())
}

fn show_flyout(app: &AppHandle) -> Result<(), String> {
    let window = app
        .get_webview_window("main")
        .ok_or_else(|| "The VAULT main window is unavailable.".to_string())?;
    position_flyout(&window)?;
    window.show().map_err(|error| error.to_string())?;
    window.set_focus().map_err(|error| error.to_string())
}

fn toggle_flyout(app: &AppHandle) {
    let Some(window) = app.get_webview_window("main") else {
        log::error!("The VAULT main window is unavailable.");
        return;
    };
    match window.is_visible() {
        Ok(true) => {
            if let Err(error) = window.hide() {
                log::error!("Unable to hide the VAULT flyout: {error}");
            }
        }
        Ok(false) => {
            if let Err(error) = show_flyout(app) {
                log::error!("Unable to show the VAULT flyout: {error}");
            }
        }
        Err(error) => log::error!("Unable to inspect VAULT window visibility: {error}"),
    }
}

#[tauri::command]
fn set_pinned_window(pinned: bool, state: tauri::State<'_, PinState>) {
    state.0.store(pinned, Ordering::Relaxed);
}

#[tauri::command]
fn set_window_mode(app: AppHandle, mode: String) -> Result<(), String> {
    let window = app
        .get_webview_window("main")
        .ok_or_else(|| "The VAULT main window is unavailable.".to_string())?;
    match mode.as_str() {
        "flyout" => show_flyout(&app),
        "expanded" => {
            let monitor = match window
                .current_monitor()
                .map_err(|error| error.to_string())?
            {
                Some(monitor) => monitor,
                None => window
                    .primary_monitor()
                    .map_err(|error| error.to_string())?
                    .ok_or_else(|| "No display monitor is available for VAULT.".to_string())?,
            };
            let work_area = monitor.work_area();
            let scale = monitor.scale_factor();
            let width = 1120.0_f64.min((work_area.size.width as f64 / scale - 24.0).max(280.0));
            let height = 740.0_f64.min((work_area.size.height as f64 / scale - 24.0).max(360.0));
            window
                .set_size(Size::Logical(tauri::LogicalSize::new(width, height)))
                .map_err(|error| error.to_string())?;
            window.center().map_err(|error| error.to_string())?;
            window.show().map_err(|error| error.to_string())?;
            window.set_focus().map_err(|error| error.to_string())
        }
        _ => Err(format!("Unsupported VAULT window mode: {mode}")),
    }
}

#[cfg(target_os = "windows")]
fn apply_native_backdrop(window: &WebviewWindow) {
    if let Err(mica_error) = window_vibrancy::apply_mica(window, Some(false)) {
        log::warn!("Mica backdrop unavailable, trying acrylic: {mica_error}");
        if let Err(acrylic_error) =
            window_vibrancy::apply_acrylic(window, Some((234, 224, 204, 220)))
        {
            log::warn!(
                "Native acrylic unavailable; CSS glass fallback will be used: {acrylic_error}"
            );
        }
    }
}

#[cfg(not(target_os = "windows"))]
fn apply_native_backdrop(_window: &WebviewWindow) {}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_global_shortcut::Builder::new().build())
        .manage(PinState(AtomicBool::new(false)))
        .invoke_handler(tauri::generate_handler![set_pinned_window, set_window_mode])
        .setup(|app| {
            if cfg!(debug_assertions) {
                app.handle().plugin(
                    tauri_plugin_log::Builder::default()
                        .level(log::LevelFilter::Info)
                        .build(),
                )?;
            }

            let flyout = MenuItem::with_id(app, "open-flyout", "Mở Flyout", true, None::<&str>)?;
            let expanded = MenuItem::with_id(
                app,
                "open-expanded",
                "Mở rộng Workspace",
                true,
                None::<&str>,
            )?;
            let separator = PredefinedMenuItem::separator(app)?;
            let quit = MenuItem::with_id(app, "quit", "Thoát", true, None::<&str>)?;
            let menu = Menu::with_items(app, &[&flyout, &expanded, &separator, &quit])?;
            let icon = app
                .default_window_icon()
                .ok_or("The VAULT tray icon is missing from the app bundle.")?
                .clone();

            TrayIconBuilder::new()
                .icon(icon)
                .menu(&menu)
                .show_menu_on_left_click(false)
                .on_menu_event(|app, event| match event.id().as_ref() {
                    "open-flyout" => {
                        if let Err(error) = show_flyout(app) {
                            log::error!("Unable to open VAULT flyout from tray: {error}");
                        }
                    }
                    "open-expanded" => {
                        if let Err(error) = set_window_mode(app.clone(), "expanded".to_string()) {
                            log::error!("Unable to expand VAULT from tray: {error}");
                        }
                    }
                    "quit" => app.exit(0),
                    _ => log::warn!("Unknown VAULT tray menu action: {}", event.id().as_ref()),
                })
                .on_tray_icon_event(|tray, event| {
                    if matches!(
                        event,
                        TrayIconEvent::Click {
                            button: MouseButton::Left,
                            button_state: MouseButtonState::Up,
                            ..
                        }
                    ) {
                        toggle_flyout(tray.app_handle());
                    }
                })
                .build(app)?;

            if let Err(error) =
                app.handle()
                    .global_shortcut()
                    .on_shortcut("Alt+V", |app, _shortcut, event| {
                        if event.state() == ShortcutState::Pressed {
                            toggle_flyout(app);
                        }
                    })
            {
                log::error!("Unable to register Alt+V global shortcut: {error}");
            }

            let window = app
                .get_webview_window("main")
                .ok_or("The VAULT main window is unavailable.")?;
            apply_native_backdrop(&window);
            let app_handle = app.handle().clone();
            window.on_window_event(move |event| {
                if matches!(event, WindowEvent::Focused(false))
                    && !app_handle.state::<PinState>().0.load(Ordering::Relaxed)
                {
                    if let Some(window) = app_handle.get_webview_window("main") {
                        if let Err(error) = window.hide() {
                            log::error!("Unable to auto-hide the VAULT flyout: {error}");
                        }
                    }
                }
            });

            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while building tauri application");
}
