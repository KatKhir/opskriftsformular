const ResForm = () => {
  return (
    <form className="bg-amber-100 rounded-2xl py-10 px-5 border border-black border-dashed mt-10 w-110">
      <h1 className="font-bold text-3xl flex items-center justify-center mb-10">OPRET EN OPSKRIFT</h1>
      <div className="mb-5">
        <h2 className="font-semibold text-md text-gray-800">Titel:</h2>
        <input className=" bg-white p-2 w-full" type="text" placeholder="Tiilføj titel..." />
      </div>
      <div className=" mb-5">
        <h2 className="font-semibold text-md text-gray-800 shrink-0">Beskrivelse:</h2>
        <textarea className="bg-white p-2 w-full h-32 resize-none" placeholder="Tilføj beskrivelse af ret..." />
      </div>
      <div className=" mb-5">
        <h2 className="font-semibold text-md text-gray-800">Ingridienser:</h2>
        <div className="flex">
          <input className=" bg-white p-2 w-full" type="text" placeholder="Tilføj ingridenser..." />
          <button type="submit" className="bg-amber-300 p-2 px-4 hover:bg-amber-500 cursor-pointer transition active:scale-95">
            +
          </button>
        </div>
      </div>
      <div className=" mb-5">
        <h2 className="font-semibold text-md text-gray-800">Tid:</h2>
        <select className=" bg-white p-2 w-full cursor-pointer">
          <option className="text-gray-400" value="">
            Vælg tid...
          </option>
          <option value="15">15 min</option>
          <option value="30">30 min</option>
          <option value="45">45 min</option>
          <option value="60">1 time</option>
          <option value="90">1,5 time</option>
          <option value="120">2 timer</option>
          <option value="180">3 timer</option>
        </select>
      </div>
      <div className="mt-10">
        <button type="submit" className="w-full font-semibold bg-amber-400 py-2 px-10 hover:bg-amber-500 cursor-pointer transition active:scale-92">
          Opret
        </button>
      </div>
    </form>
  );
};

export default ResForm;
