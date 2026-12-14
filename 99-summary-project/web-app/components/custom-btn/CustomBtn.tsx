interface Props {
  text?: string;
  onClick?: () => void;
  className?: string;
}

function CustomBtn({
  text,
  onClick,
  className = "bg-blue-500 hover:bg-blue-700",
}: Props) {
  return (
    <button
      className={`${className} text-white font-bold py-2 px-4 rounded cursor-pointer my-2`}
      onClick={onClick}
    >
      {text}
    </button>
  );
}

export default CustomBtn;
