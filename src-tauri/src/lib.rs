use rusqlite::{params, Connection};
use serde::{Deserialize, Serialize};
use std::fs;
use std::path::PathBuf;
use std::sync::Mutex;
use tauri::{AppHandle, Manager, State};

struct AppDb(Mutex<Connection>);

#[derive(Serialize, Deserialize)]
pub struct ProjectSummary {
    pub id: String,
    pub name: String,
    pub category: String,
    pub client_name: String,
    pub page_count: i64,
    pub updated_at: String,
}

fn init_database(app_dir: &PathBuf) -> Result<Connection, String> {
    fs::create_dir_all(app_dir).map_err(|e| format!("Failed to create app data dir: {e}"))?;
    let db_path = app_dir.join("albumcraft.db");
    let conn = Connection::open(db_path).map_err(|e| format!("Failed to open SQLite db: {e}"))?;

    conn.execute_batch(
        "CREATE TABLE IF NOT EXISTS projects (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            category TEXT NOT NULL,
            client_name TEXT DEFAULT '',
            page_count INTEGER NOT NULL DEFAULT 1,
            updated_at TEXT NOT NULL,
            payload_json TEXT NOT NULL
        );
        CREATE INDEX IF NOT EXISTS idx_projects_updated ON projects(updated_at DESC);",
    )
    .map_err(|e| format!("Failed to initialize SQLite schema: {e}"))?;

    Ok(conn)
}

#[tauri::command]
fn save_project_db(
    state: State<'_, AppDb>,
    id: String,
    name: String,
    category: String,
    client_name: String,
    page_count: i64,
    updated_at: String,
    payload_json: String,
) -> Result<(), String> {
    let conn = state.0.lock().map_err(|_| "DB lock poisoned".to_string())?;
    conn.execute(
        "INSERT INTO projects (id, name, category, client_name, page_count, updated_at, payload_json)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
         ON CONFLICT(id) DO UPDATE SET
           name = excluded.name,
           category = excluded.category,
           client_name = excluded.client_name,
           page_count = excluded.page_count,
           updated_at = excluded.updated_at,
           payload_json = excluded.payload_json",
        params![id, name, category, client_name, page_count, updated_at, payload_json],
    )
    .map_err(|e| format!("Failed to save project: {e}"))?;
    Ok(())
}

#[tauri::command]
fn load_project_db(state: State<'_, AppDb>, id: String) -> Result<Option<String>, String> {
    let conn = state.0.lock().map_err(|_| "DB lock poisoned".to_string())?;
    let mut stmt = conn
        .prepare("SELECT payload_json FROM projects WHERE id = ?1")
        .map_err(|e| format!("Failed to prepare query: {e}"))?;
    let mut rows = stmt
        .query(params![id])
        .map_err(|e| format!("Query failed: {e}"))?;

    if let Some(row) = rows.next().map_err(|e| format!("Row read failed: {e}"))? {
        let json: String = row.get(0).map_err(|e| format!("Column read failed: {e}"))?;
        Ok(Some(json))
    } else {
        Ok(None)
    }
}

#[tauri::command]
fn list_projects_db(state: State<'_, AppDb>) -> Result<Vec<ProjectSummary>, String> {
    let conn = state.0.lock().map_err(|_| "DB lock poisoned".to_string())?;
    let mut stmt = conn
        .prepare("SELECT id, name, category, client_name, page_count, updated_at FROM projects ORDER BY updated_at DESC LIMIT 50")
        .map_err(|e| format!("Failed to prepare query: {e}"))?;

    let rows = stmt
        .query_map([], |row| {
            Ok(ProjectSummary {
                id: row.get(0)?,
                name: row.get(1)?,
                category: row.get(2)?,
                client_name: row.get(3)?,
                page_count: row.get(4)?,
                updated_at: row.get(5)?,
            })
        })
        .map_err(|e| format!("Failed to query projects: {e}"))?;

    let mut list = Vec::new();
    for item in rows {
        list.push(item.map_err(|e| format!("Failed to decode project row: {e}"))?);
    }
    Ok(list)
}

#[tauri::command]
fn delete_project_db(state: State<'_, AppDb>, id: String) -> Result<(), String> {
    let conn = state.0.lock().map_err(|_| "DB lock poisoned".to_string())?;
    conn.execute("DELETE FROM projects WHERE id = ?1", params![id])
        .map_err(|e| format!("Failed to delete project: {e}"))?;
    Ok(())
}

#[tauri::command]
fn get_app_data_path(app: AppHandle) -> Result<String, String> {
    let dir = app
        .path()
        .app_data_dir()
        .map_err(|e| format!("Failed to resolve app data dir: {e}"))?;
    Ok(dir.to_string_lossy().to_string())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            let app_dir = app
                .path()
                .app_data_dir()
                .expect("Failed to resolve app data directory");
            let conn = init_database(&app_dir).expect("Failed to initialize SQLite database");
            app.manage(AppDb(Mutex::new(conn)));
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            save_project_db,
            load_project_db,
            list_projects_db,
            delete_project_db,
            get_app_data_path
        ])
        .run(tauri::generate_context!())
        .expect("Error while running AlbumCraft Studio");
}
