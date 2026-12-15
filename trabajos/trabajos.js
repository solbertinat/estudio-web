/* TRABAJOS DE LA HOME. Para sumar uno: preparar la foto y copiar un bloque.
     python herramientas/preparar_fotos.py nombre-del-trabajo "foto o carpeta"
   foto:  [archivo en img/trabajos, ancho, alto]. Nunca se recorta: el alto sale solo.
   compu: [x, y, ancho] sobre una hoja de 1440 de ancho.
   celu:  [x, y, ancho] sobre una hoja de 390 de ancho.
   El alto total del collage está en inicio.html (--alto).
   texto: descripción del portfolio, guardada para la mini-revista. */
(function () {
  var INTEGRAL = "Dirección creativa, fotografía y estilismo", FOTO = "Fotografía";
  window.TRABAJOS = [
    { nombre: "Blockette", rol: INTEGRAL, foto: ["blockette.jpg", 1000, 1500], compu: [96, 360, 270], celu: [0, 190, 150],
      texto: "Desarrollado en el marco de Producción de Moda III, este proyecto parte del análisis de la tendencia blockette, que fusiona códigos ultra femeninos con elementos deportivos. La propuesta explora la tensión entre fragilidad y competencia, combinando siluetas suaves y texturas delicadas con la rudeza del espacio deportivo, construyendo una narrativa donde ambos universos conviven en jerarquía." },
    { nombre: "Alice in Fashionland", rol: INTEGRAL, foto: ["alice.jpg", 997, 1500], compu: [1215, 70, 175], celu: [166, 300, 92],
      texto: "Este proyecto fue desarrollado para la materia Producción de Modas II, donde el objetivo fue planificar un desfile en conjunto para dos marcas. En mi caso elegí la primer colección de Gucci por Sabato di Sarno (fall/winter 23-24), y la colección de Desigual invierno 23-24. Para ello, elegí una temática que me ayudó a balancear la sensualidad de Gucci y el estilo vibrante de Desigual, que fue \"La hora del té\", referenciando a la película Alicia en el País de las Maravillas. La producción fue realizada a modo de promoción del desfile, con looks armados inspirados en el estilo de las respectivas marcas y con referencias a la temática." },
    { nombre: "RM1", rol: INTEGRAL, foto: ["rm1.jpg", 1500, 1000], compu: [400, 40, 480], celu: [0, 0, 250],
      texto: "Producción realizada para el lanzamiento de la marca Rivela Miqueta. El objetivo de los looks y las fotos fue transmitir la esencia de la marca para poder lanzarse en el mercado, representando su identidad vintage pero moderna y de rebeldía, para que potenciales consumidores puedan acceder a ella." },
    { nombre: "Unspoken Language", rol: FOTO, foto: ["maga.jpg", 1053, 1500], compu: [940, 0, 185], celu: [272, 262, 118],
      texto: "Fotografía en estudio para estudiante de moda. La propuesta requería fotografías con barrido, y alta saturación y protagonismo del color rojo." },
    { nombre: "Mini RM", rol: INTEGRAL, foto: ["mini-rm.jpg", 1000, 1500], compu: [1090, 400, 230], celu: [265, 458, 125], texto: "[a definir]" },
    { nombre: "Bosco", rol: INTEGRAL, foto: ["bosco.jpg", 1000, 1500], compu: [930, 780, 185], celu: [30, 455, 100],
      texto: "Para esta producción tomé inspiración en el tríptico \"El Jardín de las Delicias\", de El Bosco. El concepto que desarrollé para trabajarlo fue la idea del \"fruto prohibido\". También se tomó como referencia la paleta de color y algunas de las formas presentes en el cuadro, que fueron aplicadas a la indumentaria, en conjunto con la tendencia de silueta balloon. También se realizó un fashion film basado en el mismo concepto. Dicho video fue realizado por la filmmaker Juana Palazzi." },
    { nombre: "Harry’s House", rol: INTEGRAL, foto: ["harry.jpg", 1000, 1500], compu: [56, 20, 190], celu: [282, 30, 94],
      texto: "Desarrollado en el marco de Producción de Modas IV, este proyecto se adentra en el álbum Harry's House, del artista Harry Styles. La propuesta busca representar la estética del cantante en conjunto con la tendencia Portuguese Style, y fue pensada para publicar en la revista Vogue Portugal. Se utilizaron llaves para intervenir las prendas, aludiendo a la idea de hogar." },
    { nombre: "RM1", rol: INTEGRAL, foto: ["rm1-b.jpg", 1500, 1178], compu: [450, 720, 390], celu: [0, 690, 270] },
    { nombre: "Sofoco", rol: FOTO, foto: ["sofoco.jpg", 1071, 1500], compu: [200, 810, 150], celu: [160, 452, 80], texto: "[a definir]" }
  ];
})();
