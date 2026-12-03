"use strict"
const carrinho = []
const livros = []


class Livro{
    constructor(id, img, gen, preco, titulo, estado, sinopse, anoLancamento, autor, disponibilidade){
        this.id = id;
        this.img = img;
        this.titulo = titulo;
        this.estado = estado;
        this.sinopse = sinopse;
        this.anoLancamento = anoLancamento;
        this.autor = autor;
        this.preco = preco;
        this.genero = gen;
        this.disponibilidade = disponibilidade;
    }// pede as informacoes basica
    comoCard() {
        const card = document.createElement("article"); // cria um card prolivro
        card.setAttribute("class", "book-card"); // coloca a classe do estilo
        card.innerHTML = `
        <div class="book-cover cover-navy"> <img src="${this.img}" alt="${this.titulo}" ></div>
        <div class="book-card-body">
            <h3>${this.titulo}</h3>
            <p>${this.autor}</p>
            <strong>${this.preco}</strong>
            <a class="btn btn-small" href="detalhes.html">Verdetalhes</a>
        </div>
        `;
        return card
    }

    detalhar(){
        return `
        <a class="back-link" href="livros.html">← Voltar ao catálogo</a>
        <section class="detail-layout" id="book-details">
            <div class="book-cover detail-cover cover-purple">${this.titulo}</div>
            <div class="detail-info">
                <h1>${this.titulo}</h1>
                <p class="detail-author">escrito por${this.autor}</p>
                <p>${this.sinopse}</p>
                <ul class="detail-list">
                    <li><strong>Autor:</strong> ${this.autor}</li>
                    <li><strong>Categoria:</strong> ${this.genero}</li>
                    <li><strong>Preço:</strong> ${this.preco} </li>
                    <li><strong>Disponibilidade:</strong> ${this.disponibilidade}</li>
                </ul>
                <button class="btn" type="button" id="btn-comprar">Adicionar ao carrinho</button>
            </div>
        </section>
        `
    }
}

window.addEventListener("load", function(e){
    // aqui ficara os objetos
    // livros.push() subir objetos.
})

function exibirLista(qtd = null, nome = null){
    if (qtd != null){
        tam = qtd;
    }
    else{
        tam = livros.length;
    }
    const bookList = document.getElementById("book-list");
    bookList.innerHTML = "";
    for(let i = 0; i < tam; i ++){
        let item = livros[i];
        if((nome = null) || (item.nome.toLowerCase().trim().includes(nome))){
            bookList.append(item.comoCard());
        }
    }
}