import serviceImg from "../assets/Service 24_7-pana 1.svg";
import Button from "./Button";
import { BiSolidMessageAltDetail } from "react-icons/bi";
import { IoMdCall } from "react-icons/io";
import Input from "./Input";

const ContactMain = () => {
  return (
    <main className="w-[1161px] m-auto mt-2 h-[600px] flex items-center justify-center">
      <div className="h-[457px] w-[472px] ">
        <div className="flex justify-between">
          <Button text="VIA SUPPORT CHAT" icon={<BiSolidMessageAltDetail />} />
          <Button text="VIA CALL" icon={<IoMdCall />} />
        </div>
        <div className="h-[44px] w-[472px] flex bg-white justify-center items-center rounded border-black border-1 font-semibold gap-2 mt-4">
          <BiSolidMessageAltDetail />
          <p>Via Email Form</p>
        </div>
        <div className="flex flex-col gap-2 m-4">
          <Input name="Name" />
          <Input name="E-mail" />
        </div>

        <div className="flex flex-col w-80">
          <label htmlFor="name" className="mb-1 font-medium text-gray-700">
            Text
          </label>
          <textarea
            type="text"
            id="name"
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        <div className="m-4 flex justify-end">
          <Button text="Submit" />
        </div>
      </div>

      <div>
        <img src={serviceImg} alt="serviceSvg" />
      </div>
    </main>
  );
};

export default ContactMain;
