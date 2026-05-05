import { Link } from "react-router-dom";
import { JobOffer } from "../components/Card/JobOffer";
import { mockJobOffers } from "../DB/dbJobOffer";
import { mockEnterprises } from "../DB/dbEnterprise";
import { useLastItem } from "../hooks/useLastItem";
import type { IJobOffer } from "../types/jobOffer.types";
import Generic from "../components/Card/Generic";
import { Enterprise } from "../components/Card/Enterprise";
import type { IEnterprise } from "../types/enterprise.types";

const getJobOffers = async () => mockJobOffers;
const getEnterprises = async () => mockEnterprises;

const PrivateHome = () => {
  const { lastestItem: latestOffer } = useLastItem<IJobOffer>(
    getJobOffers,
    "createdAt",
  );
  const { lastestItem: latestEnterprise } = useLastItem<IEnterprise>(
    getEnterprises,
    "created_at",
  );
  return (
    <div className="flex gap-6  p-6 rounded-tl-xl h-full">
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
