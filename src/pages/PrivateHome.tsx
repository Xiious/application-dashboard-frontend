import { JobOffer } from "../components/Card/JobOffer";
import { mockJobOffers } from "../DB/dbJobOffer";
import { useLastItem } from "../hooks/useLastItem";
import type { IJobOffer } from "../types/jobOffer.types";

const getJobOffers = async () => mockJobOffers;

const PrivateHome = () => {
  const { lastestItem: latestOffer } = useLastItem<IJobOffer>(
    getJobOffers,
    "createdAt",
  );
  return (
    <div className="h-full flex gap-6  p-6 rounded-tl-xl">
      <div className="flex flex-col gap-6 w-2/3">
        <div className=" h-2/5 bg-[#1C1C1C] rounded-xl border border-[#C1C1C1]/40">
          <h2 className="flex p-4">Candidatures</h2>
        </div>
        <div className="h-2/5 bg-[#1C1C1C] rounded-xl border border-[#C1C1C1]/40">
          {latestOffer && <JobOffer jobOffer={latestOffer} />}
        </div>
      </div>
      <div className="flex flex-col gap-6 w-1/3">
        <div className="h-3/10  bg-[#1C1C1C] rounded-xl border border-[#C1C1C1]/40">
          <h2 className="flex p-4">enterprises :</h2>
        </div>
        <div className="h-5/10  bg-[#1C1C1C] rounded-xl border border-[#C1C1C1]/40">
          <h2 className="flex p-4">reminder :</h2>
        </div>
      </div>
    </div>
  );
};

export default PrivateHome;
