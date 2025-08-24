
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use std::process::Command;
use tauri::command;

#[command]
#[tauri::command]
fn list_passwords() -> Result<String, String> {
let output = Command::new("src-tauri/bin/passy")
.arg("list")
.output()
.map_err(|e| e.to_string())?;


Ok(String::from_utf8_lossy(&output.stdout).to_string())
}


#[tauri::command]
fn add_password(name: String) -> Result<String, String> {
let output = Command::new("src-tauri/bin/passy")
.arg("add")
.arg(name)
.output()
.map_err(|e| e.to_string())?;


Ok(String::from_utf8_lossy(&output.stdout).to_string())
}


#[tauri::command]
fn generate_password() -> Result<String, String> {
let output = Command::new("src-tauri/bin/passy")
.arg("generate")
.output()
.map_err(|e| e.to_string())?;


Ok(String::from_utf8_lossy(&output.stdout).to_string())
}


fn main() {
tauri::Builder::default()
.invoke_handler(tauri::generate_handler![
list_passwords,
add_password,
generate_password
])
.run(tauri::generate_context!())
.expect("error while running tauri application");
}