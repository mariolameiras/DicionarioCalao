// Dados globais
let dictionaryData = [];
let filterOptions = {};
let currentResults = [];

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    loadData();
});

// Carregar dados
async function loadData() {
    try {
        showLoading();
        
        // Carregar dados do dicionário
        const dataResponse = await fetch('dictionary_data.json');
        dictionaryData = await dataResponse.json();
        
        // Carregar opções de filtro
        const filterResponse = await fetch('filter_options.json');
        filterOptions = await filterResponse.json();
        
        // Inicializar interface
        initializeInterface();
        updateStats();
        
        hideLoading();
    } catch (error) {
        console.error('Erro ao carregar dados:', error);
        showError('Erro ao carregar dados do dicionário');
    }
}

// Inicializar interface
function initializeInterface() {
    // Preencher filtros
    populateLevelCategories();
    populateLocals();
    populateDomains();
    
    // Adicionar event listeners
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    document.getElementById('levelCategoryFilter').addEventListener('change', updateLevelFilter);
    
    // Buscar inicial
    getRandomEntries();
}

// Preencher categorias de nível
function populateLevelCategories() {
    const select = document.getElementById('levelCategoryFilter');
    const categories = filterOptions.level_categories || {};
    
    Object.keys(categories).forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category.charAt(0).toUpperCase() + category.slice(1);
        select.appendChild(option);
    });
}

// Preencher níveis (removido - agora unificado com categorias)
function populateLevels() {
    // Esta função foi removida - os níveis são preenchidos dinamicamente
    // baseado na categoria selecionada
}

// Preencher locais
function populateLocals() {
    const select = document.getElementById('localFilter');
    const locals = filterOptions.locals || [];
    
    locals.forEach(local => {
        const option = document.createElement('option');
        option.value = local;
        option.textContent = local;
        select.appendChild(option);
    });
}

// Preencher domínios
function populateDomains() {
    const select = document.getElementById('domainFilter');
    const domains = filterOptions.domains || [];
    
    domains.forEach(domain => {
        const option = document.createElement('option');
        option.value = domain;
        option.textContent = domain;
        select.appendChild(option);
    });
}

// Atualizar filtro de nível baseado na categoria
function updateLevelFilter() {
    const categorySelect = document.getElementById('levelCategoryFilter');
    const levelSelect = document.getElementById('levelFilter');
    const selectedCategory = categorySelect.value;
    
    // Limpar opções atuais
    levelSelect.innerHTML = '<option value="all">Todos os níveis</option>';
    
    if (selectedCategory !== 'all') {
        const categories = filterOptions.level_categories || {};
        const levels = categories[selectedCategory] || [];
        
        levels.forEach(level => {
            const option = document.createElement('option');
            option.value = level;
            option.textContent = level;
            levelSelect.appendChild(option);
        });
    } else {
        // Mostrar todos os níveis
        const levels = filterOptions.levels || [];
        levels.forEach(level => {
            const option = document.createElement('option');
            option.value = level;
            option.textContent = level;
            levelSelect.appendChild(option);
        });
    }
    
    // Atualizar estatísticas quando mudar categoria
    updateDetailedStats();
}

// Realizar busca
function performSearch() {
    const query = document.getElementById('searchInput').value.trim();
    const levelFilter = document.getElementById('levelFilter').value;
    const localFilter = document.getElementById('localFilter').value;
    const domainFilter = document.getElementById('domainFilter').value;
    
    if (!query && levelFilter === 'all' && localFilter === 'all' && domainFilter === 'all') {
        getRandomEntries();
        return;
    }
    
    const filters = {};
    if (levelFilter !== 'all') filters.level = levelFilter;
    if (localFilter !== 'all') filters.local = localFilter;
    if (domainFilter !== 'all') filters.dom = domainFilter;
    
    const results = searchEntries(query, filters);
    displayResults(results);
}

// Buscar entradas
function searchEntries(query, filters = {}) {
    const queryLower = query.toLowerCase();
    const results = [];
    
    for (const entry of dictionaryData) {
        // Verificar se a query corresponde ao termo ou variações
        const term = (entry.TERM || '').toLowerCase();
        const vari = (entry.VARI || '').toLowerCase();
        
        if (!query || queryLower.includes(term) || term.includes(queryLower) || 
            queryLower.includes(vari) || vari.includes(queryLower)) {
            
            // Aplicar filtros
            if (Object.keys(filters).length > 0) {
                let matchesFilters = true;
                
                for (const [filterField, filterValue] of Object.entries(filters)) {
                    const entryValue = entry[filterField];
                    
                    if (!entryValue) {
                        matchesFilters = false;
                        break;
                    }
                    
                    if (Array.isArray(entryValue)) {
                        if (!entryValue.includes(filterValue)) {
                            matchesFilters = false;
                            break;
                        }
                    } else {
                        if (entryValue !== filterValue) {
                            matchesFilters = false;
                            break;
                        }
                    }
                }
                
                if (!matchesFilters) continue;
            }
            
            results.push(entry);
        }
    }
    
    return results.slice(0, 100); // Limitar a 100 resultados
}

