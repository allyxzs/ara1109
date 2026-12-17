// pagina.ts — trilingual meal-calendar page (EN default, PT, ES).
// Sage green / dark cream. Every UI string comes from DICIONARIOS; all
// three languages share the exact same key set (tests/i18n.test.ts).
// Preference saved in localStorage; English default with no saved choice.

export const DICIONARIOS = {
  "en": {
    "title": "Mindful Eating Plan",
    "subtitle": "One small step a week toward calmer, more attentive meals — a gradual habit plan, never a prescribed diet.",
    "pill": "Meal calendar · local only",
    "staircase": "Weekly steps",
    "staircaseHint": "Each week adds one small habit and keeps the previous ones. Tap a step to see that week's meal calendar.",
    "calendar": "Meal calendar",
    "week": "Week",
    "newStep": "new this week",
    "practices": "practices",
    "perWeek": "×/week",
    "minutesWeek": "min/week",
    "reflect": "Reflect",
    "baseline": "Baseline habit coverage",
    "projected": "Projected coverage",
    "totalPractices": "Total practices",
    "activeSteps": "Active steps at the end",
    "coverageNote": "A routine index from the habits you report — not a health score.",
    "buildTitle": "Build your own gradual plan",
    "buildHint": "Tell how your meals look today; nothing leaves this machine. No calories, no weight targets, no diagnosis.",
    "fName": "Name",
    "fWeeks": "Weeks (1–12)",
    "fGoal": "Gentle goal",
    "fMeals": "Meals per day",
    "fMinutes": "Minutes available per day",
    "fFocus": "Focus areas (optional)",
    "habitsTitle": "Today, in a typical week…",
    "build": "Build my plan",
    "loadDemo": "Reload demo plan",
    "loading": "Loading demo plan…",
    "error": "Could not build the plan. Check the values and try again.",
    "notes": "Gentle notes",
    "free": "free",
    "limits": "Honest limits: this is a habit plan only. It does not diagnose, prescribe a diet, or set calorie or weight targets, and it does not replace a health professional or a registered dietitian. If eating feels difficult or distressing, please talk to a qualified professional.",
    "footer": "ARA 1109 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
    "goal_calmer-meals": "Calmer meals",
    "goal_more-variety": "More variety on the plate",
    "goal_regular-rhythm": "A more regular rhythm",
    "goal_home-kitchen": "More home kitchen",
    "goal_gentle-start": "A gentle start",
    "cat_variety": "Variety",
    "cat_attention": "Attention",
    "cat_rhythm": "Rhythm",
    "cat_kitchen": "Kitchen",
    "cat_hydration": "Hydration",
    "habit_screenFreeMealsPerWeek": "Screen-free meals / week",
    "habit_vegetableMealsPerWeek": "Meals with a vegetable / week",
    "habit_slowMealsPerWeek": "Slow, unhurried meals / week",
    "habit_homeCookedMealsPerWeek": "Home-cooked meals / week",
    "habit_regularMealTimesPerWeek": "Meals at a regular time / week",
    "day_mon": "Mon",
    "day_tue": "Tue",
    "day_wed": "Wed",
    "day_thu": "Thu",
    "day_fri": "Fri",
    "day_sat": "Sat",
    "day_sun": "Sun",
    "meal_breakfast": "Breakfast",
    "meal_morning-snack": "Morning snack",
    "meal_lunch": "Lunch",
    "meal_snack": "Snack",
    "meal_dinner": "Dinner",
    "ref_which-meal-felt-calmest": "Which meal felt calmest this week?",
    "ref_what-made-it-easy": "What made the new step easy?",
    "ref_what-got-in-the-way": "What got in the way — without judging?",
    "ref_one-flavour-you-noticed": "One flavour or texture you noticed?",
    "ref_keep-or-adjust": "Keep this step as is, or adjust it smaller?",
    "ref_who-could-join": "Who could join you for a meal next week?",
    "note_already-strong-routine": "Your routine already looks strong — treat the plan as fine-tuning.",
    "note_short-on-time": "Short on time: targets stay small on purpose.",
    "note_long-plan-review": "Long plan: pause halfway to review before continuing.",
    "note_screens-at-table": "Screens at the table are common — start with just one meal.",
    "note_one-step-at-a-time": "One step at a time; missing a day is part of the plan, not a failure.",
    "step_add-vegetable": "Add one vegetable to a meal",
    "stepd_add-vegetable": "Any vegetable you like, in a portion that feels easy.",
    "step_screen-free": "One screen-free meal",
    "stepd_screen-free": "Phone in another room; just the plate and the pause.",
    "step_slow-chewing": "Fork down between bites",
    "stepd_slow-chewing": "Put the fork down, chew slowly, pick it up again.",
    "step_sit-down": "Sit down to eat",
    "stepd_sit-down": "Plate on the table, chair, no eating on the move.",
    "step_first-bites": "Notice the first three bites",
    "stepd_first-bites": "Flavour, temperature and texture of the first bites.",
    "step_hunger-check": "Hunger check before and after",
    "stepd_hunger-check": "Rate hunger 1–10 before and after; just observe.",
    "step_regular-anchor": "One anchor meal at a regular time",
    "stepd_regular-anchor": "Pick one meal and keep its time steady this week.",
    "step_cook-simple": "Cook one simple meal at home",
    "stepd_cook-simple": "Something simple you already know how to make.",
    "step_colorful-plate": "Add a colour to the plate",
    "stepd_colorful-plate": "One extra colour — a herb, a fruit, a vegetable.",
    "step_fruit-add": "Add a fruit to the day",
    "stepd_fruit-add": "With a meal or as a snack, whichever is easier.",
    "step_water-with-meal": "A glass of water with the meal",
    "stepd_water-with-meal": "Put the glass on the table before you start.",
    "step_plan-two-meals": "Plan two meals for the week",
    "stepd_plan-two-meals": "Decide two meals ahead; the rest stays flexible.",
    "step_eat-together": "Share a meal with someone",
    "stepd_eat-together": "In person or by call — conversation counts.",
    "step_mindful-snack": "Snack on a plate",
    "stepd_mindful-snack": "Serve the snack on a plate instead of the packet.",
    "step_grocery-list": "Write the grocery list first",
    "stepd_grocery-list": "A short list before shopping, based on your meals.",
    "step_leftovers-ready": "Keep one ready leftover portion",
    "stepd_leftovers-ready": "One portion in the fridge for an easy meal later."
  },
  "pt": {
    "title": "Plano de Alimentação Consciente",
    "subtitle": "Um passo pequeno por semana rumo a refeições mais calmas e atentas — um plano gradual de hábitos, nunca uma dieta prescrita.",
    "pill": "Calendário de refeições · só local",
    "staircase": "Degraus semanais",
    "staircaseHint": "Cada semana adiciona um hábito pequeno e mantém os anteriores. Toque num degrau para ver o calendário daquela semana.",
    "calendar": "Calendário de refeições",
    "week": "Semana",
    "newStep": "novo nesta semana",
    "practices": "práticas",
    "perWeek": "×/semana",
    "minutesWeek": "min/semana",
    "reflect": "Reflita",
    "baseline": "Cobertura inicial de hábitos",
    "projected": "Cobertura projetada",
    "totalPractices": "Práticas no total",
    "activeSteps": "Degraus ativos no fim",
    "coverageNote": "Um índice de rotina a partir dos hábitos que você relata — não é nota de saúde.",
    "buildTitle": "Monte seu plano gradual",
    "buildHint": "Conte como são suas refeições hoje; nada sai desta máquina. Sem calorias, sem metas de peso, sem diagnóstico.",
    "fName": "Nome",
    "fWeeks": "Semanas (1–12)",
    "fGoal": "Objetivo gentil",
    "fMeals": "Refeições por dia",
    "fMinutes": "Minutos disponíveis por dia",
    "fFocus": "Áreas de foco (opcional)",
    "habitsTitle": "Hoje, numa semana típica…",
    "build": "Montar meu plano",
    "loadDemo": "Recarregar plano da demo",
    "loading": "Carregando plano da demo…",
    "error": "Não foi possível montar o plano. Confira os valores e tente de novo.",
    "notes": "Notas gentis",
    "free": "livre",
    "limits": "Limites honestos: isto é só um plano de hábitos. Não diagnostica, não prescreve dieta nem define metas de calorias ou peso, e não substitui um profissional de saúde ou nutricionista. Se comer parece difícil ou angustiante, procure um profissional qualificado.",
    "footer": "ARA 1109 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
    "goal_calmer-meals": "Refeições mais calmas",
    "goal_more-variety": "Mais variedade no prato",
    "goal_regular-rhythm": "Um ritmo mais regular",
    "goal_home-kitchen": "Mais cozinha em casa",
    "goal_gentle-start": "Um começo gentil",
    "cat_variety": "Variedade",
    "cat_attention": "Atenção",
    "cat_rhythm": "Ritmo",
    "cat_kitchen": "Cozinha",
    "cat_hydration": "Hidratação",
    "habit_screenFreeMealsPerWeek": "Refeições sem tela / semana",
    "habit_vegetableMealsPerWeek": "Refeições com vegetal / semana",
    "habit_slowMealsPerWeek": "Refeições lentas, sem pressa / semana",
    "habit_homeCookedMealsPerWeek": "Refeições feitas em casa / semana",
    "habit_regularMealTimesPerWeek": "Refeições em horário regular / semana",
    "day_mon": "Seg",
    "day_tue": "Ter",
    "day_wed": "Qua",
    "day_thu": "Qui",
    "day_fri": "Sex",
    "day_sat": "Sáb",
    "day_sun": "Dom",
    "meal_breakfast": "Café da manhã",
    "meal_morning-snack": "Lanche da manhã",
    "meal_lunch": "Almoço",
    "meal_snack": "Lanche",
    "meal_dinner": "Jantar",
    "ref_which-meal-felt-calmest": "Qual refeição foi a mais calma da semana?",
    "ref_what-made-it-easy": "O que facilitou o novo degrau?",
    "ref_what-got-in-the-way": "O que atrapalhou — sem julgar?",
    "ref_one-flavour-you-noticed": "Um sabor ou textura que você notou?",
    "ref_keep-or-adjust": "Manter este degrau assim ou deixá-lo menor?",
    "ref_who-could-join": "Quem poderia comer com você na próxima semana?",
    "note_already-strong-routine": "Sua rotina já parece forte — trate o plano como ajuste fino.",
    "note_short-on-time": "Pouco tempo: as metas ficam pequenas de propósito.",
    "note_long-plan-review": "Plano longo: pause no meio para revisar antes de seguir.",
    "note_screens-at-table": "Telas à mesa são comuns — comece com uma refeição só.",
    "note_one-step-at-a-time": "Um degrau de cada vez; pular um dia faz parte do plano, não é falha.",
    "step_add-vegetable": "Adicionar um vegetal a uma refeição",
    "stepd_add-vegetable": "Qualquer vegetal de que você goste, numa porção fácil.",
    "step_screen-free": "Uma refeição sem tela",
    "stepd_screen-free": "Celular em outro cômodo; só o prato e a pausa.",
    "step_slow-chewing": "Garfo na mesa entre bocados",
    "stepd_slow-chewing": "Pouse o garfo, mastigue devagar, pegue de novo.",
    "step_sit-down": "Sentar para comer",
    "stepd_sit-down": "Prato na mesa, cadeira, nada de comer andando.",
    "step_first-bites": "Notar os três primeiros bocados",
    "stepd_first-bites": "Sabor, temperatura e textura dos primeiros bocados.",
    "step_hunger-check": "Checar a fome antes e depois",
    "stepd_hunger-check": "Avalie a fome de 1 a 10 antes e depois; só observe.",
    "step_regular-anchor": "Uma refeição-âncora em horário regular",
    "stepd_regular-anchor": "Escolha uma refeição e mantenha o horário firme nesta semana.",
    "step_cook-simple": "Cozinhar uma refeição simples em casa",
    "stepd_cook-simple": "Algo simples que você já sabe fazer.",
    "step_colorful-plate": "Adicionar uma cor ao prato",
    "stepd_colorful-plate": "Uma cor a mais — uma erva, uma fruta, um vegetal.",
    "step_fruit-add": "Adicionar uma fruta ao dia",
    "stepd_fruit-add": "Com uma refeição ou como lanche, o que for mais fácil.",
    "step_water-with-meal": "Um copo de água com a refeição",
    "stepd_water-with-meal": "Coloque o copo na mesa antes de começar.",
    "step_plan-two-meals": "Planejar duas refeições da semana",
    "stepd_plan-two-meals": "Decida duas refeições antes; o resto fica flexível.",
    "step_eat-together": "Compartilhar uma refeição com alguém",
    "stepd_eat-together": "Presencial ou por chamada — conversa conta.",
    "step_mindful-snack": "Lanche no prato",
    "stepd_mindful-snack": "Sirva o lanche num prato em vez de comer do pacote.",
    "step_grocery-list": "Escrever a lista de compras antes",
    "stepd_grocery-list": "Uma lista curta antes de comprar, a partir das suas refeições.",
    "step_leftovers-ready": "Guardar uma porção pronta de sobra",
    "stepd_leftovers-ready": "Uma porção na geladeira para uma refeição fácil depois."
  },
  "es": {
    "title": "Plan de Alimentación Consciente",
    "subtitle": "Un paso pequeño por semana hacia comidas más tranquilas y atentas: un plan gradual de hábitos, nunca una dieta prescrita.",
    "pill": "Calendario de comidas · solo local",
    "staircase": "Escalones semanales",
    "staircaseHint": "Cada semana suma un hábito pequeño y mantiene los anteriores. Toca un escalón para ver el calendario de esa semana.",
    "calendar": "Calendario de comidas",
    "week": "Semana",
    "newStep": "nuevo esta semana",
    "practices": "prácticas",
    "perWeek": "×/semana",
    "minutesWeek": "min/semana",
    "reflect": "Reflexiona",
    "baseline": "Cobertura inicial de hábitos",
    "projected": "Cobertura proyectada",
    "totalPractices": "Prácticas en total",
    "activeSteps": "Escalones activos al final",
    "coverageNote": "Un índice de rutina a partir de los hábitos que relatas: no es una nota de salud.",
    "buildTitle": "Arma tu plan gradual",
    "buildHint": "Cuenta cómo son tus comidas hoy; nada sale de esta máquina. Sin calorías, sin metas de peso, sin diagnóstico.",
    "fName": "Nombre",
    "fWeeks": "Semanas (1–12)",
    "fGoal": "Objetivo amable",
    "fMeals": "Comidas por día",
    "fMinutes": "Minutos disponibles por día",
    "fFocus": "Áreas de enfoque (opcional)",
    "habitsTitle": "Hoy, en una semana típica…",
    "build": "Armar mi plan",
    "loadDemo": "Recargar plan de la demo",
    "loading": "Cargando plan de la demo…",
    "error": "No se pudo armar el plan. Revisa los valores e inténtalo de nuevo.",
    "notes": "Notas amables",
    "free": "libre",
    "limits": "Límites honestos: esto es solo un plan de hábitos. No diagnostica, no prescribe una dieta ni define metas de calorías o peso, y no reemplaza a un profesional de la salud o dietista. Si comer se siente difícil o angustiante, habla con un profesional cualificado.",
    "footer": "ARA 1109 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
    "goal_calmer-meals": "Comidas más tranquilas",
    "goal_more-variety": "Más variedad en el plato",
    "goal_regular-rhythm": "Un ritmo más regular",
    "goal_home-kitchen": "Más cocina en casa",
    "goal_gentle-start": "Un comienzo amable",
    "cat_variety": "Variedad",
    "cat_attention": "Atención",
    "cat_rhythm": "Ritmo",
    "cat_kitchen": "Cocina",
    "cat_hydration": "Hidratación",
    "habit_screenFreeMealsPerWeek": "Comidas sin pantalla / semana",
    "habit_vegetableMealsPerWeek": "Comidas con verdura / semana",
    "habit_slowMealsPerWeek": "Comidas lentas, sin prisa / semana",
    "habit_homeCookedMealsPerWeek": "Comidas caseras / semana",
    "habit_regularMealTimesPerWeek": "Comidas a hora regular / semana",
    "day_mon": "Lun",
    "day_tue": "Mar",
    "day_wed": "Mié",
    "day_thu": "Jue",
    "day_fri": "Vie",
    "day_sat": "Sáb",
    "day_sun": "Dom",
    "meal_breakfast": "Desayuno",
    "meal_morning-snack": "Tentempié",
    "meal_lunch": "Almuerzo",
    "meal_snack": "Merienda",
    "meal_dinner": "Cena",
    "ref_which-meal-felt-calmest": "¿Qué comida se sintió más tranquila esta semana?",
    "ref_what-made-it-easy": "¿Qué hizo fácil el nuevo escalón?",
    "ref_what-got-in-the-way": "¿Qué se interpuso, sin juzgar?",
    "ref_one-flavour-you-noticed": "¿Un sabor o textura que notaste?",
    "ref_keep-or-adjust": "¿Mantener este escalón así o hacerlo más pequeño?",
    "ref_who-could-join": "¿Quién podría acompañarte a comer la próxima semana?",
    "note_already-strong-routine": "Tu rutina ya se ve fuerte: trata el plan como un ajuste fino.",
    "note_short-on-time": "Poco tiempo: las metas se mantienen pequeñas a propósito.",
    "note_long-plan-review": "Plan largo: pausa a mitad para revisar antes de seguir.",
    "note_screens-at-table": "Las pantallas en la mesa son comunes: empieza con una sola comida.",
    "note_one-step-at-a-time": "Un escalón a la vez; saltar un día es parte del plan, no un fracaso.",
    "step_add-vegetable": "Sumar una verdura a una comida",
    "stepd_add-vegetable": "Cualquier verdura que te guste, en una porción fácil.",
    "step_screen-free": "Una comida sin pantalla",
    "stepd_screen-free": "Teléfono en otra habitación; solo el plato y la pausa.",
    "step_slow-chewing": "Tenedor en la mesa entre bocados",
    "stepd_slow-chewing": "Apoya el tenedor, mastica despacio, tómalo de nuevo.",
    "step_sit-down": "Sentarse a comer",
    "stepd_sit-down": "Plato en la mesa, silla, nada de comer caminando.",
    "step_first-bites": "Notar los tres primeros bocados",
    "stepd_first-bites": "Sabor, temperatura y textura de los primeros bocados.",
    "step_hunger-check": "Revisar el hambre antes y después",
    "stepd_hunger-check": "Valora el hambre del 1 al 10 antes y después; solo observa.",
    "step_regular-anchor": "Una comida ancla a hora regular",
    "stepd_regular-anchor": "Elige una comida y mantén su hora firme esta semana.",
    "step_cook-simple": "Cocinar una comida simple en casa",
    "stepd_cook-simple": "Algo simple que ya sabes preparar.",
    "step_colorful-plate": "Sumar un color al plato",
    "stepd_colorful-plate": "Un color más: una hierba, una fruta, una verdura.",
    "step_fruit-add": "Sumar una fruta al día",
    "stepd_fruit-add": "Con una comida o como tentempié, lo que sea más fácil.",
    "step_water-with-meal": "Un vaso de agua con la comida",
    "stepd_water-with-meal": "Pon el vaso en la mesa antes de empezar.",
    "step_plan-two-meals": "Planear dos comidas de la semana",
    "stepd_plan-two-meals": "Decide dos comidas antes; el resto queda flexible.",
    "step_eat-together": "Compartir una comida con alguien",
    "stepd_eat-together": "En persona o por llamada: la conversación cuenta.",
    "step_mindful-snack": "Tentempié en un plato",
    "stepd_mindful-snack": "Sirve el tentempié en un plato en vez del paquete.",
    "step_grocery-list": "Escribir la lista de compras antes",
    "stepd_grocery-list": "Una lista corta antes de comprar, según tus comidas.",
    "step_leftovers-ready": "Guardar una porción lista de sobras",
    "stepd_leftovers-ready": "Una porción en la nevera para una comida fácil después."
  }
} as const;

