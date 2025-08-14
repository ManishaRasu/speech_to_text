"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Mic, MicOff, Volume2, Copy, Trash2, Languages, Zap, Shield, Globe } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface TranscriptionResult {
  id: string
  originalText: string
  detectedLanguage: string
  confidence: number
  timestamp: Date
  languageScript: string
}

declare global {
  interface Window {
    SpeechRecognition: any
    webkitSpeechRecognition: any
  }
}

export default function MultilingualSpeechSystem() {
  const [isListening, setIsListening] = useState(false)
  const [currentText, setCurrentText] = useState("")
  const [detectedLanguage, setDetectedLanguage] = useState("")
  const [confidence, setConfidence] = useState(0)
  const [results, setResults] = useState<TranscriptionResult[]>([])
  const [isSupported, setIsSupported] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState("hi-IN")
  const [processingStatus, setProcessingStatus] = useState("")

  const recognitionRef = useRef<any>(null)
  const { toast } = useToast()

  const supportedLanguages = [
    { code: "hi-IN", name: "Hindi", flag: "🇮🇳" },
    { code: "ta-IN", name: "Tamil", flag: "🇮🇳" },
    { code: "en-US", name: "English", flag: "🇺🇸" },
  ]

  useEffect(() => {
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      setIsSupported(true)
      setupRecognition()
    }
  }, [selectedLanguage])

  const setupRecognition = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()

    recognition.continuous = true
    recognition.interimResults = true
    recognition.maxAlternatives = 3

    recognition.lang = selectedLanguage

    recognition.onstart = () => {
      setIsListening(true)
      setProcessingStatus("Listening...")
      toast({
        title: "🎤 Native Language Recognition Active",
        description: "Speak naturally - text will appear in your original language",
      })
    }

    recognition.onend = () => {
      setIsListening(false)
      setProcessingStatus("")
    }

    recognition.onresult = async (event: any) => {
      let interimTranscript = ""
      let finalTranscript = ""

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript
        const confidence = event.results[i][0].confidence

        if (event.results[i].isFinal) {
          finalTranscript += transcript
          setConfidence(confidence || 0.8)
          setProcessingStatus("Processing...")

          const detectedLang = detectLanguageFromText(transcript)

          setCurrentText(transcript)
          setDetectedLanguage(detectedLang)

          const newResult: TranscriptionResult = {
            id: Date.now().toString(),
            originalText: transcript,
            detectedLanguage: detectedLang,
            confidence: confidence || 0.8,
            timestamp: new Date(),
            languageScript: getScriptName(detectedLang),
          }

          setResults((prev) => [newResult, ...prev])
          setProcessingStatus("")
        } else {
          interimTranscript += transcript
          setCurrentText(interimTranscript)
        }
      }
    }

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error)
      setIsListening(false)
      setProcessingStatus("")

      const errorMessages: Record<string, { title: string; description: string; action?: () => void }> = {
        "no-speech": {
          title: "No Speech Detected",
          description: "Please speak closer to the microphone and try again.",
          action: () => {
            // Auto-retry after a brief delay for no-speech errors
            setTimeout(() => {
              if (!isListening && recognitionRef.current) {
                recognitionRef.current.start()
              }
            }, 1000)
          },
        },
        "not-allowed": {
          title: "Microphone Access Denied",
          description: "Please allow microphone permissions in your browser settings and refresh the page.",
        },
        network: {
          title: "Network Error",
          description: "Please check your internet connection and try again.",
        },
        "audio-capture": {
          title: "Audio Capture Failed",
          description: "Please check your microphone connection and try again.",
        },
        "service-not-allowed": {
          title: "Service Not Available",
          description: "Speech recognition service is not available. Please try again later.",
        },
        "bad-grammar": {
          title: "Recognition Error",
          description: "There was an issue with speech recognition. Please try speaking again.",
        },
      }

      const errorInfo = errorMessages[event.error] || {
        title: "Recognition Error",
        description: `An unexpected error occurred: ${event.error}`,
      }

      toast({
        title: errorInfo.title,
        description: errorInfo.description,
        variant: event.error === "no-speech" ? "default" : "destructive",
      })

      // Execute any specific action for this error type
      if (errorInfo.action) {
        errorInfo.action()
      }
    }

    recognitionRef.current = recognition
  }

  const detectLanguageFromText = (text: string): string => {
    const hindiPattern = /[\u0900-\u097F]/
    const tamilPattern = /[\u0B80-\u0BFF]/
    const englishPattern = /^[a-zA-Z\s.,!?'"()-]+$/

    const hasHindi = hindiPattern.test(text)
    const hasTamil = tamilPattern.test(text)
    const isEnglishOnly = englishPattern.test(text.trim())

    if (hasHindi) return "Hindi"
    if (hasTamil) return "Tamil"
    if (isEnglishOnly) return "English"

    const lowerText = text.toLowerCase()
    const hindiWords = ["namaste", "namaskar", "dhanyawad", "shukriya", "haan", "nahin", "kaise", "theek"]
    const tamilWords = ["vanakkam", "nandri", "aamam", "illa", "eppadi", "nalla", "poitu"]

    const hindiCount = hindiWords.filter((word) => lowerText.includes(word)).length
    const tamilCount = tamilWords.filter((word) => lowerText.includes(word)).length

    if (hindiCount > tamilCount && hindiCount > 0) return "Hindi"
    if (tamilCount > hindiCount && tamilCount > 0) return "Tamil"

    return "English"
  }

  const getScriptName = (language: string): string => {
    const scripts: Record<string, string> = {
      Hindi: "Devanagari",
      Tamil: "Tamil Script",
      English: "Latin Script",
    }
    return scripts[language] || "Latin Script"
  }

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      recognitionRef.current.start()
    }
  }

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop()
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: "✅ Copied to clipboard",
      description: "Text has been copied successfully",
    })
  }

  const clearResults = () => {
    setResults([])
    setCurrentText("")
    setDetectedLanguage("")
    setConfidence(0)
  }

  const getLanguageName = (language: string) => {
    return language || "Unknown"
  }

  if (!isSupported) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-red-600 font-serif">Browser Not Supported</CardTitle>
            <CardDescription>
              Your browser doesn't support the Web Speech API. Please use Chrome, Edge, or Safari for the best
              experience.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:to-gray-800 pt-4">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-indigo-500/5"></div>
        <div className="relative max-w-6xl mx-auto px-4 py-12 text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 dark:text-white mb-6">
            Native Language
            <span className="text-black"> Speech Transcription</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Preserve your original language and script. Speak in Hindi, Tamil, or English and get accurate transcription
            in the same language you spoke, maintaining proper grammar and script formatting.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="flex items-center gap-2 bg-white/80 dark:bg-gray-800/80 px-4 py-2 rounded-full shadow-sm">
              <Globe className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium">Native Scripts</span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 dark:bg-gray-800/80 px-4 py-2 rounded-full shadow-sm">
              <Languages className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium">Manual Selection</span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 dark:bg-gray-800/80 px-4 py-2 rounded-full shadow-sm">
              <Zap className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium">Real-time</span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 dark:bg-gray-800/80 px-4 py-2 rounded-full shadow-sm">
              <Shield className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium">Accent Friendly</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 pb-16 space-y-8">
        <Card className="shadow-lg border-0 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-3 text-2xl font-serif">
              <Volume2 className="h-6 w-6 text-blue-600" />
              Native Language Transcription
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-wrap justify-center gap-3">
              {supportedLanguages.map((lang) => (
                <Button
                  key={lang.code}
                  variant={selectedLanguage === lang.code ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedLanguage(lang.code)}
                  className={`${selectedLanguage === lang.code ? "bg-blue-600 hover:bg-blue-700" : "hover:bg-blue-50"}`}
                >
                  <span className="mr-2">{lang.flag}</span>
                  {lang.name}
                </Button>
              ))}
            </div>

            <div className="flex justify-center">
              <Button
                onClick={isListening ? stopListening : startListening}
                size="lg"
                className={`w-32 h-32 rounded-full text-white shadow-xl transition-all duration-300 ${
                  isListening
                    ? "bg-red-500 hover:bg-red-600 animate-pulse scale-110"
                    : "bg-blue-600 hover:bg-blue-700 shadow-blue-600/25 hover:shadow-blue-700/25 hover:scale-105"
                }`}
              >
                {isListening ? <MicOff className="h-12 w-12" /> : <Mic className="h-12 w-12" />}
              </Button>
            </div>

            <div className="text-center space-y-2">
              <Badge variant={isListening ? "destructive" : "secondary"} className="text-sm px-4 py-2">
                {isListening ? "🎤 Recording in Native Language" : "Click to start native transcription"}
              </Badge>
              {processingStatus && (
                <Badge variant="outline" className="text-sm px-4 py-2 bg-blue-50 text-blue-700 border-blue-200">
                  {processingStatus}
                </Badge>
              )}
            </div>

            {currentText && (
              <div className="space-y-6">
                <Separator />
                <div className="space-y-4">
                  <div className="flex items-center gap-2 flex-wrap justify-center">
                    <h3 className="font-serif font-semibold text-lg">Live Transcription</h3>
                    {detectedLanguage && (
                      <Badge variant="outline" className="bg-blue-100 text-blue-700 border-blue-200">
                        {getLanguageName(detectedLanguage)}
                      </Badge>
                    )}
                    {confidence > 0 && (
                      <Badge variant="secondary" className="bg-indigo-100 text-indigo-700">
                        {Math.round(confidence * 100)}% confident
                      </Badge>
                    )}
                  </div>

                  <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl border-l-4 border-blue-600">
                    <p
                      className="text-lg leading-relaxed text-center font-medium text-black"
                      style={{
                        fontFamily:
                          detectedLanguage === "Hindi"
                            ? "Noto Sans Devanagari, sans-serif"
                            : detectedLanguage === "Tamil"
                              ? "Noto Sans Tamil, sans-serif"
                              : "inherit",
                      }}
                    >
                      {currentText}
                    </p>
                  </div>

                  <Button
                    variant="outline"
                    onClick={() => copyToClipboard(currentText)}
                    className="w-full hover:bg-blue-50 border-blue-200"
                  >
                    <Copy className="h-4 w-4 mr-2" />
                    Copy Native Text
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {results.length > 0 && (
          <Card className="shadow-lg border-0 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="font-serif text-xl">Transcription History</CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearResults}
                  className="hover:bg-red-50 hover:text-red-600 bg-transparent"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear All
                </Button>
              </div>
              <CardDescription>Previous speech transcriptions in their original languages and scripts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {results.map((result) => (
                  <div key={result.id} className="border rounded-xl p-4 space-y-3 bg-white/50 dark:bg-gray-700/50">
                    <div className="flex items-center gap-2 text-sm text-gray-500 flex-wrap">
                      <Badge variant="outline" className="bg-blue-100 text-blue-700 border-blue-200">
                        {getLanguageName(result.detectedLanguage)}
                      </Badge>
                      <Badge variant="outline" className="bg-indigo-100 text-indigo-700 border-indigo-200">
                        {result.languageScript}
                      </Badge>
                      <Badge variant="secondary">{Math.round(result.confidence * 100)}%</Badge>
                      <span>{result.timestamp.toLocaleTimeString()}</span>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg">
                      <p
                        className="leading-relaxed text-black"
                        style={{
                          fontFamily:
                            result.detectedLanguage === "Hindi"
                              ? "Noto Sans Devanagari, sans-serif"
                              : result.detectedLanguage === "Tamil"
                                ? "Noto Sans Tamil, sans-serif"
                                : "inherit",
                        }}
                      >
                        {result.originalText}
                      </p>
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(result.originalText)}
                      className="w-full hover:bg-blue-50"
                    >
                      <Copy className="h-4 w-4 mr-2" />
                      Copy Text
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
