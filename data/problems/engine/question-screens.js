// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
const activeScreens = new WeakMap();
const controls = 'input[name]:not([type="hidden"]), select[name], textarea[name]';
const verification = '#problem-verification, #issue-verification';
const primaryForms = `#problem-intake, #problem-followup, ${verification}, .safety-review-form`;
const questionForms = `${primaryForms}, #water-test[data-guided-mode]:not([data-guided-mode=""]):not([data-single-sample]),
  #device-observations[data-heater-observations], #device-observations[data-cleaner-observations], #salt-observations, #phosphate-prevention, #incident-contact, #flood-start, #flood-check, #flood-finish,
  #problem-product, #sewage-prerequisite, #event-use-saved, #chlorine-use-saved, #chlorine-wait, #green-metal-result`;
const keyFor = form => [form.id, form.dataset.problem, form.dataset.new, form.dataset.question,
  form.dataset.issue, form.dataset.hold, form.dataset.case, form.dataset.guidedCase, form.dataset.guidedMode].join('/');
const submitButton = form => form.querySelector('button[type="submit"]');
const show = (node, visible) => node.toggleAttribute('data-question-off', !visible);

export function focusCurrentQuestion(form) {
  if (!form) return false;
  const visiblePrompt = [...form.querySelectorAll('legend, label:has(input:not([type="hidden"], [type="radio"], [type="checkbox"]), select, textarea), .search-answer > label')].find(node =>
    !node.closest('[hidden], [data-question-off]') && !node.closest('details:not([open])'));
  const heading = visiblePrompt ?? form.querySelector('h2:not([data-question-off])');
  if (!heading) return false;
  heading.tabIndex = -1;
  heading.focus({preventScroll:true});
  heading.scrollIntoView({block:'start'});
  return true;
}

function unitsFor(form) {
  const units = new Map();
  for (const field of form.querySelectorAll(controls)) {
    const key = field.name;
    const fieldset = field.closest('fieldset');
    const group = fieldset?.matches('[data-question-key]') ||
      (field.type === 'radio' && fieldset && [...fieldset.querySelectorAll(controls)].every(other => other.name === key));
    const node = field.closest('[data-heater-category], [data-salt-alert-category]') ?? (group ? fieldset : field.closest('.search-answer, [data-salt-source]') ?? field.closest('label') ?? field);
    const unit = units.get(key) ?? {key, nodes: new Set(), fields: []};
    unit.nodes.add(node);
    unit.fields.push(field);
    units.set(key, unit);
  }
  for (const node of form.querySelectorAll('[data-wildlife-field]')) {
    const key = node.dataset.wildlifeField;
    units.delete(key+'Text');
    units.set(key, {key, nodes: new Set([node]), fields: [node.querySelector('[role="combobox"]')]});
  }
  const ordered = [...units.values()];
  if (form.matches(verification) && units.has('outcome') && !units.has('aboveClear')) {
    return [units.get('outcome'), ...ordered.filter(unit => unit.key !== 'outcome')];
  }
  return ordered;
}

export function questionScreenDrafts(root) {
  const drafts = new Map();
  for (const form of root.querySelectorAll(questionForms)) {
    const screen = activeScreens.get(form);
    if (!screen) continue;
    const data = new FormData(form);
    const names = new Set([...form.querySelectorAll(controls)].map(field => field.name));
    for (const field of form.querySelectorAll('[data-search-id]')) names.add(field.name);
    const values = Object.fromEntries([...names].map(name => [name, data.getAll(name)]));
    drafts.set(keyFor(form), {values, question: screen.current(), active: !form.hasAttribute('data-question-off')});
  }
  return drafts;
}

function restoreAnswers(form, draft) {
  if (!draft) return;
  for (const field of form.querySelectorAll(controls+', [data-search-id]')) {
    const values = draft.values[field.name];
    if (!values) continue;
    if (field.type === 'radio' || field.type === 'checkbox') field.checked = values.includes(field.value);
    else if (values.length) field.value = values[0];
  }
}

