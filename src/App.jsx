import './App.css'

import { useState } from 'react'

import { useFetch } from './hooks/useFetch'
import { usePost } from './hooks/usePost'

// const API_URL = 'https://fakestoreapi.com/products'
const API_URL = 'http://localhost:3000/products'

function App() {
  // const [products, setProducts] = useState([])
  const [reload, setReload] = useState(0)
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  
  // Obtem os produtos da API quando o componente é montado. Forma assíncrona usando async/await.
  // useEffect(() => {
  //   async function fetchProducts() {
  //     try {
  //       const response = await fetch(API_URL)
  //       const data = await response.json()
  //       setProducts(data)
  //     } catch (error) {
  //       console.error('Erro ao buscar produtos:', error)
  //     }
  //   }

  //   fetchProducts()
  // }, [])

  // Utiliza o hook personalizado useFetch para obter os produtos da API. O hook retorna os dados, o estado de carregamento e qualquer erro que possa ocorrer.
  const { data: items, error } = useFetch(API_URL + '?reload=' + reload)
  console.log('Erro ao carregar produtos:', error || 'Nenhum erro')

  // Hook usePost deve ser chamado no topo do componente
  const { error: postError, loading, data, postData } = usePost(API_URL)

  const handlePostProduct = async (e) => {
    // Previne o comportamento padrão do formulário, que é recarregar a página. Isso permite que a adição do produto seja feita de forma assíncrona sem perder o estado atual da aplicação.
    e.preventDefault()

    // Adiconar o novo produto. Aproveita o mesmo nome do objeto declarado no estado para criar o objeto a ser enviado. O preço é convertido para número, e se for inválido, usa um valor padrão de 19.99.
    const newProduct = {
      name,
      price: parseFloat(price) || 19.99
    }

    if (loading) return // Evita múltiplos envios enquanto uma requisição está em andamento

    await postData(newProduct)

    if (!postError) {
      // Após adicionar, força o reload dos produtos
      setReload(r => r + 1)
      setName('')
      setPrice('')
    }
  }

  // Função para deletar um produto. Ela chama a função postData do hook usePost, passando o produto a ser deletado e o método 'DELETE'. Após a exclusão, força o reload dos produtos para atualizar a lista exibida.
  const handleDeleteProduct = async (product) => {
    await postData(product, 'DELETE')
    setReload(r => r + 1)
  }

  return (
    <>
      <div className="App">
        <h1>Lista de produtos</h1>
        {loading && <p>Adicionando produto...</p>}
        {postError && <p style={{ color: 'red' }}>Erro ao adicionar produto: {postError}</p>}
        <ul>
          {
            // Renderiza a lista de produtos obtida da API. Cada produto é exibido como um item de lista, mostrando o nome e o preço. O ID do produto é usado como chave para cada item.
            items && items.map(product => (
            <li key={product.id}>
              {product.name} - Preço: ${product.price} - <button onClick={() => handleDeleteProduct(product)}>&#10006;</button>
            </li>
          ))}
        </ul>
        <div className="info">
          <p>Adicione novos produtos à lista.</p>
        </div>
        <div className="add-product">
          <form onSubmit={handlePostProduct}>
            <label>
              Nome do produto:
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label>
              Preço do produto:
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </label>
            <button type="submit" disabled={loading}>
              {loading ? 'Adicionando...' : 'Adicionar Produto'}
            </button>
          </form>
        </div>
      </div>
    </>
  )
}

export default App
