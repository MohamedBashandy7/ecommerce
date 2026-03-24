export default function NewsLetter() {
    return (
        <section className="flex justify-between flex-wrap items-center px-[80px] py-[40px] my-[40px] bg-[url('/imgs/banner/b14.png')] bg-no-repeat bg-[position:20%_30%] bg-[#041e42]">
            <div>
                <h4 className="text-[26px] font-[800] text-white mb-[10px]">
                    Sign Up For Newsletters
                </h4>

                <p className="text-[16px] font-[700] text-[#818ea0]">
                    Get E-mail updates about our latest shop and{" "}
                    <span className="text-[#ffbd27]">special offers.</span>
                </p>
            </div>

            <div className="flex w-[40%]">
                <input
                    type="text"
                    placeholder="Your email address"
                    className="h-[50px] px-[20px] text-[16px] font-[600] w-full border border-transparent rounded-[4px] outline-none rounded-r-none flex items-center bg-white"
                />

                <button className="bg-[#088178] text-white whitespace-nowrap px-[20px] rounded-l-none h-[50px] flex items-center justify-center">
                    Sign Up
                </button>
            </div>
        </section>
    )
}
