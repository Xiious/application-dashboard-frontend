import { useForm, type SubmitHandler } from "react-hook-form";
import HomeLink from "../../components/ui/HomeLink";
import { loginSchema, type LoginFormData } from "../../schemas/login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSignin } from "../../hooks/useSignin";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router";

const LoginPages = () => {
  const navigate = useNavigate();

  const state = crypto.randomUUID();
  sessionStorage.setItem("oauth_state", state);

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
            data-cy="email-input"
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
            data-cy="password-input"
          />
          {errors.password && (
            <span className="text-red-400 text-xs">
              {errors.password.message}
            </span>
          )}
        </div>
        <button className="btn btn-neutral mt-2" data-cy="submit-login-button">
          {isPending ? "Connexion en cours..." : "Connexion"}
        </button>
        <p className="text-center text-sm mb-2">
          pas de compte ?{" "}
          <Link to="/signup" className="text-blue-400">
            S'inscrire
          </Link>
        </p>

        <a
          href={`https://accounts.google.com/o/oauth2/v2/auth?client_id=${import.meta.env.VITE_GOOGLE_CLIENT_ID}&redirect_uri=${import.meta.env.VITE_GOOGLE_REDIRECT_URI}&response_type=code&scope=openid%20email%20profile&access_type=offline&prompt=consent&state=${state}`}
          className="btn bg-black/50 text-white"
        >
          <svg
            aria-label="Google logo"
            width="16"
            height="16"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
          >
            <g>
              <path d="m0 0H512V512H0" fill="#fff"></path>
              <path
                fill="#34a853"
                d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
              ></path>
              <path
                fill="#4285f4"
                d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
              ></path>
              <path
                fill="#fbbc02"
                d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
              ></path>
              <path
                fill="#ea4335"
                d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
              ></path>
            </g>
          </svg>
          Login with Google
        </a>
      </form>
    </div>
  );
};

export default LoginPages;
