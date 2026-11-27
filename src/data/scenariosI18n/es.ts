import { LocalizedScenario, ScenarioId } from '../../types/salescue';

export const SCENARIOS_ES: Record<ScenarioId, LocalizedScenario> = {
  s01: {
    title: 'Riesgo de Champion Único',
    account: 'Plataforma Logística B2B · 84k $ ARR · Responsable de Operaciones',
    situation:
      'Tu contacto de Operaciones está encantado con la solución y promete firma el viernes, pero aún no has hablado ni con Dirección de Operaciones ni con Finanzas, que aprueban el presupuesto.',
    cuePrompt: '¿Qué movimiento estratégico protege el trato sin dañar la relación con tu champion?',
    hint: 'Ayuda a tu champion a lucirse co-preparando un breve resumen financiero para Dirección.',
    options: [
      'Escribir directamente al CFO sin avisar al champion para acelerar la aprobación.',
      'Proponer al champion co-organizar una sesión de 20 minutos sobre ROI con Finanzas antes de emitir el pedido.',
      'Enviar el contrato final de inmediato para que el champion lo reenvíe a firma.',
      'Ofrecer un 15% de descuento por firma antes del viernes para forzar urgencia interna.',
    ],
    impact: {
      trust: 'Refuerza tu credibilidad ejecutiva y consolida a tu champion como impulsor interno.',
      margin: 'Evita descuentos prematuros usados para fabricar urgencia artificial.',
      progression: 'Saca a la luz bloqueos reales de presupuesto o compras antes de que caiga el cierre.',
      summary: 'Co-liderar una alineación ejecutiva te da acceso multi-hilo con total transparencia y reduce el riesgo de pronóstico.',
    },
  },
  s02: {
    title: 'Oportunidad Fuera de ICP con Bajo Margen',
    account: 'Cadena Minorista Regional · 32k $ ARR · Integración ERP a Medida',
    situation:
      'Un cliente potencial fuera de tu perfil ideal exige integraciones ERP a medida y soporte dedicado 24/7 al precio de tu plan básico para ayudarte a cerrar el trimestre.',
    cuePrompt: '¿Qué decisión de estrategia comercial protege mejor la economía del negocio?',
    hint: 'Compara el margen bruto a largo plazo y la carga de ingeniería frente al ARR puntual.',
    options: [
      'Aceptar la tarifa básica y absorber el desarrollo a medida para cumplir la cuota del mes.',
      'Prometer los desarrollos de palabra ahora y renegociar tarifas en la renovación.',
      'Separar la licencia estándar de unos honorarios acotados de implantación, o descalificar si no es rentable.',
      'Igualar su presupuesto eliminando los SLA sin documentar la contrapartida.',
    ],
    impact: {
      trust: 'Los límites claros de precio proyectan rigor profesional desde el primer día.',
      margin: 'Evita márgenes brutos negativos y protege capacidad técnica para cuentas rentables.',
      progression: 'Verifica si el cliente valora realmente el alcance a medida.',
      summary: 'La disciplina comercial exige tarificar el alcance personalizado o rechazar ingresos que destruyen margen.',
    },
  },
  s03: {
    title: 'Desplazar a un Proveedor Consolidado',
    account: 'Grupo Industrial · 145k $ ARR · Proveedor Actual desde hace 4 Años',
    situation:
      'El comprador reconoce que su proveedor actual es rígido, pero insiste en que "cambiar no compensa la fricción operativa en este momento".',
    cuePrompt: '¿Cómo planteas la estrategia comercial para vencer la inercia del statu quo?',
    hint: 'Cuantifica el coste medible de seguir operando con el sistema actual durante 12 meses.',
    options: [
      'Cuantificar el Coste de la Inacción anual (horas manuales, reprocesos, retrasos) frente a una transición por fases.',
      'Enviar una tabla comparativa de 40 filas destacando cada detalle visual diferente.',
      'Recortar tu tarifa anual un 30% para quedar por debajo de la renovación del actual proveedor.',
      'Advertir al comprador de que su proveedor actual se ha quedado obsoleto en el mercado.',
    ],
    impact: {
      trust: 'La cuantificación consultiva te posiciona como asesor de negocio y no como vendedor agresivo.',
      margin: 'Mantiene la conversación centrada en el retorno operativo y no en igualar precios.',
      progression: 'Genera un mandato financiero interno para superar el miedo al cambio.',
      summary: 'Los proveedores establecidos rara vez pierden por listas de funciones; caen cuando el Coste de la Inacción supera el esfuerzo de cambio.',
    },
  },
  s04: {
    title: 'Filial que Pide Descuento Corporativo Aislado',
    account: 'Holding Farmacéutico Global · Cuenta Matriz 210k $ · Filial UE',
    situation:
      'Una filial regional solicita un contrato independiente de bajo volumen aplicando la tarifa global de la matriz, saltándose al equipo corporativo de Compras.',
    cuePrompt: '¿Qué postura estratégica protege las condiciones globales de la cuenta?',
    hint: 'Protege la coherencia de tarifas en todo el grupo ofreciendo una vía ordenada de consolidación.',
    options: [
      'Conceder la tarifa global para 20 usuarios para apuntarte una victoria rápida en la región.',
      'Negarte a cotizar a la filial hasta que la sede central firme una adenda global.',
      'Firmar una carta paralela con descuento no oficial que caduque a los seis meses.',
      'Cotizar tarifa regional estándar con una cláusula documentada de abono si se integra en el contrato global.',
    ],
    impact: {
      trust: 'Respeta la gobernanza de Compras de la matriz y crea reglas claras.',
      margin: 'Evita contaminar la tarifa de referencia en futuras renovaciones globales.',
      progression: 'Permite avanzar rápido a la filial incentivando la consolidación corporativa.',
      summary: 'Un crédito documentado por consolidación preserva la integridad tarifaria sin frenar la adopción local.',
    },
  },
  s05: {
    title: 'Congelación de Gasto por el CFO',
    account: 'Scale-Up FinTech · 190k $ ARR · Revisión Ejecutiva Final',
    situation:
      'Dos semanas antes de la firma prevista, el CFO anuncia congelación general de software salvo proyectos con retorno neto de caja en menos de dos trimestres.',
    cuePrompt: '¿Qué estrategia ejecutiva mantiene la iniciativa aprobada?',
    hint: 'Reencuadra la operación de "gasto nuevo" a ahorro en capital circulante o consolidación de herramientas.',
    options: [
      'Ofrecer 6 meses gratis para retrasar la primera factura al próximo ejercicio.',
      'Redactar junto al champion un memorando de 1 página para el CFO mostrando consolidación de costes y retorno en 5 meses.',
      'Pedir al champion que presione al CEO para anular la directriz del CFO.',
      'Trocear el contrato en tres facturas pequeñas para esquivar el umbral del CFO.',
    ],
    impact: {
      trust: 'Hablar el idioma financiero de asignación de capital te gana el respaldo ejecutivo.',
      margin: 'Preserva el valor íntegro del contrato sin regalar medio año de servicio.',
      progression: 'Convierte el filtro de congelación en una excepción priorizada con números sólidos.',
      summary: 'Las congelaciones frenan compras accesorias y aceleran iniciativas que se autofinancian dentro del ejercicio.',
    },
  },
  s06: {
    title: 'Conflicto de Canal en Licitación Enterprise',
    account: 'Empresa Pública de Energía · 260k $ · Partner Integrador Registrado',
    situation:
      'Un integrador registró esta oportunidad hace tres meses, pero el cliente final contacta ahora a tu equipo directo pidiendo oferta directa para "ahorrarse el margen del partner".',
    cuePrompt: '¿Qué decisión estratégica protege el ecosistema de canal a largo plazo?',
    hint: 'Ganar un trato directo rompiendo la confianza del canal destruye tu efecto multiplicador futuro.',
    options: [
      'Cotizar directo de inmediato para asegurar el pedido y apartar al partner.',
      'Dar un descuento directo confidencial al cliente y decirle al partner que el proyecto se cayó.',
      'Respetar el registro del partner, explicar con transparencia su valor de implantación y estructurar una co-venta.',
      'Pedir al partner que renuncie a todo su margen para contentar al cliente.',
    ],
    impact: {
      trust: 'Demuestra integridad absoluta tanto ante tus socios de canal como ante compradores enterprise.',
      margin: 'Mantiene separada la economía de licencia de los servicios de implantación.',
      progression: 'Conserva la capacidad técnica del partner necesaria para desplegar con éxito.',
      summary: 'Defender los registros de canal protege tu pipeline recurrente y evita guerras internas destructivas.',
    },
  },
  s07: {
    title: 'Apertura en Frío Basada en Señal Real',
    account: 'Marketplace E-Commerce · Expansión Serie C · VP Supply Chain',
    situation:
      'La empresa objetivo acaba de anunciar dos nuevos centros logísticos en Europa. Tienes una oportunidad breve de contacto con su VP de Cadena de Suministro.',
    cuePrompt: '¿Qué enfoque de prospección consigue una reunión de descubrimiento?',
    hint: 'Conecta el hito público concreto con un cuello de botella operativo específico.',
    options: [
      'Vincular las dos nuevas plataformas europeas con el riesgo de roturas de stock y preguntar cómo concilian inventario regional.',
      'Enviar un correo de cuatro párrafos presentando la empresa con tres catálogos adjuntos.',
      'Pedir 15 minutos "para conocer sus prioridades logísticas de este trimestre".',
      'Abrir con un descuento limitado del 20% en alta para empresas en expansión.',
    ],
    impact: {
      trust: 'La investigación específica demuestra criterio ejecutivo desde la primera línea.',
      margin: 'Posiciona la conversación en mitigación de riesgo y no en precio de saldo.',
      progression: 'Despierta interés real y consigue una llamada de descubrimiento cualificada.',
      summary: 'La prospección eficaz enlaza un evento verificable del cliente con una pregunta operativa relevante.',
    },
  },
  s08: {
    title: 'Petición Prematura de Demo',
    account: 'Plataforma RR. HH. SaaS · 48k $ Potencial · Lead Inbound',
    situation:
      'A los cinco minutos de empezar la primera llamada, el comprador dice: "Vamos muy justos de tiempo, ¿puedes compartir pantalla y enseñarnos el panel?".',
    cuePrompt: '¿Qué táctica mantiene el control del descubrimiento sin parecer rígido?',
    hint: 'Acepta mostrar el producto enseguida, pero pide 3 minutos de contexto para enseñar justo lo relevante.',
    options: [
      'Lanzarte de inmediato a una demostración genérica completa de 35 minutos.',
      'Negarte a enseñar la pantalla hasta que responda un cuestionario de 15 preguntas.',
      'Preguntar cuál es su presupuesto máximo antes de compartir pantalla.',
      'Confirmar que mostrarás el flujo real en 3 minutos tras hacer dos preguntas para enfocarlo en su caso.',
    ],
    impact: {
      trust: 'Respeta la agenda del comprador mientras demuestras enfoque consultivo.',
      margin: 'Evita demos genéricas que convierten tu solución en un commodity visual.',
      progression: 'Descubre el dolor concreto para que la demostración impacte donde importa.',
      summary: 'Un breve intercambio de contexto convierte una demo prematura en un descubrimiento enfocado y persuasivo.',
    },
  },
  s09: {
    title: 'Criterios de RFP Influidos por un Rival',
    account: 'Aseguradora · 110k $ ARR · Concurso Competitivo',
    situation:
      'Durante el descubrimiento detectas en su checklist un requisito de nicho redactado casi exactamente igual que el eslogan técnico de tu principal competidor.',
    cuePrompt: '¿Cómo investigas y reorientas los verdaderos criterios de decisión?',
    hint: 'Pregunta por el problema operativo que originó ese requisito en lugar de atacar al competidor.',
    options: [
      'Señalar que ese punto lo redactó claramente el competidor y tacharlo de sesgado.',
      'Preguntar qué incidencia operativa hace crítico ese requisito y explorar qué resultado de negocio buscan.',
      'Prometer que tu hoja de ruta incorporará esa función exacta en 60 días.',
      'Ignorar ese punto y hablar únicamente de tus propias funcionalidades estrella.',
    ],
    impact: {
      trust: 'La curiosidad serena revela si la necesidad es real o heredada sin poner al cliente a la defensiva.',
      margin: 'Evita comprometer desarrollos a medida irreales para marcar una casilla.',
      progression: 'Permite redefinir la evaluación sobre resultados verificables de negocio.',
      summary: 'Explorar el "porqué" detrás de un criterio ajeno desmonta listas prestadas y reabre la partida competitiva.',
    },
  },
  s10: {
    title: 'Reactivar un Lead Silencioso',
    account: 'Red de Clínicas HealthTech · 62k $ ARR · 3 Semanas sin Respuesta',
    situation:
      'Tras una buena primera llamada de descubrimiento, la Dirección de Operaciones dejó de responder a dos correos de seguimiento durante tres semanas.',
    cuePrompt: '¿Qué táctica de reactivación logra una respuesta honesta?',
    hint: 'Aporta un dato nuevo ligado al objetivo que compartió y facilita que diga "ahora no".',
    options: [
      'Enviar un breve "Subo este correo por si se quedó abajo en tu bandeja".',
      'Ofrecer un descuento temporal válido solo hasta el viernes para crear presión.',
      'Compartir una referencia útil sobre el cuello de botella que mencionó y preguntar si cambiaron sus prioridades.',
      'Escalar directamente a su CEO explicando que el equipo dejó de contestar.',
    ],
    impact: {
      trust: 'La relevancia sin presión cuida la relación y favorece respuestas francas.',
      margin: 'Evita regalar descuentos a contactos silenciosos sin motivo comercial.',
      progression: 'Aclara si el proyecto sigue vivo, aplazado o cerrado para sanear el pipeline.',
      summary: 'Aportar valor concreto junto con permiso para cerrar el ciclo supera cualquier "solo hago seguimiento".',
    },
  },
  s11: {
    title: 'Fricción Política entre Departamentos',
    account: 'Telecom Enterprise · 320k $ ARR · TI frente a Operaciones Comerciales',
    situation:
      'Operaciones Comerciales quiere analítica ágil ya, mientras Seguridad/TI prefiere construir un almacén interno lento y frena tu proyecto en silencio.',
    cuePrompt: '¿Cómo diagnosticas y resuelves esta desalineación en el descubrimiento?',
    hint: 'Escucha por separado los riesgos que mide TI antes de reunir a ambos equipos bajo criterios compartidos.',
    options: [
      'Explorar con TI sus riesgos de gobierno del dato y luego alinear a ambos equipos en un criterio conjunto de éxito.',
      'Ponerte abiertamente del lado de Operaciones Comerciales y pedirles que impongan el proyecto a TI.',
      'Enviar un PDF técnico de arquitectura a TI sin preguntar por sus objetivos internos.',
      'Recortar el alcance drásticamente para intentar dejar fuera a TI.',
    ],
    impact: {
      trust: 'Atender la presión de gobierno de TI transforma a un bloqueador en aliado técnico.',
      margin: 'Evita parones costosos en pleno despliegue y conserva el alcance enterprise.',
      progression: 'Construye criterios internos unificados indispensables para la firma.',
      summary: 'Los grandes acuerdos se atascan entre silos; alinear intereses temprano neutraliza vetos silenciosos.',
    },
  },
  s12: {
    title: 'Conseguir Acceso al Decisor Económico',
    account: 'Operador Logístico Global · 240k $ ARR · Director de Logística',
    situation:
      'El Director lleva todas las reuniones y evita presentarte al CCO diciendo: "Cuando tengamos el precio cerrado, ya se lo presento yo internamente".',
    cuePrompt: '¿Qué táctica de descubrimiento consigue acceso directo al decisor económico?',
    hint: 'Plantea la reunión ejecutiva para co-validar hipótesis de valor, no para evaluar a tu contacto.',
    options: [
      'Exigir una reunión con el CCO como condición obligatoria para dar precios.',
      'Escribir al CCO por LinkedIn saltándote al Director directamente.',
      'Enviar un PDF genérico de tarifas esperando que el Director lo defienda bien.',
      'Proponer una sesión ejecutiva breve de 15 minutos donde el Director lidere la narrativa estratégica junto a ti.',
    ],
    impact: {
      trust: 'Hace brillar al Director ante el CCO y protege su liderazgo interno.',
      margin: 'Permite validar hipótesis de retorno antes de anclar el precio.',
      progression: 'Consigue patrocinio ejecutivo manteniendo intacta la lealtad del champion.',
      summary: 'Un champion abre puertas arriba cuando la reunión refuerza su visibilidad en lugar de puentearlo.',
    },
  },
  s13: {
    title: 'Objeción: "Sois un 20% Más Caros"',
    account: 'SaaS Mid-Market · 54k $ ARR · Head of Revenue Ops',
    situation:
      'El comprador prefiere tu plataforma, pero plantea: "Vuestra cuota anual es un 20% superior a la del Competidor B; necesito argumentos para no elegir la barata".',
    cuePrompt: '¿Cómo respondes defendiendo precio y margen?',
    hint: 'Aísla qué compra realmente ese 20% en reducción de riesgo, velocidad de arranque o impacto en ingresos.',
    options: [
      'Partir la diferencia de inmediato y ofrecer un 10% de descuento para acercarte.',
      'Descalificar al Competidor B llamándolo herramienta de gama baja.',
      'Reconocer la diferencia, aislar los factores clave de coste total y cuantificar el retorno neto diferencial.',
      'Añadir horas ilimitadas de consultoría gratis hasta que el precio parezca menor.',
    ],
    impact: {
      trust: 'Argumentar con cifras tranquilas da al comprador munición sólida ante su comité.',
      margin: 'Defiende la tarifa oficial y evita cesiones reflejas de margen.',
      progression: 'Desplaza el foco del precio facial hacia el retorno ajustado al riesgo.',
      summary: 'No defiendas el precio con adjetivos; defiéndelo cuantificando lo que cuesta el riesgo de la opción barata.',
    },
  },
  s14: {
    title: 'La Evasiva de "Envíame la Propuesta"',
    account: 'Distribuidora Industrial · 68k $ ARR · Responsable de Compras',
    situation:
      'Al cierre de una charla breve, el cliente dice: "Suena muy bien; mándame una propuesta formal por correo y la revisamos la semana que viene".',
    cuePrompt: '¿Qué respuesta evita que tu propuesta acabe en un agujero negro?',
    hint: 'Vincula el envío de la propuesta a una revisión agendada de 15 minutos y criterios claros.',
    options: [
      'Decir "¡Claro, te la envío esta tarde!" y escribirle la próxima semana.',
      'Confirmar los dos criterios clave de decisión y fijar una llamada de 15 minutos para revisarla juntos antes de enviarla.',
      'Mandar una horquilla aproximada por mensaje en lugar de preparar propuesta.',
      'Negarte a enviar nada por escrito hasta que firmen un acuerdo de confidencialidad.',
    ],
    impact: {
      trust: 'Refleja rigor profesional y evita presentar alcances mal encajados.',
      margin: 'Impide enviar cifras aisladas que invitan a comparar solo por precio.',
      progression: 'Mantiene un siguiente paso fechado en calendario en lugar de espera pasiva.',
      summary: 'Una propuesta sin reunión de revisión ni criterios acordados casi nunca se interpreta como esperas.',
    },
  },
  s15: {
    title: 'Objeción: "Ya lo Hemos Desarrollado Internamente"',
    account: 'Broker Financiero · 135k $ ARR · VP de Ingeniería',
    situation:
      'El VP de Ingeniería objeta: "Nuestro equipo ya programó scripts internos que cubren el 70% del flujo; ¿por qué pagar por una herramienta externa?".',
    cuePrompt: '¿Cómo abordas de forma constructiva el debate fabricar vs. comprar?',
    hint: 'Reconoce el mérito técnico de su equipo y pon foco en el coste continuo de mantenimiento y oportunidad.',
    options: [
      'Reconocer su desarrollo interno y cuantificar las horas de mantenimiento y el coste de oportunidad del 30% pendiente.',
      'Criticar los fallos de arquitectura y la deuda técnica de las herramientas caseras.',
      'Rebajar la licencia un 40% para competir con el coste aparente de sus servidores.',
      'Darles la razón y pedir que te llamen si sus scripts fallan algún día.',
    ],
    impact: {
      trust: 'Respetar el trabajo de Ingeniería evita actitudes defensivas.',
      margin: 'Compara el precio de licencia frente al coste real de ingenieros senior en tareas accesorias.',
      progression: 'Abre un análisis objetivo del coste total entre mantener código propio o enfocarse en el negocio.',
      summary: 'El software interno parece gratis en la partida de licencias, pero resulta caro en talento de ingeniería.',
    },
  },
  s16: {
    title: 'Miedo al Riesgo de Migración',
    account: 'Grupo Sanitario Multisede · 115k $ ARR · Dirección de Operaciones',
    situation:
      'El comprador coincide en que tu solución encaja mejor, pero duda: "Este trimestre vamos desbordados; el riesgo de migración puede frenar la operativa diaria".',
    cuePrompt: '¿Qué táctica neutraliza la ansiedad de implantación sin rebajar el precio?',
    hint: 'Reduce el riesgo operativo con un despliegue por fases y hitos claros de acompañamiento.',
    options: [
      'Ofrecer un 25% de descuento para compensar su carga interna de trabajo.',
      'Asegurar que la migración "no cuesta esfuerzo y se hace en una tarde" sin detalles.',
      'Sugerir aplazar toda la decisión hasta el próximo año.',
      'Proponer un piloto por fases sin cortes en una sede con hitos dedicados de arranque y criterios claros.',
    ],
    impact: {
      trust: 'Aportar garantías operativas concretas demuestra responsabilidad más allá de la firma.',
      margin: 'Resuelve un freno de ejecución con método de implantación y no con descuentos.',
      progression: 'Reduce el riesgo percibido para arrancar de forma segura este mismo trimestre.',
      summary: 'Las objeciones operativas se resuelven con pruebas operativas: los hitos por fases vencen a los descuentos.',
    },
  },
  s17: {
    title: 'Compras Exige Tres Ofertas al Menor TCO',
    account: 'Fabricante Automoción Tier-1 · 290k $ ARR · Compras Estratégicas',
    situation:
      'Compras entra en la fase final y comunica: "La política exige tres presupuestos comparables y adjudicamos al menor coste total de propiedad".',
    cuePrompt: '¿Cómo interactúas con Compras sin caer en una subasta a la baja?',
    hint: 'Amplía la definición de TCO en su matriz incorporando métricas operativas verificables.',
    options: [
      'Bajar tu precio por debajo del competidor más barato y esperar recuperarlo luego con extras.',
      'Entregar un modelo transparente de TCO que sume velocidad de arranque, reducción de errores y garantías SLA junto al precio.',
      'Negarte a participar en procesos formales de compras.',
      'Saltarte a Compras y pedir al VP que firme sin orden de compra.',
    ],
    impact: {
      trust: 'Usar el propio lenguaje de TCO de Compras te valida como proveedor serio.',
      margin: 'Protege la tarifa unitaria desplazando la comparación hacia el valor total.',
      progression: 'Da a Compras argumentos documentados para justificar la adjudicación al mejor socio.',
      summary: 'No ganas a Compras luchando contra su regla de TCO, sino ayudando a definir todas las variables reales del TCO.',
    },
  },
  s18: {
    title: 'Cuello de Botella en Seguridad y Legal',
    account: 'Energética Regulada · 225k $ ARR · CISO y Asesoría Jurídica',
    situation:
      'Tu champion quiere arrancar el mes próximo, pero avisa: "Seguridad Informática y Legal suelen tardar 8 semanas en aprobar proveedores SaaS nuevos".',
    cuePrompt: '¿Qué táctica ejecutiva acorta el ciclo de cumplimiento?',
    hint: 'Lanza la revisión de seguridad y DPA en paralelo al cierre comercial con documentación lista.',
    options: [
      'Esperar a que el precio esté 100% cerrado antes de contactar con Seguridad o Legal.',
      'Pedir al champion que presione a Legal para saltarse la revisión estándar.',
      'Entregar de inmediato tu dossier SOC 2/ISO y DPA estándar para tramitar cumplimiento en paralelo al alcance.',
      'Ofrecer un gran descuento de fin de mes si Legal firma en cinco días.',
    ],
    impact: {
      trust: 'Tener los certificados y contratos listos da confianza inmediata a CISO y Legal.',
      margin: 'Evita descuentos desesperados de cierre causados por retrasos previsibles.',
      progression: 'Elimina colas secuenciales ejecutando las vías legal y comercial a la vez.',
      summary: 'Poner en paralelo Seguridad y Legal desde temprano evita bloqueos de 8 semanas en la recta final.',
    },
  },
  s19: {
    title: 'Concesión Estructurada "Dar y Recibir"',
    account: 'Red de Agencias de Medios · 78k $ ARR · Llamada Final de Cierre',
    situation:
      'Minutos antes de firmar, el comprador pide: "¿Podéis recortar un 12% el primer año para encajarlo en el presupuesto de este trimestre?".',
    cuePrompt: '¿Qué táctica de cierre protege el margen y fija reciprocidad?',
    hint: 'Nunca concedas gratis: intercambia un ajuste acotado por compromiso firme.',
    options: [
      'Intercambiar un ajuste acotado del 6% por un compromiso a 24 meses con pago anual anticipado.',
      'Aprobar el 12% de descuento al instante para cerrar el contrato hoy.',
      'Responder "No hacemos descuentos nunca" y dar por cerrada la llamada.',
      'Bajar el 12% reduciendo en silencio los tiempos de respuesta de soporte.',
    ],
    impact: {
      trust: 'La reciprocidad justa transmite seriedad frente a precios arbitrarios.',
      margin: 'Mejora la caja y el valor de vida del cliente reduciendo a la mitad la rebaja pedida.',
      progression: 'Desbloquea la firma de inmediato con términos claros y equilibrados.',
      summary: 'Toda concesión debe comprar valor tangible a cambio: plazo, cobro anticipado o compromiso de expansión.',
    },
  },
  s20: {
    title: 'Convertir un "Sí" Verbal en Plan Mutuo',
    account: 'Marca Retail Tecnológica · 92k $ ARR · VP Digital',
    situation:
      'El VP responde entusiasmado: "¡Os hemos elegido! Enviad todo y apuntamos a salir en producción el mes que viene".',
    cuePrompt: '¿Qué disciplina de cierre evita que el "sí" verbal se retrase?',
    hint: 'Trabaja hacia atrás desde su fecha objetivo con responsables y hitos concretos.',
    options: [
      'Celebrar la noticia, enviar el contrato por correo y preguntar dos semanas después.',
      'Ofrecer un bono de firma si devuelven el PDF en 24 horas.',
      'Avisar de que tu equipo de implantación se quedará sin plazas si no firman esta noche.',
      'Construir juntos un Plan de Acción Mutuo con fechas desde el lanzamiento pasando por Legal, TI y Finanzas.',
    ],
    impact: {
      trust: 'Demuestra rigor operativo centrado en lograr el lanzamiento que necesita el cliente.',
      margin: 'Evita tácticas de presión artificial que degradan acuerdos serios.',
      progression: 'Saca a la luz pasos ocultos de aprobación mientras la energía es máxima.',
      summary: 'Un "sí" verbal es solo un hito; un Plan de Acción Mutuo fechado asegura la firma y el arranque.',
    },
  },
  s21: {
    title: 'Exigencia de Recorte del 25% a Fin de Trimestre',
    account: 'Operador Logístico Enterprise · 180k $ ARR · Negociación Compras',
    situation:
      'El día 28 del trimestre, Compras escribe: "Nuestro VP firma mañana solo si bajáis un 25% la cuota anual. Si no, lo pasamos al siguiente trimestre".',
    cuePrompt: '¿Cómo defiendes el ACV bajo presión artificial de fecha límite?',
    hint: 'Mantén firme la tarifa unitaria y ajusta alcance inicial o calendario de despliegue si el techo es real.',
    options: [
      'Aceptar el recorte del 25% al instante para que entre antes del cierre del día 30.',
      'Mantener firme el precio por licencia y ofrecer un despliegue escalonado de usuarios para respetar su tope de caja.',
      'Contestar molesto acusando a Compras de negociar de mala fe.',
      'Recortar un 25% el primer año y duplicar en silencio la subida en la renovación.',
    ],
    impact: {
      trust: 'La firmeza serena confirma que tu tarifa es real y frena futuros regateos.',
      margin: 'Preserva la valoración unitaria y protege la rentabilidad de futuras ampliaciones.',
      progression: 'Ofrece salida viable a un presupuesto limitado sin hundir el margen.',
      summary: 'Cuando el presupuesto tiene techo, ajusta alcance o ritmo de despliegue, nunca tu tarifa unitaria.',
    },
  },
  s22: {
    title: 'Alcance Extra en Redlines de Última Hora',
    account: 'SaaS Enterprise · 150k $ ARR · Revisión Final de Contrato',
    situation:
      'En los últimos cambios legales, el comprador añade dos módulos analíticos a medida y talleres extra al Anexo de Trabajo sin coste adicional.',
    cuePrompt: '¿Cómo proteges margen y alcance sin bloquear la firma?',
    hint: 'Mantén el contrato base en fecha y separa los extras en una Fase 2 claramente valorada.',
    options: [
      'Firmar los cambios tal cual para no poner en riesgo el cierre del trimestre.',
      'Devolver todo el contrato a revisión inicial y frenar el proceso legal.',
      'Confirmar los entregables base al precio pactado y aislar los nuevos módulos en una adenda opcional de Fase 2.',
      'Dejar la redacción ambigua para discutir el alcance después de firmar.',
    ],
    impact: {
      trust: 'La claridad previa evita conflictos agrios con Implantación tras la firma.',
      margin: 'Detiene la erosión silenciosa por servicios profesionales no facturados.',
      progression: 'Mantiene la firma principal en fecha y abre una vía ordenada de ampliación.',
      summary: 'Aislar peticiones tardías en una Fase 2 mantiene la velocidad de firma y protege la economía del trato.',
    },
  },
  s23: {
    title: 'Cambio de Sponsor Ejecutivo en el Último Minuto',
    account: 'Grupo Financiero · 310k $ ARR · Nuevo COO Incorporado',
    situation:
      'Justo al entrar en firma final, un nuevo COO recién nombrado congela durante 30 días todos los contratos pendientes para revisar su encaje estratégico.',
    cuePrompt: '¿Qué movimiento de cierre gana al nuevo sponsor con rapidez?',
    hint: 'Entrega un resumen ejecutivo breve que conecte métricas validadas con la agenda de 90 días del nuevo COO.',
    options: [
      'Preparar con tu champion una nota de impacto de 1 página ligando KPIs validados a la prioridad de 90 días del COO.',
      'Recordar a Compras que la oferta caduca el viernes independientemente del nuevo COO.',
      'Bajar el precio un 20% para parecer una victoria rápida ante el nuevo directivo.',
      'Esperar pasivamente 30 días a que el nuevo COO termine su auditoría interna.',
    ],
    impact: {
      trust: 'Respeta el mandato del nuevo líder mientras equipa a tu champion con pruebas claras.',
      margin: 'Defiende los términos comerciales ya negociados reforzando el valor estratégico.',
      progression: 'Transforma una pausa genérica de 30 días en una validación ejecutiva prioritaria.',
      summary: 'Los nuevos ejecutivos frenan proyectos heredados sin contexto y aprueban los ligados a sus metas inmediatas.',
    },
  },
  s24: {
    title: 'Escalonamiento Enterprise con Protección de Tarifa',
    account: 'Marca Global de Consumo · 420k $ Potencial · Contrato a 3 Años',
    situation:
      'El cliente exige precios de volumen enterprise desde el primer día, aunque en el Año 1 solo desplegará el 25% de usuarios y llegará al 100% en el Año 2.',
    cuePrompt: '¿Qué estructura comercial alinea adopción gradual con margen protegido?',
    hint: 'Vincula los descuentos por volumen a hitos contractuales de despliegue en lugar de regalar tarifa de Año 3 en Año 1.',
    options: [
      'Conceder la tarifa de volumen máximo en el Año 1 sin ningún compromiso de ampliación.',
      'Rechazar despliegues graduales y exigir facturar el 100% de licencias desde el día uno.',
      'Aceptar un Año 1 pequeño con promesa verbal informal de ampliar el año próximo.',
      'Estructurar un escalado contractual a 3 años con hitos garantizados de licencias y tarifas por tramo bloqueadas.',
    ],
    impact: {
      trust: 'Alinea la facturación justa con el ritmo real de adopción de la compañía.',
      margin: 'Asegura crecimiento contractual de ARR a cambio de conceder precios de tramo alto.',
      progression: 'Elimina fricción de sobrecoste inicial garantizando compromiso ejecutivo.',
      summary: 'Un ramp contractual intercambia visibilidad real de volumen por protección de tarifa en todos los ejercicios.',
    },
  },
};
