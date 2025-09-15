import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    return (
        <>
        {/* divider */}
        <div className="max-w-[1500px] mx-auto h-[1px] bg-white opacity-10" ></div>
            <footer className="main-container grid md:grid-cols-2 lg:grid-cols-4 gap-10 py-20">

                <Image src="/logo.png" width={100} height={100} alt="" className="h-20 w-auto" />
                <div>
                    <h5 className="font-medium mb-5">Services</h5>
                    <ul className="flex flex-col gap-2">
                        <li><Link href="#">Web Development</Link></li>
                        <li><Link href="#">IOS Development</Link></li>
                        <li><Link href="#">Android Development</Link></li>
                        <li><Link href="#">Web Development</Link></li>
                    </ul>
                </div>

                <div>
                    <h5 className="font-medium mb-5">Accessibility</h5>
                     <ul className="flex flex-col gap-2">
                        <li><Link href="#">Mon-Fri 9:00-5:00</Link></li>
                        <li><Link href="#">24/7 WhatsApp & Email</Link></li>
                    </ul>

                </div>

                 <div>
                    <h5 className="font-medium mb-5">Contact</h5>
                     <ul className="flex flex-col gap-2">
                        <li><Link href="#">ahmadfaiz500@gmail.com</Link></li>
                        <li><Link href="#">+91 XXXXXXXXX</Link></li>
                    </ul>

                </div>

            </footer>
             <div className="max-w-[1500px] mx-auto h-[1px] bg-white opacity-10" ></div>
             <div className="main-container grid md:grid-cols-2 gap-3 py-6 lg:py-8 max-md:text-center">
                <div className="text-base lg:text-lg">   Copyright &copy; 2023 Faisal Ahmed    </div>
             </div>

       
        </>
    )
}