interface Props {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  secure?: boolean;
}

function CustomTextInput({ placeholder, value, onChangeText, secure }: Props) {
  return (
    <input
      type={secure ? "password" : "text"}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChangeText?.(e.target.value)}
      className="w-full rounded-md bg-yellow-100 my-2 y-2 px-4 py-2 text-gray-900 placeholder-gray-500"
    />
  );
}

export default CustomTextInput;
