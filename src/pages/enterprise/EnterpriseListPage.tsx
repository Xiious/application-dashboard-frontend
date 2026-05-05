import { useEffect, useState } from "react";
import { Enterprise } from "../../components/Card/Enterprise";
import type { IEnterprise } from "../../types/enterprise.types";
import { mockEnterprises } from "../../DB/dbEnterprise";

const JobOfferListPage = () => {
  const [Enterprises, setJobOffers] = useState<IEnterprise[]>([]);
  useEffect(() => {
    const getData = async () => {
      const EnterprisefromDb = await mockEnterprises;
      setJobOffers(EnterprisefromDb);
    };
    getData();
  });
  return (
    <div className="flex-row p-12 rounded-tl-xl">
      {Enterprises.length > 0 &&
        Enterprises.map((item: IEnterprise) => (
          <Enterprise key={item.id} enterprise={item} />
        ))}
    </div>
  );
};

export default JobOfferListPage;
