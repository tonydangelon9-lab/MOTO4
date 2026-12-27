/* ============================================================
   MOTO4 LATIN CUP · Selector de idioma (ES / EN / PT)
   ------------------------------------------------------------
   - Un solo archivo compartido por todas las paginas.
   - Español es el idioma base (castellano). Lo que no este en el
     diccionario simplemente queda en español.
   - Para corregir una traduccion: buscar el texto y editar
     su "en" (ingles) o "pt" (portugues).
   ============================================================ */
(function(){
var D = {
"Grilla 2027":{en:"2027 Grid",pt:"Grid 2027"},
"17 pilotos de 10 países.":{en:"17 riders from 10 countries.",pt:"17 pilotos de 10 países."},
"La grilla 2027: 17 pilotos.":{en:"The 2027 grid: 17 riders.",pt:"O grid 2027: 17 pilotos."},
"Edad de cada piloto al 2 de abril de 2027.":{en:"Each rider's age on April 2, 2027.",pt:"Idade de cada piloto em 2 de abril de 2027."},
"20 años":{en:"20 years old",pt:"20 anos"},
"Ranking 2025":{en:"2025 Standings",pt:"Ranking 2025"},
"Campeón 2026":{en:"2026 Champion",pt:"Campeão 2026"},
"Campeón 2025":{en:"2025 Champion",pt:"Campeão 2025"},
"Los 10 primeros de la clasificación final de la temporada 2025.":{en:"Top 10 of the final 2025 season standings.",pt:"Os 10 primeiros da classificação final da temporada 2025."},
"Temporada 2025 · Clasificación final publicada por @moto4latin · San Juan Villicum, 16 de noviembre de 2025.":{en:"2025 season · Final standings published by @moto4latin · San Juan Villicum, November 16, 2025.",pt:"Temporada 2025 · Classificação final publicada por @moto4latin · San Juan Villicum, 16 de novembro de 2025."},

/* Ranking 2027 (26-dic-2026) */
"Ranking":{en:"Standings",pt:"Ranking"},
"Ranking 2027":{en:"2027 Standings",pt:"Ranking 2027"},
"Temporadas 2027 y 2026.":{en:"2027 and 2026 seasons.",pt:"Temporadas 2027 e 2026."},
"FIM Latin America":{en:"FIM Latin America",pt:"FIM Latin America"},
"Elige la temporada.":{en:"Choose the season.",pt:"Escolha a temporada."},
"Temporada 2027 · Todavía no se corrió ninguna carrera: todos los pilotos están en cero. La primera fecha es en Goiânia, del 2 al 4 de abril.":{en:"2027 season · No races have been run yet: every rider is on zero. The first round is in Goiânia, April 2-4.",pt:"Temporada 2027 · Ainda não houve nenhuma corrida: todos os pilotos estão com zero. A primeira etapa é em Goiânia, de 2 a 4 de abril."},
"Clasificación general final de la temporada 2026.":{en:"Final overall standings of the 2026 season.",pt:"Classificação geral final da temporada 2026."},

/* Calendario provisorio 2027 (26-dic-2026) */
"FIM Latin America · Temporada 2027":{en:"FIM Latin America · 2027 Season",pt:"FIM Latin America · Temporada 2027"},
"Calendario provisorio · Seis fechas · 3 en Brasil y 3 en Argentina · Road to MotoGP.":{en:"Provisional calendar · Six rounds · 3 in Brazil and 3 in Argentina · Road to MotoGP.",pt:"Calendário provisório · Seis etapas · 3 no Brasil e 3 na Argentina · Road to MotoGP."},
"Temporada anterior":{en:"Previous season",pt:"Temporada anterior"},
"Confirmada":{en:"Confirmed",pt:"Confirmada"},
"Gran Final · Brasil":{en:"Grand Final · Brazil",pt:"Grande Final · Brasil"},
"2–4 ABR · Junto a MotoGP":{en:"APR 2–4 · Alongside MotoGP",pt:"2–4 ABR · Junto com a MotoGP"},
"9–11 ABR · Junto a MotoGP":{en:"APR 9–11 · Alongside MotoGP",pt:"9–11 ABR · Junto com a MotoGP"},
"14–16 MAY":{en:"MAY 14–16",pt:"14–16 MAI"},
"20–22 AGO":{en:"AUG 20–22",pt:"20–22 AGO"},
"22–24 OCT · Sede por confirmar":{en:"OCT 22–24 · Venue to be confirmed",pt:"22–24 OUT · Sede a confirmar"},
"19–21 NOV · Sede por confirmar":{en:"NOV 19–21 · Venue to be confirmed",pt:"19–21 NOV · Sede a confirmar"},
"Las 6 fechas de la temporada 2027.":{en:"The 6 rounds of the 2027 season.",pt:"As 6 etapas da temporada 2027."},

/* Portada y noticia Pilotos 2027 (26-dic-2026) */
"Temporada 2027":{en:"2027 Season",pt:"Temporada 2027"},
"17 pilotos · 10 países":{en:"17 riders · 10 countries",pt:"17 pilotos · 10 países"},
"Ellos son los pilotos de la Mobil Moto4 Latin Cup 2027. Nos vemos en Goiânia, del 2 al 4 de abril.":{en:"Meet the riders of the 2027 Mobil Moto4 Latin Cup. See you in Goiânia, April 2-4.",pt:"Estes são os pilotos da Mobil Moto4 Latin Cup 2027. Nos vemos em Goiânia, de 2 a 4 de abril."},
"Ver la noticia":{en:"Read the news",pt:"Ver a notícia"},
"La grilla 2026: 16 talentos.":{en:"The 2026 grid: 16 talents.",pt:"O grid 2026: 16 talentos."},
"Los pilotos 2027 y toda la temporada 2026.":{en:"The 2027 riders and the whole 2026 season.",pt:"Os pilotos 2027 e toda a temporada 2026."},
"Estos son los 17 pilotos de la Mobil Moto4 Latin Cup 2027":{en:"Meet the 17 riders of the 2027 Mobil Moto4 Latin Cup",pt:"Estes são os 17 pilotos da Mobil Moto4 Latin Cup 2027"},
"La grilla 2027 reúne a 17 pilotos de 10 países. La temporada empieza en Goiânia, del 2 al 4 de abril.":{en:"The 2027 grid brings together 17 riders from 10 countries. The season starts in Goiânia, April 2-4.",pt:"O grid 2027 reúne 17 pilotos de 10 países. A temporada começa em Goiânia, de 2 a 4 de abril."},
"La Mobil Moto4 Latin Cup ya tiene a sus pilotos para la temporada 2027: 17 pilotos de 10 países.":{en:"The Mobil Moto4 Latin Cup has its riders for the 2027 season: 17 riders from 10 countries.",pt:"A Mobil Moto4 Latin Cup já tem seus pilotos para a temporada 2027: 17 pilotos de 10 países."},
"Nos vemos en Goiânia, del 2 al 4 de abril.":{en:"See you in Goiânia, April 2-4.",pt:"Nos vemos em Goiânia, de 2 a 4 de abril."},
"Entre paréntesis, la edad de cada piloto al 2 de abril de 2027.":{en:"In brackets, each rider's age on April 2, 2027.",pt:"Entre parênteses, a idade de cada piloto em 2 de abril de 2027."},
"Argentina":{en:"Argentina",pt:"Argentina"},
"Colombia":{en:"Colombia",pt:"Colômbia"},
"Costa Rica":{en:"Costa Rica",pt:"Costa Rica"},
"Ecuador":{en:"Ecuador",pt:"Equador"},
"España":{en:"Spain",pt:"Espanha"},
"Francia":{en:"France",pt:"França"},
"Paraguay":{en:"Paraguay",pt:"Paraguai"},

/* Portada Campeón 2026 y ranking final (07-dic-2026) */
"Temporada 2026":{en:"2026 Season",pt:"Temporada 2026"},
"Campeón":{en:"Champion",pt:"Campeão"},
"🇪🇨 Ecuador":{en:"🇪🇨 Ecuador",pt:"🇪🇨 Equador"},
"Campeón de la Mobil Moto4 Latin Cup 2026. Aseguró el título en Goiânia el 5 de diciembre, con una carrera por delante.":{en:"2026 Mobil Moto4 Latin Cup champion. He sealed the title in Goiânia on December 5, with one race to go.",pt:"Campeão da Mobil Moto4 Latin Cup 2026. Garantiu o título em Goiânia em 5 de dezembro, com uma corrida de antecedência."},
"Ver ranking 2026":{en:"See 2026 standings",pt:"Ver ranking 2026"},
"Noticias de la final":{en:"News from the final",pt:"Notícias da final"},
"La final de Goiânia y toda la temporada.":{en:"The Goiânia final and the whole season.",pt:"A final de Goiânia e toda a temporada."},
"Clasificación general final de la temporada.":{en:"Final overall standings of the season.",pt:"Classificação geral final da temporada."},
"Clase Moto4 · Honda · Fuente oficial FIM Latin America · Clasificación final tras las Rondas 12-13 · Goiânia, 6 de diciembre de 2026.":{en:"Moto4 class · Honda · Official FIM Latin America source · Final standings after Rounds 12-13 · Goiânia, December 6, 2026.",pt:"Categoria Moto4 · Honda · Fonte oficial FIM Latin America · Classificação final após as Etapas 12-13 · Goiânia, 6 de dezembro de 2026."},

/* Seletiva Brasil 2027 - home page (25-oct-2026) */
"Seletiva Brasil":{en:"Seletiva Brasil",pt:"Seletiva Brasil"},
"Seletiva Brasil · 2 cupos":{en:"Seletiva Brasil · 2 spots",pt:"Seletiva Brasil · 2 vagas"},
"Solo pilotos de Brasil · Inscripciones abiertas":{en:"Brazilian riders only · Registration open",pt:"Somente pilotos do Brasil · Inscrições abertas"},
"2 cupos · 17 y 18 de noviembre.":{en:"2 spots · November 17-18.",pt:"2 vagas · 17 e 18 de novembro."},
"Seletiva Brasil · 17 y 18 de noviembre · Nova Odessa (SP)":{en:"Seletiva Brasil · November 17-18 · Nova Odessa (SP)",pt:"Seletiva Brasil · 17 e 18 de novembro · Nova Odessa (SP)"},
"Dos cupos para 2027.":{en:"Two spots for 2027.",pt:"Duas vagas para 2027."},
"Se ganan en pista.":{en:"Earned on track.",pt:"Se ganham na pista."},
"La Mobil Moto4 Latin Cup y Honda invitan a los pilotos de Brasil, de 14 a 18 años, a disputar los dos últimos cupos de la grilla 2027. Selectiva gratuita, con una Honda CB 300F Twister incluida. Inscripciones abiertas.":{en:"The Mobil Moto4 Latin Cup and Honda invite riders from Brazil, aged 14 to 18, to compete for the last two spots on the 2027 grid. Free selection event, with a Honda CB 300F Twister provided. Registration open.",pt:"A Mobil Moto4 Latin Cup e a Honda convidam os pilotos do Brasil, de 14 a 18 anos, a disputar as duas últimas vagas do grid 2027. Seletiva gratuita, com uma Honda CB 300F Twister incluída. Inscrições abertas."},
"Inscríbete en la Seletiva Brasil":{en:"Register for the Seletiva Brasil",pt:"Inscreva-se na Seletiva Brasil"},
"Visualizaciones de Facebook sumadas en la ventana de cada evento (serie diaria de Meta) + vistas del directo en YouTube. Goiânia (fecha 1, junto a MotoGP™) e Interlagos (fechas 2-3) son anteriores a la ventana de Meta (que empieza el 18 de abril), por lo que no tienen datos de Facebook/Instagram. De Interlagos sí hay directo: 21.536 vistas de las carreras Moto4 en el canal oficial del Moto1000GP (transmisión anfitriona). Ambas se transmitieron además por TV en ESPN Latin America dentro del marco MotoGP™/Moto1000GP — un retorno televisivo cuyo rating no es público. Goiânia, al no tener transmisión libre, se valora principalmente por esa exposición en TV junto al Gran Premio. Las próximas fechas (Villicum 4-6 sept, Santa Cruz do Sul 25-27 sept, Goiânia 4-6 dic) se medirán completas, incluyendo Instagram.":{en:"Facebook views summed within each event's window (Meta daily series) + YouTube live-stream views. Goiânia (round 1, alongside MotoGP™) and Interlagos (rounds 2-3) predate Meta's window (which starts April 18), so they have no Facebook/Instagram data. Interlagos does have a live stream: 21,536 views of the Moto4 races on Moto1000GP's official channel (host broadcast). Both were also aired on TV by ESPN Latin America within the MotoGP™/Moto1000GP framework — a television return whose rating is not public. Goiânia, having no free stream, is valued mainly for that TV exposure alongside the Grand Prix. The next rounds (Villicum Sept 4-6, Santa Cruz do Sul Sept 25-27, Goiânia Dec 4-6) will be measured in full, including Instagram.",pt:"Visualizações do Facebook somadas na janela de cada evento (série diária da Meta) + visualizações da transmissão ao vivo no YouTube. Goiânia (etapa 1, junto à MotoGP™) e Interlagos (etapas 2-3) são anteriores à janela da Meta (que começa em 18 de abril), portanto não têm dados de Facebook/Instagram. Interlagos tem transmissão: 21.536 visualizações das corridas Moto4 no canal oficial da Moto1000GP (transmissão anfitriã). Ambas também foram transmitidas pela TV na ESPN Latin America dentro do quadro MotoGP™/Moto1000GP — um retorno televisivo cujo rating não é público. Goiânia, sem transmissão gratuita, é valorizada principalmente por essa exposição na TV junto ao Grande Prêmio. As próximas etapas (Villicum 4-6 set, Santa Cruz do Sul 25-27 set, Goiânia 4-6 dic) serão medidas por completo, incluindo Instagram."},
"Público: cifras por fecha declaradas por el organizador, aproximadas y no auditadas (no provienen de un conteo de boletería verificado). «Pilotos y staff» es un promedio estimado fijo de 500 personas por fecha en el parque cerrado, no un conteo, y no debe sumarse al público. Concordia y Termas de Río Hondo 2 fueron fechas del CAV/GP3 sin Moto4: se muestran solo como contexto. DATO NO DISPONIBLE se indica con «—».":{en:"Audience: per-date figures are declared by the organizer, approximate and unaudited (they do not come from a verified box-office count). “Drivers and staff” is a fixed estimated average of 500 people per date in the closed paddock, not a count, and must not be added to the audience. Concordia and Termas de Río Hondo 2 were CAV/GP3 dates without Moto4: they are shown for context only. DATA NOT AVAILABLE is shown as “—”.",pt:"Público: os números por data são declarados pelo organizador, aproximados e não auditados (não vêm de uma contagem de bilheteria verificada). “Pilotos e staff” é uma média estimada fixa de 500 pessoas por data no parque fechado, não uma contagem, e não deve ser somada ao público. Concordia e Termas de Río Hondo 2 foram etapas do CAV/GP3 sem Moto4: aparecem apenas como contexto. DADO NÃO DISPONÍVEL é indicado com “—”."},

"Área privada para sponsors y aliados. Cada sección tiene su propia clave de acceso.":{en:"Private area for sponsors and partners. Each section has its own access code.",pt:"Área privada para patrocinadores e aliados. Cada seção tem sua própria chave de acesso."},
"Propuestas comerciales y material reservado por marca y por proyecto.":{en:"Commercial proposals and reserved material by brand and project.",pt:"Propostas comerciais e material reservado por marca e projeto."},
"🔒 Requiere clave":{en:"🔒 Access code required",pt:"🔒 Requer chave"},
"Intranet":{en:"Intranet",pt:"Intranet"},
"La audiencia total del ecosistema incluye los canales de la copa y excluye la página GP3 Sports duplicada (6.000) para no contar seguidores dos veces mientras se completa su fusión.":{en:"The ecosystem's total audience includes the cup's channels and excludes the duplicate GP3 Sports page (6,000) to avoid double-counting followers while its merge is completed.",pt:"A audiência total do ecossistema inclui os canais da copa e exclui a página GP3 Sports duplicada (6.000) para não contar seguidores duas vezes enquanto a fusão é concluída."},
/* ===== NAV / GENERAL ===== */
"Inicio":{en:"Home",pt:"Início"},
"Calendario":{en:"Calendar",pt:"Calendário"},
"Pilotos":{en:"Riders",pt:"Pilotos"},
"Ranking 2026":{en:"2026 Standings",pt:"Ranking 2026"},
"Noticias":{en:"News",pt:"Notícias"},
"Presentación":{en:"Presentation",pt:"Apresentação"},
"Postular":{en:"Apply",pt:"Inscreva-se"},
"Postular 2027":{en:"Apply 2027",pt:"Inscreva-se 2027"},
"Postular ahora":{en:"Apply now",pt:"Inscreva-se agora"},
"Volver al inicio":{en:"Back to home",pt:"Voltar ao início"},
"Español · English · Português":{en:"Español · English · Português",pt:"Español · English · Português"},

/* ===== INDEX ===== */
"El camino latino al":{en:"The Latin road to",pt:"O caminho latino para o"},
"El campeonato oficial FIM Latin America de la categoría Moto4. Jóvenes talentos, motos iguales, un solo sueño.":{en:"The official FIM Latin America championship of the Moto4 class. Young talents, equal bikes, one dream.",pt:"O campeonato oficial FIM Latin America da categoria Moto4. Jovens talentos, motos iguais, um só sonho."},
"El campeonato oficial FIM Latin America de la categoría Moto4: la base de la pirámide que lleva a los jóvenes talentos de Latinoamérica hacia el Mundial.":{en:"The official FIM Latin America Moto4 championship: the base of the pyramid taking Latin America's young talents to the World Championship.",pt:"O campeonato oficial FIM Latin America da categoria Moto4: a base da pirâmide que leva os jovens talentos da América Latina ao Mundial."},
"Las 6 fechas de la temporada 2026.":{en:"The 6 rounds of the 2026 season.",pt:"As 6 etapas da temporada 2026."},
"Los 16 talentos de la grilla.":{en:"The 16 talents on the grid.",pt:"Os 16 talentos do grid."},
"La clasificación general.":{en:"The overall standings.",pt:"A classificação geral."},
"Selection Program 2027.":{en:"Selection Program 2027.",pt:"Selection Program 2027."},
"La inscripción abre en":{en:"Applications open in",pt:"As inscrições abrem em"},

/* ===== CALENDARIO ===== */
"FIM Latin America · Temporada 2026":{en:"FIM Latin America · 2026 Season",pt:"FIM Latin America · Temporada 2026"},
"Seis fechas · 4 en Brasil y 2 en Argentina · Road to MotoGP.":{en:"Six rounds · 4 in Brazil and 2 in Argentina · Road to MotoGP.",pt:"Seis etapas · 4 no Brasil e 2 na Argentina · Road to MotoGP."},
"20–22 MAR · Apoyo MotoGP · 1 carrera":{en:"MAR 20–22 · MotoGP support · 1 race",pt:"20–22 MAR · Apoio MotoGP · 1 corrida"},
"10–12 ABR · Moto1000GP":{en:"APR 10–12 · Moto1000GP",pt:"10–12 ABR · Moto1000GP"},
"19–21 JUN · GP3-CAV":{en:"JUN 19–21 · GP3-CAV",pt:"19–21 JUN · GP3-CAV"},
"4–6 SEPT · GP3-CAV":{en:"SEP 4–6 · GP3-CAV",pt:"4–6 SET · GP3-CAV"},
"25–27 SEPT · Moto1000GP":{en:"SEP 25–27 · Moto1000GP",pt:"25–27 SET · Moto1000GP"},
"20–22 MAR · Apoyo MotoGP · 1 carrera · ✓":{en:"MAR 20–22 · MotoGP support · 1 race · ✓",pt:"20–22 MAR · Apoio MotoGP · 1 corrida · ✓"},
"10–12 ABR · Moto1000GP · ✓":{en:"APR 10–12 · Moto1000GP · ✓",pt:"10–12 ABR · Moto1000GP · ✓"},
"19–21 JUN · GP3-CAV · ✓":{en:"JUN 19–21 · GP3-CAV · ✓",pt:"19–21 JUN · GP3-CAV · ✓"},
"4–6 SEPT · GP3-CAV · ✓":{en:"SEP 4–6 · GP3-CAV · ✓",pt:"4–6 SET · GP3-CAV · ✓"},
"25–27 SEPT · Moto1000GP · ✓":{en:"SEP 25–27 · Moto1000GP · ✓",pt:"25–27 SET · Moto1000GP · ✓"},
"4–6 DIC · Moto1000GP":{en:"DEC 4–6 · Moto1000GP",pt:"4–6 DEZ · Moto1000GP"},
"6–8 NOV · Moto1000GP":{en:"NOV 6–8 · Moto1000GP",pt:"6–8 NOV · Moto1000GP"},
"Brasil 🇧🇷":{en:"Brazil 🇧🇷",pt:"Brasil 🇧🇷"},
"Argentina 🇦🇷":{en:"Argentina 🇦🇷",pt:"Argentina 🇦🇷"},
"Por confirmar":{en:"To be confirmed",pt:"A confirmar"},
"Ver circuito ▸":{en:"View circuit ▸",pt:"Ver circuito ▸"},

/* ===== FICHAS DE CIRCUITO (modal del calendario) ===== */
"Ubicación":{en:"Location",pt:"Localização"},
"Trazado":{en:"Track",pt:"Traçado"},
"Historia":{en:"History",pt:"História"},
"Lo destacado":{en:"Highlights",pt:"Destaques"},
"3.835 m":{en:"3,835 m",pt:"3.835 m"},
"Inaugurado en 1974 y rebautizado en honor a Ayrton Senna. Sede del GP de Brasil de 500cc del Mundial de Motociclismo (1987–1989) y hoy casa del MotoGP de Brasil.":{en:"Opened in 1974 and renamed in honor of Ayrton Senna. Host of the 500cc Brazilian GP of the Motorcycle World Championship (1987–1989) and now home of the Brazilian MotoGP.",pt:"Inaugurado em 1974 e rebatizado em homenagem a Ayrton Senna. Sede do GP do Brasil de 500cc do Mundial de Motociclismo (1987–1989) e hoje casa do MotoGP do Brasil."},
"Trazado rápido y fluido, uno de los templos históricos del motociclismo brasileño.":{en:"A fast, flowing layout, one of the historic temples of Brazilian motorcycle racing.",pt:"Traçado rápido e fluido, um dos templos históricos do motociclismo brasileiro."},
"4.309 m · 15 curvas · sentido antihorario":{en:"4,309 m · 15 corners · counterclockwise",pt:"4.309 m · 15 curvas · sentido anti-horário"},
"Inaugurado en 1940, es uno de los circuitos más icónicos del mundo y sede del Gran Premio de Brasil de Fórmula 1.":{en:"Opened in 1940, it is one of the most iconic circuits in the world and home of the Formula 1 Brazilian Grand Prix.",pt:"Inaugurado em 1940, é um dos circuitos mais icônicos do mundo e sede do Grande Prêmio do Brasil de Fórmula 1."},
"Desniveles pronunciados, el mítico 'Senna S' y una atmósfera única en el motorsport mundial.":{en:"Steep elevation changes, the legendary 'Senna S' and a unique atmosphere in world motorsport.",pt:"Desníveis acentuados, o mítico 'Senna S' e uma atmosfera única no automobilismo mundial."},
"San Nicolás de los Arroyos, Buenos Aires, Argentina (km 225 autopista Buenos Aires–Rosario)":{en:"San Nicolás de los Arroyos, Buenos Aires, Argentina (km 225, Buenos Aires–Rosario highway)",pt:"San Nicolás de los Arroyos, Buenos Aires, Argentina (km 225 da rodovia Buenos Aires–Rosario)"},
"4.000 m (variantes de 3.959 y 2.414 m) · recta principal de ~800 m":{en:"4,000 m (3,959 and 2,414 m variants) · main straight of ~800 m",pt:"4.000 m (variantes de 3.959 e 2.414 m) · reta principal de ~800 m"},
"Inaugurado el 7 de octubre de 2018; desde 2022 lleva el nombre del múltiple campeón Juan María Traverso. Integra un predio ferial de 110 hectáreas, sede de Expoagro.":{en:"Opened on October 7, 2018; since 2022 it bears the name of multiple champion Juan María Traverso. It is part of a 110-hectare fairground, home of Expoagro.",pt:"Inaugurado em 7 de outubro de 2018; desde 2022 leva o nome do multicampeão Juan María Traverso. Integra um parque de exposições de 110 hectares, sede da Expoagro."},
"Uno de los autódromos más modernos de Argentina: asfalto de última generación y vista completa de la pista desde cualquier sector.":{en:"One of Argentina's most modern racetracks: state-of-the-art asphalt and a full view of the track from any sector.",pt:"Um dos autódromos mais modernos da Argentina: asfalto de última geração e vista completa da pista de qualquer setor."},
"Albardón, San Juan, Argentina — al pie de la precordillera":{en:"Albardón, San Juan, Argentina — at the foot of the Andean foothills",pt:"Albardón, San Juan, Argentina — ao pé da pré-cordilheira"},
"≈ 4.270 m":{en:"≈ 4,270 m",pt:"≈ 4.270 m"},
"Inaugurado en 2018, recibió el Mundial de Superbike (WorldSBK) entre 2018 y 2022, poniendo a San Juan en el mapa del motociclismo internacional.":{en:"Opened in 2018, it hosted the Superbike World Championship (WorldSBK) between 2018 and 2022, putting San Juan on the map of international motorcycle racing.",pt:"Inaugurado em 2018, recebeu o Mundial de Superbike (WorldSBK) entre 2018 e 2022, colocando San Juan no mapa do motociclismo internacional."},
"Trazado técnico y moderno con paisaje precordillerano, estándar internacional FIM.":{en:"A modern, technical layout with foothill scenery, built to FIM international standards.",pt:"Traçado técnico e moderno com paisagem da pré-cordilheira, padrão internacional FIM."},
"Santa Cruz do Sul, Rio Grande do Sul, Brasil (km 102, ruta RS-471)":{en:"Santa Cruz do Sul, Rio Grande do Sul, Brazil (km 102, RS-471 road)",pt:"Santa Cruz do Sul, Rio Grande do Sul, Brasil (km 102 da rodovia RS-471)"},
"3.530,7 m · 14 curvas (7 derecha / 7 izquierda) · recta de ~752 m":{en:"3,530.7 m · 14 corners (7 right / 7 left) · straight of ~752 m",pt:"3.530,7 m · 14 curvas (7 à direita / 7 à esquerda) · reta de ~752 m"},
"Inaugurado el 12 de junio de 2005. Sede habitual de Stock Car, Fórmula Truck y del Campeonato Brasileño de Velocidad.":{en:"Opened on June 12, 2005. Regular host of Stock Car, Fórmula Truck and the Brazilian Road Racing Championship.",pt:"Inaugurado em 12 de junho de 2005. Sede habitual da Stock Car, da Fórmula Truck e do Campeonato Brasileiro de Motovelocidade."},
"Considerado uno de los circuitos más modernos y selectivos de Brasil, con curvas ciegas en subida y bajada que exigen precisión.":{en:"Considered one of Brazil's most modern and demanding circuits, with blind uphill and downhill corners that demand precision.",pt:"Considerado um dos circuitos mais modernos e seletivos do Brasil, com curvas cegas em subida e descida que exigem precisão."},
"Cuiabá, Mato Grosso, Brasil":{en:"Cuiabá, Mato Grosso, Brazil",pt:"Cuiabá, Mato Grosso, Brasil"},
"4.500 m (trazado mixto) · 13 curvas (9 derecha / 4 izquierda) · anillo externo de 2.800 m":{en:"4,500 m (mixed layout) · 13 corners (9 right / 4 left) · 2,800 m outer ring",pt:"4.500 m (traçado misto) · 13 curvas (9 à direita / 4 à esquerda) · anel externo de 2.800 m"},
"Inaugurado en noviembre de 2025, es el circuito más nuevo de Latinoamérica, proyectado bajo normas FIA y FIM dentro del mayor centro multieventos de la región.":{en:"Opened in November 2025, it is Latin America's newest circuit, designed to FIA and FIM standards within the region's largest multi-event complex.",pt:"Inaugurado em novembro de 2025, é o circuito mais novo da América Latina, projetado sob normas FIA e FIM dentro do maior centro de multieventos da região."},
"Iluminación artificial de 128 torres y 768 reflectores: preparado para carreras nocturnas.":{en:"Artificial lighting with 128 towers and 768 floodlights: ready for night racing.",pt:"Iluminação artificial com 128 torres e 768 refletores: preparado para corridas noturnas."},

/* ===== NOTICIAS ===== */
"Crónicas, resultados y novedades del camino latino al MotoGP.":{en:"Race reports, results and news from the Latin road to MotoGP.",pt:"Crônicas, resultados e novidades do caminho latino para o MotoGP."},
"Todas":{en:"All",pt:"Todas"},
"Campeonato":{en:"Championship",pt:"Campeonato"},
"Resultados":{en:"Results",pt:"Resultados"},
"Selección 2027":{en:"Selection 2027",pt:"Seleção 2027"},
"Aún no hay noticias publicadas.":{en:"No news published yet.",pt:"Ainda não há notícias publicadas."},
"Leer más":{en:"Read more",pt:"Leia mais"},

/* ===== MEDIA ===== */
"Galería oficial de fotos del campeonato.":{en:"Official photo gallery of the championship.",pt:"Galeria oficial de fotos do campeonato."},
"Galería":{en:"Gallery",pt:"Galeria"},
"Fotografías de Interlagos":{en:"Interlagos Photos",pt:"Fotos de Interlagos"},
"Fotografías de San Nicolás":{en:"San Nicolás Photos",pt:"Fotos de San Nicolás"},

/* ===== PANEL DE DATOS ===== */
"Datos":{en:"Data",pt:"Dados"},
"Panel de Datos":{en:"Data Panel",pt:"Painel de Dados"},
"Audiencia y crecimiento del ecosistema, medidos con el mismo método cada día.":{en:"Audience and growth of the ecosystem, measured with the same method every day.",pt:"Audiência e crescimento do ecossistema, medidos com o mesmo método todos os dias."},
"Última actualización":{en:"Last updated",pt:"Última atualização"},
"Resumen del ecosistema":{en:"Ecosystem summary",pt:"Resumo do ecossistema"},
"Acumulado Temporada 2026":{en:"2026 Season Totals",pt:"Acumulado Temporada 2026"},
"Mobil Moto4 Latin Cup — la copa":{en:"Mobil Moto4 Latin Cup — the cup",pt:"Mobil Moto4 Latin Cup — a copa"},
"Ecosistema GP3 Sports":{en:"GP3 Sports ecosystem",pt:"Ecossistema GP3 Sports"},
"Por fin de semana de carrera":{en:"By race weekend",pt:"Por fim de semana de corrida"},
"La comparación trimestral de la copa está influida por el calendario: el trimestre anterior incluyó el debut junto a MotoGP en Goiânia. La unidad correcta de medición es el fin de semana de carrera (ver sección Por carrera).":{en:"The cup's quarter-over-quarter comparison is calendar-driven: the previous quarter included the debut alongside MotoGP in Goiânia. The correct unit of measurement is the race weekend (see By race weekend).",pt:"A comparação trimestral da copa é influenciada pelo calendário: o trimestre anterior incluiu a estreia junto ao MotoGP em Goiânia. A unidade correta de medição é o fim de semana de corrida (ver seção Por corrida)."},
"Visualizaciones de Facebook sumadas en la ventana de cada evento (serie diaria de Meta) + vistas del directo en YouTube. Las próximas fechas (Villicum 4-6 sept, Santa Cruz do Sul 25-27 sept, Goiânia 4-6 dic) se medirán completas, incluyendo Instagram.":{en:"Facebook views summed over each event window (Meta daily series) + YouTube live stream views. Upcoming rounds (Villicum Sep 4-6, Santa Cruz do Sul Sep 25-27, Goiânia Dec 4-6) will be measured in full, including Instagram.",pt:"Visualizações do Facebook somadas na janela de cada evento (série diária da Meta) + vistas da transmissão no YouTube. As próximas etapas (Villicum 4-6 set, Santa Cruz do Sul 25-27 set, Goiânia 4-6 dic) serão medidas completas, incluindo Instagram."},
"Evolución":{en:"Growth over time",pt:"Evolução"},
"Todos los canales":{en:"All channels",pt:"Todos os canais"},
"Descargar PDF":{en:"Download PDF",pt:"Baixar PDF"},
"Acceso reservado. Ingresa el código para continuar.":{en:"Restricted access. Enter the code to continue.",pt:"Acesso reservado. Digite o código para continuar."},
"Entrar":{en:"Enter",pt:"Entrar"},
"Metodología:":{en:"Methodology:",pt:"Metodologia:"},
"los valores provienen de los perfiles públicos y las cuentas administradas, leídos con el mismo método en cada corte. Los números se muestran tal como los publica cada plataforma (redondeados). Las métricas de alcance y visualizaciones se incorporarán al conectar la API de Meta (fase 2). Serie histórica sin ediciones: los cortes anteriores nunca se modifican.":{en:"values come from public profiles and managed accounts, read with the same method at every snapshot. Numbers are shown as each platform publishes them (rounded). Reach and view metrics will be added once the Meta API is connected (phase 2). Unedited historical series: past snapshots are never modified.",pt:"os valores vêm dos perfis públicos e das contas administradas, lidos com o mesmo método em cada corte. Os números são mostrados como cada plataforma os publica (arredondados). As métricas de alcance e visualizações serão adicionadas quando a API da Meta for conectada (fase 2). Série histórica sem edições: os cortes anteriores nunca são modificados."},
"Audiencia total":{en:"Total audience",pt:"Audiência total"},
"seguidores sumados del ecosistema":{en:"combined followers across the ecosystem",pt:"seguidores somados do ecossistema"},
"Material reservado para sponsors y aliados":{en:"Reserved material for sponsors and partners",pt:"Material reservado para patrocinadores e parceiros"},
"Cargando fotos…":{en:"Loading photos…",pt:"Carregando fotos…"},
"Todos":{en:"All",pt:"Todos"},
"Generales":{en:"General",pt:"Gerais"},
"Ganador":{en:"Winner",pt:"Vencedor"},
"Próximamente: las fotos del campeonato.":{en:"Coming soon: the championship photos.",pt:"Em breve: as fotos do campeonato."},
"Aún no hay fotos en esta categoría.":{en:"No photos in this category yet.",pt:"Ainda não há fotos nesta categoria."},

/* ===== PILOTOS ===== */
"Grilla 2026":{en:"2026 Grid",pt:"Grid 2026"},
"16 talentos de toda Latinoamérica rumbo al Mundial.":{en:"16 talents from all over Latin America heading to the World Championship.",pt:"16 talentos de toda a América Latina rumo ao Mundial."},
"14 años":{en:"14 years old",pt:"14 anos"},
"15 años":{en:"15 years old",pt:"15 anos"},
"16 años":{en:"16 years old",pt:"16 anos"},
"17 años":{en:"17 years old",pt:"17 anos"},
"18 años":{en:"18 years old",pt:"18 anos"},
"Estados Unidos":{en:"United States",pt:"Estados Unidos"},
"Brasil":{en:"Brazil",pt:"Brasil"},
"México":{en:"Mexico",pt:"México"},
"Palestina":{en:"Palestine",pt:"Palestina"},
"Nacimiento":{en:"Date of birth",pt:"Nascimento"},
"Altura":{en:"Height",pt:"Altura"},
"Peso":{en:"Weight",pt:"Peso"},
"Campeonatos":{en:"Championships",pt:"Campeonatos"},
"Palmarés":{en:"Achievements",pt:"Conquistas"},

/* ===== CAMPEONATO ===== */
"Clasificación general oficial rumbo al título.":{en:"Official overall standings on the road to the title.",pt:"Classificação geral oficial rumo ao título."},
"Clase Moto4 · Honda · Fuente oficial FIM Latin America · Se actualiza con la planilla del campeonato.":{en:"Moto4 class · Honda · Official FIM Latin America source · Updated from the championship sheet.",pt:"Categoria Moto4 · Honda · Fonte oficial FIM Latin America · Atualizado com a planilha do campeonato."},
"En vivo":{en:"Live",pt:"Ao vivo"},
"Transmisión en vivo":{en:"Live broadcast",pt:"Transmissão ao vivo"},
"Ver en YouTube":{en:"Watch on YouTube",pt:"Assistir no YouTube"},
"Tu tiempo en vivo":{en:"Live timing",pt:"Cronometragem ao vivo"},

/* ===== POSTULAR: PROGRAMA ===== */
"Tu lugar en el camino oficial al MotoGP™":{en:"Your place on the official road to MotoGP™",pt:"Seu lugar no caminho oficial para o MotoGP™"},
"La Mobil Moto4 Latin Cup no es un campeonato más: es la puerta de entrada oficial de Latinoamérica a la pirámide mundial del MotoGP™.":{en:"The Mobil Moto4 Latin Cup is not just another championship: it is Latin America's official gateway into the global MotoGP™ pyramid.",pt:"A Mobil Moto4 Latin Cup não é apenas mais um campeonato: é a porta de entrada oficial da América Latina para a pirâmide mundial do MotoGP™."},
"Creada dentro del programa":{en:"Created within the",pt:"Criada dentro do programa"},
"Road to MotoGP™":{en:"Road to MotoGP™ program",pt:"Road to MotoGP™"},
"—la estructura oficial de la FIM y Dorna Sports para el desarrollo de pilotos— y respaldada por":{en:"—the official FIM and Dorna Sports structure for rider development—and backed by",pt:"—a estrutura oficial da FIM e da Dorna Sports para o desenvolvimento de pilotos—e apoiada por"},
"Honda, Mobil y FIM Latin America":{en:"Honda, Mobil and FIM Latin America",pt:"Honda, Mobil e FIM Latin America"},
", la Moto4 Latin Cup forma parte de la nueva generación de categorías Moto4 que la FIM y Dorna lanzaron a nivel mundial en 2026. Lo que pasa aquí, se ve desde el paddock del Mundial.":{en:", the Moto4 Latin Cup is part of the new generation of Moto4 categories launched worldwide by the FIM and Dorna in 2026. What happens here is seen from the World Championship paddock.",pt:", a Moto4 Latin Cup faz parte da nova geração de categorias Moto4 que a FIM e a Dorna lançaram mundialmente em 2026. O que acontece aqui é visto do paddock do Mundial."},
"La moto: Honda NSF250R.":{en:"The bike: Honda NSF250R.",pt:"A moto: Honda NSF250R."},
"Todos compiten con la misma máquina de especificación Moto3 con la que Dorna forma campeones en sus copas de talento de todo el planeta, con neumáticos Pirelli de especificación única. Igualdad total de material: aquí gana el talento, no el presupuesto.":{en:"Everyone races the same Moto3-specification machine Dorna uses to develop champions in its talent cups around the world, on single-specification Pirelli tyres. Total equality of machinery: here talent wins, not budget.",pt:"Todos competem com a mesma máquina de especificação Moto3 com a qual a Dorna forma campeões em suas copas de talento pelo mundo, com pneus Pirelli de especificação única. Igualdade total de material: aqui vence o talento, não o orçamento."},
"Categoría OPEN — abierta al mundo.":{en:"OPEN category — open to the world.",pt:"Categoria OPEN — aberta ao mundo."},
"Las categorías de FIM Latin America son abiertas: puede participar un piloto de cualquier país. En la grilla 2026 ya corren pilotos de Estados Unidos, Palestina, Puerto Rico y toda Latinoamérica.":{en:"FIM Latin America categories are open: riders from any country can take part. The 2026 grid already features riders from the United States, Palestine, Puerto Rico and all of Latin America.",pt:"As categorias da FIM Latin America são abertas: pilotos de qualquer país podem participar. No grid de 2026 já correm pilotos dos Estados Unidos, Palestina, Porto Rico e de toda a América Latina."},
"—la estructura oficial de la FIM y MotoGP Sports Entertainment Group (MotoGP Group) para el desarrollo de pilotos— y respaldada por":{en:"—the official FIM and MotoGP Sports Entertainment Group (MotoGP Group) structure for rider development—and backed by",pt:"—a estrutura oficial da FIM e da MotoGP Sports Entertainment Group (MotoGP Group) para o desenvolvimento de pilotos—e apoiada por"},
", la Moto4 Latin Cup forma parte de la nueva generación de categorías Moto4 que la FIM y MotoGP Group lanzaron a nivel mundial en 2026. Lo que pasa aquí, se ve desde el paddock del Mundial.":{en:", the Moto4 Latin Cup is part of the new generation of Moto4 categories the FIM and MotoGP Group launched worldwide in 2026. What happens here is seen from the World Championship paddock.",pt:", a Moto4 Latin Cup faz parte da nova geração de categorias Moto4 que a FIM e a MotoGP Group lançaram mundialmente em 2026. O que acontece aqui é visto do paddock do Mundial."},
"Todos compiten con la misma máquina de especificación Moto4 con la que MotoGP Group forma campeones en sus copas de promoción de todo el planeta, con neumáticos Pirelli de especificación única. Igualdad total de material: aquí gana el talento, no el presupuesto.":{en:"Everyone races the same Moto4-specification machine MotoGP Group uses to develop champions in its promotional cups around the world, on single-specification Pirelli tyres. Total equality of machinery: here talent wins, not budget.",pt:"Todos competem com a mesma máquina de especificação Moto4 com a qual a MotoGP Group forma campeões em suas copas de promoção pelo mundo, com pneus Pirelli de especificação única. Igualdade total de material: aqui vence o talento, não o orçamento."},
"asciende como piloto titular del":{en:"moves up as a full-time rider for",pt:"assume como piloto titular do"},
", nuestro equipo oficial con base en Barcelona, para disputar la":{en:", our official team based in Barcelona, to race in the",pt:", nossa equipe oficial baseada em Barcelona, para disputar a"},
", nuestro equipo oficial con base en Aragón, para disputar la":{en:", our official team based in Aragón, to race in the",pt:", nossa equipe oficial baseada em Aragão, para disputar a"},
"El campeón":{en:"The champion",pt:"O campeão"},
"correrá con nuestro equipo en la":{en:"will race with our team in the",pt:"correrá com a nossa equipe na"},
"European Talent Cup (FIM JuniorGP)":{en:"European Talent Cup (FIM JuniorGP)",pt:"European Talent Cup (FIM JuniorGP)"},
"con el":{en:"with",pt:"com"},
"100% de los gastos del equipo cubiertos":{en:"100% of team costs covered",pt:"100% dos custos da equipe cobertos"},
"Los tres primeros":{en:"The top three",pt:"Os três primeiros"},
"acceden directo al":{en:"go straight to the",pt:"vão direto para o"},
"Selection Event de la Red Bull MotoGP Rookies Cup":{en:"Red Bull MotoGP Rookies Cup Selection Event",pt:"Selection Event da Red Bull MotoGP Rookies Cup"},
"Todos los seleccionados":{en:"All selected riders",pt:"Todos os selecionados"},
"entran a la":{en:"enter the",pt:"entram na"},
"Selectiva de noviembre 2026":{en:"November 2026 Selection",pt:"Seletiva de novembro de 2026"},
", que define la grilla 2027.":{en:", which defines the 2027 grid.",pt:", que define o grid de 2027."},
"Edad: 14 a 19 años. Una moto igual para todos. Un camino directo y oficial.":{en:"Age: 14 to 19. The same bike for everyone. A direct, official path.",pt:"Idade: 14 a 19 anos. Uma moto igual para todos. Um caminho direto e oficial."},
"El Mundial ahora mira hacia aquí.":{en:"The World Championship is now looking this way.",pt:"O Mundial agora olha para cá."},

/* ===== POSTULAR: GATE + FORM ===== */
"Las postulaciones abren pronto":{en:"Applications open soon",pt:"As inscrições abrem em breve"},
"La preinscripción al Selection Program 2027 abre el":{en:"Pre-registration for the Selection Program 2027 opens on",pt:"A pré-inscrição para o Selection Program 2027 abre em"},
"15 de agosto de 2026":{en:"August 15, 2026",pt:"15 de agosto de 2026"},
"19 de octubre de 2026":{en:"October 19, 2026",pt:"19 de outubro de 2026"},
"24 de octubre de 2026":{en:"October 24, 2026",pt:"24 de outubro de 2026"},
". Guarda este enlace y vuelve en esa fecha para postularte.":{en:". Save this link and come back on that date to apply.",pt:". Guarde este link e volte nessa data para se inscrever."},
"Días":{en:"Days",pt:"Dias"},
"Horas":{en:"Hours",pt:"Horas"},
"Min":{en:"Min",pt:"Min"},
"Seg":{en:"Sec",pt:"Seg"},
"Postula al sueño":{en:"Apply for the dream",pt:"Inscreva-se no sonho"},
"Completa tu postulación. Pilotos de 14 a 19 años de toda Latinoamérica. El camino latino al MotoGP empieza aquí.":{en:"Complete your application. Riders aged 14 to 19 from all over Latin America. The Latin road to MotoGP starts here.",pt:"Complete a sua inscrição. Pilotos de 14 a 19 anos de toda a América Latina. O caminho latino para o MotoGP começa aqui."},
"Conoce el programa completo →":{en:"Learn about the full program →",pt:"Conheça o programa completo →"},
"Paso 1":{en:"Step 1",pt:"Passo 1"},
"Paso 2":{en:"Step 2",pt:"Passo 2"},
"Paso 3":{en:"Step 3",pt:"Passo 3"},
"Paso 4":{en:"Step 4",pt:"Passo 4"},
"Paso 5":{en:"Step 5",pt:"Passo 5"},
"Paso 5 · Opcional":{en:"Step 5 · Optional",pt:"Passo 5 · Opcional"},
"Paso 6":{en:"Step 6",pt:"Passo 6"},
"Datos del piloto":{en:"Rider details",pt:"Dados do piloto"},
"Nombre completo":{en:"Full name",pt:"Nome completo"},
"Fecha de nacimiento":{en:"Date of birth",pt:"Data de nascimento"},
"Nacionalidad":{en:"Nationality",pt:"Nacionalidade"},
"País de residencia":{en:"Country of residence",pt:"País de residência"},
"Ciudad":{en:"City",pt:"Cidade"},
"Altura (cm)":{en:"Height (cm)",pt:"Altura (cm)"},
"Peso (kg)":{en:"Weight (kg)",pt:"Peso (kg)"},
"Contacto":{en:"Contact",pt:"Contato"},
"Email":{en:"Email",pt:"E-mail"},
"WhatsApp":{en:"WhatsApp",pt:"WhatsApp"},
"Instagram del piloto":{en:"Rider's Instagram",pt:"Instagram do piloto"},
"Datos del tutor (si eres menor)":{en:"Guardian details (if you are a minor)",pt:"Dados do responsável (se for menor de idade)"},
"Nombre del padre/madre/tutor":{en:"Parent/guardian name",pt:"Nome do pai/mãe/responsável"},
"Contacto del tutor":{en:"Guardian contact",pt:"Contato do responsável"},
"Tu experiencia":{en:"Your experience",pt:"Sua experiência"},
"Experiencia en moto":{en:"Riding experience",pt:"Experiência com moto"},
"Disciplinas / categorías donde corriste":{en:"Disciplines / categories you have raced in",pt:"Disciplinas / categorias em que você correu"},
"Años de experiencia en moto":{en:"Years of riding experience",pt:"Anos de experiência com moto"},
"Principales resultados":{en:"Main results",pt:"Principais resultados"},
"Tu material audiovisual (opcional)":{en:"Your photos & videos (optional)",pt:"Seu material audiovisual (opcional)"},
"Este paso NO es obligatorio.":{en:"This step is NOT required.",pt:"Esta etapa NÃO é obrigatória."},
"Si tienes videos o fotos, súbelos a Google Drive o YouTube y pega el enlace (verifica que se abra sin permisos). Si no tienes nada ahora, sigue igual: si quedas preseleccionado te pediremos videos de pista más adelante.":{en:"If you have videos or photos, upload them to Google Drive or YouTube and paste the link (make sure it opens without permission issues). If you don't have anything yet, keep going: if you're shortlisted, we'll ask you for track videos later.",pt:"Se você tiver vídeos ou fotos, envie-os para o Google Drive ou YouTube e cole o link (verifique se abre sem restrições de permissão). Se não tiver nada agora, continue mesmo assim: se você for pré-selecionado, pediremos vídeos de pista mais adiante."},
"Video de presentación (opcional)":{en:"Introduction video (optional)",pt:"Vídeo de apresentação (opcional)"},
"Cuenta quién eres, tu recorrido y por qué quieres entrar. Máximo 2 minutos.":{en:"Tell us who you are, your background, and why you want to join. Maximum 2 minutes.",pt:"Conte quem você é, sua trajetória e por que quer entrar. Máximo de 2 minutos."},
"Video en pista (opcional)":{en:"On-track video (optional)",pt:"Vídeo na pista (opcional)"},
"Onboard o filmado desde afuera. Es lo que más miran los seleccionadores.":{en:"Onboard footage or filmed from outside. This is what the selectors look at most.",pt:"Onboard ou filmado de fora. É o que mais os selecionadores olham."},
"Fotos (link, opcional)":{en:"Photos (link, optional)",pt:"Fotos (link, opcional)"},
"PDF de resultados (link, opcional)":{en:"Results PDF (link, optional)",pt:"PDF de resultados (link, opcional)"},
"Tu motivación":{en:"Your motivation",pt:"Sua motivação"},
"¿Por qué quieres ser parte del Moto4 Latin Cup?":{en:"Why do you want to be part of the Moto4 Latin Cup?",pt:"Por que você quer fazer parte da Moto4 Latin Cup?"},
"Confirmo que los datos son verdaderos y, si soy menor, cuento con la autorización de mi tutor.":{en:"I confirm that the information is true and, if I am a minor, I have my guardian's authorization.",pt:"Confirmo que os dados são verdadeiros e, se for menor de idade, tenho a autorização do meu responsável."},
"Enviar postulación":{en:"Submit application",pt:"Enviar inscrição"},
"La inscripción abre el 15 de agosto":{en:"Applications open August 15",pt:"As inscrições abrem em 15 de agosto"},
"¡Postulación enviada!":{en:"Application submitted!",pt:"Inscrição enviada!"},
"Estamos procesando tu información. Vamos a revisar tu postulación y te contactaremos por email para continuar con el proceso. ¡Mucha suerte!":{en:"We are processing your information. We will review your application and contact you by email to continue the process. Good luck!",pt:"Estamos processando suas informações. Vamos analisar sua inscrição e entraremos em contato por e-mail para continuar o processo. Boa sorte!"},
/* placeholders */
"Ej: 165":{en:"E.g.: 165",pt:"Ex.: 165"},
"Ej: 55":{en:"E.g.: 55",pt:"Ex.: 55"},
"Ej: MiniGP, motocross, velocidad, karting":{en:"E.g.: MiniGP, motocross, road racing, karting",pt:"Ex.: MiniGP, motocross, velocidade, kart"},
"Campeonato, categoría, posición, año, circuito...":{en:"Championship, category, position, year, circuit...",pt:"Campeonato, categoria, posição, ano, circuito..."},
"@usuario":{en:"@username",pt:"@usuario"},

/* ===== SELECTION 2027 (landing) ===== */
"Postulaciones abiertas · Temporada 2027":{en:"Applications open · 2027 Season",pt:"Inscrições abertas · Temporada 2027"},
"Moto4 Latin Cup abre el Selection Program 2027. Si sueñas con ser piloto profesional, esta es tu puerta de entrada.":{en:"The Moto4 Latin Cup opens the Selection Program 2027. If you dream of becoming a professional rider, this is your gateway.",pt:"A Moto4 Latin Cup abre o Selection Program 2027. Se você sonha em ser piloto profissional, esta é a sua porta de entrada."},
"Pilotos de 14 a 19 años · Toda Latinoamérica":{en:"Riders aged 14 to 19 · All of Latin America",pt:"Pilotos de 14 a 19 anos · Toda a América Latina"},
"14 a 19 años":{en:"14 to 19 years old",pt:"14 a 19 anos"},
"Abierto a pilotos dentro de ese rango de edad para la temporada 2027.":{en:"Open to riders within that age range for the 2027 season.",pt:"Aberto a pilotos dentro dessa faixa etária para a temporada 2027."},
"Toda Latinoamérica":{en:"All of Latin America",pt:"Toda a América Latina"},
"De cualquier país de la región. El camino latino empieza en casa.":{en:"From any country in the region. The Latin road starts at home.",pt:"De qualquer país da região. O caminho latino começa em casa."},
"Motos iguales, reglamento internacional, y una vitrina real ante el paddock del motociclismo.":{en:"Equal bikes, international regulations, and real visibility before the motorcycling paddock.",pt:"Motos iguais, regulamento internacional e uma vitrine real diante do paddock do motociclismo."},
"Un proceso de selección con estándar internacional, inspirado en la Red Bull MotoGP Rookies Cup y el Road to MotoGP.":{en:"A selection process with international standards, inspired by the Red Bull MotoGP Rookies Cup and the Road to MotoGP.",pt:"Um processo de seleção com padrão internacional, inspirado na Red Bull MotoGP Rookies Cup e no Road to MotoGP."},
"El proceso,":{en:"The process,",pt:"O processo,"},
"paso a paso":{en:"step by step",pt:"passo a passo"},
"Postulas online":{en:"You apply online",pt:"Você se inscreve online"},
"Completas el formulario y cargas tus documentos y videos.":{en:"You complete the form and upload your documents and videos.",pt:"Você preenche o formulário e envia seus documentos e vídeos."},
"Evaluación digital":{en:"Digital evaluation",pt:"Avaliação digital"},
"Tu perfil recibe un puntaje según edad, experiencia, resultados y nivel.":{en:"Your profile is scored based on age, experience, results and level.",pt:"Seu perfil recebe uma pontuação conforme idade, experiência, resultados e nível."},
"Revisión del panel":{en:"Panel review",pt:"Revisão do painel"},
"Un panel de expertos analiza a los mejores candidatos.":{en:"A panel of experts reviews the best candidates.",pt:"Um painel de especialistas analisa os melhores candidatos."},
"Entrevista":{en:"Interview",pt:"Entrevista"},
"Conversamos contigo para conocerte mejor.":{en:"We talk with you to get to know you better.",pt:"Conversamos com você para conhecê-lo melhor."},
"Evaluación presencial":{en:"In-person evaluation",pt:"Avaliação presencial"},
"Demuestras tu nivel dentro y fuera de la moto.":{en:"You show your level on and off the bike.",pt:"Você demonstra seu nível dentro e fora da moto."},
"Selección final 2027":{en:"Final selection 2027",pt:"Seleção final 2027"},
"Se define la grilla de pilotos de la temporada.":{en:"The season's rider grid is defined.",pt:"O grid de pilotos da temporada é definido."},
"Fechas importantes":{en:"Key dates",pt:"Datas importantes"},
"Agenda del programa. Confirma las fechas finales antes de difundir.":{en:"Program schedule. Confirm final dates before publishing.",pt:"Agenda do programa. Confirme as datas finais antes de divulgar."},
"Apertura de postulaciones":{en:"Applications open",pt:"Abertura das inscrições"},
"Cierre de postulaciones":{en:"Applications close",pt:"Encerramento das inscrições"},
"Anuncio de preseleccionados":{en:"Shortlist announcement",pt:"Anúncio dos pré-selecionados"},
"Invitación al Selection Event":{en:"Selection Event invitation",pt:"Convite para o Selection Event"},
"Anuncio de seleccionados 2027":{en:"2027 selected riders announcement",pt:"Anúncio dos selecionados 2027"},
"Los seleccionados son invitados al evento presencial.":{en:"Selected riders are invited to the in-person event.",pt:"Os selecionados são convidados para o evento presencial."},
"Requisitos":{en:"Requirements",pt:"Requisitos"},
"Preguntas frecuentes":{en:"Frequently asked questions",pt:"Perguntas frequentes"},
"¿Cuándo y dónde es el Selection Event?":{en:"When and where is the Selection Event?",pt:"Quando e onde é o Selection Event?"},
"La fecha y sede se comunican a los pilotos invitados por email. Sigue el proceso por ese medio.":{en:"The date and venue are communicated to invited riders by email. Follow the process through that channel.",pt:"A data e o local são comunicados aos pilotos convidados por e-mail. Acompanhe o processo por esse meio."},
"¿En qué idioma postulo?":{en:"In which language do I apply?",pt:"Em que idioma me inscrevo?"},
"Puedes postular en español; la página también está disponible en inglés y portugués.":{en:"You can apply in Spanish; the page is also available in English and Portuguese.",pt:"Você pode se inscrever em espanhol; a página também está disponível em inglês e português."},
"¿Puedo postular si nunca corrí en circuito?":{en:"Can I apply if I have never raced on a circuit?",pt:"Posso me inscrever se nunca corri em circuito?"},
"Sí. Valoramos la experiencia de alto rendimiento en moto en general: MiniGP, motocross, dirt track, karting o minimotos. No es obligatorio venir de road racing.":{en:"Yes. We value high-performance riding experience in general: MiniGP, motocross, dirt track, karting or minibikes. A road-racing background is not required.",pt:"Sim. Valorizamos a experiência de alto rendimento com moto em geral: MiniGP, motocross, dirt track, kart ou minimotos. Não é obrigatório vir do road racing."},
"¿Tiene costo postular?":{en:"Is there a cost to apply?",pt:"A inscrição tem custo?"},
"La postulación online al Selection Program no tiene costo. Los detalles de la temporada se informan a los seleccionados.":{en:"Applying online to the Selection Program is free of charge. Season details are shared with selected riders.",pt:"A inscrição online no Selection Program é gratuita. Os detalhes da temporada são informados aos selecionados."},
"Soy menor de edad, ¿qué necesito?":{en:"I am a minor — what do I need?",pt:"Sou menor de idade, o que preciso?"},
"Necesitas los datos y la autorización de tu padre, madre o tutor, además del documento correspondiente. Todo se carga en el formulario.":{en:"You need your parent's or guardian's details and authorization, plus the corresponding ID document. Everything is uploaded in the form.",pt:"Você precisa dos dados e da autorização do pai, mãe ou responsável, além do documento correspondente. Tudo é enviado no formulário."},
"Pilotos jóvenes de toda Latinoamérica. No es obligatorio venir de road racing: buscamos talento y mentalidad.":{en:"Young riders from all over Latin America. A road-racing background is not required: we look for talent and mindset.",pt:"Jovens pilotos de toda a América Latina. Não é obrigatório vir do road racing: buscamos talento e mentalidade."},
"Velocidad, MiniGP, motocross, dirt track, karting o minimotos.":{en:"Road racing, MiniGP, motocross, dirt track, karting or minibikes.",pt:"Velocidade, MiniGP, motocross, dirt track, kart ou minimotos."},
"¿Listo para":{en:"Ready to",pt:"Pronto para"},
"empezar?":{en:"start?",pt:"começar?"},
"¿Quién puede":{en:"Who can",pt:"Quem pode"},
"postular?":{en:"apply?",pt:"se inscrever?"},
"¿Qué es":{en:"What is",pt:"O que é"},
"Moto4 Latin Cup?":{en:"the Moto4 Latin Cup?",pt:"a Moto4 Latin Cup?"},
"Una postulación completa y bien presentada tiene muchas más chances. Prepara esto antes de empezar:":{en:"A complete, well-presented application has much better chances. Prepare this before you start:",pt:"Uma inscrição completa e bem apresentada tem muito mais chances. Prepare isto antes de começar:"}
};

/* ===== MOTOR ===== */
var LANGS=[["es","Español"],["en","English"],["pt","Português"]];
var cur = "es";
try{
  var m4qp = new URLSearchParams(window.location.search).get("lang");
  if(m4qp && ["es","en","pt"].indexOf(m4qp.toLowerCase())!==-1){
    cur = m4qp.toLowerCase();
    localStorage.setItem("m4lang", cur);
  } else {
    cur = localStorage.getItem("m4lang") || "es";
  }
}catch(e){ cur = "es"; }

function walk(root, fn){
  var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false), n;
  while((n = w.nextNode())){
    var p = n.parentNode && n.parentNode.nodeName;
    if(p==="SCRIPT"||p==="STYLE") continue;
    fn(n);
  }
}
function apply(root){
  root = root || document.body;
  walk(root, function(n){
    if(n.__es===undefined){ var t=n.nodeValue; if(t && t.trim().length>1) n.__es=t; else return; }
    var es = n.__es, key = es.trim();
    if(cur==="es"){ n.nodeValue = es; return; }
    var e = D[key];
    if(e && e[cur]){ n.nodeValue = es.replace(key, e[cur]); }
    else { n.nodeValue = es; }
  });
  var phs = root.querySelectorAll ? root.querySelectorAll("[placeholder]") : [];
  phs.forEach(function(el){
    if(el.__esph===undefined) el.__esph = el.getAttribute("placeholder");
    var e = D[el.__esph];
    el.setAttribute("placeholder", (cur!=="es" && e && e[cur]) ? e[cur] : el.__esph);
  });
}
window.m4Apply = apply;

/* ===== SELECTOR (botón flotante arriba a la derecha) ===== */
function ui(){
  var css = document.createElement("style");
  css.textContent = ".m4lang{position:fixed;top:88px;right:12px;z-index:300;font-family:inherit}"+
    "@media(max-width:600px){.m4lang{opacity:.55;top:78px;right:8px}.m4lang:hover,.m4lang:active,.m4lang:focus-within{opacity:1}}"+
    ".m4lang button{background:rgba(10,4,16,.88);border:1px solid rgba(214,61,252,.5);color:#f2eaf7;border-radius:20px;padding:7px 14px;font-size:13px;cursor:pointer;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}"+
    ".m4lang .m4menu{display:none;position:absolute;right:0;top:40px;background:#160820;border:1px solid rgba(214,61,252,.5);border-radius:12px;overflow:hidden;min-width:130px;box-shadow:0 12px 32px rgba(0,0,0,.5)}"+
    ".m4lang.open .m4menu{display:block}"+
    ".m4lang .m4menu div{padding:10px 16px;font-size:14px;color:#e9d8ef;cursor:pointer}"+
    ".m4lang .m4menu div:hover{background:#2a0f38}"+
    ".m4lang .m4menu div.act{color:#E37BFD;font-weight:700}";
  document.head.appendChild(css);
  var box = document.createElement("div"); box.className="m4lang";
  var btn = document.createElement("button");
  var menu = document.createElement("div"); menu.className="m4menu";
  function label(){ var l=LANGS.filter(function(x){return x[0]===cur;})[0]; btn.textContent = "\uD83C\uDF10 " + (l?l[1]:"Español") + " \u25BE"; }
  LANGS.forEach(function(L){
    var it = document.createElement("div"); it.textContent = L[1];
    if(L[0]===cur) it.className="act";
    it.addEventListener("click", function(){
      cur = L[0];
      try{ localStorage.setItem("m4lang", cur); }catch(e){}
      menu.querySelectorAll("div").forEach(function(d){d.className="";});
      it.className="act"; label(); box.classList.remove("open");
      apply();
    });
    menu.appendChild(it);
  });
  btn.addEventListener("click", function(e){ e.stopPropagation(); box.classList.toggle("open"); });
  document.addEventListener("click", function(){ box.classList.remove("open"); });
  label();
  box.appendChild(btn); box.appendChild(menu);
  document.body.appendChild(box);
}
if(document.readyState==="loading"){ document.addEventListener("DOMContentLoaded", function(){ ui(); if(cur!=="es") apply(); }); }
else { ui(); if(cur!=="es") apply(); }
})();
