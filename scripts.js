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

   // criar uma variavel onde ela vai pegar cada valor e dividir //

 if(seletorMoeda.value == "dolar"){

  valorConvertido.innerHTML = new Intl.NumberFormat("en-US",{
    style: "currency",
    currency: "USD"
  }).format(inputValor / dolarhoje)

 }

 if(seletorMoeda.value == "euro"){

   valorConvertido.innerHTML = new Intl.NumberFormat("de-DE",{
    style: "currency",
    currency: "EUR"
  }).format(inputValor / eurohoje)

 }

  valorConverter.innerHTML = new Intl.NumberFormat("Pt-br",{
    style: "currency", // newIntl e usada para oraganizar os numeros de acordo com a moeda de caa pais 
    currency: "BRL"
  }).format(inputValor)// aqui vai trocar o valor do html usando o innerHtml //


 
  

}

convertButton.addEventListener("click",ouvirBotao)

 