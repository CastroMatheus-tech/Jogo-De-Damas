const  tabuleiro  = document.getElementById("tabuleiro")

let  matriz = []
let turno = "azul"
let player2 = "vermelha"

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
    
    if(Selecionada){
        const moveu = moverpeca(Selecionada, casa)
    

    if(moveu){
        
        console.log(casa.firstChild.classList)
        casa.firstChild.classList.remove("selecionada")   
    
        // para alternar a vez caso o  movimento for válido!
        turno = (turno === "azul") ? "vermelha" : "azul"
        console.log("Turno" , turno)
        
        } 

            Selecionada = null
            return
        }
        
        if (casa.firstChild){
         
         const  peca = casa.firstChild
         
         if(!peca.classList.contains(turno)){                                // so acontece a seleçao da peça se ele for a da vez
           console.log("Não é sua vez !") 
            return
         }
          
         Selecionada = casa;
         peca.classList.add("selecionada")
      }
    }

    function moverpeca(origem , destino){
        let moveu = false
       
        const linhadeorigem = parseInt(origem.dataset.linha)
        const colunadeorigem= parseInt(origem.dataset.coluna)
        
        const linhadedestino = parseInt(destino.dataset.linha)
        const colunadedestino = parseInt(destino.dataset.coluna)

        const diferencalinha = linhadedestino - linhadeorigem
        const diferencacoluna  = colunadedestino - colunadeorigem
        

        const peca = origem.firstChild

        if (destino.firstChild) return false  //  para nao ocorrer um bug no qual o jogador consiga ocupar uma casa ja ocupada por outra peça

         // Verificar se o movimento é valido 
        if (
            Math.abs (diferencalinha) === 1 &&
            Math.abs (diferencacoluna) === 1 &&
            !destino.firstChild
        ){
            destino.appendChild(origem.firstChild)
            moveu = true

        } else if (
            Math.abs (diferencalinha) === 2 &&                      //condição para verificar se o movimento de  "capturar" é valido 
            Math.abs (diferencacoluna) === 2 &&
            !destino.firstChild
            
           
        ){
            const meiolinha = (linhadeorigem + linhadedestino) / 2
            const meiocoluna  = (colunadeorigem + colunadedestino) / 2

            const casas = document.querySelectorAll(".casa")

            casas.forEach(casa => {
                if (
                    parseInt(casa.dataset.linha) ===  meiolinha &&
                    parseInt(casa.dataset.coluna) === meiocoluna 
                ){
                    casa.innerHTML = ""               // Caso o movimento for valido, a peça é capturada e removida do tabuleiro
                }
           
            })
            destino.appendChild(peca)
            moveu = true
            
        }
            
         //  se o usuario virar  dama ele pode utilizar a função para se mover em qualquer direção e casas quiser
        if(peca.classList.contains("azul") && linhadedestino === 7){
             peca.classList.add("dama")
        } 
        if(peca.classList.contains("vermelha") && linhadedestino === 0){
            peca.classList.add("dama")
        }
           
          return moveu  
        
    }
        
    criarTabuleiro()