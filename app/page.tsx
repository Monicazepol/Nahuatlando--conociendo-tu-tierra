"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RotateCcw, MapPin, Mountain, Waves } from "lucide-react"
import { ColorThemeSelector } from "@/components/color-theme-selector"
import Image from 'next/image'

interface ColorTheme {
  name: string
  primary: string
  secondary: string
  background: string
  preview: {
    bg: string
    text: string
    accent: string
  }
}

const penalties = [
  "Di un trabalenguas",
  "Tira la botella y que caiga parada",
  "Cantar una canción infantil",
  "Haz fuerza de mano con otra persona, y si pierdes retroceder 3 casillas",
  "No puedes hablar durante el siguiente turno, solo la respuesta, sino retrocede 2 casillas",
  "Pelea de miradas con otra persona que elijas del juego, se puede hacer muecas y el que pierda retrocede 2 casillas",
  "El susurro veloz: Di el trabalenguas 'Tres tristes tigres tragaban trigo en un trigal' lo más rápido que puedas 3 veces seguidas sin equivocarte",
  "Permiso para Jugar: En tu siguiente turno, antes de hacer cualquier movimiento, debes pedirle permiso en voz alta al jugador más joven de la mesa",
  "Jugar parado en un pie: Debes jugar todo tu próximo turno estando en un pie",
  "Responder 'muuu' en la siguiente pregunta",
  "Imita a un animal",
  "Quedarse en un pie hasta el siguiente turno",
]

