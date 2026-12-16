//Reduzindo a quantidade de texto no codigo
const elemTexto = document.querySelector(".Sobre");
const elemBotãoInformações = document.querySelector(".informações");
const elemInformações = document.querySelector(".ocultar");
const elembdark = document.querySelector(".b-dark");
const elemblight = document.querySelector(".b-light");

//Mudando o texto original
//elemTexto.textContent = "Sobre mim:";

//adicionando a classe amarelo aode tem Sobre mim.
//elemTexto.classList.toggle("amarelo");

//Usando o toggle para ficar alternando entre um é outro.
// elemTexto.addEventListener("click", function () {
//   elemTexto.classList.toggle("amarelo");
//   elemTexto.classList.toggle("vermelho");

//Alterar é mostrar que foi clicado.
//  elemTexto.textContent = "Sobre mim (Clicado)";

//   //Exibi no F12 do navegador:
//   console.log("Você clicou no texto Sobre mim");
// });

//Adicionando o evento de clique no botão do rodapé
elemBotãoInformações.addEventListener("click", function () {
  console.log("Clicou no Botão de Infomações.");
  elemInformações.classList.toggle("visivel");

  //Verificando se a classe contain o texto selecionado Retornando true ou false.
  console.log(elemInformações.classList.contains("visivel"));

  if (elemInformações.classList.contains("visivel")) {
    elemBotãoInformações.textContent = "Ocultar Informações";
  } else {
    elemBotãoInformações.textContent = "Exibir Informações";
  }
});

//Adicinando o evento de clique nos botões dark / light

elemblight.addEventListener("click", function () {
  console.log("Clicou no botão");
  document.body.classList.add("light");
});

elembdark.addEventListener("click", function () {
  console.log("Clicou no botão");
  document.body.classList.remove("light");
});
