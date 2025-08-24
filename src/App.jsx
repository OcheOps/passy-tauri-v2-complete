import { useState } from "react"
import Home from "./pages/Home"
import Add from "./pages/Add"
import Generate from "./pages/Generate"


export default function App() {
const [page, setPage] = useState("home")


return (
<div className="bg-gray-900 min-h-screen text-white p-6">
<nav className="flex gap-4 mb-6">
<button onClick={() => setPage("home")} className="hover:underline">🔐 View</button>
<button onClick={() => setPage("add")} className="hover:underline">➕ Add</button>
<button onClick={() => setPage("generate")} className="hover:underline">🔁 Generate</button>
</nav>


{page === "home" && <Home />}
{page === "add" && <Add />}
{page === "generate" && <Generate />}
</div>
)
}