// =====================================
// LOADER
// =====================================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.transition = "1s";

        setTimeout(() => {

            loader.style.display = "none";

        },1000);

    },2000);

});

// =====================================
// MÚSICA
// =====================================

const musica = document.getElementById("musica");

const entrar = document.getElementById("entrar");

entrar.addEventListener("click",()=>{

    musica.play();

    document.querySelector("#historia").scrollIntoView({

        behavior:"smooth"

    });

});

// =====================================
// CONTADOR
// =====================================

// Data do início do relacionamento
const inicio = new Date("2026-01-04T18:00:00");

function atualizarContador(){

    const agora = new Date();

    const diferenca = agora - inicio;

    const dias = Math.floor(diferenca / (1000*60*60*24));

    const horas = Math.floor(
        (diferenca % (1000*60*60*24))
        /(1000*60*60)
    );

    const minutos = Math.floor(
        (diferenca % (1000*60*60))
        /(1000*60)
    );

    const segundos = Math.floor(
        (diferenca % (1000*60))
        /1000
    );

    document.getElementById("dias").innerHTML = dias;

    document.getElementById("horas").innerHTML = horas;

    document.getElementById("minutos").innerHTML = minutos;

    document.getElementById("segundos").innerHTML = segundos;

}

setInterval(atualizarContador,1000);

atualizarContador();

// =====================================
// CARTA
// =====================================

const carta = `

Minha querida Joice,

Existem momentos que mudam completamente a direção da nossa vida.

Para mim, esse momento aconteceu em um domingo...

04 de janeiro de 2026.

Enquanto o sol se despedia da Praia da Ribeira, Deus estava escrevendo o capítulo mais bonito da minha história.

Naquele dia eu encontrei muito mais do que alguém especial.

Encontrei uma mulher que me trouxe paz.

Você transformou dias comuns em lembranças inesquecíveis.

Seu sorriso virou o meu lugar favorito.

Seu abraço virou o lugar onde meu coração encontra descanso.

Obrigado por existir.

Obrigado por acreditar em nós.

Obrigado por fazer parte da minha vida.

Se eu pudesse voltar no tempo...

Voltaria apenas para viver aquele domingo outra vez.

Só para ter o privilégio de me apaixonar novamente por você.

Porque entre bilhões de pessoas...

Meu coração escolheu exatamente você.

E escolheria de novo.

Hoje.

Amanhã.

E em todos os dias da minha vida.

Eu amo você infinitamente.

Com todo meu amor,

Matheus 💜

`;

let i = 0;

function escreverCarta(){

    if(i < carta.length){

        document.getElementById("textoCarta").innerHTML += carta.charAt(i);

        i++;

        setTimeout(escreverCarta,35);

    }

}

const observer = new IntersectionObserver((entries)=>{

    entries.forEach((entry)=>{

        if(entry.isIntersecting){

            escreverCarta();

            observer.disconnect();

        }

    });

});

observer.observe(document.querySelector("#carta"));
// =====================================
// CORAÇÕES CAINDO
// =====================================

const hearts = document.getElementById("hearts");

function criarCoracao() {

    const coracao = document.createElement("div");

    coracao.innerHTML = "💜";

    coracao.style.position = "fixed";
    coracao.style.left = Math.random() * window.innerWidth + "px";
    coracao.style.top = "-50px";
    coracao.style.fontSize = (20 + Math.random() * 30) + "px";
    coracao.style.opacity = Math.random();
    coracao.style.pointerEvents = "none";
    coracao.style.zIndex = "9999";

    document.body.appendChild(coracao);

    let posicao = -50;

    const velocidade = 2 + Math.random() * 3;

    const intervalo = setInterval(() => {

        posicao += velocidade;

        coracao.style.top = posicao + "px";

        coracao.style.transform =
            `rotate(${posicao}deg)`;

        if (posicao > window.innerHeight + 100) {

            clearInterval(intervalo);

            coracao.remove();

        }

    }, 20);

}

setInterval(criarCoracao, 900);

