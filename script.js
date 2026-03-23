const inputTarefa = document.getElementById('inputTarefa');
const btnAdicionar = document.getElementById('btnAdicionar');
const listaTarefas = document.getElementById('listaTarefas');
const contador = document.getElementById('contador');

const btnTodas = document.getElementById('btnTodas');
const btnAtivas = document.getElementById('btnAtivas');
const btnConcluidas = document.getElementById('btnConcluidas');

let tarefas = [];
let filtroAtual = 'todas';

function atualizarContador() {  
    const tarefasAtivas = tarefas.filter(tarefa => !tarefa.concluida);
    const quantidade = tarefasAtivas.length;
    contador.textContent = `${quantidade} tarefa${quantidade !== 1 ? 's' : ''} ativa${quantidade !== 1 ? 's' : ''}`;
}

function salvarTarefas() {
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
}

function carregarTarefas() {
    const salvo = localStorage.getItem('tarefas');
    if (salvo) {
        tarefas = JSON.parse(salvo);
    }
}

function renderizarLista() {
    let tarefasFiltradas = [];
    
    if (filtroAtual === 'ativas') {
        tarefasFiltradas = tarefas.filter(tarefa => !tarefa.concluida);
    } else if (filtroAtual === 'concluidas') {
        tarefasFiltradas = tarefas.filter(tarefa => tarefa.concluida);
    } else {
        tarefasFiltradas = [...tarefas];
    }
    
    listaTarefas.innerHTML = '';
    
    tarefasFiltradas.forEach(tarefa => {
        const li = document.createElement('li');
        
        if (tarefa.concluida) {
            li.classList.add('tarefa-concluida');
        }
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = tarefa.concluida;
        checkbox.addEventListener('change', () => toggleConcluida(tarefa.id));
        
        const span = document.createElement('span');
        span.textContent = tarefa.texto;
        
        const btnExcluir = document.createElement('button');
        btnExcluir.textContent = 'Excluir';
        btnExcluir.addEventListener('click', () => excluirTarefa(tarefa.id));
        
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(btnExcluir);
        
        listaTarefas.appendChild(li);
    });
    
    atualizarContador();
}

function adicionarTarefa() {
    const texto = inputTarefa.value.trim();
    if (texto === '') {
        alert('Digite uma tarefa!');
        return;
    }

    const novaTarefa = {
        id: Date.now(),  
        texto: texto,        
        concluida: false 
    };
          
    tarefas.push(novaTarefa);
    inputTarefa.value = '';
    inputTarefa.focus();
    
    salvarTarefas();  
    renderizarLista();
}

function toggleConcluida(id) {
    const tarefa = tarefas.find(t => t.id === id);
    if (tarefa) {
        tarefa.concluida = !tarefa.concluida;
    }
    salvarTarefas();  
    renderizarLista();
}

function excluirTarefa(id) {
    tarefas = tarefas.filter(t => t.id !== id);
    salvarTarefas();  
    renderizarLista();
}

function mudarFiltro(filtro) {
    filtroAtual = filtro;
    
    btnTodas.classList.remove('ativo');
    btnAtivas.classList.remove('ativo');
    btnConcluidas.classList.remove('ativo');
    
    if (filtro === 'todas') btnTodas.classList.add('ativo');
    if (filtro === 'ativas') btnAtivas.classList.add('ativo');
    if (filtro === 'concluidas') btnConcluidas.classList.add('ativo');
   
    renderizarLista();
}

btnAdicionar.addEventListener('click', adicionarTarefa);

inputTarefa.addEventListener('keypress', function(evento) {
    if (evento.key === 'Enter') {
        adicionarTarefa();  
    }
});

btnTodas.addEventListener('click', () => mudarFiltro('todas'));
btnAtivas.addEventListener('click', () => mudarFiltro('ativas'));
btnConcluidas.addEventListener('click', () => mudarFiltro('concluidas'));

carregarTarefas();
renderizarLista();