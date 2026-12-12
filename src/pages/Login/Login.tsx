import { useNavigate } from "react-router";

import LoginBanner from "../../components/auth/LoginBanner";
import LoginForm from "../../components/auth/LoginForm";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    // Demo flow: authentication and route protection belong to the future API integration.
    navigate("/dashboard", { replace: true });
  };

  return (
    <main
      dir="rtl"
      className="grid min-h-dvh bg-white
                 lg:grid-cols-[47%_53%]"
    >
      <section
        className="flex min-h-dvh flex-col
                   items-center justify-center
                   px-6 py-12
                   sm:px-12
                   lg:justify-start lg:px-0
                   lg:pt-[16vh]"
      >
        <div className="w-full max-w-110 lg:w-[66%] lg:translate-x-6">
          <div className="text-center">
            <h1
              className="text-3xl font-extrabold
                         leading-tight text-heading
                         sm:text-4xl xl:text-[44px]"
            >
              لنبدأ <span className="text-primary">رحلتك معنا</span>
            </h1>

            <p
              className="mt-4 text-sm font-medium
                         leading-6 text-heading
                         xl:text-base"
            >
              اكتشف أفضل منصة لإدارة النادي الخاص بك.
            </p>

            <p className="mt-3 text-sm text-muted">يرجى إدخال معلوماتك!</p>
          </div>

          <div className="mt-12 lg:mt-36">
            <LoginForm onSubmit={handleLogin} />
          </div>
        </div>
      </section>

      <LoginBanner />
    </main>
  );
};

export default Login;
