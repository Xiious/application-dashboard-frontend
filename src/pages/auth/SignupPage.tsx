import { useForm, type SubmitHandler } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema, type SignupFormData } from "../../schemas/signup.schema";
import HomeLink from "../../components/ui/HomeLink";
import { signupRequest } from "../../api/auth.api";
import React from "react";
import axios from "axios";

export default function Signup() {
  const navigate = useNavigate();
  const [serverError, setServerError] = React.useState<string | null>(null);
  const {
    register,
    handleSubmit,
    clearErrors,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signupSchema),
    reValidateMode: "onSubmit",
  });

  const handleForm: SubmitHandler<SignupFormData> = async (data) => {
    try {
      setServerError(null);
      await signupRequest(data);
      navigate("/login");
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        setServerError(error.response?.data?.message);
      } else {
        setServerError("Erreur inattendue");
      }
    }
  };

  return (
    <div className="flex flex-col min-h-[calc(100dvh)] items-center justify-center text-gray-200">
      <HomeLink className="h-32 w-32"></HomeLink>

      <form
        noValidate
        onSubmit={handleSubmit(handleForm)}
        className="fieldset flex flex-col bg-slate-900/40 border-gray-400 rounded-box w-xs border p-4"
      >
        {serverError && <p className="text-red-400 mb-4">{serverError}</p>}
        <h2 className="fieldset-legend text-xl items-center justify-center pb-4 text-white">
          Créer un compte
        </h2>

        <div className="mb-2">
          <label className="label pb-2">Prénom :</label>
          <input
            type="text"
            {...register("firstname")}
            className="input bg-black/20"
            placeholder="Prénom..."
          />
        </div>

        <div className="mb-2">
          <label className="label pb-2">Nom :</label>
          <input
            type="text"
            {...register("lastname")}
            className="input bg-black/20"
            placeholder="Nom..."
          />
        </div>
        <div className="mb-2">
          <label className="label pb-2">* Email :</label>
          <input
            type="email"
            {...register("email", {
              onChange: () => clearErrors("email"),
            })}
            className="input bg-black/20"
            placeholder="Email..."
          />
          {errors.email && (
            <p className="text-red-400 pt-2">{errors.email.message}</p>
          )}
        </div>

        <div className="mb-2">
          <label className="label pb-2">* Mot de passe :</label>
          <input
            type="password"
            {...register("password", {
              onChange: () => clearErrors("password"),
            })}
            className="input bg-black/20"
            placeholder="Mot de passe..."
          />
          {errors.password && (
            <p className="text-red-400 pt-2">{errors.password.message}</p>
          )}
        </div>

        <div>
          <label className="label pb-2">* Confirmer le mot de passe :</label>
          <input
            type="password"
            {...register("confirmPassword", {
              onChange: () => clearErrors("confirmPassword"),
            })}
            className="input bg-black/20"
            placeholder="Mot de passe..."
          />
          {errors.confirmPassword && (
            <p className="text-red-400 pt-2">
              {errors.confirmPassword.message}
            </p>
          )}
          <p className="pt-4">* champ requis.</p>
        </div>

        <button className="btn btn-neutral my-2">Continuer</button>
        <p className="text-center text-sm mb-2">
          Déjà un compte ?{" "}
          <Link to="/login" className="text-blue-400">
            Se connecter
          </Link>
        </p>
      </form>
    </div>
  );
}
