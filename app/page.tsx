import { ArrowRightIcon, BugAntIcon, BriefcaseIcon, BellIcon, BoltIcon  } from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import ipad from '@/assets/Hero image.png'
import phone from "@/assets/f.png"


// logos
import logo from '@/assets/Logo 1.png'
import logo2 from '@/assets/Logo 2.png'
import logo3 from '@/assets/Logo 3.png'
import logo4 from '@/assets/Logo 4.png'
import logo5 from '@/assets/Logo 5.png'
import logo6 from '@/assets/Logo 6.png'


import i from '@/assets/i.png'
import m from '@/assets/Image_1.png'

export default function Home() {
  return (
    <div className="w-full min-h-screen flex flex-col gap-7">
      {/* navbar */}
      <nav className="flex items-center justify-between p-3 sticky top-0 z-50 bg-white">
        <Link href='/' className="font-bold text-xl">Apple</Link>

        <div className="flex items-center gap-5 font-semibold text-gray-700">
          <Link href="/benefits" className="hover:text-black cursor-pointer">Benefits</Link>
          <Link href="#specifications" className="hover:text-black cursor-pointer">Specifications</Link>
          <Link href="#howto" className="hover:text-black cursor-pointer">How-to</Link>
          <Link href="#contact" className="hover:text-black cursor-pointer">Contact Us</Link>
        </div>
            
        <button className="bg-[#485C11] text-white hover:scale-105 transition-all ease-in-out duration-300 active:scale-90 cursor-pointer rounded-full p-2 px-5 text-sm flex items-center">
          <span>Learn More</span>
          <ArrowRightIcon className="h-2 w-2 -rotate-45" />
        </button>
      </nav>

      {/* hero */}
      <section className="flex flex-col items-center justify-center gap-5 text-center max-w-5xl mx-auto p-5 w-full">
        <h1 className="text-8xl font-black">Browse <br /> Everything</h1>

        <div className="relatve max-w-7xl mx-auto">
          <Image src={ipad} alt="ipad" className="w-full h-full md:flex hidden " />
          <Image src={phone} alt="ipad" className="w-full h-full md:hidden " />
        </div>

        <div className="w-full flex flex-col gap-5">
          <p className="text-start text-[#929292]">Trusted by:</p>
          <div className="flex items-center justify-between flex-wrap gap-5">
            {[logo, logo2, logo3, logo4, logo5, logo6].map((logo, index) => (
              <Image key={index} src={logo} alt="logos" />
            ))}
          </div>
        </div>
      </section>


      <section id="benefits" className="max-w-5xl mx-auto w-full p-5 flex flex-col gap-5">
        <p className="text-sm text-[#485C11]">Benefits</p>
        <h1 className="text-5xl font-semibold">We’ve cracked the code.</h1>
        <p className="text-xs text-[#485C11]">Area provides real insights, without the data overload.</p>

        <br /> 
        <div className="flex gap-5 items-center">
          <Items Icon={BoltIcon} title="Amplify Insights" subtitle="Unlock data-driven decisions with comprehensive analytics, revealing key opportunities for strategic regional growth." />
          <Items Icon={BriefcaseIcon} title="Control Your Global Presence" subtitle="Manage and track satellite offices, ensuring consistent performance and streamlined operations everywhere." />
          <Items Icon={BugAntIcon} title="Remove Language Barriers" subtitle="Adapt to diverse markets with built-in localization for clear communication and enhanced user experience." />
          <Items Icon={BellIcon} title="Visualize Growth" subtitle="Generate precise, visually compelling reports that illustrate your growth trajectories across all regions." />
        </div>

        <Image src={i} alt="i" className="w-full h-fit mt-10" />
      </section>

      <section className="flex gap-5 mt-10 pb-5 max-w-5xl mx-auto w-full">
        <div className="w-1/2 pt-5 border-t border-gray-300 flex flex-col gap-5">
          <h3 className="text-5xl font-semibold mt-5">See the Big Picture</h3>
        </div>
        <div className="w-1/2">
          <Image src={m} alt='m' className="w-full h-full" />
        </div>
      </section>

    </div>
  );
}


const Items = ({ title, subtitle, Icon }: { title: string, subtitle: string, Icon:any}) => {
  return (
    <div className="border-t pt-10 border-gray-300">
      <Icon className="h-5 w-5 my-2" />
      <h2 className="text-lg">{title}</h2>
      <p className="text-[#6F6F6F] text-xs">{subtitle}</p>
    </div>
  )
}