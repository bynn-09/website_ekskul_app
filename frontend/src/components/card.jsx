export const Card = ({ title, desc, Icons, gradients, border, iconsStyles }) => {
  return (
    <div className={` ${gradients} ${border} hover:transform hover:scale-105 transition-all duration-300`}>
      <Icons className={`${iconsStyles}`} />
      <h3 className="text-2xl font-bold mb-4">{title}</h3>
      <p className="text-gray-300">{desc}</p>
    </div>
  );
};
