document.getElementById('meuBotao').addEventListener('click', function() {
    alert('Você clicou no botão! Sincronização concluída com sucesso!');
    document.querySelector('p').textContent = 'O código foi atualizado pelo JavaScript!';
});