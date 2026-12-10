// Copia de respaldo de la planilla. El juego la usa solo si no puede leer Google Sheets.
// No hace falta editar este archivo: lo que cambies en la planilla tiene prioridad.
window.AGORA_RESPALDO = {
  Personajes: [
    ["id","genero","nombre","rol","descripcion","escenario_principal","foto_url","pensadores_prioritarios","activo"],
    ["elena_ciudadana","femenino","Elena","Ciudadana y artesana","Participás en los debates públicos aunque la ley te niega el voto; ves de cerca la distancia entre la teoría y la exclusión.","atenas","","socrates, protagoras, platon","sí"],
    ["elena_enfermera","femenino","Elena","Enfermera y enlace de trinchera","Sostenés la vida en el frente bajo fuego constante y órdenes implacables del alto mando.","trinchera","","kant, hobbes, arendt","sí"],
    ["clara_obrera","femenino","Clara","Obrera textil","Trabajás 14 horas por la mitad del salario de un varón y vivís en carne propia la doble desigualdad.","fabrica","img/personajes/clara_obrera.webp","marx, mill, wollstonecraft","sí"],
    ["ines_feriante","femenino","Inés","Feriante y madre de familia","Administrás un puesto de alimentos en plena inflación, entre el precio justo y la escasez.","inflacion","","hayek, rawls, cohen","sí"],
    ["demetrio_ciudadano","masculino","Demetrio","Ciudadano de la Asamblea","Tenés voz y voto en la plaza pública, y tu decisión puede salvar o condenar a un inocente.","atenas","img/personajes/demetrio_ciudadano.webp","socrates, protagoras, platon","sí"],
    ["tomas_soldado","masculino","Tomás","Soldado de infantería","Atrapado en el barro de la trinchera, entre la obediencia militar y tu conciencia.","trinchera","","hobbes, kant, arendt","sí"],
    ["mateo_obrero","masculino","Mateo","Obrero metalúrgico","Jornadas extenuantes en la fundición y un dilema: huelga o negociación.","fabrica","","marx, mill, wollstonecraft","sí"],
    ["lucas_almacenero","masculino","Lucas","Pequeño almacenero","La inflación licúa tus ahorros y tus vecinos no pueden pagar la comida diaria.","inflacion","","hayek, rawls, cohen","sí"],
    ["alex_cronista","no binarie","Alex","Cronista en la plaza pública","Observás los mecanismos de poder y exclusión de cada institución con mirada crítica.","atenas","","protagoras, socrates, platon","sí"],
    ["alex_sanitarie","no binarie","Alex","Sanitarie en el frente","Asistís a heridos de ambos bandos mientras cuestionás la obediencia ciega a la autoridad.","trinchera","img/personajes/alex_sanitarie.webp","arendt, kant, hobbes","sí"],
    ["alex_imprenta","no binarie","Alex","Aprendiz de imprenta","Imprimís panfletos obreros y filosóficos mientras vivís la precariedad del taller.","fabrica","","marx, wollstonecraft, mill","sí"],
    ["alex_cooperativa","no binarie","Alex","Gestore de cooperativa barrial","Coordinás compras comunitarias para sobrevivir a la inflación y al desempleo.","inflacion","","cohen, rawls, hayek","sí"]
  ],
  Escenarios: [
    ["id","orden","titulo","epoca","anio","imagen_url","contexto_femenino","contexto_masculino","contexto_no_binarie","pensadores","activo"],
    ["atenas","1","La Asamblea de Atenas y la Verdad","Filosofía antigua","-399","img/escenarios/atenas.webp","Las mujeres no votan en la asamblea ateniense: observás desde afuera el debate sobre cómo educar a los jóvenes tras la tiranía y qué hacer con Sócrates.","Ocupás tu lugar en la asamblea tras la caída de los Treinta Tiranos. Hay que decidir cómo educar a los jóvenes y cómo juzgar a quienes cuestionan las costumbres.","Desde las gradas de piedra observás cómo Atenas intenta reconstruir su democracia después de la derrota militar y la tiranía.","socrates, protagoras, platon","sí"],
    ["trinchera","2","La Trinchera y la Orden Injusta","Ética y política","1916","img/escenarios/trinchera.webp","Entre heridos y humo de artillería llega una orden del mando: bombardear un reducto donde hay civiles para asegurar la retirada de la compañía.","El oficial te ordena marcar coordenadas de artillería sobre un reducto donde se refugian civiles, para asegurar el repliegue de la compañía.","Desde el puesto sanitario recibís la orden del estado mayor de dirigir fuego sobre una zona habitada por civiles para proteger la retirada.","kant, hobbes, arendt","sí"],
    ["fabrica","3","La Fábrica Industrial y la Cuestión Social","Economía y trabajo","1872","img/escenarios/fabrica.webp","Te rebajan el jornal, que ya era la mitad que el de los varones, mientras el humo y las jornadas eternas agotan a la clase trabajadora.","El patrón anuncia un recorte salarial para competir en el mercado y amenaza con despedir a quien proteste.","Entre los obreros que marchan por los adoquines te enterás de la rebaja salarial y preparás el debate de la asamblea.","marx, mill, wollstonecraft","sí"],
    ["inflacion","4","Inflación, Pobreza y Asistencia Estatal","Economía política","2024","img/escenarios/inflacion.webp","La inflación se come el ingreso familiar y las filas frente al centro de asistencia social crecen bajo la lluvia. Te toca opinar cómo estabilizar la economía y proteger a los hogares.","Los precios suben todas las semanas y las filas de asistencia se multiplican. Hay que decidir cómo ordenar la moneda y atender la emergencia social.","En plena crisis de precios evaluás cómo combinar estabilidad económica, autonomía y protección para los más golpeados.","hayek, rawls, cohen","sí"]
  ],
  Pensadores: [
    ["id","nombre","nombre_completo","nacimiento","muerte","epoca","corriente","concepto_clave","idea_central","foto_url","activo"],
    ["socrates","Sócrates","Sócrates de Atenas","-470","-399","Antigua","Filosofía clásica griega","Mayéutica y conciencia","Una vida que no se examina no vale la pena; es preferible sufrir una injusticia antes que cometerla.","","sí"],
    ["protagoras","Protágoras","Protágoras de Abdera","-490","-420","Antigua","Sofística","Relativismo y consenso","No hay verdades absolutas impuestas: la política se construye persuadiendo y acordando leyes útiles.","","sí"],
    ["platon","Platón","Platón","-427","-347","Antigua","Idealismo","Gobierno de los sabios","La demagogia arruina la ciudad; solo quien conoce el Bien puede gobernar con justicia.","","sí"],
    ["hobbes","Hobbes","Thomas Hobbes","1588","1679","Moderna","Contractualismo","Soberanía y supervivencia","Por miedo a la muerte violenta, las personas ceden su libertad a un soberano que garantice el orden.","","sí"],
    ["kant","Kant","Immanuel Kant","1724","1804","Moderna","Ilustración / deontología","Imperativo categórico","La dignidad humana no tiene precio: nunca se puede usar a una persona solo como medio.","","sí"],
    ["wollstonecraft","Wollstonecraft","Mary Wollstonecraft","1759","1797","Moderna","Feminismo ilustrado","Igualdad y educación","Sin educación racional ni independencia económica, la emancipación de las mujeres queda incompleta.","","sí"],
    ["mill","Mill","John Stuart Mill","1806","1873","Contemporánea","Liberalismo / utilitarismo","Libertad y reformas","La libertad individual solo puede limitarse para evitar daño a otros; las cooperativas pueden reformar el capitalismo.","","sí"],
    ["marx","Marx","Karl Marx","1818","1883","Contemporánea","Materialismo histórico","Plusvalía y lucha de clases","La ganancia capitalista nace del trabajo no pagado; la organización obrera puede superar la explotación.","","sí"],
    ["hayek","Hayek","Friedrich Hayek","1899","1992","Contemporánea","Escuela austríaca / liberalismo","Precios como información","Los precios coordinan conocimiento disperso que ningún planificador central puede reunir.","","sí"],
    ["arendt","Arendt","Hannah Arendt","1906","1975","Contemporánea","Teoría política","Banalidad del mal","El mal crece cuando las personas renuncian a pensar y juzgar por sí mismas.","","sí"],
    ["rawls","Rawls","John Rawls","1921","2002","Contemporánea","Liberalismo igualitario","Velo de ignorancia","Una sociedad es justa si sus desigualdades benefician a quienes están peor.","","sí"],
    ["cohen","Cohen","Gerald A. Cohen","1941","2009","Contemporánea","Marxismo analítico","Comunidad y reciprocidad","Lo básico para vivir no debería quedar librado al mercado sino a la reciprocidad comunitaria.","","sí"]
  ],
  Decisiones: [
    ["escenario_id","pensador_id","opcion","postura","libertad","vida","orden","etica","devolucion","leccion"],
    ["atenas","socrates","Defender el examen crítico aunque incomode al poder","La democracia muere si silencia a quien hace preguntas incómodas sobre la justicia y la virtud.","20","-10","-10","25","Defendés la autonomía moral frente a la presión de la mayoría, aun sabiendo que desafiar al poder tiene costos personales.","Sócrates funda la ética de la conciencia crítica: la verdad moral no se decide por aplausos ni por miedo, sino examinando con razones."],
    ["atenas","protagoras","Priorizar el acuerdo y las leyes útiles por consenso","Resolver el conflicto con debate público persuasivo y normas prácticas aceptadas por la mayoría.","15","10","10","5","Estabilizás la convivencia con diálogo, aunque sin criterios firmes frente a futuros demagogos.","Protágoras aporta una base de la democracia deliberativa: sin verdades impuestas, la ciudadanía construye reglas con la palabra."],
    ["atenas","platon","Exigir una reforma educativa guiada por el saber","Los cargos no deben sortearse entre improvisados, sino confiarse a quienes se formen en razón y justicia.","-15","5","20","15","Frenás la improvisación demagógica, pero concentrás la autoridad en una élite intelectual.","Platón advierte que una democracia sin educación ni límites éticos puede degenerar en demagogia y tiranía."],
    ["trinchera","kant","Negarte a transmitir la orden: los civiles no son un medio táctico","Ninguna ventaja militar justifica sacrificar deliberadamente a personas inocentes.","15","-5","-20","25","Sostenés un límite moral absoluto en plena guerra y enfrentás el castigo de la jerarquía.","Kant muestra que la dignidad humana tiene un valor incondicional, no un precio ni una utilidad táctica."],
    ["trinchera","hobbes","Obedecer para preservar la unidad y la supervivencia del grupo","En la guerra, solo la obediencia al soberano evita la aniquilación de todos.","-20","5","25","-20","Asegurás la disciplina y el repliegue, pero cargás con el costo moral de una orden destructiva.","Hobbes explica por qué el miedo a la muerte violenta lleva a someter el juicio propio a una autoridad absoluta."],
    ["trinchera","arendt","Deliberar con tus compañeros y organizar un repliegue sin atacar civiles","Romper la obediencia automática, convocar a tus pares y armar una maniobra alternativa.","20","15","-5","20","Transformás la obediencia pasiva en acción colectiva responsable.","Arendt enseña que la acción política nace cuando las personas actúan juntas y se niegan a ser engranajes de la banalidad del mal."],
    ["fabrica","marx","Convocar a huelga y a un comité de control obrero","Detener la producción para enfrentar la extracción de plusvalía y que los trabajadores decidan sobre el excedente.","10","-5","-20","20","Cuestionás de raíz la propiedad de la fábrica y empieza una pulseada histórica con el capital.","Marx muestra que detrás del intercambio aparentemente libre entre salario y trabajo se esconde la apropiación de plusvalía."],
    ["fabrica","mill","Impulsar negociación colectiva, educación y una cooperativa propia","Armar una caja solidaria y una cooperativa obrera para competir sin violencia ni tutela autoritaria.","20","15","10","15","Construís autonomía económica paso a paso, combinando libertad individual y solidaridad.","Mill sostiene que la libertad civil y las cooperativas permiten reformar la desigualdad sin suprimir libertades."],
    ["fabrica","wollstonecraft","Exigir igual salario por igual trabajo y educación para todas","Poner en el centro la brecha de género y la educación como condición de toda justicia social.","20","10","-5","25","Visibilizás la doble opresión, económica y patriarcal, y ampliás el horizonte de derechos.","Wollstonecraft defiende que la educación y la independencia de las mujeres son pilares de una sociedad libre."],
    ["inflacion","hayek","Frenar la emisión y liberar los precios","Cortar el impuesto inflacionario con reglas monetarias estrictas para recuperar el cálculo económico.","20","-10","15","0","Ordenás las señales de precios a mediano plazo, aunque el ajuste inicial golpea el consumo popular.","Hayek explica que los precios coordinan información dispersa que nadie puede centralizar."],
    ["inflacion","rawls","Estabilizar con un piso de ingresos para los que están peor","Ordenar las cuentas sin descargar el ajuste sobre quienes parten con más desventaja.","15","15","15","20","Equilibrás responsabilidad institucional y protección efectiva para los más vulnerables.","Rawls plantea que la justicia como equidad exige corregir las desventajas arbitrarias sin sacrificar libertades básicas."],
    ["inflacion","cohen","Sacar del mercado los bienes básicos y armar redes comunitarias","Garantizar alimentos, salud y educación fuera de la especulación, con un ethos de reciprocidad.","5","20","5","25","Protegés de inmediato la dignidad material de los hogares frente a la crisis.","Cohen sostiene que una comunidad justa no deja la supervivencia básica librada a la suerte del mercado."]
  ],
  Frases: [
    ["id","cita_textual","autor_id","distractor_1","distractor_2","distractor_3","obra_fuente","verificada"],
    ["f01","Una vida sin examen no merece ser vivida.","socrates","platon","protagoras","kant","Platón, Apología de Sócrates, 38a","sí"],
    ["f02","El hombre es la medida de todas las cosas, de las que son en cuanto que son y de las que no son en cuanto que no son.","protagoras","socrates","platon","mill","Fragmento DK 80 B1, citado por Platón en Teeteto, 152a","sí"],
    ["f03","A menos que los filósofos reinen en las ciudades, o que quienes ahora se llaman reyes y gobernantes filosofen de verdad, no habrá fin de los males para las ciudades.","platon","socrates","hobbes","marx","Platón, República, libro V, 473c-d","sí"],
    ["f04","La vida del hombre es solitaria, pobre, desagradable, brutal y breve.","hobbes","kant","hayek","platon","Thomas Hobbes, Leviatán (1651), cap. XIII","sí"],
    ["f05","Obra de tal modo que uses la humanidad, tanto en tu persona como en la de cualquier otro, siempre como un fin y nunca solamente como un medio.","kant","mill","rawls","arendt","Immanuel Kant, Fundamentación de la metafísica de las costumbres (1785)","sí"],
    ["f06","No deseo que tengan poder sobre los hombres, sino sobre sí mismas.","wollstonecraft","arendt","mill","rawls","Mary Wollstonecraft, Vindicación de los derechos de la mujer (1792), cap. IV","sí"],
    ["f07","Sobre sí mismo, sobre su propio cuerpo y espíritu, el individuo es soberano.","mill","hayek","kant","hobbes","John Stuart Mill, Sobre la libertad (1859), cap. I","sí"],
    ["f08","Los filósofos no han hecho más que interpretar de diversos modos el mundo, pero de lo que se trata es de transformarlo.","marx","cohen","arendt","hayek","Karl Marx, Tesis sobre Feuerbach (1845), tesis XI","sí"],
    ["f09","La curiosa tarea de la economía es demostrar a los hombres lo poco que realmente saben sobre lo que imaginan que pueden diseñar.","hayek","mill","rawls","marx","Friedrich Hayek, La fatal arrogancia (1988), cap. 5","sí"],
    ["f10","La justicia es la primera virtud de las instituciones sociales, como la verdad lo es de los sistemas de pensamiento.","rawls","kant","platon","cohen","John Rawls, Teoría de la justicia (1971), §1","sí"],
    ["f11","Nadie tiene derecho a obedecer.","arendt","kant","socrates","wollstonecraft","Hannah Arendt, entrevista con Joachim Fest (1964)","revisar"]
  ],
  VerdaderoFalso: [
    ["id","afirmacion","respuesta","explicacion","pensador_id"],
    ["vf01","Sócrates dejó escritos varios libros con su filosofía.","F","Sócrates no escribió nada. Lo conocemos por los diálogos de Platón y los textos de Jenofonte.","socrates"],
    ["vf02","Protágoras pertenecía a los sofistas, maestros que cobraban por enseñar retórica.","V","Fue uno de los sofistas más conocidos de la Grecia clásica.","protagoras"],
    ["vf03","Para Hobbes, sin un poder común las personas viven en una guerra de todos contra todos.","V","Lo plantea en el Leviatán (1651), cap. XIII, al describir el estado de naturaleza.","hobbes"],
    ["vf04","Kant sostenía que una acción es moral si produce las mejores consecuencias.","F","Esa es la idea del utilitarismo. Para Kant, lo moral depende del deber y de la máxima con que se actúa, no de los resultados.","kant"],
    ["vf05","Mary Wollstonecraft escribió Vindicación de los derechos de la mujer en el siglo XX.","F","La publicó en 1792, en plena Revolución Francesa.","wollstonecraft"],
    ["vf06","John Stuart Mill propuso en el Parlamento británico que las mujeres pudieran votar.","V","Como diputado, en 1867 presentó una enmienda para extender el voto a las mujeres. Fue rechazada.","mill"],
    ["vf07","Marx y Engels publicaron el Manifiesto Comunista en 1848.","V","Apareció en Londres en febrero de 1848, el mismo año de una ola de revoluciones en Europa.","marx"],
    ["vf08","Hayek ganó el Premio Nobel de Economía.","V","Lo recibió en 1974, compartido con Gunnar Myrdal.","hayek"],
    ["vf09","Hannah Arendt acuñó la expresión 'banalidad del mal' a partir del juicio a Adolf Eichmann.","V","Aparece en Eichmann en Jerusalén (1963), escrito tras cubrir el juicio para The New Yorker.","arendt"],
    ["vf10","Según Rawls, los principios de justicia deberían elegirse sabiendo qué lugar ocuparemos en la sociedad.","F","Es al revés: el velo de ignorancia nos obliga a elegir sin saber si seremos ricos o pobres, para que la elección sea imparcial.","rawls"]
  ],
  LineaDeTiempo: [
    ["anio_inicio","anio_fin","hecho","descripcion","escenario_id"],
    ["-404","-403","Gobierno de los Treinta Tiranos","Tras perder la guerra del Peloponeso, Atenas queda bajo una oligarquía impuesta por Esparta.",""],
    ["-399","-399","Juicio y muerte de Sócrates","La democracia restaurada condena a Sócrates por impiedad y por corromper a los jóvenes.","atenas"],
    ["1642","1651","Guerras civiles inglesas","El conflicto entre el rey y el Parlamento es el contexto del Leviatán de Hobbes.",""],
    ["1789","1799","Revolución Francesa","Se proclaman los derechos del hombre y del ciudadano; las mujeres reclaman los suyos.",""],
    ["1848","1848","Revoluciones de 1848","Una ola de levantamientos recorre Europa; aparece el Manifiesto Comunista.",""],
    ["1870","1914","Segunda Revolución Industrial","Fábricas, acero y electricidad; jornadas extensas y nacimiento del movimiento obrero moderno.","fabrica"],
    ["1914","1918","Primera Guerra Mundial","Guerra de trincheras en Europa con millones de muertos.","trinchera"],
    ["1929","1933","Crisis de 1929","El crac de Wall Street abre la Gran Depresión y el debate sobre el rol del Estado.",""],
    ["1939","1945","Segunda Guerra Mundial y Holocausto","Contexto de la reflexión de Arendt sobre el totalitarismo.",""],
    ["1989","1990","Hiperinflación en Argentina","Los precios suben a ritmo mensual de tres dígitos.",""],
    ["2001","2002","Crisis argentina de 2001","Corralito, caída del gobierno y fin de la convertibilidad.",""],
    ["2020","2024","Inflación y emergencia social","Inflación alta, filas en centros de asistencia y debate sobre ajuste y protección social.","inflacion"]
  ]
};
