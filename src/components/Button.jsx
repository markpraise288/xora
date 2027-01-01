import { clsx } from "clsx";
import { Marker } from "./Marker";

const Inner = ({ icon, children, markerFill}) => (
    <>
        <span className="relative flex items-center min-h-[60px] pr-4 g4 rounded-2xl inner-before group-hover:before:opacity-100 overflow-hidden">
            <span className="abusolute -left-[-1px] pr-2 pl-0">
             <Marker fill={markerFill}/>
            </span>
            {icon && (
                <img src={icon} alt="circle" className="size-10 mr-5 object-contain z-10"/>
            )}
            <span className="relative z-2 font-poppins base-bold text-p1 uppercase">{children}</span>
            <span className="grow-before grow-after"/>
        </span>
    </>
);

export const Button = ({
  icon,
  children,
  href,
  containerClassName,
  onClick,
  markerFill
}) => {
  return href ? (
    <a
      href={href}
      className={clsx(
        "relative p-0.5 g5 rounded-2xl shadow-500 group",
        containerClassName,
      )}
    >
      <Inner icon={icon} children={children}/>
    </a>
  ) : (
    <button
      className={clsx(
        "relative p-0.5 g5 rounded-2xl shadow-500 group",
        containerClassName,
      )}
      onClick={onClick}
    >
      <Inner icon={icon} children={children} markerFill={markerFill}/>
    </button>
  );
};
