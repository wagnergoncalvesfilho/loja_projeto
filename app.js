"use strict"
const carrinho = [];
const livros = [];

class Livro {
    constructor(id, img, gen, preco, titulo, estado, sinopse, anoLancamento, autor, disponibilidade) {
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
    }

    comoCard() {
        const card = document.createElement("article");
        card.setAttribute("class", "book-card");
        card.innerHTML = `
        <div class="book-cover cover-navy"> <img src="${this.img}" alt="${this.titulo}" ></div>
        <div class="book-card-body">
            <h3>${this.titulo}</h3>
            <p>${this.autor}</p>
            <strong>${this.preco}</strong>
            <a class="btn btn-small" href="detalhes.html?id=${this.id}">Ver detalhes</a>
        </div>
        `;
        return card;
    }

    detalhar() {
        return `
            <div class="book-cover detail-cover cover-purple"><img src="${this.img}" alt="${this.titulo}"></div>
            <div class="detail-info">
                <h1>${this.titulo}</h1>
                <p class="detail-author">Por ${this.autor}</p>
                <p>${this.sinopse}</p>
                <ul class="detail-list">
                    <li><strong>Autor:</strong> ${this.autor}</li>
                    <li><strong>Categoria:</strong> ${this.genero}</li>
                    <li><strong>Preço:</strong> ${this.preco}</li>
                    <li><strong>Disponibilidade:</strong> ${this.disponibilidade}</li>
                </ul>
                <button class="btn" type="button" id="btn-comprar" onclick="adicionarCarrinho(${this.id})">Adicionar ao carrinho</button>
            </div>
        `;
    }
}

