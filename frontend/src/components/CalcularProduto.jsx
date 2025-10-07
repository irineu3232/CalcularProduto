import { useState } from "react"


function CalcularProduto(){

    const [quantidade, setQuantidade] = useState("");
    const [tipoProduto, setTipoProduto] = useState("cardeno");
    const [valorproduto, setValorProduto] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e)=> {
        e.preventDefault();
        setLoading(true);
        setValorProduto(null);
        setError(null);
    
    
    try{
        const response = await fetch('http://localhost:3001/calcularproduto', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({quantidade: parseFloat(quantidade), tipoProduto}),
        });

        if(!response.ok)
        {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Erro ao calcular o frete');
        }

        const data = await response.json();
        setValorProduto(data.valorTotal);
    }
    catch(err)
    {
        setError(err.message);
    }
    finally{
        setLoading(false);
    }
  };

  return(
    <div className=" flex justify-center items-center bg-blue-300 w-full h-full min-h-screen">
        <div className=" bg-white py-8 px-10 rounded-2xl w-full max-w-fit text-center border border-black ">
            <h1 className="text-2xl font-bold italic m-1 p-4  underline ">Calcular Produto</h1>
            <form onSubmit={handleSubmit} className=" space-y-6 space-x-20 text-left m-1.5 p-1.5 *:space-x-20 *:flex *:justify-between">
                <div className="space-y-2 ">
                    <label className="text-2xl font-medium text-gray-800 italic ">Quantidade</label>
                    <input 
                    type="number"
                    id="quantidade"
                    value={quantidade}
                    required
                    className=" border border-black rounded-2xl text-lg text-center w-50 font-medium"
                    onChange= {(e)=> setQuantidade(e.target.value)}
                    />
                </div>

                <div className="space-y-2">
                    <label className="  text-xl font-medium text-gray-800 italic text-left ">Escolha o produto</label>
                    <select
                    id="tipoProduto"
                    value={tipoProduto}
                    className=" border border-black rounded-2xl  text-lg text-center  w-49   font-medium"
                    onChange={(e)=> setTipoProduto(e.target.value)}
                    >
                    <option value="caderno">Caderno</option>
                    <option value="lapis">Lapis</option>
                    <option value="caneta">Caneta</option>
                    <option value="lapiseira">Lapiseira</option>
                    </select>
                </div>
                <button className="border border-black rounded-2xl text-2xl max-w-fit items-center px-5.5 m-auto bg-gray-100 font-bold  transition-all  duration-200 ease-in-out  hover:scale-125 hover:bg-green-100 cursor-pointer hover:underline hover:italic  ">
                    {loading ? "Calculando" : "Calcular"}
                </button>
            </form>

            {error && <p>{error}</p>}
            <div className=" border border-black rounded-2xl bg-amber-50">
                {valorproduto !== null && (
                    <h2 className="text-xl m-1 italic font-sans">Valor do Produto: R$ {valorproduto} </h2>
                )}
            </div>
        </div>
    </div>
  );
}

export default CalcularProduto