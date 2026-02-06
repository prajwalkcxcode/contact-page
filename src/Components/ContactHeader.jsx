const ContactHeader = () => {
  return (
    <div className="mt-20 flex justify-center">
      {/* content wrapper */}
      <div className="flex flex-col text-black max-w-5xl w-full">
        <h1 className="text-3xl uppercase font-bold pb-2">
          Contact Us
        </h1>

        <p className="text-gray-500 leading-relaxed">
          LET’S CONNECT: WE’RE HERE TO HELP, AND W  E’D LOVE TO HEAR FROM YOU!
          WHETHER YOU HAVE A QUESTION, COMMENT, OR JUST WANT TO CHAT, YOU CAN
          REACH OUT TO US THROUGH THE CONTACT FORM OF THIS PAGE, OR BY PHONE,
          EMAIL, OR SOCIAL MEDIA.
        </p>
      </div>
    </div>
  );
};

export default ContactHeader;
