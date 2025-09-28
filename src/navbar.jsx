import { Link } from "react-router-dom"
import logo from "./assets/logo.png";
import { useState } from "react";
export default function Navbar() {
    const users = ["our-story", "Home", "Form", "Kuch bhi", "Ahmed"];
    const [results, setResults] = useState([]);
    const [navtoggle, setnavtoggle] = useState(false);
    const [searchValue, setSearchValue] = useState('')
    function setSearchValueFun(param) {
        setSearchValue(param.target.value)
        const output = users.filter(item =>
            item.toLowerCase().includes(searchValue.toLowerCase().replaceAll(" ", "-"))
        );
        setResults(output);
    }
    function submit(param) {
        param.preventDefault();
        setSearchValue("");
    }
    function clear(){
        setSearchValue("")
    }

    return (
        <div className="w-[100vw] xl:container mx-auto mt-7 z-20 sticky top-5 h-[60px]">
            <div className="!w-[100%] h-20 mx-auto px-4 flex justify-between bg-red-700 min-w-fit relative p-3 top-[-30px]">
                <Link className="!text-white" to="/home">
                    <img className="h-12 w-auto" src={logo} alt="abc" />
                </Link>
                <div className="hidden lg:block mt-[-20px]">
                    <ul className="z-100 flex justify-around mt-5 text-white text-sm">
                        <li className="mr-2.5 md:text-xs">About Us</li>
                        <li className="mr-2.5 md:text-xs">Investor Relations</li>
                        <li className="mr-2.5 md:text-xs">Governance</li>
                        <li className="mr-2.5 md:text-xs">Media</li>
                        <li className="mr-2.5 md:text-xs">Our Food</li>
                        <li className="mr-2.5 md:text-xs">Brand Story</li>
                        <li className="mr-2.5 md:text-xs">CSR & Sustainability</li>
                    </ul>
                </div>
                <div className="flex">
                    <div className="w-70 p-5 z-10 sm:text-white hidden lg:block sm:w-[200px]  mt-[-30px]">
                        <form onSubmit={submit}>
                            <input value={searchValue} autoComplete="off" onChange={setSearchValueFun} id="search" type="text" placeholder="Search" className=" border-gray-400 border-2 container sm:text-white sm:border-white sm:w-[100%]" />
                            <label onClick={submit} htmlFor="search" className=" text-gray-400 block relative left-[-5px] top-[-25px] sm:ml-22 sm:text-white"><i class="fa-solid fa-magnifying-glass"></i></label>
                        </form>
                        {
                            searchValue.length > 0 ?
                                results.length > 0 ?
                                    <ul className="bg-white text-black mt-2 border rounded p-2">
                                        {results.map((r, i) => (
                                            <Link onClick={clear} className="!no-underline" to={r}><p key={i} className="text-sm">{r}</p></Link>
                                        ))}
                                    </ul>
                                    : null : null
                        }
                    </div>
                    <div className="!bg-red-700 p-3" variant="contained" onClick={() => { setnavtoggle(!navtoggle) }}>
                        {navtoggle ? <p className="transition-all duration-300 text-2xl cursor-default rotate-90 text-white">X</p> : <span className="transition-all duration-300 text-2xl text-white"><i class="fas fa-bars"></i></span>}
                    </div>
                </div>
            </div>
            <div className={navtoggle ? 'container flex flex-col items-center bg-gray-300 text-black absolute mt-[-30px] h-[100vh]' : 'hidden'}>
                <div className="w-70 p-5 z-10 sm:mt-[-90px] block lg:hidden">
                    <form onSubmit={submit}>
                        <input autoComplete="off" value={searchValue} onChange={setSearchValueFun} name="search" id="search" type="text" placeholder="Search" className=" border-gray-400 border-2 container mt-5" />
                        <label onClick={submit} htmlFor="search" className=" text-gray-400 ml-[-20px] block absolute mt-[50px]"><i class="fa-solid fa-magnifying-glass"></i></label>
                    </form>
                    {
                            searchValue.length > 0 ?
                                results.length > 0 ?
                                    <ul className="bg-white text-black mt-2 border rounded p-2">
                                        {results.map((r, i) => (
                                            <Link onClick={clear} className="!no-underline" to={"/page1"}><p key={i} className="text-sm">{r}</p></Link>
                                        ))}
                                    </ul>
                                    : null : null
                    }
                </div>
                <div>
                    <Link><div className="w-70 border-b-2 mt-3.5">Our Story</div></Link>
                </div>
                <div>
                    <Link><div className="w-70 border-b-2">Our Food</div></Link>
                </div>
                <div>
                    <Link><div className="w-70 border-b-2">Our People</div></Link>
                </div>
                <div>
                    <Link><div className="w-70 border-b-2">Our Impact</div></Link>
                </div>
            </div>
        </div>
    )
}


