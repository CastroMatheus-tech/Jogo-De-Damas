const  tabuleiro  = document.getElementById("tabuleiro")

let  matriz = []

function criarTabuleiro (){
    for (let linha = 0; linha <8; linha++){
        matriz[linha] = []

    for (let  col= 0; col <8;  col++){
        const casa= document.createElement("div")
        casa.classList.add("casa")  // "class.add" serve para adicionar uma classe ao Html, usando js


     //  para alternar as cores das  casas , (linha + col) %2 ===0 para as casa brancas e (linha + col) %2 !==0 para as casas pretas
     if ((linha + col ) %2===0){
        
        casa.classList.add("casa" , "branca")
     }else {
        
        casa.classList.add ("casa", "preta")
    
    if (linha <3){
        const peca = criarPeca("azul")
        casa.appendChild(peca)
        matriz [linha][col] = "azul"
        
    }else if (linha >4){
        const peca = criarPeca("vermelha")
        casa.appendChild(peca)
        matriz [linha] [col] = "vermelha"
    }
    }
            casa.dataset.linha = linha
            casa.dataset.coluna = col

            casa.addEventListener("click", clicarCasa)

            tabuleiro.appendChild(casa)
     
        }
      } 
    }

    function criarPeca(cor){
        const peca = document.createElement("div")
        peca.classList.add("peca", cor)
       
        return peca
    }
    
    let  Selecionada = null

    function clicarCasa(event){
         const casa = event.currentTarget
    
    
    if (Selecionada){
       moverpeca(Selecionada, casa)
       Selecionada.firstChild.classList.remove("selecionada")
       Selecionada = null 
     
    } else if (casa.firstChild){
        Selecionada = casa;
        casa.firstChild.classList.add("selecionada")
      }
    }

    function moverpeca(origem , destino){
       
        const linhadeorigem = parseInt(origem.dataset.linha)
        const colunadeorigem= parseInt(origem.dataset.coluna)
        
        const linhadedestino = parseInt(destino.dataset.linha)
        const colunadedestino = parseInt(destino.dataset.coluna)

        const diferencalinha = linhadeorigem - linhadedestino
        const diferencacoluna  = colunadeorigem - colunadedestino
        

         // Verificar se o movimento é valido 
        if (
            Math.abs (diferencalinha) === 1 &&
            Math.abs (diferencacoluna) === 1 &&
            !destino.firstChild
        ){
            destino.appendChild(origem.firstChild)

        } else if (
            Math.abs (diferencalinha) === 2 &&
            Math.abs (diferencacoluna) === 2 &&
            !destino.firstChild
           
        ){

        }
  
    }
        
    criarTabuleiro()