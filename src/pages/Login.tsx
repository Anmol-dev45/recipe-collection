import { useForm } from "react-hook-form";
import { useAuthStore } from "../store/useAuthStore";
import { Navigate, useNavigate } from "react-router";
import { TextInput } from "../components/inputs/TextInput";

interface AuthFormValues {
  email: string;
  password: string;
}

const Login = () => {
  const login = useAuthStore((s) => s.login);
  const authError = useAuthStore((s) => s.error);
  const user = useAuthStore((s) => s.user)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AuthFormValues>({
    mode: "onTouched",
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const navigate = useNavigate();

  const onSubmit = async (data: AuthFormValues) => {
    console.log("hello");
    try {
      const user = await login(data.email.trim(), data.password);
      console.log(user, "user");
      if (user) {
        navigate("/", { replace: true });
      }
    } catch {}
  };

  if (user) {
    return <Navigate to={"/"} replace />;
  }
  return (
    <div className="px-5 py-6">
      <div className="p-5 ">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col">
            <div>
              <h1 className="text-stone-900 text-2xl font-medium font-serif leading-8">
                Sign in
              </h1>
            </div>
            <div>
              <p className="text-stone-700 text-xs font-normal font-sans leading-5">
                Access your saved recipes, boards, and grocery list.
              </p>
            </div>
          </div>
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="flex flex-col gap-4"
          >
            <TextInput
              label="Email"
              type="email"
              placeholder="chef@example.com"
              autoComplete="email"
              registration={register("email", {
                required: "Email is required",
              })}
              error={errors.email}
            />
            <TextInput
              label="Password"
              type="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              registration={register("password", {
                required: "Password is required",
              })}
              error={errors.password}
            />

            {authError && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
              >
                {authError}
              </div>
            )}
            <button
              type="submit"
              className="py-3.5 bg-orange-800 rounded-xl shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] text-center  text-white text-xs font-semibold font-sans leading-4 tracking-wide"
            >
              {isSubmitting ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>
        <div></div>
      </div>
    </div>
  );
};

export default Login;
