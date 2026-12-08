document.addEventListener('DOMContentLoaded', () => {
    /* ==========================================================================
       0. SINCRONIA DE CONTA COM O PORTAL INTEGRADO CW1 (ENTRAR / SAIR)
       ========================================================================== */
    function atualizarLinksDeConta() {
        let usuario = null;
        try {
            usuario = JSON.parse(localStorage.getItem('usuarioLogado'));
        } catch (_) {
            usuario = null;
        }
        document.querySelectorAll('.link-autenticacao').forEach((link) => {
            link.textContent = usuario ? 'Sair' : 'Entrar';
            link.onclick = (evento) => {
                if (usuario) {
                    evento.preventDefault();
                    localStorage.removeItem('usuarioLogado');
                    atualizarLinksDeConta();
                } else {
                    localStorage.setItem('retornoLogin', window.location.href);
                }
            };
        });
    }
    atualizarLinksDeConta();

    /* ==========================================================================
       1. INICIALIZAR TOOLTIPS E TOAST DO BOOTSTRAP 5
       ========================================================================== */
    document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => {
        new bootstrap.Tooltip(el);
    });

    const toastEl = document.getElementById('statusToast');
    const toastMsgEl = document.getElementById('statusToastMsg');
    const statusToast = toastEl ? new bootstrap.Toast(toastEl, { delay: 2800 }) : null;

    function notify(message) {
        if (!statusToast || !toastMsgEl) return;
        toastMsgEl.textContent = message;
        statusToast.show();
    }

    /* ==========================================================================
       2. HORÁRIOS POR TURNO DE TREINO & PROTOCOLOS DO CRONOFIT
       ========================================================================== */
    const days = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
    const jsDayMap = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    const todayKey = jsDayMap[new Date().getDay()];

    const scheduleClocks = {
        '07:00': { morning: '16:30', lunch: '12:30', pre: '06:00', post: '08:30' },
        '12:00': { morning: '07:30', lunch: '15:30', pre: '10:30', post: '13:30' },
        '18:30': { morning: '07:30', lunch: '12:30', pre: '17:00', post: '20:00' },
        '20:00': { morning: '08:00', lunch: '13:00', pre: '18:30', post: '21:30' }
    };

    function getBaseProtocols() {
        return {
            hipertrofia: {
                badge: 'Ganho de Massa • 2.850 kcal/dia',
                descHTML: 'Planeje o que comer antes e depois de treinar ao longo da semana. As receitas vêm direto da cozinha experimental do <a href="../guia-fitness/index.html" class="partner-inline-link">FitChef</a>.',
                macros: {
                    prot: { label: '168g de 180g', pct: 93, text: '93% atingido' },
                    carb: { label: '285g de 320g', pct: 89, text: '89% atingido' },
                    fat:  { label: '64g de 75g',  pct: 85, text: '85% atingido' }
                },
                slots: {
                    morning: {
                        meals: {
                            Seg: ['Ovos Mexidos + Pão Integral', '410 kcal • 26g P'],
                            Ter: ['Mingau de Aveia com Whey', '430 kcal • 30g P'],
                            Qua: ['Crepioca de Queijo Minas', '390 kcal • 25g P'],
                            Qui: ['Ovos Mexidos + Pão Integral', '410 kcal • 26g P'],
                            Sex: ['Vitamina de Banana e Aveia', '440 kcal • 28g P'],
                            Sáb: ['Panqueca de Aveia e Mel', '460 kcal • 29g P'],
                            Dom: ['Tapioca com Ovos e Ricota', '420 kcal • 24g P']
                        }
                    },
                    lunch: {
                        meals: {
                            Seg: ['Arroz, Feijão e Patinho', '680 kcal • 44g P'],
                            Ter: ['Frango Grelhado + Batata-Doce', '650 kcal • 46g P'],
                            Qua: ['Salmão + Mandioquinha', '710 kcal • 42g P'],
                            Qui: ['Arroz, Feijão e Patinho', '680 kcal • 44g P'],
                            Sex: ['Sobrecoxa Assada + Quinoa', '690 kcal • 43g P'],
                            Sáb: ['Macarrão Integral à Bolonhesa', '720 kcal • 45g P'],
                            Dom: ['Carne de Panela + Legumes', '670 kcal • 46g P']
                        }
                    },
                    pre: {
                        meals: {
                            Seg: ['Panqueca de Aveia e Banana', '580 kcal • 34g P'],
                            Ter: ['Smoothie de Açaí e Castanhas', '640 kcal • 42g P'],
                            Qua: ['Panqueca de Aveia e Banana', '580 kcal • 34g P'],
                            Qui: ['Sanduíche Natural de Frango', '520 kcal • 35g P'],
                            Sex: ['Panqueca de Aveia e Banana', '580 kcal • 34g P'],
                            Sáb: ['Smoothie de Açaí e Castanhas', '640 kcal • 42g P'],
                            Dom: ['Iogurte Grego + Granola', '450 kcal • 28g P']
                        }
                    },
                    post: {
                        meals: {
                            Seg: ['Escondidinho de Batata-Doce', '595 kcal • 48g P'],
                            Ter: ['Bowl de Frango e Quinoa', '540 kcal • 46g P'],
                            Qua: ['Escondidinho de Batata-Doce', '595 kcal • 48g P'],
                            Qui: ['Tilápia + Arroz Jasmin', '560 kcal • 45g P'],
                            Sex: ['Escondidinho de Batata-Doce', '595 kcal • 48g P'],
                            Sáb: ['Bowl de Frango e Quinoa', '540 kcal • 46g P'],
                            Dom: ['Omelete + Batata Assada', '510 kcal • 38g P']
                        }
                    }
                }
            },

            cutting: {
                badge: 'Definição • 1.920 kcal/dia',
                descHTML: 'Déficit calórico leve com alta proteína e fibras para saciedade, integrado às fichas técnicas do <a href="../guia-fitness/index.html#tabela-nutricional" class="partner-inline-link">FitChef</a>.',
                macros: {
                    prot: { label: '165g de 170g', pct: 97, text: '97% atingido' },
                    carb: { label: '155g de 180g', pct: 86, text: '86% atingido' },
                    fat:  { label: '52g de 60g',  pct: 87, text: '87% atingido' }
                },
                slots: {
                    morning: {
                        meals: {
                            Seg: ['Crepioca de Ricota e Espinafre', '290 kcal • 24g P'],
                            Ter: ['Claras Mexidas + Mamão', '275 kcal • 24g P'],
                            Qua: ['Crepioca de Ricota e Espinafre', '290 kcal • 24g P'],
                            Qui: ['Iogurte Zero + Whey', '260 kcal • 28g P'],
                            Sex: ['Crepioca de Ricota e Espinafre', '290 kcal • 24g P'],
                            Sáb: ['Omelete de Espinafre', '270 kcal • 24g P'],
                            Dom: ['Toast Integral + Ovo Pochê', '305 kcal • 22g P']
                        }
                    },
                    lunch: {
                        meals: {
                            Seg: ['Tilápia + Mix de Folhas', '420 kcal • 42g P'],
                            Ter: ['Peito de Frango + Abobrinha', '430 kcal • 44g P'],
                            Qua: ['Patinho Magro + Brócolis', '445 kcal • 42g P'],
                            Qui: ['Tilápia + Mix de Folhas', '420 kcal • 42g P'],
                            Sex: ['Frango + Salada Colorida', '415 kcal • 45g P'],
                            Sáb: ['Salmão Grelhado + Aspargos', '460 kcal • 39g P'],
                            Dom: ['Sobrecoxa Magra + Legumes', '440 kcal • 40g P']
                        }
                    },
                    pre: {
                        meals: {
                            Seg: ['Banana + Aveia + Whey', '310 kcal • 26g P'],
                            Ter: ['Crepioca de Ricota e Espinafre', '290 kcal • 24g P'],
                            Qua: ['Torrada Integral + Cottage', '280 kcal • 20g P'],
                            Qui: ['Banana + Aveia + Whey', '310 kcal • 26g P'],
                            Sex: ['Crepioca de Ricota e Espinafre', '290 kcal • 24g P'],
                            Sáb: ['Maçã Verde + Shake', '250 kcal • 25g P'],
                            Dom: ['Mousse de Cacau e Chia', '240 kcal • 31g P']
                        }
                    },
                    post: {
                        meals: {
                            Seg: ['Bowl de Frango e Quinoa', '365 kcal • 46g P'],
                            Ter: ['Omelete de Claras + Couve', '320 kcal • 34g P'],
                            Qua: ['Bowl de Frango e Quinoa', '365 kcal • 46g P'],
                            Qui: ['Merluza + Purê Couve-Flor', '340 kcal • 40g P'],
                            Sex: ['Bowl de Frango e Quinoa', '365 kcal • 46g P'],
                            Sáb: ['Tiras de Mignon + Rúcula', '350 kcal • 38g P'],
                            Dom: ['Caldo Proteico de Frango', '330 kcal • 36g P']
                        }
                    }
                }
            },

            resistencia: {
                badge: 'Resistência • 2.550 kcal/dia',
                descHTML: 'Foco em recarga contínua de glicogênio e fácil digestão para corridas e treinos longos, com receitas do <a href="../guia-fitness/index.html#receitas" class="partner-inline-link">FitChef</a>.',
                macros: {
                    prot: { label: '140g de 150g', pct: 93, text: '93% atingido' },
                    carb: { label: '340g de 360g', pct: 94, text: '94% atingido' },
                    fat:  { label: '58g de 65g',  pct: 89, text: '89% atingido' }
                },
                slots: {
                    morning: {
                        meals: {
                            Seg: ['Aveia Dormida + Frutas', '460 kcal • 24g P'],
                            Ter: ['Pão Integral + Ovos + Suco', '480 kcal • 22g P'],
                            Qua: ['Aveia Dormida + Frutas', '460 kcal • 24g P'],
                            Qui: ['Tapioca de Queijo + Banana', '440 kcal • 20g P'],
                            Sex: ['Aveia Dormida + Frutas', '460 kcal • 24g P'],
                            Sáb: ['Panqueca de Aveia (Longão)', '560 kcal • 30g P'],
                            Dom: ['Cuscuz + Ovos + Queijo', '470 kcal • 23g P']
                        }
                    },
                    lunch: {
                        meals: {
                            Seg: ['Arroz Integral + Feijão + Frango', '620 kcal • 40g P'],
                            Ter: ['Macarrão ao Sugo + Patinho', '640 kcal • 38g P'],
                            Qua: ['Arroz Integral + Feijão + Frango', '620 kcal • 40g P'],
                            Qui: ['Salmão + Batata Assada', '630 kcal • 38g P'],
                            Sex: ['Arroz + Lentilha + Frango', '610 kcal • 41g P'],
                            Sáb: ['Risoto Leve de Frango', '650 kcal • 39g P'],
                            Dom: ['Peixe Assado + Mandioquinha', '600 kcal • 38g P']
                        }
                    },
                    pre: {
                        meals: {
                            Seg: ['Panqueca de Aveia e Banana', '580 kcal • 34g P'],
                            Ter: ['Pão Integral + Pasta Amendoim', '490 kcal • 16g P'],
                            Qua: ['Smoothie de Açaí e Castanhas', '640 kcal • 42g P'],
                            Qui: ['Panqueca de Aveia e Banana', '580 kcal • 34g P'],
                            Sex: ['Suco de Beterraba + Aveia', '420 kcal • 14g P'],
                            Sáb: ['Sanduíche de Frango + Mel', '460 kcal • 24g P'],
                            Dom: ['Salada de Frutas + Granola', '340 kcal • 10g P']
                        }
                    },
                    post: {
                        meals: {
                            Seg: ['Bowl de Frango e Quinoa', '490 kcal • 44g P'],
                            Ter: ['Escondidinho de Batata-Doce', '595 kcal • 48g P'],
                            Qua: ['Bowl de Frango e Quinoa', '490 kcal • 44g P'],
                            Qui: ['Wrap Integral de Atum', '470 kcal • 36g P'],
                            Sex: ['Escondidinho de Batata-Doce', '595 kcal • 48g P'],
                            Sáb: ['Bowl de Frango e Quinoa', '490 kcal • 44g P'],
                            Dom: ['Sopa de Legumes + Carne', '420 kcal • 34g P']
                        }
                    }
                }
            }
        };
    }

    const STORAGE_KEY = 'cronofit_schedule_v1';
    const protocols = getBaseProtocols();
    let activeGoal = 'hipertrofia';
    let trainingTime = '18:30';
    let activeDayFilter = 'all';
    let customEdits = {};

    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
        if (saved) {
            if (saved.trainingTime && scheduleClocks[saved.trainingTime]) {
                trainingTime = saved.trainingTime;
            }
            if (saved.edits && typeof saved.edits === 'object') {
                customEdits = saved.edits;
            }
        }
    } catch (_) {
        customEdits = {};
    }

    function saveState() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify({ trainingTime, edits: customEdits }));
        } catch (_) {}
        updateResetButtonVisibility();
    }

    function hasCustomState() {
        return trainingTime !== '18:30' || Object.keys(customEdits).length > 0;
    }

    function updateResetButtonVisibility() {
        const resetBtn = document.getElementById('reset-schedule-btn');
        if (resetBtn) {
            resetBtn.classList.toggle('d-none', !hasCustomState());
        }
    }

    /* ==========================================================================
       3. RENDERIZAR METAS E TABELA SEMANAL
       ========================================================================== */
    const scheduleTbody = document.getElementById('schedule-tbody');
    const goalButtons = document.querySelectorAll('.btn-goal');

    function renderGoalSummary(goalKey) {
        const data = protocols[goalKey];
        if (!data) return;

        document.getElementById('active-goal-badge').textContent = data.badge;
        document.getElementById('active-goal-desc').innerHTML = data.descHTML;
        document.getElementById('training-time-badge').textContent = `Treino às ${trainingTime} ⓘ`;

        const m = data.macros;
        updateBar('prot', m.prot);
        updateBar('carb', m.carb);
        updateBar('fat', m.fat);
    }

    function updateBar(key, info) {
        const labelEl = document.getElementById(`label-${key}`);
        const barEl = document.getElementById(`bar-${key}`);
        if (labelEl) labelEl.textContent = info.label;
        if (barEl) {
            barEl.style.width = `${info.pct}%`;
            barEl.textContent = info.text;
            barEl.parentElement.setAttribute('aria-valuenow', String(info.pct));
        }
    }

    function getOrderedSlotsForTime(tTime) {
        const clock = scheduleClocks[tTime] || scheduleClocks['18:30'];
        if (tTime === '07:00') {
            return [
                { key: 'pre',     time: clock.pre,     labelOverride: 'Pré-treino' },
                { key: 'post',    time: clock.post,    labelOverride: 'Pós-treino' },
                { key: 'lunch',   time: clock.lunch,   labelOverride: 'Almoço' },
                { key: 'morning', time: clock.morning, labelOverride: 'Lanche Tarde' }
            ];
        }
        if (tTime === '12:00') {
            return [
                { key: 'morning', time: clock.morning, labelOverride: 'Manhã' },
                { key: 'pre',     time: clock.pre,     labelOverride: 'Pré-treino' },
                { key: 'post',    time: clock.post,    labelOverride: 'Pós-treino' },
                { key: 'lunch',   time: clock.lunch,   labelOverride: 'Refeição Tarde' }
            ];
        }
        return [
            { key: 'morning', time: clock.morning, labelOverride: 'Manhã' },
            { key: 'lunch',   time: clock.lunch,   labelOverride: 'Almoço' },
            { key: 'pre',     time: clock.pre,     labelOverride: 'Pré-treino' },
            { key: 'post',    time: clock.post,    labelOverride: 'Pós-treino' }
        ];
    }

    function renderScheduleTable() {
        if (!scheduleTbody) return;
        const data = protocols[activeGoal];
        scheduleTbody.innerHTML = '';

        document.querySelectorAll('[data-day-col]').forEach((th) => {
            const colDay = th.getAttribute('data-day-col');
            const isToday = colDay === todayKey;
            th.classList.toggle('is-today', isToday);
            th.textContent = isToday ? `${colDay} (Hoje)` : colDay;
            th.style.display = activeDayFilter === 'all' || activeDayFilter === colDay ? '' : 'none';
        });

        const orderedRows = getOrderedSlotsForTime(trainingTime);

        orderedRows.forEach(({ key, time, labelOverride }) => {
            const slotObj = data.slots[key];
            if (!slotObj) return;

            const tr = document.createElement('tr');
            const timeTd = document.createElement('td');
            timeTd.className = 'time-col';
            const isWorkout = key === 'pre' || key === 'post';
            timeTd.innerHTML = `
                <span class="slot-time">${time}</span>
                <span class="slot-label ${isWorkout ? 'is-workout' : ''}">${labelOverride}</span>
            `;
            tr.appendChild(timeTd);

            days.forEach((day) => {
                const td = document.createElement('td');
                if (day === todayKey) td.classList.add('is-today-col');
                if (activeDayFilter !== 'all' && activeDayFilter !== day) {
                    td.style.display = 'none';
                }

                const editKey = `${activeGoal}:${key}:${day}`;
                const isEdited = Boolean(customEdits[editKey]);
                const [mealName, mealMeta] = isEdited
                    ? [customEdits[editKey], 'Editado por você']
                    : (slotObj.meals[day] || ['Refeição Livre', '—']);

                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'meal-cell-btn';
                if (key === 'pre') btn.classList.add('is-pre');
                if (key === 'post') btn.classList.add('is-post');
                if (isEdited) btn.classList.add('is-edited');

                btn.setAttribute('data-bs-toggle', 'modal');
                btn.setAttribute('data-bs-target', '#customScheduleModal');
                btn.innerHTML = `
                    <span class="meal-name">${mealName}</span>
                    <span class="meal-meta">${mealMeta}</span>
                `;

                btn.addEventListener('click', () => {
                    openModalWithValues(day, key, mealName);
                });

                td.appendChild(btn);
                tr.appendChild(td);
            });

            scheduleTbody.appendChild(tr);
        });
    }

    /* ==========================================================================
       4. BUTTON GROUP DE OBJETIVOS & DROPDOWN DE DIA
       ========================================================================== */
    goalButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const goal = btn.getAttribute('data-goal');
            if (!goal || !protocols[goal] || goal === activeGoal) return;
            activeGoal = goal;

            goalButtons.forEach((b) => {
                const selected = b === btn;
                b.classList.toggle('active', selected);
                b.setAttribute('aria-pressed', String(selected));
            });

            renderGoalSummary(activeGoal);
            renderScheduleTable();
            notify(`Objetivo alterado para ${btn.textContent.trim()}.`);
        });
    });

    const clearDayFilterBtn = document.getElementById('clear-day-filter-btn');

    function setDayFilter(dayVal, labelText) {
        activeDayFilter = dayVal || 'all';
        document.getElementById('selected-day-label').textContent =
            activeDayFilter === 'all' ? 'Semana Completa' : (labelText || activeDayFilter);

        document.querySelectorAll('.day-filter-item').forEach((i) => {
            i.classList.toggle('active', i.getAttribute('data-day') === activeDayFilter);
        });

        if (clearDayFilterBtn) {
            clearDayFilterBtn.classList.toggle('d-none', activeDayFilter === 'all');
        }
        renderScheduleTable();
    }

    document.querySelectorAll('.day-filter-item').forEach((item) => {
        item.addEventListener('click', () => {
            const d = item.getAttribute('data-day') || 'all';
            setDayFilter(d, item.textContent.trim());
        });
    });

    if (clearDayFilterBtn) {
        clearDayFilterBtn.addEventListener('click', () => setDayFilter('all'));
    }

    /* ==========================================================================
       5. MODAL, VALIDAÇÃO E RESTAURAR PADRÃO
       ========================================================================== */
    const modalDaySelect = document.getElementById('modal-day-select');
    const modalSlotSelect = document.getElementById('modal-slot-select');
    const modalTrainingSelect = document.getElementById('modal-training-time');
    const modalRecipeInput = document.getElementById('modal-recipe-input');
    const customizerForm = document.getElementById('schedule-customizer-form');

    function clearModalValidation() {
        if (modalRecipeInput) modalRecipeInput.classList.remove('is-invalid');
    }

    function openModalWithValues(day, slotKey, recipeName) {
        clearModalValidation();
        if (modalTrainingSelect) modalTrainingSelect.value = trainingTime;
        if (modalDaySelect) modalDaySelect.value = day || todayKey;
        if (modalSlotSelect) modalSlotSelect.value = slotKey || 'pre';
        if (modalRecipeInput) modalRecipeInput.value = recipeName || '';
    }

    const defaultModalBtn = document.getElementById('open-modal-default-btn');
    if (defaultModalBtn) {
        defaultModalBtn.addEventListener('click', () => {
            const currentPre = customEdits[`${activeGoal}:pre:${todayKey}`] ||
                protocols[activeGoal].slots.pre.meals[todayKey][0];
            openModalWithValues(todayKey, 'pre', currentPre);
        });
    }

    document.querySelectorAll('.add-to-slot-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const recipe = btn.getAttribute('data-recipe') || '';
            const slotType = btn.getAttribute('data-slot-type') || 'pre';
            openModalWithValues(todayKey, slotType, recipe);
        });
    });

    document.querySelectorAll('.quick-pick-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
            const pick = chip.getAttribute('data-pick') || '';
            if (modalRecipeInput) {
                modalRecipeInput.value = pick;
                clearModalValidation();
                modalRecipeInput.focus();
            }
        });
    });

    if (modalRecipeInput) {
        modalRecipeInput.addEventListener('input', clearModalValidation);
    }

    if (customizerForm) {
        customizerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const recipeTitle = modalRecipeInput ? modalRecipeInput.value.trim() : '';

            if (!recipeTitle) {
                if (modalRecipeInput) {
                    modalRecipeInput.classList.add('is-invalid');
                    modalRecipeInput.focus();
                }
                return;
            }

            clearModalValidation();
            trainingTime = modalTrainingSelect ? modalTrainingSelect.value : '18:30';
            const day = modalDaySelect ? modalDaySelect.value : todayKey;
            const slotKey = modalSlotSelect ? modalSlotSelect.value : 'pre';

            customEdits[`${activeGoal}:${slotKey}:${day}`] = recipeTitle;
            saveState();

            renderGoalSummary(activeGoal);
            renderScheduleTable();

            const modalEl = document.getElementById('customScheduleModal');
            const modalInstance = bootstrap.Modal.getInstance(modalEl);
            if (modalInstance) modalInstance.hide();

            notify(`Salvo no CronoFit: "${recipeTitle}" (${day} • Treino às ${trainingTime}).`);
        });
    }

    const resetBtn = document.getElementById('reset-schedule-btn');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            trainingTime = '18:30';
            customEdits = {};
            try {
                localStorage.removeItem(STORAGE_KEY);
            } catch (_) {}
            updateResetButtonVisibility();
            renderGoalSummary(activeGoal);
            renderScheduleTable();
            notify('Cronograma restaurado para o padrão.');
        });
    }

    if (modalTrainingSelect) modalTrainingSelect.value = trainingTime;
    updateResetButtonVisibility();
    renderGoalSummary(activeGoal);
    renderScheduleTable();
});
