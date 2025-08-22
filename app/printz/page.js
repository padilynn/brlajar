'use client'

    import Link from "next/link";
import { useState } from "react";

export default function Home() {
    const [huruf, setHuruf] = useState("R")

    function ubahHuruf() {
        setHuruf("Q")

    }

    return (
        <div className="flex flex-col justify-center items-center h-screen"> 
            <button onClick={ubahHuruf}>Ngubah huruf</button>

            <div>
                print {huruf}
            </div>
        </div>

       
    )  
}