// ordem: id, img, genero, preco, titulo, estado, sinopse, anoLancamento, autor, disponibilidade
window.addEventListener("load", function (e) {
    const crimeCastigo = new Livro(1, "./imgs/crimeCastigo.png", "Romance", "R$ 49,90", "Crime e Castigo", "novo", "Um jovem estudante comete um crime e passa a ser consumido pela culpa.", 1866, "Fyódor Dostoiévski", "Disponível");
    livros.push(crimeCastigo);

    const dragonBallVol1 = new Livro(2, "./imgs/Dragon Ball - Manga 1.jpg", "Quadrinhos, HQs e Light Novels", "R$ 39,90", "Dragon Ball – Vol. 1", "novo", "", null, "Akira Toriyama", "Disponível");
    livros.push(dragonBallVol1);
    const onePieceVol1 = new Livro(3, "./imgs/One Piece Volume 1 Cover.jpg", "Quadrinhos, HQs e Light Novels", "R$ 39,90", "One Piece – Vol. 1", "novo", "", null, "Eiichiro Oda", "Disponível");
    livros.push(onePieceVol1);
    const narutoVol66 = new Livro(4, "./imgs/Naruto 66.jpg", "Quadrinhos, HQs e Light Novels", "R$ 34,90", "Naruto – Vol. 66", "novo", "", null, "Masashi Kishimoto", "Disponível");
    livros.push(narutoVol66);
    const ataqueDosTitasVol1 = new Livro(5, "./imgs/Aot vol 1.jpg", "Quadrinhos, HQs e Light Novels", "R$ 39,90", "Ataque dos Titãs – Vol. 1", "novo", "", null, "Hajime Isayama", "Disponível");
    livros.push(ataqueDosTitasVol1);
    const ataqueDosTitasVol31 = new Livro(6, "./imgs/Attack on Titan Vol_ 31.jpg", "Quadrinhos, HQs e Light Novels", "R$ 39,90", "Ataque dos Titãs – Vol. 31", "novo", "", null, "Hajime Isayama", "Disponível");
    livros.push(ataqueDosTitasVol31);
    const homemAranha = new Livro(7, "./imgs/Spiderman.jpg", "Quadrinhos, HQs e Light Novels", "R$ 49,90", "Yego Parque", "novo", "", null, "Stan Lee e Steve Ditko", "Disponível");
    livros.push(homemAranha);
    const turmaDaMonica = new Livro(8, "./imgs/Turma da mônica retrato.png", "Quadrinhos, HQs e Light Novels", "R$ 19,90", "Turma de Mano Walter", "novo", "", null, "Mauricio de Sousa", "Disponível");
    livros.push(turmaDaMonica);
    const heartstopperVol1 = new Livro(9, "./imgs/Heartstopper.jpg", "Quadrinhos, HQs e Light Novels", "R$ 54,90", "Heartstopper – Vol. 1", "novo", "", null, "Alice Oseman", "Disponível");
    livros.push(heartstopperVol1);
    const oHobbit = new Livro(10, "./imgs/O Hobbit (1937).jpg", "Fantasia", "R$ 59,90", "O Hobbit", "novo", "", null, "J.R.R. Tolkien", "Disponível");
    livros.push(oHobbit);
    const oSenhorDosAneisBoxTrilogia = new Livro(11, "./imgs/Oferta_ Box Trilogia O Senhor dos Anéis.jpg", "Fantasia", "R$ 199,90", "O Senhor dos Anéis – Box Trilogia", "novo", "", null, "J.R.R. Tolkien", "Disponível");
    livros.push(oSenhorDosAneisBoxTrilogia);
    const harryPotterEAPedraFilosofal = new Livro(12, "./imgs/Harry Potter.jpg", "Fantasia", "R$ 49,90", "Harry Potter e a Pedra Filosofal", "novo", "", null, "J.K. Rowling", "Disponível");
    livros.push(harryPotterEAPedraFilosofal);
    const asCronicasDeNarnia = new Livro(13, "./imgs/Narnia.jpg", "Fantasia", "R$ 99,90", "As Crônicas de Nárnia", "novo", "", null, "C.S. Lewis", "Disponível");
    livros.push(asCronicasDeNarnia);
    const quartaAsa = new Livro(14, "./imgs/Quarta Asa.jpg", "Fantasia", "R$ 69,90", "Quarta Asa", "novo", "", null, "Rebecca Yarros", "Disponível");
    livros.push(quartaAsa);
    const duna = new Livro(15, "./imgs/duna.jpg", "Fantasia", "R$ 79,90", "Duna", "novo", "", null, "Frank Herbert", "Disponível");
    livros.push(duna);
    const aliceAtravesDoEspelhoClassicEdition = new Livro(16, "./imgs/Alice Através do Espelho - Classic Edition.jpg", "Fantasia", "R$ 64,90", "Alice Através do Espelho – Classic Edition", "novo", "", null, "Lewis Carroll", "Disponível");
    livros.push(aliceAtravesDoEspelhoClassicEdition);
    const jogosVorazes = new Livro(17, "./imgs/Jogos vorazes.jpg", "Fantasia", "R$ 44,90", "Jogos Vorazes", "novo", "", null, "Suzanne Collins", "Disponível");
    livros.push(jogosVorazes);
    const aCulpaEDasEstrelas = new Livro(18, "./imgs/a-culpa-e-das-estrelas-john-green.jpg", "Romance (YA)", "R$ 44,90", "A Culpa é das Estrelas", "novo", "", null, "John Green", "Disponível");
    livros.push(aCulpaEDasEstrelas);
    const amorEGelato = new Livro(19, "./imgs/Amor e Gelato.jpg", "Romance (YA)", "R$ 44,90", "Amor & Gelato", "novo", "", null, "Jenna Evans Welch", "Disponível");
    livros.push(amorEGelato);
    const milVezesAmor = new Livro(20, "./imgs/Mil Vezes Amor.jpg", "Romance (YA)", "R$ 54,90", "Mil Vezes Amor", "novo", "", null, "Lynn Painter", "Disponível");
    livros.push(milVezesAmor);
    const amorPorEngano = new Livro(21, "./imgs/Amor por engano.jpg", "Romance (YA)", "R$ 54,90", "Amor por Engano", "novo", "", null, "Lynn Painter", "Disponível");
    livros.push(amorPorEngano);
    const melhorDoQueNosFilmes = new Livro(22, "./imgs/Melhor do que nos filmes.jpg", "Romance (YA)", "R$ 49,90", "Melhor do que nos Filmes", "novo", "", null, "Lynn Painter", "Disponível");
    livros.push(melhorDoQueNosFilmes);
    const aHipoteseDoAmor = new Livro(23, "./imgs/A Hípotese do Amor.jpg", "Romance (YA)", "R$ 54,90", "A Hipótese do Amor", "novo", "", null, "Ali Hazelwood", "Disponível");
    livros.push(aHipoteseDoAmor);
    const xequeMate = new Livro(24, "./imgs/xeque mate- Ali Hazelwood.jpg", "Romance (YA)", "R$ 59,90", "Xeque-mate", "novo", "", null, "Ali Hazelwood", "Disponível");
    livros.push(xequeMate);
    const eAssimQueAcaba = new Livro(25, "./imgs/É assim que acaba, de Colleen Hoover.jpg", "Romance (YA)", "R$ 49,90", "É Assim que Acaba", "novo", "", null, "Colleen Hoover", "Disponível");
    livros.push(eAssimQueAcaba);
    const aEmpregada = new Livro(26, "./imgs/A Empregada.jpg", "Suspense, Mistério e Thriller Psicológico", "R$ 49,90", "A Empregada", "novo", "", null, "Freida McFadden", "Disponível");
    livros.push(aEmpregada);
    const oMassacreDaFamiliaHope = new Livro(27, "./imgs/massacre.jpg", "Suspense, Mistério e Thriller Psicológico", "R$ 59,90", "O Massacre da Família Hope", "novo", "", null, "Riley Sager", "Disponível");
    livros.push(oMassacreDaFamiliaHope);
    const osCrimesAbc = new Livro(28, "./imgs/Os crimes ABC, de Agatha Christie.jpg", "Suspense, Mistério e Thriller Psicológico", "R$ 44,90", "Os Crimes ABC", "novo", "", null, "Agatha Christie", "Disponível");
    livros.push(osCrimesAbc);
    const eNaoSobrouNenhum = new Livro(29, "./imgs/e nao sobrou.jpg", "Suspense, Mistério e Thriller Psicológico", "R$ 44,90", "E Não Sobrou Nenhum", "novo", "", null, "Agatha Christie", "Disponível");
    livros.push(eNaoSobrouNenhum);
    const sherlockHolmesUmEstudoEmVermelho = new Livro(30, "./imgs/Livro_ Um Estudo Em Vermelho.jpg", "Suspense, Mistério e Thriller Psicológico", "R$ 39,90", "Sherlock Holmes – Um Estudo em Vermelho", "novo", "", null, "Arthur Conan Doyle", "Disponível");
    livros.push(sherlockHolmesUmEstudoEmVermelho);
    const dracula = new Livro(31, "./imgs/dracula.jpg", "Suspense, Mistério e Thriller Psicológico", "R$ 59,90", "Drácula", "novo", "", null, "Bram Stoker", "Disponível");
    livros.push(dracula);
    const aMetamorfose = new Livro(32, "./imgs/metamorfose.jpg", "Suspense, Mistério e Thriller Psicológico", "R$ 29,90", "A Metamorfose", "novo", "", null, "Franz Kafka", "Disponível");
    livros.push(aMetamorfose);
    const aTorreNegraOPistoleiro = new Livro(33, "./imgs/A Torre Negra.jpg", "Suspense, Mistério e Thriller Psicológico", "R$ 59,90", "A Torre Negra – O Pistoleiro", "novo", "", null, "Stephen King", "Disponível");
    livros.push(aTorreNegraOPistoleiro);
    const freddieMercuryABiografiaDefinitiva = new Livro(34, "./imgs/freddie mercury.jpg", "Biografias e Memórias", "R$ 69,90", "Freddie Mercury: A Biografia Definitiva", "novo", "", null, "Lesley-Ann Jones", "Disponível");
    livros.push(freddieMercuryABiografiaDefinitiva);
    const michaelJacksonAMagiaEALoucura = new Livro(35, "./imgs/Michael Jackson.jpg", "Biografias e Memórias", "R$ 79,90", "Michael Jackson: A Magia e a Loucura", "novo", "", null, "J. Randy Taraborrelli", "Disponível");
    livros.push(michaelJacksonAMagiaEALoucura);
    const teslaInventorDaEraEletrica = new Livro(36, "./imgs/Tesla.jpg", "Biografias e Memórias", "R$ 74,90", "Tesla: Inventor da Era Elétrica", "novo", "", null, "W. Bernard Carlson", "Disponível");
    livros.push(teslaInventorDaEraEletrica);
    const theBeatlesABiografia = new Livro(37, "./imgs/The Beatles.jpg", "Biografias e Memórias", "R$ 89,90", "The Beatles: A Biografia", "novo", "", null, "Bob Spitz", "Disponível");
    livros.push(theBeatlesABiografia);
    const lulaVolume1 = new Livro(38, "./imgs/lula 1.jpg", "Biografias e Memórias", "R$ 69,90", "Lula – Volume 1", "novo", "", null, "Fernando Morais", "Disponível");
    livros.push(lulaVolume1);
    const lulaVolume2 = new Livro(39, "./imgs/Lula, volume 2.jpg", "Biografias e Memórias", "R$ 69,90", "Lula – Volume 2", "novo", "", null, "Fernando Morais", "Disponível");
    livros.push(lulaVolume2);
    const einsteinSuaVidaSeuUniverso = new Livro(40, "./imgs/Einstein.jpg", "Biografias e Memórias", "R$ 89,90", "Einstein: Sua Vida, Seu Universo", "novo", "", null, "Walter Isaacson", "Disponível");
    livros.push(einsteinSuaVidaSeuUniverso);
    const aAutobiografiaDeMartinLutherKing = new Livro(41, "./imgs/martin luther.jpg", "Biografias e Memórias", "R$ 64,90", "A Autobiografia de Martin Luther King", "novo", "", null, "Clayborne Carson (org.)", "Disponível");
    livros.push(aAutobiografiaDeMartinLutherKing);
    const meditacoes = new Livro(42, "./imgs/Meditações.jpg", "Autoajuda, Produtividade e Hábitos", "R$ 34,90", "Meditações", "novo", "", null, "Marco Aurélio", "Disponível");
    livros.push(meditacoes);
    const paiRicoPaiPobre = new Livro(43, "./imgs/Pai Rico Pai Pobre.jpg", "Autoajuda, Produtividade e Hábitos", "R$ 54,90", "Pai Rico, Pai Pobre", "novo", "", null, "Robert T. Kiyosaki", "Disponível");
    livros.push(paiRicoPaiPobre);
    const oPoderDoHabito = new Livro(44, "./imgs/O poder do hábito.jpg", "Autoajuda, Produtividade e Hábitos", "R$ 54,90", "O Poder do Hábito", "novo", "", null, "Charles Duhigg", "Disponível");
    livros.push(oPoderDoHabito);
    const aSutilArteDeLigarOFdaSe = new Livro(45, "./imgs/A sutil arte.jpg", "Autoajuda, Produtividade e Hábitos", "R$ 44,90", "A Sutil Arte de Ligar o F*da-se", "novo", "", null, "Mark Manson", "Disponível");
    livros.push(aSutilArteDeLigarOFdaSe);
    const as48LeisDoPoder = new Livro(46, "./imgs/48 Leis.jpg", "Autoajuda, Produtividade e Hábitos", "R$ 69,90", "As 67 Leis do Poder", "novo", "", null, "João manoel", "Disponível");
    livros.push(as48LeisDoPoder);
    const oPrincipe = new Livro(47, "./imgs/O Príncipe.jpg", "Autoajuda, Produtividade e Hábitos", "R$ 29,90", "O Príncipe", "novo", "", null, "Nicolau Maquiavel", "Disponível");
    livros.push(oPrincipe);
    const oAlquimista = new Livro(48, "./imgs/Alquimista.jpg", "Autoajuda, Produtividade e Hábitos", "R$ 39,90", "O Alquimista", "novo", "", null, "Paulo Coelho", "Disponível");
    livros.push(oAlquimista);
    const habitosAtomicos = new Livro(49, "./imgs/Hábitos Atômicos.jpg", "Autoajuda, Produtividade e Hábitos", "R$ 59,90", "Hábitos Atômicos", "novo", "", null, "James Clear", "Disponível");
    livros.push(habitosAtomicos);
})

function exibirLista(qtd = null, nome = null) {
    let tam = 0;
    if (qtd != null) {
        tam = qtd;
    }
    else {
        tam = livros.length;
    }
    const bookList = document.getElementById("book-list");
    bookList.innerHTML = "";
    for (let i = 0; i < tam && i < livros.length; i++) {
        let item = livros[i];
        if ((nome == null) || (item.titulo.toLowerCase().includes(nome))) {
            bookList.append(item.comoCard());
        }
    }
}

function adicionarCarrinho(id) {
    let item = livros.find(livro => livro.id == id);
    if (item) {
        carrinho.push(item);
        alert("Livro adicionado ao carrinho!");
    }
}