import { useState } from "react"
import { invoke } from "@tauri-apps/api/tauri"


export default function Add() {
const [site, setSite] = useState("")
const [password, setPassword] = useState("")
const [message, setMessage] = useState("")


const handleAdd = async () => {
try {
const res = await invoke("add_password", { site, password })
setMessage(res)
setSite("")
setPassword("")
} catch (err) {
setMessage("❌ Error: " + err)
}
}


return (
<div>
<h2 className="text-xl font-bold mb-4">➕ Add New Password</h2>
<input
type="text"
placeholder="site.com"
value={site}
onChange={(e) => setSite(e.target.value)}
className="border rounded p-2 w-full mb-2"
/>
<input
type="text"
placeholder="password"
value={password}
onChange={(e) => setPassword(e.target.value)}
className="border rounded p-2 w-full mb-2"
/>
<button
onClick={handleAdd}
className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
>
Save
</button>
{message && <p className="mt-4 text-green-400">{message}</p>}
</div>
)
}