import { useState } from 'react'

export const usePost = (url) => {
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState(null)

    const responsePost = async (body) => {
        await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(body)
            })
        }

    const responseDelete = async (id) => {
        await fetch(`${url}/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                }
            })
    }


    const postData = async (body, method) => {
        setLoading(true)
        setError(null)

        try {
            const response = method === 'POST' ? await responsePost(body) : await responseDelete(body.id)
            
            if (!response?.ok && method === 'POST') {
                throw new Error(`HTTP error! status: ${response.status}`)
            }
            
            const result = await response?.json()
            setData(result)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return { error, loading, data, postData }
}

// export default usePost
// Ao realizar a exportacao conforme o comentario acima, a importacao deve ser feita sem as chaves, ou seja: import usePost from './hooks/usePost'. Se a exportacao for feita com as chaves, a importacao deve ser feita da forma: import { usePost } from './hooks/usePost'. Ambas as formas são válidas, mas é importante manter a consistência no estilo de exportação e importação em todo o projeto para evitar confusões.