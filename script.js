document.addEventListener('DOMContentLoaded', async () => {
    const searchInput = document.querySelector('.search-container input');
    const mainSection = document.querySelector('main section');
    let baseDeConhecimento = [];

    const carregarBaseDeConhecimento = async () => {
        try {
            const response = await fetch('data.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            baseDeConhecimento = data.baseDeConhecimento;
            searchInput.disabled = false;
            searchInput.placeholder = "digite posição, movimentos, regras etc...";
        } catch (error) {
            mainSection.innerHTML = '<p class="error">Falha ao carregar a base de conhecimento.</p>';
            console.error(error);
        }
    };

    const normalizarString = (str) => {
        return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    };

    const renderizarCards = (items) => {
        mainSection.innerHTML = '';
        if (items.length === 0) {
            mainSection.innerHTML = '<p class="error">Nenhum resultado encontrado.</p>';
            return;
        }

        items.forEach(item => {
            const article = document.createElement('article');
            article.classList.add('card');
            
            const titulo = document.createElement('h2');
            titulo.textContent = item.titulo;

            const conteudo = document.createElement('div');
            conteudo.classList.add('card-content');
            conteudo.innerHTML = item.conteudo;
            conteudo.style.display = 'none'; // Conteúdo oculto por padrão

            article.appendChild(titulo);
            article.appendChild(conteudo);

            article.addEventListener('click', () => {
                const isVisible = conteudo.style.display === 'block';
                conteudo.style.display = isVisible ? 'none' : 'block';
                article.classList.toggle('expanded', !isVisible);
            });

            mainSection.appendChild(article);
        });
    };

    const filtrarConteudo = () => {
        const query = normalizarString(searchInput.value);

        if (query.length === 0) {
            mainSection.innerHTML = '<p>Pesquise por um termo para ver os resultados.</p>';
            return;
        }

        if (query.length < 2) {
            mainSection.innerHTML = '<p class="error">Digite pelo menos 2 caracteres para buscar.</p>';
            return;
        }
        
        const resultados = baseDeConhecimento.filter(item => 
            normalizarString(item.titulo).includes(query)
        );
        renderizarCards(resultados);
    };

    searchInput.addEventListener('keyup', filtrarConteudo);
    
    // Desabilita o input enquanto os dados carregam
    searchInput.disabled = true;
    searchInput.placeholder = "Carregando base de conhecimento...";

    mainSection.innerHTML = '<p>Pesquise por um termo para ver os resultados.</p>';
    
    await carregarBaseDeConhecimento();
});