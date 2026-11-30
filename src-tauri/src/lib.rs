use std::path::{Path, PathBuf};
use std::sync::Mutex;
use tauri::{AppHandle, DragDropEvent, Emitter, Manager, WindowEvent};
use tauri_plugin_fs::FsExt;

#[derive(Default)]
struct PendingPdf(Mutex<Option<PathBuf>>);

fn queue_pdf(app: &AppHandle, paths: impl IntoIterator<Item = PathBuf>) {
    let Some(path) = paths.into_iter().find(|path| {
        path.extension()
            .is_some_and(|ext| ext.eq_ignore_ascii_case("pdf"))
            && !path.is_dir()
    }) else {
        return;
    };
    *app.state::<PendingPdf>().0.lock().unwrap() = Some(path);
    let _ = app.emit_to("main", "refpin-open-pdf", ());
}

// 路径只来自系统启动参数或原生拖放。页面只能领取待打开项，不能传入路径申请授权。
#[tauri::command]
fn take_pending_pdf(app: AppHandle) -> Result<Option<PathBuf>, ()> {
    let path = app.state::<PendingPdf>().0.lock().unwrap().take();
    if let Some(file) = path.as_ref().filter(|file| file.is_file()) {
        app.fs_scope().allow_file(file).map_err(|_| ())?;
    }
    Ok(path)
}

pub fn run() {
    let mut context = tauri::generate_context!();
    let plugins = &mut context.config_mut().plugins.0;
    plugins.insert(
        "fs".into(),
        [("scopeDroppedPaths", false)].into_iter().collect(),
    );
    plugins.insert(
        "http".into(),
        [("scopeRedirects", true)].into_iter().collect(),
    );
    tauri::Builder::default()
        .manage(PendingPdf::default())
        .plugin(tauri_plugin_single_instance::init(|app, args, cwd| {
            queue_pdf(
                app,
                args.into_iter()
                    .skip(1)
                    .map(|arg| Path::new(&cwd).join(arg)),
            );
            if let Some(window) = app.get_webview_window("main") {
                let _ = window.unminimize();
                let _ = window.show();
                let _ = window.set_focus();
            }
        }))
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_persisted_scope::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_http::init())
        .invoke_handler(tauri::generate_handler![take_pending_pdf])
        .setup(|app| {
            let cwd = std::env::current_dir()?;
            queue_pdf(
                app.handle(),
                std::env::args_os().skip(1).map(|arg| cwd.join(arg)),
            );
            Ok(())
        })
        .on_window_event(|window, event| {
            if let WindowEvent::DragDrop(DragDropEvent::Drop { paths, .. }) = event {
                queue_pdf(window.app_handle(), paths.iter().cloned());
            }
        })
        .build(context)
        .expect("无法启动 RefPin 桌面阅读器")
        .run(|_app, _event| {
            #[cfg(target_os = "macos")]
            if let tauri::RunEvent::Opened { urls } = _event {
                queue_pdf(_app, urls.iter().filter_map(|url| url.to_file_path().ok()));
            }
        });
}
