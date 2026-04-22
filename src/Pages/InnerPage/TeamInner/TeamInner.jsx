import { FaArrowRightLong } from "react-icons/fa6";
import Breadcamp from "../../../Shared/Breadcamp/Breadcamp";
import TeamInnerCard from "./TeamInnerCard";

const teamInnerThumb = "/images/team-thumb9.png";
const teamInnerThumb2 = "/images/team-thumb10.png";
const teamInnerThumb3 = "/images/team-thumb11.png";
const teamInnerThumb4 = "/images/team-thumb12.png";
const teamInnerThumb5 = "/images/team-thumb13.png";
const teamInnerThumb6 = "/images/team-thumb14.png";

const TeamInnerData = [
  {
    id: 1,
    teamInnerThumb: teamInnerThumb,
    teamInnerTitle: "Anjelina Watson",
    teamInnerDesig: "House Cleaner",
  },
  {
    id: 2,
    teamInnerThumb: teamInnerThumb2,
    teamInnerTitle: "Meri Rose",
    teamInnerDesig: "House Cleaner",
  },
  {
    id: 3,
    teamInnerThumb: teamInnerThumb3,
    teamInnerTitle: "Abrahum Khan",
    teamInnerDesig: "House Cleaner",
  },
  {
    id: 4,
    teamInnerThumb: teamInnerThumb4,
    teamInnerTitle: "Jhon D. Alexon",
    teamInnerDesig: "House Cleaner",
  },
  {
    id: 5,
    teamInnerThumb: teamInnerThumb5,
    teamInnerTitle: "Juli khan",
    teamInnerDesig: "House Cleaner",
  },
  {
    id: 6,
    teamInnerThumb: teamInnerThumb6,
    teamInnerTitle: "David Miller",
    teamInnerDesig: "House Cleaner",
  },
];

const TeamInner = () => {
  return (
    <>
      <Breadcamp
        breadCampTitle={"Team Member"}
        breadcampIcon={<FaArrowRightLong />}
        breadCampContent={"Team Member"}
      />
      <section className="bg-[#f4f4f8] py-[120px]">
        <div className="Container">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {TeamInnerData.map(
              ({ id, teamInnerThumb, teamInnerTitle, teamInnerDesig }) => {
                return (
                  <div key={id}>
                    <TeamInnerCard
                      teamInnerThumb={teamInnerThumb}
                      teamInnerTitle={teamInnerTitle}
                      teamInnerDesig={teamInnerDesig}
                    />
                  </div>
                );
              }
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default TeamInner;
