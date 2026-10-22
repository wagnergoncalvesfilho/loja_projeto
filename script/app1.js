"use strict"
class Livro{
    constructor(titulo, preco, autor, anoPublicacao, estado = "novo"){
        this.titulo = titulo; //titulo do livro
        this.preco = preco; //preco do livro
        this.autor = autor; //nome do autor
        this.anoPublicacao = anoPublicacao; //data de publicacao
        this.estado = estado; // estado de conservacao
    }
}

