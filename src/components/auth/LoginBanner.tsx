import loginBanner from "../../assets/images/login-banner.webp";

const LoginBanner = () => {
  return (
    <div
      className="relative hidden min-h-dvh
                 overflow-hidden lg:block"
    >
      <img
        src={loginBanner}
        alt="استقبال نادي INDEX GYM"
        className="absolute inset-0 h-full w-full
                   object-cover object-center rounded-tr-4xl"
      />
    </div>
  );
};

export default LoginBanner;
