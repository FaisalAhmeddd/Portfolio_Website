import Link from "next/link";
import projects from "../components/ProjectData";
import Image from "next/image";

export default function Projects() {
    return (
        <>
            <div className="bg-white text-black">
                <div className="main-container py-28">
                    <h2 className="text-6xl lg:text-[8vw] font-heading font-bold leading-[1] tracking-tight text-center">Projects</h2>
                    <div className="grid md:grid-cols-2 gap-8 mt-16">
                        {projects.map((project) => (
                            <Link
                                href={`/projects/${project.id}`}
                                key={project.id}
                                className="overflow-hidden flex flex-col"
                            >
                               <div className="overflow-hidden group rounded-2xl h-full">
                                 <Image
                                    src={project.image}
                                    width={800}
                                    height={800}
                                    alt={project.name || "Project image"}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                               </div>
                               <span className="uppercase leading-[1.4] lg:text-2xl font-heading mt-4">{project.name}</span>
                            </Link>
                        ))}


                    </div>
                </div>
            </div>
        </>
    )
}