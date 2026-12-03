/* 800 Grader — gemensamt språkstöd. Svenska råvaru- och kökstermer ändras inte. */
(() => {
'use strict';
const KEY='800-language-v1';
const options=[['sv','Svenska'],['en','English'],['fa','فارسی'],['it','Italiano'],['is','Íslenska']];
const dictionaries={
en:{
'Hem':'Home','Mitt konto':'My account','Dagens prepp':'Today’s prep','Morgondagens prepp':'Tomorrow’s prep','Skapa prepplista':'Create prep list','Pizzor':'Pizzas','Recept':'Recipes','Deg':'Dough','Prepp':'Prep','Personal':'Staff','Kökshandboken':'Kitchen handbook',
'Öppna dagens arbetslista':'Open today’s checklist','Ingen lista publicerad för idag':'No list published for today','Logga in via Mitt konto för att se prepplistan.':'Sign in via My account to see the prep list.','Kan inte visa gemensam status just nu.':'Shared status is currently unavailable.','Temperaturer, tider och degblandning':'Temperatures, timing and dough mixing','Ingredienser och montering':'Ingredients and assembly','Lager, kantiner och morgondagens mål':'Stock, trays and tomorrow’s targets','Såser och beredningar':'Sauces and preparations','Kökshandboken · Arbetsversion. Recept och preppschema byggs ut löpande.':'Kitchen handbook · Work in progress. Recipes and prep planning are being expanded.',
'Inventera på kvällen och publicera listan för nästa dag.':'Check stock in the evening and publish the next day’s list.','Ingredienser från aktuella pizzor':'Ingredients from current pizzas','Ingredienserna från de markerade pizzorna visas här. Kryssa i det som behöver preppas. Skriv mängd för det som ska preppas. Appen kommer ihåg senast valda enheten för varje ingrediens. Endast ingredienser med lagermål visar mål.':'Ingredients from the selected pizzas appear here. Tick what needs prepping and enter a quantity. The app remembers the last unit for each ingredient. Targets are shown only for ingredients with defined stock targets.','Ändra aktuella pizzor':'Change current pizzas','Övrig prepp':'Other prep','Lägg till arbetsuppgifter för morgondagen, en per rad.':'Add tasks for tomorrow, one per line.','+ Lägg till uppgift':'+ Add task','Kontrollera morgondagens lista':'Review tomorrow’s list','Bekräfta och publicera':'Confirm and publish','Tillbaka och ändra':'Back to edit','Publicera morgondagens lista':'Publish tomorrow’s list','Spara utkast':'Save draft','Ansluter till gemensamma prepplistor…':'Connecting to shared prep lists…','Importera tidigare listor från den här enheten':'Import previous lists from this device','Gemensam prepplista · Sparas i Supabase och syns för inloggad personal.':'Shared prep list · Saved in Supabase and visible to signed-in staff.','Gemensam prepplista · Synkroniseras mellan personalens enheter.':'Shared prep list · Syncs between staff devices.','Gemensam prepplista · Synkroniserad med Supabase.':'Shared prep list · Synced with Supabase.','Ansluter till gemensamma prepplistor…':'Connecting to shared prep lists…','Ingen publicerad lista':'No published list','Ej publicerad':'Not published','Pågår':'In progress','Klart':'Done','Listan skapas kvällen före under Prepp.':'The list is created the evening before in Prep.','Inga uppgifter att utföra.':'No tasks to complete.','Prepplista':'Prep list','Avbockningar sparas på denna enhet. Synkronisering mellan personalens enheter kommer senare med Supabase.':'Checklist completion is saved across staff devices.',
'Personalkonto':'Staff account','Logga in med din godkända e-postadress. Har du fått en inbjudan? Öppna länken i mejlet för att välja ditt lösenord.':'Sign in using your approved email address. Got an invitation? Open the email link to choose your password.','E-postadress':'Email address','Lösenord':'Password','Logga in':'Sign in','Glömt lösenord?':'Forgot password?','Välj ditt lösenord':'Choose your password','Välj ett personligt lösenord för ditt konto.':'Choose a personal password for your account.','Nytt lösenord':'New password','Upprepa lösenord':'Repeat password','Spara lösenord':'Save password','Inloggad':'Signed in','Logga ut':'Sign out','Administratör':'Administrator','Medarbetare':'Staff member','Hantera personal →':'Manage staff →','Tillbaka till startsidan':'Back to home',
'Bjud in godkända medarbetare och hantera åtkomst till 800 Grader.':'Invite approved staff and manage access to 800 Grader.','Kontrollerar inloggning och behörighet…':'Checking sign-in and permissions…','Åtkomst saknas':'Access denied','Du behöver vara inloggad som administratör.':'You need to sign in as an administrator.','Gå till inloggningen':'Go to sign-in','Bjud in medarbetare':'Invite staff','Medarbetaren får ett mejl och väljer själv lösenord. Nya konton får behörigheten':'Staff receive an email and choose their own password. New accounts are assigned the role','Medarbetarens e-postadress':'Staff email address','Skicka inbjudan':'Send invitation','Medarbetare':'Staff members','Uppdatera':'Refresh','Inaktiverade medarbetare förlorar åtkomst till skyddad data. De kan aktiveras igen senare.':'Deactivated staff lose access to protected data. You can reactivate them later.','Laddar medarbetare…':'Loading staff…','Aktiv':'Active','Inaktiverad':'Inactive','Inaktivera':'Deactivate','Aktivera':'Activate','Ta bort':'Remove','Konto registrerat / inbjudet':'Account created / invited','Väntar på kontoregistrering':'Awaiting account setup','Mängd':'Quantity','Akut – lägg överst':'Urgent – move to top','Akut':'Urgent','Fulla GN 1/2':'Full GN 1/2','Fulla GN 1/3':'Full GN 1/3','Tomatburkar att bereda:':'Tomato cans to prepare:','Lagermål (preliminärt)':'Stock target (provisional)','Egen enhet':'Custom unit','Använd senast:':'Use previous:','Inga pizzor markerade':'No pizzas selected','Välj aktuella pizzor under Pizzor.':'Choose current pizzas under Pizzas.','Inga medarbetare tillagda.':'No staff added.','Sparar i gemensamma listan…':'Saving to shared list…','Sparar ändring…':'Saving changes…','Åtkomst uppdaterad.':'Access updated.','Loggar in…':'Signing in…',
"Margherita och Pepperoni finns alltid på menyn. Välj ytterligare två pizzor bland de andra.":"Margherita and Pepperoni are always on the menu. Choose two additional pizzas.",
"Övriga pizzor – byt meny":"Other pizzas – change menu",
"Avmarkera först en av de två tillfälliga pizzorna för att kunna välja en annan.":"Deselect one of the two rotating pizzas before choosing another.",
"Valet sparas i denna webbläsare och används vid skapandet av morgondagens prepplista.":"Your selection is saved in this browser and used for tomorrow’s prep list.",
"Alltid på menyn":"Always on the menu",
"Aktuell pizza":"Current pizza",
"Ej aktuell":"Not current",
"Fast pizza":"Permanent pizza",
"Markera som aktuell":"Make current"
},
fa:{
'Hem':'خانه','Mitt konto':'حساب من','Dagens prepp':'آماده‌سازی امروز','Morgondagens prepp':'آماده‌سازی فردا','Skapa prepplista':'ایجاد فهرست آماده‌سازی','Pizzor':'پیتزاها','Recept':'دستورها','Deg':'خمیر','Prepp':'آماده‌سازی','Personal':'کارکنان','Kökshandboken':'راهنمای آشپزخانه',
'Öppna dagens arbetslista':'باز کردن فهرست کارهای امروز','Ingen lista publicerad för idag':'برای امروز فهرستی منتشر نشده است','Logga in via Mitt konto för att se prepplistan.':'برای دیدن فهرست آماده‌سازی وارد حساب خود شوید.','Kan inte visa gemensam status just nu.':'در حال حاضر وضعیت مشترک در دسترس نیست.','Temperaturer, tider och degblandning':'دما، زمان و مخلوط کردن خمیر','Ingredienser och montering':'مواد اولیه و چیدمان','Lager, kantiner och morgondagens mål':'موجودی، ظروف و اهداف فردا','Såser och beredningar':'سس‌ها و آماده‌سازی‌ها',
'Inventera på kvällen och publicera listan för nästa dag.':'موجودی را عصر بررسی کنید و فهرست فردا را منتشر کنید.','Ingredienser från aktuella pizzor':'مواد اولیه پیتزاهای فعلی','Ingredienserna från de markerade pizzorna visas här. Kryssa i det som behöver preppas. Skriv mängd för det som ska preppas. Appen kommer ihåg senast valda enheten för varje ingrediens. Endast ingredienser med lagermål visar mål.':'مواد اولیه پیتزاهای انتخاب‌شده اینجا نمایش داده می‌شوند. موارد نیازمند آماده‌سازی را انتخاب و مقدار را وارد کنید. برنامه آخرین واحد هر ماده را به خاطر می‌سپارد. هدف موجودی فقط برای موارد تعریف‌شده نمایش داده می‌شود.','Ändra aktuella pizzor':'تغییر پیتزاهای فعلی','Övrig prepp':'سایر کارهای آماده‌سازی','Lägg till arbetsuppgifter för morgondagen, en per rad.':'کارهای فردا را اضافه کنید؛ هر سطر یک کار.','+ Lägg till uppgift':'+ افزودن کار','Kontrollera morgondagens lista':'بررسی فهرست فردا','Bekräfta och publicera':'تأیید و انتشار','Tillbaka och ändra':'بازگشت و ویرایش','Publicera morgondagens lista':'انتشار فهرست فردا','Spara utkast':'ذخیره پیش‌نویس','Ansluter till gemensamma prepplistor…':'در حال اتصال به فهرست‌های مشترک…','Importera tidigare listor från den här enheten':'وارد کردن فهرست‌های قبلی این دستگاه','Gemensam prepplista · Sparas i Supabase och syns för inloggad personal.':'فهرست مشترک · در Supabase ذخیره می‌شود و کارکنان واردشده آن را می‌بینند.','Gemensam prepplista · Synkroniseras mellan personalens enheter.':'فهرست مشترک · بین دستگاه‌های کارکنان همگام می‌شود.','Gemensam prepplista · Synkroniserad med Supabase.':'فهرست مشترک · با Supabase همگام شد.','Ingen publicerad lista':'فهرستی منتشر نشده','Ej publicerad':'منتشر نشده','Pågår':'در حال انجام','Klart':'تکمیل شد','Listan skapas kvällen före under Prepp.':'فهرست، شب قبل در بخش آماده‌سازی ساخته می‌شود.','Inga uppgifter att utföra.':'کاری برای انجام وجود ندارد.','Prepplista':'فهرست آماده‌سازی',
'Personalkonto':'حساب کارکنان','Logga in med din godkända e-postadress. Har du fått en inbjudan? Öppna länken i mejlet för att välja ditt lösenord.':'با ایمیل تأییدشده وارد شوید. اگر دعوت‌نامه دریافت کرده‌اید، لینک ایمیل را باز کنید و رمز عبور خود را انتخاب کنید.','E-postadress':'آدرس ایمیل','Lösenord':'رمز عبور','Logga in':'ورود','Glömt lösenord?':'رمز را فراموش کرده‌اید؟','Välj ditt lösenord':'انتخاب رمز عبور','Välj ett personligt lösenord för ditt konto.':'برای حساب خود یک رمز عبور انتخاب کنید.','Nytt lösenord':'رمز جدید','Upprepa lösenord':'تکرار رمز','Spara lösenord':'ذخیره رمز','Inloggad':'وارد شده','Logga ut':'خروج','Administratör':'مدیر','Medarbetare':'کارمند','Hantera personal →':'مدیریت کارکنان ←','Tillbaka till startsidan':'بازگشت به صفحه اصلی',
'Bjud in godkända medarbetare och hantera åtkomst till 800 Grader.':'کارکنان مجاز را دعوت و دسترسی به 800 Grader را مدیریت کنید.','Kontrollerar inloggning och behörighet…':'در حال بررسی ورود و دسترسی…','Åtkomst saknas':'دسترسی ندارید','Du behöver vara inloggad som administratör.':'باید به‌عنوان مدیر وارد شوید.','Gå till inloggningen':'رفتن به صفحه ورود','Bjud in medarbetare':'دعوت کارکنان','Medarbetarens e-postadress':'ایمیل کارمند','Skicka inbjudan':'ارسال دعوت‌نامه','Medarbetare':'کارکنان','Uppdatera':'به‌روزرسانی','Inaktiverade medarbetare förlorar åtkomst till skyddad data. De kan aktiveras igen senare.':'کارکنان غیرفعال به داده‌های محافظت‌شده دسترسی ندارند و بعداً می‌توان آن‌ها را فعال کرد.','Laddar medarbetare…':'در حال بارگیری کارکنان…','Aktiv':'فعال','Inaktiverad':'غیرفعال','Inaktivera':'غیرفعال کردن','Aktivera':'فعال کردن','Ta bort':'حذف','Konto registrerat / inbjudet':'حساب ثبت‌شده / دعوت‌شده','Väntar på kontoregistrering':'در انتظار ثبت حساب','Mängd':'مقدار','Akut – lägg överst':'فوری – در ابتدای فهرست','Akut':'فوری','Fulla GN 1/2':'ظروف پر GN 1/2','Fulla GN 1/3':'ظروف پر GN 1/3','Tomatburkar att bereda:':'قوطی‌های گوجه برای آماده‌سازی:','Lagermål (preliminärt)':'هدف موجودی (موقت)','Egen enhet':'واحد دلخواه','Använd senast:':'استفاده از مقدار قبلی:','Inga pizzor markerade':'هیچ پیتزایی انتخاب نشده','Välj aktuella pizzor under Pizzor.':'پیتزاهای فعلی را در بخش پیتزاها انتخاب کنید.','Inga medarbetare tillagda.':'کارمندی اضافه نشده است.','Sparar i gemensamma listan…':'در حال ذخیره در فهرست مشترک…','Sparar ändring…':'در حال ذخیره تغییر…','Åtkomst uppdaterad.':'دسترسی به‌روزرسانی شد.','Loggar in…':'در حال ورود…',
"Margherita och Pepperoni finns alltid på menyn. Välj ytterligare två pizzor bland de andra.":"Margherita و Pepperoni همیشه در منو هستند. دو پیتزای دیگر انتخاب کنید.",
"Övriga pizzor – byt meny":"پیتزاهای دیگر – تغییر منو",
"Avmarkera först en av de två tillfälliga pizzorna för att kunna välja en annan.":"برای انتخاب پیتزای جدید ابتدا یکی از پیتزاهای چرخشی را لغو انتخاب کنید.",
"Valet sparas i denna webbläsare och används vid skapandet av morgondagens prepplista.":"انتخاب در این مرورگر ذخیره می‌شود و برای فهرست فردا استفاده می‌شود.",
"Alltid på menyn":"همیشه در منو",
"Aktuell pizza":"پیتزای فعلی",
"Ej aktuell":"غیرفعال",
"Fast pizza":"پیتزای ثابت",
"Markera som aktuell":"انتخاب به‌عنوان پیتزای فعلی"
},
it:{
'Hem':'Home','Mitt konto':'Il mio account','Dagens prepp':'Preparazioni di oggi','Morgondagens prepp':'Preparazioni di domani','Skapa prepplista':'Crea lista preparazioni','Pizzor':'Pizze','Recept':'Ricette','Deg':'Impasto','Prepp':'Preparazioni','Personal':'Personale','Kökshandboken':'Manuale di cucina',
'Öppna dagens arbetslista':'Apri la lista di oggi','Ingen lista publicerad för idag':'Nessuna lista pubblicata per oggi','Logga in via Mitt konto för att se prepplistan.':'Accedi da Il mio account per vedere la lista.','Kan inte visa gemensam status just nu.':'Stato condiviso non disponibile.','Temperaturer, tider och degblandning':'Temperature, tempi e impasto','Ingredienser och montering':'Ingredienti e assemblaggio','Lager, kantiner och morgondagens mål':'Scorte, contenitori e obiettivi di domani','Såser och beredningar':'Salse e preparazioni',
'Inventera på kvällen och publicera listan för nästa dag.':'Controlla le scorte la sera e pubblica la lista del giorno dopo.','Ingredienser från aktuella pizzor':'Ingredienti delle pizze attuali','Ingredienserna från de markerade pizzorna visas här. Kryssa i det som behöver preppas. Skriv mängd för det som ska preppas. Appen kommer ihåg senast valda enheten för varje ingrediens. Endast ingredienser med lagermål visar mål.':'Qui trovi gli ingredienti delle pizze selezionate. Seleziona quelli da preparare e inserisci la quantità. L’app ricorda l’ultima unità di misura usata per ciascun ingrediente. Gli obiettivi sono mostrati solo per gli ingredienti che li hanno.','Ändra aktuella pizzor':'Cambia le pizze attuali','Övrig prepp':'Altre preparazioni','Lägg till arbetsuppgifter för morgondagen, en per rad.':'Aggiungi i compiti per domani, uno per riga.','+ Lägg till uppgift':'+ Aggiungi compito','Kontrollera morgondagens lista':'Controlla la lista di domani','Bekräfta och publicera':'Conferma e pubblica','Tillbaka och ändra':'Torna a modificare','Publicera morgondagens lista':'Pubblica la lista di domani','Spara utkast':'Salva bozza','Ansluter till gemensamma prepplistor…':'Connessione alle liste condivise…','Importera tidigare listor från den här enheten':'Importa le liste precedenti da questo dispositivo','Gemensam prepplista · Sparas i Supabase och syns för inloggad personal.':'Lista condivisa · Salvata in Supabase e visibile al personale connesso.','Gemensam prepplista · Synkroniseras mellan personalens enheter.':'Lista condivisa · Sincronizzata sui dispositivi del personale.','Gemensam prepplista · Synkroniserad med Supabase.':'Lista condivisa · Sincronizzata con Supabase.','Ingen publicerad lista':'Nessuna lista pubblicata','Ej publicerad':'Non pubblicata','Pågår':'In corso','Klart':'Completato','Listan skapas kvällen före under Prepp.':'La lista viene creata la sera prima nella sezione Preparazioni.','Inga uppgifter att utföra.':'Nessun compito da svolgere.','Prepplista':'Lista preparazioni',
'Personalkonto':'Account personale','Logga in med din godkända e-postadress. Har du fått en inbjudan? Öppna länken i mejlet för att välja ditt lösenord.':'Accedi con il tuo indirizzo email autorizzato. Hai ricevuto un invito? Apri il link nell’email per scegliere la password.','E-postadress':'Indirizzo email','Lösenord':'Password','Logga in':'Accedi','Glömt lösenord?':'Password dimenticata?','Välj ditt lösenord':'Scegli la password','Välj ett personligt lösenord för ditt konto.':'Scegli una password personale per il tuo account.','Nytt lösenord':'Nuova password','Upprepa lösenord':'Ripeti password','Spara lösenord':'Salva password','Inloggad':'Accesso effettuato','Logga ut':'Esci','Administratör':'Amministratore','Medarbetare':'Dipendente','Hantera personal →':'Gestisci personale →','Tillbaka till startsidan':'Torna alla home',
'Bjud in godkända medarbetare och hantera åtkomst till 800 Grader.':'Invita il personale autorizzato e gestisci l’accesso a 800 Grader.','Kontrollerar inloggning och behörighet…':'Verifica di accesso e autorizzazioni…','Åtkomst saknas':'Accesso negato','Du behöver vara inloggad som administratör.':'Devi accedere come amministratore.','Gå till inloggningen':'Vai all’accesso','Bjud in medarbetare':'Invita personale','Medarbetarens e-postadress':'Email del dipendente','Skicka inbjudan':'Invia invito','Medarbetare':'Personale','Uppdatera':'Aggiorna','Inaktiverade medarbetare förlorar åtkomst till skyddad data. De kan aktiveras igen senare.':'Il personale disattivato perde l’accesso ai dati protetti. Puoi riattivarlo in seguito.','Laddar medarbetare…':'Caricamento personale…','Aktiv':'Attivo','Inaktiverad':'Disattivato','Inaktivera':'Disattiva','Aktivera':'Attiva','Ta bort':'Rimuovi','Konto registrerat / inbjudet':'Account registrato / invitato','Väntar på kontoregistrering':'In attesa di registrazione','Mängd':'Quantità','Akut – lägg överst':'Urgente – metti in cima','Akut':'Urgente','Fulla GN 1/2':'GN 1/2 pieni','Fulla GN 1/3':'GN 1/3 pieni','Tomatburkar att bereda:':'Barattoli di pomodoro da preparare:','Lagermål (preliminärt)':'Obiettivo scorte (provvisorio)','Egen enhet':'Unità personalizzata','Använd senast:':'Usa l’ultimo valore:','Inga pizzor markerade':'Nessuna pizza selezionata','Välj aktuella pizzor under Pizzor.':'Seleziona le pizze attuali nella sezione Pizze.','Inga medarbetare tillagda.':'Nessun dipendente aggiunto.','Sparar i gemensamma listan…':'Salvataggio nella lista condivisa…','Sparar ändring…':'Salvataggio modifiche…','Åtkomst uppdaterad.':'Accesso aggiornato.','Loggar in…':'Accesso in corso…',
"Margherita och Pepperoni finns alltid på menyn. Välj ytterligare två pizzor bland de andra.":"Margherita e Pepperoni sono sempre nel menù. Scegli altre due pizze.",
"Övriga pizzor – byt meny":"Altre pizze – cambia menù",
"Avmarkera först en av de två tillfälliga pizzorna för att kunna välja en annan.":"Deseleziona una delle due pizze a rotazione prima di sceglierne un'altra.",
"Valet sparas i denna webbläsare och används vid skapandet av morgondagens prepplista.":"La scelta viene salvata in questo browser e usata per la lista di domani.",
"Alltid på menyn":"Sempre nel menù",
"Aktuell pizza":"Pizza attuale",
"Ej aktuell":"Non attuale",
"Fast pizza":"Pizza fissa",
"Markera som aktuell":"Seleziona come attuale"
}
,is:{
 "Hem": "Heim",
 "Mitt konto": "Minn aðgangur",
 "Dagens prepp": "Undirbúningur dagsins",
 "Morgondagens prepp": "Undirbúningur morgundagsins",
 "Skapa prepplista": "Búa til undirbúningslista",
 "Pizzor": "Pizzur",
 "Recept": "Uppskriftir",
 "Deg": "Deig",
 "Prepp": "Undirbúningur",
 "Personal": "Starfsfólk",
 "Kökshandboken": "Handbók eldhússins",
 "Öppna dagens arbetslista": "Opna verkefnalista dagsins",
 "Ingen lista publicerad för idag": "Enginn listi birtur fyrir daginn í dag",
 "Logga in via Mitt konto för att se prepplistan.": "Skráðu þig inn á Minn aðgangur til að sjá undirbúningslistann.",
 "Kan inte visa gemensam status just nu.": "Ekki er hægt að sýna sameiginlega stöðu núna.",
 "Temperaturer, tider och degblandning": "Hitastig, tímasetningar og deigblöndun",
 "Ingredienser och montering": "Hráefni og samsetning",
 "Lager, kantiner och morgondagens mål": "Birgðir, bakkar og markmið morgundagsins",
 "Såser och beredningar": "Sósur og undirbúningur",
 "Inventera på kvällen och publicera listan för nästa dag.": "Taktu birgðastöðu um kvöldið og birtu lista fyrir næsta dag.",
 "Ingredienser från aktuella pizzor": "Hráefni í pizzum á matseðli",
 "Ändra aktuella pizzor": "Breyta pizzum á matseðli",
 "Övrig prepp": "Annar undirbúningur",
 "Lägg till arbetsuppgifter för morgondagen, en per rad.": "Bættu við verkefnum fyrir morgundaginn, einu í hverja línu.",
 "+ Lägg till uppgift": "+ Bæta við verkefni",
 "Kontrollera morgondagens lista": "Yfirfara lista morgundagsins",
 "Bekräfta och publicera": "Staðfesta og birta",
 "Tillbaka och ändra": "Til baka og breyta",
 "Publicera morgondagens lista": "Birta lista morgundagsins",
 "Spara utkast": "Vista drög",
 "Ansluter till gemensamma prepplistor…": "Tengist sameiginlegum undirbúningslistum…",
 "Importera tidigare listor från den här enheten": "Flytja inn eldri lista úr þessu tæki",
 "Ingen publicerad lista": "Enginn birtur listi",
 "Ej publicerad": "Ekki birt",
 "Pågår": "Í vinnslu",
 "Klart": "Lokið",
 "Listan skapas kvällen före under Prepp.": "Listinn er búinn til kvöldið áður undir Undirbúningur.",
 "Inga uppgifter att utföra.": "Engin verkefni til að vinna.",
 "Prepplista": "Undirbúningslisti",
 "Personalkonto": "Starfsmannaaðgangur",
 "Logga in med din godkända e-postadress. Har du fått en inbjudan? Öppna länken i mejlet för att välja ditt lösenord.": "Skráðu þig inn með samþykktu netfangi. Ef þú hefur fengið boð skaltu opna hlekkinn í tölvupóstinum til að velja lykilorð.",
 "E-postadress": "Netfang",
 "Lösenord": "Lykilorð",
 "Logga in": "Skrá inn",
 "Glömt lösenord?": "Gleymt lykilorð?",
 "Välj ditt lösenord": "Veldu lykilorð",
 "Välj ett personligt lösenord för ditt konto.": "Veldu lykilorð fyrir aðganginn þinn.",
 "Nytt lösenord": "Nýtt lykilorð",
 "Upprepa lösenord": "Endurtaktu lykilorð",
 "Spara lösenord": "Vista lykilorð",
 "Inloggad": "Innskráð(ur)",
 "Logga ut": "Skrá út",
 "Administratör": "Stjórnandi",
 "Medarbetare": "Starfsfólk",
 "Hantera personal →": "Umsjón með starfsfólki →",
 "Tillbaka till startsidan": "Til baka á forsíðu",
 "Bjud in godkända medarbetare och hantera åtkomst till 800 Grader.": "Bjóddu starfsfólki og stýrðu aðgangi að 800 Grader.",
 "Kontrollerar inloggning och behörighet…": "Athuga innskráningu og heimildir…",
 "Åtkomst saknas": "Enginn aðgangur",
 "Du behöver vara inloggad som administratör.": "Þú þarft að vera skráð(ur) inn sem stjórnandi.",
 "Gå till inloggningen": "Fara í innskráningu",
 "Bjud in medarbetare": "Bjóða starfsmanni",
 "Medarbetarens e-postadress": "Netfang starfsmanns",
 "Skicka inbjudan": "Senda boð",
 "Uppdatera": "Uppfæra",
 "Laddar medarbetare…": "Hleð starfsmönnum…",
 "Aktiv": "Virkt",
 "Inaktiverad": "Óvirkt",
 "Inaktivera": "Gera óvirkt",
 "Aktivera": "Virkja",
 "Ta bort": "Fjarlægja",
 "Konto registrerat / inbjudet": "Aðgangur skráður / boð sent",
 "Väntar på kontoregistrering": "Bíður eftir stofnun aðgangs",
 "Mängd": "Magn",
 "Akut – lägg överst": "Brýnt – setja efst",
 "Akut": "Brýnt",
 "Fulla GN 1/2": "Fullir GN 1/2 bakkar",
 "Fulla GN 1/3": "Fullir GN 1/3 bakkar",
 "Tomatburkar att bereda:": "Tómatdósir til undirbúnings:",
 "Lagermål (preliminärt)": "Birgðamarkmið (til bráðabirgða)",
 "Egen enhet": "Eigin eining",
 "Använd senast:": "Síðast notað:",
 "Inga pizzor markerade": "Engar pizzur valdar",
 "Välj aktuella pizzor under Pizzor.": "Veldu pizzur undir Pizzur.",
 "Inga medarbetare tillagda.": "Engum starfsmönnum hefur verið bætt við.",
 "Sparar i gemensamma listan…": "Vista á sameiginlegum lista…",
 "Sparar ändring…": "Vista breytingu…",
 "Åtkomst uppdaterad.": "Aðgangur uppfærður.",
 "Loggar in…": "Skrái inn…",
 "Övriga pizzor – byt meny": "Aðrar pizzur – breyta matseðli",
 "Alltid på menyn": "Alltaf á matseðli",
 "Aktuell pizza": "Pizza á matseðli",
 "Ej aktuell": "Ekki á matseðli",
 "Fast pizza": "Föst pizza",
 "Markera som aktuell": "Velja á matseðil"
}
};

/* Recipe pages: interface and cooking instructions. Product names remain as supplied. */
Object.assign(dictionaries.en,{"Antal batcher":"Number of batches","Tänk på":"Important","Gör så här":"Method","← Alla recept":"← All recipes","Ger cirka":"Makes approximately","liter.":"litres.","Efter smak":"To taste","Färsk basilika, blad och mjuka stjälkar":"Färsk basilika, leaves and tender stems","Finriven parmesan":"Finely grated parmesan","Små vitlöksklyftor":"Small garlic cloves","Mjölken och såsen bränner lätt fast. Rör längs grytans botten hela tiden medan du värmer mjölken och när såsen sjuder.":"Milk and sauce can scorch easily. Stir continuously along the bottom of the pot while heating the milk and simmering the sauce.","Värm mjölken. Smält smöret i en annan gryta.":"Heat the milk. Melt the butter in a separate pot.","Vispa ner mjölet i smöret och fräs i 1–2 minuter.":"Whisk the flour into the butter and cook for 1–2 minutes.","Vispa ner den varma mjölken lite i taget. Låt sjuda under omrörning tills såsen tjocknar.":"Gradually whisk in the warm milk. Simmer while stirring until the sauce thickens.","Ta grytan från värmen. Rör ner riven cheddar tills den smält. Tillsätt pickle juice och salt.":"Remove the pot from the heat. Stir in grated cheddar until melted. Add pickle juice and salt.","Börja med":"Start with","liter olja totalt. Tillsätt mer om det behövs tills peston går lätt genom flaskans munstycke. Konsistensen avgör slutvolymen.":"litre of oil in total. Add more if needed until the pesto flows easily through the bottle nozzle. The consistency determines the final yield.","Mixa vitlöken med lite av oljan.":"Blend the garlic with a little of the oil.","Tillsätt basilikan och resten av startmängden olja i omgångar. Mixa kort.":"Add the basil and the remaining starting amount of oil in batches. Blend briefly.","Rör ner parmesanen. Smaka av med citronsaft och salt. Justera konsistensen med mer olja vid behov.":"Stir in the parmesan. Season with lemon juice and salt. Add more oil if needed to adjust consistency.","ca":"approx."});
Object.assign(dictionaries.fa,{"Antal batcher":"تعداد بچ‌ها","Tänk på":"توجه","Gör så här":"طرز تهیه","← Alla recept":"← همه دستورها","Ger cirka":"حجم تقریبی","liter.":"لیتر.","Efter smak":"به میزان دلخواه","Färsk basilika, blad och mjuka stjälkar":"Färsk basilika، برگ‌ها و ساقه‌های نرم","Finriven parmesan":"پارمزان ریز رنده‌شده","Små vitlöksklyftor":"حبه‌های کوچک سیر","Mjölken och såsen bränner lätt fast. Rör längs grytans botten hela tiden medan du värmer mjölken och när såsen sjuder.":"شیر و سس به‌راحتی ته می‌گیرند. هنگام گرم کردن شیر و جوش آرام سس، کف قابلمه را مرتب هم بزنید.","Värm mjölken. Smält smöret i en annan gryta.":"شیر را گرم کنید. کره را در قابلمه دیگری آب کنید.","Vispa ner mjölet i smöret och fräs i 1–2 minuter.":"آرد را با همزن دستی به کره اضافه کنید و ۱ تا ۲ دقیقه تفت دهید.","Vispa ner den varma mjölken lite i taget. Låt sjuda under omrörning tills såsen tjocknar.":"شیر گرم را کم‌کم با همزن اضافه کنید. با هم زدن روی حرارت ملایم بپزید تا سس غلیظ شود.","Ta grytan från värmen. Rör ner riven cheddar tills den smält. Tillsätt pickle juice och salt.":"قابلمه را از روی حرارت بردارید. چدار رنده‌شده را هم بزنید تا ذوب شود. آب خیارشور و نمک را اضافه کنید.","Börja med":"ابتدا از","liter olja totalt. Tillsätt mer om det behövs tills peston går lätt genom flaskans munstycke. Konsistensen avgör slutvolymen.":"لیتر روغن در مجموع شروع کنید. در صورت نیاز اضافه کنید تا پستو به‌راحتی از نازل بطری خارج شود. غلظت، حجم نهایی را تعیین می‌کند.","Mixa vitlöken med lite av oljan.":"سیر را با کمی از روغن مخلوط کنید.","Tillsätt basilikan och resten av startmängden olja i omgångar. Mixa kort.":"ریحان و باقی مقدار اولیه روغن را در چند مرحله اضافه کنید. کوتاه مخلوط کنید.","Rör ner parmesanen. Smaka av med citronsaft och salt. Justera konsistensen med mer olja vid behov.":"پارمزان را اضافه و مخلوط کنید. با آب‌لیمو و نمک مزه را تنظیم کنید. در صورت نیاز برای تنظیم غلظت روغن بیشتری بیفزایید.","ca":"حدود"});
Object.assign(dictionaries.it,{"Antal batcher":"Numero di batch","Tänk på":"Attenzione","Gör så här":"Procedimento","← Alla recept":"← Tutte le ricette","Ger cirka":"Resa circa","liter.":"litri.","Efter smak":"A piacere","Färsk basilika, blad och mjuka stjälkar":"Färsk basilika, foglie e gambi teneri","Finriven parmesan":"Parmesan grattugiato finemente","Små vitlöksklyftor":"Spicchi piccoli di aglio","Mjölken och såsen bränner lätt fast. Rör längs grytans botten hela tiden medan du värmer mjölken och när såsen sjuder.":"Il latte e la salsa si attaccano facilmente. Mescola continuamente sul fondo della pentola mentre scaldi il latte e fai sobbollire la salsa.","Värm mjölken. Smält smöret i en annan gryta.":"Scalda il latte. Sciogli il burro in un'altra pentola.","Vispa ner mjölet i smöret och fräs i 1–2 minuter.":"Incorpora la farina al burro con una frusta e cuoci per 1–2 minuti.","Vispa ner den varma mjölken lite i taget. Låt sjuda under omrörning tills såsen tjocknar.":"Aggiungi gradualmente il latte caldo mescolando con una frusta. Fai sobbollire continuando a mescolare finché la salsa si addensa.","Ta grytan från värmen. Rör ner riven cheddar tills den smält. Tillsätt pickle juice och salt.":"Togli la pentola dal fuoco. Incorpora il cheddar grattugiato finché si scioglie. Aggiungi pickle juice e sale.","Börja med":"Inizia con","liter olja totalt. Tillsätt mer om det behövs tills peston går lätt genom flaskans munstycke. Konsistensen avgör slutvolymen.":"litro di olio in totale. Aggiungine altro se necessario finché il pesto passa facilmente dal beccuccio della bottiglia. La consistenza determina la resa finale.","Mixa vitlöken med lite av oljan.":"Frulla l'aglio con un po' d'olio.","Tillsätt basilikan och resten av startmängden olja i omgångar. Mixa kort.":"Aggiungi il basilico e il resto della quantità iniziale di olio in più riprese. Frulla brevemente.","Rör ner parmesanen. Smaka av med citronsaft och salt. Justera konsistensen med mer olja vid behov.":"Incorpora il parmigiano. Regola il sapore con succo di limone e sale. Aggiungi altro olio se necessario per regolare la consistenza.","ca":"circa"});
Object.assign(dictionaries.is,{"Antal batcher":"Fjöldi skammta","Tänk på":"Athugið","Gör så här":"Aðferð","← Alla recept":"← Allar uppskriftir","Ger cirka":"Gefur um það bil","liter.":"lítra.","Efter smak":"Eftir smekk","Färsk basilika, blad och mjuka stjälkar":"Färsk basilika, blöð og mjúkir stilkar","Finriven parmesan":"Fínrifinn parmesan","Små vitlöksklyftor":"Litlir hvítlauksgeirar","Mjölken och såsen bränner lätt fast. Rör längs grytans botten hela tiden medan du värmer mjölken och när såsen sjuder.":"Mjólk og sósa brenna auðveldlega við. Hrærið stöðugt við botn pottsins þegar mjólkin er hituð og sósan látin malla.","Värm mjölken. Smält smöret i en annan gryta.":"Hitið mjólkina. Bræðið smjörið í öðrum potti.","Vispa ner mjölet i smöret och fräs i 1–2 minuter.":"Pískið hveitinu saman við smjörið og hitið í 1–2 mínútur.","Vispa ner den varma mjölken lite i taget. Låt sjuda under omrörning tills såsen tjocknar.":"Pískið heitri mjólkinni smám saman út í. Látið malla og hrærið þar til sósan þykknar.","Ta grytan från värmen. Rör ner riven cheddar tills den smält. Tillsätt pickle juice och salt.":"Takið pottinn af hitanum. Hrærið rifnum cheddar saman við þar til hann bráðnar. Bætið við pickle juice og salti.","Börja med":"Byrjið með","liter olja totalt. Tillsätt mer om det behövs tills peston går lätt genom flaskans munstycke. Konsistensen avgör slutvolymen.":"lítra af olíu alls. Bætið við eftir þörfum þar til pestóið rennur auðveldlega úr stút flöskunnar. Áferðin ræður lokaútmáli.","Mixa vitlöken med lite av oljan.":"Maukið hvítlaukinn með smávegis af olíunni.","Tillsätt basilikan och resten av startmängden olja i omgångar. Mixa kort.":"Bætið basilíkunni og afganginum af upphafsmagni olíunnar við í skömmtum. Maukið stutt.","Rör ner parmesanen. Smaka av med citronsaft och salt. Justera konsistensen med mer olja vid behov.":"Hrærið parmesan saman við. Bragðbætið með sítrónusafa og salti. Bætið við olíu eftir þörfum til að stilla áferðina.","ca":"um"});

/* EU allergens: labels and verification workflow. */
Object.assign(dictionaries.en,{"Allergener":"Allergens","Spannmål som innehåller gluten":"Cereals containing gluten","Kräftdjur":"Crustaceans","Ägg":"Eggs","Fisk":"Fish","Jordnötter":"Peanuts","Sojabönor":"Soybeans","Mjölk":"Milk","Nötter":"Tree nuts","Selleri":"Celery","Senap":"Mustard","Sesamfrön":"Sesame seeds","Svaveldioxid och sulfiter":"Sulphur dioxide and sulphites","Lupin":"Lupin","Blötdjur":"Molluscs","Kontrollerad allergeninformation":"Verified allergen information","Ej kontrollerad – verifiera mot råvarornas produktblad":"Not verified – check supplier ingredient specifications","Inga av de 14 allergengrupperna markerade i kontrollerat recept":"None of the 14 allergen groups marked in the verified recipe","Granska / redigera allergener":"Review / edit allergens","Utgå från EU:s 14 allergengrupper. Kontrollera samtliga ingredienser, såser och leverantörernas produktblad. Tomma kryss betyder inte allergenfri.":"Use the EU's 14 allergen groups. Check every ingredient, sauce and supplier specification. Unchecked boxes do not mean allergen-free."," Jag har kontrollerat alla ingredienser och eventuella sammansatta produkter mot aktuella produktblad.":" I have checked all ingredients and compound products against current supplier specifications.","Spara utkast":"Save draft","Godkänn allergener":"Approve allergens","Allergeninformationen är kontrollerad och sparad.":"Allergen information verified and saved.","Allergenutkast sparat – pizzan är ännu inte allergenkontrollerad.":"Allergen draft saved – the pizza is not yet verified.","Endast administratören kan ändra allergener.":"Only the administrator may edit allergens."});
Object.assign(dictionaries.fa,{"Allergener":"مواد حساسیت‌زا","Spannmål som innehåller gluten":"غلات حاوی گلوتن","Kräftdjur":"سخت‌پوستان","Ägg":"تخم‌مرغ","Fisk":"ماهی","Jordnötter":"بادام‌زمینی","Sojabönor":"سویا","Mjölk":"شیر","Nötter":"مغزهای درختی","Selleri":"کرفس","Senap":"خردل","Sesamfrön":"کنجد","Svaveldioxid och sulfiter":"دی‌اکسید گوگرد و سولفیت‌ها","Lupin":"لوپین","Blötdjur":"نرم‌تنان","Kontrollerad allergeninformation":"اطلاعات آلرژن بررسی‌شده","Ej kontrollerad – verifiera mot råvarornas produktblad":"بررسی نشده – مشخصات مواد اولیه تأمین‌کننده را بررسی کنید","Inga av de 14 allergengrupperna markerade i kontrollerat recept":"هیچ‌یک از ۱۴ گروه آلرژن در دستور بررسی‌شده علامت نخورده است","Granska / redigera allergener":"بررسی / ویرایش آلرژن‌ها","Utgå från EU:s 14 allergengrupper. Kontrollera samtliga ingredienser, såser och leverantörernas produktblad. Tomma kryss betyder inte allergenfri.":"از ۱۴ گروه آلرژن اتحادیه اروپا استفاده کنید. تمام مواد، سس‌ها و اطلاعات تأمین‌کنندگان را بررسی کنید. علامت نزدن به معنی بدون آلرژن بودن نیست."," Jag har kontrollerat alla ingredienser och eventuella sammansatta produkter mot aktuella produktblad.":" تمام مواد اولیه و محصولات ترکیبی را با مشخصات فعلی تأمین‌کنندگان بررسی کرده‌ام.","Spara utkast":"ذخیره پیش‌نویس","Godkänn allergener":"تأیید آلرژن‌ها","Allergeninformationen är kontrollerad och sparad.":"اطلاعات آلرژن بررسی و ذخیره شد.","Allergenutkast sparat – pizzan är ännu inte allergenkontrollerad.":"پیش‌نویس ذخیره شد – آلرژن‌های پیتزا هنوز تأیید نشده‌اند.","Endast administratören kan ändra allergener.":"فقط مدیر می‌تواند آلرژن‌ها را ویرایش کند."});
Object.assign(dictionaries.it,{"Allergener":"Allergeni","Spannmål som innehåller gluten":"Cereali contenenti glutine","Kräftdjur":"Crostacei","Ägg":"Uova","Fisk":"Pesce","Jordnötter":"Arachidi","Sojabönor":"Soia","Mjölk":"Latte","Nötter":"Frutta a guscio","Selleri":"Sedano","Senap":"Senape","Sesamfrön":"Semi di sesamo","Svaveldioxid och sulfiter":"Anidride solforosa e solfiti","Lupin":"Lupini","Blötdjur":"Molluschi","Kontrollerad allergeninformation":"Informazioni sugli allergeni verificate","Ej kontrollerad – verifiera mot råvarornas produktblad":"Non verificato – controllare le schede degli ingredienti dei fornitori","Inga av de 14 allergengrupperna markerade i kontrollerat recept":"Nessuno dei 14 gruppi di allergeni indicato nella ricetta verificata","Granska / redigera allergener":"Verifica / modifica allergeni","Utgå från EU:s 14 allergengrupper. Kontrollera samtliga ingredienser, såser och leverantörernas produktblad. Tomma kryss betyder inte allergenfri.":"Utilizza i 14 gruppi di allergeni UE. Controlla ingredienti, salse e schede dei fornitori. Le caselle non selezionate non significano privo di allergeni."," Jag har kontrollerat alla ingredienser och eventuella sammansatta produkter mot aktuella produktblad.":" Ho verificato tutti gli ingredienti e i prodotti composti sulle schede aggiornate dei fornitori.","Spara utkast":"Salva bozza","Godkänn allergener":"Approva allergeni","Allergeninformationen är kontrollerad och sparad.":"Informazioni sugli allergeni verificate e salvate.","Allergenutkast sparat – pizzan är ännu inte allergenkontrollerad.":"Bozza allergeni salvata – la pizza non è ancora verificata.","Endast administratören kan ändra allergener.":"Solo l'amministratore può modificare gli allergeni."});
Object.assign(dictionaries.is,{"Allergener":"Ofnæmisvaldar","Spannmål som innehåller gluten":"Kornvörur sem innihalda glúten","Kräftdjur":"Krabbadýr","Ägg":"Egg","Fisk":"Fiskur","Jordnötter":"Jarðhnetur","Sojabönor":"Sojabaunir","Mjölk":"Mjólk","Nötter":"Trjáhnetur","Selleri":"Sellerí","Senap":"Sinnep","Sesamfrön":"Sesamfræ","Svaveldioxid och sulfiter":"Brennisteinsdíoxíð og súlfít","Lupin":"Lúpína","Blötdjur":"Lindýr","Kontrollerad allergeninformation":"Staðfestar upplýsingar um ofnæmisvalda","Ej kontrollerad – verifiera mot råvarornas produktblad":"Óstaðfest – yfirfarið innihaldslýsingar birgja","Inga av de 14 allergengrupperna markerade i kontrollerat recept":"Enginn af 14 ofnæmisvaldahópunum merktur í yfirfarinni uppskrift","Granska / redigera allergener":"Yfirfara / breyta ofnæmisvöldum","Utgå från EU:s 14 allergengrupper. Kontrollera samtliga ingredienser, såser och leverantörernas produktblad. Tomma kryss betyder inte allergenfri.":"Notið 14 ofnæmisvaldahópa ESB. Yfirfarið öll hráefni, sósur og innihaldslýsingar birgja. Ómerkt þýðir ekki án ofnæmisvalda."," Jag har kontrollerat alla ingredienser och eventuella sammansatta produkter mot aktuella produktblad.":" Ég hef borið öll hráefni og samsettar vörur saman við gildandi innihaldslýsingar birgja.","Spara utkast":"Vista drög","Godkänn allergener":"Samþykkja ofnæmisvalda","Allergeninformationen är kontrollerad och sparad.":"Upplýsingar um ofnæmisvalda yfirfarnar og vistaðar.","Allergenutkast sparat – pizzan är ännu inte allergenkontrollerad.":"Drög að ofnæmisvöldum vistuð – pítsan er enn óstaðfest.","Endast administratören kan ändra allergener.":"Aðeins stjórnandi má breyta ofnæmisvöldum."});

/* Staff-facing unverified allergen status. */
Object.assign(dictionaries.en,{"Allergeninformation ej kontrollerad – fråga ansvarig":"Allergen information not verified – ask the person in charge"});
Object.assign(dictionaries.fa,{"Allergeninformation ej kontrollerad – fråga ansvarig":"اطلاعات آلرژن بررسی نشده است – از مسئول سؤال کنید"});
Object.assign(dictionaries.it,{"Allergeninformation ej kontrollerad – fråga ansvarig":"Informazioni sugli allergeni non verificate – chiedi al responsabile"});
Object.assign(dictionaries.is,{"Allergeninformation ej kontrollerad – fråga ansvarig":"Upplýsingar um ofnæmisvalda óstaðfestar – spyrjið ábyrgðaraðila"});

/* Homepage section titles and descriptions */
Object.assign(dictionaries.en,{"Dagens prepplista":"Today’s prep list","Dagens prepplista ↗":"Today’s prep list ↗","Förberedelser":"Preparations","Skapa en prepplista för nästa dag":"Create a prep list for the next day","Såser & beredningar":"Sauces & preparations","Temperaturer, tider & blandning":"Temperatures, timing & mixing","Ingredienser, allergener & montering":"Ingredients, allergens & assembly"});
Object.assign(dictionaries.fa,{"Dagens prepplista":"لیست آماده‌سازی امروز","Dagens prepplista ↗":"لیست آماده‌سازی امروز ↗","Förberedelser":"آماده‌سازی","Skapa en prepplista för nästa dag":"ایجاد فهرست آماده‌سازی برای روز بعد","Såser & beredningar":"سس‌ها و آماده‌سازی‌ها","Temperaturer, tider & blandning":"دما، زمان‌بندی و مخلوط کردن","Ingredienser, allergener & montering":"مواد اولیه، آلرژن‌ها و چیدمان"});
Object.assign(dictionaries.it,{"Dagens prepplista":"Lista preparazioni di oggi","Dagens prepplista ↗":"Lista preparazioni di oggi ↗","Förberedelser":"Preparazioni","Skapa en prepplista för nästa dag":"Crea una lista di preparazione per il giorno successivo","Såser & beredningar":"Salse e preparazioni","Temperaturer, tider & blandning":"Temperature, tempi e impasto","Ingredienser, allergener & montering":"Ingredienti, allergeni e assemblaggio"});
Object.assign(dictionaries.is,{"Dagens prepplista":"Undirbúningslisti dagsins","Dagens prepplista ↗":"Undirbúningslisti dagsins ↗","Förberedelser":"Undirbúningur","Skapa en prepplista för nästa dag":"Búa til undirbúningslista fyrir næsta dag","Såser & beredningar":"Sósur og undirbúningur","Temperaturer, tider & blandning":"Hitastig, tímasetningar og blöndun","Ingredienser, allergener & montering":"Hráefni, ofnæmisvaldar og samsetning"});

/* Staff information page labels */
Object.assign(dictionaries.en,{"Personalinformation":"Staff information","Telefonnummer, teknik och rutiner ↗":"Phone numbers, tech & procedures ↗","Viktiga nummer, teknik och praktiska instruktioner för personalen.":"Important contacts, technical information and practical staff instructions.","Viktiga telefonnummer":"Important phone numbers","Wi-Fi och teknik":"Wi-Fi & technology","Kassasystem och betalningar":"POS & payments","Drift och akuta rutiner":"Operations & emergencies","Ingen information tillagd ännu.":"No information added yet.","Lägg till information":"Add information","Redigera information":"Edit information","Kategori":"Category","Rubrik":"Title","Information (inga hemliga koder)":"Information (no secret codes)","Telefonnummer (valfritt)":"Phone number (optional)","Spara":"Save","Avbryt":"Cancel","Redigera":"Edit","Ta bort":"Delete","Spara inte kassakoder, larmkoder, lösenord eller andra hemliga inloggningsuppgifter på denna sida.":"Do not store POS codes, alarm codes, passwords or other secret credentials on this page."});
Object.assign(dictionaries.fa,{"Personalinformation":"اطلاعات کارکنان","Telefonnummer, teknik och rutiner ↗":"شماره تماس، فناوری و دستورالعمل‌ها ↗","Viktiga nummer, teknik och praktiska instruktioner för personalen.":"شماره‌های مهم، اطلاعات فنی و دستورالعمل‌های کاربردی کارکنان.","Viktiga telefonnummer":"شماره‌های مهم","Wi-Fi och teknik":"وای‌فای و فناوری","Kassasystem och betalningar":"صندوق و پرداخت‌ها","Drift och akuta rutiner":"عملیات و شرایط اضطراری","Ingen information tillagd ännu.":"هنوز اطلاعاتی ثبت نشده است.","Lägg till information":"افزودن اطلاعات","Redigera information":"ویرایش اطلاعات","Kategori":"دسته‌بندی","Rubrik":"عنوان","Information (inga hemliga koder)":"اطلاعات (بدون کد محرمانه)","Telefonnummer (valfritt)":"شماره تلفن (اختیاری)","Spara":"ذخیره","Avbryt":"انصراف","Redigera":"ویرایش","Ta bort":"حذف","Spara inte kassakoder, larmkoder, lösenord eller andra hemliga inloggningsuppgifter på denna sida.":"کد صندوق، کد دزدگیر، رمز عبور یا اطلاعات ورود محرمانه را در این صفحه ذخیره نکنید."});
Object.assign(dictionaries.it,{"Personalinformation":"Informazioni per il personale","Telefonnummer, teknik och rutiner ↗":"Numeri, tecnologia e procedure ↗","Viktiga nummer, teknik och praktiska instruktioner för personalen.":"Contatti importanti, informazioni tecniche e istruzioni pratiche per il personale.","Viktiga telefonnummer":"Numeri importanti","Wi-Fi och teknik":"Wi-Fi e tecnologia","Kassasystem och betalningar":"Cassa e pagamenti","Drift och akuta rutiner":"Operatività ed emergenze","Ingen information tillagd ännu.":"Nessuna informazione aggiunta.","Lägg till information":"Aggiungi informazioni","Redigera information":"Modifica informazioni","Kategori":"Categoria","Rubrik":"Titolo","Information (inga hemliga koder)":"Informazioni (senza codici segreti)","Telefonnummer (valfritt)":"Numero di telefono (facoltativo)","Spara":"Salva","Avbryt":"Annulla","Redigera":"Modifica","Ta bort":"Elimina","Spara inte kassakoder, larmkoder, lösenord eller andra hemliga inloggningsuppgifter på denna sida.":"Non salvare codici della cassa, codici d'allarme, password o altre credenziali riservate in questa pagina."});
Object.assign(dictionaries.is,{"Personalinformation":"Starfsmannaupplýsingar","Telefonnummer, teknik och rutiner ↗":"Símanúmer, tækni og verklag ↗","Viktiga nummer, teknik och praktiska instruktioner för personalen.":"Mikilvæg símanúmer, tæknilegar upplýsingar og verklagsleiðbeiningar fyrir starfsfólk.","Viktiga telefonnummer":"Mikilvæg símanúmer","Wi-Fi och teknik":"Wi-Fi og tækni","Kassasystem och betalningar":"Kassakerfi og greiðslur","Drift och akuta rutiner":"Rekstur og neyðarferlar","Ingen information tillagd ännu.":"Engum upplýsingum hefur verið bætt við.","Lägg till information":"Bæta við upplýsingum","Redigera information":"Breyta upplýsingum","Kategori":"Flokkur","Rubrik":"Titill","Information (inga hemliga koder)":"Upplýsingar (engar leynikóðar)","Telefonnummer (valfritt)":"Símanúmer (valfrjálst)","Spara":"Vista","Avbryt":"Hætta við","Redigera":"Breyta","Ta bort":"Eyða","Spara inte kassakoder, larmkoder, lösenord eller andra hemliga inloggningsuppgifter på denna sida.":"Ekki vista kassakóða, viðvörunarkóða, lykilorð eða önnur leynileg innskráningargögn hér."});
const originalText=new WeakMap(),lastRendered=new WeakMap(),originalAttr=new WeakMap(),lastAttr=new WeakMap();
let lang='sv',observer=null,busy=false;
const excluded='.ingredient-name,.task-name,#pizza-names,.email,#identity,.pizza-name,.price,[data-no-translate],code,.recipe-link';
function preserve(node){let el=node.parentElement;return !!(el&&el.closest(excluded));}
function dynamic(value){
 const dict=dictionaries[lang]||{};
 if(dict[value])return dict[value];
 if(lang==='sv')return value;
 const r=[
 [/^(\d+) av (\d+) klara$/,lang==='en'?'$1 of $2 completed':lang==='fa'?'$1 از $2 انجام‌شده':lang==='is'?'$1 af $2 lokið':'$1 di $2 completati'],
 [/^(\d+) uppgifter$/,lang==='en'?'$1 tasks':lang==='fa'?'$1 کار':lang==='is'?'$1 verkefni':'$1 attività'],
 [/^(\d+) av 4 pizzor aktuella$/,lang==='en'?'$1 of 4 current pizzas':lang==='fa'?'$1 از 4 پیتزای فعلی':lang==='is'?'$1 af 4 pizzum á matseðli':'$1 di 4 pizze attuali'],
 [/^För (.+)$/,lang==='en'?'For $1':lang==='fa'?'برای $1':lang==='is'?'Fyrir $1':'Per $1'],
 [/^(\d+) uppgifter för (.+)$/,lang==='en'?'$1 tasks for $2':lang==='fa'?'$1 کار برای $2':lang==='is'?'$1 verkefni fyrir $2':'$1 attività per $2'],
 [/^(\d+) ingrediens\(er\) saknar mängd\. Du kan ändå publicera\.$/,lang==='en'?'$1 ingredient(s) have no quantity. You can still publish.':lang==='fa'?'$1 مورد بدون مقدار است. همچنان می‌توانید منتشر کنید.':lang==='is'?'$1 hráefni vantar magn. Þú getur samt birt listann.':'$1 ingredienti senza quantità. Puoi comunque pubblicare.']
 ];
 for(const [re,repl] of r)if(re.test(value))return value.replace(re,repl);
 return value;
}
function translateText(node){
 if(!node.parentElement||preserve(node))return;
 let source=originalText.get(node);
 const current=node.nodeValue||'';
 if(source===undefined||current!==lastRendered.get(node)){source=current;originalText.set(node,source)}
 const match=/^(\s*)([\s\S]*?)(\s*)$/.exec(source);if(!match)return;
 const target=match[1]+dynamic(match[2])+match[3];
 if(node.nodeValue!==target)node.nodeValue=target;lastRendered.set(node,target);
}
function translateAttrs(el){
 if(el.closest(excluded))return;
 for(const attr of ['placeholder','aria-label','title']){
  if(!el.hasAttribute(attr))continue;
  const key=attr+'|'+el.tagName;
  let cache=originalAttr.get(el);if(!cache){cache={};originalAttr.set(el,cache)}
  const value=el.getAttribute(attr);let last=lastAttr.get(el);if(!last){last={};lastAttr.set(el,last)}if(!(key in cache)||value!==last[key])cache[key]=value;
  const target=dynamic(cache[key]);if(target!==value)el.setAttribute(attr,target);last[key]=target;
 }
}
function walk(root){
 if(root.nodeType===3){translateText(root);return}
 if(root.nodeType!==1&&root.nodeType!==9&&root.nodeType!==11)return;
 if(root.nodeType===1&&root.matches('script,style,noscript,svg'))return;
 if(root.nodeType===1)translateAttrs(root);
 const iterator=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);
 let node;while(node=iterator.nextNode()){
  if(node.nodeType===3)translateText(node);
  else if(node.nodeType===1&&!node.matches('script,style,noscript,svg'))translateAttrs(node);
 }
}
function render(){
 document.documentElement.lang=lang;
 document.documentElement.dir=lang==='fa'?'rtl':'ltr';
 document.querySelectorAll('.ingredient-row,.stock-controls,#tasks .task,#pizza-names').forEach(el=>{el.dir='ltr'});
 const select=document.querySelector('#language-choice');if(select)select.value=lang;
 if(observer)observer.disconnect();
 walk(document.body);
 if(observer)observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','aria-label','title']});
}
async function persist(value){
 try{
  const {createClient}=await import('https://esm.sh/@supabase/supabase-js@2.58.0');
  const sb=createClient('https://rqsnikwztvdkkzgzhjnc.supabase.co','sb_publishable_HSbjnpo0bxgl35sWqq2c8A_2iSDEbh4',{auth:{persistSession:true,autoRefreshToken:true}});
  const {data:{user}}=await sb.auth.getUser();if(!user)return;
  await sb.from('staff_members').update({preferred_language:value}).eq('user_id',user.id);
 }catch(e){console.warn('Språkinställningen kunde inte synkroniseras',e)}
}
async function loadPreference(){
 try{
  const {createClient}=await import('https://esm.sh/@supabase/supabase-js@2.58.0');
  const sb=createClient('https://rqsnikwztvdkkzgzhjnc.supabase.co','sb_publishable_HSbjnpo0bxgl35sWqq2c8A_2iSDEbh4',{auth:{persistSession:true,autoRefreshToken:true}});
  const {data:{user}}=await sb.auth.getUser();if(!user)return;
  const {data}=await sb.from('staff_members').select('preferred_language').eq('user_id',user.id).maybeSingle();
  const remote=data?.preferred_language;
  if(options.some(x=>x[0]===remote)&&!localStorage.getItem(KEY)){lang=remote;localStorage.setItem(KEY,lang);render()}
 }catch(e){console.warn('Språkinställningen kunde inte hämtas',e)}
}
function init(){
 const mobileStyle=document.createElement('style');
 mobileStyle.textContent='@media(max-width:600px){header{box-sizing:border-box;min-width:0!important;max-width:100%;gap:8px!important;padding:10px 12px!important}header>strong{display:none!important}header>img{width:72px!important;height:48px!important;max-width:24vw;flex:0 0 auto!important}header>label[data-no-translate]{min-width:0!important;flex:0 1 122px!important;margin-left:auto!important}header #language-choice{width:100%;max-width:100%!important}header>.account{margin-left:auto!important}body{max-width:100%;overflow-x:clip}}';
 document.head.appendChild(mobileStyle);
 try{const saved=localStorage.getItem(KEY);if(options.some(x=>x[0]===saved))lang=saved}catch{}
 const group=document.createElement('label');group.style.cssText='display:flex;align-items:center;gap:7px;margin-left:auto;font-size:12px;flex-shrink:0;max-width:45%';group.setAttribute('data-no-translate','');
 const select=document.createElement('select');select.id='language-choice';select.setAttribute('aria-label','Språk / Language');select.style.cssText='min-width:0;max-width:100%;border:1px solid #bbb;background:#fff;color:#111;padding:8px 7px;border-radius:8px;font-size:13px;font-weight:600';
 for(const [value,name]of options){const opt=document.createElement('option');opt.value=value;opt.textContent=name;select.appendChild(opt)}
 group.appendChild(select);
 const header=document.querySelector('header');
 if(header)header.appendChild(group);else document.body.prepend(group);
 select.onchange=()=>{lang=select.value;try{localStorage.setItem(KEY,lang)}catch{}render();persist(lang)};
 observer=new MutationObserver(records=>{if(busy)return;busy=true;observer.disconnect();try{for(const r of records){if(r.type==='characterData')walk(r.target);else if(r.type==='attributes')translateAttrs(r.target);else for(const n of r.addedNodes)walk(n);}}
 finally{observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','aria-label','title']});busy=false}});
 render();loadPreference();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();