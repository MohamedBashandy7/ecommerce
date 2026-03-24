import { useNavigate } from "react-router"

export default function Banner() {
    const navigate = useNavigate()

    return (
        <section className="flex flex-col justify-center items-center text-center bg-[url('/imgs/banner/b2.jpg')] w-full h-[40vh] bg-cover bg-center my-[40px]">
            <h4 className="text-white text-[16px] font-[500]">Repair Services</h4>

            <h2 className="text-white text-[30px] py-[10px] font-[700]">
                Up to <span className="text-[#ef3636]">70% off</span> - All t-shirts & Accessories
            </h2>

            <button
                onClick={() => navigate("/shop")}
                className="text-[14px] font-[700] py-[15px] px-[30px] text-black bg-white rounded-[4px] cursor-pointer border-0 outline-none transition hover:bg-[#088178] hover:text-white">
                Explore More
            </button>
        </section>
    )
}
