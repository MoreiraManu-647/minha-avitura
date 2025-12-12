const avança = document.querySelectorAll('.btn-proximo');

avança.forEach(button => {
    button.addEventListener('click', function(){
        // 1. Encontra o passo (div) que está ativo (visível) no momento
        const atual = document.querySelector('.passo.ativo');
        
        // 2. Determina o ID do próximo passo a ser exibido,
        //    usando o valor do atributo 'data-proximo' do botão
        const proximoPassoId = 'passo-' + this.getAttribute('data-proximo');
        
        // 3. Oculta o passo atual removendo a classe 'ativo'
        if (atual) {
            atual.classList.remove('ativo');
        }

        // 4. Encontra o próximo passo pelo seu ID e o torna visível
        //    adicionando a classe 'ativo'
        const proximo = document.getElementById(proximoPassoId);
        if (proximo) {
            proximo.classList.add('ativo');
        } else {
            // Caso de segurança: se o data-proximo for inválido/não existir
            console.error('O passo de destino não foi encontrado:', proximoPassoId);
        }
    })
});const avanca = document.querySelectorAll('.btn-proximo');

avanca.forEach(button => {
    button.addEventListener('click', function(){
        // 1. Encontra o passo (div) que está ativo (visível) no momento
        const atual = document.querySelector('.passo.ativo');
        
        // 2. Determina o ID do próximo passo a ser exibido,
        //    usando o valor do atributo 'data-proximo' do botão
        const proximoPassoId = 'passo-' + this.getAttribute('data-proximo');
        
        // 3. Oculta o passo atual removendo a classe 'ativo'
        if (atual) {
            atual.classList.remove('ativo');
        }

        // 4. Encontra o próximo passo pelo seu ID e o torna visível
        //    adicionando a classe 'ativo'
        const proximo = document.getElementById(proximoPassoId);
        if (proximo) {
            proximo.classList.add('ativo');
        } else {
            // Caso de segurança: se o data-proximo for inválido/não existir
            console.error('O passo de destino não foi encontrado:', proximoPassoId);
        }
    })
});