// =====================================
// BOTÃO SURPRESA
// =====================================

const surpresa = document.getElementById("surpresa");

surpresa.addEventListener("click", () => {

    const tela = document.createElement("div");

    tela.style.position = "fixed";
    tela.style.top = "0";
    tela.style.left = "0";
    tela.style.width = "100%";
    tela.style.height = "100%";
    tela.style.background =
        "linear-gradient(180deg,#5b1ba9,#2b024e,#120020)";
    tela.style.display = "flex";
    tela.style.justifyContent = "center";
    tela.style.alignItems = "center";
    tela.style.flexDirection = "column";
    tela.style.zIndex = "999999";
    tela.style.padding = "30px";
    tela.style.textAlign = "center";

    tela.innerHTML = `
        <h1 style="
            font-size:65px;
            color:white;
            font-family:'Great Vibes',cursive;
        ">
            Eu te amo infinitamente 💜
        </h1>

        <p style="
            color:white;
            margin-top:30px;
            font-size:25px;
            max-width:900px;
            line-height:45px;
        ">
            Obrigado por transformar minha vida desde aquele
            pôr do sol na Praia da Ribeira.

            Você é o meu presente favorito.

            Você é o meu lar.

            ❤️
        </p>

        <button id="fecharMensagem"
            style="
                margin-top:50px;
                padding:18px 45px;
                border:none;
                border-radius:50px;
                cursor:pointer;
                font-size:20px;
            ">
            Voltar
        </button>
    `;

    document.body.appendChild(tela);

    document
        .getElementById("fecharMensagem")
        .addEventListener("click", () => {

            tela.remove();

        });

});

// =====================================
// REVELAR AO ROLAR
// =====================================

const elementos = document.querySelectorAll(
    ".card, .tempo, .galeria img, .carta"
);

const revelar = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {

            entrada.target.style.opacity = "1";

            entrada.target.style.transform =
                "translateY(0px)";

        }

    });

}, {
    threshold: 0.2
});

elementos.forEach((el) => {

    el.style.opacity = "0";

    el.style.transform = "translateY(70px)";

    el.style.transition = "1s";

    revelar.observe(el);

});
// =====================================
// PÉTALAS DE LAVANDA CAINDO
// =====================================

function criarPetala(){

    const petala = document.createElement("div");

    petala.classList.add("petal");

    petala.style.left =
        Math.random() * window.innerWidth + "px";

    petala.style.animationDuration =
        (8 + Math.random() * 8) + "s";

    petala.style.opacity =
        Math.random();

    document.body.appendChild(petala);


    setTimeout(()=>{

        petala.remove();

    },15000);

}


setInterval(criarPetala,1500);



// =====================================
// CRIAR BRILHOS MÁGICOS
// =====================================

function criarBrilho(){

    const brilho = document.createElement("div");

    brilho.classList.add("sparkle");


    brilho.style.left =
        Math.random() * window.innerWidth + "px";


    brilho.style.top =
        Math.random() * window.innerHeight + "px";


    brilho.style.animationDuration =
        (2 + Math.random()*3) + "s";


    document.body.appendChild(brilho);


    setTimeout(()=>{

        brilho.remove();

    },5000);

}


setInterval(criarBrilho,700);



// =====================================
// ESTRELAS NO FINAL DO SITE
// =====================================

const final = document.getElementById("final");


function criarEstrela(){

    const estrela = document.createElement("div");

    estrela.classList.add("star");


    estrela.style.left =
        Math.random()*100 + "%";


    estrela.style.top =
        Math.random()*100 + "%";


    estrela.style.animationDelay =
        Math.random()*3+"s";


    final.appendChild(estrela);


}


for(let i = 0; i < 40; i++){

    criarEstrela();

}



// =====================================
// EFEITO DE DIGITAÇÃO NO TÍTULO FINAL
// =====================================


const fraseFinal = 
"Enquanto existir um pôr do sol, existirá um motivo para eu amar você. 💜";


let contadorFinal = 0;


