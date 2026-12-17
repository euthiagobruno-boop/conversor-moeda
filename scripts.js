const video = document.querySelector(".video-fundo");
if (video) {
  video.muted = true;
  video.play().catch(() => {});
}

const convertButton = document.querySelector(".convert-button")




function ouvirBotao(){

  const inputValor = document.querySelector(".pegarValor").value // e preciso mapear o html no js criando as variaveis logo a baixo e faz o mapeamento usando o querySelector e colocando o nome da classe ou da id criado no html //
  const valorConverter = document.querySelector(".valor-coverter") //pegar o valor digitado//
  const valorConvertido = document.querySelector(".valor-convertido")//valor ja convertido para outras moedas//
  
  // ja com todos os dados aqui mapeados posso fazer a logica que e a conta //

  const dolarHoje = 5.2 // aqui e um exemplo do valor do dolar //
  const euro = 7.00


  const soma = inputValor / dolarHoje // criar uma variavel onde ela vai pegar cada valor e dividir //

  valorConverter.innerHTML = new Intl.NumberFormat("Pt-br",{
    style: "currency", // newIntl e usada para oraganizar os numeros de acordo com a moeda de caa pais 
    currency: "BRL"
  }).format(inputValor)// aqui vai trocar o valor do html usando o innerHtml //


  valorConvertido.innerHTML = new Intl.NumberFormat("en-US",{
    style: "currency",
    currency: "USD"
  }).format(soma)
  
  console.log(soma)
}

convertButton.addEventListener("click",ouvirBotao)

 