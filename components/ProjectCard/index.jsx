import Image from "next/image";
import React from "react";
import style from "./style.module.css";

function ProjectCard({ cardData }) {
  const { image, imageHover, alt, title, description, buttonText, url } = cardData;

  return (
    <div
      onClick={() => url && window.open(url, "_blank", "noopener,noreferrer")}
      className="group flex flex-col rounded-lg overflow-hidden font-clash cursor-pointer"
    >
      <div className={style.projectCard}>
        <Image
          src={imageHover || image}
          alt={alt}
          fill
          quality={100}
          className={`rounded-2xl ${style.projectImage}`}
        />
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-mainColor2 self-center">{title}</h3>
          <button
            className="relative overflow-hidden py-2 px-6 border border-mainColor3 text-mainColor3 text-lg rounded-full transition-all duration-300"
          >
            <span className="absolute left-0 top-0 h-full bg-mainColor3 transition-all duration-300 w-0 group-hover:w-full"></span>
            <span className="relative transition-colors duration-300 group-hover:text-white">
              {buttonText}
            </span>
          </button>
        </div>
        {/* Uncomment if you wish to display the description */}
        {/* <p className="mt-2 text-gray-600">{description}</p> */}
      </div>
    </div>
  );
}

export default ProjectCard;