function escreverFinal(){


    const titulo =
    document.querySelector("#final h1");


    if(contadorFinal < fraseFinal.length){


        titulo.innerHTML += 
        fraseFinal.charAt(contadorFinal);


        contadorFinal++;


        setTimeout(
            escreverFinal,
            80
        );


    }

}



const observarFinal =
new IntersectionObserver((entradas)=>{


    entradas.forEach((entrada)=>{


        if(entrada.isIntersecting){


            escreverFinal();


            observarFinal.disconnect();


        }


    });


});


observarFinal.observe(final);



// =====================================
// BOTÃO DE MÚSICA
// =====================================


const botaoMusica =
document.createElement("div");


botaoMusica.classList.add("music-button");


botaoMusica.innerHTML = `

<img src="assets/icons/music.svg">

`;


document.body.appendChild(botaoMusica);



let tocando = false;



botaoMusica.addEventListener("click",()=>{


    if(tocando){


        musica.pause();


        tocando=false;


    }

    else{


        musica.play();


        tocando=true;


    }


});
// =====================================
// BOTÃO DE TOCAR MÚSICA
// =====================================

const playMusic = document.getElementById("playMusic");

if(playMusic){

    playMusic.addEventListener("click",()=>{

        if(musica.paused){

            musica.play();

            playMusic.innerHTML =
            "⏸ Pausar nossa música";

        }

        else{

            musica.pause();

            playMusic.innerHTML =
            "▶ Ouvir nossa música";

        }

    });

}


// =====================================
// GALERIA EM TELA CHEIA
// =====================================


const fotos = document.querySelectorAll(".foto img");


fotos.forEach((foto)=>{


    foto.addEventListener("click",()=>{


        const tela = document.createElement("div");


        tela.classList.add("visualizador");


        tela.innerHTML = `

        <img src="${foto.src}">

        <span>
        ✕
        </span>

        `;


        document.body.appendChild(tela);



        tela.addEventListener("click",()=>{

            tela.remove();

        });


    });


});



// =====================================
// CORAÇÕES AO CLICAR
// =====================================


document.addEventListener("click",(evento)=>{


    const coracao =
    document.createElement("div");


    coracao.innerHTML="💜";


    coracao.style.position="fixed";

    coracao.style.left=
    evento.clientX+"px";


    coracao.style.top=
    evento.clientY+"px";


    coracao.style.fontSize="30px";

    coracao.style.pointerEvents="none";

    coracao.style.zIndex="99999";


    document.body.appendChild(coracao);



    let tamanho=30;

    let subir=0;



    const animacao=setInterval(()=>{


        subir+=2;

        tamanho+=0.5;


        coracao.style.top =
        (evento.clientY-subir)+"px";


        coracao.style.fontSize =
        tamanho+"px";


        coracao.style.opacity =
        1-(subir/100);



        if(subir>100){


            clearInterval(animacao);

            coracao.remove();


        }


    },20);


});



// =====================================
// ANIMAÇÃO DA LINHA DO TEMPO
// =====================================


const timeline =
document.querySelectorAll(".timeline-item");


const timelineObserver =
new IntersectionObserver((entradas)=>{


    entradas.forEach((entrada)=>{


        if(entrada.isIntersecting){


            entrada.target.classList.add(
                "mostrar"
            );


        }


    });


},{
    threshold:.3
});



timeline.forEach((item)=>{


    timelineObserver.observe(item);


});



// =====================================
// EFEITO DE DIGITAÇÃO NO TÍTULO INICIAL
// =====================================


const tituloInicial =
document.querySelector(".conteudo h1");


if(tituloInicial){


const textoOriginal =
tituloInicial.innerHTML;


tituloInicial.innerHTML="";


let letra=0;



function digitarInicio(){


    if(letra < textoOriginal.length){


        tituloInicial.innerHTML +=
        textoOriginal.charAt(letra);


        letra++;


        setTimeout(
            digitarInicio,
            80
        );


    }


}


setTimeout(
    digitarInicio,
    2500
);


}