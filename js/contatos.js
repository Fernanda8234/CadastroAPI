'use strict'

const URL = 'https://bakcend-fecaf-render.onrender.com/contatos' // a variavel em maiusculo não muda

export async function getContatos(){
    const response = await fetch (URL) // resposta do servidor
    if(!response.ok) // se tirar tudo ok, ele não vai para a linha 6 (Error)
        throw new Error('Erro ao buscar contatos') // função para outros programadores, forçando ele a mostrar o erro

    return response.json()

    /* outra forma de escrever
    if(response.ok)
        return response.json()
    else
        throw new Error('Erro ao buscar contatos')
    */
}

// não deve ter layout, ele só recebe o json 
export async function postContato(contato){
    const options = {
        method: 'POST',
        headers: { // headers apenas em minusculo
            'Content-Type': 'application/json' // tem q especificar, se não vai ser sempre GET
        },
        /*
        assim dá erro, é um objeto
        body: contato 
        */
       body: JSON.stringify(contato)
    }
    const response = await fetch(URL, options)
    if(!response.ok)
        throw new Error('Erro ao criar um novo contato!')

    return response.json()
}

export async function putContato(id, contato){
    const options = {
        method: 'PUT',
        headers: {
            'Content-type': 'application/json'
        },
        body: JSON.stringify(contato)
    }
    const response = await fetch(`${URL}/${id}`, options)
    if(!response.ok)
        throw new Error('Erro ao atualizar o contato!')

    return response.json()
}

export async function deleteContato(id){
    const options = {
        method: 'DELETE'
    }
    const response = await fetch(`${URL}/${id}`, options)

    if(!response.ok)
        throw new Error('Erro ao deletar o contato!')

    return true
}