import { useState } from "react"


function CalcularProduto(){

    const [quantidade, setQuantidade] = useState("");
    const [tipoProduto, setTipoProduto] = useState("");
    const [valorproduto, setValorProduto] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [produtoImg, setProdutoImg] = useState("");


    const Limpar = async(e)=>
    {
        setLoading(false);
        setValorProduto(null);
        setTipoProduto("selecione o produto");
        setQuantidade("");
        setError(null);
    }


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
        setProdutoImg(data.produtoImagem);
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
    <div className=" flex justify-center items-center bg-blue-400 w-full h-full min-h-screen">
        <div className=" bg-emerald-100 py-8 px-10 rounded-2xl w-full max-w-fit text-center border border-black ">
            <h1 className="text-3xl font-extrabold italic m-auto p-4  underline text-shadow-gray-900 ">Calcular Produto</h1>
            <form onSubmit={handleSubmit} className=" space-y-6 space-x-20 text-left m-1.5 p-1.5 *:space-x-20 *:flex *:justify-between border rounded-2xl bg-orange-50">
                <div className="space-y-2 w-max p-2 ml-11">
                    <label className="text-2xl font-bold text-gray-800 italic ">Quantidade:</label>
                    <input 
                    type="number"
                    id="quantidade"
                    value={quantidade}
                    required
                    className=" border border-black rounded-2xl text-xl text-center w-50 ml-15 font-bold"
                    onChange= {(e)=> setQuantidade(e.target.value)}
                    />
                </div>

                <div className="space-y-2 w-max ml-10 p-1 ">
                    <label className="  text-2xl font-bold  text-gray-900 italic text-left ">Escolha o produto:</label>
                    <select
                    id="tipoProduto"
                    value={tipoProduto}
                    className=" border border-black rounded-2xl  text-lg text-center  w-49  font-medium"
                    onChange={(e)=> setTipoProduto(e.target.value)}
                    >
                    <option value="vazio">Selecione o produto</option>
                    <option value="caderno">Caderno</option>
                    <option value="lapis">Lápis</option>
                    <option value="caneta">Caneta</option>
                    <option value="lapiseira">Lapiseira</option>
                    </select>
                </div>
                <div className="inline">
                    <button className="border border-black rounded-2xl text-2xl max-w-fit items-center px-5 m-auto bg-indigo-300 font-bold  transition-all  duration-200 ease-in-out  hover:scale-125 hover:bg-green-400 cursor-pointer hover:underline hover:italic hover:text-white ">
                    {loading ? "Calculando" : "Calcular"}
                 </button>
                    <button className="border border-black rounded-2xl text-2xl max-w-fit items-center px-5 m-auto bg-indigo-300 font-bold  transition-all  duration-200 ease-in-out  hover:scale-125 hover:bg-green-400 cursor-pointer hover:underline hover:italic hover:text-white " onClick={Limpar}  >
                            Limpar
                    </button>
                </div>
            </form>

            {error && <p className=" border border-black bg-white text-2xl italic font-bold">{error} <img className="m-auto p-1.5" src="/vazio.png"/></p>}
            <div className=" border border-black rounded-2xl bg-gray-50">
                {valorproduto !== null && (
                    <h2 className="text-xl m-1 italic font-extrabold text-black font-sans">Valor do Produto: R$ {valorproduto} <img className=" m-auto" src={produtoImg}></img> </h2>
                )}
                
            </div>
        </div>
    </div>
  );
}

export default CalcularProduto