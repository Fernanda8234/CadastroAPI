// f5

'use strict'

import { getContatos, postContato, putContato, deleteContato } from "./contatos.js"

function criarContato(){
    const contato = {
            foto: document.getElementById('preview').src,
            nome: document.getElementById('nome').value,
            email: document.getElementById('email').value,
            telefone: document.getElementById('telefone').value,
            endereco: document.getElementById('endereco').value,
            cidade: document.getElementById('cidade').value
    }

    return contato
}
// https://stackoverflow.com/questions/6150289/how-can-i-convert-an-image-into-base64-string-using-javascript 
const mostrarFoto = function(){
    const reader = new FileReader()
    const input = document.getElementById('foto')
    const preview = document.getElementById('preview')

    reader.onload = function(){
        preview.src = reader.result
    }

    reader.readAsDataURL(input.files[0])
}

async function atualizarContato(id){
    const contato = criarContato()

    await putContato(id, contato)

    document.getElementById('conteudo').replaceChildren()

    listarContatos()
}

async function deletarContato(id){
    await deleteContato(id)

    document.getElementById('conteudo').replaceChildren()

    listarContatos()
}

const criarLinha = function(contato){
    const conteudo = document.getElementById('conteudo')
    const tr = document.createElement('tr')

    const tdId = document.createElement('td')
    tdId.textContent = contato.id

    const tdFoto = document.createElement('td')
    const img = document.createElement('img')
    img.src = contato.foto
    img.width = 60
    img.style.border = "1px solid #000000"
    img.style.borderRadius = "50%"
    tdFoto.appendChild(img)

    const tdNome = document.createElement('td')
    tdNome.textContent = contato.nome

    const tdEmail = document.createElement('td')
    tdEmail.textContent = contato.email

    const tdTelefone = document.createElement('td')
    tdTelefone.textContent = contato.telefone

    const tdEndereco = document.createElement('td')
    tdEndereco.textContent = contato.endereco

    const botaoAtualizar = document.createElement('button')
    botaoAtualizar.textContent = 'Atualizar'

    botaoAtualizar.addEventListener('click', function(){
        atualizarContato(contato.id)
    })

        botaoAtualizar.style.backgroundColor = "#86ddff"
        botaoAtualizar.style.border = "1px solid #000000"
        botaoAtualizar.style.padding = "15px"
        botaoAtualizar.style.width = "100px"


    const botaoExcluir = document.createElement('button')
    botaoExcluir.textContent = 'Excluir'

    botaoExcluir.addEventListener('click', function(){
        deletarContato(contato.id)
    })

        botaoExcluir.style.backgroundColor = "#ff9090"
        botaoExcluir.style.color = "#ffffff"
        botaoExcluir.style.border = "1px solid #000000"
        botaoExcluir.style.padding = "15px"
        botaoExcluir.style.width = "100px"

    const tdCidade = document.createElement('td')
    tdCidade.textContent = contato.cidade

    const tdAcao = document.createElement('td')
    tdAcao.append(botaoAtualizar, botaoExcluir)

    tr.append(tdId, tdFoto, tdNome, tdEmail, tdTelefone, tdEndereco, tdCidade, tdAcao)

    conteudo.appendChild(tr)
}

async function listarContatos(){
    const contatos = await getContatos()

    contatos.forEach(criarLinha)
}

const handleClick = async function(){
    const contato = criarContato()

    const novoContato = await postContato(contato)

    document.getElementById('conteudo').replaceChildren()

    listarContatos()
}

document.getElementById('foto').addEventListener('change', mostrarFoto)
document.getElementById('salvar').addEventListener('click', handleClick)

listarContatos()