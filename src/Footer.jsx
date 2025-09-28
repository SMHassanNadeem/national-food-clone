import { Link } from "react-router-dom"
import contact from "./assets/contact.svg"
export default function FooterFun() {
    return (
        <div className="w-[98vw] xl:container mx-auto h-fit  md:h-[300px] bg-gray-200 flex flex-col">
            <div className="flex flex-col md:flex-row">
                <div className=" pt-[50px]">
                    <div className=" border-r border-black pl-6">
                        <h5 className="!text-red-700">National Food Limited</h5>
                        <div className="flex flex-wrap">
                            <Link className="!no-underline" to={"/"}>
                                <p className="text-black mr-2 text-sm">A1 Cash & Carry</p>
                            </Link>
                            <Link className="!no-underline" to={"/"}>
                                <p className="text-black mr-2 text-sm">Career</p>
                            </Link>
                            <Link className="!no-underline" to={"/"}>
                                <p className="text-black mr-2 text-sm">Code of Business Conduct</p>
                            </Link>
                            <Link className="!no-underline" to={"/"}>
                                <p className="text-black mr-2 text-sm">Global Presence</p>
                            </Link>
                            <Link className="!no-underline" to={"/"}>
                                <p className="text-black mr-2 text-sm">Contact Us</p>
                            </Link>
                            <Link className="!no-underline" to={"/"}>
                                <p className="text-black mr-2 text-sm">Become A Distributor</p>
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="pt-[50px] pl-6">
                    <div className="border-r border-black pr-6">
                        <h5 className="!text-red-700">Investor Feedback</h5>
                        <div className="flex flex-col space-y-2">
                            <Link to="/" className="text-black text-sm !no-underline">P +92 21 35662687</Link>
                            <Link to="/" className="text-black text-sm !no-underline">P +92 21 35684870</Link>
                            <Link to="/" className="text-black text-sm !no-underline">E corporate.secretary@nfoods.com</Link>
                            <Link to="/" className="text-black text-sm !no-underline">12/CL-6, Claremont Road, Civil Lines, Karachi 75530 P.O. Box No. 15509</Link>
                        </div>
                    </div>
                </div>
                <div className="pt-[50px] pl-6">
                    <div className="">
                        <h5 className="!text-red-700">Customer Feedback</h5>
                        <img className="w-[25%] md:w-[100%]" loading="lazy" src={contact} alt="" />
                    </div>
                </div>
                <div className="pt-[50px] pl-6">
                    <div className="border-r border-black pr-6">
                        <h5 className="!text-red-700">Connect Now</h5>
                        <div className="flex space-x-2">
                            <Link to="/" className="text-white text-sm !no-underline rounded-sm p-[7px] bg-red-700  w-[32px] h-[32px]"><i class="fa-brands fa-facebook-f"></i></Link>
                            <Link to="/" className="text-white text-sm !no-underline rounded-sm p-[7px] bg-red-700  w-[32px] h-[32px]"><i class="fa-brands fa-youtube"></i></Link>
                            <Link to="/" className="text-white text-sm !no-underline rounded-sm p-[7px] bg-red-700  w-[32px] h-[32px]"><i class="fa-brands fa-linkedin-in"></i></Link>
                        </div>
                    </div>
                </div>
            </div>
            <div className="pt-[10px] pl-6">
                <p>© 2025 National Foods, All Rights Reserved.<br/> Last updated on: Sep 2025</p>
            </div>
        </div>
    )
}


