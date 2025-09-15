export default function Services() {
    return (
        <>
            <div className="bg-white text-black z-20 relative">
                <div className="main-container pb-8 lg:pb-12">
                    <h3>Services In Detail</h3>
                </div>
            </div>

            <div className="relative">
                <div className="bg-black text-white pt-16 sticky top-3 pb-[30rem]  lg:pt-20">
                    <div className="main-container grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12 items-center">
                        {/* left side */}
                        <div className="flex gap-6 lg:gap-8">
                            <span className="text-gray-400 text-lg lg:text-2xl font-heading tracking-wide block mb-4 ">01</span>
                            <h2 className="text-[8vw] md:text-6xl font-heading font-bold leading-[1]" >
                                Web Design <br /> & Development
                            </h2>
                        </div>

                        {/* right side */}
                        <div className="flex items-center">
                            <p className="text-lg lg:text-xl leading-relaxed">I design and develop modern, responsive websites that combine clean UI/UX design with powerful functionality. Every project is built with performance, accessibility, and SEO in mind, ensuring your brand stands out online.</p>

                        </div>



                    </div>


                </div>

                <div className="bg-[#E9E9F0] sticky top-1/3 text-black pt-16 pb-[23rem]  lg:pt-20">
                    <div className="main-container grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12 items-center">
                        {/* left side */}
                        <div className="flex gap-6 lg:gap-8">
                            <span className="text-gray-400 text-lg lg:text-2xl font-heading tracking-wide block mb-4 ">01</span>
                            <h2 className="text-[8vw] md:text-6xl font-heading font-bold leading-[1]" >
                                Mobile App <br /> & Development
                            </h2>
                        </div>

                        {/* right side */}
                        <div className="flex items-center">
                            <p className="text-lg lg:text-xl leading-relaxed">From concept to launch, I build high-performance mobile applications using Kotlin Multiplatform and native Android development. My apps are fast, scalable, and tailored to deliver seamless user experiences across platforms.</p>

                        </div>



                    </div>


                </div>

                <div className="bg-white sticky top-2/3 text-black py-16    lg:py-20">
                    <div className="main-container grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12 items-center">
                        {/* left side */}
                        <div className="flex gap-6 lg:gap-8">
                            <span className="text-gray-400 text-lg lg:text-2xl font-heading tracking-wide block mb-4 ">01</span>
                            <h2 className="text-[8vw] md:text-6xl font-heading font-bold leading-[1]" >
                                Backend Development   <br /> & CMS Integration
                            </h2>
                        </div>

                        {/* right side */}
                        <div className="flex items-center">
                            <p className="text-lg lg:text-xl leading-relaxed">I develop robust backend systems and integrate powerful CMS solutions like Strapi and Firebase. This enables businesses to easily manage content while ensuring data security, scalability, and smooth integration with web and mobile apps.</p>

                        </div>



                    </div>


                </div>
            </div>
        </>
    )
}  