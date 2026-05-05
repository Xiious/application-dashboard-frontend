import { useEffect, useState } from "react";
import { JobOffer } from "../../components/Card/JobOffer";
import type { IJobOffer } from "../../types/jobOffer.types";
import { mockJobOffers } from "../../DB/dbJobOffer";

const JobOfferListPage = () => {
  const [jobOffers, setJobOffers] = useState<IJobOffer[]>([]);
  useEffect(() => {
    const getData = async () => {
      const jobOfferfromDb = await mockJobOffers;
      setJobOffers(jobOfferfromDb);
    };
    getData();
  });
  return (
    <div className="h-full flex-row p-6 gap-6 rounded-tl-xl border-t border-l border-[#C1C1C1]/40">
      {jobOffers.length > 0 &&
        jobOffers.map((item: IJobOffer) => (
          <JobOffer key={item.id} jobOffer={item} />
        ))}
    </div>
  );
};

export default JobOfferListPage;
