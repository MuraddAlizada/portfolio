import React from "react";
import style from "./style.module.css";
import Title from "../Title";
import ProjectCard from "../ProjectCard";
import Container from "../Container";

const mockData = [
  // 1. amanat
  {
    id: 20,
    imageHover: "/images/mockups/screencapture-amanat-az-2026-02-03-23_21_02.png",
    image: "/images/mockups/screencapture-amanat-az-2026-02-03-23_21_02.png",
    alt: "Amanat Project",
    title: "Amanat",
    buttonText: "Website Link",
    url: "https://amanat.az/",
  },
  // 2. inrolin
  {
    id: 2,
    imageHover: "/images/mockups/screencapture-inrolin-2026-02-03-23_21_32.png",
    image: "/images/mockups/screencapture-inrolin-2026-02-03-23_21_32.png",
    alt: "Inrolin",
    title: "Inrolin",
    description: "A personal finance app to manage your money smartly.",
    buttonText: "Website Link",
    url: "https://inrolin.com/",
  },
  // 3. blue city
  {
    id: 6,
    imageHover: "/images/mockups/screencapture-bluecity-az-2026-02-03-23_23_49.png",
    image: "/images/mockups/screencapture-bluecity-az-2026-02-03-23_23_49.png",
    alt: "Blue City Project",
    title: "Blue City",
    description: "A personal finance app to manage your money smartly.",
    buttonText: "Website Link",
    url: "https://bluecity.az/",
  },
  // 4. feridin evi (Feridinevi) - COMMENTED OUT
  // {
  //   id: 3,
  //   imageHover: "/images/mockups/screencapture-feridinevi-az-az-2026-02-03-23_24_57.png",
  //   image: "/images/mockups/screencapture-feridinevi-az-az-2026-02-03-23_24_57.png",
  //   alt: "Feridinevi Project",
  //   title: "Feridinevi",
  //   description: "A personal finance app to manage your money smartly.",
  //   buttonText: "Website Link",
  //   url: "https://feridinevi.az/",
  // },
  // 5. caspian energy club
  {
    id: 15,
    imageHover: "/images/mockups/screencapture-caspianenergy-club-2026-02-03-23_32_33.png",
    image: "/images/mockups/screencapture-caspianenergy-club-2026-02-03-23_32_33.png",
    alt: "Caspian Energy Club Project",
    title: "Caspian EC",
    description: "A personal finance app to manage your money smartly.",
    buttonText: "Website Link",
    url: "https://caspianenergy.club/",
  },
  // 6. agriman consulting - COMMENTED OUT
  // {
  //   id: 5,
  //   imageHover: "/images/mockups/screencapture-agrimanconsulting-2026-02-03-23_26_29.png",
  //   image: "/images/mockups/screencapture-agrimanconsulting-2026-02-03-23_26_29.png",
  //   alt: "Agriman Consulting Project",
  //   title: "Agriman",
  //   description: "A personal finance app to manage your money smartly.",
  //   buttonText: "Website Link",
  //   url: "https://agrimanconsulting.com/",
  // },
  // 7. nas bokt (NAS Project)
  {
    id: 10,
    imageHover: "/images/mockups/screencapture-nasproject-az-2026-02-03-23_26_45.png",
    image: "/images/mockups/screencapture-nasproject-az-2026-02-03-23_26_45.png",
    alt: "NAS Project",
    title: "NAS Project",
    description: "A personal finance app to manage your money smartly.",
    buttonText: "Website Link",
    url: "https://nasproject.az/",
  },
  // 8. azdizayn
  {
    id: 17,
    imageHover: "/images/mockups/screencapture-azdizayn-az-2026-02-03-23_27_31.png",
    image: "/images/mockups/screencapture-azdizayn-az-2026-02-03-23_27_31.png",
    alt: "Azdizayn Project",
    title: "Azdizayn",
    description: "A personal finance app to manage your money smartly.",
    buttonText: "Website Link",
    url: "https://azdizayn.az/",
  },
  // 9. sirentrading - COMMENTED OUT
  // {
  //   id: 16,
  //   imageHover: "/images/mockups/screencapture-siren-trading-az-2026-02-03-23_25_24.png",
  //   image: "/images/mockups/screencapture-siren-trading-az-2026-02-03-23_25_24.png",
  //   alt: "Siren Trading Project",
  //   title: "Siren Trading",
  //   description: "A personal finance app to manage your money smartly.",
  //   buttonText: "Website Link",
  //   url: "https://siren-trading.az/",
  // },
  // 10. bravo travel
  {
    id: 1,
    imageHover: "/images/mockups/screencapture-bravotravel-az-2026-02-03-23_28_27.png",
    image: "/images/mockups/screencapture-bravotravel-az-2026-02-03-23_28_27.png",
    alt: "Bravo Travel Project",
    title: "Bravo Travel",
    description: "A personal finance app to manage your money smartly.",
    buttonText: "Website Link",
    url: "https://www.bravotravel.az/",
  },
  // 11. qaradag logistcs (QLC) - COMMENTED OUT
  // {
  //   id: 11,
  //   imageHover: "/images/mockups/screencapture-qlc-az-2026-02-03-23_28_51.png",
  //   image: "/images/mockups/screencapture-qlc-az-2026-02-03-23_28_51.png",
  //   alt: "QLC Project",
  //   title: "QLC",
  //   description: "A personal finance app to manage your money smartly.",
  //   buttonText: "Website Link",
  //   url: "https://qlc.az/",
  // },
  // 12. srgroup (SR Construction)
  {
    id: 8,
    imageHover: "/images/mockups/screencapture-srconstruction-az-2026-02-03-23_29_11.png",
    image: "/images/mockups/screencapture-srconstruction-az-2026-02-03-23_29_11.png",
    alt: "SR Construction Project",
    title: "SR Construction",
    description: "A personal finance app to manage your money smartly.",
    buttonText: "Website Link",
    url: "https://srconstruction.az/",
  },
  // 13. german hospital - COMMENTED OUT
  // {
  //   id: 14,
  //   imageHover: "/images/mockups/screencapture-germanhospital-az-team-2026-02-03-23_30_06.png",
  //   image: "/images/mockups/screencapture-germanhospital-az-team-2026-02-03-23_30_06.png",
  //   alt: "German Hospital Project",
  //   title: "German Hospital",
  //   description: "A personal finance app to manage your money smartly.",
  //   buttonText: "Website Link",
  //   url: "https://germanhospital.az/",
  // },
  // 14. connect - COMMENTED OUT
  // {
  //   id: 19,
  //   imageHover: "/images/mockups/screencapture-connect-az-2026-02-03-23_31_05.png",
  //   image: "/images/mockups/screencapture-connect-az-2026-02-03-23_31_05.png",
  //   alt: "Connect Project",
  //   title: "Connect",
  //   description: "A personal finance app to manage your money smartly.",
  //   buttonText: "Website Link",
  //   url: "https://connect.az/",
  // },
  // 15. lacheen
  {
    id: 9,
    imageHover: "/images/mockups/screencapture-lacheen-co-vercel-app-2026-02-03-23_32_57.png",
    image: "/images/mockups/screencapture-lacheen-co-vercel-app-2026-02-03-23_32_57.png",
    alt: "Lacheen Co Project",
    title: "Lacheen Co",
    description: "A personal finance app to manage your money smartly.",
    buttonText: "Website Link",
    url: "https://lacheen-co.vercel.app/",
  },
  // 16. core construction
  {
    id: 18,
    imageHover: "/images/mockups/screencapture-coreconstruction-az-2026-02-03-23_28_04.png",
    image: "/images/mockups/screencapture-coreconstruction-az-2026-02-03-23_28_04.png",
    alt: "Core Construction Project",
    title: "Core",
    description: "A personal finance app to manage your money smartly.",
    buttonText: "Website Link",
    url: "https://coreconstruction.az/",
  },
  // 17. Diğerleri (amazon, azcosm)
  {
    id: 4,
    imageHover: "/images/mockups/screencapture-amazontravel-az-2026-02-03-23_33_50.png",
    image: "/images/mockups/screencapture-amazontravel-az-2026-02-03-23_33_50.png",
    alt: "Amazon Travel Project",
    title: "Amazon Travel",
    description: "A personal finance app to manage your money smartly.",
    buttonText: "Website Link",
    url: "https://amazontravel.az/",
  },
  {
    id: 13,
    imageHover: "/images/mockups/screencapture-az-cosmetics-az-2026-02-03-23_34_23.png",
    image: "/images/mockups/screencapture-az-cosmetics-az-2026-02-03-23_34_23.png",
    alt: "AZ Cosmetics Project",
    title: "AZ Cosmetics",
    description: "A personal finance app to manage your money smartly.",
    buttonText: "Website Link",
    url: "https://az-cosmetics.az/",
  },
];

function Projects({ id }) {
  return (
    <div id={id} className={`${style.container}  mb-60`}>
      <div className="mt-60">
        <Title title={"My Projects"} />
      </div>
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 mt-10 ">
          {mockData.map((card) => (
            <ProjectCard key={card.id} cardData={card} />
          ))}
        </div>
      </Container>
    </div>
  );
}

export default Projects;
