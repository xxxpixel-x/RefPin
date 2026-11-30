pub fn run() {
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("无法启动 RefPin 桌面阅读器");
}
