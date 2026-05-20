import type { IJobOffer } from "../../types/jobOffer.types";
import { mockJobOffers } from "../../DB/dbJobOffer";
import { JobOffer } from "../../components/Card";
import { useQuery } from "@tanstack/react-query";

const JobOfferListPage = () => {
  const { data: jobOffers = [] } = useQuery<IJobOffer[]>({
    queryKey: ["jobOffers"],
    queryFn: async () => {
      const jobOfferfromDb = await mockJobOffers;
      return jobOfferfromDb;
    },
  });
  return (
    <div className="flex-row p-12 rounded-tl-xl">
      {jobOffers.length > 0 &&
        jobOffers.map((item) => <JobOffer key={item.id} jobOffer={item} />)}
    </div>
  );
};

export default JobOfferListPage;
