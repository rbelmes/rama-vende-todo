/* ==========================================================================
   LISTA DE PRODUCTOS – editá acá y volvé a publicar.

   Campos de cada artículo:
     id      identificador corto, sin espacios (no cambiarlo una vez publicado)
     nombre  título que se ve en la tarjeta
     art     "el" o "la": se usa en el mensaje de WhatsApp ("Me interesa el ...")
     wa      cómo se nombra el artículo en el mensaje de WhatsApp
     cat     "Muebles" | "Deco y luz" | "Tecno y audio" | "Varios"
     precio  número sin puntos (ej. 55000)
     moneda  (opcional) "USD" para dólares; si no está, son pesos
     entrega (opcional) texto de entrega propio
     estado  "Disponible" | "Reservado" | "Vendido"
     desc    descripción breve
     ojo     (opcional) aclaraciones honestas: daños, faltantes, "como está"
     medidas (opcional) texto libre
     fotos   lista de { src, nota? }  -> la primera es la portada
   Para sumar un artículo: copiá un bloque { ... }, cambiá los datos y
   poné las fotos nuevas en la carpeta fotos/.
   ========================================================================== */
window.PRODUCTOS = [
  {
    id: "auto", nombre: "Chevrolet Cruze LT 1.8 Hatchback 5P 2013",
    art: "el", wa: "Chevrolet Cruze", cat: "Varios",
    precio: 8500, moneda: "USD", estado: "Disponible",
    desc: "80.600 km reales. Segundo dueño, siempre con nafta Shell V-Power y todos los services hechos con comprobantes (el último a los 80.132 km).\nMantenimiento: distribución cambiada a los 60.000 km, bujías nuevas y 4 Pirelli Scorpion con muy pocos km.\nEquipamiento: motor Ecotec 1.8 de 141 CV, caja manual, pantalla táctil con cámara de retroceso, computadora de abordo, climatizador automático, llantas de aleación negras, limpialuneta y alerón trasero.\nPapeles al día, VTV, listo para transferir. Podés traer tu mecánico para revisarlo.\nTengo informe de inspección que corrobora su estado. Precio negociable.",
    ojo: "Mecánicamente al día. Solo le quedan dos detalles de chapa y pintura, en el guardabarros delantero izquierdo y en la zona trasera derecha, ya contemplados en el precio.",
    entrega: "Se ve y se entrega en Boedo",
    fotos: Array.from({length: 17}, (_, i) => ({ src: `fotos/auto-${i+1}.jpg` }))
  },
  {
    id: "mueble-tv", nombre: "Mueble de TV completo, 3 módulos",
    art: "el", wa: "mueble de TV de 3 módulos", cat: "Muebles",
    precio: 300000, estado: "Disponible",
    desc: "Enchapado en madera color wengue con frentes blancos laqueados. Se vende todo junto:\n• Mueble bajo: 3 cajones, 4 espacios y pasacables.\n• Panel de pared con estante, con hueco para el soporte de la tele.\n• Torre con puerta y 2 estantes adentro.\nUsado y muy bien cuidado.",
    ojo: "Algunas saltaduras chicas en los cantos y rayas finas (se ven en las fotos). No incluye CDs, tele ni soporte. Desmontaje y flete a cargo del comprador.",
    medidas: "Mueble bajo 182 × 54 × 61 alto cm · Panel 180 × 110 alto cm (estante de 25,5 cm de prof.) · Torre 30 × 33 × 100 alto cm",
    entrega: "Retiro en Boedo – desmontaje y flete a cargo del comprador",
    fotos: Array.from({length: 9}, (_, i) => ({ src: `fotos/mueble-tv-${i+1}.jpg` }))
  },
  {
    id: "espejo-vintage", nombre: "Espejo de pie vintage, marco de madera blanca",
    art: "el", wa: "espejo vintage de madera blanca", cat: "Deco y luz",
    precio: 65000, estado: "Disponible",
    desc: "Tipo escalera, se apoya en la pared. Pintura gastada estilo campo.",
    ojo: "Marcas de uso en el marco (se ven en las fotos). El vidrio tiene una sola rayita muy chiquita.",
    medidas: "180 alto × 53 ancho × 5 prof. cm · Espejo de 120 cm de alto",
    fotos: Array.from({length: 7}, (_, i) => ({ src: `fotos/espejo-vintage-${i+1}.jpg` }))
  },
  {
    id: "mesa", nombre: "Mesa de comedor extensible de vidrio templado",
    art: "la", wa: "mesa extensible de vidrio", cat: "Muebles",
    precio: 400000, estado: "Disponible",
    desc: "Vidrio templado y patas cromadas. Extensible: las dos alas giran desde abajo y suman lugar para 2 personas más.",
    ojo: "El sistema de extensión no funciona del todo bien: al poner las alas al nivel de la mesa no traban bien y no quedan del todo fijas, así que hay que arreglarlo. Usada, con marcas leves en el cromado de las patas. No incluye sillas.",
    medidas: "Cerrada 130 × 85 cm · Abierta 180 × 85 cm · 80 cm de alto",
    entrega: "Retiro en Boedo – flete a cargo del comprador",
    fotos: Array.from({length: 8}, (_, i) => ({ src: `fotos/mesa-${i+1}.jpg` }))
  },
  {
    id: "escritorio", nombre: "Escritorio antiguo tipo cilindro + silla de esterilla",
    art: "el", wa: "escritorio antiguo con silla", cat: "Muebles",
    precio: 380000, estado: "Vendido",
    desc: "Escritorio de madera tipo cilindro (roll-top) con 9 cajoncitos, cajón con llave, tiradores metálicos y estante abajo. Va en combo con la silla de madera curvada estilo Thonet, respaldo con balaustres torneados y asiento de esterilla.",
    ojo: "Mueble antiguo: tiene las marcas de uso propias de los años.",
    medidas: "Escritorio 91 ancho × 61 prof. × 105 alto cm · Silla 68 cm de alto",
    fotos: [1,2,3,4,5,6,7,8].map(n => ({ src: `fotos/escritorio-${n}.jpg` }))
  },
  {
    id: "rack", nombre: "Rack bajo estilo nórdico",
    art: "el", wa: "rack nórdico", cat: "Muebles",
    precio: 55000, estado: "Vendido",
    desc: "Melamina símil madera gris blanqueada, dos huecos grandes a los costados y módulo central con estante. Patas cónicas. Ideal para TV o equipo de música.",
    medidas: "140 largo × 35 prof. × 55 alto cm",
    fotos: [1,2,3,4,5].map(n => ({ src: `fotos/rack-${n}.jpg` }))
  },
  {
    id: "audio", nombre: "Centro musical vintage Benytone + parlantes + vinilos",
    art: "el", wa: "centro musical Benytone con parlantes y vinilos", cat: "Tecno y audio",
    precio: 110000, estado: "Reservado",
    desc: "Benytone M5132S: radio SW/MW/FM, bandeja giradiscos 33/45 con tapa acrílica, cassettera y entradas de micrófono y auriculares. Funciona. Van juntos los dos parlantes de 2 vías y los vinilos (Julio Iglesias, Franck Pourcel, bouzoukis y más).",
    ojo: "Un parlante tiene el woofer roto y el otro la rejilla rota.",
    medidas: "Consola 52 × 36 × 15 cm · Parlantes 30 ancho × 20 prof. × 52 alto cm c/u",
    fotos: [
      { src: "fotos/audio-1.jpg", nota: "El set completo (el rack se vende aparte)" },
      ...[2,3,4,5,6,7,8].map(n => ({ src: `fotos/audio-${n}.jpg` }))
    ]
  },
  {
    id: "espejo-arco", nombre: "Espejo de pie con forma de arco",
    art: "el", wa: "espejo de pie de arco", cat: "Deco y luz",
    precio: 90000, estado: "Vendido",
    desc: "Espejo grande de cuerpo entero, marco metálico fino negro. Se apoya en la pared.",
    ojo: "Leves marcas de uso en el marco.",
    medidas: "90 ancho × 180 alto cm",
    fotos: [1,2].map(n => ({ src: `fotos/espejo-arco-${n}.jpg` }))
  },
  {
    id: "perchero", nombre: "Perchero escalera de madera maciza",
    art: "el", wa: "perchero escalera", cat: "Muebles",
    precio: 30000, estado: "Reservado",
    desc: "Madera maciza tono miel, se apoya en la pared. Tres largueros y travesaños con 8 perchas de tarugo.",
    medidas: "40 ancho × 180 alto cm",
    fotos: [1,2].map(n => ({ src: `fotos/perchero-${n}.jpg` }))
  },
  {
    id: "lampara", nombre: "Lámpara de pie con 2 pantallas",
    art: "la", wa: "lámpara de pie", cat: "Deco y luz",
    precio: 45000, estado: "Reservado",
    desc: "Negra mate, dos pantallas orientables con articulación cromada, base redonda pesada e interruptor de pie. Incluye las lamparitas globo de filamento vintage.",
    medidas: "155 cm de alto",
    fotos: [1,2,3,4,5,6,7].map(n => ({ src: `fotos/lampara-${n}.jpg` }))
  },
  {
    id: "bici", nombre: "Bicicleta MTB Raleigh Mojave 4.5 rodado 26",
    art: "la", wa: "bici Raleigh Mojave", cat: "Varios",
    precio: 230000, estado: "Reservado",
    desc: "Cuadro de aluminio, horquilla Suntour XCT, cambios Shimano 3×8 (24 velocidades), frenos V-brake y asiento de gel. Incluye luces delantera y trasera y candado de cable.",
    ojo: "Uso visible: calcos gastadas y algo de suciedad.",
    medidas: "Rodado 26 (cubiertas 26 × 1.95)",
    fotos: [1,2,3,4,5,6].map(n => ({ src: `fotos/bici-${n}.jpg` }))
  },
  {
    id: "taladro", nombre: "Taladro atornillador inalámbrico Logus 12V",
    art: "el", wa: "taladro Logus", cat: "Varios",
    precio: 28000, estado: "Vendido",
    desc: "Batería de litio, embrague de 18 posiciones, mandril sin llave y luz LED. En valija rígida con 6 mechas (2 a 6 mm), 6 puntas, porta puntas, batería y cargador.",
    fotos: [1,2,3,4].map(n => ({ src: `fotos/taladro-${n}.jpg` }))
  },
  {
    id: "echo", nombre: "Amazon Echo Dot 3ª generación",
    art: "el", wa: "Echo Dot", cat: "Tecno y audio",
    precio: 25000, estado: "Reservado",
    desc: "Parlante inteligente con Alexa, gris oscuro. Incluye fuente. Se entrega restablecido de fábrica.",
    ojo: "Rayones leves arriba.",
    fotos: [1,2].map(n => ({ src: `fotos/echo-${n}.jpg` }))
  },
  {
    id: "espejo-redondo", nombre: "Espejo redondo de pared",
    art: "el", wa: "espejo redondo", cat: "Deco y luz",
    precio: 18000, estado: "Disponible",
    desc: "Marco metálico fino negro. Combina con el espejo de arco.",
    medidas: "59 cm de diámetro",
    fotos: [1,2,3].map(n => ({ src: `fotos/espejo-redondo-${n}.jpg` }))
  },
  {
    id: "impresora", nombre: "Impresora multifunción HP DeskJet 2135",
    art: "la", wa: "impresora HP", cat: "Tecno y audio",
    precio: 15000, estado: "Disponible",
    desc: "Imprime, escanea y copia. Conexión USB (no tiene WiFi). Usa cartuchos HP 664.",
    ojo: "Se vende como está: sin cables, cartuchos sin tinta y sin probar. Tiene manchas en la carcasa.",
    fotos: [1,2,3,4].map(n => ({ src: `fotos/impresora-${n}.jpg` }))
  },
  {
    id: "alacena", nombre: "Alacena alta blanca con portacopas",
    art: "la", wa: "alacena blanca", cat: "Muebles",
    precio: 70000, estado: "Vendido",
    desc: "Madera pintada blanca. Dos estantes abiertos, 4 soportes para copas colgantes y abajo un compartimento con puerta y estante interno.",
    ojo: "Desgaste leve en bordes y en el canto de la puerta. La vajilla no está incluida.",
    medidas: "60 ancho × 35 prof. × 180 alto cm",
    fotos: [
      { src: "fotos/alacena-1.jpg" },
      { src: "fotos/alacena-2.jpg", nota: "Así queda llena (vajilla no incluida)" },
      ...[3,4,5,6,7].map(n => ({ src: `fotos/alacena-${n}.jpg` }))
    ]
  },
  {
    id: "nespresso", nombre: "Cafetera Nespresso Essenza Mini + Aeroccino de regalo",
    art: "la", wa: "cafetera Nespresso con Aeroccino", cat: "Varios",
    precio: 85000, estado: "Disponible",
    desc: "Essenza Mini negra para cápsulas Original. Funciona perfecto. De regalo va el espumador Aeroccino 3.",
    ojo: "Marcas de uso y rayones. Al Aeroccino le falta el batidor magnético (el repuesto se consigue aparte).",
    fotos: [1,2,3,4,5,6,7].map(n => ({ src: `fotos/nespresso-${n}.jpg` }))
  },
  {
    id: "proyector", nombre: "Proyector portátil Magcubic HY300",
    art: "el", wa: "proyector Magcubic", cat: "Tecno y audio",
    precio: 55000, estado: "Disponible",
    desc: "Proyector compacto blanco con base giratoria de 180°, control remoto y entradas HDMI, USB y auriculares. Funciona perfecto.",
    ojo: "No incluye el cable de alimentación: usa un cable “tipo 8” (C7) estándar, fácil de conseguir.",
    fotos: [1,2,3].map(n => ({ src: `fotos/proyector-${n}.jpg` }))
  }
];
