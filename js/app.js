let amigos = [];

function adicionar(){
  let nome = document.getElementById('nome-amigo').value;
  if(nome == ''){
    alert('Informe o nome do amigo!');
    return;
  }

  if(amigos.includes(nome)){
    alert('Nome ja adicionado!');
    return;
  }
  

  let listaNomes = document.getElementById('lista-amigos');
  amigos.push(nome);

  if(listaNomes.textContent ==''){
    listaNomes.textContent = nome;
  }else{
    listaNomes.textContent+= ', ' + nome;
  }

  document.getElementById('nome-amigo').value = '';
}

function sortear(){
  if(amigos.length < 4){
    alert('Adicione ao menos 4 pessoas!');
    return;
  }
  embaralha(amigos);
  let sorteio = document.getElementById('lista-sorteio');

  for(let i = 0; i < amigos.length; i++){

    if(i == amigos.length - 1){
        sorteio.innerHTML += amigos[i] + ' --> ' + amigos[0] + '<br>';
    }else{
    sorteio.innerHTML += amigos[i] + ' --> ' + amigos[i +1] + '<br>';
    }
  }

}



function embaralha(lista) {

    for (let indice = lista.length; indice; indice--) {

        const indiceAleatorio = Math.floor(Math.random() * indice);

        // atribuição via destructuring
        [lista[indice - 1], lista[indiceAleatorio]] = 
            [lista[indiceAleatorio], lista[indice - 1]];
    }
}

function reiniciar(){
  amigos = [];
  document.getElementById('lista-amigos').innerHTML = '';
  document.getElementById('lista-sorteio').innerHTML = '';
}
