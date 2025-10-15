"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  CheckCircle2,
  Heart,
  Sparkles,
  Droplets,
  Activity,
  Shield,
  Users,
  Gift,
  Clock,
  AlertTriangle,
} from "lucide-react"
import Image from "next/image"

type Answer = {
  phase: number
  question: string
  answer: string | string[]
}

export default function QuizPage() {
  const [currentPhase, setCurrentPhase] = useState(1)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [selectedOptions, setSelectedOptions] = useState<string[]>([])
  const [question1, setQuestion1] = useState("")
  const [question2, setQuestion2] = useState("")
  const [selectedAnswer, setSelectedAnswer] = useState("")
  const [videoWatched, setVideoWatched] = useState(false)
  const [analysisProgress, setAnalysisProgress] = useState(0)
  const [analysisComplete, setAnalysisComplete] = useState(false)

  useEffect(() => {
    if (currentPhase === 7 || currentPhase === 10) {
      setVideoWatched(false)
      const timer = setTimeout(() => {
        setVideoWatched(true)
      }, 40000) // 40 seconds
      return () => clearTimeout(timer)
    }
  }, [currentPhase])

  useEffect(() => {
    if (currentPhase === 12) {
      setAnalysisProgress(0)
      setAnalysisComplete(false)
      const interval = setInterval(() => {
        setAnalysisProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval)
            setAnalysisComplete(true)
            return 100
          }
          return prev + 2 // Increment by 2% every 100ms = 5 seconds total
        })
      }, 100)
      return () => clearInterval(interval)
    }
  }, [currentPhase])

  const handleAnswer = (question: string, answer: string | string[]) => {
    setAnswers([...answers, { phase: currentPhase, question, answer }])
    setSelectedOptions([])
    setSelectedAnswer("")
    setCurrentPhase(currentPhase + 1)
  }

  const handleMultiSelect = (option: string) => {
    if (selectedOptions.includes(option)) {
      setSelectedOptions(selectedOptions.filter((o) => o !== option))
    } else {
      setSelectedOptions([...selectedOptions, option])
    }
  }

  const goToPayment = () => {
    window.location.href = "https://pay.hotmart.com/F102380616C"
  }

  // Phase 1 - Introduction
  if (currentPhase === 1) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full shadow-xl border-2 border-primary/20">
          <CardContent className="p-6 md:p-12 text-center space-y-6">
            <div className="flex justify-center mb-4">
              <Image
                src="https://energiavital.shop/images/logo.png"
                alt="Energía Vital"
                width={180}
                height={72}
                className="object-contain w-[180px] md:w-[200px]"
              />
            </div>
            <div className="space-y-4">
              <Heart className="w-12 h-12 md:w-16 md:h-16 mx-auto text-primary" />
              <p className="text-base md:text-xl leading-relaxed text-foreground">
                💜 Realiza este test de solo 60 segundos y descubre por qué tus piernas se sienten pesadas, hinchadas o
                cansadas.
              </p>
              <p className="text-sm md:text-lg leading-relaxed text-muted-foreground">
                Al finalizar, recibirás una evaluación personalizada y podrás acceder al{" "}
                <span className="font-semibold text-primary">Método Piernas Ligeras</span>, un protocolo natural de 14
                días para desinflamar tus piernas y recuperar tu bienestar.
              </p>
            </div>
            <Button
              onClick={() => setCurrentPhase(2)}
              size="lg"
              className="w-full px-8 md:px-12 py-5 md:py-6 text-base md:text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Comenzar ahora
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Phase 2 - Current State
  if (currentPhase === 2) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full shadow-xl border-2 border-primary/20">
          <CardContent className="p-6 md:p-12 space-y-6 md:space-y-8">
            <div className="text-center space-y-2">
              <div className="text-xs md:text-sm font-semibold text-primary">Pregunta 1 de 14</div>
              <h2 className="text-xl md:text-3xl font-bold text-foreground leading-tight">
                ¿Cómo sientes tus piernas actualmente?
              </h2>
            </div>
            <div className="space-y-3">
              {[
                "Normales y livianas",
                "Algo pesadas al final del día",
                "Muy hinchadas o tensas",
                "Dolorosas e inflamadas",
              ].map((option) => (
                <Button
                  key={option}
                  onClick={() => setSelectedAnswer(option)}
                  variant={selectedAnswer === option ? "default" : "outline"}
                  className={`w-full p-4 md:p-6 text-left justify-start text-sm md:text-lg transition-all duration-300 rounded-xl ${
                    selectedAnswer === option
                      ? "bg-primary text-primary-foreground border-primary"
                      : "hover:bg-primary/10 hover:border-primary"
                  }`}
                >
                  {option}
                </Button>
              ))}
            </div>
            <Button
              onClick={() => handleAnswer("¿Cómo sientes tus piernas actualmente?", selectedAnswer)}
              disabled={!selectedAnswer}
              size="lg"
              className="w-full px-8 md:px-12 py-5 md:py-6 text-base md:text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              Continuar
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Phase 3 - Worsening timing question
  if (currentPhase === 3) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full shadow-xl border-2 border-primary/20">
          <CardContent className="p-6 md:p-12 space-y-6 md:space-y-8">
            <div className="text-center space-y-2">
              <div className="text-xs md:text-sm font-semibold text-primary">Pregunta 2 de 14</div>
              <h2 className="text-xl md:text-3xl font-bold text-foreground leading-tight">
                ¿Sientes que la hinchazón o pesadez empeora en ciertos momentos del día?
              </h2>
              <p className="text-xs md:text-sm text-muted-foreground">
                (Por ejemplo, al final de la tarde o después de estar mucho tiempo de pie)
              </p>
            </div>
            <div className="space-y-3">
              {[
                "Sí, empeora al final del día",
                "Sí, después de estar mucho tiempo de pie",
                "No, se mantiene igual todo el día",
                "No estoy segura",
              ].map((option) => (
                <Button
                  key={option}
                  onClick={() => setSelectedAnswer(option)}
                  variant={selectedAnswer === option ? "default" : "outline"}
                  className={`w-full p-4 md:p-6 text-left justify-start text-sm md:text-lg transition-all duration-300 rounded-xl ${
                    selectedAnswer === option
                      ? "bg-primary text-primary-foreground border-primary"
                      : "hover:bg-primary/10 hover:border-primary"
                  }`}
                >
                  {option}
                </Button>
              ))}
            </div>
            <Button
              onClick={() => handleAnswer("¿Empeora la hinchazón en ciertos momentos?", selectedAnswer)}
              disabled={!selectedAnswer}
              size="lg"
              className="w-full px-8 md:px-12 py-5 md:py-6 text-base md:text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              Continuar
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Phase 4 - Physical activity question
  if (currentPhase === 4) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full shadow-xl border-2 border-primary/20">
          <CardContent className="p-6 md:p-12 space-y-6 md:space-y-8">
            <div className="text-center space-y-2">
              <div className="text-xs md:text-sm font-semibold text-primary">Pregunta 3 de 14</div>
              <h2 className="text-xl md:text-3xl font-bold text-foreground leading-tight">
                ¿Realizas algún tipo de actividad física o movimiento diario?
              </h2>
              <p className="text-xs md:text-sm text-muted-foreground">
                (Caminar, subir escaleras, ejercicios en casa, etc.)
              </p>
            </div>
            <div className="space-y-3">
              {[
                "Sí, hago ejercicio regularmente",
                "Camino o me muevo moderadamente",
                "Muy poco, soy sedentaria",
                "No, casi nada",
              ].map((option) => (
                <Button
                  key={option}
                  onClick={() => setSelectedAnswer(option)}
                  variant={selectedAnswer === option ? "default" : "outline"}
                  className={`w-full p-4 md:p-6 text-left justify-start text-sm md:text-lg transition-all duration-300 rounded-xl ${
                    selectedAnswer === option
                      ? "bg-primary text-primary-foreground border-primary"
                      : "hover:bg-primary/10 hover:border-primary"
                  }`}
                >
                  {option}
                </Button>
              ))}
            </div>
            <Button
              onClick={() => handleAnswer("¿Realizas actividad física?", selectedAnswer)}
              disabled={!selectedAnswer}
              size="lg"
              className="w-full px-8 md:px-12 py-5 md:py-6 text-base md:text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              Continuar
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Phase 5 - Family history question
  if (currentPhase === 5) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full shadow-xl border-2 border-primary/20">
          <CardContent className="p-6 md:p-12 space-y-6 md:space-y-8">
            <div className="text-center space-y-2">
              <div className="text-xs md:text-sm font-semibold text-primary">Pregunta 4 de 14</div>
              <h2 className="text-xl md:text-3xl font-bold text-foreground leading-tight">
                ¿Tienes antecedentes familiares de mala circulación, várices o retención de líquidos?
              </h2>
            </div>
            <div className="space-y-3">
              {[
                "Sí, en mi familia hay varios casos",
                "Sí, algún familiar lo tiene",
                "No, que yo sepa",
                "No estoy segura",
              ].map((option) => (
                <Button
                  key={option}
                  onClick={() => setSelectedAnswer(option)}
                  variant={selectedAnswer === option ? "default" : "outline"}
                  className={`w-full p-4 md:p-6 text-left justify-start text-sm md:text-lg transition-all duration-300 rounded-xl ${
                    selectedAnswer === option
                      ? "bg-primary text-primary-foreground border-primary"
                      : "hover:bg-primary/10 hover:border-primary"
                  }`}
                >
                  {option}
                </Button>
              ))}
            </div>
            <Button
              onClick={() => handleAnswer("¿Antecedentes familiares?", selectedAnswer)}
              disabled={!selectedAnswer}
              size="lg"
              className="w-full px-8 md:px-12 py-5 md:py-6 text-base md:text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              Continuar
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Phase 6 - Frequency
  if (currentPhase === 6) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full shadow-xl border-2 border-primary/20">
          <CardContent className="p-6 md:p-12 space-y-6 md:space-y-8">
            <div className="text-center space-y-2">
              <div className="text-xs md:text-sm font-semibold text-primary">Pregunta 5 de 14</div>
              <h2 className="text-xl md:text-3xl font-bold text-foreground leading-tight">
                ¿Con qué frecuencia te incomodan tus piernas o sientes pesadez?
              </h2>
            </div>
            <div className="space-y-3">
              {["Rara vez", "A veces", "Casi todos los días", "Constantemente"].map((option) => (
                <Button
                  key={option}
                  onClick={() => setSelectedAnswer(option)}
                  variant={selectedAnswer === option ? "default" : "outline"}
                  className={`w-full p-4 md:p-6 text-left justify-start text-sm md:text-lg transition-all duration-300 rounded-xl ${
                    selectedAnswer === option
                      ? "bg-primary text-primary-foreground border-primary"
                      : "hover:bg-primary/10 hover:border-primary"
                  }`}
                >
                  {option}
                </Button>
              ))}
            </div>
            <Button
              onClick={() => handleAnswer("¿Con qué frecuencia te incomodan tus piernas?", selectedAnswer)}
              disabled={!selectedAnswer}
              size="lg"
              className="w-full px-8 md:px-12 py-5 md:py-6 text-base md:text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              Continuar
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Phase 7 - Video VSL 1 (was VSL 1)
  if (currentPhase === 7) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-3xl w-full shadow-xl border-2 border-primary/20">
          <CardContent className="p-6 md:p-12 space-y-6 md:space-y-8">
            <div className="text-center">
              <h3 className="text-lg md:text-2xl font-semibold text-foreground mb-4">
                Haz clic en el botón de play para ver el video
              </h3>
            </div>
            <div className="aspect-video md:aspect-square w-full max-w-lg mx-auto rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                src="https://player.vimeo.com/video/1127034157?badge=0&autopause=0&player_id=0&app_id=58479"
                width="100%"
                height="100%"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                title="VSL 1 REAL"
                className="w-full h-full"
              />
            </div>
            <div className="text-center space-y-4">
              <p className="text-sm md:text-lg leading-relaxed text-foreground">
                "Soy la <span className="font-semibold text-primary">Dra. Camila Navarro</span>, especialista en
                desinflamación. Muchas mujeres viven con piernas hinchadas sin saber la causa.
              </p>
              <p className="text-sm md:text-lg leading-relaxed text-muted-foreground">
                Realiza este pequeño test y descubre tu nivel de inflamación y cómo eliminarlo de manera natural."
              </p>
            </div>
            {videoWatched && (
              <Button
                onClick={() => setCurrentPhase(8)}
                size="lg"
                className="w-full md:w-auto mx-auto block px-8 md:px-12 py-5 md:py-6 text-base md:text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Continuar
              </Button>
            )}
            {!videoWatched && (
              <p className="text-center text-sm text-muted-foreground">
                Por favor, mira el video completo para continuar...
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    )
  }

  // Phase 8 - Visible Symptoms
  if (currentPhase === 8) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full shadow-xl border-2 border-primary/20">
          <CardContent className="p-6 md:p-12 space-y-6 md:space-y-8">
            <div className="text-center space-y-2">
              <div className="text-xs md:text-sm font-semibold text-primary">Pregunta 6 de 14</div>
              <h2 className="text-xl md:text-3xl font-bold text-foreground leading-tight">
                ¿Notas alguno de los siguientes signos en tus piernas?
              </h2>
              <p className="text-xs md:text-sm text-muted-foreground">(Puedes seleccionar varios)</p>
            </div>
            <div className="space-y-3">
              {[
                "Marcas profundas al quitarte la ropa",
                "Dolor o sensibilidad al tocar",
                "Hinchazón visible o forma irregular",
                "Ninguno de los anteriores",
              ].map((option) => (
                <Button
                  key={option}
                  onClick={() => handleMultiSelect(option)}
                  variant={selectedOptions.includes(option) ? "default" : "outline"}
                  className={`w-full p-4 md:p-6 text-left justify-start text-sm md:text-lg transition-all duration-300 rounded-xl ${
                    selectedOptions.includes(option)
                      ? "bg-primary text-primary-foreground border-primary"
                      : "hover:bg-primary/10 hover:border-primary"
                  }`}
                >
                  <CheckCircle2
                    className={`mr-3 h-5 w-5 flex-shrink-0 ${selectedOptions.includes(option) ? "opacity-100" : "opacity-0"}`}
                  />
                  <span className="leading-tight">{option}</span>
                </Button>
              ))}
            </div>
            <Button
              onClick={() => handleAnswer("¿Notas alguno de los siguientes signos?", selectedOptions)}
              disabled={selectedOptions.length === 0}
              size="lg"
              className="w-full px-8 md:px-12 py-5 md:py-6 text-base md:text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              Continuar
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Phase 9 - Duration and Diet
  if (currentPhase === 9) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full shadow-xl border-2 border-primary/20">
          <CardContent className="p-6 md:p-12 space-y-6 md:space-y-8">
            <div className="text-center space-y-2">
              <div className="text-xs md:text-sm font-semibold text-primary">Preguntas 7 y 8 de 14</div>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg md:text-2xl font-bold text-foreground leading-tight">
                  ¿Hace cuánto tiempo convives con hinchazón o pesadez?
                </h3>
                <div className="space-y-3">
                  {["Menos de 6 meses", "Entre 6 meses y 2 años", "Más de 2 años", "Desde siempre"].map((option) => (
                    <Button
                      key={option}
                      onClick={() => setQuestion1(option)}
                      variant={question1 === option ? "default" : "outline"}
                      className={`w-full p-4 md:p-5 text-left justify-start text-sm md:text-base transition-all duration-300 rounded-xl ${
                        question1 === option
                          ? "bg-primary text-primary-foreground border-primary"
                          : "hover:bg-primary/10 hover:border-primary"
                      }`}
                    >
                      {option}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-border">
                <h3 className="text-lg md:text-2xl font-bold text-foreground leading-tight">
                  ¿Sigues alguna alimentación especial?
                </h3>
                <div className="space-y-3">
                  {[
                    "No, como de todo",
                    "Intento comer saludable",
                    "Sigo una dieta antiinflamatoria",
                    "Tengo intolerancias o alergias",
                  ].map((option) => (
                    <Button
                      key={option}
                      onClick={() => setQuestion2(option)}
                      variant={question2 === option ? "default" : "outline"}
                      className={`w-full p-4 md:p-5 text-left justify-start text-sm md:text-base transition-all duration-300 rounded-xl ${
                        question2 === option
                          ? "bg-primary text-primary-foreground border-primary"
                          : "hover:bg-primary/10 hover:border-primary"
                      }`}
                    >
                      {option}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            <Button
              onClick={() => {
                handleAnswer("Duración y alimentación", `${question1} | ${question2}`)
              }}
              disabled={!question1 || !question2}
              size="lg"
              className="w-full px-8 md:px-12 py-5 md:py-6 text-base md:text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              Continuar
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Phase 10 - Video VSL 2 (was VSL 1)
  if (currentPhase === 10) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-3xl w-full shadow-xl border-2 border-primary/20">
          <CardContent className="p-6 md:p-12 space-y-6 md:space-y-8">
            <div className="text-center">
              <h3 className="text-lg md:text-2xl font-semibold text-foreground mb-4">
                Haz clic en el botón de play para ver el video
              </h3>
            </div>
            <div className="aspect-video md:aspect-square w-full max-w-lg mx-auto rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                src="https://player.vimeo.com/video/1127034270?badge=0&autopause=0&player_id=0&app_id=58479"
                width="100%"
                height="100%"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                title="VSL 2 REAL"
                className="w-full h-full"
              />
            </div>
            <div className="text-center space-y-4">
              <p className="text-sm md:text-lg leading-relaxed text-foreground">
                "El <span className="font-semibold text-primary">Método Piernas Ligeras</span> combina nutrición,
                hierbas naturales y ejercicios suaves para drenar líquidos y reducir la inflamación.
              </p>
              <p className="text-sm md:text-lg leading-relaxed text-muted-foreground">
                En solo 14 días, cientos de mujeres notaron piernas más livianas, firmes y deshinchadas."
              </p>
            </div>
            {videoWatched && (
              <Button
                onClick={() => setCurrentPhase(11)}
                size="lg"
                className="w-full md:w-auto mx-auto block px-8 md:px-12 py-5 md:py-6 text-base md:text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Continuar
              </Button>
            )}
            {!videoWatched && (
              <p className="text-center text-sm text-muted-foreground">
                Por favor, mira el video completo para continuar...
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    )
  }

  // Phase 11 - Personal Motivation
  if (currentPhase === 11) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full shadow-xl border-2 border-primary/20">
          <CardContent className="p-6 md:p-12 space-y-6 md:space-y-8">
            <div className="text-center space-y-2">
              <div className="text-xs md:text-sm font-semibold text-primary">Pregunta 9 de 14</div>
              <h2 className="text-xl md:text-3xl font-bold text-foreground leading-tight">
                ¿Sientes que tus piernas se engrosan progresivamente con el tiempo, sin relación con la dieta o
                ejercicio?
              </h2>
            </div>
            <div className="space-y-3">
              {["Sí, definitivamente", "Sí, un poco", "No estoy segura", "No, se mantienen igual"].map((option) => (
                <Button
                  key={option}
                  onClick={() => setSelectedAnswer(option)}
                  variant={selectedAnswer === option ? "default" : "outline"}
                  className={`w-full p-4 md:p-6 text-left justify-start text-sm md:text-lg transition-all duration-300 rounded-xl ${
                    selectedAnswer === option
                      ? "bg-primary text-primary-foreground border-primary"
                      : "hover:bg-primary/10 hover:border-primary"
                  }`}
                >
                  {option}
                </Button>
              ))}
            </div>
            <Button
              onClick={() => handleAnswer("¿Tus piernas se engrosan progresivamente?", selectedAnswer)}
              disabled={!selectedAnswer}
              size="lg"
              className="w-full px-8 md:px-12 py-5 md:py-6 text-base md:text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              Continuar
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Phase 12 - Analizando with 5-second loading
  if (currentPhase === 12) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full shadow-xl border-2 border-primary/20">
          <CardContent className="p-6 md:p-12 text-center space-y-6 md:space-y-8">
            <div className="flex justify-center">
              <div className="relative">
                <Sparkles className="w-16 h-16 md:w-20 md:h-20 text-primary animate-pulse" />
              </div>
            </div>
            <div className="space-y-4">
              <h2 className="text-xl md:text-3xl font-bold text-foreground">🧪 Analizando tus respuestas...</h2>
              <div className="w-full bg-muted rounded-full h-3 md:h-4 overflow-hidden">
                <div
                  className="bg-primary h-full transition-all duration-100 ease-linear rounded-full"
                  style={{ width: `${analysisProgress}%` }}
                />
              </div>
              <p className="text-sm md:text-base text-muted-foreground font-semibold">
                {analysisProgress < 100 ? `Analizando... ${analysisProgress}%` : "¡Análisis completo!"}
              </p>
              <p className="text-base md:text-lg leading-relaxed text-foreground">
                Tu nivel de inflamación podría estar afectando tu circulación y tu bienestar diario.
              </p>
              <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
                El <span className="font-semibold text-primary">Método Piernas Ligeras</span> fue diseñado para ayudarte
                a reducir hinchazón, dolor y pesadez en solo 14 días.
              </p>
            </div>
            {analysisComplete && (
              <Button
                onClick={() => setCurrentPhase(13)}
                size="lg"
                className="w-full md:w-auto px-8 md:px-12 py-5 md:py-6 text-base md:text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Ver resultados
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    )
  }

  // Phase 13 - Lipedema Analysis with additional detailed graph
  if (currentPhase === 13) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full shadow-xl border-2 border-primary/20">
          <CardContent className="p-6 md:p-12 space-y-6 md:space-y-8">
            <div className="text-center space-y-4">
              <div className="text-xs md:text-sm font-semibold text-primary">Análisis Completo</div>
              <h2 className="text-xl md:text-3xl font-bold text-foreground leading-tight">
                ⚠️ Resultado de tu Evaluación
              </h2>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-6 md:p-8 space-y-6">
                <div className="text-center space-y-4">
                  <p className="text-base md:text-lg font-semibold text-foreground">
                    Según tus respuestas, existe una probabilidad de:
                  </p>

                  {/* Circular percentage indicator */}
                  <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      {/* Background circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="8"
                        className="text-muted/20"
                      />
                      {/* Progress circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="8"
                        strokeDasharray="251.2"
                        strokeDashoffset="28"
                        strokeLinecap="round"
                        className="text-primary transition-all duration-1000"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-3xl md:text-5xl font-bold text-primary">89%</div>
                        <div className="text-xs md:text-sm text-muted-foreground mt-1">probabilidad</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-lg md:text-2xl font-bold text-primary">De que sufras de LIPEDEMA</p>
                    <p className="text-sm md:text-base text-foreground leading-relaxed">
                      Una condición que causa acumulación anormal de grasa y líquido en las piernas
                    </p>
                  </div>
                </div>

                <div className="bg-background/80 rounded-xl p-4 md:p-6 space-y-4">
                  <h4 className="text-sm md:text-base font-bold text-center text-foreground">
                    📊 Análisis Detallado de Factores de Riesgo
                  </h4>
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs md:text-sm">
                        <span className="text-foreground">Inflamación crónica</span>
                        <span className="font-semibold text-destructive">92%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-destructive h-full rounded-full" style={{ width: "92%" }} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs md:text-sm">
                        <span className="text-foreground">Retención de líquidos</span>
                        <span className="font-semibold text-destructive">87%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-destructive h-full rounded-full" style={{ width: "87%" }} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs md:text-sm">
                        <span className="text-foreground">Mala circulación</span>
                        <span className="font-semibold text-orange-500">78%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-orange-500 h-full rounded-full" style={{ width: "78%" }} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs md:text-sm">
                        <span className="text-foreground">Predisposición genética</span>
                        <span className="font-semibold text-orange-500">65%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-orange-500 h-full rounded-full" style={{ width: "65%" }} />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 pt-2 border-t border-border">
                    <AlertTriangle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                    <p className="text-xs md:text-sm text-muted-foreground leading-tight">
                      Estos indicadores sugieren que necesitas actuar de inmediato para prevenir el avance de la
                      condición
                    </p>
                  </div>
                </div>

                <div className="bg-background/80 rounded-xl p-4 md:p-6 space-y-3">
                  <p className="text-sm md:text-base font-semibold text-foreground flex items-start gap-2">
                    <span className="text-primary flex-shrink-0">⚠️</span>
                    <span>Es fundamental que tomes acción AHORA para evitar que la condición empeore</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4 md:space-y-6">
              <div className="bg-destructive/10 border-2 border-destructive/30 rounded-2xl p-4 md:p-6 space-y-4">
                <p className="text-base md:text-lg font-bold text-center text-foreground leading-tight">
                  🚨 Si no tomas acción, tus piernas pueden quedar así:
                </p>

                <div className="relative w-full max-w-md mx-auto aspect-square rounded-xl overflow-hidden shadow-lg">
                  <Image
                    src="https://energiavital.shop/images/lipedema.jpg"
                    alt="Lipedema avanzado"
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="space-y-3 text-center">
                  <p className="text-sm md:text-base font-semibold text-destructive">
                    El lipedema NO tratado puede volverse irreversible
                  </p>
                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                    Cada día que pasa sin tratamiento, la condición puede empeorar. La buena noticia es que detectarlo a
                    tiempo te permite revertirlo de forma natural.
                  </p>
                </div>
              </div>

              <div className="bg-primary/10 border-2 border-primary/30 rounded-2xl p-4 md:p-6 text-center space-y-3">
                <p className="text-base md:text-lg font-bold text-primary">
                  ✅ Pero hay una solución natural y efectiva
                </p>
                <p className="text-sm md:text-base text-foreground leading-relaxed">
                  El <span className="font-semibold">Método Piernas Ligeras</span> está diseñado específicamente para
                  tratar el lipedema en etapas tempranas, reduciendo la inflamación y mejorando la circulación en solo
                  14 días.
                </p>
              </div>
            </div>

            <Button
              onClick={() => handleAnswer("Análisis de lipedema", "Visto")}
              size="lg"
              className="w-full px-8 md:px-12 py-5 md:py-6 text-base md:text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Continuar al protocolo personalizado
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Phase 14 - Emotional Question
  if (currentPhase === 14) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full shadow-xl border-2 border-primary/20">
          <CardContent className="p-6 md:p-12 space-y-6 md:space-y-8">
            <div className="text-center space-y-2">
              <div className="text-xs md:text-sm font-semibold text-primary">Pregunta 10 de 14</div>
              <h2 className="text-xl md:text-3xl font-bold text-foreground leading-tight">
                ¿Estás lista para dejar atrás la pesadez y el dolor en tus piernas?
              </h2>
            </div>
            <div className="space-y-3">
              {["Sí, quiero sentir mis piernas livianas", "Aún lo estoy pensando"].map((option) => (
                <Button
                  key={option}
                  onClick={() => setSelectedAnswer(option)}
                  variant={selectedAnswer === option ? "default" : "outline"}
                  className={`w-full p-4 md:p-6 text-left justify-start text-sm md:text-lg transition-all duration-300 rounded-xl ${
                    selectedAnswer === option
                      ? "bg-primary text-primary-foreground border-primary"
                      : "hover:bg-primary/10 hover:border-primary"
                  }`}
                >
                  {option}
                </Button>
              ))}
            </div>
            <Button
              onClick={() => handleAnswer("¿Estás lista?", selectedAnswer)}
              disabled={!selectedAnswer}
              size="lg"
              className="w-full px-8 md:px-12 py-5 md:py-6 text-base md:text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              Continuar
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (currentPhase === 15) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full shadow-xl border-2 border-primary/20">
          <CardContent className="p-6 md:p-12 space-y-6 md:space-y-8">
            <div className="text-center space-y-2">
              <div className="text-xs md:text-sm font-semibold text-primary">Pregunta 11 de 14</div>
              <h2 className="text-xl md:text-3xl font-bold text-foreground leading-tight">
                Si pudieras ver resultados visibles en 14 días, ¿qué sería lo que más te motivaría?
              </h2>
            </div>
            <div className="space-y-3">
              {[
                "Sentirme más liviana y cómoda",
                "Poder usar mi ropa favorita",
                "Evitar tratamientos caros",
                "Recuperar mi confianza",
              ].map((option) => (
                <Button
                  key={option}
                  onClick={() => setSelectedAnswer(option)}
                  variant={selectedAnswer === option ? "default" : "outline"}
                  className={`w-full p-4 md:p-6 text-left justify-start text-sm md:text-lg transition-all duration-300 rounded-xl ${
                    selectedAnswer === option
                      ? "bg-primary text-primary-foreground border-primary"
                      : "hover:bg-primary/10 hover:border-primary"
                  }`}
                >
                  {option}
                </Button>
              ))}
            </div>
            <Button
              onClick={() => handleAnswer("¿Qué te motivaría más?", selectedAnswer)}
              disabled={!selectedAnswer}
              size="lg"
              className="w-full px-8 md:px-12 py-5 md:py-6 text-base md:text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              Continuar
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (currentPhase === 16) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-4xl w-full shadow-xl border-2 border-primary/20">
          <CardContent className="p-6 md:p-12 space-y-6 md:space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-xl md:text-3xl font-bold text-foreground">Resultados Reales de Mujeres como Tú</h2>
              <p className="text-base md:text-lg text-muted-foreground">Mira lo que lograron en solo 14 días</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-4">
                <div className="aspect-square relative rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="https://energiavital.shop/images/antes1.jpg"
                    alt="Resultado 1"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="text-center space-y-2">
                  <p className="text-sm md:text-base leading-relaxed text-foreground">
                    "En una semana ya veía mis piernas más livianas."
                  </p>
                  <p className="text-xs md:text-sm font-semibold text-primary">– Paula, 41 años</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="aspect-square relative rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="https://energiavital.shop/images/antes2.jpg"
                    alt="Resultado 2"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="text-center space-y-2">
                  <p className="text-sm md:text-base leading-relaxed text-foreground">
                    "Desapareció la hinchazón en dos semanas."
                  </p>
                  <p className="text-xs md:text-sm font-semibold text-primary">– María José, 39 años</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="aspect-square relative rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="https://energiavital.shop/images/antes13.jpg"
                    alt="Resultado 3"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="text-center space-y-2">
                  <p className="text-sm md:text-base leading-relaxed text-foreground">
                    "Volví a usar shorts sin miedo."
                  </p>
                  <p className="text-xs md:text-sm font-semibold text-primary">– Carla, 45 años</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="aspect-square relative rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="https://energiavital.shop/images/antes4.jpg"
                    alt="Resultado 4"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="text-center space-y-2">
                  <p className="text-sm md:text-base leading-relaxed text-foreground">
                    "Recuperé mi confianza y energía."
                  </p>
                  <p className="text-xs md:text-sm font-semibold text-primary">– Ana, 38 años</p>
                </div>
              </div>
            </div>

            <Button
              onClick={() => setCurrentPhase(17)}
              size="lg"
              className="w-full md:w-auto mx-auto block px-8 md:px-12 py-5 md:py-6 text-base md:text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Continuar
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (currentPhase === 17) {
    return (
      <div className="min-h-screen bg-background py-8 md:py-12 px-4">
        <div className="max-w-5xl mx-auto space-y-6 md:space-y-8">
          <div className="text-center space-y-3 md:space-y-4">
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-destructive text-balance leading-tight">
              ⚠️ Vea lo que sucede cuando el lipedema no se trata a tiempo...
            </h1>
            <p className="text-base md:text-xl text-foreground font-semibold">
              El lipedema solo empeora con el tiempo.
            </p>
            <p className="text-sm md:text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Sus piernas se hinchan cada vez más, se desproporcionan y duelen. El dolor puede volverse insoportable,
              convirtiendo la incomodidad en parte de su rutina diaria y afectando cada paso que da.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* Warning Card 1 */}
            <Card className="bg-destructive/10 border-2 border-destructive/30 shadow-xl overflow-hidden">
              <CardContent className="p-6 md:p-8 space-y-4">
                <div className="aspect-square relative rounded-xl overflow-hidden shadow-lg">
                  <Image
                    src="https://energiavital.shop/images/1.jpg"
                    alt="Lipedema progresivo"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-5 h-5 md:w-6 md:h-6 text-destructive mt-1 flex-shrink-0" />
                    <h3 className="text-lg md:text-xl font-bold text-foreground leading-tight">
                      Sus piernas se hinchan cada vez más
                    </h3>
                  </div>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    El dolor puede volverse insoportable, convirtiendo la incomodidad en parte de su rutina diaria y
                    afectando cada paso que da.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Warning Card 2 */}
            <Card className="bg-destructive/10 border-2 border-destructive/30 shadow-xl overflow-hidden">
              <CardContent className="p-6 md:p-8 space-y-4">
                <div className="aspect-square relative rounded-xl overflow-hidden shadow-lg">
                  <Image
                    src="https://energiavital.shop/images/2.jpg"
                    alt="Movilidad reducida"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-5 h-5 md:w-6 md:h-6 text-destructive mt-1 flex-shrink-0" />
                    <h3 className="text-lg md:text-xl font-bold text-foreground leading-tight">
                      Su movilidad se ve cada vez más reducida
                    </h3>
                  </div>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    El peso en sus piernas y caderas limita su movimiento, dificultando incluso caminar o estar de pie.
                    Con el tiempo, puede necesitar ayuda incluso con las tareas cotidianas más sencillas.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Warning Card 3 */}
            <Card className="bg-destructive/10 border-2 border-destructive/30 shadow-xl overflow-hidden">
              <CardContent className="p-6 md:p-8 space-y-4">
                <div className="aspect-square relative rounded-xl overflow-hidden shadow-lg">
                  <Image
                    src="https://energiavital.shop/images/3.jpg"
                    alt="Progresión a linfedema"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-5 h-5 md:w-6 md:h-6 text-destructive mt-1 flex-shrink-0" />
                    <h3 className="text-lg md:text-xl font-bold text-foreground leading-tight">
                      El lipedema puede progresar a algo aún más grave: linfedema
                    </h3>
                  </div>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    A medida que la hinchazón empeora, sus piernas pueden deformarse permanentemente y sentirse pesadas.
                    Esta afección puede ser irreversible y aumenta el riesgo de infecciones y otras complicaciones
                    graves.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Warning Card 4 */}
            <Card className="bg-destructive/10 border-2 border-destructive/30 shadow-xl overflow-hidden">
              <CardContent className="p-6 md:p-8 space-y-4">
                <div className="aspect-square relative rounded-xl overflow-hidden shadow-lg">
                  <Image
                    src="https://energiavital.shop/images/4.jpg"
                    alt="Dolor intensificado"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-5 h-5 md:w-6 md:h-6 text-destructive mt-1 flex-shrink-0" />
                    <h3 className="text-lg md:text-xl font-bold text-foreground leading-tight">
                      El dolor tiende a intensificarse
                    </h3>
                  </div>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    Sin el tratamiento adecuado, el dolor se vuelve constante e insoportable. Llega un punto en que
                    incluso estar de pie se convierte en una lucha, afectando tu trabajo, tu rutina e incluso tu sueño.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Strong CTA */}
          <Card className="bg-primary text-primary-foreground shadow-2xl border-0 overflow-hidden">
            <CardContent className="p-8 md:p-12 text-center space-y-6">
              <h2 className="text-2xl md:text-4xl font-bold leading-tight">
                ¡COMPLETA TU CONSULTA Y CONSIGUE MI PROTOCOLO ANTI-LIPEDEMA DE 21 DÍAS AHORA!
              </h2>
              <p className="text-base md:text-xl leading-relaxed max-w-2xl mx-auto">
                No dejes que el lipedema controle tu vida. Actúa ahora y recupera la ligereza y comodidad en tus
                piernas.
              </p>
              <Button
                onClick={() => setCurrentPhase(18)}
                size="lg"
                className="px-8 md:px-12 py-6 md:py-8 text-lg md:text-2xl font-bold rounded-2xl shadow-2xl transition-all duration-300 bg-primary-foreground text-primary hover:bg-primary-foreground/90 hover:scale-105"
              >
                Ver mi protocolo personalizado →
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (currentPhase === 18) {
    return (
      <div className="min-h-screen bg-background py-8 md:py-12 px-4">
        <div className="max-w-5xl mx-auto space-y-6 md:space-y-8">
          <div className="bg-destructive text-destructive-foreground rounded-2xl shadow-2xl overflow-hidden animate-pulse">
            <div className="p-4 md:p-6 text-center space-y-2 md:space-y-3">
              <p className="text-lg md:text-2xl lg:text-3xl font-bold leading-tight">
                🔥 ¡APROVECHA POR ESTA SEMANA! 🔥
              </p>
              <p className="text-2xl md:text-4xl lg:text-5xl font-black">75% DE DESCUENTO</p>
              <div className="flex items-center justify-center gap-3 md:gap-4 flex-wrap">
                <p className="text-lg md:text-2xl line-through opacity-80">Antes $40 USD</p>
                <p className="text-2xl md:text-4xl font-bold">Ahora $9.90 USD</p>
              </div>
              <p className="text-xs md:text-sm opacity-90">(o lo equivalente a tu moneda local)</p>
            </div>
          </div>

          <div className="text-center space-y-3 md:space-y-4">
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance leading-tight">
              ¡Tu Protocolo Personalizado Está Listo! 💜
            </h1>
            <p className="text-base md:text-xl text-muted-foreground">
              Basado en tus respuestas, aquí está tu plan para piernas ligeras en 14 días
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {/* Card 1 - Protocol */}
            <Card className="bg-primary text-primary-foreground shadow-2xl border-0 overflow-hidden">
              <CardContent className="p-6 md:p-8 space-y-4 md:space-y-6">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="p-2 md:p-3 bg-primary-foreground/20 rounded-2xl flex-shrink-0">
                    <Activity className="w-6 h-6 md:w-8 md:h-8" />
                  </div>
                  <h3 className="text-lg md:text-2xl font-bold leading-tight">Tu Protocolo Personalizado</h3>
                </div>
                <div className="space-y-3 md:space-y-4">
                  <div className="flex items-start gap-2 md:gap-3">
                    <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 mt-0.5 md:mt-1 flex-shrink-0" />
                    <p className="text-sm md:text-lg leading-tight md:leading-relaxed">Plan antiinflamatorio natural</p>
                  </div>
                  <div className="flex items-start gap-2 md:gap-3">
                    <Droplets className="w-5 h-5 md:w-6 md:h-6 mt-0.5 md:mt-1 flex-shrink-0" />
                    <p className="text-sm md:text-lg leading-tight md:leading-relaxed">Tés y suplementos drenantes</p>
                  </div>
                  <div className="flex items-start gap-2 md:gap-3">
                    <Heart className="w-5 h-5 md:w-6 md:h-6 mt-0.5 md:mt-1 flex-shrink-0" />
                    <p className="text-sm md:text-lg leading-tight md:leading-relaxed">
                      Ejercicios suaves para activar la circulación
                    </p>
                  </div>
                  <div className="flex items-start gap-2 md:gap-3">
                    <Sparkles className="w-5 h-5 md:w-6 md:h-6 mt-0.5 md:mt-1 flex-shrink-0" />
                    <p className="text-sm md:text-lg leading-tight md:leading-relaxed">Rutina nocturna de descanso</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Card 2 - Bonuses */}
            <Card className="bg-primary text-primary-foreground shadow-2xl border-0 overflow-hidden">
              <CardContent className="p-6 md:p-8 space-y-4 md:space-y-6">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="p-2 md:p-3 bg-primary-foreground/20 rounded-2xl flex-shrink-0">
                    <Gift className="w-6 h-6 md:w-8 md:h-8" />
                  </div>
                  <h3 className="text-lg md:text-2xl font-bold leading-tight">Bonos Exclusivos</h3>
                </div>
                <div className="space-y-3 md:space-y-4">
                  <div className="flex items-start gap-2 md:gap-3">
                    <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 mt-0.5 md:mt-1 flex-shrink-0" />
                    <p className="text-sm md:text-lg leading-tight md:leading-relaxed">
                      🎁 Ebook: 7 Hierbas Antiinflamatorias Naturales
                    </p>
                  </div>
                  <div className="flex items-start gap-2 md:gap-3">
                    <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 mt-0.5 md:mt-1 flex-shrink-0" />
                    <p className="text-sm md:text-lg leading-tight md:leading-relaxed">
                      🥤 Guía: Batidos para Mejorar la Circulación
                    </p>
                  </div>
                  <div className="flex items-start gap-2 md:gap-3">
                    <Users className="w-5 h-5 md:w-6 md:h-6 mt-0.5 md:mt-1 flex-shrink-0" />
                    <p className="text-sm md:text-lg leading-tight md:leading-relaxed">
                      👩‍👩‍👧 Acceso al grupo privado de apoyo
                    </p>
                  </div>
                  <div className="p-3 md:p-4 bg-primary-foreground/20 rounded-xl mt-3 md:mt-4">
                    <p className="text-xs md:text-sm font-semibold">⚠️ Solo disponible esta semana</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Card 3 - Guarantee and Urgency */}
          <Card className="bg-primary text-primary-foreground shadow-2xl border-0 overflow-hidden">
            <CardContent className="p-6 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center">
                <div className="space-y-4 md:space-y-6">
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="p-2 md:p-3 bg-primary-foreground/20 rounded-2xl flex-shrink-0">
                      <Shield className="w-6 h-6 md:w-8 md:h-8" />
                    </div>
                    <h3 className="text-xl md:text-3xl font-bold">Garantía Total</h3>
                  </div>
                  <div className="space-y-3 md:space-y-4">
                    <p className="text-base md:text-lg">💜 Garantía de satisfacción de 7 días</p>
                    <div className="space-y-1 md:space-y-2">
                      <p className="text-2xl md:text-4xl font-bold">USD $9.90</p>
                      <p className="text-lg md:text-xl line-through opacity-75">antes $40 USD</p>
                    </div>
                    <div className="flex items-center gap-2 md:gap-3 p-3 md:p-4 bg-primary-foreground/20 rounded-xl">
                      <Clock className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" />
                      <p className="text-sm md:text-base font-semibold leading-tight">
                        Aprovecha antes de que finalice la oferta
                      </p>
                    </div>
                  </div>
                </div>
                <div className="space-y-3 md:space-y-4">
                  <Button
                    onClick={goToPayment}
                    size="lg"
                    className="w-full px-6 md:px-8 py-6 md:py-8 text-base md:text-xl font-bold rounded-2xl shadow-2xl transition-all duration-300 bg-primary-foreground text-primary hover:bg-primary-foreground/90 hover:scale-105 leading-tight"
                  >
                    👉 Acceder a mi protocolo personalizado
                  </Button>
                  <p className="text-center text-xs md:text-sm opacity-90 leading-tight">
                    Recibirás todo el programa directamente en tu WhatsApp después del pago.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Trust badges */}
          <div className="text-center space-y-4 pt-4 md:pt-8">
            <div className="flex justify-center gap-4 md:gap-6 flex-wrap">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Shield className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" />
                <span className="text-xs md:text-sm">Pago Seguro</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" />
                <span className="text-xs md:text-sm">Garantía 7 días</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Users className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" />
                <span className="text-xs md:text-sm">+500 mujeres satisfechas</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return null
}
