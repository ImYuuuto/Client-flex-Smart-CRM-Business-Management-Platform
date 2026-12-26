import logoLight from "../assets/branding/logo-light.png";
import logoDark from "../assets/branding/logo-dark.png";
import logoIcon from "../assets/branding/logo-icon.png";

const Logo = ({ variant = "light", className = "" }) => {
  const logos = {
    light: logoLight,
    dark: logoDark,
    icon: logoIcon,
  };

  return (
    <img
      src={logos[variant] || logoLight}
      alt="Client Flex"
      className={`object-contain ${className}`}
    />
  );
};

export default Logo;
