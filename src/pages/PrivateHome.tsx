import { Link } from "react-router-dom";
import { mockJobOffers } from "../DB/dbJobOffer";
import { mockEnterprises } from "../DB/dbEnterprise";
import { useLastItem } from "../hooks/useLastItem";
import { JobOffer, Enterprise, Generic } from "../components/Card";
import type { IEnterprise, IJobOffer } from "../types";

const getJobOffers = async () => mockJobOffers;
const getEnterprises = async () => mockEnterprises;

const PrivateHome = () => {
  const { data: latestOffer } = useLastItem<IJobOffer>(
    ["jobOffers"],
    getJobOffers,
    "createdAt",
  );
  const { data: latestEnterprise } = useLastItem<IEnterprise>(
    ["enterprises"],
    getEnterprises,
    "created_at",
  );
  return (
    <div className="flex gap-6  p-6 rounded-tl-xl h-full text-gray-200">
      <div className="h-full flex flex-col gap-6 w-2/3">
        <Link to="/applications" className=" h-3/5 w-full">
          <Generic title="Candidature : " className="h-full overflow-hidden">
            <p>blabla</p>
          </Generic>
        </Link>

        <Link to="/job-offers" className=" h-2/5 w-full">
          {latestOffer && <JobOffer jobOffer={latestOffer} />}
        </Link>
      </div>
      <div className="flex flex-col gap-6 w-1/3">
        <Link to="/enterprises" className=" h-2/5 w-full">
          {latestEnterprise && <Enterprise enterprise={latestEnterprise} />}
        </Link>

        <Link to="" className=" h-3/5 w-full">
          <Generic title="Rappel : " className="h-full overflow-hidden">
            <p>blabla</p>
          </Generic>
        </Link>
      </div>
    </div>
  );
};

export default PrivateHome;
