import { useMutation } from "@tanstack/react-query";
import { Generic } from "../../components/Card";
import { useForm, type SubmitHandler } from "react-hook-form";
import {
  jobOfferSchema,
  type JobOfferData,
} from "../../schemas/jobOffer.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { postJobOffer } from "../../api/jobOffer.api";

const JobOfferCreatePage = () => {
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<JobOfferData>({
    resolver: zodResolver(jobOfferSchema),
  });

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: postJobOffer,
    onSuccess: (dataReturn) => {
      console.log(dataReturn);
    },
  });

  const onSubmit: SubmitHandler<JobOfferData> = (data) => {
    mutate(data);
  };
  return (
    <Generic
      title="Ajouter une offre d'emploi"
      className="min-h-[calc(100dvh)]"
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <textarea
          {...register("userInput")}
          className="min-h-[calc(75dvh)] min-w-150 border"
        ></textarea>
        <p>{errors.userInput?.message}</p>
        {isError && (
          <p>{error instanceof Error ? error.message : "Erreur survenue."}</p>
        )}
        <button className="btn">
          {isPending ? "Analyse en cours..." : "Ajouter"}
        </button>
      </form>
    </Generic>
  );
};

export default JobOfferCreatePage;
