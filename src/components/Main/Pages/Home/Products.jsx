export default function Products() {
    const products = [
        "/imgs/products/f1.jpg",
        "/imgs/products/f2.jpg",
        "/imgs/products/f3.jpg",
        "/imgs/products/f4.jpg",
        "/imgs/products/f5.jpg",
        "/imgs/products/f6.jpg",
        "/imgs/products/f7.jpg",
        "/imgs/products/f8.jpg"
    ]

    return (
        <section className="text-center px-[80px] py-[40px]">
            <h2 className="text-[55px] leading-[68px] text-[#222] font-[600]">featured Products</h2>
            <p className="text-[18px] text-[#465b52] my-[15px] mb-[20px]">
                Summer Collection New Mordern Design
            </p>

            <div className="flex justify-between pt-[20px] flex-wrap">
                {products.map((img, index) => (
                    <div
                        key={index}
                        className="w-[23%] min-w-[250px] py-[10px] px-[12px] border border-[#cce7d0] rounded-[25px] cursor-pointer shadow-[20px_20px_30px_rgba(0,0,0,0.02)] my-[15px] transition hover:shadow-[20px_20px_30px_rgba(0,0,0,0.06)] relative">
                        <img
                            src={img}
                            alt=""
                            className="w-full rounded-[20px]"
                        />

                        <div className="flex justify-between items-center py-[10px]">
                            <div>
                                {/* <span className="text-[14px] text-[#606063]">adidas</span> */}

                                <h5 className="pt-[7px] text-[#1a1a1a] text-[15px] font-[600] text-start">
                                    Cartoon Astronaut T-Shirts
                                </h5>

                                {/* <div className="text-[12px] text-[rgb(243,181,25)]">
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                </div> */}

                                <h4 className="pt-[7px] text-[13px] text-start font-[700] text-[#088178]">
                                    $78
                                </h4>
                            </div>

                            <div className="flex justify-end">
                                <a
                                    href="#"
                                    className="flex items-center justify-center leading-[2] w-[40px] h-[40px] rounded-full bg-[#e8f6ea] text-[#088178] border border-[#cce7d0] text-center">
                                    <i className="fal fa-shopping-cart"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
