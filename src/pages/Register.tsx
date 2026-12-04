import { useForm } from "react-hook-form";
import { useAuthStore } from "../store/useAuthStore";
import { Navigate, useNavigate } from "react-router";
import { TextInput } from "../components/inputs/TextInput";

interface AuthFormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const Register = () => {
  const signup = useAuthStore((s) => s.register);
  const signin = useAuthStore((s) => s.login);
  const user = useAuthStore((s) => s.user);

  const authError = useAuthStore((s) => s.error);
  const {
    register,
    handleSubmit,
    watch,

    formState: { errors, isSubmitting },
  } = useForm<AuthFormValues>({
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });
  const navigate = useNavigate();

  const passwordValue = watch("password");
  const onSubmit = async (data: AuthFormValues) => {
    try {
      const user = await signup(
        data.name.trim(),
        data.email.trim(),
        data.password,
      );
      if (user) {
        await signin(data.email.trim(), data.password);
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
                Sign Up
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
              label="Full Name"
              placeholder="Enter your name"
              autoComplete="name"
              registration={register("name", {
                validate: (value) => {
                  const trimmed = value.trim();
                  if (!trimmed) return "Full name is required.";
                  if (trimmed.length < 2) {
                    return "Name must be at least 2 characters.";
                  }
                  return true;
                },
              })}
              error={errors.name}
            />
            <TextInput
              label="Email"
              type="email"
              placeholder="chef@example.com"
              autoComplete="email"
              registration={register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address.",
                },
              })}
              error={errors.email}
            />
            <TextInput
              label="Password"
              type="password"
              placeholder="Enter your password"
              autoComplete="new-password"
              registration={register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters.",
                },
              })}
              error={errors.password}
            />

            <TextInput
              label="Confirm Password"
              type="password"
              placeholder="Re-enter your password"
              autoComplete="new-password"
              registration={register("confirmPassword", {
                validate: (value) => {
                  if (!value) return "Please confirm your password.";
                  return value === passwordValue || "Passwords do not match.";
                },
              })}
              error={errors.confirmPassword}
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
              {isSubmitting ? "Creating account..." : "Sign Up"}
            </button>
          </form>
        </div>
        <div></div>
      </div>
    </div>
  );
};

export default Register;
