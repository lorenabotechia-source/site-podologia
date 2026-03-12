const form = document.getElementById("form")

form.addEventListener("submit",async(e)=>{

e.preventDefault()

const data = {

nome:document.getElementById("nome").value,
endereco:document.getElementById("endereco").value,
telefone:document.getElementById("telefone").value,
nascimento:document.getElementById("nascimento").value,
cep:document.getElementById("cep").value,
profissao:document.getElementById("profissao").value,
esporte:document.querySelector("input[name='esporte']:checked")?.value,
medicamento:document.getElementById("medicamento").value

}

await fetch("/salvar",{

method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify(data)

})

alert("Ficha salva com sucesso!")

})