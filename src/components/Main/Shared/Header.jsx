import { useState } from "react"
import { Link, useLocation } from "react-router"

export function MainHeader() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const location = useLocation()

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen)
    const closeMenu = () => setIsMenuOpen(false)

    const navLinks = [
        { label: "Home", to: "/" },
        { label: "Shop", to: "/shop" },
        { label: "Blog", to: "/blog" },
        { label: "About", to: "/about" },
        { label: "Contact", to: "/contact" }
    ]

    return (
        <header className="flex justify-between items-center py-[25px] px-[100px] bg-[#E3E6F3] shadow-[0_5px_15px_rgba(0,0,0,0.06)] z-[999] sticky top-0 left-0 max-[477px]:px-[30px]">
            <Link to="/">
                <img
                    src="/imgs/logo.png"
                    className="logo"
                    alt=""
                    width="150"
                    height="50"
                />
            </Link>

            <div>
                <ul
                    className={`flex justify-center items-center
                        max-[799px]:flex-col max-[799px]:justify-start max-[799px]:items-start
                        max-[799px]:fixed max-[799px]:top-0 max-[799px]:h-screen max-[799px]:w-[300px]
                        max-[799px]:bg-[#E3E6F3] max-[799px]:shadow-[0_40px_60px_rgba(0,0,0,0.1)]
                        max-[799px]:pt-[80px] max-[799px]:pb-0 max-[799px]:pr-0 max-[799px]:pl-[10px]
                        max-[799px]:transition-all max-[799px]:duration-300 max-[799px]:z-50
                        ${isMenuOpen ? "max-[799px]:right-0" : "max-[799px]:-right-[300px]"}`}>
                    {navLinks.map(({ label, to }) => (
                        <li
                            key={to}
                            className="list-none py-0 px-[20px] relative max-[799px]:mb-[25px]">
                            <Link
                                to={to}
                                onClick={closeMenu}
                                className={`no-underline text-[16px] font-[700] leading-none tracking-[0.015em] transition-[color] duration-[30ms] ease-linear relative group
                                    ${location.pathname === to ? "text-[#088178]" : "text-[#1a1a1a] hover:text-[#088178]"}`}>
                                {label}
                                <span
                                    className={`absolute bottom-[-4px] left-[1px] h-[3.3px] bg-[#088178] leading-[0] transition-all duration-200
                                        ${location.pathname === to ? "w-[75%]" : "w-0 group-hover:w-[75%]"}`}
                                />
                            </Link>
                        </li>
                    ))}

                    <li
                        id="lg-bag"
                        className="list-none py-0 px-[20px] relative max-[799px]:hidden">
                        <Link
                            to="/cart"
                            className="no-underline text-[20px] font-[700] text-[#1a1a1a] hover:text-[#088178]">
                            <i className="far fa-shopping-bag" />
                        </Link>
                    </li>

                    <Link
                        to="#"
                        onClick={closeMenu}
                        className="hidden max-[799px]:block absolute top-[30px] left-[30px] text-[#222] text-[24px] no-underline">
                        <i className="far fa-times" />
                    </Link>
                </ul>
            </div>

            <div className="hidden max-[799px]:flex items-center">
                <Link
                    to="/cart"
                    className="no-underline text-[#1a1a1a]">
                    <i className="far fa-shopping-bag" />
                </Link>
                <i
                    onClick={toggleMenu}
                    className="fas fa-outdent text-[#1a1a1a] text-[24px] pl-[20px] cursor-pointer"
                />
            </div>
        </header>
    )
}
