// Exercício 1: Seleção de Estilo de Filme Favorito
function selecionarEstiloFilme() {
    let estiloFilme = prompt(
      "Selecione seu estilo de filme favorito:\n" +
      "1 - Ação\n" +
      "2 - Comédia\n" +
      "3 - Drama\n" +
      "4 - Terror\n" +
      "5 - Ficção Científica\n" +
      "6 - Romance\n"
    );
  
    estiloFilme = parseInt(estiloFilme);
  
    switch (estiloFilme) {
      case 1:
        alert("Seu estilo de filme favorito é: Ação");
        break;
      case 2:
        alert("Seu estilo de filme favorito é: Comédia");
        break;
      case 3:
        alert("Seu estilo de filme favorito é: Drama");
        break;
      case 4:
        alert("Seu estilo de filme favorito é: Terror");
        break;
      case 5:
        alert("Seu estilo de filme favorito é: Ficção Científica");
        break;
      case 6:
        alert("Seu estilo de filme favorito é: Romance");
        break;
      default:
        alert("Opção inválida! Por favor, selecione um número de 1 a 6.");
    }
  }
  
  // Exercício 2: Seleção de Gênero Musical Preferido
  function selecionarGeneroMusical() {
    let generoMusical = prompt(
      "Selecione seu gênero musical preferido:\n" +
      "1 - Rock\n" +
      "2 - Pop\n" +
      "3 - Hip Hop\n" +
      "4 - Eletrônica\n" +
      "5 - Jazz\n" +
      "6 - Clássica\n"
    );
  
    generoMusical = parseInt(generoMusical);
  
    switch (generoMusical) {
      case 1:
        alert("Seu gênero musical preferido é: Rock");
        break;
      case 2:
        alert("Seu gênero musical preferido é: Pop");
        break;
      case 3:
        alert("Seu gênero musical preferido é: Hip Hop");
        break;
      case 4:
        alert("Seu gênero musical preferido é: Eletrônica");
        break;
      case 5:
        alert("Seu gênero musical preferido é: Jazz");
        break;
      case 6:
        alert("Seu gênero musical preferido é: Clássica");
        break;
      default:
        alert("Opção inválida! Por favor, selecione um número de 1 a 6.");
    }
  }
  
  // Exercício 3: Criação de Script para Seleção de Tema Escolhido
  function selecionarTemaEscolhido() {
    let temaEscolhido = prompt(
      "Escolha um tema de interesse para o seu programa:\n" +
      "1 - Tecnologia\n" +
      "2 - Ciência\n" +
      "3 - Meio Ambiente\n" +
      "4 - Educação\n" +
      "5 - Cultura\n" +
      "6 - Saúde\n"
    );
  
    temaEscolhido = parseInt(temaEscolhido);
  
    switch (temaEscolhido) {
      case 1:
        alert("Você escolheu o tema: Tecnologia");
        alert("Incentivo: Explore novas ferramentas e linguagens de programação!");
        break;
      case 2:
        alert("Você escolheu o tema: Ciência");
        alert("Incentivo: Busque entender fenômenos naturais e desenvolva sua curiosidade!");
        break;
      case 3:
        alert("Você escolheu o tema: Meio Ambiente");
        alert("Incentivo: Busque soluções sustentáveis para um planeta mais saudável!");
        break;
      case 4:
        alert("Você escolheu o tema: Educação");
        alert("Incentivo: Dedique-se ao aprendizado contínuo e compartilhe conhecimento!");
        break;
      case 5:
        alert("Você escolheu o tema: Cultura");
        alert("Incentivo: Valorize e aprenda mais sobre diversas culturas ao redor do mundo!");
        break;
      case 6:
        alert("Você escolheu o tema: Saúde");
        alert("Incentivo: Cuide de sua saúde física e mental para uma vida equilibrada!");
        break;
      default:
        alert("Opção inválida! Por favor, selecione um número de 1 a 6.");
    }
  }
  
  // Chama as funções
  selecionarEstiloFilme();
  selecionarGeneroMusical();
  selecionarTemaEscolhido();
  