function mount(form, units, lang, draft) {
  const say = (en, es) => lang === 'en' ? en : es;
  const doc = form.ownerDocument;
  const make = (tag, className, text) => Object.assign(doc.createElement(tag), {className, textContent: text});
  const progress = make('p', 'question-screen-progress', '');
  progress.setAttribute('aria-live', 'polite');
  const navigation = make('div', 'button-group question-screen-nav', '');
  const previous = make('button', 'button secondary', say('Previous question', 'Pregunta anterior'));
  const next = make('button', 'button primary', say('Continue', 'Continuar'));
  previous.type = next.type = 'button';
  const save = submitButton(form);
  const error = form.querySelector('.form-error');
  const panels = [...form.querySelectorAll(':scope > section')].map(panel =>
    [panel, units.filter(unit => [...unit.nodes].some(node => panel.contains(node)))])
    .filter(([, inside]) => inside.length);
  const actions = save.parentElement.matches('.button-group') ? save.parentElement : null;
  const outerPrevious = [...form.querySelectorAll('[data-action="problem-back"]')];
  const timeButtons = [...form.querySelectorAll('[data-action="contact-now"]')];
  const diagnosisTitles = [...form.querySelectorAll('[data-diagnosis-section]')];
  form.classList.add('question-screen-form');
  form.prepend(progress);
  form.append(navigation);
  if (error) navigation.before(error);
  navigation.append(previous, next, save, ...(actions ? [...actions.children].filter(child => child !== save) : []));
  actions?.remove();
  let current = draft?.question;

  function available() {
    if (form.matches(verification) && !units.some(unit => unit.key === 'aboveClear')
        && form.querySelector('[name="outcome"]:checked')?.value !== 'resolved') {
      return units.filter(unit => unit.key === 'outcome');
    }
    return units.filter(unit => [...unit.nodes].some(node => !node.closest('[hidden]')));
  }

  function update(focus = false) {
    const steps = available();
    const index = Math.max(0, steps.findIndex(unit => unit.key === current));
    const unit = steps[index];
    current = unit?.key;
    units.forEach(item => item.nodes.forEach(node => show(node, item === unit)));
    panels.forEach(([panel, inside]) => show(panel, inside.includes(unit)));
    diagnosisTitles.forEach(title=>show(title,title.dataset.diagnosisSection===(current==='clue'?'clue':'shared')));
    timeButtons.forEach(button => show(button, button.dataset.value === current));
    show(previous, index > 0);
    outerPrevious.forEach(button=>show(button,index===0));
    show(next, index < steps.length - 1);
    show(save, index === steps.length - 1);
    show(progress, steps.length > 1);
    progress.textContent = say(`Question ${index + 1} of ${steps.length}`, `Pregunta ${index + 1} de ${steps.length}`);
    if (focus && unit && form.matches('#problem-intake, #problem-followup')) {
      focusCurrentQuestion(form);
    } else if (focus && unit) {
      const node = [...unit.nodes][0];
      const heading = node.querySelector('legend, [role=combobox]') ?? node;
      if(heading.getAttribute('role')!=='combobox')heading.tabIndex = -1;
      heading.focus({preventScroll: true});
      heading.scrollIntoView({block: 'nearest'});
    }
  }

  function clearError() {
    if (error) error.hidden = true;
    form.querySelectorAll('[aria-invalid]').forEach(field => field.removeAttribute('aria-invalid'));
  }

  function advance() {
    const steps = available();
    const index = steps.findIndex(unit => unit.key === current);
    const unit = steps[index];
    if (!unit) return;
    const first = unit.fields[0];
    const choice = ![...unit.nodes].some(node=>node.matches('[data-heater-category], [data-salt-alert-category]'))&&(first.type === 'radio' ||
      (first.type === 'checkbox' && [...unit.nodes].some(node => node.matches('[data-question-key]'))));
    const invalid = unit.fields.find(field => field.required && !field.validity.valid);
    if (invalid || (choice && !unit.fields.some(field => field.checked))) {
      if (error) {
        error.textContent = invalid?.name === 'testId'
          ? say('Save a fresh water test, then select it here.', 'Guarda un análisis reciente del agua y selecciónalo aquí.')
          : say('Choose an answer to continue.', 'Elige una respuesta para continuar.');
        error.hidden = false;
      }
      (invalid ?? first).focus();
      return;
    }
    if (index < steps.length - 1) {
      clearError();
      current = steps[index + 1].key;
      update(true);
    }
  }

  previous.addEventListener('click', () => {
    const steps = available();
    current = steps[steps.findIndex(unit => unit.key === current) - 1]?.key;
    clearError();
    update(true);
  });
  next.addEventListener('click', advance);
  form.addEventListener('submit', event => {
    if (available().at(-1)?.key === current) return;
    event.preventDefault();
    event.stopPropagation();
    advance();
  });
  form.addEventListener('change', () => queueMicrotask(update));
  activeScreens.set(form, {
    current: () => current,
    refresh: update,
    reveal(field) {
      const unit = available().find(item => item.key === field || item.fields.some(input => input.id === field));
      if (!unit) return;
      current = unit.key;
      update();
    },
  });
  update();
}

export function refreshQuestionScreen(form) {
  activeScreens.get(form)?.refresh?.();
}

export function revealQuestionScreen(form, field) {
  activeScreens.get(form)?.reveal?.(field);
}

export function wireQuestionScreens(root, lang, drafts) {
  const forms = [...root.querySelectorAll(questionForms)].filter(submitButton);
  const screens = forms.map(form => ({form, units: unitsFor(form), draft: drafts?.get(keyFor(form))}))
    .filter(({units}) => units.length);
  const primary = (screens.find(({form}) => form.matches(primaryForms))
    ?? screens.find(({form}) => !form.closest('details')) ?? screens[0])?.form;
  const launchers = new Map();

  function activate(active) {
    for (const {form} of screens) {
      show(form, form === active);
      if (launchers.has(form)) show(launchers.get(form), form !== active);
    }
  }

  for (const {form, units, draft} of screens) {
    restoreAnswers(form, draft);
    if (units.length > 1) mount(form, units, lang, draft);
    if (!activeScreens.has(form)) activeScreens.set(form, {current: () => units[0].key});
    if (screens.length === 1) continue;
    const details = form.closest('details');
    if (details && details.querySelectorAll('form').length === 1) {
      if (draft?.active) details.open = true;
      details.addEventListener('toggle', () => {
        if (details.open) activate(form);
        else if (!form.hasAttribute('data-question-off')) activate(primary);
      });
      continue;
    }
    const button = form.ownerDocument.createElement('button');
    button.type = 'button';
    button.className = 'button secondary question-screen-launch';
    button.textContent = form.querySelector('h2,h3,h4')?.textContent.trim() || submitButton(form).textContent.trim();
    button.addEventListener('click', () => {
      activate(form);
      const prompt = form.querySelector('legend:not([data-question-off] *), label:not([data-question-off], [data-question-off] *)');
      if (prompt) {
        prompt.tabIndex = -1;
        prompt.focus();
      }
    });
    form.before(button);
    launchers.set(form, button);
  }
  if (screens.length > 1) activate(screens.find(({draft}) => draft?.active)?.form ?? primary);
}
