const defaultConfig = {
  site_title: "Concertcodviajes",
  hero_title: "Vive la Música Sin Preocupaciones",
  hero_subtitle:
    "Paquetes de viaje redondo que incluyen transporte, hospedaje y entradas. Tú solo disfruta del show.",
  cta_button_text: "Ver Viajes Disponibles",
  primary_color: "#ec4899",
  secondary_color: "#a855f7",
  background_color: "#0f0f23",
  text_color: "#ffffff",
  accent_color: "#22d3ee",
};

const codviajes = [
 
 

  {
    id: 1006,
    artist: "SUHO",
    tour: "Tour 2026",
    city: "La Maraka, CDMX",
    dates: ["22 de Diciembre, 2026"],
    schedules: ["11:30 AM - Parque Juárez", "10:50 AM - Plaza La Noria"],
    image: "./images/SUHO.jpg",
    price: 699,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 2,
  },
  {
    id: 1,
    artist: "First Khaotung",
    tour: "Fanmeeting 2027",
    city: "Teatro Metropolitan, CDMX",
    dates: ["08 de Enero, 2027"],
    schedules: ["11:30 AM - Parque Juárez", "10:50 AM - Plaza La Noria"],
    image: "./images/FIRST.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 2,
  },
  {
    id: 2,
    artist: "Hayley Williams",
    tour: "Tour 2026",
    city: "Auditorio Nacional, CDMX",
    dates: ["13 de Enero, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Hayley2.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 13,
  },
   {
    id: 200,
    artist: "Too Hot Show",
    tour: "Tour 2026",
    city: "Teatro Garibaldil, CDMX",
    dates: ["14 de Enero, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/TooHot.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 17,
  },
  {
    id: 3,
    artist: "Rebecca Armstrong",
    tour: "Tour 2027",
    city: "Auditorio BB, CDMX",
    dates: ["15 de Enero, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria", "11:30 PM - Parque Juárez", "10:50 AM - Plaza La Noria"],
    image: "./images/Rebecca.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 16,
  },
   {
    id: 61,
    artist: "Omar Courtz",
    tour: "Tour 2027",
    city: "Palacio de los Deportes, CDMX",
    dates: ["15 de Enero, 2027", "16 de Enero, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria", "11:30 PM - Parque Juárez", "10:50 AM - Plaza La Noria"],
    image: "./images/Omar.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 16,
  },
  {
    id: 4,
    artist: "NSQK",
    tour: "Tour 2027",
    city: "Estadio GNP Seguros, CDMX",
    dates: ["23 de Enero, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria", "11:30 PM - Parque Juárez", "10:50 AM - Plaza La Noria"],
    image: "./images/NSQK.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 15,
  },
  {
    id: 5,
    artist: "Sombr",
    tour: "Tour 2026",
    city: "Pepsi Center WTC, CDMX",
    dates: ["29 de Enero, 2026", "30 de Enero, 2026"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Sombr.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 17,
  },
  {
    id: 6,
    artist: "Fuerza Regida",
    tour: "Tour 2026",
    city: "Palacio de los Deportes, CDMX",
    dates: ["31 de Enero, 2027", "1 de Febrero, 2027", "2 de Febrero, 2027", "3 de Febrero, 2027", "4 de Febrero, 2027", "5 de Febrero, 2027","6 de Febrero, 2027","7 de Febrero, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Fuerza.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
  
  {
    id: 7,
    artist: "The Warning",
    tour: "Tour 2026",
    city: "Estadio GNP Seguros, CDMX",
    dates: ["05 de Febrero, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Warning.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },

  {
    id: 8,
    artist: "Carlos Sadnes",
    tour: "Tour 2026",
    city: "Auditorio Nacional, CDMX",
    dates: ["05 de febrero, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Carlos.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
 {
    id: 9,
    artist: "My Hero Academy",
    tour: "Tour 2026",
    city: "Pepsi Center, CDMX",
    dates: ["06 de febrero, 2027", "07 de febrero, 2027"],
    schedules: ["1:00 PM - Parque Juárez", "12:20 PM - Plaza La Noria"],
    image: "./images/Myheroacademy.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 16,
  },
 {
    id: 10,
    artist: "D´espairsray",
    tour: "Tour 2026",
    city: "La Maraka, CDMX",
    dates: [ "07 de febrero, 2027"],
    schedules: ["1:00 PM - Parque Juárez", "12:20 PM - Plaza La Noria"],
    image: "./images/Despair.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 16,
  },
{
    id: 10,
    artist: "Kenshi Yonezu",
    tour: "Tour 2026",
    city: "Palacio de los Deportes, CDMX",
    dates: [ "09 de febrero, 2027"],
    schedules: [, "9:30 aM - Parque Juárez", "8:50 AM - Plaza La Noria", "1:00 PM - Parque Juárez", "12:20 PM - Plaza La Noria"],
    image: "./images/Kenshi.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 16,
  },
   {
    id: 51,
    artist: "Miranda + Lali",
    tour: "Tour 2026",
    city: "Auditorio Nacional, CDMX",
    dates: ["10 de Febrero, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/BOM.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 18,
  },
   {
    id: 52,
    artist: "Kamijo",
    tour: "Tour 2026",
    city: "Foro Puebla, CDMX",
    dates: ["14 de Febrero, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Kamijo.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 16,
  },
  {
    id: 11,
    artist: "Hillary Duff",
    tour: "Tour 2026",
    city: "Palacio de los Deportes, CDMX",
    dates: ["13 de Febrero, 2026", "14 de Febrero, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Hillary.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
   {
    id: 12,
    artist: "PITBULL",
    tour: "Tour 2026",
    city: "Palacio de los Deportes, CDMX",
    dates: [ "17 de Febrero, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Pitbull.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },

  {
    id: 62,
    artist: "Jung Hae",
    tour: "Fanmeeting 2027",
    city: "Auditorio BB, CDMX",
    dates: ["15 de Enero, 2027"],
    schedules: ["11:30 AM - Parque Juárez", "10:50 AM - Plaza La Noria"],
    image: "./images/Jung.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 16,
  },
   {
    id: 13,
    artist: "EDC",
    tour: "2027",
    city: "Autodromo Hermanos Rodriguez, CDMX",
    dates: ["19 de Febrero, 2027", "20 de Febrero, 2027", "21 de Febrero, 2027"],
    schedules: ["10:00 AM - Parque Juárez", "9:20 AM - Plaza La Noria"],
    image: "./images/EDC.jpg",
    price: 695,
    originalPrice: 725,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
  {
    id: 14,
    artist: "U2",
    tour: "2027",
    city: "Estadio GNP Seguros, CDMX",
    dates: ["23 de Febrero, 2027", "26 de Febrero, 2027", "28 de Febrero, 2027"],
    schedules: ["11:30 AM - Parque Juárez", "10:50 AM - Plaza La Noria", "2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/U2.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
 {
    id: 15,
    artist: "Westlife",
    tour: "Tour 2026",
    city: "ARENA CDMX, CDMX",
    dates: [ "27 de Febrero, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Westlife.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
{
    id: 16,
    artist: "Motionless In White",
    tour: "Tour 2026",
    city: "Vélodromo Olímpico, CDMX",
    dates: [ "26 de Febrero, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Motion.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
   {
    id: 53,
    artist: "Cornelio Vega",
    tour: "Tour 2026",
    city: "ARENA CDMX, CDMX",
    dates: ["26 de Febrero, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Cornelio.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
{
    id: 17,
    artist: "Tame Impala",
    tour: "Tour 2026",
    city: "Palacio de los Deportes, CDMX",
    dates: [ "28 de Febrero, 2027", "1 de Marzo, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/TameImpala.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
{
    id: 17,
    artist: "Love the 90s",
    tour: "Tour 2026",
    city: "Estadio Fray Nano, CDMX",
    dates: ["05 de Marzo, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/90S.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
{
    id: 18,
    artist: "Interpol",
    tour: "Tour 2026",
    city: "Estadio Ciudad de los Deportes, CDMX",
    dates: ["06 de Marzo, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Interpol.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
{
    id: 19,
    artist: "Babymonster",
    tour: "Tour 2026",
    city: "Palacio de los Deportes, CDMX",
    dates: ["11 de Marzo, 2027"],
    schedules: ["10:00 AM - Parque Juárez", "9:20 AM - Plaza La Noria", "1:00 PM - Parque Juárez", "12:20 PM - Plaza La Noria"],
    image: "./images/Babymonster.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
{
    id: 20,
    artist: "Kanye West",
    tour: "Tour 2026",
    city: "Estadio Banorte, CDMX",
    dates: ["19 de Marzo, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Ye.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },


  {
    id: 21,
    artist: "Jungle",
    tour: "Tour 2026",
    city: "Palacio de los Deportes, CDMX",
    dates: ["19 de Marzo, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Jungle.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
   {
    id: 22,
    artist: "Fontaines",
    tour: "Tour 2026",
    city: "Pepsi Center WTC, CDMX",
    dates: ["24 de Marzo, 2027","25 de Marzo, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Fontaines.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
     {
    id: 55,
    artist: "JOJI",
    tour: "Tour 2026",
    city: "Palacio de los Deportes, CDMX",
    dates: ["25 de Marzo, 2027","26 de Marzo, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/JOJI.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
   {
    id: 62,
    artist: "Lauren Jauregui",
    tour: "Tour 2027",
    city: "La Maraka, CDMX",
    dates: ["15 de Enero, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Lauren.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 16,
  },
  {
    id: 23,
    artist: "Louis Tomlinson",
    tour: "Tour 2026",
    city: "Estadio GNP Seguros, CDMX",
    dates: ["10 de Abril, 2027"],
    schedules: ["11:30 AM - Parque Juárez", "10:50 AM - Plaza La Noria", "2:00 PM - Parque Juárez",  "1:20 PM - Plaza La Noria"],
    image: "./images/Louis.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
  {
    id: 201,
    artist: "Yasuharu Takanashi",
    tour: "from Naruto Shippuden",
    city: "Teatro Metropolitan, CDMX",
    dates: ["13 de Abril, 2027"],
    schedules: [ "2:00 PM - Parque Juárez",  "1:20 PM - Plaza La Noria"],
    image: "./images/Naruto.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 18,
  },
  {
    id: 24,
    artist: "Backstreet Boys",
    tour: "Tour 2026",
    city: "Estadio GNP Seguros, CDMX",
    dates: ["17 de Abril, 2027", "18 de Abril, 2027", "20 de Abril, 2027", "21 de Abril, 2027","23 de Abril, 2027", "24 de Abril, 2027", "25 de Abril, 2027,  "],
    schedules: ["11:30 AM - Parque Juárez", "10:50 AM - Plaza La Noria", "2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/BSB.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
  {
    id: 25,
    artist: "Deep Purple",
    tour: "Tour 2026",
    city: "Estadio Fray Nano, CDMX",
    dates: ["24 de Abril, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/DeepPurple.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
   {
    id: 26,
    artist: "CD9",
    tour: "Tour 2026",
    city: "ARENA CDMX, CDMX",
    dates: ["24 de Abril, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/CD9.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
  {
    id: 27,
    artist: "Til Lindermann",
    tour: "Tour 2026",
    city: "Pepsi Center WTC, CDMX",
    dates: ["30 de Abril, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Linder.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
  {
    id: 28,
    artist: "Santos Bravos",
    tour: "Tour 2026",
    city: "Auditorio Nacional, CDMX",
    dates: ["05 de Mayo, 2027"],
    schedules: ["11:30 AM - Parque Juárez",  "10:50 AM - Plaza La Noria"],
    image: "./images/STBV.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
{
    id: 28,
    artist: "Niall Horan",
    tour: "Tour 2026",
    city: "Palacio de los Deportes, CDMX",
    dates: ["07 de Mayo, 2027", "08 de Mayo, 2027"],
    schedules: ["11:30 AM - Parque Juárez", "2:00 PM - Parque Juárez", "10:50 AM - Plaza La Noria", "1:20 PM - Plaza La Noria"],
    image: "./images/Niall.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },

{
    id: 29,
    artist: "Centimillimental",
    tour: "Tour 2026",
    city: "Circo Volador, CDMX",
    dates: ["07 de Mayo, 2027"],
    schedules: ["11:30 AM - Parque Juárez","10:50 AM - Plaza La Noria"],
    image: "./images/Centimillimental.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
  {
    id: 30,
    artist: "Nickelback",
    tour: "Tour 2026",
    city: "ARENA CDMX, CDMX",
    dates: ["07 de Mayo, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Linder.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
  {
    id: 31,
    artist: "David Guetta",
    tour: "Tour 2026",
    city: "Palacio de los Deportes, CDMX",
    dates: ["08 de Mayo, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Guetta.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
   {
    id: 32,
    artist: "TXT",
    tour: "Tour 2026",
    city: "Por confirmar, CDMX",
    dates: ["12 de Mayo, 2026"],
    schedules: ["POR CONFIRMAR"],
    image: "./images/TXT.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
   {
    id: 33,
    artist: "Kenia Os",
    tour: "Karma Tour 2027",
    city: "Estadio GNP Seguros, CDMX",
    dates: ["28 de Mayo, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/KeniaOs.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
  {
    id: 34,
    artist: "Mato a un policia motorizado",
    tour: "Tour 2027",
    city: "Auditorio Nacional, CDMX",
    dates: ["14 de Mayo, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Motorizado.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
   {
    id: 35,
    artist: "Paulo Londra",
    tour: "Tour 2027",
    city: "Estadio GNP Seguros, CDMX",
    dates: ["15 de Mayo, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Paulo.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
  {
    id: 36,
    artist: "José Madero",
    tour: "Tour 2027",
    city: "ARENA CDMX, CDMX",
    dates: ["21 de Mayo, 2027", "22 de Mayo, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/JoseMadero.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
  {
    id: 36,
    artist: "FERXXO",
    tour: "Tour 2027",
    city: "Palacio de los Deportes, CDMX",
    dates: ["21 de Mayo, 2027", "22 de Mayo, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Ferxxo.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
   {
    id: 36,
    artist: "Mon Laferte",
    tour: "Tour 2027",
    city: "Estadio GNP Seguros, CDMX",
    dates: ["22 de Mayo, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Monlaferte.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
   {
    id: 37,
    artist: "Lasso",
    tour: "Tour 2027",
    city: "Pepsi Center WTC, CDMX",
    dates: ["05 de Junio, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Lasso.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
  {
    id: 56,
    artist: "Luis Miguel",
    tour: "Tour 2026",
    city: "Estadio GNP Seguros, CDMX",
    dates: ["03 de Junio, 2027","05 de Junio, 2027","06 de Junio, 2027", ,"09 de Junio, 2027", ,"11 de Junio, 2027", ,"12 de Junio, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/LuisMiguel.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
  {
    id: 38,
    artist: "La Oreja de Van Gogh",
    tour: "Tour 2027",
    city: "Palacio de los Deportes, CDMX",
    dates: ["08 de Julio, 2027", "09 de Julio, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/LODV.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },

  {
    id: 39,
    artist: "Scorpions",
    tour: "Tour 2026",
    city: "Palacio de los Deportes, CDMX",
    dates: ["30 de Agosto, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Scorpions.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
{
    id: 40,
    artist: "Rels B",
    tour: "Tour 2026",
    city: "Palacio de los Deportes, CDMX",
    dates: ["07 de Septiembre, 2027", "08 de Septiembre, 2027", "10 de Septiembre, 2027", "11 de Septiembre, 2027", "12 de Septiembre, 2027", "14 de Septiembre, 2027", "12  de Octubre, 2027", "14 de Octubre, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Relsb.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
  {
    id: 58,
    artist: "CAZZU",
    tour: "Tour 2026",
    city: "Palacio de los Deportes, CDMX",
    dates: ["07 de Septiembre, 2027", "08 de Septiembre, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/CAZZU.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
{
    id: 57,
    artist: "GACKT",
    tour: "Tour 2027",
    city: "Circo Volador, CDMX",
    dates: ["11 de Septiembre, 2027"],
    schedules: ["11:30 AM - Parque Juárez", "10:50 AM - Plaza La Noria"],
    image: "./images/Gackt.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 17,
  },
  {
    id: 41,
    artist: "Eros Ramazzotti",
    tour: "Tour 2026",
    city: "Palacio de los Deportes, CDMX",
    dates: ["23 de Octubre, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/Eros.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },
 {
    id: 42,
    artist: "Don Omar",
    tour: "Tour 2026",
    city: "Estadio Ciudad de los Deportes, CDMX",
    dates: ["12 de Noviembre, 2027", "14 de Noviembre, 2027"],
    schedules: ["2:00 PM - Parque Juárez", "1:20 PM - Plaza La Noria"],
    image: "./images/DonOmar.jpg",
    price: 665,
    originalPrice: 699,
    includes: [
      "Viaje redondo",
      "Bebida y Snack",
      "Coordinador de viaje",
      "Seguro de viaje",
      "Gafete Conmemorativo",
    ],
    spots: 20,
  },


  
];

let cart = [];

function rendercodviajes() {
  const container = document.getElementById("codviajes-container");
  container.innerHTML = codviajes
    .map(
      (codviaje, index) => `
        <div class="group bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-pink-500/50 transition-all duration-300 card-glow slide-up" style="animation-delay: ${
          index * 0.1
        }s">
<div class="aspect-square bg-gradient-to-br from-purple-600/30 to-pink-600/30 flex items-center justify-center relative overflow-hidden">
${
  codviaje.image.includes("/")
    ? `<img 
         src="${codviaje.image}" 
         alt="${codviaje.artist}" 
         class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
       />`
    : `<span class="text-7xl float-animation">${codviaje.image}</span>`
}          <div class="absolute top-12 right-3 px-3 py-1 rounded-full text-xs font-semibold ${
        codviaje.spots < 7 ? "bg-red-500" : "bg-green-500"
      }">
  ${codviaje.spots < 7 ? "🔥 Poca disponibilidad" : "✅ Alta disponibilidad"}
</div>
            ${
              codviaje.originalPrice > codviaje.price
                ? `
              <div class="absolute top-3 left-3 px-3 py-1 bg-green-500 rounded-full text-xs font-semibold">
                -${Math.round(
                  (1 - codviaje.price / codviaje.originalPrice) * 100,
                )}%
              </div>
            `
                : ""
            }
          </div>
          <div class="p-5">
            <div class="flex items-start justify-between mb-2">
              <div>
              
                <h3 class="text-xl font-bold">${codviaje.artist}</h3>
                <p class="text-purple-400 text-sm">${codviaje.tour}</p>
                
              </div>
            </div>
            <div class="flex items-center gap-2 text-gray-400 text-sm mb-3">
              <span>📍 ${codviaje.city}</span>
              <span>•</span>
              <span>📅 ${codviaje.dates}</span>
            </div>
            <div class="flex items-end justify-between">
              <div>
                ${
                  codviaje.originalPrice > codviaje.price
                    ? `
                  <span class="text-gray-500 line-through text-sm">$${codviaje.originalPrice.toLocaleString()}</span>
                `
                    : ""
                }
                <p class="text-2xl font-bold text-pink-400">$${codviaje.price.toLocaleString()}<span class="text-sm text-gray-400 font-normal"> MXN</span></p>
              </div>
              <button onclick="openModal(${
                codviaje.id
              })" class="px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full text-sm font-semibold hover:scale-105 transition-transform">
                Ver Detalles
              </button>
            </div>
          </div>
        </div>
      `,
    )
    .join("");
}

function openModal(codviajeId) {
  const codviaje = codviajes.find((t) => t.id === codviajeId);
  if (!codviaje) return;

  const modalContent = document.getElementById("modal-content");
  modalContent.innerHTML = `
        <div class="text-center mb-6">
${
  codviaje.image.includes("/")
    ? `<img 
         src="${codviaje.image}" 
         alt="${codviaje.artist}" 
         class="w-40 h-40 mx-auto mb-4 object-cover rounded-xl"
       />`
    : `<span class="text-6xl mb-4 block">${codviaje.image}</span>`
}
          <h3 class="text-2xl font-bold">${codviaje.artist}</h3>
          <p class="text-purple-400">${codviaje.tour}</p>
        </div>
        
        <div class="space-y-4 mb-6">
          <div class="flex justify-between items-center py-3 border-b border-white/10">
            <span class="text-gray-400">📍 Destino</span>
            <span class="font-semibold">${codviaje.city}</span>
          </div>
          <div class="flex justify-between items-center py-3 border-b border-white/10">
            <span class="text-gray-400">📅 Fecha</span>
            <span class="font-semibold">${codviaje.dates}</span>
          </div>
          <div class="flex justify-between items-center py-3 border-b border-white/10">
            <span class="text-gray-400">👥 Lugares disponibles</span>
            <span class="font-semibold text-pink-400">${codviaje.spots}</span>
          </div>
        </div>

        <div class="bg-white/5 rounded-xl p-4 mb-6">
          <h4 class="font-semibold mb-3">El paquete incluye:</h4>
          <ul class="space-y-2">
            ${codviaje.includes
              .map(
                (item) => `
              <li class="flex items-center gap-2 text-gray-300">
                <span class="text-green-400">✓</span>
                ${item}
              </li>
            `,
              )
              .join("")}
          </ul>
        </div>

        <div class="flex items-center justify-between mb-6">
          <div>
            ${
              codviaje.originalPrice > codviaje.price
                ? `
              <span class="text-gray-500 line-through">$${codviaje.originalPrice.toLocaleString()}</span>
            `
                : ""
            }
            <p class="text-3xl font-bold text-pink-400">$${codviaje.price.toLocaleString()} <span class="text-sm text-gray-400 font-normal">MXN</span></p>
            <p class="text-xs text-gray-500">Precio por persona</p>
          </div>
        </div>

        <button onclick="addToCart(${
          codviaje.id
        })" class="w-full py-4 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl font-semibold text-lg hover:scale-[1.02] transition-transform">
          🎟️ Reservar Ahora
        </button>
      `;

  document.getElementById("modal").classList.remove("hidden");
  document.getElementById("modal").classList.add("flex");
}

function closeModal() {
  document.getElementById("modal").classList.add("hidden");
  document.getElementById("modal").classList.remove("flex");
}

function addToCart(codviajeId) {
  const codviaje = codviajes.find((t) => t.id === codviajeId);
  if (!codviaje) return;

  const modalContent = document.getElementById("modal-content");
  modalContent.innerHTML = `
  <div>
  <label class="block text-sm font-medium text-gray-300 mb-2">
    Selecciona fecha
  </label>
  <select id="fecha" required
      class="w-full px-4 py-3 bg-gray-900 text-white border border-white/20 rounded-xl">

    <option value="">Selecciona fecha</option>
    ${codviaje.dates
      .map(
        (d) => `
      <option value="${d}">${d}</option>
    `,
      )
      .join("")}
  </select>
</div>

<div>
  <label class="block text-sm font-medium text-gray-300 mb-2">
    Selecciona horario
  </label>
  <select id="horario" required
      class="w-full px-4 py-3 bg-gray-900 text-white border border-white/20 rounded-xl">

    <option value="">Selecciona horario</option>
    ${codviaje.schedules
      .map(
        (h) => `
      <option value="${h}">${h}</option>
    `,
      )
      .join("")}
  </select>
</div>
      
  <div class="py-4">
          <h3 class="text-2xl font-bold mb-2">Completa tu reserva</h3>
          <p class="text-gray-400 mb-6">Información de los pasajeros</p>
          
          <form id="booking-form" class="space-y-6">
            <div>
              <label for="pasajeros" class="block text-sm font-medium text-gray-300 mb-2">¿Cuántos pasajeros son?</label>
              <select id="pasajeros" required     class="w-full px-4 py-3 bg-gray-900 text-white border border-white/20 rounded-xl focus:outline-none focus:border-pink-500 transition-colors">
                <option value="">Selecciona cantidad</option>
                ${Array.from(
                  { length: codviaje.spots },
                  (_, i) =>
                    `<option value="${i + 1}">${i + 1} ${
                      i === 0 ? "persona" : "personas"
                    }</option>`,
                ).join("")}
              </select>
              <p class="text-xs text-gray-500 mt-1">Máximo ${
                codviaje.spots
              } lugares disponibles</p>
            </div>

            <div id="passengers-container" class="space-y-4">
              <!-- Formularios de pasajeros aparecerán aquí -->
            </div>

            <div id="summary-container" class="hidden bg-pink-500/10 border border-pink-500/30 rounded-xl p-4">
              <p class="text-sm text-gray-300"><strong>Resumen:</strong></p>
              <p class="text-sm text-gray-400">${codviaje.artist} - ${
                codviaje.tour
              }</p>
              <p class="text-sm text-gray-400">${codviaje.city} • ${
                codviaje.dates
              }</p>
<p class="text-sm text-gray-400">
  📅 <span id="resumen-fecha">Selecciona fecha</span>
</p>
<p class="text-sm text-gray-400">
  ⏰ <span id="resumen-horario">Selecciona horario</span>
</p>


              <p id="total-price" class="text-lg font-bold text-pink-400 mt-2"></p>
              <p id="deposit-price" class="text-sm text-gray-400 mt-1"></p>
            </div>
            
            <button type="submit" id="submit-btn" disabled class="w-full py-4 bg-gradient-to-r from-green-500 to-green-600 rounded-xl font-semibold text-lg hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 opacity-50 cursor-not-allowed">
              <span class="text-xl">📱</span>
              Enviar por WhatsApp
            </button>
          </form>
        </div>
      `;

  // Handle passenger count change
  document.getElementById("pasajeros").addEventListener("change", function (e) {
    const count = parseInt(e.target.value);
    if (count) {
      renderPassengerForms(count, codviaje);
    }
  });

  // Add form submit handler
  document
    .getElementById("booking-form")
    .addEventListener("submit", function (e) {
      e.preventDefault();
      sendWhatsApp(codviajeId);
    });
}

function renderPassengerForms(count, codviaje) {
  const container = document.getElementById("passengers-container");
  const summaryContainer = document.getElementById("summary-container");
  const submitBtn = document.getElementById("submit-btn");

  let formsHTML = "";
  for (let i = 0; i < count; i++) {
    formsHTML += `
          <div class="bg-white/5 border border-white/20 rounded-xl p-4">
            <h4 class="font-semibold text-purple-400 mb-3">Pasajero ${
              i + 1
            }</h4>
            <div class="space-y-3">
              <div>
                <label for="nombre_${i}" class="block text-sm text-gray-300 mb-1">Nombre Completo</label>
                <input type="text" id="nombre_${i}" required class="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:border-pink-500 transition-colors text-sm" placeholder="Ej. María García López">
              </div>
              <div>
                <label for="edad_${i}" class="block text-sm text-gray-300 mb-1">Edad</label>
                <input type="number" id="edad_${i}" required min="1" max="99" class="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:border-pink-500 transition-colors text-sm" placeholder="Ej. 25">
              </div>
              <div>
                <label for="telefono_${i}" class="block text-sm text-gray-300 mb-1">Número de Teléfono</label>
                <input type="tel" id="telefono_${i}" required class="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:border-pink-500 transition-colors text-sm" placeholder="Ej. 5512345678">
              </div>
            </div>
          </div>
        `;
  }

  container.innerHTML = formsHTML;

  //
  summaryContainer.classList.remove("hidden");
  const totalPrice = codviaje.price * count;
  const depositPrice = Math.round(totalPrice * 0.3);
  document.getElementById("total-price").textContent =
    `Total: $${totalPrice.toLocaleString()} MXN`;

  // Enable submit button
  submitBtn.disabled = false;
  submitBtn.classList.remove("opacity-50", "cursor-not-allowed");
}
// es para empezar a armar el mensaje qeu enviara al chat de cod, arma los datos de la reservación, extrayendo de los componentes a text
function sendWhatsApp(codviajeId) {
  const codviaje = codviajes.find((t) => t.id === codviajeId);
  if (!codviaje) return;
  const fecha = document.getElementById("fecha").value;
  const horario = document.getElementById("horario").value;

  const pasajeros = parseInt(document.getElementById("pasajeros").value);

  let pasajerosInfo = "";
  for (let i = 0; i < pasajeros; i++) {
    const nombre = document.getElementById(`nombre_${i}`).value;
    const edad = document.getElementById(`edad_${i}`).value;
    const telefono = document.getElementById(`telefono_${i}`).value;

    pasajerosInfo += `\n👤 *Pasajero ${
      i + 1
    }:*\n   Nombre: ${nombre}\n   Edad: ${edad} años\n   Teléfono: ${telefono}\n`;
  }

  const totalPrice = codviaje.price * pasajeros;
  const depositPrice = Math.round(totalPrice * 0.3);

  const mensaje = `*RESERVA DE VIAJE A CONCIERTO*

🌸 *Información del Evento:* 🌸
🎤 Artista: ${codviaje.artist}
📆 Fecha: ${fecha}
🕐 Horario y salida: ${horario}
💰 Precio por persona: $${codviaje.price.toLocaleString()} MXN

👥 *Información de Pasajeros (${pasajeros}):*${pasajerosInfo}

💵 *Total: $${totalPrice.toLocaleString()} MXN*

¡Quisiera realizar esta reserva, ¿Me podria compartir sus métodos de pago?`;

  // aqui debe ir el númro a mandar, perooo sin el + pq marca eror
  const numeroWhatsApp = "522225485659"; // Ejemplo: 52 (México) + 2381136476

  const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(
    mensaje,
  )}`;

  // Abrir WhatsApp en nueva pestaña
  window.open(urlWhatsApp, "_blank", "noopener,noreferrer");

  // Mostrar mensaje de confirmación
  const modalContent = document.getElementById("modal-content");
  modalContent.innerHTML = `
        <div class="text-center py-8">
          <div class="w-20 h-20 mx-auto mb-6 bg-green-500/20 rounded-full flex items-center justify-center">
            <span class="text-4xl">✅</span>
          </div>
          <h3 class="text-2xl font-bold mb-2">¡Mensaje Enviado!</h3>
          <p class="text-gray-400 mb-6">Se abrirá WhatsApp con tu solicitud de reserva para <strong>${
            codviaje.artist
          }</strong> con ${pasajeros} ${
            pasajeros === 1 ? "pasajero" : "pasajeros"
          }.</p>
          
          <p class="text-sm text-gray-400 mb-6">
            Si no se abrió automáticamente, haz clic en el botón de abajo.
          </p>
          
          <button onclick="window.open('${urlWhatsApp}', '_blank', 'noopener,noreferrer')" class="w-full py-3 bg-green-500 hover:bg-green-600 rounded-xl font-semibold transition-colors mb-3 flex items-center justify-center gap-2">
            <span class="text-xl">📱</span>
            Abrir WhatsApp
          </button>
          
          <button onclick="closeModal()" class="w-full py-3 bg-white/10 border border-white/20 rounded-xl font-semibold hover:bg-white/20 transition-all">
            Cerrar
          </button>
        </div>
      `;
}

function scrollToSection(sectionId) {
  document.getElementById(sectionId).scrollIntoView({ behavior: "smooth" });
}

// Initialize Element SDK
const elementConfig = {
  defaultConfig,
  onConfigChange: async (config) => {
    const navTitle = document.getElementById("nav-title");
    const heroTitle = document.getElementById("hero-title");
    const heroSubtitle = document.getElementById("hero-subtitle");
    const ctaButton = document.getElementById("cta-button");

    if (navTitle)
      navTitle.textContent = config.site_title || defaultConfig.site_title;

    if (heroTitle) {
      const titleText = config.hero_title || defaultConfig.hero_title;
      const words = titleText.split(" ");
      const midPoint = Math.ceil(words.length / 2);
      const firstHalf = words.slice(0, midPoint).join(" ");
      const secondHalf = words.slice(midPoint).join(" ");
      heroTitle.innerHTML = `${firstHalf}<br><span class="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">${secondHalf}</span>`;
    }

    if (heroSubtitle)
      heroSubtitle.textContent =
        config.hero_subtitle || defaultConfig.hero_subtitle;
    if (ctaButton)
      ctaButton.textContent =
        config.cta_button_text || defaultConfig.cta_button_text;
  },
  mapToCapabilities: (config) => ({
    recolorables: [
      {
        get: () => config.background_color || defaultConfig.background_color,
        set: (value) =>
          window.elementSdk.setConfig({ background_color: value }),
      },
      {
        get: () => config.primary_color || defaultConfig.primary_color,
        set: (value) => window.elementSdk.setConfig({ primary_color: value }),
      },
      {
        get: () => config.secondary_color || defaultConfig.secondary_color,
        set: (value) => window.elementSdk.setConfig({ secondary_color: value }),
      },
      {
        get: () => config.text_color || defaultConfig.text_color,
        set: (value) => window.elementSdk.setConfig({ text_color: value }),
      },
      {
        get: () => config.accent_color || defaultConfig.accent_color,
        set: (value) => window.elementSdk.setConfig({ accent_color: value }),
      },
    ],
    borderables: [],
    fontEditable: {
      get: () => config.font_family || "Outfit",
      set: (value) => window.elementSdk.setConfig({ font_family: value }),
    },
    fontSizeable: {
      get: () => config.font_size || 16,
      set: (value) => window.elementSdk.setConfig({ font_size: value }),
    },
  }),
  mapToEditPanelValues: (config) =>
    new Map([
      ["site_title", config.site_title || defaultConfig.site_title],
      ["hero_title", config.hero_title || defaultConfig.hero_title],
      ["hero_subtitle", config.hero_subtitle || defaultConfig.hero_subtitle],
      [
        "cta_button_text",
        config.cta_button_text || defaultConfig.cta_button_text,
      ],
    ]),
};

if (window.elementSdk) {
  window.elementSdk.init(elementConfig);
}

// Initialize codviajes on load
rendercodviajes();

// Close modal on escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});
