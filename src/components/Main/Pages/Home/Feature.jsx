export default function Features() {
    const features = [
        { img: "/imgs/features/f1.png", title: "Free Shipping", bg: "bg-[#fddde4]" },
        { img: "/imgs/features/f2.png", title: "Online Order", bg: "bg-[#cdebbc]" },
        { img: "/imgs/features/f3.png", title: "Save Money", bg: "bg-[#d1e8f2]" },
        { img: "/imgs/features/f4.png", title: "Promotions", bg: "bg-[#cdd4f8]" },
        { img: "/imgs/features/f5.png", title: "Happy Sell", bg: "bg-[#f6dbf6]" },
        { img: "/imgs/features/f6.png", title: "f24/7 Support", bg: "bg-[#fff2e5]" }
    ]

    return (
        <section className="flex items-center justify-between flex-wrap px-[100px] py-[50px]">
            {features.map((item, index) => (
                <div
                    key={index}
                    className="w-[190px] text-center py-[25px] px-[15px] shadow-[20px_20px_34px_rgba(0,0,0,0.03)] border border-[#cce7d0] rounded-[4px] my-[15px] transition hover:shadow-[10px_10px_54px_rgba(70,62,221,0.1)]">
                    <img
                        src={item.img}
                        alt=""
                        className="w-full mb-[30px]"
                    />
                    <h6
                        className={`inline-block py-[9px] px-[8px] pb-[6px] leading-[1] rounded-[4px] text-[#088178] ${item.bg} text-[15px] font-[700]`}>
                        {item.title}
                    </h6>
                </div>
            ))}
        </section>
    )
}
