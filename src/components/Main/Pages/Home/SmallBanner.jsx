export default function SmallBanner() {
    return (
        <section className="flex justify-between flex-wrap px-[80px] py-[40px]">
            <div className="flex flex-col justify-center items-start bg-[url('/imgs/banner/b17.jpg')] min-w-[580px] h-[50vh] bg-cover bg-center p-[30px]">
                <h4 className="text-white text-[20px] font-[300]">crazy deals</h4>

                <h2 className="text-white text-[28px] font-[800]">buy 1 get 1 free</h2>

                <span className="text-white text-[14px] font-[500] pb-[15px]">
                    The best classic dress is on sale at cara
                </span>

                <button className="text-[13px] font-[600] py-[11px] px-[18px] text-white bg-transparent border border-white cursor-pointer transition hover:bg-[#088178] hover:border-[#088178]">
                    Learn More
                </button>
            </div>

            <div className="flex flex-col justify-center items-start bg-[url('/imgs/banner/b10.jpg')] min-w-[580px] h-[50vh] bg-cover bg-center p-[30px] mt-[20px]">
                <h4 className="text-white text-[20px] font-[300]">spring/summer</h4>

                <h2 className="text-white text-[28px] font-[800]">upcomming season</h2>

                <span className="text-white text-[14px] font-[500] pb-[15px]">
                    The best classic dress is on sale at cara
                </span>

                <button className="text-[13px] font-[600] py-[11px] px-[18px] text-white bg-transparent border border-white cursor-pointer transition hover:bg-[#088178] hover:border-[#088178]">
                    Collection
                </button>
            </div>
        </section>
    )
}
