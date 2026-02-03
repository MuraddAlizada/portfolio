import Image from "next/image";
import React from "react";
import Slider from "../Slider";
import { FaGithub } from "react-icons/fa";
import style from "./style.module.css";
import Typewriter from "../Typewriter";

function Hero({ id }) {
  return (
    <div id={id} className="bg-no-repeat bg-cover mt-28 bg-bottom">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="flex flex-col gap-3 md:flex-row justify-between w-full">
          <div>
            <Image
              src="/images/me/profile.jpg"
              alt="Hero Image"
              className="object-cover rounded-2xl grayscale"
              width={500}
              height={250}
              quality={100}
            />

          </div>
          <div className="text-white flex flex-col gap-3 md:gap-8 pt-5 md:pt-32 font-clash">
            <h1 className="font-bold text-4xl md:text-6xl">
              Murad Alizada
            </h1>
            <Typewriter
              text="Frontend Developer"
              speed={150}
              pause={2000}
            />

            <div className="flex gap-4 pt-9">
              <button>
                <a
                  href="/Resume-MuradAlizada.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${style.cvBtn} w-full mt-8 py-3 px-6 text-white bg-mainColor3 text-lg rounded-full uppercase`}
                >
                  My Resume
                </a>
              </button>
              <a
                href="https://github.com/MuraddAlizada"
                target="_blank"
                rel="noopener noreferrer"
                className={`${style.hoverLineBtn} mt-8 py-3 flex items-center gap-3 px-6 text-mainColor3 border-mainColor3 text-lg rounded-full uppercase`}
              >
                <FaGithub className="text-3xl" /> Github
              </a>
            </div>
          </div>
        </div>
      </div>
      <Slider />
    </div>
  );
}

export default Hero;