export type Idioma = keyof typeof DICIONARIOS;

export function paginaHtml(): string {
  const i18nJson = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1109 · Mindful Eating Plan</title>
<style>
:root{--bg:#171a12;--panel:rgba(38,42,30,.78);--panel2:rgba(48,54,38,.62);--line:#46503a;--sage:#a8c3a0;--sage2:#7d9b74;--cream:#f3ecd9;--muted:#b6bda4;--apricot:#e8b06a;--rose:#d99a8a;--sky:#9db8c4}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(900px 500px at 88% -10%,#2e3a26 0,transparent 60%),radial-gradient(700px 420px at -10% 35%,#232a1c 0,transparent 55%),var(--bg);color:var(--cream);font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:22px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end;justify-content:space-between}
.brand{display:flex;gap:16px;align-items:center;min-width:min(100%,340px);flex:1}
.plate{flex:0 0 72px;height:72px;border-radius:50%;border:3px solid var(--sage);background:radial-gradient(circle at 50% 50%,#39432f 0 34%,#262a1e 35% 62%,transparent 63%);position:relative;box-shadow:0 0 26px rgba(168,195,160,.35)}
.plate:after{content:"";position:absolute;left:26px;top:14px;width:20px;height:30px;border-radius:100% 4px 100% 4px;background:linear-gradient(160deg,var(--sage),var(--sage2));transform:rotate(24deg)}
h1{margin:0;font-size:clamp(27px,5vw,42px);letter-spacing:-.02em}h1 .n{color:var(--sage)}
.sub{color:var(--muted);max-width:640px;margin:6px 0 0;line-height:1.45}
.pill{display:inline-block;margin-top:10px;padding:4px 12px;border:1px solid var(--line);border-radius:999px;color:var(--sage);font-size:12.5px;background:var(--panel)}
.langs{display:flex;gap:6px;background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:var(--muted);padding:7px 16px;border-radius:999px;font-weight:700;cursor:pointer;font-size:14px}
.langs button.on{background:var(--sage);color:#1c2416}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:14px;margin:24px 0 6px}
.stat{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:16px 18px;backdrop-filter:blur(8px)}
.stat .v{font-size:38px;font-weight:800;color:var(--sage);line-height:1}
.stat .k{color:var(--muted);font-size:13px;margin-top:6px}
.note{color:var(--muted);font-size:13px}
h2{font-size:20px;margin:28px 0 6px}.hint{color:var(--muted);margin:0 0 14px;line-height:1.45;max-width:720px}
.stairs{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end}
.step{flex:1 1 150px;min-width:min(100%,150px);text-align:left;background:linear-gradient(165deg,var(--panel2),var(--panel));border:1px solid var(--line);border-radius:18px 18px 6px 6px;padding:14px;color:var(--cream);cursor:pointer;font:inherit}
.step.sel{border-color:var(--sage);box-shadow:0 0 0 2px rgba(168,195,160,.45),0 14px 30px rgba(0,0,0,.35)}
.step .wk{color:var(--apricot);font-weight:800;font-size:12px;letter-spacing:.1em;text-transform:uppercase}
.step .t{font-weight:750;font-size:16px;margin:5px 0 6px;line-height:1.3}
.step .d{color:var(--muted);font-size:13px;line-height:1.45}
.step .meta{margin-top:9px;font-size:12.5px;color:var(--sage)}
.calwrap{overflow-x:auto;padding-bottom:6px}
.cal{display:grid;grid-template-columns:repeat(7,minmax(128px,1fr));gap:10px;min-width:940px}
.day{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:11px}
.day h3{margin:0 0 9px;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--sage)}
.cell{border:1px solid var(--line);border-radius:11px;padding:8px 9px;margin-bottom:8px;background:rgba(23,26,18,.55);min-height:58px}
.cell .meal{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.cell .what{font-size:13px;font-weight:650;line-height:1.35;margin-top:3px}
.cell.empty .what{color:#6d7760;font-weight:400}
.cell.c-variety{border-left:4px solid var(--sage)}.cell.c-attention{border-left:4px solid var(--apricot)}
.cell.c-rhythm{border-left:4px solid var(--sky)}.cell.c-kitchen{border-left:4px solid var(--rose)}
.cell.c-hydration{border-left:4px solid #7fb3b0}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:18px}
form{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:12px}
label{font-size:13px;color:var(--muted);display:flex;flex-direction:column;gap:5px}
input,select{background:#1a1e14;border:1px solid var(--line);border-radius:12px;color:var(--cream);padding:10px 12px;font-size:15px;width:100%}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chip{border:1px solid var(--line);background:transparent;color:var(--muted);border-radius:999px;padding:7px 14px;cursor:pointer;font-weight:650}
.chip.on{background:var(--sage);color:#1c2416;border-color:var(--sage)}
.btn{background:var(--sage);color:#1c2416;border:0;border-radius:999px;padding:11px 22px;font-weight:800;cursor:pointer;font-size:15px}
.btn.ghost{background:transparent;color:var(--sage);border:1px solid var(--sage2)}
ul.notes{margin:8px 0;padding-left:20px;line-height:1.65;color:var(--muted)}
.reflect{margin-top:12px;color:var(--apricot);font-size:15px}
.muted{color:var(--muted)}footer{margin-top:30px;color:var(--muted);font-size:13px;line-height:1.6}
@media(max-width:640px){.step{margin-bottom:0!important}}
</style>
</head>
<body>
<div class="wrap">
<header>
  <div class="brand"><div class="plate" aria-hidden="true"></div>
    <div><h1><span class="n">ARA 1109</span> · <span data-i18n="title"></span></h1>
    <p class="sub" data-i18n="subtitle"></p>
    <span class="pill" data-i18n="pill"></span></div>
  </div>
  <nav class="langs" aria-label="Language">
    <button type="button" data-lang="en">EN</button>
    <button type="button" data-lang="pt">PT</button>
    <button type="button" data-lang="es">ES</button>
  </nav>
</header>

<section class="stats" id="stats"></section>
<p class="note" data-i18n="coverageNote"></p>

<h2 data-i18n="staircase"></h2>
<p class="hint" data-i18n="staircaseHint"></p>
<div class="stairs" id="stairs"><p class="muted" data-i18n="loading"></p></div>
<p><button class="btn ghost" id="reload" type="button" data-i18n="loadDemo"></button></p>

<h2><span data-i18n="calendar"></span> · <span id="calWeek"></span></h2>
<div class="calwrap"><div class="cal" id="cal"></div></div>
<p class="reflect" id="reflect"></p>

<h2 data-i18n="notes"></h2>
<div class="panel"><ul class="notes" id="notes"></ul></div>

<h2 data-i18n="buildTitle"></h2>
<div class="panel">
  <p class="muted" data-i18n="buildHint"></p>
  <form id="form">
    <label><span data-i18n="fName"></span><input id="f-name" value="Alex"></label>
    <label><span data-i18n="fWeeks"></span><input id="f-weeks" type="number" min="1" max="12" step="1" value="6"></label>
    <label><span data-i18n="fGoal"></span><select id="f-goal">
      <option value="calmer-meals" data-i18n="goal_calmer-meals"></option>
      <option value="more-variety" data-i18n="goal_more-variety"></option>
      <option value="regular-rhythm" data-i18n="goal_regular-rhythm"></option>
      <option value="home-kitchen" data-i18n="goal_home-kitchen"></option>
      <option value="gentle-start" data-i18n="goal_gentle-start"></option>
    </select></label>
    <label><span data-i18n="fMeals"></span><input id="f-meals" type="number" min="1" max="5" step="1" value="3"></label>
    <label><span data-i18n="fMinutes"></span><input id="f-minutes" type="number" min="0" max="240" step="1" value="20"></label>
  </form>
  <p class="muted" data-i18n="fFocus"></p>
  <div class="chips" id="focus">
    <button type="button" class="chip" data-focus="variety" data-i18n="cat_variety"></button>
    <button type="button" class="chip on" data-focus="attention" data-i18n="cat_attention"></button>
    <button type="button" class="chip" data-focus="rhythm" data-i18n="cat_rhythm"></button>
    <button type="button" class="chip" data-focus="kitchen" data-i18n="cat_kitchen"></button>
    <button type="button" class="chip" data-focus="hydration" data-i18n="cat_hydration"></button>
  </div>
  <p class="muted" data-i18n="habitsTitle"></p>
  <form id="habits">
    <label><span data-i18n="habit_screenFreeMealsPerWeek"></span><input id="h-screen" type="number" min="0" max="21" step="1" value="1"></label>
    <label><span data-i18n="habit_vegetableMealsPerWeek"></span><input id="h-veg" type="number" min="0" max="21" step="1" value="3"></label>
    <label><span data-i18n="habit_slowMealsPerWeek"></span><input id="h-slow" type="number" min="0" max="21" step="1" value="2"></label>
    <label><span data-i18n="habit_homeCookedMealsPerWeek"></span><input id="h-home" type="number" min="0" max="21" step="1" value="4"></label>
    <label><span data-i18n="habit_regularMealTimesPerWeek"></span><input id="h-regular" type="number" min="0" max="21" step="1" value="3"></label>
  </form>
  <p><button class="btn" id="build" type="button" data-i18n="build"></button></p>
  <div id="result" aria-live="polite"></div>
</div>

<footer><p data-i18n="limits"></p><p data-i18n="footer"></p></footer>
</div>
<script id="i18n-data" type="application/json">${i18nJson}</script>
<script>
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var lang = localStorage.getItem("ara1109-lang") || "en";
if (!I18N[lang]) lang = "en";
var plan = null, selWeek = 0;
function t(k){ return I18N[lang][k] || k; }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
function stat(v,k){ return '<div class="stat"><div class="v">' + v + '</div><div class="k">' + k + '</div></div>'; }
function render(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1109 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-lang") === lang); });
  if (!plan) return;
  if (selWeek >= plan.weeks.length) selWeek = plan.weeks.length - 1;
  document.getElementById("stats").innerHTML =
    stat(plan.baseline.index + "/100", t("baseline")) +
    stat(plan.summary.projectedCoverage + "/100", t("projected")) +
    stat(plan.summary.totalPractices, t("totalPractices")) +
    stat(plan.summary.finalActiveSteps, t("activeSteps"));
  document.getElementById("stairs").innerHTML = plan.weeks.map(function(w,i){
    var target = w.activeSteps[w.activeSteps.length-1].targetPerWeek;
    return '<button type="button" class="step' + (i===selWeek ? " sel" : "") + '" data-week="' + i + '" style="margin-bottom:' + (i*16) + 'px">' +
      '<div class="wk">' + t("week") + " " + w.week + " · " + t("cat_" + w.newStep.category) + '</div>' +
      '<div class="t">' + esc(t("step_" + w.newStep.id)) + '</div>' +
      '<div class="d">' + esc(t("stepd_" + w.newStep.id)) + '</div>' +
      '<div class="meta">' + t("newStep") + ": " + target + t("perWeek") + " · " + w.practices + " " + t("practices") + " · ~" + w.weeklyMinutes + " " + t("minutesWeek") + '</div></button>';
  }).join("");
  document.querySelectorAll("[data-week]").forEach(function(b){
    b.addEventListener("click", function(){ selWeek = Number(b.getAttribute("data-week")); render(); });
  });
  var w = plan.weeks[selWeek];
  var catOf = {}; w.activeSteps.forEach(function(a){ catOf[a.id] = a.category; });
  document.getElementById("calWeek").textContent = t("week") + " " + w.week;
  document.getElementById("cal").innerHTML = w.calendar.map(function(d){
    return '<div class="day"><h3>' + t("day_" + d.day) + '</h3>' + d.meals.map(function(m){
      if (!m.stepId) return '<div class="cell empty"><div class="meal">' + t("meal_" + m.meal) + '</div><div class="what">— ' + t("free") + '</div></div>';
      return '<div class="cell c-' + catOf[m.stepId] + '"><div class="meal">' + t("meal_" + m.meal) + '</div><div class="what">' + esc(t("step_" + m.stepId)) + '</div></div>';
    }).join("") + '</div>';
  }).join("");
  document.getElementById("reflect").textContent = t("reflect") + ": " + t("ref_" + w.reflectionId);
  document.getElementById("notes").innerHTML = plan.notes.map(function(n){ return "<li>" + esc(t("note_" + n)) + "</li>"; }).join("");
}
function loadDemo(){
  fetch("/api/demo").then(function(r){ return r.json(); }).then(function(d){ plan = d; selWeek = 0; render(); })
    .catch(function(){ document.getElementById("stairs").innerHTML = '<p class="muted">' + t("error") + '</p>'; });
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){ lang = b.getAttribute("data-lang"); localStorage.setItem("ara1109-lang", lang); render(); });
});
document.querySelectorAll("[data-focus]").forEach(function(b){
  b.addEventListener("click", function(){ b.classList.toggle("on"); });
});
document.getElementById("reload").addEventListener("click", loadDemo);
document.getElementById("build").addEventListener("click", function(){
  var num = function(id){ return parseFloat(document.getElementById(id).value); };
  var focus = [];
  document.querySelectorAll("[data-focus].on").forEach(function(b){ focus.push(b.getAttribute("data-focus")); });
  var body = { name: document.getElementById("f-name").value, weeks: num("f-weeks"),
    goal: document.getElementById("f-goal").value, mealsPerDay: num("f-meals"),
    minutesAvailablePerDay: num("f-minutes"), focusAreas: focus,
    currentHabits: { screenFreeMealsPerWeek: num("h-screen"), vegetableMealsPerWeek: num("h-veg"),
      slowMealsPerWeek: num("h-slow"), homeCookedMealsPerWeek: num("h-home"),
      regularMealTimesPerWeek: num("h-regular") } };
  fetch("/api/plan", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })
    .then(function(r){ return r.json().then(function(d){ if (!r.ok) throw new Error(d.error || "error"); return d; }); })
    .then(function(d){ plan = d; selWeek = 0; document.getElementById("result").textContent = ""; render();
      document.getElementById("stairs").scrollIntoView({ behavior: "smooth" }); })
    .catch(function(){ document.getElementById("result").textContent = t("error"); });
});
render(); loadDemo();
</script>
</body>
</html>
`;
}
