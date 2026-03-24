export default function Footer() {
    return (
        <footer className="flex flex-wrap justify-between px-[80px] py-[40px]">
            <div className="flex flex-col items-start mb-[20px]">
                <img
                    src="/imgs/logo.png"
                    alt=""
                    className="mb-[30px]"
                />

                <h4 className="text-[14px] pb-[20px]">Contact</h4>

                <p className="text-[13px] mb-[8px]">
                    <strong>Address:</strong> 562 Wellington Road, Street 32, San Franciscon
                </p>

                <p className="text-[13px] mb-[8px]">
                    <strong>Phone:</strong> +01 2222 365 /(+91) 01 2345 6789
                </p>

                <p className="text-[13px] mb-[8px]">
                    <strong>Hours:</strong> 10:00 - 18:00, Mon -Sat
                </p>

                <div className="mt-[20px]">
                    <h4 className="text-[14px] pb-[10px]">Follow us</h4>

                    <div className="flex gap-[10px] text-[#465b52]">
                        <i className="fab fa-facebook-f cursor-pointer hover:text-[#088178]"></i>
                        <i className="fab fa-twitter cursor-pointer hover:text-[#088178]"></i>
                        <i className="fab fa-instagram cursor-pointer hover:text-[#088178]"></i>
                        <i className="fab fa-pinterest-p cursor-pointer hover:text-[#088178]"></i>
                        <i className="fab fa-youtube cursor-pointer hover:text-[#088178]"></i>
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-start mb-[20px]">
                <h4 className="text-[14px] pb-[20px]">About</h4>

                <a
                    href="#"
                    className="text-[13px] mb-[10px] hover:text-[#088178]">
                    About Us
                </a>
                <a
                    href="#"
                    className="text-[13px] mb-[10px] hover:text-[#088178]">
                    Delivery Information
                </a>
                <a
                    href="#"
                    className="text-[13px] mb-[10px] hover:text-[#088178]">
                    Privacy Policy
                </a>
                <a
                    href="#"
                    className="text-[13px] mb-[10px] hover:text-[#088178]">
                    Terms & Conditions
                </a>
                <a
                    href="#"
                    className="text-[13px] mb-[10px] hover:text-[#088178]">
                    Contact Us
                </a>
            </div>

            <div className="flex flex-col items-start mb-[20px]">
                <h4 className="text-[14px] pb-[20px]">My Account</h4>

                <a
                    href="#"
                    className="text-[13px] mb-[10px] hover:text-[#088178]">
                    Sign In
                </a>
                <a
                    href="#"
                    className="text-[13px] mb-[10px] hover:text-[#088178]">
                    View Cart
                </a>
                <a
                    href="#"
                    className="text-[13px] mb-[10px] hover:text-[#088178]">
                    My Wishlist
                </a>
                <a
                    href="#"
                    className="text-[13px] mb-[10px] hover:text-[#088178]">
                    Track My Order
                </a>
                <a
                    href="#"
                    className="text-[13px] mb-[10px] hover:text-[#088178]">
                    Help
                </a>
            </div>

            <div className="flex flex-col items-start mb-[20px]">
                <h4 className="text-[14px] pb-[20px]">Install App</h4>

                <p className="text-[13px] mb-[8px]">From App Store or Google Play</p>

                <div className="flex gap-[10px] my-[10px]">
                    <img
                        src="/imgs/pay/app.jpg"
                        alt=""
                        className="border border-[#088178] rounded-[6px]"
                    />
                    <img
                        src="/imgs/pay/play.jpg"
                        alt=""
                        className="border border-[#088178] rounded-[6px]"
                    />
                </div>

                <p className="text-[13px] mb-[8px]">Secured payment Gateways</p>

                <img
                    src="/imgs/pay/pay.png"
                    alt=""
                    className="my-[10px]"
                />
            </div>

            <div className="w-full text-center mt-[20px]">
                <p className="text-[13px]">© 2025, Tech2 etc - HTML CSS Ecommerce Template</p>
            </div>
        </footer>
    )
}
