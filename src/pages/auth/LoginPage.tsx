import { useForm, type SubmitHandler } from "react-hook-form";
import { HomeLink } from "../../components/ui/LinkButton";
import { loginSchema, type LoginFormData } from "../../schemas/login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSignin } from "../../hooks/useSignin";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router";

const LoginPages = () => {
  const navigate = useNavigate();
  const { mutate, error, isPending } = useSignin();
  const {
    register,
    handleSubmit,
    clearErrors,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit: SubmitHandler<LoginFormData> = (data) => {
    mutate(data, {
      onSuccess: () => {
        navigate("/dashboard");
      },
    });
  };

  return (
    <div className="flex flex-col min-h-[calc(100dvh)] items-center justify-center text-gray-200">
      <HomeLink className="h-32 w-32"></HomeLink>
      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="fieldset flex flex-col bg-slate-900/40 border-gray-400 rounded-box w-xs border p-4"
      >
        <h2 className="fieldset-legend text-xl items-center justify-center pb-4 text-white">
          Se connecter
        </h2>
        {error && (
          <div className="bg-red-500/20 text-red-400 p-2 rounded mb-4 text-sm border border-red-500/50">
            {error.message}
          </div>
        )}
        <div className="mb-2">
          <label className="label pb-2">Email :</label>
          <input
            type="email"
            {...register("email", {
              onChange: () => clearErrors("email"),
            })}
            className="input bg-black/20"
            placeholder="Email"
          />
          {errors.email && (
            <span className="text-red-400 text-xs">{errors.email.message}</span>
          )}
        </div>
        <div className="mb-2">
          <label className="label pb-2">Mot de passe :</label>
          <input
            type="password"
            {...register("password", {
              onChange: () => clearErrors("password"),
            })}
            className="input bg-black/20"
            placeholder="Password"
          />
          {errors.password && (
            <span className="text-red-400 text-xs">
              {errors.password.message}
            </span>
          )}
        </div>
        <button className="btn btn-neutral mt-2">
          {isPending ? "Connexion en cours..." : "Connexion"}
        </button>
        <p className="text-center text-sm mb-2">
          pas de compte ?{" "}
          <Link to="/signup" className="text-blue-400">
            S'inscrire
          </Link>
        </p>
      </form>
    </div>
  );
};

export default LoginPages;
