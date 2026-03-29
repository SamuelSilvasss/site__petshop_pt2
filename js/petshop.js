// Aguarda o carregamento completo da página
document.addEventListener("DOMContentLoaded", function () {
    // Elementos do formulário
    const form = document.getElementById("formAgendamento");
    const servico = document.getElementById("servico");
    const teleBusca = document.getElementById("teleBusca");
    const entregaLocal = document.getElementById("entregaLocal");
    const valorTotal = document.getElementById("valorTotal");
    const campoEnderecoBusca = document.getElementById("campoEnderecoBusca");
    const enderecoBusca = document.getElementById("enderecoBusca");
    const dataAgendamento = document.getElementById("dataAgendamento");
    const mensagemSucesso = document.getElementById("mensagemSucesso");
    const anoAtual = document.getElementById("anoAtual");
    const relogio = document.getElementById("relogio");
    const cep = document.getElementById("cep");

    // Define o ano atual automaticamente no rodapé
    anoAtual.textContent = new Date().getFullYear();

    // Impede que o usuário selecione datas que já passaram
    const hoje = new Date().toISOString().split("T")[0];
    dataAgendamento.setAttribute("min", hoje);

    // Função para atualizar o relógio no rodapé
    function atualizarRelogio() {
        const agora = new Date();
        relogio.textContent = "Horário atual: " + agora.toLocaleString("pt-BR");
    }

    // Atualiza o relógio ao abrir a página e depois a cada segundo
    atualizarRelogio();
    setInterval(atualizarRelogio, 1000);

    // Função para calcular e mostrar valor estimado
    function atualizarValor() {
        let valor = Number(servico.value);

        if (!valor) {
            valorTotal.textContent = "Selecione o serviço e a forma de atendimento.";
            return;
        }

        // Se o cliente escolher tele-busca
        if (teleBusca.checked) {
            valor += 40;
        }

        valorTotal.textContent = "Valor estimado do agendamento: R$ " + valor.toFixed(2).replace(".", ",");
    }

    // Exibe campo de endereço apenas quando tele-busca for escolhida
    function controlarEnderecoBusca() {
        if (teleBusca.checked) {
            campoEnderecoBusca.style.display = "block";
            enderecoBusca.setAttribute("required", "required");
        } else {
            campoEnderecoBusca.style.display = "none";
            enderecoBusca.removeAttribute("required");
            enderecoBusca.value = "";
        }
    }

    // Formata o CEP automaticamente
    cep.addEventListener("input", function (e) {
        let value = e.target.value.replace(/\D/g, "");
        value = value.replace(/(\d{5})(\d)/, "$1-$2");
        e.target.value = value;
    });

    // Eventos para atualizar valor e exibir endereço
    servico.addEventListener("change", atualizarValor);

    teleBusca.addEventListener("change", function () {
        atualizarValor();
        controlarEnderecoBusca();
    });

    entregaLocal.addEventListener("change", function () {
        atualizarValor();
        controlarEnderecoBusca();
    });

    // Envio do formulário
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const nomeCliente = document.getElementById("nomeCliente").value;
        const nomePet = document.getElementById("nomePet").value;
        const data = document.getElementById("dataAgendamento").value;
        const hora = document.getElementById("horaAgendamento").value;

        // Mostra mensagem de sucesso
        mensagemSucesso.classList.remove("d-none");
        mensagemSucesso.innerHTML =
            "<strong>Agendamento realizado com sucesso!</strong><br>" +
            "Cliente: " + nomeCliente + "<br>" +
            "Pet: " + nomePet + "<br>" +
            "Data: " + data.split("-").reverse().join("/") + "<br>" +
            "Horário: " + hora;

        // Reseta o formulário
        form.reset();

        // Reseta valor e campo de tele-busca
        valorTotal.textContent = "Selecione o serviço e a forma de atendimento.";
        campoEnderecoBusca.style.display = "none";

        // Rola a página para mostrar a mensagem
        mensagemSucesso.scrollIntoView({ behavior: "smooth" });
    });
});