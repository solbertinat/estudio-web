/* TRABAJOS DE LA HOME. Para sumar uno: preparar la foto y copiar un bloque.
     python herramientas/preparar_fotos.py nombre-del-trabajo "foto o carpeta"
   foto:  [archivo en img/trabajos, ancho, alto]. Nunca se recorta: el alto sale solo.
   compu: [x, y, ancho] sobre una hoja de 1280 de ancho.
   celu:  [x, y, ancho] sobre una hoja de 390 de ancho.
   El alto total del collage está en index.html (--alto).
   texto: descripción del portfolio, guardada para la mini-revista. */
(function () {
  var INTEGRAL = "Dirección creativa, fotografía y estilismo", FOTO = "Fotografía";
  window.TRABAJOS = [
    { nombre: "Blockette", rol: INTEGRAL, foto: ["blockette.jpg", 1000, 1500], compu: [323.2, 36, 146.0], celu: [176.0, 212, 81.3],
      texto: "Desarrollado en el marco de Producción de Moda III, este proyecto parte del análisis de la tendencia blockette, que fusiona códigos ultra femeninos con elementos deportivos. La propuesta explora la tensión entre fragilidad y competencia, combinando siluetas suaves y texturas delicadas con la rudeza del espacio deportivo, construyendo una narrativa donde ambos universos conviven en jerarquía." },
    { nombre: "Alice in Fashionland", rol: INTEGRAL, foto: ["alice.jpg", 997, 1500], compu: [508.5, 262, 145.6], celu: [308.9, 404, 81.1],
      texto: "Este proyecto fue desarrollado para la materia Producción de Modas II, donde el objetivo fue planificar un desfile en conjunto para dos marcas. En mi caso elegí la primer colección de Gucci por Sabato di Sarno (fall/winter 23-24), y la colección de Desigual invierno 23-24. Para ello, elegí una temática que me ayudó a balancear la sensualidad de Gucci y el estilo vibrante de Desigual, que fue \"La hora del té\", referenciando a la película Alicia en el País de las Maravillas. La producción fue realizada a modo de promoción del desfile, con looks armados inspirados en el estilo de las respectivas marcas y con referencias a la temática." },
    { nombre: "RM1", rol: INTEGRAL, foto: ["rm1.jpg", 1500, 1000], compu: [951.5, 36, 328.5], celu: [207.0, 20, 183.0],
      texto: "Producción realizada para el lanzamiento de la marca Rivela Miqueta. El objetivo de los looks y las fotos fue transmitir la esencia de la marca para poder lanzarse en el mercado, representando su identidad vintage pero moderna y de rebeldía, para que potenciales consumidores puedan acceder a ella." },
    { nombre: "Unspoken Language", rol: FOTO, foto: ["maga.jpg", 1053, 1500], compu: [1126.3, 262, 153.7], celu: [304.4, 212, 85.6],
      texto: "Fotografía en estudio para estudiante de moda. La propuesta requería fotografías con barrido, y alta saturación y protagonismo del color rojo." },
    { nombre: "Mini RM", rol: INTEGRAL, foto: ["mini-rm.jpg", 1000, 1500], compu: [461.0, 488, 146.0], celu: [0, 596, 81.3], texto: "[a definir]" },
    { nombre: "Bosco", rol: INTEGRAL, foto: ["bosco.jpg", 1000, 1500], compu: [1134.0, 488, 146.0], celu: [0, 292.0, 81.3],
      texto: "Para esta producción tomé inspiración en el tríptico \"El Jardín de las Delicias\", de El Bosco. El concepto que desarrollé para trabajarlo fue la idea del \"fruto prohibido\". También se tomó como referencia la paleta de color y algunas de las formas presentes en el cuadro, que fueron aplicadas a la indumentaria, en conjunto con la tendencia de silueta balloon. También se realizó un fashion film basado en el mismo concepto. Dicho video fue realizado por la filmmaker Juana Palazzi." },
    { nombre: "Harry’s House", rol: INTEGRAL, foto: ["harry.jpg", 1000, 1500], compu: [0, 149, 146.0], celu: [0, 84, 81.3],
      texto: "Desarrollado en el marco de Producción de Modas IV, este proyecto se adentra en el álbum Harry's House, del artista Harry Styles. La propuesta busca representar la estética del cantante en conjunto con la tendencia Portuguese Style, y fue pensada para publicar en la revista Vogue Portugal. Se utilizaron llaves para intervenir las prendas, aludiendo a la idea de hogar." },
    { nombre: "RM1", rol: INTEGRAL, foto: ["rm1-b.jpg", 1500, 1178], compu: [0, 488, 278.9], celu: [0, 468, 155.3] },
    { nombre: "Sofoco", rol: FOTO, foto: ["sofoco.jpg", 1071, 1500], compu: [965.0, 488, 156.4], celu: [302.9, 596, 87.1], texto: "[a definir]" }
  ];
})();
