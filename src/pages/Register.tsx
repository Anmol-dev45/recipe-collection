import { Lock, Mail, User } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link, Navigate, useNavigate } from "react-router";
import Logo from "../components/Logo";
import { TextInput } from "../components/inputs/TextInput";
import { useAuthStore } from "../store/useAuthStore";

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
  const navigate = useNavigate();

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

  if (user) {
    return <Navigate to="/" replace />;
  }

  const passwordValue = watch("password");

  const onSubmit = async (data: AuthFormValues) => {
    try {
      const createdUser = await signup(
        data.name.trim(),
        data.email.trim(),
        data.password,
      );
      if (createdUser) {
        await signin(data.email.trim(), data.password);
        navigate("/", { replace: true });
      }
    } catch {
      // Error state is handled in useAuthStore
    }
  };

  return (
    <div className="min-h-screen w-full bg-stone-50 text-stone-900 lg:grid lg:grid-cols-2">
      {/* Editorial Hero Panel */}
      <aside className="relative flex min-h-56 w-full flex-col justify-between overflow-hidden bg-stone-800 p-5 lg:min-h-screen lg:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-270 from-stone-900/95 via-stone-900/60 to-stone-900/75"
        />

        <div className="relative z-10">
          <Logo />
        </div>

        <div className="relative z-10 mt-10 max-w-sm lg:mt-0">
          <p className="font-sans text-xs font-semibold uppercase leading-4 tracking-wide text-white/90 lg:hidden">
            START YOUR COOKBOOK
          </p>
          <p className="hidden font-sans text-xs font-semibold uppercase leading-4 tracking-wide text-white/90 lg:block">
            SEASONAL KITCHEN JOURNAL
          </p>

          <h1 className="mt-1 font-serif text-3xl font-medium leading-8 text-white lg:mt-3 lg:text-4xl lg:font-normal lg:leading-10">
            <span className="lg:hidden">Create your kitchen table</span>
            <span className="hidden lg:inline">
              Every dish worth making twice, kept in one warm place.
            </span>
          </h1>

          <p className="mt-2 hidden font-sans text-base font-normal leading-6 text-white/90 lg:block">
            Save favorite recipes, organize seasonal collections, and keep your
            weekly cooking notes close at hand.
          </p>
        </div>
      </aside>

      {/* Registration Form Column */}
      <main className="flex w-full flex-col items-center justify-between px-5 py-6 lg:justify-center lg:p-16">
        <div className="w-full max-w-md lg:max-w-sm">
          <div className="hidden lg:mb-8 lg:flex lg:flex-col lg:gap-1.5">
            <p className="font-sans text-xs font-semibold uppercase leading-4 tracking-wide text-orange-800">
              JOIN THE KITCHEN
            </p>
            <h2 className="font-serif text-4xl font-normal leading-10 text-stone-900">
              Create your account
            </h2>
            <p className="font-sans text-base font-normal leading-6 text-stone-700">
              Set up your personal cookbook in under a minute.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] lg:p-7">
            <div className="mb-4 flex flex-col gap-0.5 lg:hidden">
              <h2 className="font-serif text-2xl font-medium leading-8 text-stone-900">
                Create account
              </h2>
              <p className="font-sans text-xs font-normal leading-5 text-stone-700">
                Start saving your favorite recipes, boards, and grocery lists.
              </p>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="flex flex-col gap-4 lg:gap-5"
            >
              <TextInput
                label="Full Name"
                placeholder="Enter your name"
                autoComplete="name"
                icon={<User className="size-5" strokeWidth={1.75} />}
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
                icon={<Mail className="size-5" strokeWidth={1.75} />}
                registration={register("email", {
                  required: "Email is required.",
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
                placeholder="Create a password"
                autoComplete="new-password"
                icon={<Lock className="size-5" strokeWidth={1.75} />}
                registration={register("password", {
                  required: "Password is required.",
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
                icon={<Lock className="size-5" strokeWidth={1.75} />}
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
                  className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 font-sans text-xs font-medium text-red-700"
                >
                  {authError}
                </div>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-xl bg-orange-800 py-3.5 font-sans text-xs font-semibold leading-4 tracking-wide text-white shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] transition hover:bg-orange-900 disabled:opacity-50"
                >
                  {isSubmitting ? "Creating account..." : "Create Account"}
                </button>
              </div>
            </form>
          </div>

          <p className="mt-6 text-center font-sans text-xs leading-5 text-stone-700 lg:mt-8">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-orange-800 hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default Register;