const geographyFacts = [
  {
    title: "Volcán de Izalco",
    fact: "Conocido como el 'Faro del Pacífico', este volcán estuvo activo desde 1770 hasta 1958 y era visible desde el océano.",
    icon: <Mountain className="h-6 w-6" />,
    category: "Volcanes",
  },
  {
    title: "Lago de Coatepeque",
    fact: "Este lago volcánico tiene una profundidad máxima de 115 metros y es considerado uno de los más bellos de América Central.",
    icon: <Waves className="h-6 w-6" />,
    category: "Lagos",
  },
  {
    title: "Cerro El Pital",
    fact: "Con 2,730 metros de altura, es el punto más alto de El Salvador, ubicado en la frontera con Honduras.",
    icon: <Mountain className="h-6 w-6" />,
    category: "Montañas",
  },
  {
    title: "Costa del Bálsamo",
    fact: "El Salvador tiene 307 km de costa en el Océano Pacífico, famosa por sus playas de arena volcánica negra.",
    icon: <Waves className="h-6 w-6" />,
    category: "Costas",
  },
  {
    title: "Río Lempa",
    fact: "Es el río más largo de El Salvador con 422 km, atraviesa el país de norte a sur y desemboca en el Pacífico.",
    icon: <Waves className="h-6 w-6" />,
    category: "Ríos",
  },
  {
    title: "Volcán de Santa Ana",
    fact: "También llamado Ilamatepec, es el volcán más alto del país con 2,381 metros y tiene un hermoso lago cratérico.",
    icon: <Mountain className="h-6 w-6" />,
    category: "Volcanes",
  },
  {
    title: "Parque Nacional El Imposible",
    fact: "Protege el último remanente del bosque tropical seco de El Salvador, hogar de más de 400 especies de aves.",
    icon: <MapPin className="h-6 w-6" />,
    category: "Parques",
  },
  {
    title: "Lago de Güija",
    fact: "Es el lago natural más grande de El Salvador, compartido con Guatemala, con una superficie de 44 km².",
    icon: <Waves className="h-6 w-6" />,
    category: "Lagos",
  },
  {
    title: "Cordillera Apaneca-Ilamatepec",
    fact: "Esta cadena montañosa alberga la mayor biodiversidad del país y es ideal para el cultivo de café de altura.",
    icon: <Mountain className="h-6 w-6" />,
    category: "Montañas",
  },
  {
    title: "Golfo de Fonseca",
    fact: "El Salvador comparte este golfo con Honduras y Nicaragua, siendo una importante zona pesquera y de manglares.",
    icon: <Waves className="h-6 w-6" />,
    category: "Costas",
  },
  {
    title: "14 Departamentos",
    fact: "El Salvador está dividido en 14 departamentos, siendo San Salvador el más poblado con más de 1.7 millones de habitantes, mientras que Cabañas es el menos poblado.",
    icon: <MapPin className="h-6 w-6" />,
    category: "División Política",
  },
  {
    title: "44 Distritos - Reorganización 2023",
    fact: "En 2023, El Salvador implementó una reorganización territorial que creó 44 distritos, modernizando la división política del país para mejorar la administración pública.",
    icon: <MapPin className="h-6 w-6" />,
    category: "División Política",
  },
  {
    title: "Departamento de La Libertad",
    fact: "Aunque su capital es Santa Tecla, La Libertad alberga el puerto más importante del país: Acajutla, por donde pasa el 75% del comercio exterior.",
    icon: <MapPin className="h-6 w-6" />,
    category: "División Política",
  },
  {
    title: "San Miguel - Oriente",
    fact: "San Miguel es conocida como 'La Perla de Oriente' y es la tercera ciudad más grande del país, capital del departamento del mismo nombre.",
    icon: <MapPin className="h-6 w-6" />,
    category: "División Política",
  },
  {
    title: "Departamento de Morazán",
    fact: "Nombrado en honor al héroe centroamericano Francisco Morazán, este departamento fronterizo con Honduras tiene su capital en San Francisco Gotera.",
    icon: <MapPin className="h-6 w-6" />,
    category: "División Política",
  },
  {
    title: "La Unión - Puerto Cutuco",
    fact: "El departamento de La Unión alberga el Puerto de Cutuco en el Golfo de Fonseca, un importante proyecto de desarrollo portuario del país.",
    icon: <MapPin className="h-6 w-6" />,
    category: "División Política",
  },
  {
    title: "Ahuachapán - Café y Geotermia",
    fact: "Este departamento occidental es famoso por sus plantaciones de café y por albergar las plantas geotérmicas de Berlín y Ahuachapán que generan energía limpia.",
    icon: <MapPin className="h-6 w-6" />,
    category: "División Política",
  },
  {
    title: "Sonsonate - Cuna del Cacao",
    fact: "Conocido como la 'Cuna del Cacao', Sonsonate fue históricamente el centro de producción de cacao más importante de Centroamérica durante la época colonial.",
    icon: <MapPin className="h-6 w-6" />,
    category: "División Política",
  },
  {
    title: "Reforma Territorial Histórica",
    fact: "La reorganización de 2023 fue la reforma territorial más importante de El Salvador desde su independencia, buscando optimizar los recursos y servicios públicos.",
    icon: <MapPin className="h-6 w-6" />,
    category: "División Política",
  },
  {
    title: "Área Metropolitana de San Salvador",
    fact: "El Área Metropolitana de San Salvador (AMSS) concentra más del 25% de la población nacional y es el principal centro económico del país.",
    icon: <MapPin className="h-6 w-6" />,
    category: "División Política",
  },
  {
    title: "Densidad Poblacional",
    fact: "El Salvador es el país más densamente poblado de América Continental, con aproximadamente 313 habitantes por kilómetro cuadrado.",
    icon: <MapPin className="h-6 w-6" />,
    category: "División Política",
  },
]

