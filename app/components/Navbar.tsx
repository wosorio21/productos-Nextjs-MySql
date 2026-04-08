import Link from "next/link";

function Navbar(){
return (
    <nav className = "bg-zinc-700 py-3 mb-2">
        <div className="container mx-auto px-10 flex justify-between items-center">
            
            <Link href ="/products">
                <h3 className="text-3xl" >Next MySQL</h3>
            </Link>
            
            <ul>
                <li>
                    <Link href="/new" className="text-sky-500 hover:text-sky-400" > New
                    </Link>
                </li>
            </ul>
        </div>

    </nav>
)
}

export default Navbar