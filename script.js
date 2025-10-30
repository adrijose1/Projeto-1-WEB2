const select1 = document.getElementById('select1');
const select2 = document.getElementById('select2');
const textoInput = document.getElementById('textoInput');
const btnEnviar = document.getElementById('btnEnviar');
const areaTexto1 = document.getElementById('areaTexto1');
const areaTexto2 = document.getElementById('areaTexto2');

const opcoes = {
  PE: ['Recife', 'Camaragine', 'Olinda','Jaboatão','Abre e Lima','Vitória de Santo Antão'],
  BA: ['Salvador','Bom jesus da Lapa','Juazeiro','Abaíra','Maetinga','Catolândia'],
  CE: ['Acaraú','Itapipoca','Pacajus','Aracati','Crato','Fortaleza']

};

let editandoTexto1 = null;

select1.addEventListener('change', () => {
  atualizarSelect2(select1.value);
});

function atualizarSelect2(valor1) {
  select2.innerHTML = '<option value="">-- Escolha --</option>';
  if (opcoes[valor1]) {
    opcoes[valor1].forEach(item => {
      const option = document.createElement('option');
      option.value = item;
      option.textContent = item;
      select2.appendChild(option);
    });
  }
}

btnEnviar.addEventListener('click', () => {
  const texto = textoInput.value.trim();
  const valor1 = select1.value;
  const valor2 = select2.value;

  if (!texto || !valor1 || !valor2) return;

  // Texto 1
  if (editandoTexto1) {
    editandoTexto1.querySelector('.conteudo').textContent = texto;
    editandoTexto1.classList.remove('editando');
    editandoTexto1 = null;
  } else {
    const div = document.createElement('div');
    div.className = 'item';
    div.innerHTML = `
      <span class="conteudo">${texto}</span>
      <div class="icons">
        <img src="https://img.icons8.com/color/48/000000/delete-sign.png" class="excluir" alt="Excluir" />
        <img src="https://img.icons8.com/?size=100&id=tKvnEzfDG1hI&format=png&color=000000" class="editar" alt="Editar" />
      </div>
    `;
    areaTexto1.appendChild(div);

    div.querySelector('.excluir').addEventListener('click', () => div.remove());

    div.querySelector('.editar').addEventListener('click', () => {
      textoInput.value = div.querySelector('.conteudo').textContent;
      if (editandoTexto1) editandoTexto1.classList.remove('editando');
      editandoTexto1 = div;
      div.classList.add('editando');
    });
  }

  // Texto 2
  const div2 = document.createElement('div');
  div2.className = 'item';
  div2.innerHTML = `
    <input type="text" class="conteudo-editavel" value="${valor1} - ${valor2}" readonly />
    <div class="icons">
      <img src="https://img.icons8.com/color/48/000000/delete-sign.png" class="excluir" alt="Excluir" />
      <img src="https://img.icons8.com/?size=100&id=tKvnEzfDG1hI&format=png&color=000000" class="editar" alt="Editar" />
    </div>
  `;
  areaTexto2.appendChild(div2);

  const inputEditavel = div2.querySelector('.conteudo-editavel');

  div2.querySelector('.excluir').addEventListener('click', () => {
    div2.remove();
    select1.value = '';
    atualizarSelect2('');
  });

  div2.querySelector('.editar').addEventListener('click', () => {
    inputEditavel.removeAttribute('readonly');
    inputEditavel.focus();
    div2.classList.add('editando');
  });

  textoInput.value = '';
});
