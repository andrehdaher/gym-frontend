import { useNavigate } from "react-router";

import LoginBanner from "../../components/auth/LoginBanner";
import LoginForm from "../../components/auth/LoginForm";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    // TODO: Replace with real authentication API.
    // Temporary navigation for UI testing only.

    navigate("/dashboard", { replace: true });
  };

  return (
    <main
      dir="rtl"
      className="grid min-h-dvh bg-white
                 lg:grid-cols-[47%_53%]"
    >
      {/* Right Side - Login Content */}
      <section
        className="flex min-h-dvh flex-col
                   items-center justify-center
                   px-6 py-12
                   sm:px-12
                   lg:justify-start lg:px-0
                   lg:pt-[170px]"
      >
        <div className="w-full max-w-[440px] lg:relative lg:left-[26px] lg:w-[66%]">

          {/* Welcome Header */}
          <div className="text-center">

            <h1
              className="text-3xl font-normal leading-[56px]
                         text-heading sm:text-4xl xl:text-[48px]"
            >
              لنبدأ{" "}

              <span className="text-primary">
                رحلتك معنا
              </span>
            </h1>

            <p
              className="mt-5 text-sm font-medium
                         leading-6 text-heading
                         xl:text-base"
            >
              اكتشف أفضل منصة لإدارة النادي الخاص بك.
            </p>

            <p className="mt-5 text-sm leading-6 text-muted">
              يرجى إدخال معلوماتك!
            </p>

          </div>

          {/* Login Form */}
          <div className="mt-12 lg:mt-[116px]">
            <LoginForm onSubmit={handleLogin} />
          </div>

        </div>
      </section>

      {/* Left Side - Gym Image */}
      <LoginBanner />

    </main>
  );
};

export default Login;
