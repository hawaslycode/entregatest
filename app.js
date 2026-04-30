const formulario = document.querySelector('form');
const inputCorreo = document.querySelector('#correo');
const listaUl = document.querySelector('#listaSuscriptores');
const btnTodos = document.querySelector('#btnTodos');
const btnPremium = document.querySelector('#btnPremium');
const btnGratis = document.querySelector('#btnGratis');
const botonesPlan = document.querySelectorAll('#btnPlanes button');
let planSeleccionado = 'Gratis';
let suscriptores = [];

botonesPlan.forEach(boton => {
    boton.addEventListener('click', (e) => {
        e.preventDefault();
        planSeleccionado = boton.innerText.trim();
        botonesPlan.forEach(b => b.classList.remove('bg-white', 'shadow-sm', 'text-indigo-600'));
        boton.classList.add('bg-white', 'shadow-sm', 'text-indigo-600');
    });
});

formulario.addEventListener('submit', (e) => {
    e.preventDefault();
    const correo = inputCorreo.value.trim();
    const nuevoSuscriptor = {
        correo: correo,
        plan: planSeleccionado,
        id: Date.now()
    };
    suscriptores.push(nuevoSuscriptor);
    formulario.reset();
    resetBotonesPlan();
    mostrarSuscriptores(suscriptores);
});

function mostrarSuscriptores(arreglo) {
    listaUl.innerHTML = '';

    arreglo.forEach(s => {
        const li = document.createElement('li');
        li.className = "p-3 bg-gray-50 rounded-lg border border-gray-200 flex justify-between items-center";
        li.innerHTML = `
            <span class="font-medium text-gray-700">${s.correo}</span>
            <span class="px-2 py-1 text-xs font-bold rounded ${s.plan === 'Premium' ? 'bg-indigo-100 text-indigo-700' : 'bg-green-100 text-green-700'}">
                ${s.plan}
            </span>
        `;
        listaUl.appendChild(li);
    });
}

btnTodos.addEventListener('click', (e) => {
    e.preventDefault();
    mostrarSuscriptores(suscriptores);
});

btnPremium.addEventListener('click', (e) => {
    e.preventDefault();
    const filtrados = suscriptores.filter(s => s.plan === 'Premium');
    mostrarSuscriptores(filtrados);
});

btnGratis.addEventListener('click', (e) => {
    e.preventDefault();
    const filtrados = suscriptores.filter(s => s.plan === 'Gratis');
    mostrarSuscriptores(filtrados);
});

function resetBotonesPlan() {
    planSeleccionado = 'Gratis';
    botonesPlan.forEach(b => b.classList.remove('bg-white', 'shadow-sm', 'text-indigo-600'));
    botonesPlan[0].classList.add('bg-white', 'shadow-sm', 'text-indigo-600');
}