import { useState, useEffect } from "react";

export const useLastItem = <T>(
  getArray: () => Promise<T[]>,
  dateKey: keyof T,
) => {
  const [lastestItem, setLastestItem] = useState<T | null>(null);

  useEffect(() => {
    const sortAndExtractData = async () => {
      try {
        const data = await getArray();
        const sortedData = [...data].sort((a, b) => {
          const timeA = new Date(a[dateKey] as string).getTime();
          const timeB = new Date(b[dateKey] as string).getTime();
          return timeB - timeA;
        });
        setLastestItem(sortedData[0] || null);
      } catch (error) {
        console.error("Erreur d'extraction : ", error);
      }
    };
    sortAndExtractData();
  }, [getArray, dateKey]);

  return { lastestItem };
};
