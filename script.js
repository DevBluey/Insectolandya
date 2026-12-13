document.addEventListener('DOMContentLoaded', () => {
    // Create floating particles
    const particlesContainer = document.getElementById('particles');
    if (particlesContainer) {
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 15 + 's';
            particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
            particlesContainer.appendChild(particle);
        }
    }

    const searchInput = document.getElementById('searchInput');
    const clearSearch = document.getElementById('clearSearch');
    const letterButtons = document.querySelectorAll('.letter-btn');
    const insectCards = document.querySelectorAll('.insect-card');
    const noResults = document.getElementById('noResults');
    const filterButtons = document.querySelectorAll('.filter-btn');
    let activeLetter = '';
    let activeFilters = new Set(['all']);

    const cardSoundMap = {
        Bee: 'The bee buzzing cheerfully among the flowers.',
        Butterfly: 'The soft sound of butterfly wings spreads like a whisper.',
        Cicada: 'The cicada sings a vibrant summer chorus.',
        Damselfly: 'The damselfly flaps its wings with a light buzz over the water.',
        Beetle: 'The beetle grazes the leaves with delicate steps.',
        Ant: 'The ant carries its food with firm and precise steps.',
        Cricket: 'The cricket sings its night song while jumping between leaves.',
        Ladybug: 'The ladybug walks gently over bright petals.',
        Dragonfly: 'The dragonfly buzzing lightly cuts through the air over the lake.',
        Moth: 'The moth flies silently through the calm night.',
        'Stink Bug': 'The stink bug moves between plants with a discreet whisper.',
        Firefly: 'The firefly shines silently like a small living light.',
        Bumblebee: 'The bumblebee produces a deep and friendly sound in gardening.',
        Rattlesnake: 'The rattlesnake rattles with a sharp and mysterious sound.',
        Blindsnake: 'The blindsnake slides silently through damp soil.',
        'Komodo Dragon': 'The Komodo dragon breathes deeply as it walks.',
        Ferret: 'The ferret lizard moves quickly between stones and leaves.',
        Caiman: 'The caiman breathes slowly near calm water.',
        'Wall Lizard': 'The wall lizard runs and supports itself with agility.',
        Turtle: 'The turtle walks slowly and its shell touches the ground gently.',
        Viper: 'The viper whistles silently while watching its surroundings.',
        Amaryllis: 'The amaryllis perfumes the garden with a soft breeze.',
        Begonia: 'The begonia murmuring between shadows of bright leaves.',
        Camellia: 'The camellia opens with soft and calm petals.',
        Dahlia: 'The dahlia blooms with intense colors and gentle joy.',
        Eucalyptus: 'The eucalyptus exhales a fresh aroma like wind in the forest.',
        Gardenia: 'The gardenia offers a sweet and enveloping fragrance.',
        Lavender: 'The lavender whispers calm notes of perfumed field.',
        Daisy: 'The daisy shines with simplicity and gentle joy.',
        Orchid: 'The orchid exhales a mysterious and delicate beauty.',
        Rose: 'The rose perfumes the air with romance and velvety petals.',
        Tulip: 'The tulip opens its colors like music for the eyes.',
        Violet: 'The violet sings a small floral charm in sweetness.'
    };

    const cardInfoMap = {
        Bee: {
            note: 'As abelhas são vitais para a sobrevivência humana e o equilíbrio da Terra, sendo responsáveis pela polinização de cerca de 75% das culturas alimentares globais. Existem mais de 20.000 espécies de abelhas no mundo, mas apenas cinco são capazes de produzir mel',
            queen: 'É a única fêmea fértil e a maior abelha da colmeia. A sua única função é pôr ovos (até 2.000 por dia) para garantir a continuidade da colónia.',
            workers: 'Fêmeas inférteis que realizam todo o trabalho, desde a limpeza e proteção da colmeia até à recolha de néctar e pólen.',
            Drones: 'Machos cuja função exclusiva é fecundar a rainha durante o voo nupcial. Após a cópula, eles morrem',
            habitat: 'Forests, fields and gardens.',
            diet: 'Nectar and pollen from flowers.',
            behavior: 'Lives in organized colonies with queen, workers and drones.',
            curiosities: {
                Five_Eyes: 'Possuem dois olhos compostos grandes para detetar movimento e luz polarizada, e três olhos pequenos (ocelos) no topo da cabeça para detetar intensidade luminosa.',
                Communication: 'Utilizam a "dança das abelhas" para indicar às companheiras a localização exata de fontes de alimento.',
                Keen_Senses: 'Têm um olfato extremamente desenvolvido, capaz de detetar cheiros a quilómetros de distância.',
                Honey_Production: 'Para produzir apenas 1 kg de mel, as abelhas precisam de visitar entre 4 a 5 milhões de flores. Individualmente, uma abelha produz apenas cerca de 5 gramas de mel durante toda a sua vida',
            },
            Ecological_Importance: 'Além da produção de mel, cera, própolis e geleia real, o papel mais crítico das abelhas é a polinização. Ao transportarem pólen entre as flores, permitem a fertilização que origina frutos e sementes. Sem elas, a biodiversidade e a segurança alimentar mundial estariam em sério risco.',
            filters: { habitat: 'garden', venomous: false, nocturnal: false, flying: true, rare: false },
            anatomical: {
                image: 'Images/B/bee-anatomical.jpg',
                parts: [
                    { name: 'Antennae', function: 'Sense smells and detect flowers', x: 45, y: 20 },
                    { name: 'Compound Eyes', function: 'See ultraviolet patterns on flowers', x: 40, y: 25 },
                    { name: 'Wings', function: 'Enable flight and pollination', x: 50, y: 35 },
                    { name: 'Stinger', function: 'Defense mechanism', x: 55, y: 80 },
                    { name: 'Pollen Basket', function: 'Carry pollen back to hive', x: 60, y: 70 }
                ]
            }
        },
        Butterfly: {
            habitat: 'Gardens, forests and open fields.',
            diet: 'Nectar from flowers.',
            behavior: 'Undergo complete metamorphosis: egg, larva, pupa and adult.',
            curiosities: 'Some species migrate thousands of kilometers.',
            filters: { habitat: 'garden', venomous: false, nocturnal: false, flying: true, rare: false },
            anatomical: {
                image: 'Images/B/butterfly-anatomical.jpg',
                parts: [
                    { name: 'Antennae', function: 'Detect scents and navigate', x: 45, y: 15 },
                    { name: 'Proboscis', function: 'Suck nectar from flowers', x: 50, y: 30 },
                    { name: 'Wings', function: 'Enable flight and display patterns', x: 50, y: 50 },
                    { name: 'Compound Eyes', function: 'See colors humans cannot', x: 40, y: 35 }
                ]
            }
        },
        Cicada: {
            habitat: 'Trees and shrubs.',
            diet: 'Plant sap.',
            behavior: 'Spend most of their life underground as nymphs.',
            curiosities: 'The male sings to attract females and defend territory.'
        },
        Damselfly: {
            habitat: 'Lakes, rivers and wetlands.',
            diet: 'Small insects.',
            behavior: 'Are agile predators and fly quickly.',
            curiosities: 'Also known as damselfly-dragonflies.'
        },
        Beetle: {
            habitat: 'Tropical forests and savannas.',
            diet: 'Organic matter in decomposition.',
            behavior: 'Roll dung balls for feeding and reproduction.',
            curiosities: 'Symbolized resurrection in ancient Egypt.',
            filters: { habitat: 'forest', venomous: false, nocturnal: false, flying: true, rare: false },
            anatomical: {
                image: 'Images/B/beetle-anatomical.jpg',
                parts: [
                    { name: 'Mandibles', function: 'Chew and manipulate food', x: 45, y: 25 },
                    { name: 'Antennae', function: 'Sense environment and find mates', x: 40, y: 20 },
                    { name: 'Elytra', function: 'Protective wing covers', x: 50, y: 45 },
                    { name: 'Legs', function: 'Walking and digging', x: 35, y: 60 }
                ]
            }
        },
        Ant: {
            habitat: 'Soil, trees and human constructions.',
            diet: 'Nectar, seeds and other insects.',
            behavior: 'Live in complex colonies with divisions of labor.',
            curiosities: 'Can carry up to 50 times their body weight.'
        },
        Cricket: {
            habitat: 'Grasslands, forests and fields.',
            diet: 'Leaves, seeds and small insects.',
            behavior: 'Sing at night for communication.',
            curiosities: 'Are indicators of sound pollution.'
        },
        Ladybug: {
            habitat: 'Gardens, fields and forests.',
            diet: 'Aphids and other small insects.',
            behavior: 'Natural predators of agricultural pests.',
            curiosities: 'Some species are poisonous for defense.'
        },
        Dragonfly: {
            habitat: 'Lakes, rivers and swamps.',
            diet: 'Mosquitoes and other flying insects.',
            behavior: 'Are expert hunters in flight.',
            curiosities: 'Have 360-degree vision.'
        },
        Moth: {
            habitat: 'Forests and night gardens.',
            diet: 'Nectar from night flowers.',
            behavior: 'Active at night and attracted to light.',
            curiosities: 'Some species have no mouth as adults.'
        },
        'Stink Bug': {
            habitat: 'Plants and leaves.',
            diet: 'Plant sap.',
            behavior: 'Can be agricultural pests.',
            curiosities: 'Some produce strong odors for defense.'
        },
        Firefly: {
            habitat: 'Wet areas and forests.',
            diet: 'Other insects and nectar.',
            behavior: 'Use bioluminescence for communication.',
            curiosities: 'Light is produced by a chemical reaction.'
        },
        Bumblebee: {
            habitat: 'Fields and gardens.',
            diet: 'Nectar and pollen.',
            behavior: 'Are male bees.',
            curiosities: 'Do not produce honey and die after mating.'
        },
        Rattlesnake: {
            habitat: 'Cerrados, savannas and deserts.',
            diet: 'Rodents and small animals.',
            behavior: 'Shakes the rattle in its tail to alert predators.',
            curiosities: 'Can detect prey through body heat.'
        },
        Blindsnake: {
            habitat: 'Soil and underground areas.',
            diet: 'Earthworms and insects.',
            behavior: 'Are not venomous and move like worms.',
            curiosities: 'Are blind and use tongue to sense their environment.'
        },
        'Komodo Dragon': {
            habitat: 'Indonesian islands.',
            diet: 'Carnivorous, eats large prey.',
            behavior: 'Are the largest lizards in the world.',
            curiosities: 'Have toxic saliva with bacteria.'
        },
        Ferret: {
            habitat: 'Rocky areas and deserts.',
            diet: 'Insects and small vertebrates.',
            behavior: 'Are agile and climb well.',
            curiosities: 'Also known as ferret-lizards.'
        },
        Caiman: {
            habitat: 'Rivers, lakes and swamps.',
            diet: 'Fish, birds and mammals.',
            behavior: 'Are ambush predators.',
            curiosities: 'Can live more than 50 years.'
        },
        'Wall Lizard': {
            habitat: 'Walls, rocks and trees.',
            diet: 'Insects and spiders.',
            behavior: 'Are diurnal and territorial.',
            curiosities: 'Can change color for thermal regulation.'
        },
        Turtle: {
            habitat: 'Rivers, lakes and oceans.',
            diet: 'Aquatic plants and small animals.',
            behavior: 'Are slow and have protective shells.',
            curiosities: 'Some species migrate long distances.'
        },
        Viper: {
            habitat: 'Forests, fields and deserts.',
            diet: 'Rodents and amphibians.',
            behavior: 'Are venomous and hunt by ambush.',
            curiosities: 'Have retractable fangs.'
        },
        Amaryllis: {
            habitat: 'Tropical and subtropical gardens.',
            diet: 'Water and soil nutrients.',
            behavior: 'Blooms in specific periods, attracts pollinators.',
            curiosities: 'Symbol of pride and success in some cultures.'
        },
        Begonia: {
            habitat: 'Humid forests and shaded gardens.',
            diet: 'Fertile soil and regular water.',
            behavior: 'Blooms year-round, prefers shade.',
            curiosities: 'More than 1,800 known species.'
        },
        Camellia: {
            habitat: 'Temperate and subtropical regions.',
            diet: 'Acidic and well-drained soil.',
            behavior: 'Blooms in winter, cold resistant.',
            curiosities: 'National flower of Japan.'
        },
        Dahlia: {
            habitat: 'Gardens and open fields.',
            diet: 'Soil rich in organic matter.',
            behavior: 'Blooms in summer and autumn.',
            curiosities: 'Native to Mexico, named after Anders Dahl.'
        },
        Eucalyptus: {
            habitat: 'Australian forests and plantations.',
            diet: 'Well-drained soil and sunlight.',
            behavior: 'Grows quickly, attracts bees.',
            curiosities: 'Essential oil used in medicines.'
        },
        Gardenia: {
            habitat: 'Tropical and subtropical gardens.',
            diet: 'Acidic and humid soil.',
            behavior: 'Blooms in summer, strong fragrance.',
            curiosities: 'Fragrance used in perfumes.'
        },
        Lavender: {
            habitat: 'Mediterranean fields and gardens.',
            diet: 'Dry and sunny soil.',
            behavior: 'Attracts butterflies and bees.',
            curiosities: 'Used for relaxation and aromatherapy.'
        },
        Daisy: {
            habitat: 'Meadows and gardens.',
            diet: 'Common soil and sunlight.',
            behavior: 'Blooms in spring and summer.',
            curiosities: 'Symbol of innocence and purity.'
        },
        Orchid: {
            habitat: 'Tropical forests and mountains.',
            diet: 'Organic soil and moisture.',
            behavior: 'Exotic and varied flowers.',
            curiosities: 'More than 25,000 known species.'
        },
        Rose: {
            habitat: 'Gardens and temperate regions.',
            diet: 'Fertile soil and irrigation.',
            behavior: 'Blooms in spring and summer.',
            curiosities: 'Symbol of love and passion.'
        },
        Tulip: {
            habitat: 'Fields and gardens in Holland.',
            diet: 'Well-drained soil.',
            behavior: 'Blooms in spring.',
            curiosities: 'National flower of Holland.'
        },
        Violet: {
            habitat: 'Shaded forests and gardens.',
            diet: 'Humid and rich soil.',
            behavior: 'Small and fragrant flowers.',
            curiosities: 'Used in cooking and medicine.'
        }
    };

    const cardImageMap = {
        Bee: 'Images/B/bee.jpg',
        Butterfly: 'Images/B/butterfly.jpg',
        Cicada: 'Images/C/cicada.jpg',
        Damselfly: 'Images/D/damselfly.jpg',
        Beetle: 'Images/B/beetle.jpg',
        Ant: 'Images/A/ant.jpg',
        Cricket: 'Images/C/cricket.jpg',
        Ladybug: 'Images/L/ladybug.jpg',
        Dragonfly: 'Images/D/dragonfly.jpg',
        Moth: 'Images/M/moth.jpg',
        'Stink Bug': 'Images/S/stink-bug.jpg',
        Firefly: 'Images/F/firefly.jpg',
        Bumblebee: 'Images/B/bumblebee.jpg',
        Rattlesnake: 'Images/R/rattlesnake.jpg',
        Blindsnake: 'Images/B/blindsnake.jpg',
        'Komodo Dragon': 'Images/K/komodo-dragon.jpg',
        Ferret: 'Images/F/ferret.jpg',
        Caiman: 'Images/C/caiman.jpg',
        'Wall Lizard': 'Images/W/wall-lizard.jpg',
        Turtle: 'Images/T/turtle.jpg',
        Viper: 'Images/V/viper.jpg',
        Amaryllis: 'Images/A/amaryllis.jpg',
        Begonia: 'Images/B/begonia.jpg',
        Camellia: 'Images/C/camellia.jpg',
        Dahlia: 'Images/D/dahlia.jpg',
        Eucalyptus: 'Images/E/eucalyptus.jpg',
        Gardenia: 'Images/G/gardenia.jpg',
        Lavender: 'Images/L/lavender.jpg',
        Daisy: 'Images/D/daisy.jpg',
        Orchid: 'Images/O/orchid.jpg',
        Rose: 'Images/R/rose.jpg',
        Tulip: 'Images/T/tulip.jpg',
        Violet: 'Images/V/violet.jpg'
    };

    if (!searchInput || !clearSearch || !noResults || !letterButtons.length || !insectCards.length) {
        // Page does not contain the filter/search UI, so do nothing.
        return;
    }

    function playText(text) {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 0.95;
            utterance.pitch = 1.05;
            utterance.lang = 'en-US';
            window.speechSynthesis.speak(utterance);
        } else {
            alert('Your browser does not support voice audio.');
        }
    }

    function createInfoButton(card) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'info-btn';
        button.setAttribute('aria-label', `Information about ${card.dataset.name}`);
        button.innerHTML = `<span class="info-icon"></span> Info`;
        button.addEventListener('click', (event) => {
            event.stopPropagation();
            showInfoPanel(card.dataset.name);
        });
        card.appendChild(button);
    }

    function showInfoPanel(name) {
        const infoPanel = document.getElementById('info-panel');
        const infoTitle = document.getElementById('info-title');
        const infoDetails = document.getElementById('info-details');
        const info = cardInfoMap[name];

        if (infoPanel && infoTitle && infoDetails && info) {
            infoTitle.textContent = `Information about ${name}`;
            infoDetails.innerHTML = `
            <p><strong>Habitat:</strong> ${info.habitat}</p>
            <p><strong>Diet:</strong> ${info.diet}</p>
            <p><strong>Behavior:</strong> ${info.behavior}</p>
            <p><strong>Curiosities:</strong> ${info.curiosities}</p>
        `;
            infoPanel.style.display = 'block';
        }
    }

    function showSubtypeInfo(name, subtype) {
        const modalSubInfo = document.getElementById('modal-sub-info');
        const info = cardInfoMap[name];

        if (modalSubInfo && info) {
            modalSubInfo.innerHTML = `
            <div class="sub-info-card">
                <h4>${subtype}</h4>
                <p><strong>nota:</strong> ${info.nota || 'Not available.'}</p>
                <p><strong>Queen:</strong> ${info.queen || 'Not available.'}</p>
                <p><strong>Workers:</strong> ${info.workers || 'Not available.'}</p>
                <p><strong>Drones:</strong> ${info.Drones || 'Not available.'}</p>
                <p><strong>Habitat:</strong> ${info.habitat}</p>
                <p><strong>Diet:</strong> ${info.diet}</p>
                <p><strong>Behavior:</strong> ${info.behavior}</p>
                <p><strong>Curiosities:</strong> ${info.curiosities}</p>
                <p><strong>Curiosities:</strong> ${info.curiosities}</p>
                <p><strong>Ecological Importance:</strong> ${info.Ecological_Importance || 'Not available.'}</p>
                <p><strong>Curiosities:'Five_Eyes'</strong> ${info.Curiosities, 'Five_Eyes' || 'Not available.'}</p>

                
            </div>
        `;
            modalSubInfo.style.display = 'block';
        }
    }

    function normalizeText(text) {
        return text
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase();
    }

    function filterInsects() {
        const query = normalizeText(searchInput.value.trim());
        let visibleCount = 0;

        insectCards.forEach(card => {
            const name = normalizeText(card.dataset.name);
            const letter = normalizeText(card.dataset.letter);
            const info = cardInfoMap[card.dataset.name];
            const matchesLetter = !activeLetter || letter === activeLetter;
            const matchesSearch = !query || name.includes(query);
            const matchesFilters = activeFilters.has('all') || Array.from(activeFilters).every(filter => {
                if (filter.startsWith('habitat-')) {
                    return info?.filters?.habitat === filter.replace('habitat-', '');
                }
                return info?.filters?.[filter] === true;
            });

            if (matchesLetter && matchesSearch && matchesFilters) {
                card.style.display = '';
                visibleCount += 1;
            } else {
                card.style.display = 'none';
            }
        });

        noResults.style.display = visibleCount ? 'none' : 'block';
    }

    function setActiveLetter(letterButton) {
        letterButtons.forEach(button => button.classList.remove('active'));
        letterButton.classList.add('active');
        activeLetter = normalizeText(letterButton.dataset.letter);
        searchInput.value = '';
        filterInsects();
    }

    letterButtons.forEach(button => {
        button.type = 'button';
        button.addEventListener('click', (event) => {
            event.preventDefault();
            setActiveLetter(button);
        });
    });

    const allButton = document.querySelector('.letter-btn[data-letter=""]');

    searchInput.addEventListener('input', () => {
        activeLetter = '';
        letterButtons.forEach(button => button.classList.remove('active'));
        if (allButton) allButton.classList.add('active');
        filterInsects();
    });

    searchInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            filterInsects();
        }
    });

    searchInput.addEventListener('search', (event) => {
        event.preventDefault();
        filterInsects();
    });

    clearSearch.addEventListener('click', () => {
        searchInput.value = '';
        activeLetter = '';
        letterButtons.forEach(button => button.classList.remove('active'));
        if (allButton) allButton.classList.add('active');
        filterInsects();
    });

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;
            if (filter === 'all') {
                activeFilters.clear();
                activeFilters.add('all');
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
            } else {
                activeFilters.delete('all');
                if (activeFilters.has(filter)) {
                    activeFilters.delete(filter);
                    button.classList.remove('active');
                } else {
                    activeFilters.add(filter);
                    button.classList.add('active');
                }
                if (activeFilters.size === 0) {
                    activeFilters.add('all');
                    document.querySelector('[data-filter="all"]').classList.add('active');
                }
            }
            filterInsects();
        });
    });

    // Modal functionality
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const modalImage = document.getElementById('modal-image');
    const modalDetails = document.getElementById('modal-details');
    const modalGrid = document.getElementById('modal-grid');
    const modalSubInfo = document.getElementById('modal-sub-info');
    const closeBtn = document.querySelector('.close');

    if (modal && modalTitle && modalBody && modalGrid && closeBtn) {
        insectCards.forEach(card => {
            card.addEventListener('click', () => {
                const name = card.dataset.name;
                const subtypes = JSON.parse(card.dataset.subtypes || '[]');
                const description = card.querySelector('p')?.textContent?.trim() || '';
                const imageSrc = cardImageMap[name] || '';
                const info = cardInfoMap[name] || {};

                modalTitle.textContent = `${name}`;
                if (modalImage) {
                    if (imageSrc) {
                        modalImage.innerHTML = `<img src="${imageSrc}" alt="${name}" onerror="this.parentElement.classList.add('image'); this.style.display = 'none';" />`;
                    } else {
                        modalImage.innerHTML = `<div class="image-placeholder">No image available</div>`;
                    }
                }

                if (modalDetails) {
                    modalDetails.innerHTML = `
                    ${description ? `<p class="modal-description">${description}</p>` : ''}
                
                    <p><strong>Habitat:</strong> ${info.habitat || 'Not available.'}</p>
                    <p><strong>Diet:</strong> ${info.diet || 'Not available.'}</p>
                    <p><strong>Behavior:</strong> ${info.behavior || 'Not available.'}</p>
                    <p><strong>Curiosities:</strong> ${info.curiosities || 'Not available.'}</p>
                   
                    ${info.anatomical ? `
                    <div class="anatomical-container">
                        <h3>Anatomical Structure</h3>
                        <div class="anatomical-image">
                            <img src="${info.anatomical.image}" alt="${name} anatomy" onerror="this.style.display='none';">
                            ${info.anatomical.parts.map((part, index) => `
                                <div class="body-part" style="top: ${part.y}%; left: ${part.x}%;" data-part="${index}"></div>
                                <div class="body-part-tooltip">${part.name}: ${part.function}</div>
                            `).join('')}
                        </div>
                    </div>
                    ` : ''}

                `;
                }

                modalGrid.innerHTML = '';
                if (modalSubInfo) {
                    modalSubInfo.style.display = 'none';
                    modalSubInfo.innerHTML = '';
                }

                if (subtypes.length > 0) {
                    subtypes.forEach(subtype => {
                        const subCard = document.createElement('div');
                        subCard.className = 'modal-card';
                        subCard.innerHTML = `
                        <h3>${subtype}</h3>
                        <p>Click to view information</p>
                    `;
                        subCard.style.cursor = 'pointer';
                        subCard.addEventListener('click', (event) => {
                            event.stopPropagation();
                            showSubtypeInfo(name, subtype);
                        });
                        modalGrid.appendChild(subCard);
                    });
                } else {
                    modalGrid.innerHTML = '<p>Click a subtype below to see details.</p>';
                }

                modal.style.display = 'block';
            });
        });

        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        window.addEventListener('click', (event) => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });

        // Info panel functionality
        const infoPanel = document.getElementById('info-panel');
        const infoCloseBtn = document.querySelector('.info-close');

        if (infoPanel && infoCloseBtn) {
            infoCloseBtn.addEventListener('click', () => {
                infoPanel.style.display = 'none';
            });

            window.addEventListener('click', (event) => {
                if (event.target === infoPanel) {
                    infoPanel.style.display = 'none';
                }
            });
        }
    }

    // Chatbot functionality
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotWindow = document.getElementById('chatbotWindow');
    const chatbotMessages = document.getElementById('chatbotMessages');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotSend = document.getElementById('chatbotSend');

    if (chatbotToggle && chatbotWindow && chatbotMessages && chatbotInput && chatbotSend) {
        chatbotToggle.addEventListener('click', () => {
            chatbotWindow.style.display = chatbotWindow.style.display === 'flex' ? 'none' : 'flex';
        });

        function addMessage(text, isUser = false) {
            const message = document.createElement('div');
            message.className = `message ${isUser ? 'user' : 'bot'}`;
            message.textContent = text;
            chatbotMessages.appendChild(message);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }

        function getBotResponse(userMessage) {
            const message = userMessage.toLowerCase();
            if (message.includes('bee') || message.includes('abelha')) {
                return "Bees are amazing pollinators! Did you know they can recognize human faces? They play a crucial role in our ecosystem.";
            } else if (message.includes('butterfly') || message.includes('borboleta')) {
                return "Butterflies undergo complete metamorphosis. They taste with their feet and can see ultraviolet colors we can't!";
            } else if (message.includes('habitat') || message.includes('hábitat')) {
                return "Different insects live in various habitats: forests, gardens, lakes, and deserts. Each has adapted perfectly to their environment.";
            } else if (message.includes('curious') || message.includes('fact')) {
                return "Fun fact: Some beetles can roll dung balls larger than themselves for food and reproduction!";
            } else {
                return "That's interesting! I'm here to help you learn about insects, flowers, and reptiles. What would you like to know?";
            }
        }

        chatbotSend.addEventListener('click', () => {
            const message = chatbotInput.value.trim();
            if (message) {
                addMessage(message, true);
                setTimeout(() => {
                    addMessage(getBotResponse(message));
                }, 500);
                chatbotInput.value = '';
            }
        });

        chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                chatbotSend.click();
            }
        });
    }

    // Map functionality fallback is handled by page-specific scripts when needed.

    // Achievements system
    let viewedInsects = new Set(JSON.parse(localStorage.getItem('viewedInsects') || '[]'));
    let achievements = JSON.parse(localStorage.getItem('achievements') || '{}');

    function updateAchievements() {
        const achievementElements = document.querySelectorAll('.achievement');
        achievementElements.forEach(el => {
            const achievement = el.dataset.achievement;
            if (achievements[achievement]) {
                el.classList.add('unlocked');
            }
        });
    }

    function checkAchievements() {
        if (viewedInsects.size >= 5) {
            achievements['explorer'] = true;
        }
        if (viewedInsects.has('Butterfly')) {
            achievements['butterfly-master'] = true;
        }
        if (viewedInsects.has('Bee')) {
            achievements['bee-friend'] = true;
        }
        if (viewedInsects.has('Moth') || viewedInsects.has('Firefly')) {
            achievements['night-explorer'] = true;
        }
        localStorage.setItem('achievements', JSON.stringify(achievements));
        updateAchievements();
    }

    // Track viewed insects
    insectCards.forEach(card => {
        card.addEventListener('click', () => {
            viewedInsects.add(card.dataset.name);
            localStorage.setItem('viewedInsects', JSON.stringify([...viewedInsects]));
            checkAchievements();
        });
    });

    updateAchievements();
});
