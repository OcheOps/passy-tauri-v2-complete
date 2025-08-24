import { useState } from "react"
import { invoke } from "@tauri-apps/api/tauri"


export default function Generate() {
const [length, setLength] = useState(16)
const [generated, setGenerated] = useState("")


const handleGenerate = async () => {
try {
const result = await invoke("generate_password", { length })
setGenerated(result)
} catch (err) {
console.error(err)
}
}


return (
<div>
<h2 className="text-xl font-bold mb-4">🔁 Generate Password</h2>
<input
type="number"
value={length}
onChange={(e) => setLength(Number(e.target.value))}
className="border rounded p-2 w-full mb-2"
min={4}
max={64}
/>
<button
onClick={handleGenerate}
className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
>
Generate
</button>
{generated && (
<div className="mt-4 p-3 bg-black text-white rounded font-mono">{generated}</div>
)}
</div>
)
}