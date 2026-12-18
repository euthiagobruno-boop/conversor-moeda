const video = document.querySelector(".video-fundo");
if (video) {
  video.muted = true;
  video.play().catch(() => {});
}




const convertButton = document.querySelector(".convert-button")
const seletorMoeda = document.querySelector(".seletor")



function ouvirBotao(){

  const inputValor = document.querySelector(".pegarValor").value // e preciso mapear o html no js criando as variaveis logo a baixo e faz o mapeamento usando o querySelector e colocando o nome da classe ou da id criado no html //
  const valorConverter = document.querySelector(".valor-coverter") //pegar o valor digitado//
  const valorConvertido = document.querySelector(".valor-convertido")//valor ja convertido para outras moedas//
  
  // ja com todos os dados aqui mapeados posso fazer a logica que e a conta //
 console.log(seletorMoeda.value)

  const dolarhoje = 5.0 // aqui e um exemplo do valor do dolar //
  const eurohoje = 7.00 // valor fixo do euro 
  const bitcoinHoje = 9.95 // valor da moeda 
   // criar uma variavel onde ela vai pegar cada valor e dividir //

 if(seletorMoeda.value == "dolar"){

  valorConvertido.innerHTML = new Intl.NumberFormat("en-US",{
    style: "currency",
    currency: "USD"
  }).format(inputValor / dolarhoje)

 }

 if(seletorMoeda.value == "euro"){ //nao esquecer de colocar o .value 

   valorConvertido.innerHTML = new Intl.NumberFormat("de-DE",{
    style: "currency",
    currency: "EUR"
  }).format(inputValor / eurohoje)

 }

 if (seletorMoeda.value == 'bitcoin'){
  valorConvertido.innerHTML =  "₿ " + new Intl.NumberFormat("de-DE",{
    style: "currency",
    currency:"USD"
  }).format(inputValor/bitcoinHoje)

 }



  valorConverter.innerHTML = new Intl.NumberFormat("Pt-br",{
    style: "currency", // newIntl e usada para oraganizar os numeros de acordo com a moeda de caa pais 
    currency: "BRL"
  }).format(inputValor)// aqui vai trocar o valor do html usando o innerHtml //


 
  

}


function trocarMoeda(){
   const trocar = document.getElementById("moeda")
   //criei uma variavel e mapiei ela com o getElement pq coloquei no meu html um id nela 
    const imagemMoeda = document.querySelector(".logo-eua")

    if (seletorMoeda.value == 'dolar'){

        trocar.innerHTML = 'Dolar Americano' // dentro do if vai ser a variavel criada dentro da funcao 
        imagemMoeda.src="./assets/eua.png"
    }
    if(seletorMoeda.value == 'euro'){
      trocar.innerHTML = 'Euro'
      imagemMoeda.src="./assets/euro.png"
    }

    if (seletorMoeda.value == 'bitcoin'){
      trocar.innerHTML='Bitcoin'
      imagemMoeda.src="./assets/bitcoin.png"
    }

    ouvirBotao() //chamar a funcao assim quando trocar a moeda o valor ja muda de acordo

  }

seletorMoeda.addEventListener("change", trocarMoeda)// nao esquecer de sempre chamar a funcao criada 
convertButton.addEventListener("click",ouvirBotao) // nao esquecer de chamar a funcao criadao 

 