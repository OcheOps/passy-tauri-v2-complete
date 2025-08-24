import { useEffect, useState } from "react"
import { invoke } from "@tauri-apps/api/tauri"

export default function Home() {
  const [data, setData] = useState([])

  useEffect(() => {
    invoke("list_passwords") // <- same name as in #[tauri::command]
      .then((result) => {
        // If the result is a string, split by newline for display
        const lines = result.split("\n").filter(Boolean)
        setData(lines)
      })
      .catch((err) => {
        console.error("Error:", err)
      })
  }, [])

  return (
    <div>
      <h2>Saved Passwords</h2>
      <ul>
        {data.map((line, idx) => (
          <li key={idx}>{line}</li>
        ))}
      </ul>
    </div>
  )
}
