import Image from "next/image"



export default function Marquee(){
    return(
        <>
        <div className="bg-white text-black pb-28 lg:pb-44 overflow-hidden">

            {/* row 1 */}
            <div className="whitespace-nowrap animate-marquee text-6xl lg:text-[7vw] font-heading font-semibold leading-[1] tracking-tight ">
                <span className="flex gap-4 lg:gap-8 mx-8">
                CREATE <Image
                width={100}
                height={100}
                alt="star" src="/star1.svg" className="marquee-star1 w-[7vw] "/>
                DESIGN <Image
                width={100}
                height={100}
                alt="star" src="/star1.svg" className="marquee-star1 w-[7vw] "/>
                INSPIRE <Image
                width={100}
                height={100}
                alt="star" src="/star1.svg" className="marquee-star1 w-[7vw] "/>
                CREATE <Image
                width={100}
                height={100}
                alt="star" src="/star1.svg" className="marquee-star1 w-[7vw] "/>
                DESIGN <Image
                width={100}
                height={100}
                alt="star" src="/star1.svg" className="marquee-star1 w-[7vw] "/>
                INSPIRE <Image
                width={100}
                height={100}
                alt="star" src="/star1.svg" className="marquee-star1 w-[7vw] "/>
            </span>
            </div>

            {/* row 2 */}
            <div className="whitespace-nowrap animate-marquee-reverse text-6xl lg:text-[7vw] font-heading font-semibold leading-[1] tracking-tight ">
                <span className="flex gap-4 lg:gap-8 mx-8">
                CREATE <Image
                width={100}
                height={100}
                alt="star" src="/star1.svg" className="marquee-star2 w-[7vw] "/>
                DESIGN <Image
                width={100}
                height={100}
                alt="star" src="/star1.svg" className="marquee-star2 w-[7vw] "/>
                INSPIRE <Image
                width={100}
                height={100}
                alt="star" src="/star1.svg" className="marquee-star2 w-[7vw] "/>
                CREATE <Image
                width={100}
                height={100}
                alt="star" src="/star1.svg" className="marquee-star2 w-[7vw] "/>
                DESIGN <Image
                width={100}
                height={100}
                alt="star" src="/star1.svg" className="marquee-star2 w-[7vw] "/>
                INSPIRE <Image
                width={100}
                height={100}
                alt="star" src="/star1.svg" className="marquee-star2 w-[7vw] "/>
            </span>
            </div>

        </div>
        </>
    )
}