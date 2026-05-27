import { useMutation } from "@tanstack/react-query";
import { Generic } from "../../components/Card";
import { useForm, type SubmitHandler } from "react-hook-form";
import {
  jobOfferReviewSchema,
  jobOfferSchema,
  type JobOfferData,
  type JobOfferReviewData,
} from "../../schemas/jobOffer.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { postJobOffer, saveJobOfferReview } from "../../api/jobOffer.api";
import TextArea from "../../components/ui/TextArea";
import { useEffect, useState } from "react";
import EditableTextarea from "../../components/Card/JobOffer/EditableTextarea";

const JobOfferCreatePage = () => {
  const [showReview, setShowReview] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const {
    handleSubmit: handleSubmitUserInput,
    register: registerUserInput,
    formState: { errors },
  } = useForm<JobOfferData>({
    resolver: zodResolver(jobOfferSchema),
  });
  const {
    handleSubmit: handleSubmitReview,
    register: registerReview,
    setValue: setValueReview,
    watch: watchReview,
  } = useForm<JobOfferReviewData>({
    resolver: zodResolver(jobOfferReviewSchema),
  });
  const {
    mutate: jobOfferReview,
    isPending: sendToLlm,
    isError,
    error,
  } = useMutation({
    mutationFn: postJobOffer,
    onSuccess: (dataReturn) => {
      console.log(dataReturn);
      setValueReview("title", dataReturn.title);
      setValueReview("description", dataReturn.description);
      setValueReview("contractType", dataReturn.contractType);
      setValueReview("location", dataReturn.location);
      setValueReview("technologies", dataReturn.technologies);
      setValueReview("salary", dataReturn.salary);
      setValueReview("source_link", dataReturn.source_link);
      setShowReview(true);
    },
  });

  const { mutate: saveInDb, isPending: sendToDb } = useMutation({
    mutationFn: saveJobOfferReview,
    onSuccess: () => {
      console.log("Offre d'emplois stockée.");
      setShowReview(false);
      setIsSaved(true);
    },
  });

  useEffect(() => {
    if (isSaved) {
      const timer = setTimeout(() => {
        setIsSaved(false);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [isSaved]);

  const onSubmit: SubmitHandler<JobOfferData> = (data) => {
    jobOfferReview(data);
  };

  const onFinalSubmit: SubmitHandler<JobOfferReviewData> = (data) => {
    saveInDb(data);
  };

  return (
    <div className="flex">
      <Generic
        title="Ajouter une offre d'emploi"
        className="min-h-[calc(100dvh)] w-1/2"
      >
        <form onSubmit={handleSubmitUserInput(onSubmit)}>
          <textarea
            {...registerUserInput("userInput")}
            className="min-h-[calc(75dvh)] w-4/5 border"
          ></textarea>
          <p>{errors.userInput?.message}</p>
          {isError && (
            <p>{error instanceof Error ? error.message : "Erreur survenue."}</p>
          )}
          <button className="btn">
            {sendToLlm ? "Analyse en cours..." : "Ajouter"}
          </button>
        </form>
      </Generic>
      {/* {showReview ? ( */}
      <Generic title="retour du LLM" className="min-h-[calc(100dvh)] w-1/2">
        <form onSubmit={handleSubmitReview(onFinalSubmit)}>
          <TextArea
            id="title"
            {...registerReview("title")}
            label="Titre : "
            className="w-4/5"
          />{" "}
          <EditableTextarea
            label="Description :"
            value={watchReview("description")}
            registerProps={registerReview("description")}
          />{" "}
          <TextArea
            id="contractType"
            {...registerReview("contractType")}
            label="Type de contrat : "
            className="w-4/5"
          />
          <TextArea
            id="location"
            {...registerReview("location")}
            label="Lieu : "
            className="w-4/5"
          />{" "}
          <TextArea
            id="technologies"
            {...registerReview("technologies")}
            label="Technologies : "
            className="w-4/5"
          />{" "}
          <TextArea
            id="salary"
            {...registerReview("salary")}
            label="Salaire : "
            className="w-4/5"
          />{" "}
          <TextArea
            id="source-link"
            {...registerReview("source_link")}
            label="Lien vers l'offre : "
            className="w-4/5"
          />
          <button className="btn">
            {sendToDb ? "Stockage en cours..." : "Ajouter"}
          </button>
        </form>
      </Generic>
      {/* ) : (
        ""
      )} */}
      {isSaved && <p>Offre d'emploi stocké</p>}
    </div>
  );
};

export default JobOfferCreatePage;
