export default function Banner2() {
    return (
        <section className="flex justify-between flex-wrap px-[80px]">
            <div className="flex flex-col justify-center items-start bg-[url('/imgs/banner/b7.jpg')] min-w-[30%] h-[30vh] bg-cover bg-center p-[20px] mb-[20px]">
                <h2 className="text-white text-[22px] font-[900]">SEASONAL SALE</h2>

                <h3 className="text-[#ec544e] text-[15px] font-[800]">
                    Winter Collection -50% off
                </h3>
            </div>

            <div className="flex flex-col justify-center items-start bg-[url('/imgs/banner/b4.jpg')] min-w-[30%] h-[30vh] bg-cover bg-center p-[20px] mb-[20px]">
                <h2 className="text-white text-[22px] font-[900]">NEW FOOTWEAR COLLECTION</h2>

                <h3 className="text-[#ec544e] text-[15px] font-[800]">Spring/ Summer 2022</h3>
            </div>

            <div className="flex flex-col justify-center items-start bg-[url('/imgs/banner/b18.jpg')] min-w-[30%] h-[30vh] bg-cover bg-center p-[20px] mb-[20px]">
                <h2 className="text-white text-[22px] font-[900]">T-SHIRTS</h2>

                <h3 className="text-[#ec544e] text-[15px] font-[800]">New Trendy Prints</h3>
            </div>
        </section>
    )
}
