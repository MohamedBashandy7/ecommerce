import { useNavigate } from "react-router"

export default function MainHome() {
    const navigate = useNavigate()

    return (
        <section className="h-[90vh] w-full bg-[url('/imgs/hero4.png')] bg-cover bg-[position:top_25%_right_0] flex flex-col items-start justify-center px-30">
            <h4 className="text-[30px] font-bold text-[#222] pb-[15px]">Trade-in-offer</h4>

            <h2 className="text-[56px] font-bold leading-[54px] text-[#222] mb-[12px]">
                Super value deals
            </h2>

            <h1 className="text-[56px] font-bold leading-[64px] text-[#088178]">On all products</h1>

            <p className="text-[20px] text-[#465b52] mt-[25px] mb-[30px]">
                Save more with coupons & up to 70% off!
            </p>

            <button
                onClick={() => navigate("/shop")}
                className="bg-[url('/imgs/button.png')] bg-no-repeat bg-cover bg-center bg-transparent text-[#088178] font-bold text-[22px] py-[18px] pr-[95px] pl-[80px] cursor-pointer">
                Shop Now
            </button>
        </section>
    )
}
