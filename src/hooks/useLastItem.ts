import { type QueryKey, useQuery } from "@tanstack/react-query";

export const useLastItem = <T>(
  queryKey: QueryKey,
  getArray: () => Promise<T[]>,
  dateKey: keyof T,
) => {
  return useQuery({
    queryKey,
    queryFn: getArray,

    select: (data) => {
      const sortedData = [...data].sort((a, b) => {
        const timeA = new Date(a[dateKey] as string).getTime();
        const timeB = new Date(b[dateKey] as string).getTime();
        return timeB - timeA;
      });
      return sortedData[0] ?? null;
    },
  });
};
