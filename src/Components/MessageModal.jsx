import { X } from "lucide-react";

const MessageModal = ({ msg, onClick, style }) => {
  return (
    <div
      className={`flex w-max rounded-full p-4 px-6 gap-4 text-sm items-center flex-nowrap text-white bg-blue-500 ${style}`}
    >
      {msg}
      <button onClick={onClick} className="cursor-pointer">
        <X className="size-4 text-white" />
      </button>
    </div>
  );
};
export default MessageModal;
