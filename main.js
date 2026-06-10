//Referencia para o campo de tela (DISPLAY)//

const tela = document.getElementById("tela")

function adicionarValor(valor){
    tela.value += valor
}
//limpar a tela/

function limparTela(){
    tela.value =""
}

//apaga o ultimo caractere da tela//

function apagarUltimo(){
    tela.value = tela.value.slice(0, -1)
}

//calcular resultado//

function calcularResultado(){
    try{
        tela.value = eval(tela.value)
    }
    catch(erro){
        tela.value = "tente novamente"
    }
}

//eventos//

//perimite executar um codigo quando um evento/ algo acontece//

//teclado//

document.addEventListener("keydown", function (evento){
    //evento.key ele guarda a tecla que foi pressionada
    const tecla = evento.key
    if("0123456789/*+-." .includes(tecla)){
        adicionarValor(tecla)

    }
    if(tecla === "Enter" || tecla === "=" ){
        calcularResultado()
    }
if (tecla == "Backspace"){
    apagarUltimo()
}
if(tecla === "Escape"){
    limparTela()
}
})
