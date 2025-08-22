'use client'

import Link from "next/link";
import { useState } from "react";


export default function Home() {
   const [huruf, setHuruf] = useState("y")
}

function ubahHuruf() {
    setHuruf("z")

    return (
        <div className="flex flex-col bg-green-500 justify-center items-center">
           <button onClick={ubahHuruf}>ubah huruf</button>
           
           <div>
            print {huruf}
           </div>
        </div>

    )
}