export default function NahuatlanGame() {
  const [isSpinning, setIsSpinning] = useState(false)
  const [selectedPenalty, setSelectedPenalty] = useState<string | null>(null)
  const [rotation, setRotation] = useState(0)
  const [currentCardIndex, setCurrentCardIndex] = useState(0)

  // Color theme state
  const [currentTheme, setCurrentTheme] = useState<ColorTheme>({
    name: "Rojo Tradicional",
    primary: "red",
    secondary: "orange",
    background: "from-orange-100 via-red-50 to-yellow-100",
    preview: { bg: "bg-red-600", text: "text-red-800", accent: "bg-orange-200" },
  })

  const spinWheel = () => {
    if (isSpinning) return

    setIsSpinning(true)
    setSelectedPenalty(null)

    // Generate random rotation (multiple full rotations + random position)
    const spins = 5 + Math.random() * 5 // 5-10 full rotations
    const finalPosition = Math.random() * 360
    const totalRotation = rotation + spins * 360 + finalPosition

    setRotation(totalRotation)

    // Calculate which penalty was selected
    const segmentSize = 360 / penalties.length
    const normalizedPosition = (360 - (finalPosition % 360)) % 360
    const selectedIndex = Math.floor(normalizedPosition / segmentSize)

    setTimeout(() => {
      setSelectedPenalty(penalties[selectedIndex])
      setIsSpinning(false)
    }, 3000)
  }

  const nextCard = () => {
    setCurrentCardIndex((prev) => (prev + 1) % geographyFacts.length)
  }

  const prevCard = () => {
    setCurrentCardIndex((prev) => (prev - 1 + geographyFacts.length) % geographyFacts.length)
  }

  // Dynamic color classes based on current theme
  const getColorClasses = () => {
    const primary = currentTheme.primary
    return {
      background: `bg-gradient-to-br ${currentTheme.background}`,
      title: `text-${primary}-800`,
      subtitle: `text-${primary}-600`,
      button: `bg-${primary}-600 hover:bg-${primary}-700`,
      border: `border-${primary}-600`,
      cardBorder: `border-${primary}-200`,
      cardBg: `bg-${primary}-50`,
      badgeBg: `bg-${primary}-100`,
      badgeText: `text-${primary}-800`,
      wheelSegment1:
        currentTheme.primary === "red"
          ? "#fef3c7"
          : currentTheme.primary === "blue"
            ? "#dbeafe"
            : currentTheme.primary === "green"
              ? "#dcfce7"
              : currentTheme.primary === "purple"
                ? "#f3e8ff"
                : currentTheme.primary === "orange"
                  ? "#fed7aa"
                  : "#fce7f3",
      wheelSegment2:
        currentTheme.primary === "red"
          ? "#fed7aa"
          : currentTheme.primary === "blue"
            ? "#bfdbfe"
            : currentTheme.primary === "green"
              ? "#bbf7d0"
              : currentTheme.primary === "purple"
                ? "#e9d5ff"
                : currentTheme.primary === "orange"
                  ? "#fef3c7"
                  : "#fbcfe8",
    }
  }

  const colors = getColorClasses()

  return (
    <div className={`min-h-screen ${colors.background} p-4`}>
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-8 relative flex flex-col items-center justify-center">
          <div className="absolute top-0 right-0">
            <ColorThemeSelector currentTheme={currentTheme} onThemeChange={setCurrentTheme} />
          </div>

  <div className="flex justify-center mb-2">
    <Image src="/logo.png.png" alt="Logo" width={600} height={300} />
          </div>

          <p className={`text-lg ${colors.subtitle}`}>Juego de Mesa Interactivo</p>
        </header>

        <Tabs defaultValue="roulette" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="roulette" className="text-lg">
              Ruleta de Castigos
            </TabsTrigger>
            <TabsTrigger value="geography" className="text-lg">
              Geografía de El Salvador
            </TabsTrigger>
          </TabsList>

          <TabsContent value="roulette" className="space-y-8">
            <div className="flex flex-col items-center space-y-8">
              {/* Roulette Wheel */}
              <div className="relative">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 z-10">
                  <div
                    className={`w-0 h-0 border-l-4 border-r-4 border-b-8 border-l-transparent border-r-transparent border-b-${currentTheme.primary}-600`}
                  ></div>
                </div>

                <div
                  className={`w-80 h-80 md:w-96 md:h-96 rounded-full border-8 ${colors.border} relative overflow-hidden transition-transform duration-3000 ease-out`}
                  style={{ transform: `rotate(${rotation}deg)` }}
                >
                  {penalties.map((penalty, index) => {
                    const angle = (360 / penalties.length) * index
                    const nextAngle = (360 / penalties.length) * (index + 1)
                    const midAngle = (angle + nextAngle) / 2

                    return (
                      <div
                        key={index}
                        className="absolute w-full h-full"
                        style={{
                          background: `conic-gradient(from ${angle}deg, ${
                            index % 2 === 0 ? colors.wheelSegment1 : colors.wheelSegment2
                          } 0deg, ${
                            index % 2 === 0 ? colors.wheelSegment1 : colors.wheelSegment2
                          } ${360 / penalties.length}deg, transparent ${360 / penalties.length}deg)`,
                          clipPath: `polygon(50% 50%, ${50 + 50 * Math.cos((angle * Math.PI) / 180)}% ${
                            50 + 50 * Math.sin((angle * Math.PI) / 180)
                          }%, ${50 + 50 * Math.cos((nextAngle * Math.PI) / 180)}% ${
                            50 + 50 * Math.sin((nextAngle * Math.PI) / 180)
                          }%)`,
                        }}
                      >
                        <div
                          className={`absolute text-xs font-semibold ${colors.title} w-20 text-center`}
                          style={{
                            top: "50%",
                            left: "50%",
                            transform: `translate(-50%, -50%) rotate(${midAngle}deg) translateY(-60px) rotate(${-midAngle}deg)`,
                            fontSize: "10px",
                            lineHeight: "1.2",
                          }}
                        >
                          {penalty.length > 30 ? penalty.substring(0, 30) + "..." : penalty}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <Button
                onClick={spinWheel}
                disabled={isSpinning}
                size="lg"
                className={`${colors.button} text-white px-8 py-4 text-xl`}
              >
                <RotateCcw className="mr-2 h-6 w-6" />
                {isSpinning ? "Girando..." : "Girar Ruleta"}
              </Button>

              {selectedPenalty && (
                <Card className={`w-full max-w-2xl ${colors.cardBorder} shadow-lg`}>
                  <CardHeader className={colors.cardBg}>
                    <CardTitle className={`text-center ${colors.title}`}>¡Castigo Seleccionado!</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <p className="text-lg text-center text-gray-800 font-medium">{selectedPenalty}</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="geography" className="space-y-6">
            <div className="text-center mb-6">
              <h2 className={`text-2xl font-bold ${colors.title} mb-2`}>Datos Curiosos de El Salvador</h2>
              <p className={colors.subtitle}>Aprende sobre la geografía de nuestro hermoso país</p>
            </div>

            <div className="flex justify-center">
              <Card className={`w-full max-w-2xl ${colors.cardBorder} shadow-lg`}>
                <CardHeader
                  className={`bg-gradient-to-r from-${currentTheme.primary}-50 to-${currentTheme.secondary}-50`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {geographyFacts[currentCardIndex].icon}
                      <CardTitle className={colors.title}>{geographyFacts[currentCardIndex].title}</CardTitle>
                    </div>
                    <Badge variant="secondary" className={`${colors.badgeBg} ${colors.badgeText}`}>
                      {geographyFacts[currentCardIndex].category}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-700 text-lg leading-relaxed mb-6">{geographyFacts[currentCardIndex].fact}</p>

                  <div className="flex justify-between items-center">
                    <Button
                      onClick={prevCard}
                      variant="outline"
                      className={`${colors.cardBorder} ${colors.subtitle} hover:${colors.cardBg} bg-transparent`}
                    >
                      Anterior
                    </Button>

                    <span className="text-sm text-gray-500">
                      {currentCardIndex + 1} de {geographyFacts.length}
                    </span>

                    <Button
                      onClick={nextCard}
                      variant="outline"
                      className={`${colors.cardBorder} ${colors.subtitle} hover:${colors.cardBg} bg-transparent`}
                    >
                      Siguiente
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
              {geographyFacts.map((fact, index) => (
                <Card
                  key={index}
                  className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                    index === currentCardIndex
                      ? `border-${currentTheme.primary}-400 ${colors.cardBg}`
                      : `${colors.cardBorder} hover:border-${currentTheme.primary}-300`
                  }`}
                  onClick={() => setCurrentCardIndex(index)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      {fact.icon}
                      <h3 className={`font-semibold ${colors.title} text-sm`}>{fact.title}</h3>
                    </div>
                    <Badge variant="secondary" className={`${colors.badgeBg} ${colors.badgeText} text-xs`}>
                      {fact.category}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
