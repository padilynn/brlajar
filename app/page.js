import Link from "next/link";

export default function Home() {
    return (
        <div className="flex flex-col bg-green-500 justify-center items-center ">
            <h1>Home</h1>
            <Link href="/dasboard">dasboard</Link>
             <Link href="/customer">customer</Link>
              <Link href="/customer/reguler">reguler</Link>



        </div>
    );
}