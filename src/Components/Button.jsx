const Button = ({ text, icon }) => {
  return (
    <button className="flex  gap-4 bg-black text-white w-[220px] h-[44px] p-4 items-center rounded-lg justify-center">
      {icon}
      {text}
    </button>
  );
};

export default Button;
