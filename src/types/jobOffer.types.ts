export interface IJobOffer {
  id: string;
  source_link: string | null;
  title: string;
  description: string | null;
  contractType: string | null;
  location: string | null;
  technologies: string[] | null;
  salary: string | null;
  createdAt?: string;
  updatedAt?: string;
}
