(() => {
  'use strict';

  const { t, name: displayName, capital: displayCapital, aliases: localizedAliases, language, translateTree, switchLanguage, returnMode } = window.AlpsLanguage;
  const mapData = window.WORLD_MAP_DATA;
  const countryFacts = window.COUNTRY_FACTS ?? {};

  if (!mapData) {
    throw new Error('Map data could not be loaded. Keep map-data.js beside index.html.');
  }

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const PROGRESS_STORAGE_KEY = 'atlas-practice-progress-v2';
  const PREFERENCES_STORAGE_KEY = 'atlas-practice-preferences-v2';
  const MIN_SCALE = 1;
  const MAX_SCALE = 12;

  const CONTINENT_COLORS = {
    Africa: '#f2a071',
    Asia: '#e6bf58',
    Europe: '#9c8bd8',
    'North America': '#61b7dc',
    'South America': '#6fc08f',
    Oceania: '#e98aa4',
  };

  const elements = {
    mapSvg: document.querySelector('#mapSvg'),
    mapLayer: document.querySelector('#mapLayer'),
    mapViewport: document.querySelector('#mapViewport'),
    tooltip: document.querySelector('#mapTooltip'),
    modeButtons: [...document.querySelectorAll('.mode-button')],
    legendButtons: [...document.querySelectorAll('.legend-chip')],
    modeKicker: document.querySelector('#modeKicker'),
    panelTitle: document.querySelector('#panelTitle'),
    panelDescription: document.querySelector('#panelDescription'),
    identifyPanel: document.querySelector('#identifyPanel'),
    identifyEmpty: document.querySelector('#identifyEmpty'),
    answerForm: document.querySelector('#answerForm'),
    countryAnswer: document.querySelector('#countryAnswer'),
    answerResult: document.querySelector('#answerResult'),
    resultLabel: document.querySelector('#resultLabel'),
    resultCountry: document.querySelector('#resultCountry'),
    resultMessage: document.querySelector('#resultMessage'),
    continueButton: document.querySelector('#continueButton'),
    findPanel: document.querySelector('#findPanel'),
    targetCountry: document.querySelector('#targetCountry'),
    findFeedback: document.querySelector('#findFeedback'),
    hintButton: document.querySelector('#hintButton'),
    skipButton: document.querySelector('#skipButton'),
    nextTargetButton: document.querySelector('#nextTargetButton'),
    explorePanel: document.querySelector('#explorePanel'),
    countrySearch: document.querySelector('#countrySearch'),
    searchButton: document.querySelector('#searchButton'),
    countryOptions: document.querySelector('#countryOptions'),
    countryFactCard: document.querySelector('#countryFactCard'),
    factIso: document.querySelector('#factIso'),
    factCountryName: document.querySelector('#factCountryName'),
    factLocation: document.querySelector('#factLocation'),
    factAccent: document.querySelector('#factAccent'),
    factCapital: document.querySelector('#factCapital'),
    factArea: document.querySelector('#factArea'),
    correctScore: document.querySelector('#correctScore'),
    attemptScore: document.querySelector('#attemptScore'),
    streakScore: document.querySelector('#streakScore'),
    bestStreak: document.querySelector('#bestStreak'),
    accuracyScore: document.querySelector('#accuracyScore'),
    countryCount: document.querySelector('#countryCount'),
    colorModeButton: document.querySelector('#colorModeButton'),
    zoomInButton: document.querySelector('#zoomInButton'),
    zoomOutButton: document.querySelector('#zoomOutButton'),
    resetViewButton: document.querySelector('#resetViewButton'),
    resetProgressButton: document.querySelector('#resetProgressButton'),
  };

  const state = {
    mode: 'identify',
    selectedName: null,
    currentTarget: null,
    recentTargets: [],
    findLocked: false,
    correct: 0,
    attempts: 0,
    streak: 0,
    bestStreak: 0,
    colorMode: 'continent',
    activeContinent: 'all',
    transform: { scale: 1, x: 0, y: 0 },
    pointer: {
      active: false,
      captured: false,
      id: null,
      startX: 0,
      startY: 0,
      originX: 0,
      originY: 0,
      moved: false,
    },
  };

  const featureRecords = new Map();
  const metadataByName = new Map();
  let challenges;

  function createSvgElement(tagName, attributes = {}) {
    const element = document.createElementNS(SVG_NS, tagName);
    Object.entries(attributes).forEach(([key, value]) => {
      element.setAttribute(key, String(value));
    });
    return element;
  }

  function toDataSlug(value) {
    return String(value ?? 'other')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }

  function renderMap() {
    elements.mapSvg.setAttribute('viewBox', mapData.viewBox);
    elements.mapSvg.querySelectorAll('.ocean, .ocean-grid').forEach((rect) => {
      rect.setAttribute('width', mapData.width);
      rect.setAttribute('height', mapData.height);
    });

    const fragment = document.createDocumentFragment();

    mapData.countries.forEach((country) => {
      const continentSlug = toDataSlug(country.continent);
      const path = createSvgElement('path', {
        d: country.path,
        class: `country-shape${country.exploreOnly ? ' is-muted' : ''}`,
        'data-country': country.name,
        'data-continent': continentSlug,
        'data-quiz': country.quiz ? 'true' : 'false',
        'fill-rule': 'evenodd',
        role: 'button',
        tabindex: '-1',
        'aria-label': displayName(country.name),
      });
      registerFeature(path, country, path);
      fragment.append(path);
    });

    mapData.microstates.forEach((country) => {
      const continentSlug = toDataSlug(country.continent);
      const group = createSvgElement('g', {
        class: 'micro-group',
        'data-country': country.name,
        'data-continent': continentSlug,
        role: 'button',
        tabindex: '-1',
        'aria-label': displayName(country.name),
      });
      const halo = createSvgElement('circle', {
        class: 'micro-halo',
        cx: country.x,
        cy: country.y,
        r: 10,
      });
      const dot = createSvgElement('circle', {
        class: 'micro-country',
        cx: country.x,
        cy: country.y,
        r: 5.4,
        'data-country': country.name,
        'data-continent': continentSlug,
        'data-quiz': 'true',
      });
      group.append(halo, dot);
      registerFeature(group, country, dot);
      fragment.append(group);
    });

    elements.mapLayer.replaceChildren(fragment);
    elements.countryCount.textContent = String(mapData.quizCountryCount);

    const options = document.createDocumentFragment();
    [...metadataByName.keys()]
      .filter((name) => metadataByName.get(name)?.quiz)
      .sort((a, b) => displayName(a).localeCompare(displayName(b), language))
      .forEach((name) => {
        const option = document.createElement('option');
        option.value = displayName(name);
        options.append(option);
      });
    elements.countryOptions.replaceChildren(options);
  }

  function registerFeature(hitArea, country, visualElement) {
    featureRecords.set(country.name, { hitArea, visualElement, country });
    metadataByName.set(country.name, country);

    hitArea.addEventListener('click', (event) => {
      event.stopPropagation();
      if (state.pointer.moved) return;
      handleCountrySelection(country.name);
    });

    hitArea.addEventListener('pointerenter', (event) => {
      visualElement.classList.add('is-hovered');
      if (state.mode === 'explore') {
        showTooltip(displayName(country.name), event.clientX, event.clientY);
      } else if (!country.quiz) {
        showTooltip(t("Map context only"), event.clientX, event.clientY);
      }
    });

    hitArea.addEventListener('pointermove', (event) => {
      if (!elements.tooltip.hidden) {
        positionTooltip(event.clientX, event.clientY);
      }
    });

    hitArea.addEventListener('pointerleave', () => {
      visualElement.classList.remove('is-hovered');
      hideTooltip();
    });
  }

  function showTooltip(text, clientX, clientY) {
    elements.tooltip.textContent = text;
    elements.tooltip.hidden = false;
    positionTooltip(clientX, clientY);
  }

  function positionTooltip(clientX, clientY) {
    elements.tooltip.style.left = `${clientX}px`;
    elements.tooltip.style.top = `${clientY}px`;
  }

  function hideTooltip() {
    elements.tooltip.hidden = true;
  }

  function handleCountrySelection(name) {
    if (state.mode === 'challenge') {
      if (metadataByName.get(name)?.quiz) challenges.answer(name);
      return;
    }

    if (state.mode === 'identify') {
      startIdentifyQuestion(name);
      return;
    }

    if (state.mode === 'find') {
      evaluateFindSelection(name);
      return;
    }

    revealCountry(name, { focus: false });
  }

  function startIdentifyQuestion(name) {
    const country = metadataByName.get(name);
    clearTemporaryClasses();
    hideCountryFacts();

    if (!country?.quiz) {
      state.selectedName = null;
      elements.identifyEmpty.hidden = false;
      elements.answerForm.hidden = true;
      elements.answerResult.hidden = true;
      elements.identifyEmpty.querySelector('strong').textContent = t("Map context only");
      elements.identifyEmpty.querySelector('p').textContent = t("{0} is visible for geographic context but is not part of the 197-country quiz.", displayName(name));
      return;
    }

    state.selectedName = name;
    getVisualFeature(name)?.classList.add('is-selected');
    elements.identifyEmpty.hidden = true;
    elements.answerResult.hidden = true;
    elements.answerForm.hidden = false;
    elements.countryAnswer.value = '';
    elements.countryAnswer.focus({ preventScroll: true });
  }

  function normalizeAnswer(value) {
    return String(value)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/ı/g, 'i')
      .replace(/ə/g, 'e')
      .replace(/&/g, 'and')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim()
      .replace(/\s+/g, ' ');
  }

  function isAcceptedAnswer(answer, country) {
    const acceptedAnswers = [country.name, ...(country.aliases ?? []), ...localizedAliases(country.name)].map(normalizeAnswer);
    return acceptedAnswers.includes(normalizeAnswer(answer));
  }

  function submitIdentifyAnswer(event) {
    event.preventDefault();
    if (!state.selectedName) return;

    const answer = elements.countryAnswer.value.trim();
    if (!answer) {
      elements.countryAnswer.focus();
      return;
    }

    const country = metadataByName.get(state.selectedName);
    const isCorrect = isAcceptedAnswer(answer, country);
    recordAttempt(isCorrect, country.name);

    const feature = getVisualFeature(state.selectedName);
    feature?.classList.remove('is-selected');
    feature?.classList.add(isCorrect ? 'is-correct' : 'is-incorrect');

    elements.answerForm.hidden = true;
    elements.answerResult.hidden = false;
    elements.answerResult.classList.toggle('is-correct', isCorrect);
    elements.answerResult.classList.toggle('is-incorrect', !isCorrect);
    elements.resultLabel.textContent = isCorrect ? t("Correct") : t("Correct answer");
    elements.resultCountry.textContent = displayName(country.name);
    elements.resultMessage.textContent = isCorrect
      ? t("Exactly right. Review the country facts below before moving on.")
      : t("You entered “{0}”. Use the highlighted location and facts below to remember it.", answer);

    showCountryFacts(country.name);
    elements.continueButton.focus({ preventScroll: true });
  }

  function continueIdentify() {
    state.selectedName = null;
    clearTemporaryClasses();
    hideCountryFacts();
    elements.answerResult.hidden = true;
    elements.answerForm.hidden = true;
    elements.identifyEmpty.hidden = false;
    elements.identifyEmpty.querySelector('strong').textContent = t("Ready when you are");
    elements.identifyEmpty.querySelector('p').textContent = t("Pick a country on the map. The answer field will appear here.");
  }

  function getEligibleTargets() {
    if (state.activeContinent === 'all') {
      return mapData.quizCountryNames;
    }

    const filtered = mapData.quizCountryNames.filter(
      (name) => metadataByName.get(name)?.continent === state.activeContinent,
    );
    return filtered.length ? filtered : mapData.quizCountryNames;
  }

  function chooseNextTarget() {
    const eligibleTargets = getEligibleTargets();
    const unrepeatedTargets = eligibleTargets.filter((name) => !state.recentTargets.includes(name));
    const pool = unrepeatedTargets.length ? unrepeatedTargets : eligibleTargets;
    const nextTarget = pool[Math.floor(Math.random() * pool.length)];

    state.currentTarget = nextTarget;
    state.recentTargets = [...state.recentTargets.slice(-7), nextTarget];
    state.findLocked = false;
    elements.targetCountry.textContent = displayName(nextTarget);
    elements.findFeedback.textContent = t("Click its shape or tiny-country marker on the map.");
    elements.nextTargetButton.hidden = true;
    clearTemporaryClasses();
    hideCountryFacts();
  }

  function evaluateFindSelection(name) {
    const country = metadataByName.get(name);
    if (!country?.quiz || !state.currentTarget || state.findLocked) return;

    const isCorrect = name === state.currentTarget;
    recordAttempt(isCorrect, state.currentTarget);

    const selectedFeature = getVisualFeature(name);
    selectedFeature?.classList.add(isCorrect ? 'is-correct' : 'is-incorrect');

    if (isCorrect) {
      state.findLocked = true;
      elements.findFeedback.textContent = t("Correct. This is {0}. Review its facts, then continue.", displayName(name));
      showCountryFacts(name);
      elements.nextTargetButton.hidden = false;
      elements.nextTargetButton.focus({ preventScroll: true });
      return;
    }

    elements.findFeedback.textContent = t("That was {0}. Keep looking for {1}.", displayName(name), displayName(state.currentTarget));
    window.setTimeout(() => selectedFeature?.classList.remove('is-incorrect'), 850);
  }

  function showHint() {
    if (!state.currentTarget || state.findLocked) return;
    const country = metadataByName.get(state.currentTarget);
    elements.findFeedback.textContent = t("{0} is in {1}. Its location will pulse briefly.", displayName(state.currentTarget), t(country?.continent ?? "this region of the world"));
    const feature = getVisualFeature(state.currentTarget);
    feature?.classList.add('is-hint');
    window.setTimeout(() => feature?.classList.remove('is-hint'), 2600);
  }

  function revealFindAnswer() {
    if (!state.currentTarget || state.findLocked) return;

    recordAttempt(false, state.currentTarget);
    state.findLocked = true;

    const feature = getVisualFeature(state.currentTarget);
    feature?.classList.add('is-hint', 'is-selected');
    elements.findFeedback.textContent = t("{0} is highlighted. Review the facts, then continue.", displayName(state.currentTarget));
    showCountryFacts(state.currentTarget);
    elements.nextTargetButton.hidden = false;
  }

  function revealCountry(name, { focus = false } = {}) {
    clearTemporaryClasses();
    const country = metadataByName.get(name);
    if (!country) return;

    getVisualFeature(name)?.classList.add('is-selected');
    showCountryFacts(name);
    if (focus) focusFeature(name);
  }

  function searchCountry() {
    const query = normalizeAnswer(elements.countrySearch.value);
    if (!query) return;

    const entries = [...metadataByName.entries()].filter(([, country]) => country.quiz);
    const exactMatch = entries.find(([name, country]) => {
      const candidates = [name, ...(country.aliases ?? []), ...localizedAliases(name)];
      return candidates.some((candidate) => normalizeAnswer(candidate) === query);
    });

    const partialMatch = entries.find(([name]) => [name, ...localizedAliases(name)].some(candidate => normalizeAnswer(candidate).startsWith(query)));
    const match = exactMatch ?? partialMatch;

    if (!match) {
      hideCountryFacts();
      elements.countrySearch.setCustomValidity(t("No matching country was found."));
      elements.countrySearch.reportValidity();
      return;
    }

    elements.countrySearch.setCustomValidity('');
    const [name] = match;
    elements.countrySearch.value = displayName(name);
    revealCountry(name, { focus: true });
  }

  function showCountryFacts(name) {
    const mapCountry = metadataByName.get(name);
    const facts = countryFacts[name] ?? {};
    const area = Number(facts.area);

    elements.factIso.textContent = facts.iso3 || mapCountry?.iso3 || '—';
    elements.factCountryName.textContent = displayName(name);
    elements.factLocation.textContent = [mapCountry?.continent, facts.subregion]
      .filter(Boolean)
      .filter((value, index, values) => values.indexOf(value) === index)
      .map(tValue => t(tValue))
      .join(' · ') || t("Location information unavailable");
    elements.factCapital.textContent = displayCapital(name, facts.capital || t("Not available"));
    elements.factArea.textContent = formatArea(area);
    elements.factAccent.style.background = CONTINENT_COLORS[mapCountry?.continent] ?? '#58b9d8';
    elements.countryFactCard.hidden = false;
  }

  function hideCountryFacts() {
    elements.countryFactCard.hidden = true;
  }

  function formatArea(value) {
    if (!Number.isFinite(value) || value <= 0) return '—';
    return `${new Intl.NumberFormat(language, { maximumFractionDigits: value < 10 ? 2 : 0 }).format(value)} km²`;
  }

  function recordAttempt(isCorrect, name) {
    state.attempts += 1;
    if (isCorrect) {
      state.correct += 1;
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
    } else {
      state.streak = 0;
    }
    updateScoreboard();
    saveProgress();
    challenges?.recordPractice(name, isCorrect, state.streak);
  }

  function updateScoreboard() {
    elements.correctScore.textContent = String(state.correct);
    elements.attemptScore.textContent = String(state.attempts);
    elements.streakScore.textContent = String(state.streak);
    elements.bestStreak.textContent = String(state.bestStreak);
    elements.accuracyScore.textContent = state.attempts
      ? `${Math.round((state.correct / state.attempts) * 100)}%`
      : '—';
  }

  function saveProgress() {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify({
        correct: state.correct,
        attempts: state.attempts,
        streak: state.streak,
        bestStreak: state.bestStreak,
      }));
    } catch (error) {
      console.warn('Progress could not be saved.', error);
    }
  }

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY) ?? 'null');
      if (!saved) return;
      state.correct = Number(saved.correct) || 0;
      state.attempts = Number(saved.attempts) || 0;
      state.streak = Number(saved.streak) || 0;
      state.bestStreak = Number(saved.bestStreak) || 0;
    } catch (error) {
      console.warn('Saved progress could not be read.', error);
    }
  }

  function savePreferences() {
    try {
      localStorage.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify({
        colorMode: state.colorMode,
        activeContinent: state.mode === 'challenge' ? challenges.previousContinent : state.activeContinent,
      }));
    } catch (error) {
      console.warn('Preferences could not be saved.', error);
    }
  }

  function loadPreferences() {
    try {
      const saved = JSON.parse(localStorage.getItem(PREFERENCES_STORAGE_KEY) ?? 'null');
      if (!saved) return;
      if (saved.colorMode === 'classic' || saved.colorMode === 'continent') {
        state.colorMode = saved.colorMode;
      }
      const validContinent = saved.activeContinent === 'all'
        || Object.hasOwn(CONTINENT_COLORS, saved.activeContinent);
      if (validContinent) state.activeContinent = saved.activeContinent;
    } catch (error) {
      console.warn('Saved preferences could not be read.', error);
    }
  }

  function resetProgress() {
    state.correct = 0;
    state.attempts = 0;
    state.streak = 0;
    state.bestStreak = 0;
    localStorage.removeItem(PROGRESS_STORAGE_KEY);
    updateScoreboard();
    clearTemporaryClasses();
    hideCountryFacts();
    if (state.mode === 'identify') continueIdentify();
    if (state.mode === 'find') chooseNextTarget();
  }

  function getVisualFeature(name) {
    return featureRecords.get(name)?.visualElement ?? null;
  }

  function clearTemporaryClasses() {
    featureRecords.forEach(({ visualElement }) => {
      visualElement.classList.remove('is-selected', 'is-correct', 'is-incorrect', 'is-hint');
    });
  }

  function setMode(mode) {
    state.mode = mode;
    const isChallenge = mode === 'challenge';
    const languageButton = document.querySelector('#languageButton');
    languageButton.disabled = isChallenge;
    languageButton.title = t(isChallenge ? 'Language can be changed after the challenge.' : language === 'az' ? 'Change language to English' : 'Change language to Azerbaijani');
    const isHub = ['challenges', 'badges', 'statistics'].includes(mode);
    document.querySelector('.workspace').hidden = isHub;
    document.querySelector('#challengeHub').hidden = !isHub;
    document.querySelector('#challengePanel').hidden = !isChallenge;
    document.querySelector('.scoreboard').hidden = isChallenge || isHub;
    document.querySelector('.panel-footer').hidden = isChallenge;
    document.querySelector('#resetProgressButton').hidden = isChallenge;
    document.querySelector('.continent-filter').hidden = isChallenge;
    document.querySelector('.workspace').classList.toggle('challenge-active', isChallenge);
    state.selectedName = null;
    state.findLocked = false;
    clearTemporaryClasses();
    hideTooltip();
    hideCountryFacts();

    elements.modeButtons.forEach((button) => {
      const isActive = button.dataset.mode === (isChallenge ? 'challenges' : mode);
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    elements.identifyPanel.hidden = mode !== 'identify';
    elements.findPanel.hidden = mode !== 'find';
    elements.explorePanel.hidden = mode !== 'explore';

    if (isHub) {
      challenges.render(mode);
      return;
    }

    if (isChallenge) {
      elements.modeKicker.textContent = t("Country challenge");
      elements.panelTitle.textContent = t("Find the country");
      elements.panelDescription.textContent = t("Choose the correct location. No hints during a challenge.");
      return;
    }

    if (mode === 'identify') {
      elements.modeKicker.textContent = t("Identify mode");
      elements.panelTitle.textContent = t("Choose a country");
      elements.panelDescription.textContent = t("Click a country or tiny-country marker, then type its name.");
      continueIdentify();
      return;
    }

    if (mode === 'find') {
      elements.modeKicker.textContent = t("Find mode");
      elements.panelTitle.textContent = t("Locate the target");
      elements.panelDescription.textContent = state.activeContinent === 'all'
        ? t("Read the country name, then select its location on the map.")
        : t("Targets are currently limited to {0}.", t(state.activeContinent));
      chooseNextTarget();
      return;
    }

    elements.modeKicker.textContent = t("Explore mode");
    elements.panelTitle.textContent = t("Learn freely");
    elements.panelDescription.textContent = t("Click or search to reveal the capital, area, and region.");
  }

  function setColorMode(mode, { save = true } = {}) {
    state.colorMode = mode;
    const usesContinentColors = mode === 'continent';
    elements.mapViewport.classList.toggle('palette-continent', usesContinentColors);
    elements.mapViewport.classList.toggle('palette-classic', !usesContinentColors);
    elements.colorModeButton.textContent = usesContinentColors ? t("Continent colors") : t("Classic map");
    elements.colorModeButton.setAttribute('aria-pressed', String(usesContinentColors));
    if (save) savePreferences();
  }

  function toggleColorMode() {
    setColorMode(state.colorMode === 'continent' ? 'classic' : 'continent');
  }

  function setContinentFilter(continent, { save = true, refreshTarget = true } = {}) {
    state.activeContinent = continent;

    elements.legendButtons.forEach((button) => {
      const isActive = button.dataset.continent === continent;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    featureRecords.forEach(({ hitArea, visualElement, country }) => {
      const filteredOut = continent !== 'all' && country.continent !== continent;
      hitArea.classList.toggle('is-filtered-out', filteredOut);
    });

    if (state.mode === 'find') {
      elements.panelDescription.textContent = continent === 'all'
        ? t("Read the country name, then select its location on the map.")
        : t("Targets are currently limited to {0}.", t(continent));
      if (refreshTarget) chooseNextTarget();
    }

    if (save) savePreferences();
  }

  function applyTransform() {
    const { x, y, scale } = state.transform;
    elements.mapLayer.setAttribute('transform', `translate(${x} ${y}) scale(${scale})`);

    elements.mapLayer.querySelectorAll('.micro-group').forEach((group) => {
      const dot = group.querySelector('.micro-country');
      const centerX = Number(dot?.getAttribute('cx'));
      const centerY = Number(dot?.getAttribute('cy'));
      if (!Number.isFinite(centerX) || !Number.isFinite(centerY)) return;

      group.setAttribute(
        'transform',
        `translate(${centerX} ${centerY}) scale(${1 / scale}) translate(${-centerX} ${-centerY})`,
      );
    });
  }

  function zoomAt(factor, centerX = mapData.width / 2, centerY = mapData.height / 2) {
    const previousScale = state.transform.scale;
    const nextScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, previousScale * factor));
    if (nextScale === previousScale) return;

    const mapX = (centerX - state.transform.x) / previousScale;
    const mapY = (centerY - state.transform.y) / previousScale;
    state.transform.x = centerX - mapX * nextScale;
    state.transform.y = centerY - mapY * nextScale;
    state.transform.scale = nextScale;
    applyTransform();
  }

  function eventToViewBox(event) {
    const rect = elements.mapSvg.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * mapData.width,
      y: ((event.clientY - rect.top) / rect.height) * mapData.height,
    };
  }

  function resetView() {
    state.transform = { scale: 1, x: 0, y: 0 };
    applyTransform();
  }

  function focusFeature(name) {
    const hitArea = featureRecords.get(name)?.hitArea;
    if (!hitArea) return;

    const box = hitArea.getBBox();
    const targetScale = Math.min(
      MAX_SCALE,
      Math.max(2.5, Math.min(500 / Math.max(box.width, 15), 360 / Math.max(box.height, 15))),
    );
    const centerX = box.x + box.width / 2;
    const centerY = box.y + box.height / 2;
    state.transform.scale = targetScale;
    state.transform.x = mapData.width / 2 - centerX * targetScale;
    state.transform.y = mapData.height / 2 - centerY * targetScale;
    applyTransform();
  }

  function onWheel(event) {
    event.preventDefault();
    const point = eventToViewBox(event);
    zoomAt(event.deltaY < 0 ? 1.18 : 0.84, point.x, point.y);
  }

  function onPointerDown(event) {
    if (event.button !== 0) return;
    state.pointer = {
      active: true,
      captured: false,
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: state.transform.x,
      originY: state.transform.y,
      moved: false,
    };
  }

  function onPointerMove(event) {
    if (!state.pointer.active || event.pointerId !== state.pointer.id) return;
    const rect = elements.mapSvg.getBoundingClientRect();
    const dx = ((event.clientX - state.pointer.startX) / rect.width) * mapData.width;
    const dy = ((event.clientY - state.pointer.startY) / rect.height) * mapData.height;

    if (!state.pointer.moved && Math.hypot(dx, dy) > 3) {
      state.pointer.moved = true;
      state.pointer.captured = true;
      elements.mapSvg.setPointerCapture(event.pointerId);
      elements.mapSvg.classList.add('is-dragging');
    }

    if (!state.pointer.moved) return;
    event.preventDefault();
    state.transform.x = state.pointer.originX + dx;
    state.transform.y = state.pointer.originY + dy;
    applyTransform();
  }

  function onPointerUp(event) {
    if (!state.pointer.active || event.pointerId !== state.pointer.id) return;

    if (state.pointer.captured && elements.mapSvg.hasPointerCapture(event.pointerId)) {
      elements.mapSvg.releasePointerCapture(event.pointerId);
    }

    state.pointer.active = false;
    state.pointer.captured = false;
    elements.mapSvg.classList.remove('is-dragging');
    window.setTimeout(() => {
      state.pointer.moved = false;
    }, 0);
  }

  function onKeyboard(event) {
    if (event.target instanceof HTMLInputElement) return;
    if (event.key === '+' || event.key === '=') {
      event.preventDefault();
      zoomAt(1.25);
    } else if (event.key === '-') {
      event.preventDefault();
      zoomAt(0.8);
    } else if (event.key === '0') {
      event.preventDefault();
      resetView();
    }
  }

  function bindEvents() {
    elements.modeButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const mode = button.dataset.mode;
        if (state.mode === 'challenge') {
          if (mode === 'challenges') return;
          if (!challenges.leave()) return;
        }
        setMode(mode);
      });
    });

    elements.legendButtons.forEach((button) => {
      button.addEventListener('click', () => setContinentFilter(button.dataset.continent));
    });

    elements.answerForm.addEventListener('submit', submitIdentifyAnswer);
    elements.continueButton.addEventListener('click', continueIdentify);
    elements.hintButton.addEventListener('click', showHint);
    elements.skipButton.addEventListener('click', revealFindAnswer);
    elements.nextTargetButton.addEventListener('click', chooseNextTarget);
    elements.searchButton.addEventListener('click', searchCountry);
    elements.countrySearch.addEventListener('input', () => elements.countrySearch.setCustomValidity(''));
    elements.countrySearch.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        searchCountry();
      }
    });

    elements.colorModeButton.addEventListener('click', toggleColorMode);
    elements.zoomInButton.addEventListener('click', () => zoomAt(1.25));
    elements.zoomOutButton.addEventListener('click', () => zoomAt(0.8));
    elements.resetViewButton.addEventListener('click', resetView);
    elements.resetProgressButton.addEventListener('click', resetProgress);

    elements.mapSvg.addEventListener('wheel', onWheel, { passive: false });
    elements.mapSvg.addEventListener('dblclick', (event) => {
      event.preventDefault();
      const point = eventToViewBox(event);
      zoomAt(1.65, point.x, point.y);
    });
    elements.mapSvg.addEventListener('pointerdown', onPointerDown);
    elements.mapSvg.addEventListener('pointermove', onPointerMove);
    elements.mapSvg.addEventListener('pointerup', onPointerUp);
    elements.mapSvg.addEventListener('pointercancel', onPointerUp);
    document.addEventListener('keydown', onKeyboard);
  }

  function initialize() {
    translateTree(document.documentElement);
    const languageButton = document.querySelector('#languageButton');
    languageButton.textContent = language === 'az' ? 'EN' : 'AZ';
    languageButton.setAttribute('aria-label', t(language === 'az' ? 'Change language to English' : 'Change language to Azerbaijani'));
    languageButton.addEventListener('click', () => switchLanguage(state.mode));
    renderMap();
    loadProgress();
    loadPreferences();
    challenges = window.AlpsChallenges.create({
      names: mapData.quizCountryNames,
      continent: (name) => metadataByName.get(name)?.continent,
      enter() {
        setMode('challenge');
        setContinentFilter('all', { save: false });
        resetView();
      },
      exit() {
        // Restore the saved practice filter, not a challenge's global map.
        setContinentFilter(challenges.previousContinent, { save: false, refreshTarget: false });
        setMode('challenges');
      },
      currentContinent: () => state.activeContinent,
      restoreContinent: (continent) => setContinentFilter(continent, { save: false, refreshTarget: false }),
      clear() { clearTemporaryClasses(); hideCountryFacts(); },
      mark(name, kind) { getVisualFeature(name)?.classList.add(kind); },
      facts: showCountryFacts,
      practiceStats: () => ({ correct: state.correct, attempts: state.attempts, bestStreak: state.bestStreak }),
    });
    updateScoreboard();
    bindEvents();
    setColorMode(state.colorMode, { save: false });
    setContinentFilter(state.activeContinent, { save: false, refreshTarget: false });
    setMode(returnMode());
    applyTransform();
  }

  initialize();
})();
