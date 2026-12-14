// Estímulos del estudio piloto para el móvil (versión en portugués europeo)
// Fuente: Anexo VIII del proyecto (estímulos revisados tras el panel de personas expertas), con los 60 ítems
// seleccionados (excluidos: 1, 5, 9, 10, 11, 12, 23, 39, 41, 49, 61, 66, 67, 69 y 71). «formulacion» es la versión
// en primera persona que se muestra en la burbuja de la persona participante; «formulacion_original», la del Anexo VIII.
// Contextos de los ítems 15, 18, 27 y 32 corregidos por claridad (14/12/2026; en cursiva en el Anexo VIII).
const ESTIMULOS = [
 {
  "item": 2,
  "contexto": "Partilhas casa com o teu par há um ano. Incomoda-te que as tarefas não estejam divididas. Acabas sempre por ser tu a limpar.",
  "formulacion_original": "Recentemente, alheou-se por completo da limpeza.",
  "formulacion": "Recentemente, o meu par alheou-se por completo da limpeza.",
  "objetiva": "Ou seja, recentemente o teu par não participou na limpeza da casa.",
  "emocional": "Ou seja, incomodou-te a falta de ajuda já que te importa cuidar da casa.",
  "repeticion": "Ou seja, recentemente o teu par alheou-se por completo da limpeza."
 },
 {
  "item": 3,
  "contexto": "Tu e o teu par estavam a poupar para uma viagem. Tinham uma conta conjunta para esse dinheiro. Há meses que não se davam a caprichos.",
  "formulacion_original": "Recentemente, esbanjou parte das poupanças numa consola.",
  "formulacion": "Recentemente, o meu par esbanjou parte das poupanças numa consola.",
  "objetiva": "Ou seja, recentemente o teu par usou parte das poupanças para uma consola.",
  "emocional": "Ou seja, indignou-te que as gastasse já que te importa criar um projeto comum.",
  "repeticion": "Ou seja, recentemente o teu par esbanjou parte das poupanças numa consola."
 },
 {
  "item": 4,
  "contexto": "A tua família organizou um almoço para conhecer o teu par. Esse dia era muito especial para ti. Tinhas falado muito bem do teu par à tua família.",
  "formulacion_original": "No outro dia, nesse almoço, menosprezou a tua família.",
  "formulacion": "No outro dia, nesse almoço, o meu par menosprezou a minha família.",
  "objetiva": "Ou seja, nesse almoço o teu par fez comentários negativos sobre a tua família.",
  "emocional": "Ou seja, magoou-te o que disse porque a tua família é importante para ti.",
  "repeticion": "Ou seja, no outro dia, nesse almoço, o teu par menosprezou a tua família."
 },
 {
  "item": 6,
  "contexto": "Há algum tempo que tens problemas no trabalho e contaste-o ao teu par. Para ti é um assunto delicado. Não o tinhas contado a mais ninguém.",
  "formulacion_original": "Recentemente, expôs os teus problemas laborais à frente dos amigos.",
  "formulacion": "Recentemente, o meu par expôs os meus problemas laborais à frente dos amigos.",
  "objetiva": "Ou seja, recentemente o teu par falou dos teus problemas laborais com os amigos.",
  "emocional": "Ou seja, envergonhou-te que o contasse já que te importa a confiança no casal.",
  "repeticion": "Ou seja, recentemente o teu par expôs os teus problemas laborais à frente dos amigos."
 },
 {
  "item": 7,
  "contexto": "Tu e o teu par discutem muitas vezes por causa do telemóvel. Incomoda-te que o use quando estão a conversar. Querias contar-lhe algo importante.",
  "formulacion_original": "Recentemente, ignorou-te a olhar para o telemóvel o jantar todo.",
  "formulacion": "Recentemente, o meu par ignorou-me a olhar para o telemóvel o jantar todo.",
  "objetiva": "Ou seja, recentemente o teu par esteve a olhar para o telemóvel durante todo o jantar.",
  "emocional": "Ou seja, desiludiu-te não poder contar-lhe já que te importa que o teu par te ouça.",
  "repeticion": "Ou seja, recentemente o teu par ignorou-te a olhar para o telemóvel o jantar todo."
 },
 {
  "item": 8,
  "contexto": "Era o vosso aniversário de namoro. Tinhas preparado uma surpresa com muito carinho. Andavas há semanas a organizá-la.",
  "formulacion_original": "Recentemente, esqueceu-se do aniversário e chegou tardíssimo.",
  "formulacion": "Recentemente, o meu par esqueceu-se do aniversário e chegou tardíssimo.",
  "objetiva": "Ou seja, recentemente o teu par não se lembrou do aniversário e chegou tarde.",
  "emocional": "Ou seja, doeu-te que se esquecesse dele já que te importa que também o valorize.",
  "repeticion": "Ou seja, recentemente o teu par esqueceu-se do aniversário e chegou tardíssimo."
 },
 {
  "item": 13,
  "contexto": "Tu e o teu par partilham o carro. Tinham combinado avisar-se antes de o usar. Tinhas uma entrevista de emprego.",
  "formulacion_original": "Recentemente, levou o carro sem te avisar e perdeste a entrevista.",
  "formulacion": "Recentemente, o meu par levou o carro sem me avisar e perdi a entrevista.",
  "objetiva": "Ou seja, recentemente o teu par usou o carro sem te avisar e não chegaste à entrevista.",
  "emocional": "Ou seja, frustrou-te que levasse o carro pois a entrevista era importante para ti.",
  "repeticion": "Ou seja, recentemente o teu par levou o carro sem te avisar e perdeste a entrevista."
 },
 {
  "item": 14,
  "contexto": "As tuas amizades são muito importantes para ti. Tinhas organizado um jantar para as apresentar ao teu par. Custou-te muito acertar as datas.",
  "formulacion_original": "Recentemente, deu uma tampa às tuas amizades no jantar à última hora.",
  "formulacion": "Recentemente, o meu par deu uma tampa às minhas amizades no jantar à última hora.",
  "objetiva": "Ou seja, recentemente o teu par não compareceu ao jantar com as tuas amizades.",
  "emocional": "Ou seja, desiludiu-te que não fosse porque te importa dar esse passo na relação.",
  "repeticion": "Ou seja, recentemente o teu par deu uma tampa às tuas amizades no jantar à última hora."
 },
 {
  "item": 15,
  "contexto": "Tu e o teu par discutiram por causa de dinheiro. Querias falar disso com calma. Ligaste-lhe para tentar resolver a situação.",
  "formulacion_original": "Recentemente, desligou-te o telefone a meio da conversa.",
  "formulacion": "Recentemente, o meu par desligou-me o telefone a meio da conversa.",
  "objetiva": "Ou seja, recentemente o teu par terminou a chamada antes de acabar a conversa.",
  "emocional": "Ou seja, custou-te que desligasse pois precisas de falar das coisas com calma.",
  "repeticion": "Ou seja, recentemente o teu par desligou-te o telefone a meio da conversa."
 },
 {
  "item": 16,
  "contexto": "Há meses que te preparas para um concurso público. O teu par sabe como isso é importante para ti. Passaste no primeiro exame.",
  "formulacion_original": "Recentemente, menosprezou a tua aprovação à frente dos pais.",
  "formulacion": "Recentemente, o meu par menosprezou a minha aprovação à frente dos pais.",
  "objetiva": "Ou seja, recentemente o teu par tirou importância à tua aprovação à frente dos pais.",
  "emocional": "Ou seja, desiludiu-te o seu comentário já que te importa que celebre os teus êxitos.",
  "repeticion": "Ou seja, recentemente o teu par menosprezou a tua aprovação à frente dos pais."
 },
 {
  "item": 17,
  "contexto": "A família do teu par vem muitas vezes a vossa casa. Gostavas de ter mais tempo a dois. Falaram disso há pouco tempo.",
  "formulacion_original": "No outro dia, convidou a família para passar o fim de semana sem te consultar.",
  "formulacion": "No outro dia, o meu par convidou a família para passar o fim de semana sem me consultar.",
  "objetiva": "Ou seja, no outro dia o teu par organizou uma visita da família sem falar antes contigo.",
  "emocional": "Ou seja, incomodou-te não participar na decisão já que te importa que a vossa casa seja dos dois.",
  "repeticion": "Ou seja, no outro dia o teu par convidou a família para passar o fim de semana sem te consultar."
 },
 {
  "item": 18,
  "contexto": "Celebravas o teu aniversário com as tuas amizades e o teu par. Estavas a divertir-te muito. Há muito tempo que não saíam.",
  "formulacion_original": "Recentemente, fez-te uma cena à frente de toda a gente no teu aniversário.",
  "formulacion": "Recentemente, o meu par fez-me uma cena à frente de toda a gente no meu aniversário.",
  "objetiva": "Ou seja, recentemente o teu par discutiu contigo à frente de toda a gente no teu aniversário.",
  "emocional": "Ou seja, envergonhou-te a discussão já que te importa que cuidem da relação à frente dos outros.",
  "repeticion": "Ou seja, recentemente o teu par fez-te uma cena à frente de toda a gente no teu aniversário."
 },
 {
  "item": 19,
  "contexto": "Tinhas pedido ao teu par que levantasse uma encomenda importante. Era o presente para a tua mãe. Só tinha de passar pelos correios.",
  "formulacion_original": "No outro dia, não se deu ao trabalho de levantar a encomenda e devolveram-na.",
  "formulacion": "No outro dia, o meu par não se deu ao trabalho de levantar a encomenda e devolveram-na.",
  "objetiva": "Ou seja, no outro dia o teu par não foi levantar a encomenda aos correios e por isso devolveram-na.",
  "emocional": "Ou seja, desiludiu-te que não fosse levantar a encomenda já que te importa contar com o teu par.",
  "repeticion": "Ou seja, no outro dia o teu par não se deu ao trabalho de levantar a encomenda e devolveram-na."
 },
 {
  "item": 20,
  "contexto": "Tu e o teu par andam à procura de casa. É uma decisão que vos afeta aos dois por igual. Tinham combinado vê-la em conjunto.",
  "formulacion_original": "Recentemente, foi ver uma casa nas tuas costas.",
  "formulacion": "Recentemente, o meu par foi ver uma casa nas minhas costas.",
  "objetiva": "Ou seja, recentemente o teu par foi ver uma casa sem contar contigo.",
  "emocional": "Ou seja, incomodou-te que fosse sem ti porque te importa que decidam juntos.",
  "repeticion": "Ou seja, recentemente o teu par foi ver uma casa nas tuas costas."
 },
 {
  "item": 21,
  "contexto": "O teu par sabe que te custa falar em público. Tinhas de fazer um discurso no casamento do teu irmão. Pediste-lhe que te ajudasse a prepará-lo.",
  "formulacion_original": "Recentemente, riu-se do teu discurso enquanto ensaiavas.",
  "formulacion": "Recentemente, o meu par riu-se do meu discurso enquanto eu ensaiava.",
  "objetiva": "Ou seja, recentemente o teu par interrompeu com risos o teu ensaio do discurso.",
  "emocional": "Ou seja, magoou-te que se risse porque te importa sentir o seu apoio.",
  "repeticion": "Ou seja, recentemente o teu par riu-se do teu discurso enquanto ensaiavas."
 },
 {
  "item": 22,
  "contexto": "Tu e o teu par combinaram não falar de trabalho aos fins de semana. Era um acordo importante para descansar. No domingo iam passar o dia no campo.",
  "formulacion_original": "Recentemente, passou o domingo inteiro a responder a e-mails do trabalho.",
  "formulacion": "Recentemente, o meu par passou o domingo inteiro a responder a e-mails do trabalho.",
  "objetiva": "Ou seja, recentemente o teu par esteve o domingo todo a responder a e-mails do trabalho.",
  "emocional": "Ou seja, frustrou-te o domingo de trabalho porque te importa o tempo que passam a dois.",
  "repeticion": "Ou seja, recentemente o teu par passou o domingo inteiro a responder a e-mails do trabalho."
 },
 {
  "item": 24,
  "contexto": "Tu e o teu par queriam adotar um gato siamês. Tinham falado disso muitas vezes. Era uma decisão partilhada.",
  "formulacion_original": "Recentemente, pôs de parte a adoção sem contar contigo.",
  "formulacion": "Recentemente, o meu par pôs de parte a adoção sem contar comigo.",
  "objetiva": "Ou seja, recentemente o teu par decidiu não adotar o gato sem falar contigo.",
  "emocional": "Ou seja, doeu-te não decidirem em conjunto porque te importa decidir a dois.",
  "repeticion": "Ou seja, recentemente o teu par pôs de parte a adoção sem contar contigo."
 },
 {
  "item": 25,
  "contexto": "O teu par sabia que estavas a ter uma semana má. Pediste-lhe que te ligasse ao sair do trabalho. Precisavas de desabafar.",
  "formulacion_original": "No outro dia, deixou as tuas mensagens sem resposta a tarde toda.",
  "formulacion": "No outro dia, o meu par deixou as minhas mensagens sem resposta a tarde toda.",
  "objetiva": "Ou seja, no outro dia o teu par não te ligou nem respondeu às tuas mensagens à tarde.",
  "emocional": "Ou seja, preocupou-te não ter notícias já que te importa sentir o seu apoio se o pedes.",
  "repeticion": "Ou seja, no outro dia o teu par deixou as tuas mensagens sem resposta a tarde toda."
 },
 {
  "item": 26,
  "contexto": "Adoras cozinhar para o teu par. Tinhas preparado o seu prato preferido. Levou-te a tarde toda.",
  "formulacion_original": "Recentemente, desprezou o jantar e pediu comida ao domicílio.",
  "formulacion": "Recentemente, o meu par desprezou o jantar e pediu comida ao domicílio.",
  "objetiva": "Ou seja, recentemente o teu par não provou o jantar e pediu comida ao domicílio.",
  "emocional": "Ou seja, magoou-te que nem o provasse já que te importa que valorize o que preparas.",
  "repeticion": "Ou seja, recentemente o teu par desprezou o jantar e pediu comida ao domicílio."
 },
 {
  "item": 27,
  "contexto": "Tu e o teu par estavam a ver uma série em conjunto. Tinham combinado vê-la sempre ao mesmo tempo. Faltavam-vos só dois episódios.",
  "formulacion_original": "Recentemente, viu o final da série sem ti e estragou-te a surpresa.",
  "formulacion": "Recentemente, o meu par viu o final da série sem mim e estragou-me a surpresa.",
  "objetiva": "Ou seja, recentemente o teu par viu o desfecho da série sem ti e contou-te o que acontecia.",
  "emocional": "Ou seja, entristeceu-te que o visse sem ti já que te importa que cumpram o que combinam.",
  "repeticion": "Ou seja, recentemente o teu par viu o final da série sem ti e estragou-te a surpresa."
 },
 {
  "item": 28,
  "contexto": "Contaste ao teu par que os teus pais se estão a separar. É um assunto que te afeta muito. Pediste-lhe discrição.",
  "formulacion_original": "Recentemente, espalhou a questão dos teus pais num grupo de amigos.",
  "formulacion": "Recentemente, o meu par espalhou a questão dos meus pais num grupo de amigos.",
  "objetiva": "Ou seja, recentemente o teu par falou dos teus pais com um grupo de amigos.",
  "emocional": "Ou seja, ofendeu-te que o contasse já que te importa proteger a tua família.",
  "repeticion": "Ou seja, recentemente o teu par espalhou a questão dos teus pais num grupo de amigos."
 },
 {
  "item": 29,
  "contexto": "Tu e o teu par iam a um concerto. Compraste os bilhetes há meses. Era a tua banda preferida.",
  "formulacion_original": "Recentemente, vendeu o bilhete do concerto sem te dizer.",
  "formulacion": "Recentemente, o meu par vendeu o bilhete do concerto sem me dizer.",
  "objetiva": "Ou seja, recentemente o teu par vendeu o bilhete do concerto sem falar contigo.",
  "emocional": "Ou seja, desiludiu-te que o vendesse porque te importava ir a esse concerto.",
  "repeticion": "Ou seja, recentemente o teu par vendeu o bilhete do concerto sem te dizer."
 },
 {
  "item": 30,
  "contexto": "O teu par conduz quando vão de viagem. Já lhe pediste muitas vezes que vá mais devagar. Isso causa-te muita ansiedade.",
  "formulacion_original": "Recentemente, conduziu a toda a velocidade ignorando os teus pedidos.",
  "formulacion": "Recentemente, o meu par conduziu a toda a velocidade ignorando os meus pedidos.",
  "objetiva": "Ou seja, recentemente o teu par conduziu depressa apesar de lhe pedires que fosse mais devagar.",
  "emocional": "Ou seja, incomodou-te que ignorasse o teu pedido porque te importa que respeite o que pedes.",
  "repeticion": "Ou seja, recentemente o teu par conduziu a toda a velocidade ignorando os teus pedidos."
 },
 {
  "item": 31,
  "contexto": "Há semanas que pedias ao teu par que arranjasse a torneira. Tinha-te dito que tratava disso. A cozinha ficou inundada.",
  "formulacion_original": "Recentemente, atirou-te as culpas da inundação.",
  "formulacion": "Recentemente, o meu par atirou-me as culpas da inundação.",
  "objetiva": "Ou seja, recentemente o teu par disse que a inundação foi culpa tua.",
  "emocional": "Ou seja, custou-te que te culpasse porque te importa enfrentá-lo como casal.",
  "repeticion": "Ou seja, recentemente o teu par atirou-te as culpas da inundação."
 },
 {
  "item": 32,
  "contexto": "Este ano era a vez de passarem o Natal com a tua família. Os teus pais tinham tudo preparado. Tinhas combinado isso com o teu par no verão.",
  "formulacion_original": "No outro dia, recusou-se terminantemente a ir a casa dos teus pais.",
  "formulacion": "No outro dia, o meu par recusou-se terminantemente a ir a casa dos meus pais.",
  "objetiva": "Ou seja, no outro dia o teu par afirmou que não iria a casa dos teus pais.",
  "emocional": "Ou seja, entristeceu-te a recusa já que te importa que conviva com a tua família.",
  "repeticion": "Ou seja, no outro dia o teu par recusou-se terminantemente a ir a casa dos teus pais."
 },
 {
  "item": 33,
  "contexto": "O teu par sabe que te importa a tua imagem nas redes sociais. Pediste-lhe que não publicasse fotos tuas sem te perguntar. Falaram disso várias vezes.",
  "formulacion_original": "Recentemente, publicou uma foto tua ridícula nas redes sociais.",
  "formulacion": "Recentemente, o meu par publicou uma foto minha ridícula nas redes sociais.",
  "objetiva": "Ou seja, recentemente o teu par publicou uma foto tua nas redes sociais sem te perguntar.",
  "emocional": "Ou seja, envergonhou-te que a publicasse já que te importa decidir sobre a tua imagem.",
  "repeticion": "Ou seja, recentemente o teu par publicou uma foto tua ridícula nas redes sociais."
 },
 {
  "item": 34,
  "contexto": "Tinhas febre e estavas em casa. Pediste ao teu par que te comprasse medicamentos. Disse-te que não demorava.",
  "formulacion_original": "No outro dia, esqueceu-se de ti e ficou nos copos com os amigos.",
  "formulacion": "No outro dia, o meu par esqueceu-se de mim e ficou nos copos com os amigos.",
  "objetiva": "Ou seja, no outro dia o teu par ficou com as amizades e não trouxe os medicamentos.",
  "emocional": "Ou seja, doeu-te que não os trouxesse porque te importa que cuide de ti se estás mal.",
  "repeticion": "Ou seja, no outro dia o teu par esqueceu-se de ti e ficou nos copos com os amigos."
 },
 {
  "item": 35,
  "contexto": "O teu par pediu-te ajuda com o trabalho final. Dedicaste-lhe vários fins de semana. Apresentou-o perante o júri.",
  "formulacion_original": "No outro dia, atribuiu-se todo o mérito à frente dos colegas.",
  "formulacion": "No outro dia, o meu par atribuiu-se todo o mérito à frente dos colegas.",
  "objetiva": "Ou seja, no outro dia o teu par não mencionou a tua ajuda à frente dos colegas.",
  "emocional": "Ou seja, frustrou-te que não te nomeasse já que te importa que se veja o teu esforço.",
  "repeticion": "Ou seja, no outro dia o teu par atribuiu-se todo o mérito à frente dos colegas."
 },
 {
  "item": 36,
  "contexto": "Tu e o teu par discutiram no fim de semana. Querias resolver isso quanto antes. Escreveste-lhe para conversarem.",
  "formulacion_original": "Recentemente, bloqueou-te no telemóvel durante dois dias.",
  "formulacion": "Recentemente, o meu par bloqueou-me no telemóvel durante dois dias.",
  "objetiva": "Ou seja, recentemente o teu par deixou de te responder durante dois dias.",
  "emocional": "Ou seja, doeu-te o silêncio já que te importa resolver os conflitos.",
  "repeticion": "Ou seja, recentemente o teu par bloqueou-te no telemóvel durante dois dias."
 },
 {
  "item": 37,
  "contexto": "Uma pessoa muito próxima de ti ia casar-se. O teu par também tinha convite. Era um dia muito especial para ti.",
  "formulacion_original": "Recentemente, embebedou-se no casamento e deixou-te em ridículo.",
  "formulacion": "Recentemente, o meu par embebedou-se no casamento e deixou-me em ridículo.",
  "objetiva": "Ou seja, recentemente o teu par bebeu demasiado durante o casamento e portou-se mal.",
  "emocional": "Ou seja, envergonhou-te o que fez no casamento porque esse dia era especial para ti.",
  "repeticion": "Ou seja, recentemente o teu par embebedou-se no casamento e deixou-te em ridículo."
 },
 {
  "item": 38,
  "contexto": "Tinham-te oferecido um emprego noutra cidade. Querias decidir com o teu par. Pediste-lhe tempo para pensar com calma.",
  "formulacion_original": "Recentemente, encerrou a conversa sobre o emprego dizendo que era um disparate.",
  "formulacion": "Recentemente, o meu par encerrou a conversa sobre o emprego dizendo que era um disparate.",
  "objetiva": "Ou seja, recentemente o teu par terminou a conversa sobre o emprego dizendo que não fazia sentido.",
  "emocional": "Ou seja, frustrou-te que encerrasse a conversa já que te importa que essa decisão seja dos dois.",
  "repeticion": "Ou seja, recentemente o teu par encerrou a conversa sobre o emprego dizendo que era um disparate."
 },
 {
  "item": 40,
  "contexto": "Custa-te relacionar-te com a família do teu par. Pediste-lhe que te ajudasse a integrar-te. Foram a casa dos pais do teu par.",
  "formulacion_original": "No outro dia, abandonou-te a tarde toda com a família e foi para o sofá.",
  "formulacion": "No outro dia, o meu par abandonou-me a tarde toda com a família e foi para o sofá.",
  "objetiva": "Ou seja, no outro dia o teu par passou a tarde no sofá enquanto ficavas com a família.",
  "emocional": "Ou seja, incomodou-te ficar sem a sua companhia já que te importa que esteja ao teu lado.",
  "repeticion": "Ou seja, no outro dia o teu par abandonou-te a tarde toda com a família e foi para o sofá."
 },
 {
  "item": 42,
  "contexto": "Tinhas-te inscrito em aulas de dança. Era algo que querias muito. Pediste ao teu par que te acompanhasse à primeira.",
  "formulacion_original": "Recentemente, ridicularizou as tuas aulas de dança à frente dos amigos.",
  "formulacion": "Recentemente, o meu par ridicularizou as minhas aulas de dança à frente dos amigos.",
  "objetiva": "Ou seja, recentemente o teu par fez piadas sobre as tuas aulas de dança com as amizades.",
  "emocional": "Ou seja, magoaram-te as piadas porque as tuas aulas de dança são importantes para ti.",
  "repeticion": "Ou seja, recentemente o teu par ridicularizou as tuas aulas de dança à frente dos amigos."
 },
 {
  "item": 43,
  "contexto": "Tu e o teu par tinham reservado uma casa de turismo rural. Pagaste tu o sinal. Combinaram que te devolveria a sua parte.",
  "formulacion_original": "Recentemente, recusou-se a pagar-te a sua parte da reserva.",
  "formulacion": "Recentemente, o meu par recusou-se a pagar-me a sua parte da reserva.",
  "objetiva": "Ou seja, recentemente o teu par disse que não pagaria a sua parte da reserva.",
  "emocional": "Ou seja, irritou-te que não pagasse porque te importa cumprir o que se combina.",
  "repeticion": "Ou seja, recentemente o teu par recusou-se a pagar-te a sua parte da reserva."
 },
 {
  "item": 44,
  "contexto": "A tua mãe estava no hospital. Pediste ao teu par que te acompanhasse a visitá-la. Disse-te que ia tentar ir.",
  "formulacion_original": "No outro dia, preferiu ficar a jogar consola e não apareceu.",
  "formulacion": "No outro dia, o meu par preferiu ficar a jogar consola e não apareceu.",
  "objetiva": "Ou seja, no outro dia o teu par ficou em casa a jogar e não foi ao hospital.",
  "emocional": "Ou seja, doeu-te que não fosse já que te importa ter a sua companhia nos maus momentos.",
  "repeticion": "Ou seja, no outro dia o teu par preferiu ficar a jogar consola e não apareceu."
 },
 {
  "item": 45,
  "contexto": "Tu e o teu par queriam redecorar a sala. Tinham escolhido as cores em conjunto. Foste comprar a tinta.",
  "formulacion_original": "No outro dia, pintou a sala de outra cor sem te consultar.",
  "formulacion": "No outro dia, o meu par pintou a sala de outra cor sem me consultar.",
  "objetiva": "Ou seja, no outro dia o teu par pintou a sala de outra cor sem falar contigo.",
  "emocional": "Ou seja, incomodou-te que a pintasse sem ti já que te importa que decidam juntos.",
  "repeticion": "Ou seja, no outro dia o teu par pintou a sala de outra cor sem te consultar."
 },
 {
  "item": 46,
  "contexto": "Custa-te concentrar-te quando a casa está desarrumada. Já o disseste muitas vezes. Tinham visitas no sábado.",
  "formulacion_original": "Recentemente, deixou a casa toda de pernas para o ar antes da visita.",
  "formulacion": "Recentemente, o meu par deixou a casa toda de pernas para o ar antes da visita.",
  "objetiva": "Ou seja, recentemente o teu par deixou a casa desarrumada mesmo antes de chegar a visita.",
  "emocional": "Ou seja, angustiou-te que deixasse a casa assim porque te importa receber bem quem vos visita.",
  "repeticion": "Ou seja, recentemente o teu par deixou a casa toda de pernas para o ar antes da visita."
 },
 {
  "item": 47,
  "contexto": "Tinhas oferecido ao teu par um relógio muito especial. Tinha sido do teu avô. Pediste-lhe que o estimasse.",
  "formulacion_original": "Recentemente, perdeu o relógio e nem sequer pediu desculpa.",
  "formulacion": "Recentemente, o meu par perdeu o relógio e nem sequer pediu desculpa.",
  "objetiva": "Ou seja, recentemente o teu par perdeu o relógio e não pediu desculpa.",
  "emocional": "Ou seja, doeu-te a perda do relógio porque essa recordação familiar te importa.",
  "repeticion": "Ou seja, recentemente o teu par perdeu o relógio e nem sequer pediu desculpa."
 },
 {
  "item": 48,
  "contexto": "Tu e o teu par iam ao casamento da tua prima. Andavas há semanas a organizar a viagem. Já tinham os bilhetes de comboio.",
  "formulacion_original": "No outro dia, adormeceu e perderam o comboio.",
  "formulacion": "No outro dia, o meu par adormeceu e perdemos o comboio.",
  "objetiva": "Ou seja, no outro dia o teu par não acordou a tempo e perderam o comboio.",
  "emocional": "Ou seja, frustrou-te perder o comboio pois querias ir ao casamento da prima.",
  "repeticion": "Ou seja, no outro dia o teu par adormeceu e perderam o comboio."
 },
 {
  "item": 50,
  "contexto": "Tu e o teu par falaram sobre como celebrar o teu aniversário. Disseste-lhe que querias algo tranquilo. Apetecia-te um jantar a dois.",
  "formulacion_original": "Recentemente, organizou-te uma festa gigantesca sem te perguntar.",
  "formulacion": "Recentemente, o meu par organizou-me uma festa gigantesca sem me perguntar.",
  "objetiva": "Ou seja, recentemente o teu par organizou uma festa grande sem te perguntar.",
  "emocional": "Ou seja, angustiou-te que fosse tão grande pois querias uma festa mais íntima.",
  "repeticion": "Ou seja, recentemente o teu par organizou-te uma festa gigantesca sem te perguntar."
 },
 {
  "item": 51,
  "contexto": "O teu par pediu-te dinheiro emprestado para um imprevisto. Emprestaste-lhe uma quantia importante. Prometeu devolvê-lo nesse mês.",
  "formulacion_original": "Recentemente, voltou a enrolar-te com o dinheiro.",
  "formulacion": "Recentemente, o meu par voltou a enrolar-me com o dinheiro.",
  "objetiva": "Ou seja, recentemente o teu par voltou a adiar a devolução do dinheiro.",
  "emocional": "Ou seja, preocupou-te a dívida pois precisas de poder confiar na sua palavra.",
  "repeticion": "Ou seja, recentemente o teu par voltou a enrolar-te com o dinheiro."
 },
 {
  "item": 52,
  "contexto": "Tu e o teu par decidiram ter uma horta na varanda. Normalmente és tu quem a rega. Ias passar o fim de semana fora.",
  "formulacion_original": "No outro dia, deixou secar todas as plantas.",
  "formulacion": "No outro dia, o meu par deixou secar todas as plantas.",
  "objetiva": "Ou seja, no outro dia o teu par não regou as plantas e secaram.",
  "emocional": "Ou seja, entristeceu-te que não cuidasse das plantas, que tanto te importam.",
  "repeticion": "Ou seja, no outro dia o teu par deixou secar todas as plantas."
 },
 {
  "item": 53,
  "contexto": "Estás a preparar uma maratona. Há meses que treinas com muita disciplina. Custou-te muito conseguir o dorsal.",
  "formulacion_original": "No outro dia, troçou do teu treino à frente das tuas amizades.",
  "formulacion": "No outro dia, o meu par troçou do meu treino à frente das minhas amizades.",
  "objetiva": "Ou seja, no outro dia o teu par fez piadas sobre o teu treino à frente das tuas amizades.",
  "emocional": "Ou seja, ofenderam-te as piadas que fez porque o teu treino é algo importante para ti.",
  "repeticion": "Ou seja, no outro dia o teu par troçou do teu treino à frente das tuas amizades."
 },
 {
  "item": 54,
  "contexto": "Tu e o teu par queriam passar as férias na praia. Tinham falado disso durante meses. Já tinhas pedido os dias no trabalho.",
  "formulacion_original": "Recentemente, reservou uma viagem à serra sem te dizer nada.",
  "formulacion": "Recentemente, o meu par reservou uma viagem à serra sem me dizer nada.",
  "objetiva": "Ou seja, recentemente o teu par reservou uma viagem à serra sem falar contigo.",
  "emocional": "Ou seja, incomodou-te que não te consultasse já que te importa planear as férias juntos.",
  "repeticion": "Ou seja, recentemente o teu par reservou uma viagem à serra sem te dizer nada."
 },
 {
  "item": 55,
  "contexto": "O teu par trabalha a partir de casa. Tu também precisas do escritório alguns dias. Tinham feito um calendário para o partilhar.",
  "formulacion_original": "Recentemente, apoderou-se do escritório no dia que te cabia a ti.",
  "formulacion": "Recentemente, o meu par apoderou-se do escritório no dia que me cabia a mim.",
  "objetiva": "Ou seja, recentemente o teu par usou o escritório no dia que te correspondia.",
  "emocional": "Ou seja, irritou-te que o usasse no teu dia pois precisas que se respeite o combinado.",
  "repeticion": "Ou seja, recentemente o teu par apoderou-se do escritório no dia que te cabia a ti."
 },
 {
  "item": 56,
  "contexto": "Tens um animal de estimação que adoras. O teu par ficou responsável enquanto viajavas. Deixaste-lhe instruções muito claras.",
  "formulacion_original": "No outro dia, esqueceu-se de dar a medicação ao gato.",
  "formulacion": "No outro dia, o meu par esqueceu-se de dar a medicação ao gato.",
  "objetiva": "Ou seja, no outro dia o teu par não deu a medicação ao gato como lhe indicaste.",
  "emocional": "Ou seja, preocupou-te que se esquecesse dela porque a saúde do teu gato é importante.",
  "repeticion": "Ou seja, no outro dia o teu par esqueceu-se de dar a medicação ao gato."
 },
 {
  "item": 57,
  "contexto": "O teu par conhece o teu medo de cães grandes. Pediste-lhe que não trouxesse para casa o cão do irmão. Falaram disso com clareza.",
  "formulacion_original": "Recentemente, trouxe o cão para casa sem te avisar.",
  "formulacion": "Recentemente, o meu par trouxe o cão para casa sem me avisar.",
  "objetiva": "Ou seja, recentemente o teu par trouxe o cão do irmão para casa sem te avisar.",
  "emocional": "Ou seja, irritou-te que trouxesse o cão já que te importa a tua segurança.",
  "repeticion": "Ou seja, recentemente o teu par trouxe o cão para casa sem te avisar."
 },
 {
  "item": 58,
  "contexto": "Tu e o teu par iam mudar de casa. Dividiram as tarefas da mudança. Cabia-te a ti embalar a cozinha.",
  "formulacion_original": "Recentemente, deitou ao lixo coisas tuas sem te perguntar.",
  "formulacion": "Recentemente, o meu par deitou ao lixo coisas minhas sem me perguntar.",
  "objetiva": "Ou seja, recentemente o teu par deitou fora coisas tuas durante a mudança sem te perguntar.",
  "emocional": "Ou seja, indignou-te que as deitasse fora pois é teu direito decidir sobre elas.",
  "repeticion": "Ou seja, recentemente o teu par deitou ao lixo coisas tuas sem te perguntar."
 },
 {
  "item": 59,
  "contexto": "O teu par sabe que te custa pedir ajuda. Contaste-lhe que o trabalho te estava a ultrapassar. Precisavas que te ouvisse.",
  "formulacion_original": "Recentemente, cortou-te a conversa para falar dos seus problemas.",
  "formulacion": "Recentemente, o meu par cortou-me a conversa para falar dos seus problemas.",
  "objetiva": "Ou seja, recentemente o teu par mudou de assunto para falar dos seus problemas.",
  "emocional": "Ou seja, custou-te que mudasse de assunto pois precisas de sentir que te ouve.",
  "repeticion": "Ou seja, recentemente o teu par cortou-te a conversa para falar dos seus problemas."
 },
 {
  "item": 60,
  "contexto": "Celebravam a passagem de ano com a tua família. A tua mãe tinha cozinhado durante dias. Era uma noite muito especial para ela.",
  "formulacion_original": "Recentemente, foi-se embora antes das badaladas sem se despedir.",
  "formulacion": "Recentemente, o meu par foi-se embora antes das badaladas sem se despedir.",
  "objetiva": "Ou seja, recentemente o teu par saiu antes da meia-noite e não se despediu.",
  "emocional": "Ou seja, entristeceu-te que se fosse pois essa noite era importante para a tua família.",
  "repeticion": "Ou seja, recentemente o teu par foi-se embora antes das badaladas sem se despedir."
 },
 {
  "item": 62,
  "contexto": "Era o aniversário do teu pai. Lembraste ao teu par que lhe telefonasse. O teu pai tinha muita vontade de falar com o teu par.",
  "formulacion_original": "Recentemente, ignorou por completo o aniversário do teu pai.",
  "formulacion": "Recentemente, o meu par ignorou por completo o aniversário do meu pai.",
  "objetiva": "Ou seja, recentemente o teu par não deu os parabéns ao teu pai pelo aniversário.",
  "emocional": "Ou seja, doeu-te que o esquecesse já que te importa que considere o teu pai.",
  "repeticion": "Ou seja, recentemente o teu par ignorou por completo o aniversário do teu pai."
 },
 {
  "item": 63,
  "contexto": "Contaste ao teu par que querias deixar o teu emprego. Ainda ninguém na tua empresa sabia. Pediste-lhe que não o comentasse.",
  "formulacion_original": "No outro dia, deixou escapar isso à frente de uma colega tua do trabalho.",
  "formulacion": "No outro dia, o meu par deixou escapar isso à frente de uma colega minha do trabalho.",
  "objetiva": "Ou seja, no outro dia o teu par comentou isso à frente de uma colega do teu trabalho.",
  "emocional": "Ou seja, custou-te que o contasse pois é decisão tua quando dar essa notícia a alguém.",
  "repeticion": "Ou seja, no outro dia o teu par deixou escapar isso à frente de uma colega tua do trabalho."
 },
 {
  "item": 64,
  "contexto": "Tu e o teu par têm uma conta conjunta para as despesas da casa. Todos os meses depositam o mesmo valor. Este mês vencia a renda.",
  "formulacion_original": "Recentemente, esvaziou a conta conjunta para comprar um telemóvel.",
  "formulacion": "Recentemente, o meu par esvaziou a conta conjunta para comprar um telemóvel.",
  "objetiva": "Ou seja, recentemente o teu par usou o dinheiro da conta conjunta para um telemóvel.",
  "emocional": "Ou seja, irritou-te o uso da conta já que te importa respeitar as prioridades.",
  "repeticion": "Ou seja, recentemente o teu par esvaziou a conta conjunta para comprar um telemóvel."
 },
 {
  "item": 65,
  "contexto": "Tu e o teu par inscreveram-se num curso de cozinha. Era o vosso plano das quintas-feiras. Querias muito partilhá-lo.",
  "formulacion_original": "Recentemente, abandonou o curso de cozinha sem te dizer nada.",
  "formulacion": "Recentemente, o meu par abandonou o curso de cozinha sem me dizer nada.",
  "objetiva": "Ou seja, recentemente o teu par deixou o curso de cozinha sem falar disso contigo.",
  "emocional": "Ou seja, desiludiu-te que o deixasse porque te importa partilhar planos com o teu par.",
  "repeticion": "Ou seja, recentemente o teu par abandonou o curso de cozinha sem te dizer nada."
 },
 {
  "item": 68,
  "contexto": "Custa-te dormir se houver barulho à noite. No dia seguinte tinhas uma reunião muito cedo. Pediste ao teu par que não fizesse barulho.",
  "formulacion_original": "Recentemente, pôs a televisão aos berros até às tantas.",
  "formulacion": "Recentemente, o meu par pôs a televisão aos berros até às tantas.",
  "objetiva": "Ou seja, recentemente o teu par viu televisão com o volume alto até tarde.",
  "emocional": "Ou seja, incomodou-te a televisão porque te importa que respeite o teu descanso.",
  "repeticion": "Ou seja, recentemente o teu par pôs a televisão aos berros até às tantas."
 },
 {
  "item": 70,
  "contexto": "O teu par prometeu ajudar na mudança de casa do teu irmão. Tinham planeado isso com antecedência. O teu irmão contava com essa ajuda.",
  "formulacion_original": "No outro dia, baldou-se à mudança no último momento.",
  "formulacion": "No outro dia, o meu par baldou-se à mudança no último momento.",
  "objetiva": "Ou seja, no outro dia o teu par cancelou a sua ajuda na mudança à última hora.",
  "emocional": "Ou seja, angustiou-te que não fosse já que te importa contar com a sua ajuda.",
  "repeticion": "Ou seja, no outro dia o teu par baldou-se à mudança no último momento."
 },
 {
  "item": 72,
  "contexto": "Tinhas organizado um jantar em casa com as vossas amizades. Cozinhaste durante a tarde toda. O teu par ia tratar das bebidas.",
  "formulacion_original": "No outro dia, chegou tardíssimo ao jantar e sem as bebidas.",
  "formulacion": "No outro dia, o meu par chegou tardíssimo ao jantar e sem as bebidas.",
  "objetiva": "Ou seja, no outro dia o teu par chegou tarde ao jantar sem trazer as bebidas.",
  "emocional": "Ou seja, incomodou-te o atraso já que te importa a sua ajuda quando há convidados.",
  "repeticion": "Ou seja, no outro dia o teu par chegou tardíssimo ao jantar e sem as bebidas."
 },
 {
  "item": 73,
  "contexto": "Os teus avós celebravam as bodas de ouro. Ia estar a família toda. Pediste ao teu par que te acompanhasse.",
  "formulacion_original": "Recentemente, pirou-se a meio do almoço sem mais nem menos.",
  "formulacion": "Recentemente, o meu par pirou-se a meio do almoço sem mais nem menos.",
  "objetiva": "Ou seja, recentemente o teu par saiu a meio do almoço sem dar explicações a ninguém.",
  "emocional": "Ou seja, envergonhou-te que se fosse pois esse almoço era importante para ti.",
  "repeticion": "Ou seja, recentemente o teu par pirou-se a meio do almoço sem mais nem menos."
 },
 {
  "item": 74,
  "contexto": "Andavas há dias a pedir ao teu par que estendesse a roupa. Esquecia-se sempre. Precisavas dessa roupa para segunda-feira.",
  "formulacion_original": "Recentemente, deixou a roupa a apodrecer na máquina de lavar.",
  "formulacion": "Recentemente, o meu par deixou a roupa a apodrecer na máquina de lavar.",
  "objetiva": "Ou seja, recentemente o teu par deixou a roupa na máquina de lavar sem a estender.",
  "emocional": "Ou seja, chateou-te pois precisas que as coisas se façam sem teres de as lembrar.",
  "repeticion": "Ou seja, recentemente o teu par deixou a roupa a apodrecer na máquina de lavar."
 },
 {
  "item": 75,
  "contexto": "O teu par prometeu-te uma viagem pelo teu aniversário. Estavas à espera dela com muita vontade. Já tinhas procurado destinos.",
  "formulacion_original": "No outro dia, quebrou a promessa e cancelou a viagem sem justificação.",
  "formulacion": "No outro dia, o meu par quebrou a promessa e cancelou a viagem sem justificação.",
  "objetiva": "Ou seja, no outro dia o teu par disse que não fariam a viagem do teu aniversário.",
  "emocional": "Ou seja, desiludiu-te que a cancelasse pois querias muito ir celebrá-lo com o teu par.",
  "repeticion": "Ou seja, no outro dia o teu par quebrou a promessa e cancelou a viagem sem justificação."
 }
];

// Situação de ensaio (prática) ao início da tarefa: ítem 5, um dos excluídos, com a reformulação objetiva.
// As respostas a este ensaio não são guardadas.
const ENSAIO = {
 "item": 5,
 "condicion": "objetiva",
 "contexto": "Tu e o teu par tinham planos para o fim de semana há semanas. Tinhas tirado a sexta-feira de folga. Era a vossa primeira escapadinha em meses.",
 "formulacion": "Recentemente, o meu par cancelou a escapadinha à última hora.",
 "intervencion": "Ou seja, recentemente o teu par cancelou a escapadinha pouco antes da viagem."
};
