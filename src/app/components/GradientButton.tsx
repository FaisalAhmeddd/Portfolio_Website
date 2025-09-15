import Link from "next/link";


interface GradientButtonProps {
  text: string;
  link: string;
  classname: string;
}
export default function GradientButton({ text, link, classname = "" }: GradientButtonProps) {
  return (
    <>
      <Link href={link}
        className={`btn uppercase font-heading border-2 border-transparent text-center min-w-[205px] px-6 py-3 md:px-10 md:py-4 rounded-full ${classname}`}>{text} </Link>
    </>
  )
}