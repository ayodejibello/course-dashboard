const Button = ({ rightIcon, leftIcon, text, style, onClick }) => {
  return (
    <button
      className={`flex flex-nowrap gap-2 items-center md:text-sm text-xs bg-blue-600 p-2 px-4 rounded-xl text-white cursor-pointer hover:opacity-80 transition-all ease-in-out duration-150 text-center justify-center ${style}`}
      onClick={onClick}>
      {leftIcon}
      <span>{text}</span>
      {rightIcon}
    </button>
  );
};
export default Button;
