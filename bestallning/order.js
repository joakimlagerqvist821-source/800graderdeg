import {db, setChecked, requireStaff, loginNotice} from '../prep-sync.js';
const el = id => document.getElementById(id);
const form = el('order-form');
const fields = form.elements;
const date = new URLSearchParams(location.search).get('date');
const key = value => value.trim().toLocaleLowerCase('sv-SE');
const compare = (a,b) => a.localeCompare(b,'sv');
const recipes = new Map([
  ['nduja honung',['Honung','Röd chili','Nduja']],
  ['pesto',['Basilika','Parmesan','Olivolja','Vitlök','Citron','Salt']],
  ['mornay på svensk cheddar',['Mjölk','Smör','Mjöl (Tipo 0)','Cheddar','Pickle juice','Salt']],
  ['fior',['Fior di latte']], ['tomatsås',['Tomatburkar']]
]);
let catalog = new Map(), aliases = new Map(), lines = [], suggestions = [], editing = null, busy = false;
function catalogProduct(name) {
  return aliases.get(key(name)) || catalog.get(key(name));
}
function findOrder(name) {
  const item = catalogProduct(name);
  return lines.find(line => line.product_key === key(name))
    || lines.find(line => item && (line.product_key === item.product_key
      || (item.aliases || []).some(alias => key(alias) === line.product_key)));
}
const packageNote = document.createElement('p');
packageNote.className = 'small';
packageNote.setAttribute('aria-live','polite');
fields.product.closest('label').after(packageNote);
function button(label, action) {
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = label; b.onclick = action; return b;
}
let frequency = new Map(), history = [];
const productKey = name => catalogProduct(name)?.product_key || key(name);
const productCompare = (a,b) => (frequency.get(productKey(b)) || 0) - (frequency.get(productKey(a)) || 0) || compare(a,b);
const frequent = document.createElement('div');
frequent.className = 'suggestions';
frequent.setAttribute('aria-label','Vanligaste varorna');
form.before(frequent);
function options(id, values) {
  el(id).replaceChildren(...Array.from(new Set(values)).sort(id === 'products' ? productCompare : compare).map(value => new Option(value,value)));
}
const staples = ['Mjöl (Tipo 0)','Mjöl Tipo 1','Enkorn','Flingsalt','Olivolja','Glutenfri deg'];
const checkId = name => 'order-stock:' + key(name);
let stockChecks = new Set();
function showStep(stock, focus = false) {
  el('stock-step').hidden = !stock;
  el('prep-step').hidden = stock;
  el('step-label').textContent=stock?'Steg 2 av 3 · Kontrollera basvaror':'Steg 1 av 3 · Orderlista från preppen';el('remaining').hidden=!stock;el('next').hidden = stock;
  el('finish').hidden = !stock;
  if (focus) el(stock ? 'stock-heading' : 'prep-heading').focus();
}
function navigateStep(stock) {
  location.hash = stock ? 'basvaror' : 'orderlista';
}
el('next').onclick = () => navigateStep(true);
el('prev').onclick = () => navigateStep(false);
window.addEventListener('hashchange', () => showStep(location.hash === '#basvaror', true));
showStep(location.hash === '#basvaror');
function renderStock() {
  const box = el('stock');
  box.replaceChildren();
  let remaining = 0;
  for (const product of staples) {
    const row = document.createElement('div');
    const label = document.createElement('strong');
    label.textContent = product;
    row.append(label);
    const ordered = findOrder(product);
    const enough = stockChecks.has(checkId(product));
    if (ordered) {
      row.append(button('På listan · ' + ordered.quantity + ' ' + ordered.unit, () => openProduct(product)));
    } else {
      if (!enough) remaining++;
      const toggle = button(enough ? 'Finns hemma ✓' : 'Finns hemma', () => mutate(() => setChecked(date,checkId(product),!enough)));
      toggle.setAttribute('aria-pressed',String(enough));
      row.append(toggle,button('Beställ',() => openProduct(product)));
    }
    box.append(row);
  }
  el('remaining').textContent=remaining+' basvaror kvar att kontrollera';
  el('stock-count').textContent = remaining ? remaining + ' av ' + staples.length + ' basvaror kvar att kontrollera.' : 'Alla basvaror är kontrollerade.';
}
function render() {
  renderStock();
  const grouped = groupLines(lines);
  const rows = el('rows'); rows.replaceChildren();
  if (!lines.length) rows.textContent = 'Inga varor tillagda ännu.';
  for (const supplier of [...grouped.keys()].sort(compare)) {
    const items = grouped.get(supplier);
    const heading = document.createElement('h3'); heading.textContent = items[0].supplier;
    const ul = document.createElement('ul');
    for (const row of items.sort((a,b) => compare(a.product,b.product))) {
      const li = document.createElement('li');
      const name = document.createElement('span');
      name.textContent = row.product + ' · ' + Number(row.quantity).toLocaleString('sv-SE',{maximumFractionDigits:6}) + ' ' + row.unit;
      li.append(name,button('Ändra',() => openProduct(row.product)),button('Ta bort',() => remove(row))); ul.append(li);
    }
    rows.append(heading,ul);
  }
  const available = suggestions.filter(name => !findOrder(name)).sort(productCompare);
  const common = [...catalog.values()].filter(item => !aliases.has(item.product_key) && frequency.has(item.product_key)).sort((a,b) => productCompare(a.product,b.product)).slice(0,6);
  frequent.replaceChildren(...common.map(item => button((item.aliases?.[0] || item.product), () => openProduct(item.product))));
  frequent.hidden = !common.length;
  el('suggestions').replaceChildren(...available.map(name => button(name,() => openProduct(name))));
  if (!available.length) el('suggestions').textContent = 'Inga fler förslag. Du kan lägga till andra varor nedan.';
  options('products',[...catalog.values()].filter(item => !aliases.has(item.product_key)).map(item => item.product).concat(suggestions.map(name => catalogProduct(name)?.product || name)));
  options('suppliers',[...catalog.values(),...lines].map(item => item.supplier));
}
function groupLines(items) {
  const groups = new Map();
  for (const item of items) {
    const id = key(item.supplier);
    if (!groups.has(id)) groups.set(id,[]);
    groups.get(id).push(item);
  }
  return groups;
}
async function refresh() {
  const [products,order,checks] = await Promise.all([
    db.from('order_products').select('product_key,product,supplier,unit,supplier_product_id,package_description,aliases'),
    db.from('order_lines').select('*').eq('prep_date',date),
    db.from('prep_checks').select('task_id').eq('prep_date',date).in('task_id',staples.map(checkId)).eq('completed',true)
  ]);
  if (products.error || order.error || checks.error) throw products.error || order.error || checks.error;
  stockChecks = new Set(checks.data.map(row => row.task_id));
  catalog = new Map(products.data.map(item => [item.product_key,item]));
  aliases = new Map();
  for (const item of products.data) for (const alias of item.aliases || []) aliases.set(key(alias),item);
  frequency = new Map();
  const seen = new Set();
  for (const row of history) {
    const id = productKey(row.product_key), occurrence = row.prep_date + ':' + id;
    if (seen.has(occurrence)) continue;
    seen.add(occurrence);
    frequency.set(id,(frequency.get(id) || 0) + 1);
  }
  lines = order.data; render();
}
function supplierHint() {
  const item = catalog.get(key(fields.product.value));
  packageNote.textContent = item?.package_description || '';
  el('default-note').textContent = item ? 'Ändringar gäller denna beställning. Kryssa i rutan för att använda dem nästa gång.' : 'För en ny vara sparas enhet och leverantör som standard.';
  el('default-label').hidden = !item;
  el('default-label').style.display = item ? '' : 'none';
}
function showChoices(compact) {
  el('choice-fields').hidden = compact;
  el('order-choice').hidden = !compact;
  el('choice-summary').textContent = fields.unit.value + ' · ' + fields.supplier.value;
}
el('edit-choice').onclick = () => {
  showChoices(false);
  fields.unit.focus();
};
function reset() {
  showChoices(false);
  editing = null; form.reset(); fields.product.readOnly = false;
  el('editor-title').textContent = 'Lägg till vara'; supplierHint();
}
function openProduct(name,focus=true) {
  if (busy) return;
  const item = catalogProduct(name);
  const row = findOrder(name);
  editing = row || null;
  fields.product.value = row?.product || item?.product || name;
  fields.product.readOnly = !!row;
  fields.qty.value = row?.quantity ?? ''; fields.unit.value = row?.unit || item?.unit || '';
  fields.supplier.value = row?.supplier || item?.supplier || '';
  fields.remember.checked = false; supplierHint();
  showChoices(Boolean(fields.unit.value && fields.supplier.value));
  el('editor-title').textContent = row ? 'Ändra vara' : 'Lägg till vara';
  if (focus) fields.qty.focus();
}
fields.product.onchange = () => openProduct(fields.product.value.trim(),false);
el('cancel').onclick = () => { if (!busy) reset(); };
async function mutate(action) {
  if (busy) return;
  busy = true; el('workspace').inert = true;
  let saved = false;
  try {
    await action(); saved = true; await refresh(); reset(); el('message').textContent = 'Varan är sparad.'; return true;
  } catch (error) {
    if (error.message?.includes('ORDER_CONFLICT')) {
      await refresh(); reset(); el('message').textContent = 'En kollega har ändrat varan. Den senaste listan visas. Öppna varan igen.';
    } else el('message').textContent = saved ? 'Sparat. Ladda om sidan för att se den aktuella listan.' : 'Kunde inte bekräfta ändringen. Kontrollera anslutningen och försök igen.';
  } finally { busy = false; el('workspace').inert = false; }
}
let finishing = false;
el('finish').onclick = async () => {
  if (busy) return;
  if (Array.from(form.querySelectorAll('input:not([type=checkbox])')).some(input => input.value.trim())) {
    finishing = true;
    form.requestSubmit();
    finishing = false;
    return;
  }
  await finishOrder();
};
async function finishOrder() {
  busy = true;
  el('workspace').inert = true;
  try {
    await refresh();
    const unchecked = staples.filter(product => !stockChecks.has(checkId(product)) && !findOrder(product));
    if (unchecked.length && !confirm(unchecked.length + ' av ' + staples.length + ' basvaror är inte kontrollerade.\n\n' + unchecked.join(', ') + '\n\nVill du spara beställningen ändå?')) return;
    const {error} = await db.rpc('save_order_summary',{p_date:date});
    if (error) throw error;
    location.assign('sparad.html?date=' + encodeURIComponent(date));
  } catch {
    el('message').textContent = 'Kunde inte spara beställningslistan. Försök igen.';
    el('message').scrollIntoView();
  } finally { busy = false; el('workspace').inert = false; }
}
form.onsubmit = async event => {
  const closeAfterSave = finishing;
  event.preventDefault();
  const product = fields.product.value.trim(), unit = fields.unit.value.trim(), supplier = fields.supplier.value.trim();
  if (!product || !unit || !supplier) { el('message').textContent = 'Fyll i vara, enhet och leverantör.'; return; }
  const success = await mutate(async () => {
    const {error} = await db.rpc('save_order_line',{p_date:date,p_product:product,p_quantity:Number(fields.qty.value),p_unit:unit,p_supplier:supplier,p_default:fields.remember.checked,p_revision:editing?.revision || null});
    if (error) throw error;
  });
  if (success && closeAfterSave) await finishOrder();
};
function remove(row) {
  if (busy || !confirm('Ta bort ' + row.product + ' från beställningslistan?')) return;
  mutate(async () => {
    const {data,error} = await db.from('order_lines').delete().eq('prep_date',date).eq('product_key',row.product_key).eq('revision',row.revision).select('product_key');
    if (error) throw error;
    if (!data.length) throw Error('ORDER_CONFLICT');
  });
}
async function boot() {
  try {
    await requireStaff();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '')) { el('message').textContent='Öppna beställningslistan från en publicerad prepplista.'; return; }
    el('back').href = '../dagens-prepp/?date=' + date; el('date').textContent = date;
    const {data,error} = await db.from('prep_lists').select('content').eq('prep_date',date).maybeSingle();
    if (error) throw error;
    if (!data?.content?.published) { el('message').textContent='Ingen publicerad prepplista för detta datum.'; return; }
    const prep = data.content, names = [...(prep.selectedIngredients || [])];
    for (const task of prep.tasks || []) {
      const prepName = key(task.text || '').replace(/^(gör|bered|förbered|mixa)\s+/, '').split(/\s+[–-]\s+/)[0];
      if (prepName === 'mornay') names.push('Mornay på svensk cheddar');
      else if (recipes.has(prepName)) names.push(prepName);
      if (task.id === 'tomatsas') names.push('Tomatsås');
      if (task.id?.startsWith('ingredient-')) names.push(task.id.slice(11));
    }
    suggestions = [...new Set(names.flatMap(name => recipes.get(key(name)) || [name]))].sort(compare);
    // Count order occasions, not quantities: kilos and pieces are not comparable.
    const usage = await db.from('order_lines').select('product_key,prep_date').lt('prep_date',date).order('prep_date',{ascending:false}).order('product_key').limit(1000);
    history = usage.error ? [] : usage.data;
    await refresh(); reset(); el('workspace').hidden = false; el('message').textContent = '';
  } catch (error) { el('message').textContent = loginNotice(error); }
}
boot();
