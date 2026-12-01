/**
 * CAHPS Clinician & Group Survey 3.1 (AHRQ), versiones en español para adultos y niños.
 * Dominio público (Agency for Healthcare Research and Quality). Generado desde los .docx oficiales
 * (Adult_Spanish_CG31_2351b, Child_Spanish_CG31_2353b). Las preguntas y opciones no se modifican;
 * solo se adaptan instrucciones de papel (el sobre) a la tableta.
 * Códigos: los de AHRQ. Rejilla (P30/P38): 1 = Sí, 2 = No. Múltiples: códigos separados por «;».
 */
const CAHPS = {
 "adulto": [
  {
   "t": "sec",
   "texto": "Su profesional médico"
  },
  {
   "t": "q",
   "n": 1,
   "texto": "Un profesional médico puede brindar atención médica a pacientes en persona, por teléfono o por videollamada. Según nuestros registros, usted recibió atención médica en los últimos 6 meses del profesional médico cuyo nombre aparece a continuación.",
   "opciones": [
    {
     "c": 1,
     "texto": "Sí"
    },
    {
     "c": 2,
     "texto": "No",
     "salto": 23
    }
   ],
   "etiqueta": true,
   "texto2": "¿Es correcta esta información?",
   "tipo": "unica"
  },
  {
   "t": "nota",
   "texto": "Las preguntas de este cuestionario se van a referir al profesional médico cuyo nombre aparece en la pregunta 1 como “este profesional médico.” Al contestar estas preguntas, por favor, piense en las consultas que usted tuvo en persona, por teléfono, o por videollamada con esa persona en los últimos 6 meses."
  },
  {
   "t": "q",
   "n": 2,
   "texto": "¿Es este el profesional médico al que usted va generalmente si necesita un chequeo, si quiere consejos sobre un problema de salud o si se enferma o lastima?",
   "opciones": [
    {
     "c": 1,
     "texto": "Sí"
    },
    {
     "c": 2,
     "texto": "No"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 3,
   "texto": "¿Cuánto tiempo hace que ha estado yendo a este profesional médico?",
   "opciones": [
    {
     "c": 1,
     "texto": "Menos de 6 meses"
    },
    {
     "c": 2,
     "texto": "Al menos 6 meses pero menos de 1 año"
    },
    {
     "c": 3,
     "texto": "Al menos 1 año pero menos de 3 años"
    },
    {
     "c": 4,
     "texto": "Al menos 3 años pero menos de 5 años"
    },
    {
     "c": 5,
     "texto": "5 años o más"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "sec",
   "texto": "La atención que recibió de este profesional médico en los últimos 6 meses"
  },
  {
   "t": "nota",
   "texto": "Estas preguntas son acerca de la atención médica que usted ha recibido. No incluya la atención que recibió cuando pasó la noche hospitalizado. No incluya las consultas al dentista."
  },
  {
   "t": "q",
   "n": 4,
   "texto": "En los últimos 6 meses, ¿cuántas veces fue a ver a este profesional médico para recibir atención médica para usted mismo?",
   "opciones": [
    {
     "c": 1,
     "texto": "Ninguna",
     "salto": 23
    },
    {
     "c": 2,
     "texto": "1 vez"
    },
    {
     "c": 3,
     "texto": "2"
    },
    {
     "c": 4,
     "texto": "3"
    },
    {
     "c": 5,
     "texto": "4"
    },
    {
     "c": 6,
     "texto": "5 a 9"
    },
    {
     "c": 7,
     "texto": "10 veces o más"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 5,
   "texto": "En los últimos 6 meses, ¿se puso en contacto con el consultorio de este profesional médico para pedir una cita debido a una enfermedad, lesión o problema de salud para el cual necesitaba atención inmediata?",
   "opciones": [
    {
     "c": 1,
     "texto": "Sí"
    },
    {
     "c": 2,
     "texto": "No",
     "salto": 7
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 6,
   "texto": "En los últimos 6 meses, cuando se puso en contacto con el consultorio de este profesional médico para pedir una cita para recibir atención inmediata, ¿con qué frecuencia consiguió la cita tan pronto como la necesitaba?",
   "opciones": [
    {
     "c": 1,
     "texto": "Nunca"
    },
    {
     "c": 2,
     "texto": "A veces"
    },
    {
     "c": 3,
     "texto": "La mayoría de las veces"
    },
    {
     "c": 4,
     "texto": "Siempre"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 7,
   "texto": "En los últimos 6 meses, ¿hizo alguna cita para un chequeo o una consulta regular con este profesional médico?",
   "opciones": [
    {
     "c": 1,
     "texto": "Sí"
    },
    {
     "c": 2,
     "texto": "No",
     "salto": 9
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 8,
   "texto": "En los últimos 6 meses, cuando hizo una cita para un chequeo o una consulta regular con este profesional médico, ¿con qué frecuencia consiguió la cita tan pronto como la necesitaba?",
   "opciones": [
    {
     "c": 1,
     "texto": "Nunca"
    },
    {
     "c": 2,
     "texto": "A veces"
    },
    {
     "c": 3,
     "texto": "La mayoría de las veces"
    },
    {
     "c": 4,
     "texto": "Siempre"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 9,
   "texto": "En los últimos 6 meses, ¿se puso en contacto con el consultorio de este profesional médico para hacer una pregunta médica durante las horas normales de oficina?",
   "opciones": [
    {
     "c": 1,
     "texto": "Sí"
    },
    {
     "c": 2,
     "texto": "No",
     "salto": 11
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 10,
   "texto": "En los últimos 6 meses, cuando se puso en contacto con el consultorio de este profesional médico durante las horas normales de oficina ¿con qué frecuencia le contestaron su pregunta médica ese mismo día?",
   "opciones": [
    {
     "c": 1,
     "texto": "Nunca"
    },
    {
     "c": 2,
     "texto": "A veces"
    },
    {
     "c": 3,
     "texto": "La mayoría de las veces"
    },
    {
     "c": 4,
     "texto": "Siempre"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 11,
   "texto": "En los últimos 6 meses, ¿con qué frecuencia este profesional médico le explicó las cosas de una manera fácil de entender?",
   "opciones": [
    {
     "c": 1,
     "texto": "Nunca"
    },
    {
     "c": 2,
     "texto": "A veces"
    },
    {
     "c": 3,
     "texto": "La mayoría de las veces"
    },
    {
     "c": 4,
     "texto": "Siempre"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 12,
   "texto": "En los últimos 6 meses, ¿con qué frecuencia este profesional médico le escuchó con atención?",
   "opciones": [
    {
     "c": 1,
     "texto": "Nunca"
    },
    {
     "c": 2,
     "texto": "A veces"
    },
    {
     "c": 3,
     "texto": "La mayoría de las veces"
    },
    {
     "c": 4,
     "texto": "Siempre"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 13,
   "texto": "En los últimos 6 meses, ¿con qué frecuencia este profesional médico parecía saber la información importante sobre sus antecedentes médicos?",
   "opciones": [
    {
     "c": 1,
     "texto": "Nunca"
    },
    {
     "c": 2,
     "texto": "A veces"
    },
    {
     "c": 3,
     "texto": "La mayoría de las veces"
    },
    {
     "c": 4,
     "texto": "Siempre"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 14,
   "texto": "En los últimos 6 meses, ¿con qué frecuencia este profesional médico demostró respeto por lo que usted tenía que decir?",
   "opciones": [
    {
     "c": 1,
     "texto": "Nunca"
    },
    {
     "c": 2,
     "texto": "A veces"
    },
    {
     "c": 3,
     "texto": "La mayoría de las veces"
    },
    {
     "c": 4,
     "texto": "Siempre"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 15,
   "texto": "En los últimos 6 meses, ¿con qué frecuencia este profesional médico pasó suficiente tiempo con usted?",
   "opciones": [
    {
     "c": 1,
     "texto": "Nunca"
    },
    {
     "c": 2,
     "texto": "A veces"
    },
    {
     "c": 3,
     "texto": "La mayoría de las veces"
    },
    {
     "c": 4,
     "texto": "Siempre"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 16,
   "texto": "En los últimos 6 meses, ¿le mandó este profesional médico a hacerse una prueba de sangre, rayos X o alguna otra prueba?",
   "opciones": [
    {
     "c": 1,
     "texto": "Sí"
    },
    {
     "c": 2,
     "texto": "No",
     "salto": 18
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 17,
   "texto": "En los últimos 6 meses, cuando este profesional médico le mandó a hacerse una prueba de sangre, rayos X o alguna otra prueba, ¿con qué frecuencia alguien del consultorio de este profesional médico se comunicó con usted para darle los resultados?",
   "opciones": [
    {
     "c": 1,
     "texto": "Nunca"
    },
    {
     "c": 2,
     "texto": "A veces"
    },
    {
     "c": 3,
     "texto": "La mayoría de las veces"
    },
    {
     "c": 4,
     "texto": "Siempre"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 18,
   "texto": "Usando un número del 0 al 10, el 0 siendo el peor profesional médico posible y el 10 el mejor profesional médico posible, ¿qué número usaría para calificar a este profesional médico?",
   "opciones": [
    {
     "c": 0,
     "texto": "0 El peor profesional médico posible"
    },
    {
     "c": 1,
     "texto": "1"
    },
    {
     "c": 2,
     "texto": "2"
    },
    {
     "c": 3,
     "texto": "3"
    },
    {
     "c": 4,
     "texto": "4"
    },
    {
     "c": 5,
     "texto": "5"
    },
    {
     "c": 6,
     "texto": "6"
    },
    {
     "c": 7,
     "texto": "7"
    },
    {
     "c": 8,
     "texto": "8"
    },
    {
     "c": 9,
     "texto": "9"
    },
    {
     "c": 10,
     "texto": "10 El mejor profesional médico posible"
    }
   ],
   "tipo": "escala"
  },
  {
   "t": "q",
   "n": 19,
   "texto": "En los últimos 6 meses, ¿tomó alguna medicina recetada?",
   "opciones": [
    {
     "c": 1,
     "texto": "Sí"
    },
    {
     "c": 2,
     "texto": "No",
     "salto": 21
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 20,
   "texto": "En los últimos 6 meses, ¿con qué frecuencia habló usted con alguien de este consultorio médico acerca de todas las medicinas recetadas que usted estaba tomando?",
   "opciones": [
    {
     "c": 1,
     "texto": "Nunca"
    },
    {
     "c": 2,
     "texto": "A veces"
    },
    {
     "c": 3,
     "texto": "La mayoría de las veces"
    },
    {
     "c": 4,
     "texto": "Siempre"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "sec",
   "texto": "Los oficinistas y recepcionistas del consultorio de este profesional médico"
  },
  {
   "t": "q",
   "n": 21,
   "texto": "En los últimos 6 meses, ¿con qué frecuencia los oficinistas y recepcionistas del consultorio de este profesional médico le dieron toda la ayuda que usted creía que debían darle?",
   "opciones": [
    {
     "c": 1,
     "texto": "Nunca"
    },
    {
     "c": 2,
     "texto": "A veces"
    },
    {
     "c": 3,
     "texto": "La mayoría de las veces"
    },
    {
     "c": 4,
     "texto": "Siempre"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 22,
   "texto": "En los últimos 6 meses, ¿con qué frecuencia los oficinistas y recepcionistas del consultorio de este profesional médico le trataron con cortesía y respeto?",
   "opciones": [
    {
     "c": 1,
     "texto": "Nunca"
    },
    {
     "c": 2,
     "texto": "A veces"
    },
    {
     "c": 3,
     "texto": "La mayoría de las veces"
    },
    {
     "c": 4,
     "texto": "Siempre"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "sec",
   "texto": "Sobre usted"
  },
  {
   "t": "q",
   "n": 23,
   "texto": "En general, ¿cómo calificaría toda su salud?",
   "opciones": [
    {
     "c": 1,
     "texto": "Excelente"
    },
    {
     "c": 2,
     "texto": "Muy buena"
    },
    {
     "c": 3,
     "texto": "Buena"
    },
    {
     "c": 4,
     "texto": "Regular"
    },
    {
     "c": 5,
     "texto": "Mala"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 24,
   "texto": "En general, ¿cómo calificaría toda su salud mental o emocional?",
   "opciones": [
    {
     "c": 1,
     "texto": "Excelente"
    },
    {
     "c": 2,
     "texto": "Muy buena"
    },
    {
     "c": 3,
     "texto": "Buena"
    },
    {
     "c": 4,
     "texto": "Regular"
    },
    {
     "c": 5,
     "texto": "Mala"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 25,
   "texto": "¿Qué edad tiene?",
   "opciones": [
    {
     "c": 1,
     "texto": "18 a 24"
    },
    {
     "c": 2,
     "texto": "25 a 34"
    },
    {
     "c": 3,
     "texto": "35 a 44"
    },
    {
     "c": 4,
     "texto": "45 a 54"
    },
    {
     "c": 5,
     "texto": "55 a 64"
    },
    {
     "c": 6,
     "texto": "65 a 74"
    },
    {
     "c": 7,
     "texto": "75 o más"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 26,
   "texto": "¿Es usted hombre o mujer?",
   "opciones": [
    {
     "c": 1,
     "texto": "Hombre"
    },
    {
     "c": 2,
     "texto": "Mujer"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 27,
   "texto": "¿Cuál es el grado o nivel escolar más alto que ha completado?",
   "opciones": [
    {
     "c": 1,
     "texto": "8 años de escuela o menos"
    },
    {
     "c": 2,
     "texto": "9 a 12 años de escuela, pero sin graduarse"
    },
    {
     "c": 3,
     "texto": "Graduado de la escuela secundaria (high school), Diploma de escuela secundaria, preparatoria, o su equivalente (o GED)"
    },
    {
     "c": 4,
     "texto": "Algunos cursos universitarios o un título universitario de un programa de 2 años"
    },
    {
     "c": 5,
     "texto": "Título universitario de 4 años"
    },
    {
     "c": 6,
     "texto": "Título universitario de más de 4 años"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 28,
   "texto": "¿Es usted de origen o ascendencia hispana o latina?",
   "opciones": [
    {
     "c": 1,
     "texto": "Sí, hispano o latino"
    },
    {
     "c": 2,
     "texto": "No, ni hispano ni latino"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 29,
   "texto": "¿A qué raza pertenece? Marque una o más.",
   "opciones": [
    {
     "c": 1,
     "texto": "Blanca"
    },
    {
     "c": 2,
     "texto": "Negra o afroamericana"
    },
    {
     "c": 3,
     "texto": "Asiática"
    },
    {
     "c": 4,
     "texto": "Nativa de Hawái o de otras islas del Pacífico"
    },
    {
     "c": 5,
     "texto": "Indígena americana o nativa de Alaska"
    },
    {
     "c": 6,
     "texto": "Otra"
    }
   ],
   "tipo": "multiple"
  },
  {
   "t": "q",
   "n": 30,
   "texto": "En los últimos 6 meses, ¿fue alguna de las consultas con este profesional médico…",
   "opciones": [],
   "tipo": "rejilla",
   "filas": [
    {
     "k": "a",
     "texto": "En persona?"
    },
    {
     "k": "b",
     "texto": "Por teléfono?"
    },
    {
     "k": "c",
     "texto": "Por videollamada?"
    }
   ]
  },
  {
   "t": "q",
   "n": 31,
   "texto": "¿Le ayudó alguien a contestar esta encuesta?",
   "opciones": [
    {
     "c": 1,
     "texto": "Sí"
    },
    {
     "c": 2,
     "texto": "No",
     "salto": "fin"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 32,
   "texto": "¿Cómo le ayudó a usted esta persona? Marque una o más.",
   "opciones": [
    {
     "c": 1,
     "texto": "Me leyó las preguntas"
    },
    {
     "c": 2,
     "texto": "Anotó las respuestas que le di"
    },
    {
     "c": 3,
     "texto": "Contestó las preguntas por mí"
    },
    {
     "c": 4,
     "texto": "Tradujo las preguntas a mi idioma"
    },
    {
     "c": 5,
     "texto": "Me ayudó de otra forma"
    }
   ],
   "tipo": "multiple"
  }
 ],
 "nino": [
  {
   "t": "nota",
   "texto": "Por favor conteste las preguntas pensando en el niño o la niña que vino hoy a la consulta. No las conteste para ningún otro niño.",
   "adaptado": true
  },
  {
   "t": "sec",
   "texto": "El profesional médico de su niño"
  },
  {
   "t": "q",
   "n": 1,
   "texto": "Un profesional médico puede brindar atención médica a pacientes en persona, por teléfono o por videollamada. Según nuestros registros, su niño recibió atención médica en los últimos 6 meses del profesional médico cuyo nombre aparece a continuación.",
   "opciones": [
    {
     "c": 1,
     "texto": "Sí"
    },
    {
     "c": 2,
     "texto": "No",
     "salto": 28
    }
   ],
   "etiqueta": true,
   "texto2": "¿Es correcta esta información?",
   "tipo": "unica"
  },
  {
   "t": "nota",
   "texto": "Las preguntas de este cuestionario se van a referir al profesional médico cuyo nombre aparece en la pregunta 1 como “este profesional médico.” Al contestar estas preguntas, por favor, piense en las consultas que tuvo su niño en persona, por teléfono, o por videollamada con esa persona en los últimos 6 meses."
  },
  {
   "t": "q",
   "n": 2,
   "texto": "¿Es este el profesional médico al que su niño va generalmente si necesita un chequeo, si tiene un problema de salud o si se enferma o lastima?",
   "opciones": [
    {
     "c": 1,
     "texto": "Sí"
    },
    {
     "c": 2,
     "texto": "No"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 3,
   "texto": "¿Cuánto tiempo hace que su niño ha estado yendo a este profesional médico?",
   "opciones": [
    {
     "c": 1,
     "texto": "Menos de 6 meses"
    },
    {
     "c": 2,
     "texto": "Al menos 6 meses pero menos de 1 año"
    },
    {
     "c": 3,
     "texto": "Al menos 1 año pero menos de 3 años"
    },
    {
     "c": 4,
     "texto": "Al menos 3 años pero menos de 5 años"
    },
    {
     "c": 5,
     "texto": "5 años o más"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "sec",
   "texto": "La atención que recibió su niño de este profesional médico en los últimos 6 meses"
  },
  {
   "t": "nota",
   "texto": "Estas preguntas son acerca de la atención médica que ha recibido su niño. No incluya la atención que recibió su niño cuando pasó la noche hospitalizado. No incluya las consultas de su niño con el dentista."
  },
  {
   "t": "q",
   "n": 4,
   "texto": "En los últimos 6 meses, ¿cuántas veces fue su niño a ver a este profesional médico para recibir atención médica?",
   "opciones": [
    {
     "c": 1,
     "texto": "Ninguna",
     "salto": 28
    },
    {
     "c": 2,
     "texto": "1 vez"
    },
    {
     "c": 3,
     "texto": "2"
    },
    {
     "c": 4,
     "texto": "3"
    },
    {
     "c": 5,
     "texto": "4"
    },
    {
     "c": 6,
     "texto": "5 a 9"
    },
    {
     "c": 7,
     "texto": "10 veces o más"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 5,
   "texto": "En los últimos 6 meses, ¿alguna vez se quedó usted con su niño en el cuarto de consulta durante una visita a este profesional médico?",
   "opciones": [
    {
     "c": 1,
     "texto": "Sí",
     "salto": 7
    },
    {
     "c": 2,
     "texto": "No"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 6,
   "texto": "¿Le dio a usted este profesional médico suficiente información sobre lo que se mencionó durante la visita cuando usted no estuvo presente?",
   "opciones": [
    {
     "c": 1,
     "texto": "Sí",
     "salto": 10
    },
    {
     "c": 2,
     "texto": "No",
     "salto": 10
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 7,
   "texto": "¿Su niño puede hablar con los profesionales médicos sobre su atención médica?",
   "opciones": [
    {
     "c": 1,
     "texto": "Sí"
    },
    {
     "c": 2,
     "texto": "No",
     "salto": 10
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 8,
   "texto": "En los últimos 6 meses, ¿con qué frecuencia este profesional médico le explicó las cosas a su niño de una manera fácil de entender?",
   "opciones": [
    {
     "c": 1,
     "texto": "Nunca"
    },
    {
     "c": 2,
     "texto": "A veces"
    },
    {
     "c": 3,
     "texto": "La mayoría de las veces"
    },
    {
     "c": 4,
     "texto": "Siempre"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 9,
   "texto": "En los últimos 6 meses, ¿con qué frecuencia este profesional médico escuchó con atención a su niño?",
   "opciones": [
    {
     "c": 1,
     "texto": "Nunca"
    },
    {
     "c": 2,
     "texto": "A veces"
    },
    {
     "c": 3,
     "texto": "La mayoría de las veces"
    },
    {
     "c": 4,
     "texto": "Siempre"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 10,
   "texto": "¿Le dijo este profesional médico que usted necesitaba hacer algo para darle seguimiento a la atención que su niño recibió durante la visita?",
   "opciones": [
    {
     "c": 1,
     "texto": "Sí"
    },
    {
     "c": 2,
     "texto": "No",
     "salto": 12
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 11,
   "texto": "¿Le dio a usted este profesional médico suficiente información sobre lo que usted necesitaba hacer para darle seguimiento a la atención de su niño?",
   "opciones": [
    {
     "c": 1,
     "texto": "Sí"
    },
    {
     "c": 2,
     "texto": "No"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 12,
   "texto": "En los últimos 6 meses, ¿se puso en contacto con el consultorio de este profesional médico para pedir una cita para su niño debido a una enfermedad, lesión o problema de salud para el cual su niño necesitaba atención inmediata?",
   "opciones": [
    {
     "c": 1,
     "texto": "Sí"
    },
    {
     "c": 2,
     "texto": "No",
     "salto": 14
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 13,
   "texto": "En los últimos 6 meses, cuando se puso en contacto con el consultorio de este profesional médico para pedir una cita para su niño para recibir atención inmediata, ¿con qué frecuencia consiguió la cita tan pronto como su niño la necesitaba?",
   "opciones": [
    {
     "c": 1,
     "texto": "Nunca"
    },
    {
     "c": 2,
     "texto": "A veces"
    },
    {
     "c": 3,
     "texto": "La mayoría de las veces"
    },
    {
     "c": 4,
     "texto": "Siempre"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 14,
   "texto": "En los últimos 6 meses, ¿hizo alguna cita para un chequeo o una consulta regular para su niño con este profesional médico?",
   "opciones": [
    {
     "c": 1,
     "texto": "Sí"
    },
    {
     "c": 2,
     "texto": "No",
     "salto": 16
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 15,
   "texto": "En los últimos 6 meses, cuando hizo una cita para un chequeo o una consulta regular para su niño con este profesional médico, ¿con qué frecuencia consiguió la cita tan pronto como su niño la necesitaba?",
   "opciones": [
    {
     "c": 1,
     "texto": "Nunca"
    },
    {
     "c": 2,
     "texto": "A veces"
    },
    {
     "c": 3,
     "texto": "La mayoría de las veces"
    },
    {
     "c": 4,
     "texto": "Siempre"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 16,
   "texto": "En los últimos 6 meses, ¿ se puso en contacto con el consultorio de este profesional médico para hacer una pregunta médica sobre su niño durante las horas normales de oficina?",
   "opciones": [
    {
     "c": 1,
     "texto": "Sí"
    },
    {
     "c": 2,
     "texto": "No",
     "salto": 18
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 17,
   "texto": "En los últimos 6 meses, cuando se puso en contacto con el consultorio de este profesional médico durante las horas normales de oficina ¿con qué frecuencia le contestaron su pregunta médica ese mismo día?",
   "opciones": [
    {
     "c": 1,
     "texto": "Nunca"
    },
    {
     "c": 2,
     "texto": "A veces"
    },
    {
     "c": 3,
     "texto": "La mayoría de las veces"
    },
    {
     "c": 4,
     "texto": "Siempre"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 18,
   "texto": "En los últimos 6 meses, ¿con qué frecuencia este profesional médico le explicó cosas sobre la salud de su niño de una manera fácil de entender?",
   "opciones": [
    {
     "c": 1,
     "texto": "Nunca"
    },
    {
     "c": 2,
     "texto": "A veces"
    },
    {
     "c": 3,
     "texto": "La mayoría de las veces"
    },
    {
     "c": 4,
     "texto": "Siempre"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 19,
   "texto": "En los últimos 6 meses, ¿con qué frecuencia este profesional médico le escuchó con atención?",
   "opciones": [
    {
     "c": 1,
     "texto": "Nunca"
    },
    {
     "c": 2,
     "texto": "A veces"
    },
    {
     "c": 3,
     "texto": "La mayoría de las veces"
    },
    {
     "c": 4,
     "texto": "Siempre"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 20,
   "texto": "En los últimos 6 meses, ¿con qué frecuencia este profesional médico parecía saber la información importante sobre los antecedentes médicos de su niño?",
   "opciones": [
    {
     "c": 1,
     "texto": "Nunca"
    },
    {
     "c": 2,
     "texto": "A veces"
    },
    {
     "c": 3,
     "texto": "La mayoría de las veces"
    },
    {
     "c": 4,
     "texto": "Siempre"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 21,
   "texto": "En los últimos 6 meses, ¿con qué frecuencia este profesional médico demostró respeto por lo que usted tenía que decir?",
   "opciones": [
    {
     "c": 1,
     "texto": "Nunca"
    },
    {
     "c": 2,
     "texto": "A veces"
    },
    {
     "c": 3,
     "texto": "La mayoría de las veces"
    },
    {
     "c": 4,
     "texto": "Siempre"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 22,
   "texto": "En los últimos 6 meses, ¿con qué frecuencia este profesional médico pasó suficiente tiempo con su niño?",
   "opciones": [
    {
     "c": 1,
     "texto": "Nunca"
    },
    {
     "c": 2,
     "texto": "A veces"
    },
    {
     "c": 3,
     "texto": "La mayoría de las veces"
    },
    {
     "c": 4,
     "texto": "Siempre"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 23,
   "texto": "En los últimos 6 meses, ¿le mandó este profesional médico que le hicieran una prueba de sangre, rayos X o alguna otra prueba a su niño?",
   "opciones": [
    {
     "c": 1,
     "texto": "Sí"
    },
    {
     "c": 2,
     "texto": "No",
     "salto": 25
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 24,
   "texto": "En los últimos 6 meses, cuando este profesional médico le mandó que le hicieran una prueba de sangre, rayos X o alguna otra prueba a su niño, ¿con qué frecuencia alguien del consultorio de este profesional médico se comunicó con usted para darle los resultados?",
   "opciones": [
    {
     "c": 1,
     "texto": "Nunca"
    },
    {
     "c": 2,
     "texto": "A veces"
    },
    {
     "c": 3,
     "texto": "La mayoría de las veces"
    },
    {
     "c": 4,
     "texto": "Siempre"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 25,
   "texto": "Usando un número del 0 al 10, el 0 siendo el peor profesional médico posible y el 10 el mejor profesional médico posible, ¿qué número usaría para calificar a este profesional médico?",
   "opciones": [
    {
     "c": 0,
     "texto": "0 El peor profesional médico posible"
    },
    {
     "c": 1,
     "texto": "1"
    },
    {
     "c": 2,
     "texto": "2"
    },
    {
     "c": 3,
     "texto": "3"
    },
    {
     "c": 4,
     "texto": "4"
    },
    {
     "c": 5,
     "texto": "5"
    },
    {
     "c": 6,
     "texto": "6"
    },
    {
     "c": 7,
     "texto": "7"
    },
    {
     "c": 8,
     "texto": "8"
    },
    {
     "c": 9,
     "texto": "9"
    },
    {
     "c": 10,
     "texto": "10 El mejor profesional médico posible"
    }
   ],
   "tipo": "escala"
  },
  {
   "t": "sec",
   "texto": "Los oficinistas y recepcionistas del consultorio de este profesional médico"
  },
  {
   "t": "q",
   "n": 26,
   "texto": "En los últimos 6 meses, ¿con qué frecuencia los oficinistas y recepcionistas del consultorio de este profesional médico le dieron toda la ayuda que usted creía que debían darle?",
   "opciones": [
    {
     "c": 1,
     "texto": "Nunca"
    },
    {
     "c": 2,
     "texto": "A veces"
    },
    {
     "c": 3,
     "texto": "La mayoría de las veces"
    },
    {
     "c": 4,
     "texto": "Siempre"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 27,
   "texto": "En los últimos 6 meses, ¿con qué frecuencia los oficinistas y recepcionistas del consultorio de este profesional médico le trataron con cortesía y respeto?",
   "opciones": [
    {
     "c": 1,
     "texto": "Nunca"
    },
    {
     "c": 2,
     "texto": "A veces"
    },
    {
     "c": 3,
     "texto": "La mayoría de las veces"
    },
    {
     "c": 4,
     "texto": "Siempre"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "sec",
   "texto": "Sobre su niño y usted"
  },
  {
   "t": "q",
   "n": 28,
   "texto": "En general, ¿cómo calificaría toda la salud de su niño?",
   "opciones": [
    {
     "c": 1,
     "texto": "Excelente"
    },
    {
     "c": 2,
     "texto": "Muy buena"
    },
    {
     "c": 3,
     "texto": "Buena"
    },
    {
     "c": 4,
     "texto": "Regular"
    },
    {
     "c": 5,
     "texto": "Mala"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 29,
   "texto": "En general, ¿cómo calificaría usted toda la salud mental o emocional de su niño?",
   "opciones": [
    {
     "c": 1,
     "texto": "Excelente"
    },
    {
     "c": 2,
     "texto": "Muy buena"
    },
    {
     "c": 3,
     "texto": "Buena"
    },
    {
     "c": 4,
     "texto": "Regular"
    },
    {
     "c": 5,
     "texto": "Mala"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 30,
   "texto": "¿Qué edad tiene su niño?",
   "opciones": [
    {
     "c": 0,
     "texto": "Menos de 1 año"
    },
    {
     "c": "N",
     "texto": "Escriba el número de años"
    }
   ],
   "tipo": "edad"
  },
  {
   "t": "q",
   "n": 31,
   "texto": "¿Es su niño de sexo masculino o femenino?",
   "opciones": [
    {
     "c": 1,
     "texto": "Masculino"
    },
    {
     "c": 2,
     "texto": "Femenino"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 32,
   "texto": "¿Es su niño de origen o ascendencia hispana o latina?",
   "opciones": [
    {
     "c": 1,
     "texto": "Sí, hispano o latino"
    },
    {
     "c": 2,
     "texto": "No, ni hispano ni latino"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 33,
   "texto": "¿A qué raza pertenece su niño? Marque una o más.",
   "opciones": [
    {
     "c": 1,
     "texto": "Blanca"
    },
    {
     "c": 2,
     "texto": "Negra o afroamericana"
    },
    {
     "c": 3,
     "texto": "Asiática"
    },
    {
     "c": 4,
     "texto": "Nativa de Hawái o de otras islas del Pacífico"
    },
    {
     "c": 5,
     "texto": "Indígena americana o nativa de Alaska"
    },
    {
     "c": 6,
     "texto": "Otra"
    }
   ],
   "tipo": "multiple"
  },
  {
   "t": "q",
   "n": 34,
   "texto": "¿Qué edad tiene usted?",
   "opciones": [
    {
     "c": 0,
     "texto": "Menos de 18"
    },
    {
     "c": 1,
     "texto": "18 a 24"
    },
    {
     "c": 2,
     "texto": "25 a 34"
    },
    {
     "c": 3,
     "texto": "35 a 44"
    },
    {
     "c": 4,
     "texto": "45 a 54"
    },
    {
     "c": 5,
     "texto": "55 a 64"
    },
    {
     "c": 6,
     "texto": "65 a 74"
    },
    {
     "c": 7,
     "texto": "75 o más"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 35,
   "texto": "¿Es usted hombre o mujer?",
   "opciones": [
    {
     "c": 1,
     "texto": "Hombre"
    },
    {
     "c": 2,
     "texto": "Mujer"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 36,
   "texto": "¿Cuál es el grado o nivel escolar más alto que usted ha completado?",
   "opciones": [
    {
     "c": 1,
     "texto": "8 años de escuela o menos"
    },
    {
     "c": 2,
     "texto": "9 a 12 años de escuela, pero sin graduarse"
    },
    {
     "c": 3,
     "texto": "Graduado de la escuela secundaria (high school), Diploma de escuela secundaria, preparatoria, o su equivalente (o GED)"
    },
    {
     "c": 4,
     "texto": "Algunos cursos universitarios o un título universitario de un programa de 2 años"
    },
    {
     "c": 5,
     "texto": "Título universitario de 4 años"
    },
    {
     "c": 6,
     "texto": "Título universitario de más de 4 años"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 37,
   "texto": "¿Qué relación tiene con el niño?",
   "opciones": [
    {
     "c": 1,
     "texto": "Madre o padre"
    },
    {
     "c": 2,
     "texto": "Abuelo o abuela"
    },
    {
     "c": 3,
     "texto": "Tía o tío"
    },
    {
     "c": 4,
     "texto": "Hermano o hermana mayor"
    },
    {
     "c": 5,
     "texto": "Otro familiar"
    },
    {
     "c": 6,
     "texto": "Tutor legal del niño"
    },
    {
     "c": 7,
     "texto": "Otra persona"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 38,
   "texto": "En los últimos 6 meses, ¿fue alguna de las consultas de su niño con este profesional médico…",
   "opciones": [],
   "tipo": "rejilla",
   "filas": [
    {
     "k": "a",
     "texto": "En persona?"
    },
    {
     "k": "b",
     "texto": "Por teléfono?"
    },
    {
     "k": "c",
     "texto": "Por videollamada?"
    }
   ]
  },
  {
   "t": "q",
   "n": 39,
   "texto": "¿Le ayudó alguien a contestar esta encuesta?",
   "opciones": [
    {
     "c": 1,
     "texto": "Sí"
    },
    {
     "c": 2,
     "texto": "No",
     "salto": "fin"
    }
   ],
   "tipo": "unica"
  },
  {
   "t": "q",
   "n": 40,
   "texto": "¿Cómo le ayudó a usted esta persona? Marque todas las respuestas que correspondan.",
   "opciones": [
    {
     "c": 1,
     "texto": "Me leyó las preguntas"
    },
    {
     "c": 2,
     "texto": "Anotó las respuestas que le di"
    },
    {
     "c": 3,
     "texto": "Contestó las preguntas por mí"
    },
    {
     "c": 4,
     "texto": "Tradujo las preguntas a mi idioma"
    },
    {
     "c": 5,
     "texto": "Me ayudó de otra forma"
    }
   ],
   "tipo": "multiple"
  }
 ]
};
const CAHPS_COLUMNAS = {"adulto": ["P1", "P2", "P3", "P4", "P5", "P6", "P7", "P8", "P9", "P10", "P11", "P12", "P13", "P14", "P15", "P16", "P17", "P18", "P19", "P20", "P21", "P22", "P23", "P24", "P25", "P26", "P27", "P28", "P29", "P30a", "P30b", "P30c", "P31", "P32"], "nino": ["P1", "P2", "P3", "P4", "P5", "P6", "P7", "P8", "P9", "P10", "P11", "P12", "P13", "P14", "P15", "P16", "P17", "P18", "P19", "P20", "P21", "P22", "P23", "P24", "P25", "P26", "P27", "P28", "P29", "P30", "P31", "P32", "P33", "P34", "P35", "P36", "P37", "P38a", "P38b", "P38c", "P39", "P40"]};
