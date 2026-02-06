const Input = ({ name }) => {
  return (
    <div className="flex flex-col w-80">
      <label htmlFor="name" className="mb-1 font-medium text-gray-700">
        {name}
      </label>
      <input
        type="text"
        id="name"
        className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        placeholder="Enter your name"
      />
    </div>
  );
};

export default Input;
