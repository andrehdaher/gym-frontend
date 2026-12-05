import loginBanner from "../../assets/images/login-banner.webp";

const LoginBanner = () => {
  return (
    <div
      className="relative hidden min-h-dvh
                 overflow-hidden rounded-bl-[30px] rounded-tr-[30px] lg:block"
    >
      <img
        src={loginBanner}
        alt="استقبال نادي INDEX GYM"
        className="absolute inset-0 h-full w-full
                   object-cover object-center"
      />
    </div>
  );
};

export default LoginBanner;
