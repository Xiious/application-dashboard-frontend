import type { IEnterprise } from "../../types/enterprise.types";
import { mockEnterprises } from "../../DB/dbEnterprise";
import { useQuery } from "@tanstack/react-query";
import { Enterprise } from "../../components/Card";

const JobOfferListPage = () => {
  const { data: enterprises = [] } = useQuery<IEnterprise[]>({
    queryKey: ["enterprises"],
    queryFn: async () => {
      const EnterprisefromDb = await mockEnterprises;
      return EnterprisefromDb;
    },
  });
  return (
    <div className="flex-row p-12 rounded-tl-xl">
      {enterprises.length > 0 &&
        enterprises.map((item) => (
          <Enterprise key={item.id} enterprise={item} />
        ))}
    </div>
  );
};

export default JobOfferListPage;
