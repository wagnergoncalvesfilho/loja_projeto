"use strict"
const carrinho = []
const livros = []


class Livro{
    constructor(id, img, titulo, estado, sinopse, anoLancamento, autor){
        this.id = id;
        this.img = img;
        this.titulo = titulo;
        this.estado = estado;
        this.sinopse = sinopse;
        this.anoLancamento = anoLancamento;
        this.autor = autor;
    }// pede as informacoes basica
    comoCard() {
        const card = document.createElement("article"); // cria um card prolivro
        card.setAttribute("class", "book-card"); // coloca a classe do estilo
        card.innerHTML = `
        <div class="book-cover cover-navy"> <img src="${this.img}" alt="${this.titulo}" ></div>
        <div class="book-card-body">
            <h3>Viagem Espacial</h3>
            <p>Juliana Souza</p>
            <strong>R$ 44,90</strong>
            <a class="btn btn-small" href="detalhes.html">Verdetalhes</a>
        </div>
        `;
        return card
    }
}