// Obter entradas aleatórias
function getRandomEntries() {
    const count = 5;
    const shuffled = [...dictionaryData].sort(() => 0.5 - Math.random());
    const randomEntries = shuffled.slice(0, count);
    
    displayResults(randomEntries);
}

// Exibir resultados
function displayResults(results) {
    currentResults = results;
    const resultsContainer = document.getElementById('results');
    const resultsBadge = document.getElementById('resultsBadge');
    
    resultsBadge.textContent = results.length;
    updateStats();
    
    if (results.length === 0) {
        resultsContainer.innerHTML = `
            <div class="col-12 text-center text-muted">
                <i class="fas fa-search fa-3x mb-3"></i>
                <p>Nenhum resultado encontrado</p>
            </div>
        `;
        return;
    }
    
    const resultsHTML = results.map(entry => createEntryCard(entry)).join('');
    resultsContainer.innerHTML = resultsHTML;
    
    // Adicionar event listeners aos cards
    document.querySelectorAll('.entry-card').forEach((card, index) => {
        card.addEventListener('click', () => showEntryDetails(results[index]));
    });
}

// Criar card de entrada
function createEntryCard(entry) {
    const term = entry.TERM || '';
    const variations = entry.VARI || '';
    const sense = entry.SENSE || '';
    const level = entry.level || '';
    const local = entry.local || '';
    const domain = entry.dom || '';
    
    let senseText = '';
    if (typeof sense === 'object') {
        senseText = sense.sem || '';
    } else {
        senseText = sense;
    }
    
    const levelClass = getLevelClass(level);
    
    return `
        <div class="col-md-6 col-lg-4 mb-3">
            <div class="card entry-card">
                <div class="card-body">
                    <div class="entry-term">${escapeHtml(term)}</div>
                    ${variations ? `<div class="entry-variations">${escapeHtml(variations)}</div>` : ''}
                    ${senseText ? `<div class="entry-sense">${escapeHtml(senseText.substring(0, 100))}${senseText.length > 100 ? '...' : ''}</div>` : ''}
                    <div class="entry-meta">
                        ${level ? `<span class="entry-level ${levelClass}">${escapeHtml(level)}</span>` : ''}
                        ${local ? `<span class="entry-local">${escapeHtml(local)}</span>` : ''}
                        ${domain ? `<span class="entry-domain">${escapeHtml(domain)}</span>` : ''}
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Obter classe CSS para nível
function getLevelClass(level) {
    if (!level) return '';
    
    const levelLower = level.toLowerCase();
    if (levelLower.includes('calão')) return 'level-calao';
    if (levelLower.includes('coloquial')) return 'level-coloquial';
    if (levelLower.includes('arcaico')) return 'level-arcaico';
    if (levelLower.includes('erudito')) return 'level-erudito';
    if (levelLower.includes('infantil')) return 'level-infantil';
    
    return 'level-calao'; // Default
}

// Mostrar detalhes da entrada
function showEntryDetails(entry) {
    const modal = new bootstrap.Modal(document.getElementById('entryModal'));
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = entry.TERM || '';
    
    let bodyHTML = '';
    
    // Termo
    if (entry.TERM) {
        bodyHTML += `
            <div class="detail-section">
                <h6><i class="fas fa-tag"></i> Termo</h6>
                <div class="detail-content">${escapeHtml(entry.TERM)}</div>
            </div>
        `;
    }
    
    // Variações
    if (entry.VARI) {
        bodyHTML += `
            <div class="detail-section">
                <h6><i class="fas fa-language"></i> Variações</h6>
                <div class="detail-content">${escapeHtml(entry.VARI)}</div>
            </div>
        `;
    }
    
    // Significado
    if (entry.SENSE) {
        let senseContent = '';
        if (typeof entry.SENSE === 'object') {
            if (entry.SENSE.sem) {
                senseContent += `<p><strong>Significado:</strong> ${escapeHtml(entry.SENSE.sem)}</p>`;
            }
            if (entry.SENSE.syn && entry.SENSE.syn.length > 0) {
                senseContent += `<p><strong>Sinônimos:</strong></p><ul class="synonyms-list">`;
                entry.SENSE.syn.forEach(syn => {
                    senseContent += `<li>${escapeHtml(syn)}</li>`;
                });
                senseContent += `</ul>`;
            }
        } else {
            senseContent = escapeHtml(entry.SENSE);
        }
        
        bodyHTML += `
            <div class="detail-section">
                <h6><i class="fas fa-book-open"></i> Significado</h6>
                <div class="detail-content">${senseContent}</div>
            </div>
        `;
    }
    
    // Metadados
    const metadata = [];
    if (entry.level) metadata.push(`<span class="entry-level ${getLevelClass(entry.level)}">${escapeHtml(entry.level)}</span>`);
    if (entry.local) metadata.push(`<span class="entry-local">${escapeHtml(entry.local)}</span>`);
    if (entry.dom) metadata.push(`<span class="entry-domain">${escapeHtml(entry.dom)}</span>`);
    
    if (metadata.length > 0) {
        bodyHTML += `
            <div class="detail-section">
                <h6><i class="fas fa-info-circle"></i> Metadados</h6>
                <div class="detail-content">${metadata.join(' ')}</div>
            </div>
        `;
    }
    
    // Campos adicionais
    const additionalFields = ['etim', 'nota', 'isa', 'oposto', 'obs', 'adivinha', '!ex', '!seq', '!img', 'gram', 'origem'];
    additionalFields.forEach(field => {
        if (entry[field]) {
            const fieldName = field.charAt(0).toUpperCase() + field.slice(1);
            bodyHTML += `
                <div class="detail-section">
                    <h6><i class="fas fa-plus-circle"></i> ${fieldName}</h6>
                    <div class="detail-content">${escapeHtml(entry[field])}</div>
                </div>
            `;
        }
    });
    
    modalBody.innerHTML = bodyHTML;
    modal.show();
}

// Limpar filtros
function clearFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('levelCategoryFilter').value = 'all';
    document.getElementById('levelFilter').value = 'all';
    document.getElementById('localFilter').value = 'all';
    document.getElementById('domainFilter').value = 'all';
    
    updateLevelFilter();
    getRandomEntries();
}

// Atualizar estatísticas
function updateStats() {
    document.getElementById('totalEntries').textContent = dictionaryData.length;
    document.getElementById('resultsCount').textContent = currentResults.length;
    updateDetailedStats();
}

// Atualizar estatísticas detalhadas
function updateDetailedStats() {
    const statsContainer = document.getElementById('stats');
    
    // Contar por nível
    const levelCounts = {};
    const localCounts = {};
    const domainCounts = {};
    
    for (const entry of dictionaryData) {
        const level = entry.level || 'sem nível';
        const local = entry.local || 'sem local';
        const domain = entry.dom || 'sem domínio';
        
        levelCounts[level] = (levelCounts[level] || 0) + 1;
        localCounts[local] = (localCounts[local] || 0) + 1;
        domainCounts[domain] = (domainCounts[domain] || 0) + 1;
    }
    
    // Top 5 níveis
    const topLevels = Object.entries(levelCounts)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 5);
    
    // Top 5 locais
    const topLocals = Object.entries(localCounts)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 5);
    
    // Top 5 domínios
    const topDomains = Object.entries(domainCounts)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 5);
    
    // Calcular estatísticas por categoria
    const categoryStats = {};
    const categories = filterOptions.level_categories || {};
    
    for (const [category, levels] of Object.entries(categories)) {
        let count = 0;
        for (const level of levels) {
            count += levelCounts[level] || 0;
        }
        categoryStats[category] = count;
    }
    
    // Atualizar HTML das estatísticas
    statsContainer.innerHTML = `
        <p><strong>Total de entradas:</strong> <span id="totalEntries">${dictionaryData.length}</span></p>
        <p><strong>Resultados encontrados:</strong> <span id="resultsCount">${currentResults.length}</span></p>
        
        <div class="mt-3">
            <h6 class="text-primary">📊 Por Categoria:</h6>
            <div class="row">
                ${Object.entries(categoryStats).map(([category, count]) => `
                    <div class="col-6">
                        <small class="text-muted">${category}:</small><br>
                        <strong>${count}</strong>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="mt-3">
            <h6 class="text-primary">🏆 Top 5 Níveis:</h6>
            ${topLevels.map(([level, count]) => `
                <div class="d-flex justify-content-between">
                    <small>${level}</small>
                    <small class="text-muted">${count}</small>
                </div>
            `).join('')}
        </div>
        
        <div class="mt-3">
            <h6 class="text-primary">🌍 Top 5 Locais:</h6>
            ${topLocals.map(([local, count]) => `
                <div class="d-flex justify-content-between">
                    <small>${local}</small>
                    <small class="text-muted">${count}</small>
                </div>
            `).join('')}
        </div>
        
        <div class="mt-3">
            <h6 class="text-primary">🎯 Top 5 Domínios:</h6>
            ${topDomains.map(([domain, count]) => `
                <div class="d-flex justify-content-between">
                    <small>${domain}</small>
                    <small class="text-muted">${count}</small>
                </div>
            `).join('')}
        </div>
        
        <div class="mt-3">
            <button class="btn btn-sm btn-outline-primary" onclick="showDetailedStatsModal()">
                <i class="fas fa-chart-bar"></i> Ver Estatísticas Completas
            </button>
        </div>
    `;
}

// Mostrar loading
function showLoading() {
    const resultsContainer = document.getElementById('results');
    resultsContainer.innerHTML = `
        <div class="col-12 loading">
            <i class="fas fa-spinner fa-3x text-primary"></i>
            <p class="mt-3">Carregando dados...</p>
        </div>
    `;
}

// Esconder loading
function hideLoading() {
    // Loading é removido quando os dados são carregados
}

// Mostrar erro
function showError(message) {
    const resultsContainer = document.getElementById('results');
    resultsContainer.innerHTML = `
        <div class="col-12 text-center text-danger">
            <i class="fas fa-exclamation-triangle fa-3x mb-3"></i>
            <p>${message}</p>
        </div>
    `;
}

// Mostrar modal de estatísticas detalhadas
function showDetailedStatsModal() {
    const modal = new bootstrap.Modal(document.getElementById('entryModal'));
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.innerHTML = '<i class="fas fa-chart-bar"></i> Estatísticas Completas do Dicionário';
    
    // Contar tudo
    const levelCounts = {};
    const localCounts = {};
    const domainCounts = {};
    const categoryCounts = {};
    
    for (const entry of dictionaryData) {
        const level = entry.level || 'sem nível';
        const local = entry.local || 'sem local';
        const domain = entry.dom || 'sem domínio';
        
        levelCounts[level] = (levelCounts[level] || 0) + 1;
        localCounts[local] = (localCounts[local] || 0) + 1;
        domainCounts[domain] = (domainCounts[domain] || 0) + 1;
    }
    
    // Contar por categoria
    const categories = filterOptions.level_categories || {};
    for (const [category, levels] of Object.entries(categories)) {
        let count = 0;
        for (const level of levels) {
            count += levelCounts[level] || 0;
        }
        categoryCounts[category] = count;
    }
    
    // Ordenar por quantidade
    const sortedLevels = Object.entries(levelCounts).sort(([,a], [,b]) => b - a);
    const sortedLocals = Object.entries(localCounts).sort(([,a], [,b]) => b - a);
    const sortedDomains = Object.entries(domainCounts).sort(([,a], [,b]) => b - a);
    const sortedCategories = Object.entries(categoryCounts).sort(([,a], [,b]) => b - a);
    
    let bodyHTML = `
        <div class="row">
            <div class="col-md-6">
                <div class="detail-section">
                    <h6><i class="fas fa-layer-group"></i> Por Categoria</h6>
                    <div class="detail-content">
                        ${sortedCategories.map(([category, count]) => `
                            <div class="d-flex justify-content-between mb-2">
                                <span class="badge bg-primary">${category}</span>
                                <strong>${count}</strong>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
            <div class="col-md-6">
                <div class="detail-section">
                    <h6><i class="fas fa-chart-pie"></i> Resumo Geral</h6>
                    <div class="detail-content">
                        <p><strong>Total de entradas:</strong> ${dictionaryData.length}</p>
                        <p><strong>Categorias:</strong> ${Object.keys(categories).length}</p>
                        <p><strong>Níveis únicos:</strong> ${Object.keys(levelCounts).length}</p>
                        <p><strong>Locais únicos:</strong> ${Object.keys(localCounts).length}</p>
                        <p><strong>Domínios únicos:</strong> ${Object.keys(domainCounts).length}</p>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="row">
            <div class="col-md-4">
                <div class="detail-section">
                    <h6><i class="fas fa-tags"></i> Todos os Níveis</h6>
                    <div class="detail-content" style="max-height: 300px; overflow-y: auto;">
                        ${sortedLevels.map(([level, count]) => `
                            <div class="d-flex justify-content-between mb-1">
                                <small>${escapeHtml(level)}</small>
                                <small class="text-muted">${count}</small>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="detail-section">
                    <h6><i class="fas fa-map-marker-alt"></i> Todos os Locais</h6>
                    <div class="detail-content" style="max-height: 300px; overflow-y: auto;">
                        ${sortedLocals.map(([local, count]) => `
                            <div class="d-flex justify-content-between mb-1">
                                <small>${escapeHtml(local)}</small>
                                <small class="text-muted">${count}</small>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="detail-section">
                    <h6><i class="fas fa-bullseye"></i> Todos os Domínios</h6>
                    <div class="detail-content" style="max-height: 300px; overflow-y: auto;">
                        ${sortedDomains.map(([domain, count]) => `
                            <div class="d-flex justify-content-between mb-1">
                                <small>${escapeHtml(domain)}</small>
                                <small class="text-muted">${count}</small>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    modalBody.innerHTML = bodyHTML;
    modal.show();
}

// Escapar HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
