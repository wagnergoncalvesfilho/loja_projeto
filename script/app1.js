"use strict"
class Livro{
    constructor(titulo, preco, autor, anoPublicacao, estado = "novo"){
        this.titulo = titulo;
        this.preco = preco;
        this.autor = autor;
        this.anoPublicacao = anoPublicacao;
        this.estado = estado;
    }
}